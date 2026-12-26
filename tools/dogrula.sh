#!/bin/sh
# İçerik doğrulama (macOS): sh tools/dogrula.sh
cd "$(dirname "$0")/.." || exit 1
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
"$JSC" js/data.js data/words/*.js data/grammar/*.js data/dialogs.js data/readings.js data/ladders.js data/ladders-2.js data/makine.js js/ui.js js/games.js tools/dogrula.js
