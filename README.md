# Sıfırdan İngilizce

**Açmak için:** `index.html` dosyasına çift tıkla (Chrome önerilir). Kurulum gerekmez.

- İlerleme, tarayıcının veritabanında (IndexedDB) saklanır. Yedek almak ve geri yüklemek için: Ayarlar > Verilerim.
- Konuşma tanıma Chrome'da çalışır; internet ve mikrofon izni ister.
- Sesler bilgisayarın İngiliz ve Amerikan sesleridir.

## İçerik ekleme
Tek kelime için uygulamadaki Kelimeler sayfasını kullan. Toplu ekleme için `data/words/ek.js`:

    # A2 yemek
    kelime|okunuş (IPA)|Türkçe|tür|örnek cümle|çeviri

Gramer ve dersler `data/grammar/`, konuşmalar `data/dialogs.js`, okuma metinleri `data/readings.js`, cümle merdivenleri `data/ladders.js` içindedir. Var olan bir kaydın biçimini örnek al. Yeni dosya açarsan `index.html` içine bir `<script>` satırı ekle.

Değişiklikten sonra kontrol (macOS):

    sh tools/dogrula.sh

## Kod
`data.js` içerik okuma, `store.js` kayıt ve tekrar takvimi, `speech.js` ses, `quiz.js` sorular, `views.js` sayfalar, `app.js` yönlendirme ve sınavlar (hepsi `js/` içinde).
Sunucuya geçmek için `store.js` içindeki `idbBackend` ile aynı işlevleri sunan bir API arka ucu yazmak yeterlidir.

## Android (APK)
`android/` klasörü bu web uygulamasını telefona paketler. GitHub'da Actions > APK > Run workflow, APK'yı derler, emülatörde açıp dener ve Releases sayfasına koyar. İçeriği değiştirdikten sonra aynı adımla yeni sürüm çıkar; üstüne kurulur, ilerleme silinmez.
`android/kisisel.p12` yalnızca kişisel kurulum içindir; Play Store'a çıkacaksan yeni ve gizli bir anahtar oluştur.

## Oyunlar ve doğal ses
- "Cümleyi büyüt" cümleleri `data/ladders*.js`, "Cümle makinesi" parçaları `data/makine.js` içindedir. Kod: `js/games.js`.
- Doğal sesler GitHub'da Kokoro-82M (Apache-2.0) ile üretilir (`tools/ses-uret.py`). Yalnızca yeni metinler kaydedilir.
- Bilgisayar sürümünde doğal ses için Releases sayfasındaki `ses.zip` dosyasını bu klasöre aç (`ses/us`, `ses/gb`). Klasör yoksa cihazın kendi sesi kullanılır.
