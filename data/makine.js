/* Cümle makinesi: parçalar buradan gelir, cümleyi js/games.js kurar.
   Fiil: [yalın, he/she hâli, -ing, geçmiş], Türkçe 3. tekil [geniş, geniş-, şimdiki, şimdiki-, geçmiş, geçmiş-, gelecek, gelecek-] */
const MAKINE = {
  kim: [['I', 'Ben'], ['You', 'Sen'], ['She', 'O'], ['My brother', 'Erkek kardeşim'], ['We', 'Biz'], ['They', 'Onlar']],
  fiil: [
    { en: ['drink', 'drinks', 'drinking', 'drank'], ad: 'içmek', tr: 'içer içmez içiyor içmiyor içti içmedi içecek içmeyecek', ne: [['coffee', 'kahve'], ['tea', 'çay'], ['milk', 'süt'], ['orange juice', 'portakal suyu']], yer: 'ev okul is kafe' },
    { en: ['eat', 'eats', 'eating', 'ate'], ad: 'yemek', tr: 'yer yemez yiyor yemiyor yedi yemedi yiyecek yemeyecek', ne: [['fish', 'balık'], ['pizza', 'pizza'], ['salad', 'salata'], ['an apple', 'elma']], yer: 'ev okul is park' },
    { en: ['read', 'reads', 'reading', 'read'], ad: 'okumak', tr: 'okur okumaz okuyor okumuyor okudu okumadı okuyacak okumayacak', ne: [['a book', 'kitap'], ['a newspaper', 'gazete'], ['the news', 'haberleri'], ['a story', 'hikâye']], yer: 'ev okul park otobus' },
    { en: ['watch', 'watches', 'watching', 'watched'], ad: 'izlemek', tr: 'izler izlemez izliyor izlemiyor izledi izlemedi izleyecek izlemeyecek', ne: [['TV', 'televizyon'], ['a film', 'film'], ['the match', 'maçı'], ['videos', 'video']], yer: 'ev kafe is' },
    { en: ['play', 'plays', 'playing', 'played'], ad: 'oynamak', tr: 'oynar oynamaz oynuyor oynamıyor oynadı oynamadı oynayacak oynamayacak', ne: [['football', 'futbol'], ['basketball', 'basketbol'], ['games', 'oyun'], ['chess', 'satranç']], yer: 'okul park bahce' },
    { en: ['write', 'writes', 'writing', 'wrote'], ad: 'yazmak', tr: 'yazar yazmaz yazıyor yazmıyor yazdı yazmadı yazacak yazmayacak', ne: [['an email', 'e-posta'], ['a letter', 'mektup'], ['a story', 'hikâye'], ['notes', 'not']], yer: 'ev okul is kafe' },
    { en: ['cook', 'cooks', 'cooking', 'cooked'], ad: 'pişirmek', tr: 'pişirir pişirmez pişiriyor pişirmiyor pişirdi pişirmedi pişirecek pişirmeyecek', ne: [['rice', 'pilav'], ['chicken', 'tavuk'], ['pasta', 'makarna'], ['vegetables', 'sebze']], yer: 'ev bahce mutfak' },
    { en: ['learn', 'learns', 'learning', 'learned'], ad: 'öğrenmek', tr: 'öğrenir öğrenmez öğreniyor öğrenmiyor öğrendi öğrenmedi öğrenecek öğrenmeyecek', ne: [['English', 'İngilizce'], ['French', 'Fransızca'], ['history', 'tarih'], ['new words', 'yeni kelimeler']], yer: 'ev okul is' },
    { en: ['listen to', 'listens to', 'listening to', 'listened to'], ad: 'dinlemek', tr: 'dinler dinlemez dinliyor dinlemiyor dinledi dinlemedi dinleyecek dinlemeyecek', ne: [['music', 'müzik'], ['the radio', 'radyo'], ['a podcast', 'podcast'], ['songs', 'şarkı']], yer: 'ev otobus is park' },
    { en: ['buy', 'buys', 'buying', 'bought'], ad: 'satın almak', tr: 'satın~alır satın~almaz satın~alıyor satın~almıyor satın~aldı satın~almadı satın~alacak satın~almayacak', ne: [['clothes', 'kıyafet'], ['books', 'kitap'], ['shoes', 'ayakkabı'], ['fruit', 'meyve']], yer: 'pazar merkez' }
  ],
  yer: { ev: ['at home', 'evde'], okul: ['at school', 'okulda'], is: ['at work', 'iş yerinde'], kafe: ['in a café', 'kafede'], park: ['in the park', 'parkta'], otobus: ['on the bus', 'otobüste'], bahce: ['in the garden', 'bahçede'], mutfak: ['in the kitchen', 'mutfakta'], pazar: ['at the market', 'pazarda'], merkez: ['in the city centre', 'şehir merkezinde'] },
  zaman: { // 0 geniş, 1 şimdiki, 2 geçmiş, 3 gelecek
    0: [['every day', 'her gün'], ['in the evenings', 'akşamları'], ['at weekends', 'hafta sonları']],
    1: [['now', 'şimdi'], ['at the moment', 'şu anda']],
    2: [['yesterday', 'dün'], ['last night', 'dün gece'], ['last week', 'geçen hafta']],
    3: [['tomorrow', 'yarın'], ['tonight', 'bu gece'], ['next week', 'gelecek hafta']]
  }
};
