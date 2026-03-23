#!/usr/bin/env sh
# Vercel build — same absolute-prefix pattern as vercel-install.sh
set -e
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
if [ -f "$REPO_ROOT/frontend/package.json" ]; then
  npm run build --prefix "$REPO_ROOT/frontend"
else
  (cd "$REPO_ROOT" && npm run build)
fi
