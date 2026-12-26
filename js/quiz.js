/* Soru üreticileri + soru oynatıcısı */
const qKey = q => [q.t, q.big || q.ask, q.a || ''].join('§');
const trParts = s => s.toLocaleLowerCase('tr').replace(/\(.*?\)/g, '').split(/[,;]/).map(x => x.trim()).filter(Boolean);
const sameMeaning = (a, b) => { const B = trParts(b.tr); return a.en.toLowerCase() === b.en.toLowerCase() || trParts(a.tr).some(x => B.includes(x)); };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PROPER = new Set();
function buildProper() { DATA.sentences.forEach(s => s.en.split(' ').slice(1).forEach(w => { w = w.replace(/[^\p{L}'.-]/gu, ''); if (/^[A-Z]/.test(w)) PROPER.add(w); })); ['Ali', 'I', "I'm", "I've", "I'll", "I'd"].forEach(x => PROPER.add(x)); }

function distractors(w, n = 3) {
  const li = LEVELS.indexOf(w.lvl), good = x => x !== w && !sameMeaning(x, w);
  let p = DATA.words.filter(x => x.pos === w.pos && Math.abs(LEVELS.indexOf(x.lvl) - li) <= 1 && good(x));
  if (p.length < n) p = DATA.words.filter(x => Math.abs(LEVELS.indexOf(x.lvl) - li) <= 1 && good(x));
  const out = []; for (const x of shuffle(p)) { if (!out.some(o => sameMeaning(o, x))) out.push(x); if (out.length === n) break; } return out;
}
const Gen = {
  enTr(w) { return { t: 'choice', kind: 'Kelime', ask: 'Bu kelimenin Türkçesi hangisi?', big: w.en, say: w.en, opts: shuffle([w, ...distractors(w)]).map(x => x.tr), a: w.tr, ex: `${w.ex} — ${w.extr}`, wid: w.id }; },
  trEn(w) { return { t: 'choice', kind: 'Kelime', ask: 'Bu kelimenin İngilizcesi hangisi?', big: w.tr, sub: POS[w.pos], opts: shuffle([w, ...distractors(w)]).map(x => x.en), a: w.en, after: w.en, ex: `${w.ex} — ${w.extr}`, wid: w.id, en: true }; },
  gap(w, typed) {
    const re = new RegExp(`(^|[^\\p{L}])(${reEsc(w.en)})(?![\\p{L}'])`, 'iu'), m = w.ex.match(re); if (!m) return Gen.trEn(w);
    const big = w.ex.replace(re, '$1_____');
    return typed ? { t: 'type', kind: 'Boşluk doldurma', ask: 'Boşluğa gelen kelimeyi yaz.', big, sub: w.extr, hint: w.en[0] + '…', a: w.en, after: w.ex, wid: w.id, ex: `${w.en}: ${w.tr}` }
      : { t: 'choice', kind: 'Cümlede kelime', ask: 'Cümleye uygun kelimeyi seç.', big, sub: w.extr, opts: shuffle([w, ...distractors(w)]).map(x => x.en), a: w.en, after: w.ex, wid: w.id, ex: `${w.en}: ${w.tr}`, en: true };
  },
  write(w) { return { t: 'type', kind: 'Yazma', ask: 'İngilizcesini yaz.', big: w.tr, sub: `${POS[w.pos]} · ${w.en.length} karakter, “${w.en[0]}” ile başlar`, a: w.en, after: w.en, wid: w.id, ex: `${w.ex} — ${w.extr}` }; },
  match(ws) { return { t: 'match', kind: 'Eşleştirme', ask: 'Kelimeleri anlamlarıyla eşleştir.', big: ws.map(w => w.en).join(', '), pairs: ws.map(w => ({ en: w.en, tr: w.tr, wid: w.id })) }; },
  word(w, i = Math.random() * 5 | 0) { return [Gen.enTr, Gen.trEn, x => Gen.gap(x), x => Gen.gap(x, true), Gen.write][i % 5](w); },
  vocab(ws) {
    const L = shuffle(ws), out = []; let i = 0;
    while (i < L.length) { const g = L.slice(i, i + 4); if (L.length >= 8 && i % 12 === 8 && g.length === 4 && !g.some((a, x) => g.some((b, y) => x < y && sameMeaning(a, b)))) { out.push(Gen.match(g)); i += 4; } else { out.push(Gen.word(L[i], i)); i++; } }
    return out;
  },
  grammar(g) { return g.qs.map(q => ({ t: 'choice', kind: 'Gramer', ask: g.title, big: q.q, opts: shuffle(q.opts), a: q.a, ex: q.ex, after: q.q.includes('___') && !q.a.includes('/') && !/[ğşıçöü]/i.test(q.q) ? q.q.replace('___', q.a === '-' ? '' : q.a).replace(/\s*\(.*?\)/g, '') : null, en: true })); },
  tokens(s) { const t = s.en.replace(/[.?!]$/, '').split(' '); const f = t[0].replace(/,/g, ''); if (!PROPER.has(f)) t[0] = t[0][0].toLowerCase() + t[0].slice(1); return t; },
  order(s) { const tk = Gen.tokens(s); let sh = shuffle(tk), k = 0; while (sh.join(' ') === tk.join(' ') && k++ < 9) sh = shuffle(tk); return { t: 'order', kind: 'Cümle kurma', ask: 'Kelimeleri doğru sıraya koy.', big: s.tr, words: sh, a: s.en, after: s.en }; },
  translate(s) { return { t: 'type', kind: 'Çeviri', ask: 'Bu cümleyi İngilizceye çevir.', big: s.tr, a: s.en, after: s.en, free: true, long: true }; },
  toTr(s) { return { t: 'choice', kind: 'Çeviri', ask: 'Bu cümlenin anlamı hangisi?', big: s.en, say: s.en, opts: Gen.trOpts(s), a: s.tr }; },
  trOpts(s) { const len = s.en.split(' ').length, p = shuffle(DATA.sentences.filter(x => x.lvl === s.lvl && x.tr !== s.tr)).sort((a, b) => Math.abs(a.en.split(' ').length - len) - Math.abs(b.en.split(' ').length - len)).slice(0, 25); return shuffle([s.tr, ...pick(p, 3).map(x => x.tr)]); },
  listen(s) { return { t: 'choice', kind: 'Dinleme', ask: 'Dinle ve anlamını seç.', audio: s.en, big: '', opts: Gen.trOpts(s), a: s.tr, ex: s.en, akey: s.en }; },
  dictation(s) { return { t: 'type', kind: 'Dikte', ask: 'Duyduğun cümleyi yaz.', audio: s.en, big: '', a: s.en, ex: s.tr, long: true }; },
  sents(lvl, n, max = 99) { return pick(DATA.sentences.filter(s => s.lvl === lvl && s.en.split(' ').length <= max), n); },
  reading(r) { return r.qs.map(q => ({ t: 'choice', kind: 'Okuma', ask: r.en, big: q.q, opts: shuffle(q.opts), a: q.a, en: true })); },
  placement() { return LEVELS.flatMap(l => [...pick(DATA.grammar.filter(g => g.lvl === l && !['alfabe', 'sesler'].includes(g.id)), 3).map(g => pick(Gen.grammar(g).filter(q => q.after), 1)[0] || Gen.grammar(g)[0]), ...pick(DATA.words.filter(w => w.lvl === l && w.pos !== 'phr'), 2).map(Gen.enTr)].map(q => ({ ...q, lvl: l }))); }
};

const Quiz = {
  start({ title, qs, onDone, back = '#/tests', silent = false, retry = true, type }) {
    qs = qs.filter(Boolean);
    if (!qs.length) { toast('Bu seçim için soru bulunamadı.'); return; }
    this.s = { title, qs: [...qs], total: qs.length, i: 0, ok: 0, onDone, back, silent, retry, type, first: true, wrong: [], res: [] };
    location.hash === '#/quiz' ? this.render() : location.hash = '#/quiz';
  },
  get q() { return this.s.qs[this.s.i]; },
  render() {
    const s = this.s; if (!s) { location.hash = '#/home'; return; }
    if (s.i >= s.qs.length) return this.finish();
    const q = this.q; s.done = false; s.sel = []; s.m = null;
    const rep = s.i >= s.total, pct = Math.round(s.i / s.qs.length * 100);
    let body = '';
    if (q.t === 'choice') body = `<div class="opts">${q.opts.map((o, i) => `<button class="opt ${q.en ? 'en' : ''}" data-act="qPick" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
    if (q.t === 'type') body = `<form data-form="qType"><label class="sr" for="qin">Cevabın</label>${q.long ? '<textarea id="qin" rows="2" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını İngilizce yaz"></textarea>' : '<input id="qin" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını İngilizce yaz">'}<button class="btn pri">Kontrol et</button></form>`;
    if (q.t === 'order') body = `<div class="line" id="line" aria-label="Kurduğun cümle"></div><div class="chips" id="bank"></div><div class="row"><button class="btn pri" data-act="qOrder">Kontrol et</button><button class="btn" data-act="qClear">Temizle</button></div>`;
    if (q.t === 'match') { s.m = { l: null, bad: new Set(), left: q.pairs.length }; body = `<div class="match"><div>${shuffle(q.pairs).map(p => `<button class="opt en" data-act="qMatch" data-side="l" data-k="${esc(p.wid)}">${esc(p.en)}</button>`).join('')}</div><div>${shuffle(q.pairs).map(p => `<button class="opt" data-act="qMatch" data-side="r" data-k="${esc(p.wid)}">${esc(p.tr)}</button>`).join('')}</div></div>`; }
    mount(`<section class="quiz"><header class="qhead"><button class="btn ghost" data-act="qQuit">${ico('x')} Çık</button><div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="muted num">${rep ? 'Tekrar' : `${s.i + 1} / ${s.total}`}</span></header>
      <p class="muted">${esc(s.title)} · ${esc(q.kind)}</p><h1 class="qask">${esc(q.ask)}</h1>
      ${q.audio ? `<div class="row"><button class="btn pri big" data-say="${esc(q.audio)}">${ico('spk')} Dinle</button><button class="btn" data-say="${esc(q.audio)}" data-rate="0.65">Yavaş dinle</button></div>` : q.t === 'match' ? '' : `<p class="qbig ${q.t === 'choice' && (q.say || q.en) || q.kind === 'Boşluk doldurma' ? 'en' : ''}">${esc(q.big)} ${q.say ? spk(q.say) : ''}</p>`}
      ${q.sub ? `<p class="muted">${esc(q.sub)}</p>` : ''}${body}<div id="fb" aria-live="polite"></div>${q.t === 'match' ? '' : `<button class="btn ghost" id="skip" data-act="qSkip">Bilmiyorum</button>`}</section>`);
    if (q.t === 'order') this.chips();
    if (q.audio) setTimeout(() => Speech.say(q.audio), 250);
    const inp = $('#qin'); if (inp) inp.focus();
  },
  chips() { const s = this.s, w = this.q.words; $('#line').innerHTML = s.sel.map((i, k) => `<button class="chip on" data-act="qUn" data-k="${k}">${esc(w[i])}</button>`).join('') || '<span class="muted">Aşağıdaki kelimelere sırayla dokun</span>'; $('#bank').innerHTML = w.map((x, i) => `<button class="chip" data-act="qAdd" data-i="${i}" ${s.sel.includes(i) ? 'disabled' : ''}>${esc(x)}</button>`).join(''); },
  answer(ok, given) {
    const s = this.s, q = this.q; if (s.done) return; s.done = true; s.last = { ok, given };
    const firstTry = s.i < s.total;
    if (firstTry) { s.res.push(ok); if (ok) s.ok++; Store.bump({ ans: 1, ok: ok ? 1 : 0 }); }
    if (q.t === 'match') q.pairs.forEach(p => Store.grade(p.wid, !s.m.bad.has(p.wid))); else if (q.wid && firstTry && !s.silent) Store.grade(q.wid, ok);
    if (s.silent) { s.i++; return this.render(); }
    if (!ok) { if (q.t !== 'match') { Store.addMistake(q); if (firstTry) s.wrong.push(q); } if (s.retry && firstTry && q.t !== 'match') s.qs.push(q); }
    else if (Store.mem.mistakes.has(qKey(q)) && s.type === 'mistakes') Store.del('mistakes', qKey(q));
    document.querySelectorAll('.quiz .opt,.quiz .chip,.quiz form *,.quiz [data-act=qOrder],.quiz [data-act=qClear]').forEach(b => b.disabled = true);
    document.querySelectorAll('.quiz [data-act=qPick]').forEach(b => { const v = q.opts[b.dataset.i]; if (v === q.a) b.classList.add('good'); else if (v === given) b.classList.add('bad'); });
    const say = q.after || q.audio || q.say, cmp = !ok && given && q.long ? compareWords(q.a, given) : null; $('#skip') && $('#skip').remove();
    $('#fb').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><strong>${ok ? ico('check') + 'Doğru' : ico('x') + 'Yanlış'}</strong>${ok && q.t !== 'type' && q.t !== 'order' || !q.a ? '' : `<p class="en">${cmp ? cmp.words.map(x => `<span class="${x.ok ? '' : 'miss'}">${esc(x.w)}</span>`).join(' ') + `<br><b>${esc(q.a)}</b>` : esc(q.a)}</p>`}${q.ex ? `<p>${esc(q.ex)}</p>` : ''}
      <div class="row"><button class="btn pri" data-act="qNext" id="nx">Devam et</button>${say ? `<button class="btn" data-say="${esc(say)}">${ico('spk')} Dinle</button>` : ''}${!ok && q.free && given ? '<button class="btn ghost" data-act="qOverride">Benim cevabım da doğruydu</button>' : ''}</div></div>`;
    $('#nx').focus({ preventScroll: true });
    if (say && !q.audio && !/_/.test(say)) Speech.say(say);
  },
  override() { const s = this.s, q = this.q; if (s.i < s.total) { s.ok++; s.res[s.i] = true; Store.bump({ ok: 1 }); if (s.retry) s.qs.pop(); s.wrong.pop(); } Store.del('mistakes', qKey(q)); this.next(); },
  next() { this.s.i++; Speech.stop(); this.render(); },
  finish() {
    const s = this.s, pct = Math.round(s.ok / s.total * 100); this.s = null;
    if (s.type) Store.addTest(s.title, s.ok, s.total);
    const extra = s.onDone ? s.onDone({ ok: s.ok, total: s.total, pct, res: s.res }) : '';
    mount(`<section class="quiz result"><p class="muted">${esc(s.title)}</p><h1>${extra && extra.title || (pct >= 80 ? 'Çok iyi!' : pct >= 60 ? 'İyi iş!' : 'Biraz daha tekrar gerek')}</h1>${ring(pct, `<b>%${pct}</b>`, 'Sonuç').replace('class="ring"', 'class="ring" style="--s:150px"')}<p>${s.total} sorudan ${s.ok} tanesini ilk denemede doğru yaptın.</p>${extra && extra.html || ''}
      ${!s.silent && s.wrong.length ? `<h2>Tekrar bak</h2><ul class="plain">${s.wrong.map(q => `<li><span class="muted">${esc(q.big || q.ex || q.ask)}</span><br><b class="en">${esc(q.a)}</b> ${/[ğşı]/.test(q.a) ? '' : spk(q.after || q.a)}</li>`).join('')}</ul>` : ''}<div class="row"><a class="btn pri" href="${s.back}">Devam et</a><a class="btn" href="#/home">Ana sayfa</a></div></section>`);
  }
};
const checkTyped = (q, v) => norm(v) === norm(q.a) || trParts(q.a).some(x => norm(x) === norm(v));
Object.assign(ACT, {
  qPick: el => { const v = Quiz.q.opts[el.dataset.i]; Quiz.answer(v === Quiz.q.a, v); },
  qSkip: () => Quiz.answer(false, ''), qNext: () => Quiz.next(), qOverride: () => Quiz.override(),
  qQuit: () => { const b = Quiz.s.back; Quiz.s = null; Speech.stop(); location.hash = b; },
  qAdd: el => { Quiz.s.sel.push(+el.dataset.i); Quiz.chips(); }, qUn: el => { Quiz.s.sel.splice(+el.dataset.k, 1); Quiz.chips(); }, qClear: () => { Quiz.s.sel = []; Quiz.chips(); },
  qOrder: () => { const s = Quiz.s, v = s.sel.map(i => Quiz.q.words[i]).join(' '); if (s.sel.length < Quiz.q.words.length) return toast('Bütün kelimeleri kullan.'); Quiz.answer(norm(v) === norm(Quiz.q.a), v); },
  qMatch: el => {
    const m = Quiz.s.m; if (el.dataset.side === 'l') { document.querySelectorAll('[data-side=l]').forEach(b => b.classList.remove('sel')); el.classList.add('sel'); m.l = el; Speech.say(el.textContent); return; }
    if (!m.l) return toast('Önce soldan bir kelime seç.');
    if (m.l.dataset.k === el.dataset.k) { [m.l, el].forEach(b => { b.classList.remove('sel'); b.classList.add('good'); b.disabled = true; }); m.l = null; if (!--m.left) Quiz.answer(!m.bad.size); }
    else { m.bad.add(m.l.dataset.k); el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); }
  }
});
FORMS.qType = () => { const v = $('#qin').value.trim(); if (!v) return toast('Önce cevabını yaz.'); Quiz.answer(checkTyped(Quiz.q, v), v); };
