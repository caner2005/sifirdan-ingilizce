/* Küçük arayüz yardımcıları */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ACT = {}, FORMS = {}, CHANGE = {};
const mount = h => { $('#view').innerHTML = h; };
const spk = (t, slow) => `<button class="spk" data-say="${esc(t)}" ${slow ? 'data-rate="0.65"' : ''} aria-label="Dinle: ${esc(t)}" title="Dinle">🔊</button>`;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }
const tag = l => `<span class="tag">${l}</span>`;
const bar = (p, label) => `<div class="bar" role="progressbar" aria-label="${esc(label || '')}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const opts = (o, v) => o.map(([k, l]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(l)}</option>`).join('');
const seg = (name, list, v) => `<div class="seg" role="group">${list.map(([k, l]) => `<button data-act="${name}" data-v="${esc(k)}" aria-pressed="${k === v}">${esc(l)}</button>`).join('')}</div>`;
const sent = s => `<li><div><span class="en">${esc(s.en)}</span> ${spk(s.en)}</div><div class="tr">${esc(s.tr)}</div></li>`;
const head = (t, d) => `<header class="ph"><h1>${esc(t)}</h1>${d ? `<p class="muted">${esc(d)}</p>` : ''}</header>`;
const lvlSeg = (act, v, all) => seg(act, [...(all ? [['', 'Tümü']] : []), ...LEVELS.map(l => [l, l])], v);
