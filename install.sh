#!/usr/bin/env bash
# Cài bộ skill/agent/tools vào máy mới. Chạy: bash install.sh
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="${CLAUDE_HOME:-$HOME/.claude}"
STAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$DEST"

for item in skills agents tools hooks CLAUDE.md; do
  src="$REPO/claude/$item"
  dst="$DEST/$item"
  [ -e "$src" ] || continue
  if [ -e "$dst" ]; then
    mv "$dst" "$dst.bak-$STAMP"
    echo "backup: $dst -> $dst.bak-$STAMP"
  fi
  cp -a "$src" "$dst"
  echo "installed: $dst"
done

for f in CLAUDE.md AGENTS.md; do
  src="$REPO/home/$f"
  dst="$HOME/$f"
  [ -e "$src" ] || continue
  if [ -e "$dst" ]; then
    mv "$dst" "$dst.bak-$STAMP"
    echo "backup: $dst -> $dst.bak-$STAMP"
  fi
  cp -a "$src" "$dst"
  echo "installed: $dst"
done

echo
echo "Xong. Mở Claude Code và kiểm tra bằng lệnh /skills hoặc /agents."
echo "LƯU Ý: settings.json và settings.local.json KHÔNG nằm trong repo (chứa secret) — cấu hình lại thủ công."
