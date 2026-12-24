/* Kalıcı depolama. Tüm okuma/yazma buradan geçer; ileride bir API'ye bağlamak için yalnızca `backend` değiştirilir. */
const STORES = ['words', 'lessons', 'tests', 'mistakes', 'days', 'kv', 'custom'];
const DEFAULTS = { theme: 'auto', accent: 'en-US', voice: '', rate: 0.95, dailyNew: 10, dailyGoal: 30, level: 'A1', placed: false, okunus: true };

const idbBackend = name => new Promise((res, rej) => {
  if (!window.indexedDB) return rej(new Error('IndexedDB yok'));
  const rq = indexedDB.open('ingilizce-' + name, 1);
  rq.onupgradeneeded = () => STORES.forEach(s => rq.result.createObjectStore(s));
  rq.onerror = () => rej(rq.error);
  rq.onsuccess = () => {
    const db = rq.result;
    const run = (s, mode, fn) => new Promise((ok, no) => { const tx = db.transaction(s, mode), out = fn(tx.objectStore(s)); tx.oncomplete = () => ok(out); tx.onerror = tx.onabort = () => no(tx.error); });
    res({
      put: (s, k, v) => run(s, 'readwrite', o => { o.put(v, k); }),
      del: (s, k) => run(s, 'readwrite', o => { o.delete(k); }),
      clear: s => run(s, 'readwrite', o => { o.clear(); }),
      all: s => run(s, 'readonly', o => { const m = new Map(); o.openCursor().onsuccess = e => { const c = e.target.result; if (c) { m.set(c.key, c.value); c.continue(); } }; return m; })
    });
  };
});
const lsBackend = name => {
  const P = s => `ing/${name}/${s}`, rd = s => new Map(JSON.parse(localStorage.getItem(P(s)) || '[]')), wr = (s, m) => localStorage.setItem(P(s), JSON.stringify([...m]));
  return {
    put: async (s, k, v) => { const m = rd(s); m.set(k, v); wr(s, m); }, del: async (s, k) => { const m = rd(s); m.delete(k); wr(s, m); },
    clear: async s => localStorage.removeItem(P(s)), all: async s => rd(s)
  };
};

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAY = 864e5;

const Store = {
  mem: {}, backend: null, profile: 'Öğrenci',
  profiles() { try { return JSON.parse(localStorage.getItem('ing-profiles')) || ['Öğrenci']; } catch { return ['Öğrenci']; } },
  async open(profile) {
    this.profile = profile; localStorage.setItem('ing-profile', profile);
    try { this.backend = await idbBackend(profile); } catch (e) { console.warn('IndexedDB açılamadı, localStorage kullanılıyor', e); this.backend = lsBackend(profile); }
    for (const s of STORES) this.mem[s] = await this.backend.all(s);
    this.settings = { ...DEFAULTS, ...(this.mem.kv.get('settings') || {}) };
  },
  put(s, k, v) { this.mem[s].set(k, v); this.backend.put(s, k, v).catch(e => toast('Kaydedilemedi: ' + (e && e.message || 'depolama hatası'))); },
  del(s, k) { this.mem[s].delete(k); this.backend.del(s, k).catch(console.error); },
  set(k, v) { this.settings[k] = v; this.put('kv', 'settings', { ...this.settings }); },
  async reset() { for (const s of STORES) { await this.backend.clear(s); this.mem[s] = new Map(); } this.settings = { ...DEFAULTS }; },
  exportAll() { const o = { app: 'ingilizce', v: 1, profile: this.profile, stores: {} }; STORES.forEach(s => o.stores[s] = [...this.mem[s]]); return JSON.stringify(o); },
  async importAll(txt) {
    const o = JSON.parse(txt);
    if (o.app !== 'ingilizce' || !o.stores || !STORES.every(s => Array.isArray(o.stores[s] || []) && (o.stores[s] || []).every(p => Array.isArray(p) && p.length === 2))) throw new Error('Bu dosya geçerli bir yedek değil.');
    await this.reset();
    for (const s of STORES) for (const [k, v] of o.stores[s] || []) { this.mem[s].set(k, v); await this.backend.put(s, k, v); }
    this.settings = { ...DEFAULTS, ...(this.mem.kv.get('settings') || {}) };
  },

  /* Günlük kayıt */
  today() { return this.mem.days.get(dayKey()) || { ans: 0, ok: 0, nw: 0 }; },
  bump(o) { const t = { ...this.today() }; for (const k in o) t[k] = (t[k] || 0) + o[k]; this.put('days', dayKey(), t); },
  streak() { let n = 0, d = new Date(); if (!this.today().ans) d = new Date(d.getTime() - DAY); while ((this.mem.days.get(dayKey(d)) || {}).ans) { n++; d.setDate(d.getDate() - 1); } return n; },
  accuracy() { let a = 0, o = 0; this.mem.days.forEach(d => { a += d.ans; o += d.ok; }); return a ? Math.round(o / a * 100) : null; },

  /* Aralıklı tekrar (SM-2 tabanlı) */
  w(id) { return this.mem.words.get(id); },
  status(id) { const p = this.w(id); return !p || !p.seen ? 'new' : p.reps >= 2 ? 'learned' : 'learning'; },
  saveW(id, patch) { this.put('words', id, { reps: 0, ease: 2.5, ivl: 0, due: 0, lapses: 0, fav: false, seen: false, ...(this.w(id) || {}), ...patch }); },
  introduce(id) { if (this.status(id) !== 'new') return; this.saveW(id, { seen: true, due: Date.now() }); this.bump({ nw: 1 }); },
  grade(id, ok) {
    if (!DATA.byId.has(id)) return;
    this.introduce(id);
    const p = { ...this.w(id) };
    if (ok) {
      /* Aynı gün içindeki tekrar doğrular aralığı şişirmesin */
      if (p.reps > 0 && p.due > Date.now()) return;
      p.reps++; p.ivl = p.reps === 1 ? 1 : p.reps === 2 ? 3 : Math.min(365, Math.round(p.ivl * p.ease)); p.ease = Math.min(3, p.ease + 0.05);
      p.due = new Date(new Date().setHours(4, 0, 0, 0) + p.ivl * DAY).getTime();
    } else { p.reps = 0; p.ivl = 0; p.lapses++; p.ease = Math.max(1.3, p.ease - 0.2); p.due = Date.now() + 10 * 60e3; }
    this.saveW(id, p);
  },
  markLearned(id, yes) { this.introduce(id); this.saveW(id, yes ? { reps: 2, ivl: 4, due: Date.now() + 4 * DAY } : { reps: 0, ivl: 0, due: Date.now() }); },
  due() { const n = Date.now(); return [...this.mem.words].filter(([id, p]) => p.seen && p.due <= n && DATA.byId.has(id)).sort((a, b) => a[1].due - b[1].due).map(([id]) => DATA.byId.get(id)); },
  learnedCount() { let n = 0; this.mem.words.forEach((p, id) => { if (this.status(id) === 'learned') n++; }); return n; },
  newWords(n) {
    const i = LEVELS.indexOf(this.settings.level), pool = DATA.words.filter(w => this.status(w.id) === 'new');
    const at = pool.filter(w => w.lvl === LEVELS[i]);
    const src = at.length >= n ? at : [...at, ...pool.filter(w => LEVELS.indexOf(w.lvl) > i), ...pool.filter(w => LEVELS.indexOf(w.lvl) < i)];
    return spread(src, n);
  },

  lessonDone(id) { return !!(this.mem.lessons.get(id) || {}).done; },
  nextLesson() { const i = LEVELS.indexOf(this.settings.level); return DATA.lessons.find(l => LEVELS.indexOf(l.lvl) >= i && !this.lessonDone(l.id)) || DATA.lessons.find(l => !this.lessonDone(l.id)); },
  finishLesson(id, pct) {
    const p = this.mem.lessons.get(id) || { best: 0 };
    this.put('lessons', id, { done: p.done || pct >= 60, best: Math.max(p.best, pct), at: Date.now() });
    const lv = this.settings.level, ls = DATA.lessons.filter(l => l.lvl === lv), i = LEVELS.indexOf(lv);
    if (i < 5 && ls.filter(l => this.lessonDone(l.id)).length / ls.length >= 0.8) { this.set('level', LEVELS[i + 1]); toast(`Tebrikler, ${LEVELS[i + 1]} seviyesine geçtin!`); }
  },
  addTest(type, ok, total) { const at = Date.now(); this.put('tests', at, { at, type, ok, total }); },
  addMistake(q) { const k = qKey(q); this.put('mistakes', k, { q, n: ((this.mem.mistakes.get(k) || {}).n || 0) + 1, at: Date.now() }); }
};

/* Yardımcılar */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
/* Kategorilere dengeli dağıtarak seç: ilk 10 kelime yalnızca selamlaşma olmasın */
function spread(list, n) { const by = {}; list.forEach(w => (by[w.cat] = by[w.cat] || []).push(w)); const out = []; const cs = Object.values(by); for (let i = 0; out.length < n && cs.some(c => c[i]); i++) for (const c of cs) if (c[i] && out.length < n) out.push(c[i]); return out; }
