#!/bin/sh
# APK'yı bağlı emülatörde açar; çökme veya JavaScript hatası varsa başarısız olur.
set -e
mkdir -p test
adb install -r sifirdan-ingilizce.apk
adb logcat -c
adb shell am start -W -n app.sifirdaningilizce/.MainActivity
sleep 25
adb exec-out screencap -p > test/ekran.png
adb logcat -d > test/log.txt
adb shell pidof app.sifirdaningilizce
if grep -E 'FATAL EXCEPTION|CONSOLE.*(Error|HATA)' test/log.txt; then exit 1; fi
adb shell uiautomator dump /sdcard/ui.xml
adb pull /sdcard/ui.xml test/ui.xml
grep -q 'Merhaba' test/ui.xml
