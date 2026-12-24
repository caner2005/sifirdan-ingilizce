/* İçerik yükleyici: /data altındaki dosyaları ayrıştırır ve doğrular. Arayüzden bağımsızdır. */
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_NAMES = { A1: 'Başlangıç', A2: 'Temel', B1: 'Orta', B2: 'Orta üstü', C1: 'İleri', C2: 'Yetkinlik' };
const CATS = {
  gunluk: 'Günlük konuşmalar', selam: 'Selamlaşma', aile: 'Aile', insan: 'İnsanlar', ev: 'Ev ve eşyalar', yiyecek: 'Yiyecek ve içecekler',
  hayvan: 'Hayvanlar', renk: 'Renkler', sayi: 'Sayılar', zaman: 'Zaman ve tarihler', gunay: 'Günler ve aylar', vucut: 'Vücut bölümleri',
  saglik: 'Sağlık', okul: 'Okul ve eğitim', is: 'İş ve meslekler', alisveris: 'Alışveriş', kiyafet: 'Kıyafetler', yer: 'Yerler', seyahat: 'Seyahat',
  ulasim: 'Ulaşım', hava: 'Hava durumu', duygu: 'Duygular', doga: 'Doğa', tekno: 'Teknoloji', spor: 'Spor', finans: 'Finans', sanat: 'Sanat ve kültür',
  toplum: 'Toplum', fiil: 'Fiiller', sifat: 'Sıfatlar', zarf: 'Zarflar', baglac: 'Bağlaçlar', edat: 'Edatlar', kendi: 'Eklediğim kelimeler'
};
const POS = { n: 'isim', v: 'fiil', adj: 'sıfat', adv: 'zarf', prep: 'edat', conj: 'bağlaç', pron: 'zamir', num: 'sayı', det: 'belirteç', int: 'ünlem', phr: 'kalıp', aux: 'yardımcı fiil' };

const DATA = { words: [], byId: new Map(), grammar: [], dialogs: [], readings: [], ladders: [], lessons: [], sentences: [], errors: [] };

const lines = t => t.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('//'));
const pair = s => { const [en, tr] = s.split('|'); return { en, tr }; };
const wordId = (en, pos) => en.toLowerCase() + '~' + pos;

function addWord(w) {
  w.id = wordId(w.en, w.pos);
  if (!w.en || !w.tr || !w.ex || !w.extr) return 'eksik alan: ' + w.en;
  if (!LEVELS.includes(w.lvl) || !CATS[w.cat] || !POS[w.pos]) return `geçersiz seviye/kategori/tür: ${w.en}`;
  if (DATA.byId.has(w.id)) return 'tekrar eden kelime: ' + w.en;
  DATA.words.push(w); DATA.byId.set(w.id, w);
  return null;
}
function ADD_WORDS(text) {
  let lvl, cat;
  for (const l of lines(text)) {
    if (l[0] === '#') { [lvl, cat] = l.slice(1).trim().split(/\s+/); continue; }
    const f = l.split('|');
    if (f.length !== 6) { DATA.errors.push('kelime satırı 6 alan olmalı: ' + l); continue; }
    const [en, ipa, tr, pos, ex, extr] = f;
    const e = addWord({ en, ipa, tr, pos, ex, extr, lvl, cat });
    if (e) DATA.errors.push(e);
  }
}
function ADD_GRAMMAR(text) {
  let g;
  for (const l of lines(text)) {
    if (l[0] === '@') {
      const [id, lvl, title, en] = l.slice(1).split('|');
      g = { id, lvl, title, en, T: [], N: [], F: [], pos: [], neg: [], ask: [], daily: [], errs: [], qs: [] };
      DATA.grammar.push(g); continue;
    }
    const k = l[0], r = l.slice(2), key = { '+': 'pos', '-': 'neg', '?': 'ask', G: 'daily' }[k];
    if (key) { if (r.split('|').length !== 2) DATA.errors.push(g.id + ': ' + l); g[key].push(pair(r)); }
    else if (k === 'H') { const [bad, good, why] = r.split('|'); if (!why) DATA.errors.push(g.id + ': ' + l); g.errs.push({ bad, good, why }); }
    else if (k === 'Q') { const f = r.split('|'); if (f.length !== 5) DATA.errors.push(g.id + ': ' + l); g.qs.push({ q: f[0], a: f[1], opts: f.slice(1, 4), ex: f[4] }); }
    else if ('TNF'.includes(k)) g[k].push(r);
    else DATA.errors.push(g.id + ' bilinmeyen satır: ' + l);
  }
}
function ADD_DIALOGS(text) {
  let d;
  for (const l of lines(text)) {
    if (l[0] === '@') { const [id, cat, title, lvl] = l.slice(1).split('|'); d = { id, cat, title, lvl, turns: [], keys: [] }; DATA.dialogs.push(d); }
    else if (l[0] === '*') d.keys.push(pair(l.slice(2)));
    else { const [who, en, tr] = l.split('|'); if (!tr) DATA.errors.push('diyalog: ' + l); d.turns.push({ who, en, tr }); }
  }
}
function ADD_READINGS(text) {
  let r;
  for (const l of lines(text)) {
    if (l[0] === '@') { const [lvl, en, tr] = l.slice(1).split('|'); r = { lvl, en, tr, E: '', T: '', qs: [] }; DATA.readings.push(r); }
    else if (l[0] === 'Q') { const f = l.slice(2).split('|'); r.qs.push({ q: f[0], a: f[1], opts: f.slice(1) }); }
    else r[l[0]] = l.slice(2);
  }
}
function ADD_LADDERS(text) {
  let s;
  for (const l of lines(text)) {
    if (l[0] === '@') { const [lvl, title, tip] = l.slice(1).split('|'); s = { lvl, title, tip, steps: [] }; DATA.ladders.push(s); }
    else s.steps.push(pair(l));
  }
}

/* Alıştırmaya uygun, tek cümlelik örnekler */
const usable = s => !/["/()]|[.?!;] \S/.test(s.en.replace(/\b(Mr|Mrs|Ms)\./g, '$1')) && s.en.split(' ').length >= 3 && s.en.split(' ').length <= 13 && !/[ğşıçİĞŞ]/.test(s.en);

function finalizeData() {
  const seen = new Set();
  const push = (en, tr, lvl) => { const k = en.toLowerCase(); if (!seen.has(k) && usable({ en })) { seen.add(k); DATA.sentences.push({ en, tr, lvl }); } };
  DATA.words.forEach(w => push(w.ex, w.extr, w.lvl));
  DATA.grammar.forEach(g => [...g.pos, ...g.neg, ...g.ask, ...g.daily].forEach(s => push(s.en, s.tr, g.lvl)));
  /* Dersler: her gramer konusu + seviyesinin kelimelerinden bir dilim + okuma parçası */
  for (const lvl of LEVELS) {
    const gs = DATA.grammar.filter(g => g.lvl === lvl), ws = DATA.words.filter(w => w.lvl === lvl), rs = DATA.readings.filter(r => r.lvl === lvl);
    const per = 12, stride = Math.max(1, Math.floor(ws.length / (gs.length * per)));
    gs.forEach((g, i) => {
      const words = []; for (let k = 0; k < per; k++) { const w = ws[(i + k * gs.length) * stride % ws.length]; if (!words.includes(w)) words.push(w); }
      const ri = rs.findIndex((_, j) => Math.floor((j + 1) * gs.length / rs.length) - 1 === i);
      DATA.lessons.push({ id: g.id, no: i + 1, lvl, title: g.title, g, words, reading: rs[ri] || null });
    });
  }
}

/* IPA'dan Türkçe yaklaşık okunuş (yeni başlayanlar için ipucu) */
const IPA_TR = [['tʃ', 'ç'], ['dʒ', 'c'], ['aɪ', 'ay'], ['aʊ', 'au'], ['eɪ', 'ey'], ['oʊ', 'ou'], ['ɔɪ', 'oy'], ['ɜːr', 'ör'], ['ɜː', 'ö'], ['iː', 'ii'], ['uː', 'uu'], ['ɑː', 'aa'], ['ɔː', 'oo'],
  ['ʃ', 'ş'], ['ʒ', 'j'], ['θ', 'th'], ['ð', 'dh'], ['ŋɡ', 'ng'], ['ŋk', 'nk'], ['ŋ', 'ng'], ['ɡ', 'g'], ['j', 'y'], ['æ', 'e'], ['ʌ', 'a'], ['ə', 'ı'], ['ɪ', 'i'], ['ʊ', 'u'], ['ɑ', 'a'], ['ɔ', 'o'], ['ɜ', 'ö']];
function okunus(ipa) {
  let s = ipa.replace(/[ˈˌ()]/g, '').replace(/ʒ/g, m => m), out = '';
  while (s) {
    const m = IPA_TR.find(([k]) => s.startsWith(k));
    if (m) { out += m[1]; s = s.slice(m[0].length); } else { if (s[0] !== 'ː') out += s[0]; s = s.slice(1); }
  }
  return out;
}
