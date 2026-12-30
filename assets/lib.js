const C = window.CONTENT, P = C.profile;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const each = (a, f) => (a || []).map(f).join('');
const list = a => a && a.length ? `<ul>${each(a, x => `<li>${esc(x)}</li>`)}</ul>` : '';
const bare = u => String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
