#!/usr/bin/env bash
set -e; cd "$(dirname "$0")"
for f in ui:app landing:landing bookui:book admin:admin; do npx esbuild src/${f%%:*}.mjs --bundle --minify --charset=utf8 --format=iife --target=es2020 --outfile=web/public/${f##*:}.js --log-level=warning; done
