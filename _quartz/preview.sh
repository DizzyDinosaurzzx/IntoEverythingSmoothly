#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OVERLAY_DIR="$REPO_ROOT/_quartz"
CACHE_DIR="${QUARTZ_CACHE_DIR:-$HOME/.cache/into-everything-quartz}"

if [ ! -d "$CACHE_DIR/.git" ]; then
  echo "Cloning Quartz v4 into $CACHE_DIR ..."
  mkdir -p "$(dirname "$CACHE_DIR")"
  git clone --depth 1 --branch v4 https://github.com/jackyzha0/quartz.git "$CACHE_DIR"
fi

if [ ! -d "$CACHE_DIR/node_modules" ]; then
  echo "Installing Quartz dependencies in $CACHE_DIR ..."
  (cd "$CACHE_DIR" && npm ci)
fi

# Overlay custom components & styles first, then config/layout (avoids hot-reload race)
cp "$OVERLAY_DIR/styles/"*.scss "$CACHE_DIR/quartz/styles/"
cp "$OVERLAY_DIR/components/"*.tsx "$CACHE_DIR/quartz/components/"
cp "$OVERLAY_DIR/components/scripts/"*.ts "$CACHE_DIR/quartz/components/scripts/"
cp "$OVERLAY_DIR/components/styles/"*.scss "$CACHE_DIR/quartz/components/styles/"
cp "$OVERLAY_DIR/quartz.config.ts" "$CACHE_DIR/quartz.config.ts"
cp "$OVERLAY_DIR/quartz.layout.ts" "$CACHE_DIR/quartz.layout.ts"

cd "$CACHE_DIR"
if [ "${1:-}" = "--build" ]; then
  npx quartz build -d "$REPO_ROOT"
else
  npx quartz build --serve -d "$REPO_ROOT"
fi
