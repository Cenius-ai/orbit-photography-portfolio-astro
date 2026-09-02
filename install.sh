#!/usr/bin/env bash
set -euo pipefail

echo "==> Orbit Portfolio — Install"

# Check Node.js
if ! command -v node &>/dev/null; then
  echo "ERROR: Node.js is required (v20+)."
  exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "ERROR: Node.js >= 18 is required. Current: $(node -v)"
  exit 1
fi

echo "    Node.js $(node -v)"

echo "==> Installing dependencies..."
npm install --no-audit --no-fund

echo "==> Type-checking..."
npx astro check

echo ""
echo "==> Install complete."
echo "    Start the dev server: npm run dev"
echo "    Site will be at http://localhost:4321"
