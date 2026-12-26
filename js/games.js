/* Cümle oyunları: "Cümleyi büyüt" ve "Cümle makinesi". Üst bölüm saf mantıktır (araçlar da kullanır), alt bölüm ekran. */

/* --- Cümleyi büyüt --- */
const plainW = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
/* İki basamak arasında tek parça eklendiyse {at, chunk} döndürür */
function growth(a, b) {
  const x = a.split(' '), y = b.split(' '), eq = (i, j) => plainW(x[i]) === plainW(y[j]); let p = 0, s = 0;
  while (p < x.length && eq(p, p)) p++;
  while (s < x.length - p && eq(x.length - 1 - s, y.length - 1 - s)) s++;
  return p + s === x.length && y.length > x.length ? { at: p, chunk: y.slice(p, y.length - s) } : null;
}
const growths = l => l.steps.slice(1).map((s, i) => growth(l.steps[i].en, s.en));
const growable = l => growths(l).every(Boolean);
const bare = c => c.join(' ').replace(/^[,\s]+|[,.?!\s]+$/g, '').replace(/^([A-Z])(?=[a-z])/, m => m);
/* Zaman ve koşul parçaları başa da gelebilir */
const FRONT = /^(every|yesterday|last|next|now|tonight|on (sun|mon|satur)days?|in the evening|in \d+|at the weekend|when|because|if|for (a|two)|after|before|in spite of|despite)\b/i;

/* --- Cümle makinesi --- */
const unlu = w => (w.toLowerCase().match(/[aeıioöuü]/g) || ['e']).pop();
const ek4 = w => ({ a: 'ı', ı: 'ı', e: 'i', i: 'i', o: 'u', u: 'u', ö: 'ü', ü: 'ü' }[unlu(w)]);
const lar = w => /[aıou]/.test(unlu(w)) ? 'lar' : 'ler';
/* Türkçe fiil çekimi: f = 3. tekil biçim, z = zaman, neg, k = kişi sırası */
function cekim(f, z, neg, k, soru) {
  const v = ek4(f), y = f.endsWith('ecek') || f.endsWith('acak') ? f.slice(0, -1) + 'ğ' : f, onlar = k === 5; let r = f;
  if (soru) {
    if (onlar) return `${f}${lar(f)} m${ek4(f + lar(f))}`;
    if (z === 2) { r = f + ['m', 'n', '', '', 'k'][k]; return `${r} m${ek4(r)}`; }
    return `${f} m${v}${[`y${v}m`, `s${v}n`, '', '', `y${v}z`][k]}`;
  }
  if (onlar) return f + lar(f);
  if (z === 2) return f + ['m', 'n', '', '', 'k'][k];
  if (z === 0 && neg) return k === 0 ? f.slice(0, -1) + 'm' : k === 4 ? f.slice(0, -1) + 'y' + v + 'z' : f + ['', `s${v}n`, '', ''][k];
  return k === 1 ? `${f}s${v}n` : k === 0 ? `${y}${v}m` : k === 4 ? `${y}${v}z` : f;
}
/* m: {kim, fiil, ne, yer, zaman, z, tip} → İngilizce parçalar ve Türkçe parçalar */
function makineKur(m) {
  const F = MAKINE.fiil[m.fiil], [base, s3, ing, past] = F.en, [S, Str] = MAKINE.kim[m.kim], uc = m.kim === 2 || m.kim === 3, be = m.kim === 0 ? 'am' : uc ? 'is' : 'are';
  const ne = F.ne[m.ne], yer = m.yer && MAKINE.yer[m.yer], zm = m.zaman >= 0 && m.zaman !== null ? MAKINE.zaman[m.z][m.zaman] : null, neg = m.tip === 1, soru = m.tip === 2;
  const s = soru && S !== 'I' ? S[0].toLowerCase() + S.slice(1) : S;
  const yrd = [uc ? 'does' : 'do', be, 'did', 'will'][m.z], en = [];
  if (soru) en.push(['fiil', yrd[0].toUpperCase() + yrd.slice(1)], ['kim', s], ['fiil', m.z === 1 ? ing : base]);
  else en.push(['kim', s], ['fiil', neg ? [`${uc ? "doesn't" : "don't"} ${base}`, `${be === 'am' ? 'am not' : be + "n't"} ${ing}`, `didn't ${base}`, `won't ${base}`][m.z] : [uc ? s3 : base, `${be} ${ing}`, past, `will ${base}`][m.z]]);
  en.push(['ne', ne[0]]); if (yer) en.push(['yer', yer[0]]); if (zm) en.push(['zaman', zm[0]]);
  const f = F.tr.split(' ')[m.z * 2 + (neg ? 1 : 0)].replace('~', ' '), tr = [['kim', Str]];
  if (zm) tr.push(['zaman', zm[1]]); if (yer) tr.push(['yer', yer[1]]); tr.push(['ne', ne[1]], ['fiil', cekim(f, m.z, neg, m.kim, soru)]);
  const son = soru ? '?' : '.'; return { en, tr, son, enT: en.map(x => x[1]).join(' ') + son, trT: tr.map(x => x[1]).join(' ') + son };
}
/* Görevler sabit bir listeden gelir; böylece sesleri önceden kaydedilebilir */
const GOREV_SAYISI = 80;
function gorev(seti, i) {
  let h = (seti * 1000 + i + 1) * 2654435761 >>> 0; const r = n => { h = Math.imul(h ^ h >>> 15, 2246822519) + 1013904223 >>> 0; return (h >>> 8) % n; };
  const fiil = r(MAKINE.fiil.length), F = MAKINE.fiil[fiil], yr = F.yer.split(' '), z = seti ? r(4) : r(2), uzun = i % 8;
  return { kim: r(6), fiil, ne: r(F.ne.length), z, tip: uzun < 2 ? 0 : r(3), yer: uzun > 4 ? yr[r(yr.length)] : null, zaman: uzun > 2 ? r(MAKINE.zaman[z].length) : null };
}
/* Seslendirilecek bütün metinler (tools/ses-liste.js) */
function sesMetinleri() {
  const T = new Set(['Hello! This is how I sound. Nice to meet you.']), add = t => t && !/[ğşıİ]/.test(t) && T.add(sesMetni(t));
  DATA.words.forEach(w => { add(w.en); add(w.ex); }); DATA.sentences.forEach(s => add(s.en));
  DATA.grammar.forEach(g => { [...g.pos, ...g.neg, ...g.ask, ...g.daily].forEach(s => add(s.en)); if (typeof Gen !== 'undefined') Gen.grammar(g).forEach(q => { add(q.after); add(q.a); }); });
  DATA.dialogs.forEach(d => [...d.turns, ...d.keys].forEach(s => add(s.en))); DATA.readings.forEach(r => add(r.E)); DATA.ladders.forEach(l => l.steps.forEach(s => add(s.en)));
  for (const st of [0, 1]) for (let i = 0; i < GOREV_SAYISI; i++) add(makineKur(gorev(st, i)).enT);
  return [...T];
}
const sesMetni = t => t.replace(/\s\/\s/g, '. ').replace(/\s*\([^)]*\)/g, '').replace(/\.\.\./g, '').replace(/\s+/g, ' ').trim();
/* Metinden dosya adı (cyrb53) */
function sesKimlik(t) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }

if (typeof V !== 'undefined') {
  const rekor = k => (Store.mem.kv.get('rekor') || {})[k] || 0;
  const rekorYaz = (k, p) => { if (p <= rekor(k)) return false; Store.put('kv', 'rekor', { ...(Store.mem.kv.get('rekor') || {}), [k]: p }); return true; };
  const puan = n => `<span class="pts num" aria-label="Puan">${ico('star')}${n}</span>`;

  /* --- Cümleyi büyüt ekranı --- */
  const O = { s: null };
  const ogren = (l, k) => { const others = DATA.ladders.filter(x => x !== l && Math.abs(LEVELS.indexOf(x.lvl) - LEVELS.indexOf(l.lvl)) < 2 && growable(x)).flatMap(x => growths(x).map(g => bare(g.chunk))), a = bare(growths(l)[k].chunk), n = a.split(' ').length; return shuffle([a, ...shuffle([...new Set(others)].filter(x => x !== a && !l.steps.some(s => s.en.includes(x)))).sort((x, y) => Math.abs(x.split(' ').length - n) - Math.abs(y.split(' ').length - n)).slice(0, 2)]); };
  function oyunBasla(lvl) {
    const at = DATA.ladders.filter(l => l.lvl === lvl && growable(l)), i = LEVELS.indexOf(lvl), near = DATA.ladders.filter(l => l.lvl !== lvl && LEVELS.indexOf(l.lvl) === Math.max(0, i - 1) && growable(l));
    O.s = { lvl, ls: [...shuffle(at), ...shuffle(near)].slice(0, 5), li: 0, k: 0, pts: 0, combo: 0, ok: 0, n: 0, miss: false, ch: null };
    location.hash === '#/oyun' ? V.oyun() : location.hash = '#/oyun';
  }
  V.oyun = () => {
    const s = O.s; if (!s) { location.hash = '#/sentences'; return; }
    const l = s.ls[s.li]; if (!l) return oyunBitti();
    const tot = s.ls.reduce((a, x) => a + x.steps.length - 1, 0), last = s.k === l.steps.length - 1, words = l.steps[s.k].en.split(' ');
    if (!last && !s.ch) s.ch = ogren(l, s.k);
    mount(`<section class="quiz game"><header class="qhead"><button class="btn ghost" data-act="oCik">${ico('x')} Çık</button>${bar(Math.round(s.n / tot * 100), 'İlerleme')}${puan(s.pts)}</header>
      <p class="muted">Cümle ${s.li + 1} / ${s.ls.length} · ${esc(l.title)}${s.combo > 1 ? ` <b class="combo">${s.combo} seri</b>` : ''}</p>
      ${last ? `<h1>Cümle tamam!</h1>` : `<p class="qask">${s.pick ? 'Şimdi cümlede nereye geleceğine dokun.' : 'Bu anlama ulaşmak için hangi parçayı eklersin?'}</p><p class="qbig">${esc(l.steps[s.k + 1].tr)}</p>`}
      <div class="grow-line ${s.pick ? 'open' : ''} ${last ? 'done' : ''}" id="gl" aria-label="Cümlen">${words.map((w, i) => `${slot(i)}<span class="gw ${s.neu && i >= s.neu[0] && i < s.neu[1] ? 'new' : ''}">${esc(w)}</span>`).join('')}${slot(words.length)}</div>
      ${last ? `<p class="tr">${esc(l.steps[s.k].tr)}</p><ol class="ladder">${l.steps.map(sent).join('')}</ol><p class="muted">${esc(l.tip)}</p><div class="row"><button class="btn pri" id="nx" data-act="oSonra">${s.li === s.ls.length - 1 ? 'Sonucu gör' : 'Sonraki cümle'}</button></div>`
        : `<div class="pieces">${s.ch.map((c, i) => `<button class="chip piece ${s.pick === c ? 'on' : ''}" data-act="oParca" data-i="${i}" aria-pressed="${s.pick === c}">${ico('plus')}${esc(c)}</button>`).join('')}</div><p id="oh" class="muted" aria-live="polite">${esc(s.msg || '')}</p>`}</section>`);
    if (last) $('#nx').focus({ preventScroll: true });
  };
  const slot = i => `<button class="slot" data-act="oYer" data-i="${i}" aria-label="Buraya ekle, ${i + 1}. yer">+</button>`;
  function oyunBitti() {
    const s = O.s, pct = s.n ? Math.round(s.ok / s.n * 100) : 0, yeni = rekorYaz('oyun-' + s.lvl, s.pts); Store.addTest('Cümleyi büyüt ' + s.lvl, s.ok, s.n); O.s = null;
    mount(`<section class="quiz result"><p class="muted">Cümleyi büyüt · ${s.lvl}</p><h1>${yeni ? 'Yeni rekor!' : pct >= 80 ? 'Harika kurdun!' : 'Güzel, bir tur daha?'}</h1>${ring(pct, `<b>${s.pts}</b><small>puan</small>`, 'Doğruluk').replace('class="ring"', 'class="ring" style="--s:150px"')}<p>${s.n} parçadan ${s.ok} tanesini ilk denemede doğru yere koydun.</p><p class="muted">Rekorun: ${rekor('oyun-' + s.lvl)} puan</p><div class="row mid"><button class="btn pri" data-act="oBasla" data-v="${s.lvl}">Tekrar oyna</button><a class="btn" href="#/sentences">Cümle kurmaya dön</a></div></section>`);
  }
  Object.assign(ACT, {
    oBasla: el => oyunBasla(el.dataset.v || lv('sl')), oCik: () => { O.s = null; Speech.stop(); location.hash = '#/sentences'; },
    oParca: el => {
      const s = O.s, c = s.ch[el.dataset.i], a = bare(growths(s.ls[s.li])[s.k].chunk);
      if (c !== a) { s.miss = true; s.combo = 0; el.classList.add('shake', 'wrong'); el.disabled = true; s.ch = s.ch.map((x, i) => i === +el.dataset.i ? x : x); $('#oh').textContent = 'Bu parça anlamı vermiyor. Türkçe cümleye tekrar bak.'; return; }
      s.pick = c; s.msg = ''; V.oyun();
    },
    oYer: el => {
      const s = O.s, l = s.ls[s.li], g = growths(l)[s.k], i = +el.dataset.i; if (!s.pick) return;
      const front = i === 0 && g.at === l.steps[s.k].en.split(' ').length && FRONT.test(s.pick);
      if (i !== g.at && !front) { s.miss = true; s.combo = 0; el.classList.add('shake', 'wrong'); $('#oh').textContent = 'Burası değil. İpucu: ' + l.tip; return; }
      if (!s.miss) { s.combo++; s.ok++; s.pts += 10 + Math.min(10, (s.combo - 1) * 2); } else s.pts += 3;
      Store.bump({ ans: 1, ok: s.miss ? 0 : 1 }); s.n++; s.k++; s.neu = [g.at, g.at + g.chunk.length]; s.pick = null; s.ch = null; s.miss = false; s.msg = front ? 'Başa da gelebilirdi, doğru! En sık kullanılan yeri burası.' : 'Doğru!';
      V.oyun(); Speech.say(l.steps[s.k].en);
    },
    oSonra: () => { const s = O.s; s.li++; s.k = 0; s.neu = null; s.ch = null; s.msg = ''; Speech.stop(); V.oyun(); scrollTo(0, 0); }
  });

  /* --- Cümle makinesi ekranı --- */
  const M = { mod: 'serbest', m: { kim: 0, fiil: 0, ne: 0, yer: null, zaman: null, z: 0, tip: 0 }, g: null };
  const bas = () => ({ kim: 0, fiil: 0, ne: 0, yer: null, zaman: null, z: 0, tip: 0 });
  const blok = (p, son) => p.map(([k, t], i) => `<span class="blk k-${k}">${esc(t)}${i === p.length - 1 ? son : ''}</span>`).join(' ');
  V.makine = () => {
    const m = M.m, F = MAKINE.fiil[m.fiil], c = makineKur(m), g = M.g; if (M.mod === 'gorev' && !g) return gorevBasla();
    const hedef = g && makineKur(g.list[g.i]);
    const sec = (k, ad, list, v) => `<div class="part k-${k}"><h3>${ad}</h3><div class="chips" role="group" aria-label="${ad}">${list.map(([x, t]) => `<button class="chip" data-act="mSec" data-k="${k}" data-v="${x ?? ''}" aria-pressed="${x === v}">${esc(t)}</button>`).join('')}</div></div>`;
    mount(`${back('#/sentences', 'Cümle kurma')}${head('Cümle makinesi', 'Parçaları seç, cümle anında değişsin. Yer ve zaman ekledikçe cümlen uzar.')}
      ${seg('mMod', [['serbest', 'Serbest kur'], ['gorev', 'Görevler']], M.mod)}
      ${g ? `<div class="note"><div><p class="muted num">Görev ${g.i + 1} / ${g.list.length}</p><h2>${esc(hedef.trT)}</h2><p class="muted sm">Bu cümleyi İngilizce kur.</p></div>${puan(g.pts)}</div>` : ''}
      <section class="card out" id="mout"><p class="qbig">${blok(c.en, c.son)} ${g ? '' : spk(c.enT)}</p>${g ? '' : `<p class="mtr">${blok(c.tr, c.son)}</p>`}${g ? `<div class="row"><button class="btn pri" data-act="mKontrol">Kontrol et</button><button class="btn ghost" data-act="mGec">Cevabı göster</button></div><p id="mh" aria-live="polite">${g.msg || ''}</p>` : ''}</section>
      <div class="parts">${sec('kim', 'Kim?', MAKINE.kim.map((x, i) => [i, x[0]]), m.kim)}
      ${sec('z', 'Hangi zaman?', [[0, 'Her zaman'], [1, 'Şu anda'], [2, 'Geçmişte'], [3, 'Gelecekte']], m.z)}
      ${sec('tip', 'Cümle türü', [[0, 'Olumlu +'], [1, 'Olumsuz −'], [2, 'Soru ?']], m.tip)}
      ${sec('fiil', 'Ne yapıyor?', MAKINE.fiil.map((x, i) => [i, x.en[0]]), m.fiil)}
      ${sec('ne', 'Neyi?', F.ne.map((x, i) => [i, x[0]]), m.ne)}
      ${sec('yer', 'Nerede?', [[null, 'Ekleme'], ...F.yer.split(' ').map(y => [y, MAKINE.yer[y][0]])], m.yer)}
      ${sec('zaman', 'Ne zaman?', [[null, 'Ekleme'], ...MAKINE.zaman[m.z].map((x, i) => [i, x[0]])], m.zaman)}</div>`);
  };
  function gorevBasla() { const st = lv('sl') === 'A1' ? 0 : 1, off = Math.floor(Math.random() * (GOREV_SAYISI / 8)) * 8; M.g = { list: Array.from({ length: 8 }, (_, i) => gorev(st, off + i)), i: 0, pts: 0, ok: 0, miss: false }; M.m = bas(); V.makine(); }
  function gorevSonra() {
    const g = M.g; g.i++; g.miss = false; M.m = bas();
    if (g.i < g.list.length) return V.makine();
    Store.addTest('Cümle makinesi', g.ok, g.list.length); const yeni = rekorYaz('makine', g.pts); M.g = null; M.mod = 'serbest';
    mount(`<section class="quiz result"><p class="muted">Cümle makinesi</p><h1>${yeni ? 'Yeni rekor!' : 'Görevler bitti'}</h1><p class="score">${g.pts} puan</p><p>${g.list.length} görevden ${g.ok} tanesini ilk denemede kurdun.</p><div class="row mid"><button class="btn pri" data-act="mMod" data-v="gorev">Yeni görevler</button><button class="btn" data-act="mMod" data-v="serbest">Serbest kur</button></div></section>`); scrollTo(0, 0);
  }
  const ADLAR = { kim: 'kim', fiil: 'eylem', ne: 'neyi', yer: 'nerede', zaman: 'ne zaman', z: 'zaman (geniş, şimdiki, geçmiş, gelecek)', tip: 'cümle türü' };
  Object.assign(ACT, {
    mMod: el => { M.mod = el.dataset.v; M.g = null; if (M.mod === 'serbest') M.m = bas(); V.makine(); },
    mSec: el => { const { k, v } = el.dataset, m = M.m; if (M.g && M.g.bitti) return; m[k] = v === '' ? null : k === 'yer' ? v : +v; if (k === 'fiil') { m.ne = 0; if (m.yer && !MAKINE.fiil[m.fiil].yer.split(' ').includes(m.yer)) m.yer = null; } if (k === 'z') m.zaman = null; if (M.g) M.g.msg = ''; const y = scrollY; V.makine(); scrollTo(0, y); const b = document.querySelector(`[data-act=mSec][data-k="${k}"][data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
    mKontrol: () => {
      const g = M.g, h = g.list[g.i], c = makineKur(M.m), t = makineKur(h);
      if (c.enT === t.enT) { if (!g.miss) { g.ok++; g.pts += 10; } else g.pts += 4; Store.bump({ ans: 1, ok: g.miss ? 0 : 1 }); Speech.say(t.enT); return mSonuc(true, t); }
      g.miss = true; const f = ['kim', 'z', 'tip', 'fiil', 'ne', 'yer', 'zaman'].filter(k => (M.m[k] ?? null) !== (h[k] ?? null)); g.msg = `<b class="miss">Henüz değil.</b> Şunlara bak: ${f.map(k => ADLAR[k]).join(', ')}.`; $('#mh').innerHTML = g.msg;
    },
    mGec: () => { const t = makineKur(M.g.list[M.g.i]); Store.bump({ ans: 1, ok: 0 }); mSonuc(false, t); },
    mSonra: () => { M.g.bitti = false; Speech.stop(); gorevSonra(); scrollTo(0, 0); }
  });
  const mSonuc = (ok, t) => { M.g.bitti = true; M.g.msg = ''; $('#mout').innerHTML = `<p class="qbig">${blok(t.en, t.son)} ${spk(t.enT)}</p><p class="mtr">${blok(t.tr, t.son)}</p><p><b class="${ok ? 'hit' : ''}">${ok ? 'Doğru kurdun!' : 'Doğrusu bu.'}</b></p><div class="row"><button class="btn pri" id="nx" data-act="mSonra">${M.g.i === M.g.list.length - 1 ? 'Sonucu gör' : 'Sonraki görev'}</button></div>`; $('#nx').focus({ preventScroll: true }); $('#mout').scrollIntoView({ block: 'center' }); };
}
