#!/usr/bin/env bash
set -e; cd "$(dirname "$0")"
for f in ui:app landing:landing bookui:book admin:admin pub:pub helpui:help; do npx esbuild src/${f%%:*}.mjs --bundle --minify --charset=utf8 --format=iife --target=es2020 --outfile=web/public/${f##*:}.js --log-level=warning; done
npx esbuild src/bot.mjs --bundle --minify --charset=utf8 --platform=node --format=esm --target=node22 --outfile=web/bot.mjs --log-level=warning
npx esbuild src/faqgen.mjs --bundle --platform=node --format=esm --outfile=/tmp/faqgen.mjs --log-level=warning && node /tmp/faqgen.mjs
