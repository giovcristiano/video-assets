/* Thumbnail kit: each thumbnail is a function in TH that places a few parts on a 1280x720 stage. render_thumbs.py photographs them at 3840x2160. */
const ST = document.getElementById('stage'), Q = new URLSearchParams(location.search), TH = {}, FIT = [];
function A(a, g) { ST.style.setProperty('--a', a); if (g) ST.style.setProperty('--g', g); }
function E(cls, x, y, w, h, html, css) { const d = document.createElement('div'); d.className = cls || ''; d.style.left = x + 'px'; d.style.top = y + 'px'; if (w != null) d.style.width = w + 'px'; if (h != null) d.style.height = h + 'px'; if (html) d.innerHTML = html; if (css) d.style.cssText += ';' + css; ST.appendChild(d); return d; }
function rot(d, deg, org) { d.style.transform = (d.style.transform || '') + ` rotate(${deg}deg)`; if (org) d.style.transformOrigin = org; return d; }
function glow(x, y, r, o, c) { return E('glow', x - r, y - r, 2 * r, 2 * r, '', `opacity:${o == null ? .3 : o}` + (c ? `;background:${c}` : '')); }
/* T(lines,{x,y,s,w}): the words. *word* = accent colour, ~word~ = red, _word_ = amber. A line can be [text, sizeFactor]. w = widest allowed; the block shrinks to fit. */
function T(lines, o) {
  const d = E('t', o.x, o.y); d.style.fontSize = o.s + 'px';
  d.innerHTML = lines.map(l => { let k = 1, t = l; if (Array.isArray(l)) { t = l[0]; k = l[1]; } return `<span class="ln" style="font-size:${k}em">` + t.replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/~([^~]+)~/g, '<i>$1</i>').replace(/_([^_]+)_/g, '<u>$1</u>') + '</span>'; }).join('');
  if (o.lh) d.style.lineHeight = o.lh; if (o.right) { d.style.left = 'auto'; d.style.right = (1280 - o.x) + 'px'; d.style.textAlign = 'right'; } if (o.center) { d.style.transform = 'translateX(-50%)'; d.style.textAlign = 'center'; }
  if (o.w) FIT.push([d, o.w, o.s]); if (o.rot) rot(d, o.rot, 'left center'); return d;
}
function fit() { for (const [d, w, s] of FIT) { const r = d.offsetWidth; if (r > w) d.style.fontSize = (s * w / r) + 'px'; } }
function term(o) { const d = E('term', o.x, o.y, o.w, o.h, (o.bar === false ? '' : `<div class="hd"><i></i><i></i><i></i><span>${o.title || ''}</span></div>`) + `<div class="bd">${o.body}</div>`); d.style.fontSize = (o.fs || 28) + 'px'; if (o.rot) rot(d, o.rot); if (o.g) d.style.setProperty('--g', o.g); return d; }
function pic(src, o) { const d = E('pic ' + (o.cls || ''), o.x, o.y, o.w, o.h, `<img src="${src}" style="${o.img || 'width:100%;display:block'}">`); if (o.r != null) d.style.borderRadius = o.r + 'px'; if (o.rot) rot(d, o.rot); if (o.g) d.style.setProperty('--g', o.g); return d; }
function logo(name, x, y, h) { return E('lg', x, y, null, h, `<img src="logo/${name}.png" style="height:${h}px;display:block">`); }
function chip(src, x, y, w, h, ih) { return E('chip', x, y, w, h, `<img src="${src}" style="height:${ih || h * .6}px">`); }
function key(label, x, y, w, h, fs) { return E('key', x, y, w, h, label, `font-size:${fs || h * .36}px`); }
const tl = (tool, arg, cls) => `<div class="tl"><i class="d ${cls || ''}"></i><b>${tool}</b>(${arg})</div>`, sb = (h) => `<div class="sb">⎿ ${h}</div>`, pr = (s) => `<div class="pr"><span class="ch">❯</span>${s}</div>`;
const inp = (s) => `<div class="in"><span class="ch">❯</span>${s || ''}<span class="cur"></span></div>`, FF = '<i class="ff"></i><i class="ff"></i> ', PZ = '<i class="pz"></i><i class="pz"></i> ';
const mAuto = `<div class="md"><span class="y">${FF}auto mode on</span> <span class="m">(shift+tab to cycle)</span></div>`, mPlan = `<div class="md"><span class="tq">${PZ}plan mode on</span> <span class="m">(shift+tab to cycle)</span></div>`;
async function run() {
  const k = Q.get('k'); if (Q.get('nt')) ST.classList.add('nt'); TH[k]();
  await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode ? i.decode().catch(() => 0) : 0)); fit(); window.ready = true;
}
