finalizeData();
const E = DATA.errors;
DATA.grammar.forEach(g => {
  if (!g.T.length || !g.N.length || !g.F.length) E.push(g.id + ': açıklama/amaç/formül eksik');
  if (g.pos.length < 1 || g.neg.length < 1 || g.ask.length < 1 || g.daily.length < 2) E.push(g.id + ': örnek eksik');
  if (g.errs.length < 2 || g.qs.length < 4) E.push(g.id + ': hata/test eksik');
  g.qs.forEach(q => { if (new Set(q.opts).size !== 3) E.push(g.id + ': aynı seçenek: ' + q.q); });
});
const dup = {}; DATA.grammar.forEach(g => { if (dup[g.id]) E.push('tekrar konu ' + g.id); dup[g.id] = 1; });
DATA.words.forEach(w => { const k = w.en.toLowerCase().split(' ')[0].slice(0, 3); if (!w.ex.toLowerCase().includes(k)) E.push('örnekte kelime yok: ' + w.en + ' / ' + w.ex); if (/[ğşıçĞŞİÇ]/.test(w.en + w.ex) && !/ş|ı|ğ|ç/.test('') && !/Ayşe|Atatürk|Boncuk/.test(w.ex)) E.push('İngilizcede Türkçe harf: ' + w.ex); });
let yeni = 0; DATA.ladders.forEach((l, i) => { if (growable(l)) yeni++; else if (i > 9) E.push('tek parça eklenmemiş: ' + l.title + ' / ' + l.steps.map(s => s.en).join(' > ')); });
print('Cümle merdiveni: ' + DATA.ladders.length + ' (oyunda ' + yeni + ')');
print('Kelime: ' + DATA.words.length + ' (benzersiz yazım: ' + new Set(DATA.words.map(w => w.en.toLowerCase())).size + ')');
print('Seviye: ' + LEVELS.map(l => l + '=' + DATA.words.filter(w => w.lvl === l).length).join(' '));
print('Gramer: ' + DATA.grammar.length + ', ders: ' + DATA.lessons.length + ', diyalog: ' + DATA.dialogs.length + ', okuma: ' + DATA.readings.length + ' (derslerde ' + DATA.lessons.filter(l => l.reading).length + '), alıştırma cümlesi: ' + DATA.sentences.length);
print(E.length ? E.length + ' UYARI:\n' + E.join('\n') : 'Hata yok.');
