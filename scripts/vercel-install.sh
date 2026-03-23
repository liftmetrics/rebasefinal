#!/usr/bin/env sh
# Vercel install — always targets frontend/ via absolute --prefix so it never
# becomes frontend/frontend/ when cwd is already frontend/.
set -e
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname "$0")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
if [ -f "$REPO_ROOT/frontend/package.json" ]; then
  npm install --prefix "$REPO_ROOT/frontend"
else
  (cd "$REPO_ROOT" && npm install)
fi
