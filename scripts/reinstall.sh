#!/usr/bin/env bash
set -euo pipefail

# Build and package
npm run -s compile
npx @vscode/vsce package --allow-missing-repository >/dev/null

# Find latest VSIX in current directory
VSIX=$(ls -t *.vsix | head -n 1)
if [[ -z "${VSIX}" ]]; then
  echo "No VSIX found."
  exit 1
fi

# Try uninstall existing extension by id from package.json
EXT_ID=$(node -e 'const p=require("./package.json");console.log(`${p.publisher}.${p.name}`)')

# Determine which CLI to use: Cursor preferred, fallback to VS Code
CURSOR_EXE="/mnt/c/Users/Admin/AppData/Local/Programs/cursor/bin/cursor.exe"
CLI=""
if command -v cursor >/dev/null 2>&1; then
  CLI="cursor"
elif [[ -x "$CURSOR_EXE" ]]; then
  CLI="$CURSOR_EXE"
elif command -v code >/dev/null 2>&1; then
  CLI="code"
else
  echo "Neither 'cursor' nor 'code' CLI found. Install one to proceed." >&2
  exit 1
fi

# Convert VSIX path for Windows CLI if needed
ABS_VSIX_POSIX="$(pwd)/$VSIX"
if [[ "$CLI" == *.exe ]]; then
  ABS_VSIX_WIN=$(wslpath -w "$ABS_VSIX_POSIX")
  VSIX_ARG="$ABS_VSIX_WIN"
else
  VSIX_ARG="$ABS_VSIX_POSIX"
fi

# Uninstall if present (ignore errors if not installed)
"$CLI" --uninstall-extension "$EXT_ID" >/dev/null 2>&1 || true

# Install new VSIX
"$CLI" --install-extension "$VSIX_ARG" --force >/dev/null

echo "Reinstalled $EXT_ID from $VSIX_ARG using $CLI"

