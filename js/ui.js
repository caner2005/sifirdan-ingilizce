/* Küçük arayüz yardımcıları */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ACT = {}, FORMS = {}, CHANGE = {};
const mount = h => { $('#view').innerHTML = h; };
/* Çizgi ikonlar (24x24) */
const ICONS = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', lessons: 'M5 21V3M19 21V3M5 7h14M5 12h14M5 17h14', grammar: 'M4 5h16M4 10h10M4 15h16M4 20h10', words: 'M5 3h14v18H7a2 2 0 0 1-2-2zM5 19a2 2 0 0 1 2-2h12M9 8h6', sentences: 'M3 5h8v5H3zM14 5h7v5h-7zM3 14h12v5H3z',
  speaking: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', listening: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z', dialogs: 'M3 4h13v9H8l-5 4zM19 9h2v11l-4-3h-7', tests: 'M9 11l3 3 8-9M20 12v8H4V4h10', progress: 'M5 20v-8M12 20V4M19 20v-5', settings: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6',
  spk: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', check: 'M5 12.500l4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6L6 18', star: 'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z', next: 'M9 5l7 7-7 7', back: 'M15 5l-7 7 7 7', play: 'M8 5v14l11-7z',
  plus: 'M12 5v14M5 12h14',
  fire: 'M12 3c.5 4 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2.200-4.500.3 1.500 1 2.300 1.800 2.500C10.500 9 10 6 12 3z', repeat: 'M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5', menu: 'M4 7h16M4 12h16M4 17h16', pen: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500', swap: 'M4 8h15l-3.500-3.500M20 16H5l3.500 3.500', mix: 'M4 7h3l9 10h4M4 17h3l2.500-3M13.500 10L16 7h4M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500', target: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.200 16.200L20.500 20.500'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#1f3fd6"/><path d="M8 30h8v-8h8v-8h4" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/><circle cx="29.500" cy="12.500" r="5" fill="#e2352c" stroke="#fff" stroke-width="3"/></svg>';
const spk = t => `<button class="spk" data-say="${esc(t)}" aria-label="Dinle: ${esc(t)}" title="Dinle">${ico('spk')}</button>`;
const tile = (attr, icon, t, d) => { const e = attr.startsWith('href') ? 'a' : 'button'; return `<${e} class="tile" ${attr}><span class="ti">${ico(icon)}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${ico('next')}</${e}>`; };
const rowLink = (href, t, d, l) => `<a href="${href}"><span><b>${esc(t)}</b><span class="muted">${esc(d)}</span></span>${l ? tag(l) : ''}${ico('next')}</a>`;
const back = (href, t) => `<a class="back" href="${href}">${ico('back')}${t}</a>`;
const ring = (p, inner, label) => `<div class="ring" role="img" aria-label="${esc(label)}: %${p}"><svg viewBox="0 0 100 100"><circle class="t" cx="50" cy="50" r="45"/>${p ? `<circle class="v" cx="50" cy="50" r="45" stroke-dasharray="${p * 2.827} 283"/>` : ''}</svg><div>${inner}</div></div>`;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }
const tag = l => `<span class="tag" data-l="${l}">${l}</span>`;
const bar = (p, label) => `<div class="bar" role="progressbar" aria-label="${esc(label || '')}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const opts = (o, v) => o.map(([k, l]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(l)}</option>`).join('');
const seg = (name, list, v) => `<div class="seg" role="group">${list.map(([k, l]) => `<button data-act="${name}" data-v="${esc(k)}" aria-pressed="${k === v}">${esc(l)}</button>`).join('')}</div>`;
const sent = s => `<li>${spk(s.en)}<span class="en">${esc(s.en)}</span><span class="tr">${esc(s.tr)}</span></li>`;
const head = (t, d, l) => `<header class="ph">${l ? tag(l) : ''}<h1>${esc(t)}</h1>${d ? `<p class="muted">${esc(d)}</p>` : ''}</header>`;
const lvlSeg = (act, v, all) => seg(act, [...(all ? [['', 'Tümü']] : []), ...LEVELS.map(l => [l, l])], v);
