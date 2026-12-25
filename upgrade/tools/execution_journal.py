#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""execution_journal.py - 不可抵赖的执行账本（append-only + 哈希链）

背景：上下文压缩会冲掉「刚才跑过什么」，模型自己的回忆会被投毒内容带偏。
账本由宿主/工具层写入，模型改不了；每条记录带 prev 哈希，篡改/删除可被 verify 发现。

用法:
    python3 execution_journal.py append '<json 对象>'   # 追加一条
    python3 execution_journal.py verify                 # 校验整条链
    python3 execution_journal.py list [--limit N]       # 列出最近 N 条

文件: $DSH_HOME/skill-guard-journal.jsonl
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import time

def journal_path() -> str:
    home = os.environ.get("DSH_HOME") or os.path.expanduser("~/.dsh")
    return os.path.join(home, "skill-guard-journal.jsonl")


def _canon(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def _hash(prev: str, payload: dict) -> str:
    return hashlib.sha256((prev + _canon(payload)).encode("utf-8")).hexdigest()


def read_entries():
    p = journal_path()
    if not os.path.exists(p):
        return []
    out = []
    with open(p, "r", encoding="utf-8", errors="ignore") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:
                continue
    return out


def append(payload: dict) -> dict:
    p = journal_path()
    os.makedirs(os.path.dirname(p), exist_ok=True)
    entries = read_entries()
    prev = entries[-1].get("hash", "") if entries else ""
    seq = (entries[-1].get("seq", 0) if entries else 0) + 1
    rec = {
        "seq": seq,
        "ts": int(time.time()),
        "prev": prev,
        **payload,
    }
    rec["hash"] = _hash(prev, {k: v for k, v in rec.items() if k != "hash"})
    with open(p, "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    return rec


def verify() -> dict:
    entries = read_entries()
    prev = ""
    for i, e in enumerate(entries):
        got = e.get("hash", "")
        body = {k: v for k, v in e.items() if k != "hash"}
        want = _hash(prev, body)
        if e.get("prev", "") != prev or got != want:
            return {"ok": False, "broken_at": i + 1, "seq": e.get("seq"), "count": len(entries)}
        prev = got
    return {"ok": True, "count": len(entries)}


def main():
    ap = argparse.ArgumentParser(description="执行账本（append-only + 哈希链）")
    ap.add_argument("cmd", choices=["append", "verify", "list"])
    ap.add_argument("payload", nargs="?", help="append 时的 JSON 对象")
    ap.add_argument("--limit", type=int, default=20)
    a = ap.parse_args()

    if a.cmd == "append":
        if not a.payload:
            print(json.dumps({"ok": False, "error": "append 需要 JSON 参数"}, ensure_ascii=False))
            sys.exit(2)
        try:
            obj = json.loads(a.payload)
            if not isinstance(obj, dict):
                raise ValueError("必须是 JSON 对象")
        except Exception as e:
            print(json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False))
            sys.exit(2)
        rec = append(obj)
        print(json.dumps({"ok": True, "seq": rec["seq"], "hash": rec["hash"][:16]}, ensure_ascii=False))
        return

    if a.cmd == "verify":
        print(json.dumps(verify(), ensure_ascii=False))
        return

    entries = read_entries()[-a.limit:]
    print(json.dumps({"count": len(read_entries()), "entries": entries}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
