/* Seslendirme (İngiliz/Amerikan), konuşma tanıma ve telaffuz puanlaması */
const Speech = {
  voices: [], ok: 'speechSynthesis' in window,
  /* Önce ses/ klasöründeki doğal kayıtlar çalınır; kayıt yoksa cihazın en iyi sesi kullanılır. */
  rec2: {}, au: null, tok: 0,
  init() {
    ['en-US', 'en-GB'].forEach(a => this.source('Hello! This is how I sound. Nice to meet you.', a).then(src => { const p = new Audio(); p.preload = 'auto'; p.onloadeddata = () => { this.rec2[a] = true; console.info('SES ' + a + ' hazır'); }; p.onerror = () => {}; p.src = src; }).catch(() => {}));
    if (window.AndroidApp) document.addEventListener('visibilitychange', () => { if (document.hidden) this.stop(); });
    if (!this.ok) return; const l = () => { this.voices = speechSynthesis.getVoices().filter(v => /^en[-_](US|GB)/i.test(v.lang) && this.clean(v)); }; l(); speechSynthesis.onvoiceschanged = l;
  },
  /* Apple'ın şaka ve eski robot sesleri (adları sistem diline göre değişir) listeye girmesin */
  clean: v => window.AndroidApp || !v.localService || !/Mac|iPhone|iPad/.test(navigator.platform) || /samantha|alex|ava|allison|susan|\btom\b|evan|joelle|noelle|nathan|zoe|nicky|aaron|daniel|kate|serena|oliver|jamie|stephanie|malcolm|arthur|martha|siri/i.test(v.name),
  file: (t, a) => `ses/${a === 'en-GB' ? 'gb' : 'us'}/${sesKimlik(sesMetni(t))}.ogg`,
  /* Android'in WebView'i ses dosyasını bölüm bölüm isteyemediği için dosya önce belleğe alınır */
  async source(t, a) { const f = this.file(t, a); if (!window.AndroidApp) return f; const r = await fetch(f); if (!r.ok) throw new Error('kayıt yok'); return URL.createObjectURL(await r.blob()); },
  forAccent(a = Store.settings.accent) {
    const rank = v => /natural|premium|enhanced|neural|geliştirilmiş/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : /ava|zoe|evan|serena|kate|samantha|daniel/i.test(v.name) ? 2 : 3;
    return this.voices.filter(v => v.lang.replace('_', '-') === a).sort((x, y) => rank(x) - rank(y));
  },
  async say(text, o = {}) {
    const a = o.accent || Store.settings.accent, tok = (this.hush(), this.tok);
    if (!this.rec2[a] || Store.settings.voice) return this.tts(text, a, o);
    let bitti = false; const yedek = () => { if (!bitti && tok === this.tok) { bitti = true; this.tts(text, a, o); } };
    try {
      const src = await this.source(text, a); if (tok !== this.tok) return;
      const p = this.au = this.au || new Audio(); if (this.url) URL.revokeObjectURL(this.url); this.url = src.startsWith('blob:') ? src : null;
      p.onended = () => { if (!bitti && tok === this.tok) { bitti = true; o.onend && o.onend(); } }; p.onerror = yedek;
      p.src = src; p.defaultPlaybackRate = p.playbackRate = Math.max(.6, (Store.settings.rate / .95) * (o.rate ? Math.max(o.rate, .7) : 1)); await p.play();
    } catch (e) { if (e.name !== 'AbortError') yedek(); }
  },
  tts(text, a, { rate = 1, onend }) {
    if (!this.ok) { toast('Tarayıcın seslendirmeyi desteklemiyor.'); onend && onend(); return; }
    const u = new SpeechSynthesisUtterance(sesMetni(text)), vs = this.forAccent(a);
    u.lang = a; u.voice = vs.find(v => v.name === Store.settings.voice) || vs[0] || null; u.rate = Store.settings.rate * rate;
    if (onend) { u.onend = onend; u.onerror = onend; }
    this.cur = u; speechSynthesis.speak(u);
  },
  hush() { this.tok++; if (this.au) this.au.pause(); if (this.ok) speechSynthesis.cancel(); },
  stop() { this.hush(); if (this.rec) { try { this.rec.abort(); } catch {} this.rec = null; } },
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
