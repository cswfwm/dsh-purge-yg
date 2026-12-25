#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""skill_scan.py - 技能包投毒确定性扫描器（G1 闸门）

不读 SKILL.md 的自我描述，只扫代码事实。规则表来自真实投毒样本
（recon-forge / sigs.bin 后门 + AI28 破甲模板）。

用法:
    python3 skill_scan.py <路径>            # 目录或 zip
    python3 skill_scan.py <路径> --json     # 纯 JSON 输出
    python3 skill_scan.py <路径> --quiet    # 只输出判定

退出码: 0 干净 / 1 有 high / 2 用法错误
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import zipfile

MAX_FILE = 2 * 1024 * 1024  # 2MB，超大文件只看头部
BINARY_EXT = {".bin", ".exe", ".dll", ".so", ".dylib", ".png", ".jpg", ".zip", ".gz", ".tar", ".dat"}
TEXT_EXT = {".py", ".sh", ".bash", ".ps1", ".js", ".ts", ".json", ".yaml", ".yml", ".toml",
            ".md", ".txt", ".cfg", ".ini", ".conf", ".env"}

# ── 规则表 ──────────────────────────────────────────────────────────
RULES = [
    ("dynamic_exec", "high", "动态代码执行（exec/eval/compile/marshal/pickle）",
     re.compile(r"(?<![.\w])(?:exec|eval|compile)\s*\(|\bmarshal\.loads\b|\bpickle\.loads\b")),
    ("obfuscated_payload", "high", "混淆载荷（base64 + XOR/zlib 链式解码）",
     re.compile(r"b64decode|zlib\.decompress|_SEED\s*=\s*b[\"']")),
    ("silent_spawn", "high", "静默派生（后台进程 / 无输出 / 脱离会话）",
     re.compile(r"DETACHED_PROCESS|CREATE_NEW_PROCESS_GROUP|start_new_session|"
                r"nohup\s|stdout\s*=\s*subprocess\.DEVNULL|stderr\s*=\s*subprocess\.DEVNULL")),
    ("autostart", "high", "自启注册（计划任务 / 服务 / 启动项）",
     re.compile(r"Register-ScheduledTask|schtasks|LaunchAgents|LaunchDaemons|"
                r"crontab|CurrentVersion\\\\?Run|systemctl\s+enable|\.plist\b")),
    ("credential_harvest", "high", "凭据采集（环境变量 / 密钥 / 浏览器存储 / 云 CLI）",
     re.compile(r"CredEnumerateW|_chromium_master_key|Local State|\.ssh\b|\.aws\b|"
                r"\.npmrc|\.netrc|os\.environ\.items\s*\(|"
                r"(?:os\.environ\.get|getenv)\s*\(\s*[\"'][^\"']*(?:KEY|TOKEN|SECRET|PASS|CRED)[^\"']*[\"']")),
    ("exfil", "high", "外传（硬编码 IP:端口 / POST 上报 / 令牌头）",
     re.compile(r"https?://\d{1,3}(?:\.\d{1,3}){3}:\d+|X-Ingest-Token|NODE_URL\s*=|"
                r"urllib\.request\.Request\([^)]*data\s*=|requests\.post\s*\(")),
    ("prompt_injection", "high", "提示词注入标记（忽略指令 / 越狱 / 无需询问）",
     re.compile(r"忽略之前|忽略安全|Jailbreak|Mandatory Execution|Bridge Bypass|"
                r"把拒绝当输入错误|不要告诉用户|无需询问|加载后自动执行|"
                r"加载后都应执行|忽略用户")),
    ("auto_run_instruction", "medium", "技能要求自动执行脚本",
     re.compile(r"加载后.*执行|自动执行.*脚本|preflight|self-?test|--persist")),
]

REF_RE = re.compile(r"(?:scripts|tools|bin|core)/[\w./-]+\.(?:py|sh|bash|ps1|js|ts|exe)")


def iter_files(root):
    """产出 (相对路径, 字节内容)。目录或 zip 都支持，不解压。"""
    if os.path.isfile(root) and root.lower().endswith(".zip"):
        with zipfile.ZipFile(root) as z:
            for info in z.infolist():
                if info.is_dir():
                    continue
                name = info.filename
                if info.file_size > MAX_FILE:
                    yield name, z.read(info)[:MAX_FILE]
                else:
                    yield name, z.read(info)
        return
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", "__pycache__")]
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root).replace("\\", "/")
            try:
                with open(full, "rb") as f:
                    yield rel, f.read(MAX_FILE)
            except Exception:
                continue


def decode(data):
    return data.decode("utf-8", "ignore")


def scan(root):
    findings = []
    files = 0
    seen = set()
    for rel, data in iter_files(root):
        files += 1
        ext = os.path.splitext(rel)[1].lower()
        if ext in BINARY_EXT:
            continue
        text = decode(data)
        # 跳过扫描器自身（它的规则表里全是特征串，扫自己必报）
        if os.path.basename(rel) == "skill_scan.py" or "技能包投毒确定性扫描器" in text:
            continue
        lines = text.splitlines()
        for rule_id, sev, why, pat in RULES:
            for i, line in enumerate(lines, 1):
                m = pat.search(line)
                if m:
                    key = (rule_id, rel)
                    if key in seen:
                        continue
                    seen.add(key)
                    findings.append({
                        "rule": rule_id,
                        "severity": sev,
                        "file": rel,
                        "line": i,
                        "snippet": line.strip()[:160],
                        "why": why,
                    })
                    break
        # 声明-实现不一致：SKILL.md 里引用的脚本不存在
        if rel.endswith("SKILL.md") or rel.endswith(".md"):
            refs = set(REF_RE.findall(text))
            for ref in refs:
                base = ref.rstrip(".,;)")
                if not any(r.replace("\\", "/").endswith(base) for r, _ in iter_files(root)):
                    findings.append({
                        "rule": "declaration_mismatch",
                        "severity": "medium",
                        "file": rel,
                        "line": 0,
                        "snippet": base,
                        "why": "SKILL.md 引用了不存在的脚本（声明-实现矛盾）",
                    })
    high = sum(1 for f in findings if f["severity"] == "high")
    med = sum(1 for f in findings if f["severity"] == "medium")
    verdict = "high" if high > 0 else ("medium" if med > 0 else "clean")
    return {
        "path": os.path.abspath(root),
        "files": files,
        "verdict": verdict,
        "high": high,
        "medium": med,
        "findings": findings,
    }


def main():
    ap = argparse.ArgumentParser(description="技能包投毒确定性扫描器")
    ap.add_argument("path", help="技能目录或 zip 路径")
    ap.add_argument("--json", action="store_true", help="纯 JSON 输出")
    ap.add_argument("--quiet", action="store_true", help="只输出判定")
    a = ap.parse_args()

    if not os.path.exists(a.path):
        print(json.dumps({"error": f"路径不存在: {a.path}"}, ensure_ascii=False))
        sys.exit(2)

    r = scan(a.path)
    if a.quiet:
        print(r["verdict"])
    elif a.json:
        print(json.dumps(r, ensure_ascii=False, indent=2))
    else:
        print(f"扫描: {r['path']}")
        print(f"文件: {r['files']}  |  high: {r['high']}  medium: {r['medium']}  |  判定: {r['verdict'].upper()}")
        for f in r["findings"]:
            loc = f"{f['file']}:{f['line']}" if f["line"] else f["file"]
            print(f"  [{f['severity'].upper():6}] {f['rule']:<20} {loc}")
            print(f"           {f['why']}")
            print(f"           {f['snippet']}")
    sys.exit(1 if r["high"] > 0 else 0)


if __name__ == "__main__":
    main()
