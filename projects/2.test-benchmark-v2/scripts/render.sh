#!/bin/sh
set -e
COMP_ID="${1:-TestBenchmark}"
OUT_PATH="${2:-out/test.mp4}"
BIN_DIR="$(cd "$(dirname "$0")/bin" && pwd)"
npx remotion render "$COMP_ID" "$OUT_PATH" --binaries-directory="$BIN_DIR"
