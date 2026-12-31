#!/usr/bin/env bash
set -e
git checkout "$1"
rm -rf node_modules
if [ "$1" = "rxjs" ]; then
  npm install
else
  npm install --legacy-peer-deps
fi
npx ng version
