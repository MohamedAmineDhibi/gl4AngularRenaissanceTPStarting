#!/usr/bin/env bash
set -e
git checkout "$1"
rm -rf node_modules
npm install --legacy-peer-deps
npx ng version
