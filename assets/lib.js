const C = window.CONTENT, P = C.profile;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const each = (a, f) => (a || []).map(f).join('');
const list = a => a && a.length ? `<ul>${each(a, x => `<li>${esc(x)}</li>`)}</ul>` : '';
const bare = u => String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
// LinkedIn logo: official blue on white, or one plain colour (for coloured buttons)
const linkedin = c => `<svg class="li" viewBox="0 0 24 24" aria-hidden="true">${c ? '' : '<path fill="#fff" d="M2 2h20v20H2z"/>'}<path fill="${c || '#0a66c2'}" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;
// black or white text, whichever reads better on a colour
const inkOn = hex => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return '#1f262d';
  const [r, g, b] = [0, 2, 4].map(i => { const v = parseInt(m[1].substr(i, 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b > .2 ? '#1f262d' : '#ffffff'; };
const ratio = s => (window.SIZES || {})[s] || 1.5;
const still = s => /\.mp4$/i.test(s) ? s.replace(/\.mp4$/i, '.jpg') : s;
const cutout = s => /\.(webp|png)$/i.test(s);
// split photos into rows that fill the width without cropping anything
const rows = (items, target, get = x => x) => { const out = []; let row = [], sum = 0;
  for (const x of items || []) { if (cutout(get(x))) { if (row.length) out.push(row); out.push([x]); row = []; sum = 0; continue; }
    row.push(x); sum += ratio(get(x)); if (sum >= target) { out.push(row); row = []; sum = 0; } }
  if (row.length) { const last = out[out.length - 1]; if (last && sum < target * .45 && !cutout(get(last[0]))) last.push(...row); else out.push(row); }
  return out; };
// split photos into rows that fill a box of w x h: photos keep their shape as closely as possible, cut-outs share what is left
const mosaic = (items, w, h, get = x => x, tag = () => '') => { const a = items || [], n = a.length; if (!n) return ''; const g = 8, R = a.map(x => ratio(get(x)));
  let best = null; for (let m = 0; m < 1 << (n - 1); m++) { const out = []; let row = [0];
    for (let i = 1; i < n; i++) { if (m >> (i - 1) & 1) { out.push(row); row = [i]; } else row.push(i); } out.push(row);
    if (out.some(r => r.length > 1 && r.some(i => cutout(get(a[i]))))) continue;
    const cut = out.map(r => cutout(get(a[r[0]]))), hs = out.map(r => (w - g * (r.length - 1)) / r.reduce((s, i) => s + R[i], 0));
    const free = h - g * (out.length - 1), photos = hs.reduce((s, x, i) => cut[i] ? s : s + x, 0), want = cut.some(Boolean) ? free * .34 : free;
    const ph = hs.filter((x, i) => !cut[i]); const cost = photos ? Math.abs(Math.log(photos / want)) + .6 * Math.log(Math.max(...ph) / Math.min(...ph)) : 0; if (!best || cost < best.cost) best = { cost, out, cut, hs, free, photos }; }
  const { out, cut, hs, free, photos } = best, any = cut.some(Boolean), pool = hs.reduce((s, x, i) => cut[i] ? s + x : s, 0);
  return out.map((r, k) => { const H = any ? (cut[k] ? (free - photos) * hs[k] / pool : hs[k]) : hs[k] * free / photos;
    return `<div class="mr" style="height:${H.toFixed(1)}px">${r.map(i => `<div style="flex:${R[i]} 1 0"><img class="${cut[k] ? 'cut' : ''}" src="${esc(still(get(a[i])))}" alt="">${tag(a[i])}</div>`).join('')}</div>`; }).join(''); };
// company logos: every logo gets about the same visual weight, whatever its shape. --k in the css sets the size
const logo = e => e && e.logo ? `<img class="logo${e.logoCard ? ' card' : inkOn(e.color || '#ffffff') === '#1f262d' ? ' blend' : ''}" src="${esc(e.logo)}" alt="${esc(e.logoName || e.org)} logo" style="--s:${Math.sqrt(ratio(e.logo)).toFixed(2)}">` : '';
// everyone in the logo wall: employers and teams, then projects that carry a logo (third place on)
const places = () => { const a = (C.experience || []).filter((e, i, a) => e.logo && a.findIndex(x => x.logo === e.logo) === i).map(e => ({ ...e, name: e.org, when: span(e) }));
  a.splice(2, 0, ...(C.projects || []).filter(p => p.logo).map(p => ({ ...p, name: p.logoName || p.org, when: p.logoNote || p.date })));
  return a; };
const orgLogo = p => logo(p.logo ? p : (C.experience || []).find(e => e.org === p.org));
const tint = e => `--c:${esc(e.color || '#ffffff')};--k:${inkOn(e.color || '#ffffff')}${e.accent ? `;--a:${esc(e.accent)}` : ''}`;
// first to last month at one company, when there was more than one role there
const span = o => { const a = C.experience.filter(e => e.logo === o.logo).map(e => e.date.split(' – ')); return a.length > 1 ? a[a.length - 1][0] + ' – ' + a[0][a[0].length - 1] : o.date; };
