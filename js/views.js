/* Sayfalar. Her biri adres çubuğundaki #/yol ile açılır. */
const UI = { gl: '', ll: null, w: { q: '', lvl: '', cat: '', pos: '', st: '', n: 40 }, sl: null, sp: { mode: 'sent', lvl: null }, li: null, dl: '', step: 0, tests: { lvl: null, n: 10 } };
const lv = k => UI[k] || Store.settings.level;

const V = {
  home() {
    const s = Store.settings, t = Store.today(), due = Store.due().length, nl = Store.nextLesson(), acc = Store.accuracy(), done = DATA.lessons.filter(l => Store.lessonDone(l.id)).length, mis = Store.mem.mistakes.size;
    const gp = Math.min(100, Math.round(t.ans / s.dailyGoal * 100)), left = Math.max(0, s.dailyNew - (t.nw || 0)), at = nl ? DATA.lessons.indexOf(nl) : 0, from = Math.max(0, at - 1);
    mount(`<section class="hero"><div class="l">${nl ? `<p>${tag(nl.lvl)} Sıradaki ders</p><h1>${esc(nl.title)}</h1><p>${esc(nl.g.en)}</p><a class="btn" href="#/lesson/${nl.id}">Derse başla ${ico('next')}</a>` : '<h1>Bütün dersleri tamamladın</h1><a class="btn" href="#/tests">Genel tekrar sınavı</a>'}</div>
      ${nl ? `<ol class="stops" aria-label="Ders hattı">${DATA.lessons.slice(from, from + 5).map((l, k) => `<li class="${l === nl ? 'c' : Store.lessonDone(l.id) ? 'd' : ''} ${k > 3 ? 'far' : ''}"><a href="#/lesson/${l.id}"><i></i><span>${esc(l.title)}</span></a></li>`).join('')}</ol>` : ''}</section>
    ${!s.placed && !done ? `<div class="note"><div><h3>İngilizcen sıfır değil mi?</h3><p class="muted">30 soruluk sınav hangi dersten başlayacağını bulur. Sıfırsan ilk dersten başla.</p></div><button class="btn" data-act="exam" data-k="place">Seviyemi belirle</button></div>` : ''}
    <section class="sec"><h2>Bugün</h2><div class="today"><div class="card goal">${ring(gp, `<b>${t.ans}</b><small>/ ${s.dailyGoal} soru</small>`, 'Günlük hedef')}<div><h3>${gp >= 100 ? 'Günlük hedef tamam' : 'Günlük hedef'}</h3>${week()}</div></div>
      <div class="card"><h3>Tekrar bekleyen</h3><p class="score">${due}</p><p class="muted">${due ? 'kelime hazır' : 'kelime yok, hepsi güncel'}</p><button class="btn ${due ? 'pri' : ''}" data-act="review" ${due ? '' : 'disabled'}>Tekrar et</button></div>
      <div class="card"><h3>Yeni kelime</h3><p class="score">${left}</p><p class="muted">${left ? 'kelime kaldı' : 'bugünkü hedef tamam'}</p><button class="btn ${left && !due ? 'pri' : ''}" data-act="learn">${left ? 'Kelime öğren' : '5 kelime daha'}</button></div></div></section>
    ${mis ? `<div class="note"><div><h3>${mis} yanlış cevabın var</h3><p class="muted">Doğru yapana kadar yeniden sorulur.</p></div><button class="btn" data-act="exam" data-k="mistakes">Yanlışlarımı çalış</button></div>` : ''}
    <section class="sec"><h2>Seviyeler</h2>${levelMap(s.level)}</section>
    <section class="sec"><h2>Pratik yap</h2><div class="tiles">${[['sentences', 'Cümle kurma', 'Kelimeleri sırala, çevir, tamamla'], ['speaking', 'Konuşma', 'Sesli söyle, telaffuzunu gör'], ['listening', 'Dinleme', 'Duyduğunu anla ve yaz'], ['dialogs', 'Günlük konuşmalar', 'Gerçek durumlardan diyaloglar']].map(([p, a, b]) => tile(`href="#/${p}"`, p, a, b)).join('')}</div></section>
    <dl class="stats">${[['Öğrenilen kelime', Store.learnedCount(), `${DATA.words.length.toLocaleString('tr')} kelimeden`], ['Tamamlanan ders', done, `${DATA.lessons.length} dersten`], ['Başarı oranı', acc === null ? '–' : '%' + acc, acc === null ? 'henüz soru yok' : 'tüm cevaplar']].map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}</dd><span>${c}</span></div>`).join('')}</dl>`);
  },
  lessons() {
    const l = lv('ll'), ls = DATA.lessons.filter(x => x.lvl === l), d = ls.filter(x => Store.lessonDone(x.id)).length, nx = ls.find(x => !Store.lessonDone(x.id));
    mount(`${head('Dersler', 'Her derste kelimeler, konu anlatımı, cümle kurma ve test var. İstediğin dersi istediğin zaman açabilirsin.')}${levelMap(l)}
    <section class="sec" data-l="${l}"><div class="between"><h2>${l} ${LEVEL_NAMES[l]}</h2><span class="muted num">${d} / ${ls.length} ders tamam</span></div>
    <ol class="route">${ls.map(x => { const p = Store.mem.lessons.get(x.id), ok = p && p.done; return `<li class="${ok ? 'd' : x === nx ? 'c' : ''}"><a href="#/lesson/${x.id}"><i>${ok ? ico('check') : x.no}</i><span class="grow">${x === nx ? '<span class="here">Sıradaki ders</span><br>' : ''}<b>${esc(x.title)}</b><br><span class="muted">${esc(x.g.en)}${x.reading ? ' · okuma parçası' : ''}</span></span>${p ? `<span class="num muted">%${p.best}</span>` : ''}</a></li>`; }).join('')}</ol></section>`);
  },
  lesson(id) {
    const l = DATA.lessons.find(x => x.id === id); if (!l) return V.none();
    if (UI.lid !== id) { UI.lid = id; UI.step = 0; }
    const steps = ['Kelimeler', 'Konu', ...(l.reading ? ['Okuma'] : []), 'Cümle kurma', 'Test'], st = steps[UI.step]; let b = '';
    if (st === 'Kelimeler') { b = `<p>Önce bu dersin ${l.words.length} kelimesini dinle ve sesli tekrar et.</p><div class="words">${l.words.map(wordCard).join('')}</div><button class="btn" data-act="lWords" data-id="${id}">Bu kelimeleri test et</button>`; }
    if (st === 'Konu') b = grammarHtml(l.g);
    if (st === 'Okuma') b = readingHtml(l.reading, id);
    if (st === 'Cümle kurma') b = `<p>Kelimeleri doğru sıraya koyarak ve çevirerek bu konuyla kendi cümlelerini kur.</p><ul class="ex">${l.g.pos.slice(0, 3).map(sent).join('')}</ul><button class="btn pri" data-act="lSent" data-id="${id}">Alıştırmaya başla</button>`;
    if (st === 'Test') b = `<p>Konudan, kelimelerden ve cümle kurmadan karışık sorular. Dersi tamamlamak için en az %60 yeterli.</p><button class="btn pri" data-act="lTest" data-id="${id}">Testi başlat</button>`;
    const nx = DATA.lessons[DATA.lessons.indexOf(l) + 1];
    mount(`${back('#/lessons', 'Dersler')}${head(l.title, `Ders ${l.no} · ${l.g.en}`, l.lvl)}<nav class="steps" data-l="${l.lvl}" aria-label="Ders adımları">${steps.map((x, i) => `<button class="${i <= UI.step ? 'p' : ''}" data-act="lStep" data-i="${i}" ${i === UI.step ? 'aria-current="step"' : ''}><span>${i + 1}</span>${x}</button>`).join('')}</nav><div class="body">${b}</div>
    <div class="between foot">${UI.step ? `<button class="btn" data-act="lStep" data-i="${UI.step - 1}">Geri</button>` : '<span></span>'}${UI.step < steps.length - 1 ? `<button class="btn pri" data-act="lStep" data-i="${UI.step + 1}">Sonraki: ${steps[UI.step + 1]}</button>` : nx ? `<a class="btn" href="#/lesson/${nx.id}">Sonraki ders: ${esc(nx.title)}</a>` : ''}</div>`);
  },
  grammar(id) {
    if (id) { const g = DATA.grammar.find(x => x.id === id); if (!g) return V.none(); mount(`${back('#/grammar', 'Gramer')}${head(g.title, g.en, g.lvl)}<div class="body">${grammarHtml(g)}<button class="btn pri" data-act="gTest" data-id="${id}">Mini testi çöz</button></div>`); return; }
    const gs = DATA.grammar.filter(g => !UI.gl || g.lvl === UI.gl);
    mount(`${head('Gramer', `${DATA.grammar.length} konu: açıklama, formül, örnekler, sık yapılan hatalar ve mini test.`)}${lvlSeg('setGL', UI.gl, true)}${LEVELS.filter(x => gs.some(g => g.lvl === x)).map(x => `<section class="sec"><h2>${tag(x)} ${LEVEL_NAMES[x]}</h2><ul class="rows two">${gs.filter(g => g.lvl === x).map(g => `<li>${rowLink('#/grammar/' + g.id, g.title, g.en)}</li>`).join('')}</ul></section>`).join('')}`);
  },
  words() {
    const f = UI.w;
    mount(`${head('Kelimeler', `${DATA.words.length.toLocaleString('tr')} kelime. Ara, filtrele, favorilerine ekle.`)}
    <div class="filters"><div class="find">${ico('search')}<input type="search" id="wq" placeholder="İngilizce veya Türkçe ara" aria-label="Kelime ara" value="${esc(f.q)}"></div>
      <select data-ch="lvl" aria-label="Seviye">${opts([['', 'Tüm seviyeler'], ...LEVELS.map(l => [l, `${l} ${LEVEL_NAMES[l]}`])], f.lvl)}</select>
      <select data-ch="cat" aria-label="Kategori">${opts([['', 'Tüm kategoriler'], ...Object.entries(CATS)], f.cat)}</select>
      <select data-ch="pos" aria-label="Tür">${opts([['', 'Tüm türler'], ...Object.entries(POS)], f.pos)}</select>
      <select data-ch="st" aria-label="Durum">${opts([['', 'Tüm durumlar'], ['fav', 'Favorilerim'], ['learned', 'Öğrendiklerim'], ['learning', 'Öğreniyorum'], ['new', 'Henüz öğrenmediklerim']], f.st)}</select></div>
    <div id="wl"></div><details class="card add"><summary>Yeni kelime ekle</summary><form data-form="addWord" class="form">
      ${[['en', 'İngilizce kelime'], ['ipa', 'Telaffuz (isteğe bağlı)'], ['tr', 'Türkçe anlamı'], ['ex', 'İngilizce örnek cümle'], ['extr', 'Örnek cümlenin çevirisi']].map(([k, l]) => `<label>${l}<input name="${k}" ${k === 'ipa' ? '' : 'required'} maxlength="160"></label>`).join('')}
      <label>Tür<select name="pos">${opts(Object.entries(POS), 'n')}</select></label><label>Seviye<select name="lvl">${opts(LEVELS.map(l => [l, l]), Store.settings.level)}</select></label><button class="btn pri">Kelimeyi ekle</button></form></details>`);
    V.wordList();
  },
  filtered() {
    const f = UI.w, q = f.q.trim(), qe = q.toLowerCase(), qt = q.toLocaleLowerCase('tr');
    const r = DATA.words.filter(w => (!f.lvl || w.lvl === f.lvl) && (!f.cat || w.cat === f.cat) && (!f.pos || w.pos === f.pos) && (!f.st || (f.st === 'fav' ? (Store.w(w.id) || {}).fav : Store.status(w.id) === f.st)) && (!q || w.en.toLowerCase().includes(qe) || w.tr.toLocaleLowerCase('tr').includes(qt)));
    if (q) { const k = w => w.en.toLowerCase() === qe || trParts(w.tr).includes(qt) ? 0 : w.en.toLowerCase().startsWith(qe) || w.tr.toLocaleLowerCase('tr').startsWith(qt) ? 1 : 2; r.sort((a, b) => k(a) - k(b)); }
    return r;
  },
  wordList() {
    const r = V.filtered(), n = UI.w.n;
    $('#wl').innerHTML = `<div class="between"><span class="muted num">${r.length.toLocaleString('tr')} kelime</span>${r.length ? '<button class="btn" data-act="studyList">Bu listeden 10 kelime çalış</button>' : ''}</div>${r.length ? `<div class="words">${r.slice(0, n).map(wordCard).join('')}</div>${r.length > n ? '<button class="btn wide" data-act="more">Daha fazla göster</button>' : ''}` : '<p class="empty">Bu filtrelerle kelime bulunamadı. Aramayı kısaltmayı veya bir filtreyi kaldırmayı dene.</p>'}`;
  },
  sentences() {
    const l = lv('sl'), ld = DATA.ladders.filter(x => x.lvl === l);
    mount(`${head('Cümle Kurma', 'Oynayarak kur, örneklere bak, sonra kendin yaz.')}${lvlSeg('setSL', l)}
    <div class="games"><button class="gcard" data-act="oBasla"><span class="demo"><span>I drink</span><span class="p">+ coffee</span><span class="p">+ at home</span></span><h3>Cümleyi büyüt</h3><p>Kısa cümleye parça parça ekle. Doğru yere koydukça puanın artar.</p><span class="go">Oyna ${ico('next')}</span></button>
    <a class="gcard two" href="#/makine" style="text-decoration:none"><span class="demo"><span>Kim?</span><span>Ne yapıyor?</span><span>Nerede?</span></span><h3>Cümle makinesi</h3><p>Parçaları seç, kendi cümleni kur. Olumsuz ve soru yap, zamanı değiştir.</p><span class="go">Kur ${ico('next')}</span></a></div>
    <section class="sec"><h2>Cümle nasıl büyür?</h2>${ld.map((x, i) => `<details class="card" ${i ? '' : 'open'}><summary>${esc(x.title)}</summary><p class="muted">${esc(x.tip)}</p><ol class="ladder">${x.steps.map(sent).join('')}</ol></details>`).join('')}</section>
    <section class="sec"><h2>Kendin kur</h2><div class="tiles">${[['order', 'sentences', 'Kelimeleri sırala', 'Karışık kelimelerden cümle kur.'], ['tr', 'swap', 'Türkçeden çevir', 'Cümlenin tamamını İngilizce yaz.'], ['gap', 'pen', 'Boşluk doldur', 'Eksik kelimeyi seç veya yaz.'], ['mix', 'mix', 'Karışık', 'Üç türden sorular bir arada.']].map(([k, i, t, d]) => tile(`data-act="sPlay" data-k="${k}"`, i, t, d)).join('')}</div></section><p class="muted sm">${l} seviyesinde ${DATA.sentences.filter(s => s.lvl === l).length} cümle var. Kısa cümlelerden uzuna doğru ilerler.</p>`);
  },
  speaking() {
    const o = UI.sp, l = o.lvl || Store.settings.level;
    if (!UI.spk || UI.spk.lvl !== l || UI.spk.mode !== o.mode) UI.spk = newSpk(o.mode, l);
    const c = UI.spk.cur;
    mount(`${head('Konuşma', 'Dinle, mikrofona basıp sesli söyle, hangi kelimelerin anlaşıldığını gör.')}<div class="row">${seg('spMode', [['word', 'Kelime'], ['sent', 'Cümle'], ['key', 'Kalıp']], o.mode)}${lvlSeg('spLvl', l)}</div>
    <section class="card stage"><p class="qbig en" id="spt">${esc(c.en)}</p>${c.ipa ? ipaLine(c.ipa) : ''}<p class="muted">${esc(c.tr)}</p>
      <div class="row mid"><button class="btn" data-say="${esc(c.en)}">${ico('spk')} Dinle</button><button class="btn" data-say="${esc(c.en)}" data-rate="0.65">Yavaş</button></div>
      ${Speech.SR ? `<button class="btn pri micb" id="mic" data-act="mic" aria-label="Konuş">${ico('speaking')}</button><span id="micl">Konuşmak için dokun</span>` : ''}<div id="spr" aria-live="polite"></div>
      <div class="row mid"><button class="btn ghost" data-act="recd" id="recb">Sesimi kaydet</button><button class="btn" data-act="spNext">Sonraki ${ico('next')}</button></div></section>
    <p class="muted sm">${!Speech.SR ? 'Burada konuşma tanıma desteklenmiyor. Chrome kullanabilir veya sesini kaydedip örnekle karşılaştırabilirsin.' : window.AndroidApp ? 'Konuşma tanımayı telefonunun ses hizmeti yapar. “Sesimi kaydet” yalnızca bu cihazda kalır.' : 'Konuşma tanımayı tarayıcın yapar; Chrome bunun için sesini Google sunucularına gönderir. “Sesimi kaydet” yalnızca bu cihazda kalır.'}</p>`);
  },
  listening() {
    const l = lv('li'), rs = DATA.readings.filter(r => r.lvl === l);
    mount(`${head('Dinleme', 'Cümleyi yalnızca duyarsın. Yavaş dinleme düğmesi her soruda var.')}${lvlSeg('setLI', l)}<div class="tiles">${[['mean', 'target', 'Anlamını bul', 'Duyduğun cümlenin Türkçesini seç.'], ['dict', 'pen', 'Dikte', 'Duyduğun cümleyi İngilizce yaz.'], ['word', 'words', 'Kelimeyi yakala', 'Duyduğun kelimenin anlamını seç.']].map(([k, i, t, d]) => tile(`data-act="liPlay" data-k="${k}"`, i, t, d)).join('')}</div>
    ${rs.length ? `<section class="sec"><h2>Dinleyerek oku</h2><ul class="rows two">${rs.map(r => `<li>${rowLink('#/reading/' + DATA.readings.indexOf(r), r.en, r.tr)}</li>`).join('')}</ul></section>` : ''}`);
  },
  reading(i) { const r = DATA.readings[i]; if (!r) return V.none(); mount(`${back('#/listening', 'Dinleme')}${head(r.en, r.tr, r.lvl)}<div class="body">${readingHtml(r, null, i)}</div>`); },
  dialogs(id) {
    if (id) {
      const d = DATA.dialogs.find(x => x.id === id); if (!d) return V.none(); const A = d.turns[0].who;
      mount(`${back('#/dialogs', 'Günlük konuşmalar')}${head(d.title, d.cat, d.lvl)}<div class="row"><button class="btn pri" data-act="dPlay" data-id="${id}">${ico('play')} Tamamını dinle</button><button class="btn" data-act="dTr">Çevirileri gizle / göster</button></div>
      <div class="dlg" id="dlg">${d.turns.map((t, i) => `<div class="turn ${t.who === A ? '' : 'r'}" data-n="${i}"><b>${esc(t.who)}</b><p class="en">${esc(t.en)}${spk(t.en)}</p><p class="tr">${esc(t.tr)}</p></div>`).join('')}</div>
      <section class="sec"><h2>Anahtar kalıplar</h2><ul class="ex">${d.keys.map(sent).join('')}</ul></section><div class="row"><button class="btn pri" data-act="dTest" data-id="${id}">Bu konuşmayı çalış</button></div>`); return;
    }
    const cs = [...new Set(DATA.dialogs.map(d => d.cat))];
    mount(`${head('Günlük Konuşmalar', 'Gerçek durumlar için diyaloglar: çeviri ve seslendirmeyle.')}<div>${cs.map(c => `<section class="split"><div><h2>${esc(c)}</h2></div><ul class="rows">${DATA.dialogs.filter(d => d.cat === c).map(d => `<li>${rowLink('#/dialogs/' + d.id, d.title, d.turns[0].en, d.lvl)}</li>`).join('')}</ul></section>`).join('')}</div>`);
  },
  tests() {
    const l = lv2(), n = UI.tests.n, m = Store.mem.mistakes.size;
    mount(`${head('Testler', 'Sonuçların kaydedilir, yanlış cevapların sonra yeniden sorulur.')}
    <section class="hero"><div class="l"><h2>Seviye belirleme sınavı</h2><p>30 soru, A1’den C2’ye. Bilmediğin soruyu geç.</p></div><div class="l"><button class="btn" data-act="exam" data-k="place">Sınavı başlat ${ico('next')}</button></div></section>
    <section class="sec"><h2>Kendine test hazırla</h2><div class="row">${lvlSeg('tLvl', l)}${seg('tN', [['10', '10 soru'], ['20', '20 soru'], ['30', '30 soru']], String(n))}</div>
    <div class="tiles">${[['vocab', 'words', 'Kelime', 'Anlam, boşluk, eşleştirme, yazma'], ['gram', 'grammar', 'Gramer', 'Seçtiğin seviyenin konuları'], ['order', 'sentences', 'Cümle kurma', 'Kelimeleri doğru sıraya koy'], ['trans', 'swap', 'Çeviri', 'İki yönde çeviri'], ['listen', 'listening', 'Dinleme', 'Duyduğunu anla ve yaz'], ['general', 'mix', 'Genel tekrar', 'Bütün becerilerden karışık']].map(([k, i, t, d]) => tile(`data-act="exam" data-k="${k}"`, i, t, d)).join('')}
    ${tile(`data-act="exam" data-k="mistakes" ${m ? '' : 'disabled'}`, 'repeat', 'Yanlışlarım', m ? m + ' soru bekliyor' : 'Bekleyen yanlış yok')}</div></section><section class="sec"><h2>Son sonuçlar</h2>${testTable(8)}</section>`);
  },
  progress() {
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); const v = Store.mem.days.get(dayKey(d)) || { ans: 0, ok: 0 }; return { d, v }; }), mx = Math.max(10, ...days.map(x => x.v.ans));
    const cnt = { learned: 0, learning: 0 }; DATA.words.forEach(w => { const s = Store.status(w.id); if (cnt[s] !== undefined) cnt[s]++; });
    mount(`${head('İlerlemem')}<dl class="stats">${[['Seviyen', Store.settings.level], ['Öğrenilen kelime', cnt.learned], ['Öğreniliyor', cnt.learning], ['Seri', Store.streak() + ' gün'], ['Başarı oranı', Store.accuracy() === null ? '–' : '%' + Store.accuracy()]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <section class="sec"><h2>Son 14 günde cevaplanan soru</h2><div class="card"><div class="chart" role="img" aria-label="Son 14 günde günlük soru sayısı: ${days.map(x => x.v.ans).join(', ')}">${days.map(x => `<div class="${x.v.ans ? '' : 'z'}" title="${x.d.toLocaleDateString('tr')}: ${x.v.ans} soru, ${x.v.ok} doğru"><span class="num">${x.v.ans || ''}</span><i style="height:${Math.round(x.v.ans / mx * 130)}px"></i><small>${x.d.getDate()}</small></div>`).join('')}</div></div></section>
    <section class="sec"><h2>Seviyelere göre</h2><div class="card lvls">${LEVELS.map(l => { const ls = DATA.lessons.filter(x => x.lvl === l), d = ls.filter(x => Store.lessonDone(x.id)).length, ws = DATA.words.filter(w => w.lvl === l), k = ws.filter(w => Store.status(w.id) === 'learned').length; const c = (t, a, b) => `<div data-l="${l}"><div class="between"><span>${t}</span><span class="num muted">${a} / ${b}</span></div>${bar(Math.round(a / b * 100), l + ' ' + t)}</div>`; return tag(l) + c('Ders', d, ls.length) + c('Kelime', k, ws.length); }).join('')}</div></section>
    <section class="sec"><h2>Test geçmişi</h2>${testTable(30)}</section>`);
  },
  settings() {
    const s = Store.settings, vs = Speech.forAccent();
    mount(`${head('Ayarlar')}<div><section class="split"><div><h2>Çalışma</h2><p class="muted">Günlük hedeflerin ve başlangıç seviyen.</p></div><div class="form"><label>Seviyem<select data-set="level">${opts(LEVELS.map(l => [l, `${l} ${LEVEL_NAMES[l]}`]), s.level)}</select></label><label>Günlük yeni kelime<select data-set="dailyNew" data-num>${opts([5, 10, 15, 20, 30].map(n => [String(n), n + ' kelime']), String(s.dailyNew))}</select></label><label>Günlük soru hedefi<select data-set="dailyGoal" data-num>${opts([15, 30, 50, 80, 120].map(n => [String(n), n + ' soru']), String(s.dailyGoal))}</select></label></div></section>
    <section class="split"><div><h2>Ses</h2><p class="muted">Dinleme ve telaffuz için.</p></div><div class="form"><label>Aksan<select data-set="accent">${opts([['en-US', 'Amerikan İngilizcesi'], ['en-GB', 'İngiliz İngilizcesi']], s.accent)}</select></label><label>Ses<select data-set="voice">${opts([['', Speech.rec2[s.accent] ? 'Doğal ses (önerilen)' : 'Otomatik'], ...vs.map(v => [v.name, v.name])], s.voice)}</select></label><label>Konuşma hızı<select data-set="rate" data-num>${opts([['0.75', 'Yavaş'], ['0.95', 'Normal'], ['1.1', 'Hızlı']], String(s.rate))}</select></label><label class="ck"><input type="checkbox" data-set="okunus" ${s.okunus ? 'checked' : ''}> Türkçe yaklaşık okunuşu göster</label><button class="btn" data-say="Hello! This is how I sound. Nice to meet you.">Sesi dene</button><p class="muted">IPA yazımları Amerikan telaffuzuna göredir.</p></div></section>
    <section class="split"><div><h2>Görünüm</h2><p class="muted">Açık veya koyu ekran.</p></div><div class="form"><label>Tema<select data-set="theme">${opts([['auto', 'Sistemle aynı'], ['light', 'Açık'], ['dark', 'Koyu']], s.theme)}</select></label></div></section>
    <section class="split"><div><h2>Kullanıcı</h2><p class="muted">Her kullanıcının ilerlemesi ayrı tutulur.</p></div><div class="form"><label>Etkin kullanıcı<select data-prof>${opts(Store.profiles().map(p => [p, p]), Store.profile)}</select></label><form data-form="addProfile" class="row"><label class="grow">Yeni kullanıcı<input name="name" required maxlength="24" placeholder="Adı"></label><button class="btn">Ekle</button></form></div></section>
    <section class="split"><div><h2>Verilerim</h2><p class="muted">Yedek al, geri yükle veya sıfırla.</p></div><div class="form"><p class="muted">İlerlemen yalnızca bu cihazda saklanır. Uygulamayı veya tarayıcı verilerini silmeden veya cihaz değiştirmeden önce yedek al.</p><div class="row"><button class="btn" data-act="export">Yedek indir</button><label class="btn">Yedekten yükle<input type="file" accept=".json" data-import class="sr"></label><button class="btn dan" data-act="reset">İlerlemeyi sıfırla</button></div></div></section></div>`);
  },
  none() { mount(`${head('Sayfa bulunamadı')}<a class="btn" href="#/home">Ana sayfaya dön</a>`); }
};
const lv2 = () => UI.tests.lvl || Store.settings.level;

const ipaLine = i => `<p class="ipa">/${esc(i)}/${Store.settings.okunus ? ` <span title="Yaklaşık okunuş">· ${esc(okunus(i))}</span>` : ''}</p>`;
/* Seviye hattı: ana sayfada ve derslerde seviyeye götürür */
const levelMap = cur => `<ol class="map">${LEVELS.map(l => { const ls = DATA.lessons.filter(x => x.lvl === l), d = ls.filter(x => Store.lessonDone(x.id)).length; return `<li data-l="${l}"><button data-act="goLvl" data-v="${l}" aria-pressed="${l === cur}" aria-label="${l} ${LEVEL_NAMES[l]}, ${ls.length} dersten ${d} tamam"><i>${l}</i><b>${LEVEL_NAMES[l]}</b><span class="num">${d} / ${ls.length}</span></button></li>`; }).join('')}</ol>`;
const week = () => { const n = new Date(), m = (n.getDay() + 6) % 7; return `<ul class="week" aria-label="Bu hafta çalıştığın günler">${['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].map((x, i) => { const d = new Date(n); d.setDate(n.getDate() - m + i); const on = (Store.mem.days.get(dayKey(d)) || {}).ans; return `<li class="${on ? 'on' : ''} ${i === m ? 'now' : ''}"><i>${on ? ico('check') : ''}</i>${x}</li>`; }).join('')}</ul>`; };

function wordCard(w) {
  const st = Store.status(w.id), fav = (Store.w(w.id) || {}).fav;
  return `<article class="word" data-id="${esc(w.id)}"><header>${spk(w.en)}<div><p class="hw">${esc(w.en)}</p>${w.ipa ? ipaLine(w.ipa) : ''}</div><button class="ic ${fav ? 'on' : ''}" data-act="fav" aria-pressed="${!!fav}" aria-label="Favori" title="Favorilere ekle / çıkar">${ico('star')}</button></header>
  <p class="mean">${esc(w.tr)}</p><p class="x"><span class="en">${esc(w.ex)}</span> ${spk(w.ex)}<br><span class="tr">${esc(w.extr)}</span></p>
  <footer>${tag(w.lvl)}<span class="muted sm">${POS[w.pos]} · ${CATS[w.cat]}</span>${w.custom ? '<button class="lk dan" data-act="delWord">Sil</button>' : ''}<button class="lk ${st}" data-act="learned">${st === 'learned' ? ico('check') + 'Öğrendim' : st === 'learning' ? 'Öğreniyorum' : 'Biliyorum'}</button></footer></article>`;
}
const grammarHtml = g => `<section>${g.T.map(t => `<p>${esc(t)}</p>`).join('')}</section><section><h2>Neden ve ne zaman kullanılır?</h2>${g.N.map(t => `<p>${esc(t)}</p>`).join('')}</section>
  <section><h2>Formül</h2><div class="formula">${g.F.flatMap(f => f.split(' · ')).map(f => { const m = f.match(/^([+?-])\s+(.*)$/); return `<div>${m ? `<i>${m[1] === '-' ? '−' : m[1]}</i>` : ''}<span>${esc(m ? m[2] : f)}</span></div>`; }).join('')}</div></section>
  ${[['Olumlu cümleler', g.pos], ['Olumsuz cümleler', g.neg], ['Soru cümleleri', g.ask], ['Günlük hayattan', g.daily]].map(([t, l]) => l.length ? `<section><h2>${t}</h2><ul class="ex">${l.map(sent).join('')}</ul></section>` : '').join('')}
  <section><h2>Sık yapılan hatalar</h2><ul class="errs">${g.errs.map(e => `<li><span class="bad en">${ico('x')}${esc(e.bad)}</span><span class="good en">${ico('check')}${esc(e.good)}</span><span class="muted">${esc(e.why)}</span></li>`).join('')}</ul></section>`;
const readingHtml = (r, lid, i) => `${lid ? `<h2>${esc(r.en)}</h2>` : ''}<div class="row"><button class="btn pri" data-say="${esc(r.E)}">${ico('spk')} Dinle</button><button class="btn" data-say="${esc(r.E)}" data-rate="0.7">Yavaş dinle</button></div><p class="read en">${esc(r.E)}</p><details class="card"><summary>Türkçe çevirisi</summary><p>${esc(r.T)}</p></details><button class="btn" data-act="rTest" data-i="${i ?? DATA.readings.indexOf(r)}" data-b="${lid ? '#/lesson/' + lid : '#/reading/' + i}">Anladın mı? Soruları çöz</button>`;
function testTable(n) {
  const t = [...Store.mem.tests.values()].sort((a, b) => b.at - a.at).slice(0, n);
  return t.length ? `<div class="card tw"><table><thead><tr><th>Tarih</th><th>Test</th><th>Sonuç</th></tr></thead><tbody>${t.map(x => `<tr><td class="num">${new Date(x.at).toLocaleString('tr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td>${esc(x.type)}</td><td class="num">${x.ok} / ${x.total} (%${Math.round(x.ok / x.total * 100)})</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Henüz test çözmedin. İlk sonucun burada görünecek.</p>';
}
const newSpk = (mode, lvl) => {
  let p = mode === 'word' ? DATA.words.filter(w => w.lvl === lvl) : mode === 'sent' ? DATA.sentences.filter(s => s.lvl === lvl) : DATA.dialogs.filter(d => d.lvl === lvl).flatMap(d => [...d.keys, ...d.turns]).filter(k => !k.en.includes('...'));
  if (!p.length) p = DATA.dialogs.flatMap(d => d.keys).filter(k => !k.en.includes('...'));
  return { mode, lvl, list: shuffle(p), i: 0, get cur() { return this.list[this.i % this.list.length]; } };
};
