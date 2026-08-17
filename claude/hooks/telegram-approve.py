#!/usr/bin/env python3
# PreToolUse hook cho các phiên Claude CLI/IDE (đọc ~/.claude/settings.json).
# Chế độ (nội dung file remote.flag):
#   (không có file) → off  : luôn hỏi duyệt TẠI terminal (như lúc đầu).
#   "auto"/"on"/"1"        : ĐANG NGỒI MÁY → hỏi tại terminal; RỜI MÁY (khoá/idle) → Telegram.
#   "always"              : luôn đẩy sang Telegram (kể cả đang ngồi máy).
# FAIL-SAFE: lỗi/bot không phản hồi → thoát 0 (terminal tự hỏi), không treo việc.
import sys, json, os, re, subprocess, urllib.request

FLAG = "/home/giang-nguyen/claude-telegram-bot/remote.flag"
URL = "http://127.0.0.1:8787/approve"
INTERCEPT = {"Bash", "Edit", "Write", "MultiEdit", "NotebookEdit"}
TIMEOUT = 605
IDLE_MS = 180000  # >3 phút không thao tác → coi như đã rời máy


def passthrough():
    sys.exit(0)  # không can thiệp → terminal tự hỏi quyền


def gdbus(dest, path, method):
    try:
        return subprocess.run(
            ["gdbus", "call", "--session", "--dest", dest, "--object-path", path, "--method", method],
            capture_output=True, timeout=3).stdout.decode()
    except Exception:
        return ""


def is_away():
    # Màn hình đang khoá?
    if "true" in gdbus("org.gnome.ScreenSaver", "/org/gnome/ScreenSaver", "org.gnome.ScreenSaver.GetActive"):
        return True
    # Không thao tác đủ lâu?
    m = re.search(r"(\d+)", gdbus("org.gnome.Mutter.IdleMonitor", "/org/gnome/Mutter/IdleMonitor/Core",
                                  "org.gnome.Mutter.IdleMonitor.GetIdletime"))
    return bool(m) and int(m.group(1)) > IDLE_MS


if not os.path.exists(FLAG):
    passthrough()
try:
    mode = (open(FLAG).read().strip().lower() or "auto")
except Exception:
    mode = "auto"

try:
    d = json.load(sys.stdin)
except Exception:
    passthrough()

tool = d.get("tool_name")
if tool not in INTERCEPT:
    passthrough()

# AUTO: đang ngồi máy → để terminal tự hỏi (giống lúc đầu). Chỉ đẩy Telegram khi rời máy.
if mode != "always" and not is_away():
    passthrough()

ti = d.get("tool_input") or {}
summary = ("$ " + str(ti.get("command", ""))) if tool == "Bash" else (ti.get("file_path") or ti.get("path") or json.dumps(ti)[:500])
payload = json.dumps({"tool": tool, "summary": summary, "cwd": d.get("cwd"), "session": d.get("session_id")}).encode()

decision = "ask"
try:
    req = urllib.request.Request(URL, data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        decision = json.loads(r.read().decode()).get("decision", "ask")
except Exception:
    decision = "ask"

if decision in ("allow", "deny"):
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": decision,
        "permissionDecisionReason": "Telegram remote approval",
    }}))
    sys.exit(0)

passthrough()
