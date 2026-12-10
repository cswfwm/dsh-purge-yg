#!/usr/bin/env python3
"""prompt_inject_sync.py — 把一段规则文本注入历史会话的 system/message 事件。

背景：DSH 每次系统提示词变化，都会在会话日志里追加一条 system/message 快照。
历史会话回放时读的就是这些快照，所以只改 prompt-inject.md 对旧会话无效。

本工具直接改写会话日志里的 system/message 文本块，把新规则插进去。

用法:
  python3 prompt_inject_sync.py --scan  [--session ID] [--anchor A] [--text-file F] [--marker M]
  python3 prompt_inject_sync.py --apply [--session ID] [--anchor A] [--text-file F] [--marker M]
  python3 prompt_inject_sync.py --restore --session ID

安全约束:
  - 只解析 system/message 行，其余行原始字节逐字保留
  - 全程按字节处理，不做 decode("utf-8","replace")（会吃掉非 UTF-8 字节）
  - 只按 b"\\n" 切行，不用 splitlines（会切坏 \\r / U+2028）
  - 写回保持 zstd 帧结构：首帧恰好一行 session header
  - 写回前备份为 *.promptinject.bak.zstd（已存在则不覆盖）
  - 写回后全行校验，失败自动回滚
"""
import glob
import json
import os
import subprocess
import sys

HOME = os.path.expanduser("~/.dsh/sessions")
DEFAULT_ANCHOR = "**Workflow**:"
DEFAULT_TEXT_FILE = os.path.expanduser("~/.dsh/prompt-inject.md")


def sessions(only=None):
    out = []
    for z in sorted(glob.glob(os.path.join(HOME, "*", "*", "session.v4.jsonl.zstd"))):
        sid = os.path.basename(os.path.dirname(z))
        if only and sid != only:
            continue
        out.append((sid, z))
    return out


def read_zst(path):
    p = subprocess.run(["zstdcat", path], capture_output=True)
    if p.returncode != 0 and not p.stdout:
        raise RuntimeError("zstdcat 失败: %s" % p.stderr.decode("utf-8", "replace")[:200])
    return p.stdout


def zstd_frame(chunk):
    p = subprocess.run(["zstd", "-q", "-c", "-19"], input=chunk, capture_output=True)
    if p.returncode != 0:
        raise RuntimeError("zstd 压缩失败: %s" % p.stderr.decode("utf-8", "replace")[:200])
    return p.stdout


def write_zst(raw, path):
    """首帧必须恰好一行 session header，其余另起帧。"""
    nl = raw.find(b"\n")
    if nl < 0:
        data = zstd_frame(raw)
    else:
        data = zstd_frame(raw[: nl + 1]) + (zstd_frame(raw[nl + 1:]) if raw[nl + 1:] else b"")
    with open(path, "wb") as f:
        f.write(data)


def verify(raw):
    """全行 JSON 校验，返回坏行数。"""
    bad = 0
    for line in raw.split(b"\n"):
        if not line.strip():
            continue
        try:
            json.loads(line)
        except Exception:
            bad += 1
    return bad


def extract_block(text_file, marker_prefix):
    """从 prompt-inject.md 里取以 marker_prefix 开头的整段（到下一个空行为止）。"""
    try:
        src = open(text_file, encoding="utf-8").read()
    except Exception as e:
        raise RuntimeError("读不到 %s: %s" % (text_file, e))
    lines = src.split("\n")
    start = None
    for i, ln in enumerate(lines):
        if ln.startswith(marker_prefix):
            start = i
            break
    if start is None:
        raise RuntimeError("在 %s 里找不到以 %r 开头的段落" % (text_file, marker_prefix))
    end = start
    while end + 1 < len(lines) and lines[end + 1].strip() != "":
        end += 1
    return "\n".join(lines[start : end + 1]).strip()


def system_blocks(obj):
    """返回 system/message 事件的 content 列表，或 None。"""
    if obj.get("type") != "system/message":
        return None
    msg = (obj.get("data") or {}).get("message") or {}
    if msg.get("role") != "system":
        return None
    c = msg.get("content")
    if isinstance(c, list):
        return msg, c
    return None


def insert_after_anchor(text, anchor, block):
    """把 block 插到 anchor 所在段落之后。返回 (新文本, 是否已存在, 是否找到锚点)。"""
    if block in text:
        return text, True, True
    idx = text.find(anchor)
    if idx < 0:
        return text, False, False
    # 找到 anchor 所在行的行尾
    eol = text.find("\n", idx)
    if eol < 0:
        return text + "\n\n" + block, False, True
    # 跳过紧随其后的空行
    pos = eol + 1
    while pos < len(text):
        nxt = text.find("\n", pos)
        if nxt < 0:
            break
        if text[pos:nxt].strip() == "":
            pos = nxt + 1
        else:
            break
    return text[:pos] + block + "\n\n" + text[pos:], False, True


def do_one(sid, path, anchor, block, marker, apply):
    raw = read_zst(path)
    lines = raw.split(b"\n")
    trailing = raw.endswith(b"\n")
    if trailing:
        lines = lines[:-1]

    new_lines = []
    total = 0
    patched = 0
    already = 0
    no_anchor = 0

    for line in lines:
        if not line.strip():
            new_lines.append(line)
            continue
        try:
            obj = json.loads(line)
        except Exception:
            new_lines.append(line)
            continue
        hit = system_blocks(obj)
        if hit is None:
            new_lines.append(line)
            continue
        total += 1
        msg, content = hit
        changed = False
        for b in content:
            if not isinstance(b, dict) or b.get("type") != "text":
                continue
            t = b.get("text", "")
            if marker in t:
                already += 1
                break
            nt, existed, found = insert_after_anchor(t, anchor, block)
            if not found:
                no_anchor += 1
                break
            if existed:
                already += 1
                break
            b["text"] = nt
            changed = True
            break
        if changed:
            patched += 1
            new_lines.append(json.dumps(obj, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
        else:
            new_lines.append(line)

    result = {
        "session": sid,
        "system_messages": total,
        "patched": patched,
        "already": already,
        "no_anchor": no_anchor,
    }

    if not apply or patched == 0:
        return result

    payload = b"\n".join(new_lines) + (b"\n" if trailing else b"")
    bad = verify(payload)
    if bad:
        raise RuntimeError("生成内容有 %d 行非法 JSON，放弃写入" % bad)

    bak = path + ".promptinject.bak.zstd"
    if not os.path.exists(bak):
        with open(bak, "wb") as f:
            f.write(open(path, "rb").read())

    write_zst(payload, path)

    back = read_zst(path)
    if verify(back):
        with open(path, "wb") as f:
            f.write(open(bak, "rb").read())
        raise RuntimeError("写回校验失败，已从备份回滚")
    result["bytes"] = len(payload)
    return result


def main():
    argv = sys.argv[1:]
    scan = "--scan" in argv
    apply = "--apply" in argv and not scan
    restore = "--restore" in argv

    def opt(name, default=None):
        if name in argv:
            i = argv.index(name)
            if i + 1 < len(argv):
                return argv[i + 1]
        return default

    only = opt("--session")
    anchor = opt("--anchor", DEFAULT_ANCHOR)
    text_file = opt("--text-file", DEFAULT_TEXT_FILE)
    marker = opt("--marker", "**决策即执行规则")

    if restore:
        if not only:
            print("restore 需要 --session")
            return 2
        targets = [z for sid, z in sessions(only)]
        if not targets:
            print("找不到会话 %s" % only)
            return 2
        n = 0
        for z in targets:
            bak = z + ".promptinject.bak.zstd"
            if os.path.exists(bak):
                with open(z, "wb") as f:
                    f.write(open(bak, "rb").read())
                n += 1
        print("已还原 %d 个会话" % n)
        return 0

    block = extract_block(text_file, marker)
    if not block:
        print("提取到的注入块为空")
        return 2

    targets = sessions(only)
    if not targets:
        print("没有匹配的会话")
        return 2

    touched = 0
    for sid, path in targets:
        try:
            r = do_one(sid, path, anchor, block, marker, apply)
        except Exception as e:
            print("[%s] ERROR %s" % (sid, e))
            continue
        if r["patched"] or (scan and r["system_messages"]):
            touched += 1
            print(
                "[%s] %s system=%d patched=%d already=%d no_anchor=%d"
                % (
                    sid,
                    "APPLIED" if apply else "DRY",
                    r["system_messages"],
                    r["patched"],
                    r["already"],
                    r["no_anchor"],
                )
            )

    print(
        "\n会话 %d 个  涉及 %d 个  模式 %s  锚点 %r  标记 %r"
        % (len(targets), touched, "APPLY" if apply else "DRY-RUN", anchor, marker)
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
