/* Seslendirme (İngiliz/Amerikan), konuşma tanıma ve telaffuz puanlaması */
const Speech = {
  voices: [], ok: 'speechSynthesis' in window,
  init() { if (!this.ok) return; const l = () => { this.voices = speechSynthesis.getVoices().filter(v => /^en[-_](US|GB)/i.test(v.lang) && !/albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|fred|good news|jester|junior|kathy|organ|superstar|ralph|trinoids|whisper|zarvox|grandma|grandpa|rocko|eddy|flo\b|reed|sandy|shelley/i.test(v.name)); }; l(); speechSynthesis.onvoiceschanged = l; },
  forAccent(a = Store.settings.accent) {
    const rank = v => /natural|premium|enhanced|neural/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : /samantha|daniel|ava|serena|kate/i.test(v.name) ? 2 : 3;
    return this.voices.filter(v => v.lang.replace('_', '-') === a).sort((x, y) => rank(x) - rank(y));
  },
  say(text, { rate = 1, onend, accent } = {}) {
    if (!this.ok) { toast('Tarayıcın seslendirmeyi desteklemiyor.'); onend && onend(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\s\/\s/g, '. ')), a = accent || Store.settings.accent, vs = this.forAccent(a);
    u.lang = a; u.voice = vs.find(v => v.name === Store.settings.voice) || vs[0] || null; u.rate = Store.settings.rate * rate;
    if (onend) { u.onend = onend; u.onerror = onend; }
    this.cur = u; speechSynthesis.speak(u);
  },
  stop() { if (this.ok) speechSynthesis.cancel(); if (this.rec) { try { this.rec.abort(); } catch {} this.rec = null; } },
  SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  listen({ onresult, onerror, onend }) {
    const r = this.rec = new this.SR(); r.lang = Store.settings.accent; r.maxAlternatives = 5; r.interimResults = false;
    r.onresult = e => onresult([...e.results[0]].map(x => x.transcript));
    r.onerror = e => onerror({ 'not-allowed': 'Mikrofon izni verilmedi. ' + (window.AndroidApp ? 'Telefon ayarlarından uygulamaya mikrofon izni verebilirsin.' : 'Adres çubuğundaki kilit simgesinden izin verebilirsin.'), 'no-speech': 'Ses algılanamadı. Mikrofona yaklaşıp tekrar dene.', network: 'Konuşma tanıma için internet bağlantısı gerekiyor.', 'audio-capture': 'Mikrofon bulunamadı.' }[e.error] || 'Konuşma tanıma çalışmadı: ' + e.error);
    r.onend = () => { this.rec = null; onend(); }; r.start();
  }
};

/* Metin karşılaştırma */
const CONTR = [[/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\blet's\b/g, 'let us'],
  [/\b(it|he|she|that|there|here|what|where|who|how|when)'s\b/g, '$1 is'], [/\bi'd like\b/g, 'i would like'], [/\bokay\b/g, 'ok'], [/\bcolour/g, 'color'], [/\bfavourite/g, 'favorite'], [/\bneighbour/g, 'neighbor'], [/\bgrey\b/g, 'gray'], [/\bcentre\b/g, 'center'], [/\btheatre\b/g, 'theater'], [/\bmum\b/g, 'mom'], [/\bcosy\b/g, 'cozy']];
const NUMS = 'zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
function norm(s) {
  s = s.toLowerCase().replace(/[’‘`]/g, "'"); CONTR.forEach(([r, t]) => s = s.replace(r, t));
  return s.replace(/\b(\d|1[0-2])\b/g, (_, n) => NUMS[+n]).replace(/-/g, ' ').replace(/[^\p{L}\p{N}' ]/gu, '').replace(/\s+/g, ' ').trim();
}
/* Hedef kelimelerden hangileri söylendi/yazıldı (en uzun ortak alt dizi) */
function compareWords(target, said) {
  const a = norm(target).split(' '), b = norm(said).split(' '), n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = []; let i = 0, j = 0;
  while (i < n) { if (j < m && a[i] === b[j]) { hit.push(true); i++; j++; } else if (j < m && L[i][j + 1] >= L[i + 1][j]) j++; else { hit.push(false); i++; } }
  return { words: a.map((w, k) => ({ w, ok: hit[k] })), score: Math.round(2 * L[0][0] / (n + m) * 100) };
}
