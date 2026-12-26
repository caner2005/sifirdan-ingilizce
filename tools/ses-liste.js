// Seslendirilecek metinleri yazar: node tools/ses-liste.js > liste.json
const fs = require('fs'), vm = require('vm'), path = require('path'), kok = path.join(__dirname, '..');
const js = d => fs.readdirSync(path.join(kok, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f);
global.window = global; global.document = { querySelector: () => null };
for (const f of ['js/ui.js', 'js/data.js', ...js('data/words'), ...js('data/grammar'), ...js('data'), 'js/store.js', 'js/quiz.js', 'js/games.js']) vm.runInThisContext(fs.readFileSync(path.join(kok, f), 'utf8'), f);
vm.runInThisContext('finalizeData()');
process.stdout.write(vm.runInThisContext('JSON.stringify(sesMetinleri().map(t => ({ id: sesKimlik(t), t })))'));
