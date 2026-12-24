/* Sayfalar. Her biri adres çubuğundaki #/yol ile açılır. */
const UI = { gl: '', ll: null, w: { q: '', lvl: '', cat: '', pos: '', st: '', n: 40 }, sl: null, sp: { mode: 'sent', lvl: null }, li: null, dl: '', step: 0, tests: { lvl: null, n: 10 } };
const lv = k => UI[k] || Store.settings.level;

const V = {
  home() {
    const s = Store.settings, t = Store.today(), due = Store.due().length, nl = Store.nextLesson(), acc = Store.accuracy(), done = DATA.lessons.filter(l => Store.lessonDone(l.id)).length, mis = Store.mem.mistakes.size;
    const gp = Math.min(100, Math.round(t.ans / s.dailyGoal * 100)), left = Math.max(0, s.dailyNew - (t.nw || 0));
    mount(`${head(`Merhaba, ${Store.profile}`, 'Bugünkü çalışman hazır.')}
    ${!s.placed && !done ? `<div class="note"><div><b>Hiç İngilizce bilmiyor musun?</b> İlk dersten başla. Biraz biliyorsan 30 soruluk sınav doğru seviyeyi bulur.</div><button class="btn" data-act="exam" data-k="place">Seviyemi belirle</button></div>` : ''}
    <div class="today"><section class="card lead"><p class="muted">Sıradaki ders ${nl ? tag(nl.lvl) : ''}</p>${nl ? `<h2>${esc(nl.title)}</h2><p class="en muted">${esc(nl.g.en)}</p><a class="btn pri" href="#/lesson/${nl.id}">Derse başla</a>` : '<h2>Bütün dersleri tamamladın</h2><a class="btn" href="#/tests">Genel tekrar sınavı</a>'}</section>
      <section class="card"><p class="muted">Tekrar bekleyen</p><p class="score">${due}</p><p class="muted">kelime</p><button class="btn ${due ? 'pri' : ''}" data-act="review" ${due ? '' : 'disabled'}>Tekrar et</button></section>
      <section class="card"><p class="muted">Bugünün yeni kelimeleri</p><p class="score">${left}</p><p class="muted">${left ? 'kelime kaldı' : 'hedef tamam'}</p><button class="btn ${left && !due ? 'pri' : ''}" data-act="learn">${left ? 'Kelime öğren' : 'Fazladan 5 kelime'}</button></section></div>
    <section class="card goal"><div class="between"><b>Günlük hedef</b><span class="num">${t.ans} / ${s.dailyGoal} soru</span></div>${bar(gp, 'Günlük hedef')}</section>
    <dl class="stats">${[['Seviyen', s.level, LEVEL_NAMES[s.level]], ['Öğrenilen kelime', Store.learnedCount(), `${DATA.words.length} kelimeden`], ['Tamamlanan ders', done, `${DATA.lessons.length} dersten`], ['Başarı oranı', acc === null ? '–' : '%' + acc, acc === null ? 'henüz soru yok' : 'tüm cevaplar'], ['Çalışma serisi', Store.streak(), 'gün']].map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}</dd><span class="muted">${c}</span></div>`).join('')}</dl>
    ${mis ? `<div class="note"><div><b>${mis} yanlış cevabın</b> tekrar sorulmayı bekliyor.</div><button class="btn" data-act="exam" data-k="mistakes">Yanlışlarımı çalış</button></div>` : ''}`);
  },
  lessons() {
    const l = lv('ll'), ls = DATA.lessons.filter(x => x.lvl === l), d = ls.filter(x => Store.lessonDone(x.id)).length;
    mount(`${head('Dersler', 'Her derste kelimeler, konu anlatımı, cümle kurma ve test var. İstediğin dersi istediğin zaman açabilirsin.')}${seg('setLL', LEVELS.map(x => [x, x + ' ' + LEVEL_NAMES[x]]), l)}
    <div class="between"><span class="muted">${ls.length} dersten ${d} tanesi tamam</span></div>${bar(Math.round(d / ls.length * 100), 'Seviye ilerlemesi')}
    <ol class="list">${ls.map(x => { const p = Store.mem.lessons.get(x.id); return `<li><a href="#/lesson/${x.id}"><span class="no ${p && p.done ? 'ok' : ''}">${p && p.done ? '✓' : x.no}</span><span class="grow"><b>${esc(x.title)}</b><br><span class="muted en">${esc(x.g.en)}</span></span>${x.reading ? '<span class="muted">+ okuma</span>' : ''}${p ? `<span class="num muted">%${p.best}</span>` : ''}</a></li>`; }).join('')}</ol>`);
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
    mount(`<a class="back" href="#/lessons">← Dersler</a>${head(l.title, `${l.lvl} · Ders ${l.no}`)}<nav class="steps" aria-label="Ders adımları">${steps.map((x, i) => `<button data-act="lStep" data-i="${i}" ${i === UI.step ? 'aria-current="step"' : ''}><span>${i + 1}</span>${x}</button>`).join('')}</nav><div class="body">${b}</div>
    <div class="between foot">${UI.step ? `<button class="btn" data-act="lStep" data-i="${UI.step - 1}">Geri</button>` : '<span></span>'}${UI.step < steps.length - 1 ? `<button class="btn pri" data-act="lStep" data-i="${UI.step + 1}">Sonraki: ${steps[UI.step + 1]}</button>` : nx ? `<a class="btn" href="#/lesson/${nx.id}">Sonraki ders: ${esc(nx.title)}</a>` : ''}</div>`);
  },
  grammar(id) {
    if (id) { const g = DATA.grammar.find(x => x.id === id); if (!g) return V.none(); mount(`<a class="back" href="#/grammar">← Gramer</a>${head(g.title, `${g.lvl} · ${g.en}`)}<div class="body">${grammarHtml(g)}<button class="btn pri" data-act="gTest" data-id="${id}">Mini testi çöz</button></div>`); return; }
    const gs = DATA.grammar.filter(g => !UI.gl || g.lvl === UI.gl);
    mount(`${head('Gramer', `${DATA.grammar.length} konu: açıklama, formül, örnekler, sık yapılan hatalar ve mini test.`)}${lvlSeg('setGL', UI.gl, true)}<div class="grid">${gs.map(g => `<a class="card link" href="#/grammar/${g.id}">${tag(g.lvl)}<b>${esc(g.title)}</b><span class="muted en">${esc(g.en)}</span></a>`).join('')}</div>`);
  },
  words() {
    const f = UI.w;
    mount(`${head('Kelimeler', `${DATA.words.length.toLocaleString('tr')} kelime. Ara, filtrele, favorilerine ekle.`)}
    <div class="filters"><input type="search" id="wq" placeholder="İngilizce veya Türkçe ara" aria-label="Kelime ara" value="${esc(f.q)}">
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
    mount(`${head('Cümle Kurma', 'Önce cümlenin nasıl büyüdüğünü gör, sonra kendin kur.')}${lvlSeg('setSL', l)}
    <h2>1. Cümleyi büyüt</h2>${ld.map(x => `<section class="card"><b>${esc(x.title)}</b><p class="muted">${esc(x.tip)}</p><ol class="ladder">${x.steps.map(sent).join('')}</ol></section>`).join('')}
    <h2>2. Kendin kur</h2><div class="grid">${[['order', 'Kelimeleri sırala', 'Karışık kelimelerden cümle kur.'], ['tr', 'Türkçeden çevir', 'Cümlenin tamamını İngilizce yaz.'], ['gap', 'Boşluk doldur', 'Eksik kelimeyi seç veya yaz.'], ['mix', 'Karışık', 'Üç türden sorular bir arada.']].map(([k, t, d]) => `<button class="card link" data-act="sPlay" data-k="${k}"><b>${t}</b><span class="muted">${d}</span></button>`).join('')}</div><p class="muted">${l} seviyesinde ${DATA.sentences.filter(s => s.lvl === l).length} cümle var. Kısa cümlelerden uzuna doğru ilerler.</p>`);
  },
  speaking() {
    const o = UI.sp, l = o.lvl || Store.settings.level;
    if (!UI.spk || UI.spk.lvl !== l || UI.spk.mode !== o.mode) UI.spk = newSpk(o.mode, l);
    const c = UI.spk.cur;
    mount(`${head('Konuşma', 'Dinle, mikrofona basıp sesli söyle, hangi kelimelerin anlaşıldığını gör.')}${seg('spMode', [['word', 'Kelime'], ['sent', 'Cümle'], ['key', 'Konuşma kalıbı']], o.mode)} ${lvlSeg('spLvl', l)}
    <section class="card stage"><p class="qbig en" id="spt">${esc(c.en)}</p>${c.ipa ? `<p class="ipa">/${esc(c.ipa)}/${Store.settings.okunus ? ` <span class="muted">yaklaşık: ${esc(okunus(c.ipa))}</span>` : ''}</p>` : ''}<p class="muted">${esc(c.tr)}</p>
      <div class="row mid"><button class="btn" data-say="${esc(c.en)}">🔊 Dinle</button><button class="btn" data-say="${esc(c.en)}" data-rate="0.65">Yavaş</button>${Speech.SR ? '<button class="btn pri" id="mic" data-act="mic">🎤 Konuş</button>' : ''}<button class="btn" data-act="recd" id="recb">Sesimi kaydet</button><button class="btn" data-act="spNext">Sonraki</button></div><div id="spr" aria-live="polite"></div></section>
    <p class="muted">${Speech.SR ? 'Konuşma tanımayı tarayıcın yapar; Chrome bunun için sesini Google sunucularına gönderir. “Sesimi kaydet” yalnızca bu cihazda kalır.' : 'Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome kullanabilir veya sesini kaydedip örnekle karşılaştırabilirsin.'}</p>`);
  },
  listening() {
    const l = lv('li');
    mount(`${head('Dinleme', 'Cümleyi yalnızca duyarsın. Yavaş dinleme düğmesi her soruda var.')}${lvlSeg('setLI', l)}<div class="grid">${[['mean', 'Anlamını bul', 'Duyduğun cümlenin Türkçesini seç.'], ['dict', 'Dikte', 'Duyduğun cümleyi İngilizce yaz.'], ['word', 'Kelimeyi yakala', 'Duyduğun kelimenin anlamını seç.']].map(([k, t, d]) => `<button class="card link" data-act="liPlay" data-k="${k}"><b>${t}</b><span class="muted">${d}</span></button>`).join('')}</div>
    <h2>Dinleyerek oku</h2><div class="grid">${DATA.readings.filter(r => r.lvl === l).map(r => `<a class="card link" href="#/reading/${DATA.readings.indexOf(r)}"><b class="en">${esc(r.en)}</b><span class="muted">${esc(r.tr)}</span></a>`).join('')}</div>`);
  },
  reading(i) { const r = DATA.readings[i]; if (!r) return V.none(); mount(`<a class="back" href="#/listening">← Dinleme</a>${head(r.en, `${r.lvl} · ${r.tr}`)}<div class="body">${readingHtml(r, null, i)}</div>`); },
  dialogs(id) {
    if (id) {
      const d = DATA.dialogs.find(x => x.id === id); if (!d) return V.none(); const A = d.turns[0].who;
      mount(`<a class="back" href="#/dialogs">← Günlük konuşmalar</a>${head(d.title, `${d.lvl} · ${d.cat}`)}<div class="row"><button class="btn pri" data-act="dPlay" data-id="${id}">▶ Tamamını dinle</button><button class="btn" data-act="dTr">Çevirileri gizle / göster</button></div>
      <div class="dlg" id="dlg">${d.turns.map((t, i) => `<div class="turn ${t.who === A ? '' : 'r'}" data-n="${i}"><b>${esc(t.who)}</b><p class="en">${esc(t.en)} ${spk(t.en)}</p><p class="tr">${esc(t.tr)}</p></div>`).join('')}</div>
      <h2>Anahtar kalıplar</h2><ul class="ex">${d.keys.map(sent).join('')}</ul><button class="btn pri" data-act="dTest" data-id="${id}">Bu konuşmayı çalış</button>`); return;
    }
    const cs = [...new Set(DATA.dialogs.map(d => d.cat))];
    mount(`${head('Günlük Konuşmalar', 'Gerçek durumlar için diyaloglar: çeviri ve seslendirmeyle.')}${cs.map(c => `<h2>${esc(c)}</h2><div class="grid">${DATA.dialogs.filter(d => d.cat === c).map(d => `<a class="card link" href="#/dialogs/${d.id}">${tag(d.lvl)}<b>${esc(d.title)}</b><span class="muted en">${esc(d.turns[0].en)}</span></a>`).join('')}</div>`).join('')}`);
  },
  tests() {
    const l = lv2(), n = UI.tests.n, m = Store.mem.mistakes.size;
    mount(`${head('Testler', 'Sonuçların kaydedilir, yanlış cevapların sonra yeniden sorulur.')}
    <div class="note"><div><b>Seviye belirleme sınavı.</b> 30 soru, A1’den C2’ye. Bilmediğin soruyu geç.</div><button class="btn pri" data-act="exam" data-k="place">Sınavı başlat</button></div>
    ${lvlSeg('tLvl', l)} ${seg('tN', [['10', '10 soru'], ['20', '20 soru'], ['30', '30 soru']], String(n))}
    <div class="grid">${[['vocab', 'Kelime testi', 'Anlam, boşluk, eşleştirme, yazma'], ['gram', 'Gramer testi', 'Seçtiğin seviyenin konuları'], ['order', 'Cümle kurma testi', 'Kelimeleri doğru sıraya koy'], ['trans', 'Çeviri testi', 'İki yönde çeviri'], ['listen', 'Dinleme testi', 'Duyduğunu anla ve yaz'], ['general', 'Genel tekrar sınavı', 'Bütün becerilerden karışık']].map(([k, t, d]) => `<button class="card link" data-act="exam" data-k="${k}"><b>${t}</b><span class="muted">${d}</span></button>`).join('')}
    <button class="card link" data-act="exam" data-k="mistakes" ${m ? '' : 'disabled'}><b>Yanlışlarım</b><span class="muted">${m ? m + ' soru bekliyor' : 'Bekleyen yanlış yok'}</span></button></div><h2>Son sonuçlar</h2>${testTable(8)}`);
  },
  progress() {
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); const v = Store.mem.days.get(dayKey(d)) || { ans: 0, ok: 0 }; return { d, v }; }), mx = Math.max(10, ...days.map(x => x.v.ans));
    const cnt = { learned: 0, learning: 0 }; DATA.words.forEach(w => { const s = Store.status(w.id); if (cnt[s] !== undefined) cnt[s]++; });
    mount(`${head('İlerlemem')}<dl class="stats">${[['Seviyen', Store.settings.level], ['Öğrenilen kelime', cnt.learned], ['Öğrenilmekte olan', cnt.learning], ['Seri', Store.streak() + ' gün'], ['Başarı oranı', Store.accuracy() === null ? '–' : '%' + Store.accuracy()]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <h2>Son 14 günde cevaplanan soru</h2><div class="card"><div class="chart" role="img" aria-label="Son 14 günde günlük soru sayısı: ${days.map(x => x.v.ans).join(', ')}">${days.map(x => `<div title="${x.d.toLocaleDateString('tr')}: ${x.v.ans} soru, ${x.v.ok} doğru"><span class="num">${x.v.ans || ''}</span><i style="height:${Math.round(x.v.ans / mx * 110)}px"></i><small>${x.d.getDate()}</small></div>`).join('')}</div></div>
    <h2>Seviyelere göre</h2><div class="card tw"><table><thead><tr><th>Seviye</th><th>Dersler</th><th>Öğrenilen kelimeler</th></tr></thead><tbody>${LEVELS.map(l => { const ls = DATA.lessons.filter(x => x.lvl === l), d = ls.filter(x => Store.lessonDone(x.id)).length, ws = DATA.words.filter(w => w.lvl === l), k = ws.filter(w => Store.status(w.id) === 'learned').length; return `<tr><td><b>${l}</b> ${LEVEL_NAMES[l]}</td><td>${bar(Math.round(d / ls.length * 100), l + ' dersler')}<span class="num muted">${d} / ${ls.length}</span></td><td>${bar(Math.round(k / ws.length * 100), l + ' kelimeler')}<span class="num muted">${k} / ${ws.length}</span></td></tr>`; }).join('')}</tbody></table></div>
    <h2>Test geçmişi</h2>${testTable(30)}`);
  },
  settings() {
    const s = Store.settings, vs = Speech.forAccent();
    mount(`${head('Ayarlar')}<section class="card form"><h2>Çalışma</h2><label>Seviyem<select data-set="level">${opts(LEVELS.map(l => [l, `${l} ${LEVEL_NAMES[l]}`]), s.level)}</select></label><label>Günlük yeni kelime<select data-set="dailyNew" data-num>${opts([5, 10, 15, 20, 30].map(n => [String(n), n + ' kelime']), String(s.dailyNew))}</select></label><label>Günlük soru hedefi<select data-set="dailyGoal" data-num>${opts([15, 30, 50, 80, 120].map(n => [String(n), n + ' soru']), String(s.dailyGoal))}</select></label></section>
    <section class="card form"><h2>Ses</h2><label>Aksan<select data-set="accent">${opts([['en-US', 'Amerikan İngilizcesi'], ['en-GB', 'İngiliz İngilizcesi']], s.accent)}</select></label><label>Ses<select data-set="voice">${opts([['', 'Otomatik (en doğal)'], ...vs.map(v => [v.name, v.name])], s.voice)}</select></label><label>Konuşma hızı<select data-set="rate" data-num>${opts([['0.75', 'Yavaş'], ['0.95', 'Normal'], ['1.1', 'Hızlı']], String(s.rate))}</select></label><label class="ck"><input type="checkbox" data-set="okunus" ${s.okunus ? 'checked' : ''}> Türkçe yaklaşık okunuşu göster</label><button class="btn" data-say="Hello! This is how I sound. Nice to meet you.">Sesi dene</button><p class="muted">IPA yazımları Amerikan telaffuzuna göredir.</p></section>
    <section class="card form"><h2>Görünüm</h2><label>Tema<select data-set="theme">${opts([['auto', 'Sistemle aynı'], ['light', 'Açık'], ['dark', 'Koyu']], s.theme)}</select></label></section>
    <section class="card form"><h2>Kullanıcı</h2><label>Etkin kullanıcı<select data-prof>${opts(Store.profiles().map(p => [p, p]), Store.profile)}</select></label><form data-form="addProfile" class="row"><label class="grow">Yeni kullanıcı<input name="name" required maxlength="24" placeholder="Adı"></label><button class="btn">Ekle</button></form><p class="muted">Her kullanıcının ilerlemesi ayrı tutulur.</p></section>
    <section class="card form"><h2>Verilerim</h2><p class="muted">İlerlemen yalnızca bu cihazda saklanır. Uygulamayı veya tarayıcı verilerini silmeden veya cihaz değiştirmeden önce yedek al.</p><div class="row"><button class="btn" data-act="export">Yedek indir</button><label class="btn">Yedekten yükle<input type="file" accept=".json" data-import class="sr"></label><button class="btn dan" data-act="reset">İlerlemeyi sıfırla</button></div></section>`);
  },
  none() { mount(`${head('Sayfa bulunamadı')}<a class="btn" href="#/home">Ana sayfaya dön</a>`); }
};
const lv2 = () => UI.tests.lvl || Store.settings.level;

function wordCard(w) {
  const st = Store.status(w.id), fav = (Store.w(w.id) || {}).fav;
  return `<article class="word" data-id="${esc(w.id)}"><div class="between"><div><b class="en hw">${esc(w.en)}</b> ${spk(w.en)}</div><div><button class="ic ${fav ? 'on' : ''}" data-act="fav" aria-pressed="${!!fav}" aria-label="Favori" title="Favorilere ekle / çıkar">${fav ? '★' : '☆'}</button></div></div>
  <p class="ipa">${w.ipa ? `/${esc(w.ipa)}/${Store.settings.okunus ? ` <span class="muted" title="Yaklaşık okunuş">${esc(okunus(w.ipa))}</span>` : ''}` : ''}</p><p class="mean">${esc(w.tr)}</p><p><span class="en">${esc(w.ex)}</span> ${spk(w.ex)}<br><span class="tr">${esc(w.extr)}</span></p>
  <div class="between"><span class="muted sm">${w.lvl} · ${POS[w.pos]} · ${CATS[w.cat]}</span><button class="lk ${st}" data-act="learned">${st === 'learned' ? '✓ Öğrendim' : st === 'learning' ? 'Öğreniyorum' : 'Öğrendim say'}</button></div>${w.custom ? '<button class="lk" data-act="delWord">Sil</button>' : ''}</article>`;
}
const grammarHtml = g => `<section>${g.T.map(t => `<p>${esc(t)}</p>`).join('')}</section><section><h2>Neden ve ne zaman kullanılır?</h2>${g.N.map(t => `<p>${esc(t)}</p>`).join('')}</section>
  <section><h2>Formül</h2><div class="formula">${g.F.flatMap(f => f.split(' · ')).map(f => `<div>${esc(f)}</div>`).join('')}</div></section>
  ${[['Olumlu cümleler', g.pos], ['Olumsuz cümleler', g.neg], ['Soru cümleleri', g.ask], ['Günlük hayattan', g.daily]].map(([t, l]) => l.length ? `<section><h2>${t}</h2><ul class="ex">${l.map(sent).join('')}</ul></section>` : '').join('')}
  <section><h2>Sık yapılan hatalar</h2><ul class="errs">${g.errs.map(e => `<li><span class="bad en">✗ ${esc(e.bad)}</span><span class="good en">✓ ${esc(e.good)}</span><span class="muted">${esc(e.why)}</span></li>`).join('')}</ul></section>`;
const readingHtml = (r, lid, i) => `<h2 class="en">${esc(r.en)}</h2><div class="row"><button class="btn pri" data-say="${esc(r.E)}">🔊 Dinle</button><button class="btn" data-say="${esc(r.E)}" data-rate="0.7">Yavaş dinle</button></div><p class="read en">${esc(r.E)}</p><details class="card"><summary>Türkçe çevirisi</summary><p>${esc(r.T)}</p></details><button class="btn" data-act="rTest" data-i="${i ?? DATA.readings.indexOf(r)}" data-b="${lid ? '#/lesson/' + lid : '#/reading/' + i}">Anladın mı? Soruları çöz</button>`;
function testTable(n) {
  const t = [...Store.mem.tests.values()].sort((a, b) => b.at - a.at).slice(0, n);
  return t.length ? `<div class="card tw"><table><thead><tr><th>Tarih</th><th>Test</th><th>Sonuç</th></tr></thead><tbody>${t.map(x => `<tr><td class="num">${new Date(x.at).toLocaleString('tr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td>${esc(x.type)}</td><td class="num">${x.ok} / ${x.total} (%${Math.round(x.ok / x.total * 100)})</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Henüz test çözmedin. İlk sonucun burada görünecek.</p>';
}
const newSpk = (mode, lvl) => {
  let p = mode === 'word' ? DATA.words.filter(w => w.lvl === lvl) : mode === 'sent' ? DATA.sentences.filter(s => s.lvl === lvl) : DATA.dialogs.filter(d => d.lvl === lvl).flatMap(d => [...d.keys, ...d.turns]).filter(k => !k.en.includes('...'));
  if (!p.length) p = DATA.dialogs.flatMap(d => d.keys).filter(k => !k.en.includes('...'));
  return { mode, lvl, list: shuffle(p), i: 0, get cur() { return this.list[this.i % this.list.length]; } };
};
