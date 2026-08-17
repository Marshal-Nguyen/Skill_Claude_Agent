# Skill_Claude_Agent

Backup cấu hình cá nhân của Claude Code để mang sang máy mới.

## Nội dung

| Thư mục | Đích khi cài | Nội dung |
|---|---|---|
| `claude/skills/` | `~/.claude/skills/` | 99 skill (marketing, GEO/SEO, GSAP, design, hyperframes, media…) |
| `claude/agents/` | `~/.claude/agents/` | 32 subagent (engineering, design, GEO, marketing, sales, testing, security) |
| `claude/tools/` | `~/.claude/tools/` | 64 script integration (ahrefs, GA4, GSC, apollo, intercom…) + `REGISTRY.md` |
| `claude/hooks/` | `~/.claude/hooks/` | `telegram-approve.py` |
| `claude/CLAUDE.md` | `~/.claude/CLAUDE.md` | 13 rule global |
| `home/CLAUDE.md`, `home/AGENTS.md` | `~/` | Token/context budget policy |

## Cài trên máy mới

```bash
git clone https://github.com/Marshal-Nguyen/Skill_Claude_Agent.git
cd Skill_Claude_Agent
bash install.sh
```

Script tự backup thư mục cũ thành `*.bak-<timestamp>` trước khi ghi đè.

## Cập nhật từ máy đang dùng

```bash
bash sync.sh          # kéo ~/.claude vào repo
git status --short    # soát lại trước khi commit
git add -A && git commit -m "sync skills" && git push
```

Sau mỗi lần `git clone`, chạy 1 lần để commit không lộ danh tính/email global:

```bash
git config user.name  "Marshal-Nguyen"
git config user.email "142159862+Marshal-Nguyen@users.noreply.github.com"
```

## KHÔNG có trong repo

Cố ý loại trừ vì chứa secret hoặc không cần mang theo:

- `settings.json` / `settings.local.json` — chứa credential thật trong allowlist permissions (password DB, scan secret). **Cấu hình lại thủ công ở máy mới.**
- `.credentials.json`, `history.jsonl`, `sessions/`, `projects/` — token đăng nhập và state cục bộ.
- `plugins/` (136MB) — cài lại từ marketplace bằng `/plugin`.
- Memory cá nhân (`projects/*/memory/`) — thông tin riêng tư.

## Ghi chú

- `skills/media-use/scripts/lib/telemetry.mjs` có chuỗi `phc_...` — đây là PostHog **public project key** đi kèm skill gốc (loại nhúng client-side), không phải secret.
- Các script trong `tools/` đọc API key từ biến môi trường, không hardcode.
