/* Olaylar, çalışma akışları, yönlendirme ve başlangıç */
const NAV = [['Öğren', [['home', 'Ana sayfa'], ['lessons', 'Dersler'], ['grammar', 'Gramer'], ['words', 'Kelimeler']]], ['Pratik yap', [['sentences', 'Cümle kurma'], ['speaking', 'Konuşma'], ['listening', 'Dinleme'], ['dialogs', 'Konuşmalar']]], ['Ölç', [['tests', 'Testler'], ['progress', 'İlerlemem'], ['settings', 'Ayarlar']]]];
const TABS = [['home', 'Ana sayfa'], ['lessons', 'Dersler'], ['words', 'Kelimeler'], ['tests', 'Testler']];
const navLink = ([p, l]) => `<a href="#/${p}" data-p="${p}">${ico(p)}${l}</a>`;

function startStudy(ws, title, back = '#/words') {
  if (!ws.length) return toast('Bu listede çalışılacak kelime yok.');
  UI.study = { ws, i: 0, title, back }; location.hash === '#/study' ? V.study() : location.hash = '#/study';
}
V.study = () => {
  const s = UI.study; if (!s) { location.hash = '#/home'; return; }
  const w = s.ws[s.i]; if (!w) { UI.study = null; return Quiz.start({ title: s.title, qs: Gen.vocab(s.ws), back: s.back, type: 'study' }); }
  mount(`<section class="quiz"><header class="qhead"><a class="btn ghost" href="${s.back}">${ico('x')} Çık</a>${bar(Math.round(s.i / s.ws.length * 100), 'İlerleme')}<span class="muted num">${s.i + 1} / ${s.ws.length}</span></header><p class="muted">${esc(s.title)} · Önce tanış, sonra test</p>
  <div class="card stage"><p class="qbig en">${esc(w.en)}</p>${w.ipa ? ipaLine(w.ipa) : ''}<p class="mean">${esc(w.tr)} <span class="muted sm">${POS[w.pos]}</span></p><p><span class="en">${esc(w.ex)}</span> ${spk(w.ex)}<br><span class="tr">${esc(w.extr)}</span></p><div class="row mid"><button class="btn" data-say="${esc(w.en)}">${ico('spk')} Dinle</button><button class="btn" data-say="${esc(w.en)}" data-rate="0.65">Yavaş</button></div></div>
  <div class="row mid"><button class="btn" data-act="stKnow">Bunu zaten biliyorum</button><button class="btn pri" id="nx" data-act="stNext">${s.i === s.ws.length - 1 ? 'Teste geç' : 'Sonraki kelime'}</button></div></section>`);
  $('#nx').focus(); Speech.say(w.en);
};

function placementResult({ res }) {
  let lvl = 'A1';
  for (let i = 0; i < 6; i++) { const ok = res.slice(i * 5, i * 5 + 5).filter(Boolean).length; if (ok >= 3) lvl = LEVELS[Math.min(5, i + (i < 5 ? 1 : 0))]; else { lvl = LEVELS[i]; break; } }
  Store.set('level', lvl); Store.set('placed', true); UI.ll = UI.sl = UI.li = null;
  return { title: `Başlangıç seviyen: ${lvl} ${LEVEL_NAMES[lvl]}`, html: `<p>Dersler ve günlük kelimeler artık ${lvl} seviyesinden gelecek. Ayarlar’dan istediğin zaman değiştirebilirsin.</p>` };
}
const EXAMS = {
  place: () => ({ title: 'Seviye belirleme sınavı', qs: Gen.placement(), silent: true, onDone: placementResult }),
  mistakes: () => ({ title: 'Yanlışlarım', qs: shuffle([...Store.mem.mistakes.values()]).slice(0, 20).map(m => m.q), type: 'mistakes' }),
  vocab: (l, n) => ({ title: `Kelime testi ${l}`, qs: Gen.vocab(pick(DATA.words.filter(w => w.lvl === l), n)) }),
  gram: (l, n) => ({ title: `Gramer testi ${l}`, qs: pick(DATA.grammar.filter(g => g.lvl === l).flatMap(Gen.grammar), n) }),
  order: (l, n) => ({ title: `Cümle kurma testi ${l}`, qs: Gen.sents(l, n).map(Gen.order) }),
  trans: (l, n) => ({ title: `Çeviri testi ${l}`, qs: Gen.sents(l, n).map((s, i) => i % 2 ? Gen.translate(s) : Gen.toTr(s)) }),
  listen: (l, n) => ({ title: `Dinleme testi ${l}`, qs: Gen.sents(l, n, 10).map((s, i) => i % 3 === 2 ? Gen.dictation(s) : Gen.listen(s)) }),
  general: (l, n) => { const k = Math.ceil(n / 5); return { title: `Genel tekrar sınavı ${l}`, qs: shuffle([...pick(DATA.words.filter(w => w.lvl === l), k).map((w, i) => Gen.word(w, i)), ...pick(DATA.grammar.filter(g => g.lvl === l).flatMap(Gen.grammar), k), ...Gen.sents(l, k).map(Gen.order), ...Gen.sents(l, k, 9).map(Gen.translate), ...Gen.sents(l, k).map(Gen.listen)]).slice(0, n) }; }
};
const lesson = id => DATA.lessons.find(l => l.id === id);
const gSents = g => [...g.pos, ...g.neg, ...g.ask, ...g.daily].filter(usable);
const setter = (o, k, v, view) => { o[k] = v; view(); };
const wid = el => el.closest('[data-id]').dataset.id;
const byLen = a => a.sort((x, y) => x.en.length - y.en.length);

Object.assign(ACT, {
  exam: el => { const e = EXAMS[el.dataset.k](lv2(), +UI.tests.n); Quiz.start({ type: el.dataset.k, back: el.dataset.k === 'place' ? '#/home' : '#/tests', ...e }); },
  review: () => Quiz.start({ title: 'Günlük tekrar', qs: Gen.vocab(Store.due().slice(0, 20)), back: '#/home', type: 'review' }),
  learn: () => { const left = Store.settings.dailyNew - (Store.today().nw || 0); startStudy(Store.newWords(left > 0 ? Math.min(left, 10) : 5), 'Yeni kelimeler', '#/home'); },
  studyList: () => startStudy(pick(V.filtered(), 10), 'Kelime çalışması'),
  stNext: () => { const s = UI.study; Store.introduce(s.ws[s.i].id); s.i++; V.study(); },
  stKnow: () => { const s = UI.study; Store.markLearned(s.ws[s.i].id, true); s.ws.splice(s.i, 1); if (!s.ws.length) { location.hash = s.back; return; } V.study(); },
  lStep: el => { UI.step = +el.dataset.i; Speech.stop(); V.lesson(UI.lid); scrollTo(0, 0); },
  lWords: el => { const l = lesson(el.dataset.id); l.words.forEach(w => Store.introduce(w.id)); Quiz.start({ title: l.title, qs: Gen.vocab(l.words), back: '#/lesson/' + l.id, type: 'lesson' }); },
  lSent: el => { const l = lesson(el.dataset.id), s = byLen(gSents(l.g)); const more = byLen(Gen.sents(l.lvl, 6)); const src = [...s, ...more].slice(0, 10); Quiz.start({ title: 'Cümle kurma: ' + l.title, qs: src.map((x, i) => i % 3 === 2 ? Gen.translate(x) : Gen.order(x)), back: '#/lesson/' + l.id, type: 'lesson' }); },
  lTest: el => { const l = lesson(el.dataset.id), s = pick(gSents(l.g), 3); Quiz.start({ title: 'Ders testi: ' + l.title, qs: [...shuffle(Gen.grammar(l.g)), ...pick(l.words, 4).map((w, i) => Gen.word(w, i)), ...s.map((x, i) => i === 2 ? Gen.listen({ ...x, lvl: l.lvl }) : Gen.order(x))], back: '#/lessons', type: 'lesson', onDone: ({ pct }) => { Store.finishLesson(l.id, pct); const nx = DATA.lessons[DATA.lessons.indexOf(l) + 1]; UI.step = 0; return { html: pct >= 60 ? `<p>Ders tamamlandı.${nx ? ` Sıradaki: <a href="#/lesson/${nx.id}">${esc(nx.title)}</a>` : ''}</p>` : `<p>Dersi tamamlamak için %60 gerekiyor. <a href="#/lesson/${l.id}">Konuya dön</a> ve yeniden dene.</p>` }; } }); },
  gTest: el => { const g = DATA.grammar.find(x => x.id === el.dataset.id); Quiz.start({ title: 'Mini test: ' + g.title, qs: [...shuffle(Gen.grammar(g)), ...pick(gSents(g), 3).map(Gen.order)], back: '#/grammar/' + g.id, type: 'gram' }); },
  rTest: el => Quiz.start({ title: 'Okuma: ' + DATA.readings[el.dataset.i].en, qs: Gen.reading(DATA.readings[el.dataset.i]), back: el.dataset.b, type: 'reading' }),
  sPlay: el => { const l = lv('sl'), k = el.dataset.k, s = byLen(Gen.sents(l, 10)), g = w => Gen.gap(w, Math.random() < .5); Quiz.start({ title: `Cümle kurma ${l}`, back: '#/sentences', type: 'sent', qs: k === 'gap' ? pick(DATA.words.filter(w => w.lvl === l), 10).map(g) : s.map((x, i) => k === 'order' ? Gen.order(x) : k === 'tr' ? Gen.translate(x) : i % 3 === 0 ? Gen.order(x) : i % 3 === 1 ? Gen.translate(x) : g(pick(DATA.words.filter(w => w.lvl === l), 1)[0])) }); },
  liPlay: el => { const l = lv('li'), k = el.dataset.k; Quiz.start({ title: `Dinleme ${l}`, back: '#/listening', type: 'listen', qs: k === 'word' ? pick(DATA.words.filter(w => w.lvl === l), 10).map(w => { const q = Gen.enTr(w); return { ...q, ask: 'Duyduğun kelimenin anlamı hangisi?', audio: w.en, big: '', say: null, kind: 'Dinleme', ex: `${w.en} — ${w.ex}` }; }) : Gen.sents(l, 10, k === 'dict' ? 9 : 99).map(k === 'dict' ? Gen.dictation : Gen.listen) }); },
  dPlay: el => { const d = DATA.dialogs.find(x => x.id === el.dataset.id); const tok = UI.play = {}; const A = d.turns[0].who; const go = i => { document.querySelectorAll('.turn').forEach(t => t.classList.toggle('now', +t.dataset.n === i)); if (UI.play !== tok || i >= d.turns.length || !location.hash.endsWith(d.id)) return; const t = d.turns[i]; Speech.say(t.en, { accent: t.who === A ? undefined : Store.settings.accent === 'en-US' ? 'en-GB' : 'en-US', onend: () => setTimeout(() => go(i + 1), 350) }); }; go(0); },
  dTr: () => $('#dlg').classList.toggle('notr'),
  dTest: el => { const d = DATA.dialogs.find(x => x.id === el.dataset.id), s = [...d.keys, ...d.turns].filter(usable).filter((x, i, a) => a.findIndex(y => y.en === x.en) === i).map(x => ({ ...x, lvl: d.lvl })); Quiz.start({ title: d.title, back: '#/dialogs/' + d.id, type: 'dialog', qs: pick(s, 8).map((x, i) => i % 3 === 0 ? Gen.listen(x) : i % 3 === 1 ? Gen.order(x) : Gen.translate(x)) }); },
  fav: el => { const id = wid(el); Store.saveW(id, { fav: !(Store.w(id) || {}).fav }); swapCard(el); },
  learned: el => { const id = wid(el), on = Store.status(id) !== 'learned'; Store.markLearned(id, on); swapCard(el); },
  delWord: el => { const id = wid(el); DATA.words.splice(DATA.words.findIndex(w => w.id === id), 1); DATA.byId.delete(id); Store.del('custom', id); Store.del('words', id); V.wordList(); toast('Kelime silindi.'); },
  more: () => { UI.w.n += 40; V.wordList(); },
  setLL: el => setter(UI, 'll', el.dataset.v, V.lessons), setGL: el => setter(UI, 'gl', el.dataset.v, V.grammar), setSL: el => setter(UI, 'sl', el.dataset.v, V.sentences), setLI: el => setter(UI, 'li', el.dataset.v, V.listening),
  tLvl: el => setter(UI.tests, 'lvl', el.dataset.v, V.tests), tN: el => setter(UI.tests, 'n', el.dataset.v, V.tests), spMode: el => setter(UI.sp, 'mode', el.dataset.v, V.speaking), spLvl: el => setter(UI.sp, 'lvl', el.dataset.v, V.speaking),
  spNext: () => { UI.spk.i++; Speech.stop(); V.speaking(); Speech.say(UI.spk.cur.en); },
  mic: el => {
    if (Speech.rec) { Speech.rec.stop(); return; }
    Speech.hush(); const t = UI.spk.cur.en; $('#micl').textContent = 'Dinliyorum…'; el.classList.add('live'); $('#spr').innerHTML = '';
    const out = h => { const r = $('#spr'); if (r) r.innerHTML = h; };
    try { Speech.listen({
      onresult: alts => { const best = alts.map(a => ({ a, ...compareWords(t, a) })).sort((x, y) => y.score - x.score)[0]; Store.bump({ ans: 1, ok: best.score >= 80 ? 1 : 0 }); out(`<p class="score">%${best.score}</p><p>${best.score >= 90 ? 'Çok anlaşılır!' : best.score >= 70 ? 'İyi, işaretli kelimeleri tekrar dene.' : 'Yavaş dinle ve parça parça tekrar et.'}</p><p class="qbig en">${best.words.map(w => `<span class="${w.ok ? 'hit' : 'miss'}">${esc(w.w)}</span>`).join(' ')}</p><p class="muted">Anlaşılan: <span class="en">${esc(best.a)}</span></p>`); },
      onerror: m => out(`<p class="empty">${esc(m)}</p>`), onend: () => { if ($('#micl')) $('#micl').textContent = 'Konuşmak için dokun'; el.classList.remove('live'); } }); } catch (e) { Speech.rec = null; $('#micl').textContent = 'Konuşmak için dokun'; el.classList.remove('live'); toast('Mikrofon başlatılamadı. Tekrar dene.'); }
  },
  recd: async el => {
    if (UI.mr) { UI.mr.stop(); return; }
    try {
      if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error('yok');
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }), mr = UI.mr = new MediaRecorder(st), ch = []; mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { UI.mr = null; st.getTracks().forEach(t => t.stop()); if (el.isConnected) { el.textContent = 'Sesimi kaydet'; const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(new Blob(ch, { type: mr.mimeType })); $('#spr').replaceChildren(a); a.play().catch(() => {}); } };
      mr.start(); el.textContent = 'Kaydı bitir'; setTimeout(() => mr.state === 'recording' && mr.stop(), 15000);
    } catch (e) { UI.mr = null; toast('Mikrofona erişilemedi. Tarayıcı iznini kontrol et.'); }
  },
  export: () => { if (window.AndroidApp) return AndroidApp.save(`ingilizce-yedek-${dayKey()}.json`, Store.exportAll()); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([Store.exportAll()], { type: 'application/json' })); a.download = `ingilizce-yedek-${dayKey()}.json`; a.click(); toast('Yedek dosyası indirildi.'); },
  reset: async el => { if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = 'Emin misin? Her şey silinecek'; setTimeout(() => { if (el.isConnected) { delete el.dataset.sure; el.textContent = 'İlerlemeyi sıfırla'; } }, 4000); return; } await Store.reset(); location.hash = '#/home'; location.reload(); },
  goLvl: el => { UI.ll = el.dataset.v; location.hash === '#/lessons' ? V.lessons() : location.hash = '#/lessons'; },
  menu: () => document.body.classList.toggle('open')
});
function swapCard(el) { const c = el.closest('.word'), w = DATA.byId.get(c.dataset.id); c.outerHTML = wordCard(w); }

FORMS.addWord = f => {
  const d = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim().replace(/\s+/g, ' ')]));
  if (!/^[a-zA-Z][a-zA-Z' .-]*$/.test(d.en)) return toast('İngilizce kelimede yalnızca harf, boşluk, kesme ve tire olabilir.');
  const w = { ...d, ipa: d.ipa.replace(/\//g, ''), cat: 'kendi', custom: true }, e = addWord(w);
  if (e) return toast(e.startsWith('tekrar') ? 'Bu kelime zaten kütüphanede.' : 'Eklenemedi: ' + e);
  Store.put('custom', w.id, w); UI.w = { q: '', lvl: '', cat: 'kendi', pos: '', st: '', n: 40 }; V.words(); toast('Kelime eklendi.');
};
FORMS.addProfile = async f => { const n = f.name.value.trim(), ps = Store.profiles(); if (!n) return; if (ps.includes(n)) return toast('Bu adda bir kullanıcı zaten var.'); localStorage.setItem('ing-profiles', JSON.stringify([...ps, n])); localStorage.setItem('ing-profile', n); location.hash = '#/home'; location.reload(); };

function applyTheme() { const t = Store.settings.theme; t === 'auto' ? delete document.documentElement.dataset.theme : document.documentElement.dataset.theme = t; if (window.AndroidApp && AndroidApp.bars) AndroidApp.bars(t === 'dark' || t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); }
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { UI.play = null; return Speech.say(s.dataset.say, { rate: +s.dataset.rate || 1 }); }
  const a = e.target.closest('[data-act]'); if (a && ACT[a.dataset.act]) return ACT[a.dataset.act](a);
  if (e.target.closest('#side a') || e.target.id === 'scrim') document.body.classList.remove('open');
});
document.addEventListener('submit', e => { e.preventDefault(); const f = FORMS[e.target.dataset.form]; f && f(e.target); });
document.addEventListener('input', e => { if (e.target.id === 'wq') { UI.w.q = e.target.value; UI.w.n = 40; clearTimeout(UI.t); UI.t = setTimeout(() => $('#wl') && V.wordList(), 150); } });
document.addEventListener('change', async e => {
  const t = e.target, d = t.dataset;
  if (d.ch) { UI.w[d.ch] = t.value; UI.w.n = 40; V.wordList(); }
  if (d.set) { Store.set(d.set, t.type === 'checkbox' ? t.checked : 'num' in d ? +t.value : t.value); if (d.set === 'theme') applyTheme(); if (d.set === 'accent') { Store.set('voice', ''); V.settings(); } if (d.set === 'level') { UI.ll = UI.sl = UI.li = UI.tests.lvl = UI.sp.lvl = null; } toast('Kaydedildi.'); }
  if ('prof' in d) { localStorage.setItem('ing-profile', t.value); location.hash = '#/home'; location.reload(); }
  if ('import' in d && t.files[0]) { try { await Store.importAll(await t.files[0].text()); location.reload(); } catch (err) { toast(err instanceof SyntaxError ? 'Bu dosya geçerli bir yedek değil.' : err.message); } }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.body.classList.remove('open');
  if (location.hash !== '#/quiz' || !Quiz.s || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName) && e.key !== 'Enter') return;
  if (e.target.tagName === 'TEXTAREA' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); FORMS.qType(); }
  else if (/^[1-4]$/.test(e.key) && Quiz.q.t === 'choice' && !Quiz.s.done) { const b = document.querySelectorAll('[data-act=qPick]')[e.key - 1]; b && b.click(); }
});
function route() {
  const [p, id] = location.hash.slice(2).split('/'), pg = p || 'home'; Speech.stop(); UI.play = null; if (UI.mr) UI.mr.stop();
  if (pg !== 'quiz') Quiz.s = null;
  document.body.classList.remove('open'); const sr = Store.streak(); $('#topx').innerHTML = sr ? `${ico('fire')}<span class="num">${sr} gün</span>` : tag(Store.settings.level);
  document.querySelectorAll('#side a, #tabs a').forEach(a => { const on = a.dataset.p === pg || pg === 'lesson' && a.dataset.p === 'lessons' || pg === 'reading' && a.dataset.p === 'listening' || (pg === 'oyun' || pg === 'makine') && a.dataset.p === 'sentences'; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.body.classList.toggle('focus', pg === 'quiz' || pg === 'study' || pg === 'oyun');
  try { pg === 'quiz' ? Quiz.render() : Object.hasOwn(V, pg) && !['filtered', 'wordList', 'none'].includes(pg) ? V[pg](id && decodeURIComponent(id)) : V.none(); }
  catch (e) { console.error(e); mount(`${head('Bu sayfa açılamadı')}<p>${esc(e.message)}</p><a class="btn" href="#/home">Ana sayfaya dön</a>`); }
  scrollTo(0, 0);
}
(async function init() {
  finalizeData(); buildProper(); Speech.init();
  if (DATA.errors.length) console.warn('İçerik uyarıları:', DATA.errors);
  await Store.open(localStorage.getItem('ing-profile') || Store.profiles()[0]);
  Store.mem.custom.forEach(w => { const e = addWord({ ...w }); if (e) console.warn(e); });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  document.querySelectorAll('.logo').forEach(l => l.insertAdjacentHTML('afterbegin', LOGO));
  $('#side nav').innerHTML = NAV.map(([t, l]) => `<div><b>${t}</b>${l.map(navLink).join('')}</div>`).join('');
  $('#tabs').innerHTML = TABS.map(navLink).join('') + `<button data-act="menu">${ico('menu')}Menü</button>`;
  applyTheme(); addEventListener('hashchange', route); route();
})();
