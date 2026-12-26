#!/bin/sh
# APK'yı bağlı emülatörde açar; çökme, JavaScript hatası veya boş ekran varsa başarısız olur.
set -e
mkdir -p test
adb install -r sifirdan-ingilizce.apk
adb logcat -c
adb shell am start -W -n app.sifirdaningilizce/.MainActivity
bulundu=
# WebView, ekran okuyucu ağacını ilk istekten sonra kurar; bu yüzden birkaç kez okunur.
for i in 1 2 3 4 5 6 7 8; do
  sleep 5
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || continue
  adb pull /sdcard/ui.xml test/ui.xml >/dev/null
  if grep -q 'radaki ders' test/ui.xml; then bulundu=1; echo "Ana sayfa $i. okumada görüldü"; break; fi
done
adb exec-out screencap -p > test/ekran.png
adb logcat -d > test/log.txt
echo "--- Ekrandaki yazılar"
grep -oE '(text|content-desc)="[^"]+"' test/ui.xml | head -40 || true
echo "--- WebView kaydı"
grep -E 'chromium|cr_|net::|sifirdaningilizce' test/log.txt | tail -25 || true
adb shell pidof app.sifirdaningilizce
if grep -E 'FATAL EXCEPTION|CONSOLE.*(Error|HATA)' test/log.txt; then exit 1; fi
if ! grep -q 'SES en-US haz' test/log.txt || ! grep -q 'SES en-GB haz' test/log.txt; then echo "Doğal ses kayıtları açılamadı"; exit 1; fi
[ -n "$bulundu" ]
