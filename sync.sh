#!/usr/bin/env bash
# Kéo bản mới nhất từ ~/.claude vào repo này để commit. Chạy: bash sync.sh
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="${CLAUDE_HOME:-$HOME/.claude}"

for item in skills agents tools hooks CLAUDE.md; do
  [ -e "$SRC/$item" ] || continue
  rm -rf "${REPO:?}/claude/$item"
  cp -a "$SRC/$item" "$REPO/claude/$item"
  echo "synced: $item"
done

for f in CLAUDE.md AGENTS.md; do
  [ -e "$HOME/$f" ] || continue
  cp -a "$HOME/$f" "$REPO/home/$f"
  echo "synced: home/$f"
done

echo
echo "Kiểm tra secret trước khi commit:"
echo "  git -C \"$REPO\" status --short"
