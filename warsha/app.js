(() => {
const W = 1600, H = 900, GX = 240, GY = 240; const ITEMS = [];
const vp = document.getElementById('vp'), world = document.getElementById('world');
const _n = +(new URLSearchParams(location.search).get('n') || 0); const S = _n ? SCENES.slice(0, _n) : SCENES; let last = 0;
S.forEach(s => { if (s.sec === undefined) s.sec = last; last = s.sec; });

// ---------- layout: regions per section, right-to-left
const secs = [...new Set(S.map(s => s.sec))];
const regions = {};
secs.forEach(k => {
  const items = S.filter(s => s.sec === k && !s.map && !s.wall);
  const cols = k === 3 ? 5 : 4, rows = Math.ceil(items.length / cols);
  regions[k] = { items, cols, rows, w: cols * W + (cols - 1) * GX, h: rows * H + (rows - 1) * GY };
});
const RCOLS = 3, LABEL = 1500, RGAP = 1400;
let rowY = 0, rowsMeta = [];
for (let r = 0; r * RCOLS < secs.length; r++) {
  const ks = secs.slice(r * RCOLS, r * RCOLS + RCOLS);
  const rw = Math.max(...secs.map(k => regions[k].w));
  const rh = Math.max(...ks.map(k => regions[k].h));
  ks.forEach((k, c) => { const g = regions[k]; const cc = r % 2 ? c : RCOLS - 1 - c; g.x = cc * (rw + RGAP); g.y = rowY + LABEL; });
  rowY += LABEL + rh + RGAP;
}
let maxX = 0, maxY = 0;
secs.forEach(k => {
  const g = regions[k];
  g.items.forEach((s, i) => {
    const col = i % g.cols, row = Math.floor(i / g.cols);
    s.x = g.x + g.w - W - col * (W + GX); s.y = g.y + row * (H + GY);
    maxX = Math.max(maxX, s.x + W); maxY = Math.max(maxY, s.y + H);
  });
});

const WORLD = { x: -600, y: -400, w: maxX + 1200, h: maxY + 800 };

// section labels + path
const lab = {};
secs.forEach(k => {
  const g = regions[k], el = document.createElement('div');
  el.className = 'sec-label'; el.innerHTML = `<b>${k === 0 ? '★' : AR(k)}</b><span>${SECTIONS[k].t}</span>`;
  el.style.transition = 'opacity .6s'; world.appendChild(el); lab[k] = el;
  el._w = el.offsetWidth; el._h = el.offsetHeight; el._x = g.x + g.w - el._w; el._y = g.y - LABEL + 20; el.style.display = 'none';
});
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.id = 'paths';
let d = '';
secs.forEach((k, i) => { const g = regions[k]; const cx = g.x + g.w / 2, cy = g.y + g.h / 2; d += (i ? ' L' : 'M') + cx + ' ' + cy; });
 svg.innerHTML = `<g id="pg"><path d="${d}" fill="none" stroke="#e9a62b" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="60 90" opacity=".35"/></g>`;
vp.prepend(svg); const pg = svg.querySelector('#pg');

// stages
S.forEach((s, i) => {
  s.i = i;
  if (s.map || s.wall) return;
  const el = document.createElement('section');
  el.className = 'st ' + (s.cls || ''); el.style.display = 'none';
  el.innerHTML = s.html; world.appendChild(el); s.el = el;
});
S.forEach(s => { if (s.el) ITEMS.push({ el: s.el, x: () => s.x, y: () => s.y, w: W, h: H, on: () => !(S[si] && S[si].map), s }); });
secs.forEach(k => { const el = lab[k]; ITEMS.push({ el, x: () => el._x, y: () => el._y, w: el._w, h: el._h, on: () => false }); });
// map & wall rects
const R = (x, y, w, h) => ({ x, y, w, h });
const stageRect = s => R(s.x, s.y, W, H);
S.forEach(s => {
  if (s.wall) { const L = S.filter(t => t.clip && t.clip[0] === s.wall); const x0 = Math.min(...L.map(t => t.x)), y0 = Math.min(...L.map(t => t.y)), x1 = Math.max(...L.map(t => t.x + W)), y1 = Math.max(...L.map(t => t.y + H)); s.rect = R(x0 - 200, y0 - 200, x1 - x0 + 400, y1 - y0 + 400); s.x = x0; s.y = y0; }
});
const sub = (s, x, y, w, h) => R(s.x + x, s.y + y, w, h);

// ---------- camera
let cam = { s: .05, tx: 0, ty: 0 };
function fit(r) {
  const vw = innerWidth, bot = 58, vh0 = innerHeight - bot, top = Math.max(0, Math.min(12, (vh0 - vw * 9 / 16) / 2)), vh = vh0 - top;
  const s = Math.min(vw / r.w, vh / r.h);
  return { s, tx: (vw - r.w * s) / 2 - r.x * s, ty: top + (vh - r.h * s) / 2 - r.y * s };
}

function draw(c) {
  const vw = innerWidth, vh = innerHeight, m = 60;
  for (const it of ITEMS) {
    const x = it.x() * c.s + c.tx, y = it.y() * c.s + c.ty, w = it.w * c.s, h = it.h * c.s;
    const vis = it.on() && x < vw + m && y < vh + m && x + w > -m && y + h > -m && w > 3;
    if (vis) { if (it.el.style.display === 'none') it.el.style.display = ''; const cur = S[si], mini = c.s < .07 || !(cur && (cur.wall ? it.s && it.s.sec === cur.sec : it.s === cur || it.s === was)); if (it.mini !== mini) { it.mini = mini; it.el.classList.toggle('mini', mini); } it.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${c.s.toFixed(5)})`; }
    else if (it.el.style.display !== 'none') it.el.style.display = 'none';
  }
  pg.setAttribute('transform', `matrix(${c.s} 0 0 ${c.s} ${c.tx} ${c.ty})`);
  const g = 36 * c.s; vp.style.backgroundImage = c.s < .2 ? 'none' : ''; vp.style.backgroundSize = `${g}px ${g}px`; vp.style.backgroundPosition = `${c.tx}px ${c.ty}px`;
}
let raf = 0, queue = null, was = null;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function tween(to, ms, done) {
  cancelAnimationFrame(raf);
  const vw = innerWidth / 2, vh = innerHeight / 2;
  const a = { s: cam.s, cx: (vw - cam.tx) / cam.s, cy: (vh - cam.ty) / cam.s }, b = { s: to.s, cx: (vw - to.tx) / to.s, cy: (vh - to.ty) / to.s };
  const t0 = performance.now();
  const f = t => {
    const p = Math.min(1, (t - t0) / ms), e = ease(p);
    const s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * e), cx = a.cx + (b.cx - a.cx) * e, cy = a.cy + (b.cy - a.cy) * e;
    cam = { s, tx: vw - cx * s, ty: vh - cy * s }; draw(cam);
    if (p < 1) raf = requestAnimationFrame(f); else { cam = to; if (!done) was = null; draw(cam); done && done(); }
  };
  if (ms <= 0) { cam = to; draw(cam); done && done(); } else raf = requestAnimationFrame(f);
}
function apply(c, mode, done) {
  const showLab = S[si] && S[si].map; secs.forEach(k => lab[k].style.visibility = showLab ? 'visible' : 'hidden');
  tween(c, mode === 'now' ? 0 : mode === 'fast' ? 650 : mode === 'pull' ? 600 : mode === 'in' ? 750 : mode === 'out' ? 850 : mode === 'slow' ? 2200 : 1000, done);
}
const union = (a, b) => { const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y); return R(x, y, Math.max(a.x + a.w, b.x + b.w) - x, Math.max(a.y + a.h, b.y + b.h) - y); };
const pad = (r, p) => R(r.x - p * r.w, r.y - p * r.h, r.w * (1 + 2 * p), r.h * (1 + 2 * p));

// ---------- per-scene behaviour
const $ = (s, q) => s.el.querySelector(q), $$ = (s, q) => [...s.el.querySelectorAll(q)];
const timers = new Set();
function countTo(el, to, dec = 0, ms = 1100) {
  const t0 = performance.now(), from = 0;
  const f = t => { const p = Math.min(1, (t - t0) / ms), v = from + (to - from) * (1 - Math.pow(1 - p, 3)); el.textContent = AR(v.toFixed(dec)).replace('.', '٫'); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
const BL = {};
const loadPg = p => { const m = p.querySelector('img'), u = m.dataset.src; if (!m.getAttribute('src')) m.src = BL[u] || u; };
const freePg = p => { const m = p.querySelector('img'); if (m.getAttribute('src')) m.removeAttribute('src'); };
// keep the small compressed files ready, so pages open at once even on weak wifi
setTimeout(async () => { for (const m of document.querySelectorAll('.gpg img')) { const u = m.dataset.src; if (BL[u]) continue; try { const q = await fetch(u); if (q.ok) BL[u] = URL.createObjectURL(await q.blob()); } catch (e) {} } }, 4000);
const H_ = {
  survey(s, st) {
    s.el.classList.toggle('fill', st >= 1); s.el.classList.toggle('mark', st >= 2); s.el.classList.toggle('built', st >= 3);
    if (st >= 1 && !s._fl) { s._fl = 1; const AN = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
      s.el.querySelectorAll('.tv b').forEach(e => { const to = +e.dataset.to, t0 = performance.now() + 200; const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / 1400)); e.textContent = AN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }
    if (st < 1) { s._fl = 0; s.el.querySelectorAll('.tv b').forEach(e => e.textContent = '٠'); }
  },
  causes(s, st) {
    const tab = st >= 6 ? 0 : st <= 0 ? 0 : st <= 3 ? 1 : st === 4 ? 2 : 3;
    $$(s, '.ctabs span').forEach(t => t.classList.toggle('on', st >= 6 || +t.dataset.t === tab));
    s.el.classList.toggle('loci', st === 3);
    const card = $$(s, '.cev').find(c => +c.dataset.only === st);
    if (card && s._cnt !== st) {
      s._cnt = st;
      const AN = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
      card.querySelectorAll('[data-to]').forEach(e => {
        const to = +e.dataset.to, sep = e.dataset.sep, t0 = performance.now() + 350, ms = to > 1000 ? 1800 : 1200;
        const f = t => { const p = Math.max(0, Math.min(1, (t - t0) / ms)), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
          e.textContent = AN(sep ? v.toLocaleString('en-US').replace(/,/g, '٬') : v); if (p < 1) requestAnimationFrame(f); };
        requestAnimationFrame(f);
      });
    }
  },
  results(s, st, enter) {
    const tc = $$(s, '.tch'), room = $(s, '.room');
    if (enter) {
      room.classList.remove('open'); tc.forEach(t => t.classList.remove('in'));
      setTimeout(() => room.classList.add('open'), 500);
      tc.forEach((t, i) => setTimeout(() => t.classList.add('in'), 900 + i * 60));
      countTo($(s, '.cnt'), 4.3, 1, 1800); $(s, '.garc').style.strokeDashoffset = 283 * (1 - 4.3 / 7);
    }
    const k = Math.min(st, 4), r = RES[k - 1];
    clearTimeout(s._rt);
    tc.forEach(t => t.classList.remove('y', 'n'));
    if (k) {
      // light correct answers one by one, then the rest
      const order = tc.map((t, i) => i);
      order.forEach((i, n) => setTimeout(() => tc[i].classList.add(n < r[0] ? 'y' : 'n'), (enter ? 1900 : 150) + n * 70));
    }
    const rn = $(s, '.rn'), sp = $(s, '.split');
    if (!k) { rn.textContent = AR(TOTAL); $(s, '.rof').textContent = 'معلمة شاركت'; $(s, '.rl').textContent = ''; $(s, '.rd').textContent = ''; rn.style.color = C.ink; }
    else { countTo(rn, r[0], 0, 1300); $(s, '.rof').textContent = 'من ' + AR(TOTAL); $(s, '.rl').textContent = r[1]; $(s, '.rd').textContent = r[2]; rn.style.color = r[0] / TOTAL > .55 ? C.teal : C.coral; }
    $(s, '.sy').style.width = k ? (r[0] / TOTAL * 100) + '%' : 0;
    $(s, '.sn').style.width = k ? ((TOTAL - r[0]) / TOTAL * 100) + '%' : 0;
    $(s, '.ly').textContent = k ? AR(r[0]) + ' أجبن إجابة صحيحة' : '';
    $(s, '.ln').textContent = k ? AR(TOTAL - r[0]) + ' لم يُجبن' : '';
    sp.classList.toggle('hf', st >= 4);
  },
  gexam(s, st, enter) {
    gzoomSetup(s); s._zb = null; s._pg = $$(s, '.gpg');
    const el = s.el, win = $(s, '.gwin'), pgs = $$(s, '.gpg'), K = 1.08, PH = 1445 * K + 14, WH = 720;
    el.classList.toggle('docmode', st >= 1); win.classList.toggle('on', st >= 1);
    const sx = ESTEP[Math.min(st, 2) - 1], gi = sx ? sx.g : -1, g = EST[gi], an = sx ? (sx.a || 0) : 0;
    $$(s, '.gann [data-a]').forEach(e => e.classList.toggle('on', +e.dataset.a === an || (an === 3 && +e.dataset.a === 2)));
    const place = off => pgs.forEach((p, i) => { const y = i * PH - off; p.style.top = y + 'px'; const v = y > -PH && y < WH; p.style.display = v ? 'block' : 'none'; if (v && st >= 1) loadPg(p); else freePg(p); });
    $$(s, '.ghl').forEach(h => h.classList.remove('on'));
    cancelAnimationFrame(s._ga);
    if (!g) { s._off = 0; place(0); return; }
    const pi = EPAGES.indexOf(g.p), bs = g.b, y0 = Math.min(...bs.map(b => b[1])), y1 = Math.max(...bs.map(b => b[1] + b[3]));
    pgs.forEach(p => p.style.left = '-72px');
    s._zb = { pg: pgs[pi], k: K, x0: Math.min(...bs.map(b => b[0])), x1: Math.max(...bs.map(b => b[0] + b[2])), y0, y1 };
    const to = pi * PH + (y0 + y1) / 2 * K - WH / 2, from = Math.max(to - PH, Math.min(to + PH, s._off == null ? 0 : s._off)), t0 = performance.now(), ms = Math.min(1800, 500 + Math.abs(to - from) / 5);
    const done = () => $$(s, '.ghl').forEach(h => h.classList.toggle('on', +h.dataset.g === gi));
    if (enter || Math.abs(to - from) < 2) { s._off = to; place(to); setTimeout(done, 300); return; }
    const f = t => { const p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; s._off = from + (to - from) * e; place(s._off); if (p < 1) s._ga = requestAnimationFrame(f); else done(); };
    s._ga = requestAnimationFrame(f);
  },
  gdoc(s, st, enter) {
    gzoomSetup(s); s._zb = null; s._pg = $$(s, '.gpg');
    const el = s.el, win = $(s, '.gwin'), pgs = $$(s, '.gpg'), K = 1.25, PH = 855 * K + 14, WW = 960, WH = 720;
    el.classList.toggle('docmode', st >= 2); win.classList.toggle('on', st >= 2);
    const sx = GSTEP[Math.min(st, 12) - 2], gi = sx ? sx.g : -1, g = GST[gi];
    $$(s, '.gann [data-a]').forEach(e => e.classList.toggle('on', !!sx && (sx.a || 0) >= +e.dataset.a));
    const place = off => pgs.forEach((p, i) => { const y = i * PH - off; p.style.top = y + 'px'; const v = y > -PH && y < WH; p.style.display = v ? 'block' : 'none'; if (v && st >= 2) loadPg(p); else freePg(p); });
    $$(s, '.ghl').forEach(h => h.classList.toggle('on', st >= 2 && +h.dataset.g === gi));
    $$(s, '.ghl').forEach(h => h.classList.remove('on'));
    const cn = $(s, '.gconn'); cn.classList.remove('on');
    cancelAnimationFrame(s._ga);
    if (!g) { s._off = 0; place(0); return; }
    $(s, '.gtag').textContent = String(g.p)[0] === 'z' ? 'الدليل التنظيمي لبرامج ذوي الإعاقة ١٤٤٨هـ' : 'دليل معلم صعوبات التعلم';
    const pi = GPAGES.indexOf(g.p), bs = g.b, x0 = Math.min(...bs.map(b => b[0])), x1 = Math.max(...bs.map(b => b[0] + b[2])), y0 = Math.min(...bs.map(b => b[1])), y1 = Math.max(...bs.map(b => b[1] + b[3]));
    const lx = g.lx || -145; pgs.forEach(p => p.style.left = lx + 'px');
    s._zb = { pg: pgs[pi], k: K, x0, x1, y0, y1 };
    const to = pi * PH + (y0 + y1) / 2 * K - WH / 2, from = Math.max(to - PH, Math.min(to + PH, s._off == null ? 0 : s._off)), t0 = performance.now(), ms = Math.min(1800, 500 + Math.abs(to - from) / 5);
    const done = () => { $$(s, '.ghl').forEach(h => h.classList.toggle('on', +h.dataset.g === gi)); if (gi === 7) setTimeout(() => cn.classList.add('on'), 700); };
    if (enter || Math.abs(to - from) < 2) { s._off = to; place(to); setTimeout(done, 300); return; }
    const f = t => { const p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; s._off = from + (to - from) * e; place(s._off); if (p < 1) s._ga = requestAnimationFrame(f); else done(); };
    s._ga = requestAnimationFrame(f);
  },

  jitter(s, st, enter) {
    const jt = $(s, '.jt'), ws = $$(s, '.w'); s.el.querySelector('.feel').dataset.st = st;
    clearInterval(s._iv);
    if (st >= 2) { jt.classList.add('calm'); ws.forEach(w => w.textContent = w.dataset.v.split('|')[0]); return; }
    jt.classList.remove('calm');
    s._iv = setInterval(() => ws.forEach(w => {
      const v = w.dataset.v.split('|'); if (v.length > 1 && Math.random() < .35) w.textContent = v[1 + Math.floor(Math.random() * (v.length - 1))];
      w.style.transform = `translate(${(Math.random() - .5) * 8}px,${(Math.random() - .5) * 8}px) rotate(${(Math.random() - .5) * 4}deg)`;
      w.style.filter = Math.random() < .12 ? 'blur(1.6px)' : 'none';
    }), 420);
    timers.add(() => clearInterval(s._iv));
  },
  def(s, st) { $$(s, '.def .h').forEach(h => h.classList.toggle('on', +h.dataset.h <= st)); $$(s, '.def .h').forEach(h => h.style.opacity = st && +h.dataset.h < st ? .75 : 1); },
  cmp(s, st, enter) {
    const ch = $(s, '.chart');
    if (!s._built) {
      s._built = 1;
      const labs = ['القدرة العقلية', 'لغتي', 'الرياضيات', 'العلوم', 'الاجتماعيات'];
      labs.forEach((l, i) => {
        const x = 20 + i * 160;
        if (i) { const g = document.createElement('div'); g.className = 'col ghost'; g.style.left = (x + 0) + 'px'; g.style.height = '0px'; ch.appendChild(g); }
        const c = document.createElement('div'); c.className = 'col'; c.style.left = x + 'px'; c.style.height = '8px'; c.style.background = '#cfd6df'; ch.appendChild(c);
        const t = document.createElement('div'); t.className = 'clab'; t.style.left = (x - 15) + 'px'; t.textContent = l; if (!i) t.style.color = C.ink; ch.appendChild(t);
      });
      if (i => 0) {}
      const sep = document.createElement('div'); sep.style.cssText = 'position:absolute;left:150px;bottom:60px;height:340px;border-left:2px solid #eef1f4'; ch.appendChild(sep);
      $$(s, '.tab').forEach(t => t.addEventListener('click', e => { e.stopPropagation(); prof(s, +t.dataset.p); }));
    }
    prof(s, st);
  },
  ice() {}, nbs(s, st) {
    const k = st >= 2 ? st - 1 : st; $$(s, '.nb').forEach(n => n.classList.toggle('on', +n.dataset.n <= k));
    const rw = $(s, '.rw'); if (!rw._b) { rw._b = 1; rw.addEventListener('click', e => { e.stopPropagation(); fixWord(rw, !rw.classList.contains('fix')); }); }
    fixWord(rw, st >= 2);
  },
  digits(s, st, enter) {
    const dg = $(s, '.digits'), is = $$(s, '.digits i'), cd = $(s, '.cd i');
    dg.classList.toggle('hide', st === 1); dg.classList.toggle('sorted', st >= 2);
    const vals = st >= 2 ? [1, 2, 4, 6, 7, 9] : [7, 2, 9, 4, 1, 6]; is.forEach((e, i) => e.textContent = AR(vals[i]));
    $(s, '.cd').style.opacity = st === 0 ? 1 : 0;
    if (st === 0) { cd.style.transition = 'none'; cd.style.transform = 'scaleX(1)'; requestAnimationFrame(() => requestAnimationFrame(() => { cd.style.transition = 'transform 7s linear'; cd.style.transform = 'scaleX(0)'; })); }
    dg.style.top = st === 3 ? '250px' : '330px';
  },
  road1(s, st) { road(s, st); }, road2(s, st) { road(s, st); },
  case(s, st) { $$(s, '.case .h').forEach(h => h.classList.toggle('on', h.dataset.q.split(' ').includes(String(st)))); },
  file(s, st) {
    const sv = $(s, '.strings'); let o = '';
    $$(s, '.clue').forEach((c, i) => { if (i < st) { const y = c.offsetTop + c.offsetHeight / 2; o += `<line x1="${110 + 520}" y1="${y}" x2="850" y2="${330 + i * 120}" stroke="#d64535" stroke-width="3"/><circle cx="850" cy="${330 + i * 120}" r="9" fill="#d64535"/><circle cx="630" cy="${y}" r="9" fill="#d64535"/>`; } });
    sv.innerHTML = o;
  },
  lic(s, st) {
    const q = Math.max(1, Math.ceil(st / 2)), rev = st > 0 && st % 2 === 0;
    $$(s, '.lq').forEach(z => { const on = +z.dataset.q === q && st > 0; z.classList.toggle('on', on); z.classList.toggle('rev', on && rev); z.classList.toggle('past', +z.dataset.q < q); });
    $$(s, '.ldots i').forEach(d => { d.classList.toggle('on', +d.dataset.d === q && st > 0); d.classList.toggle('done', +d.dataset.d < q || (+d.dataset.d === q && rev)); });
  },
  quiz(s, st) {
    const q = Math.max(1, Math.ceil(st / 2));
    $$(s, '.qz').forEach(z => { const on = +z.dataset.q === q && st > 0; z.style.opacity = on ? 1 : 0; const rev = on && st % 2 === 0; z.querySelectorAll('.op').forEach(o => { o.classList.toggle('ok', rev && o.dataset.ok === '1'); o.classList.toggle('no', rev && o.dataset.ok !== '1'); }); });
    if (!st) $$(s, '.qz')[0].style.opacity = .0;
  }
};
function fixWord(rw, on) {
  const sp = [...rw.querySelectorAll('span')], x = sp.map(e => e.offsetLeft), w = sp.map(e => e.offsetWidth), g = x[1] - x[0] - w[0];
  rw.classList.toggle('fix', on);
  const d0 = x[2] + w[2] - w[0] - x[0], d2 = x[0] - x[2], d1 = x[0] + w[2] + g - x[1];
  sp[0].style.transform = on ? `translateX(${d0}px) rotate(360deg)` : '';
  sp[2].style.transform = on ? `translateX(${d2}px) rotate(-360deg)` : '';
  sp[1].style.transform = on ? `translateX(${d1}px)` : '';
}
const PROF = {
  1: { iq: 104, iql: '٩٠ فأعلى: متوسط أو أعلى', col: C.teal, h: [230, 62, 150, 128, 138], g: null, n: 'الضعف أوضح في مهارة محددة (هنا القراءة)… ولأن القراءة والذاكرة العاملة تدخل في كل مادة، تتأثر باقي المواد بدرجات متفاوتة', i: ['عادي أو أعلى', 'أوضح في مهارة محددة، ويمتد أثره لباقي المواد بدرجات متفاوتة', 'اختلاف في طريقة معالجة المعلومات', 'تفهم شفهياً… وقراءتها وإملاؤها أضعف بكثير'] },
  2: { iq: 80, iql: 'حدّي: من ٧٦ إلى ٨٥', col: C.gold, h: [150, 110, 116, 106, 112], g: null, n: 'ضعف عام متقارب في كل المواد… والقدرة العقلية نفسها أقل من المتوسط بقليل', i: ['أقل من المتوسط بقليل', 'عام في أغلب المواد', 'قدرة عقلية حدّية تجعل تعلمها أبطأ', 'تحتاج تكراراً أكثر في كل المواد'] },
  3: { iq: 100, iql: 'متوسط… ولم يتغير', col: C.coral, h: [225, 105, 110, 100, 108], g: 215, n: 'الخط المنقط مستواها قبل الظرف… تراجعت المواد كلها معاً، والقدرة العقلية لم تتغير', i: ['عادي', 'مرتبط بفترة الظرف أو ما فاتها', 'ظرف خارجي: غياب، انتقال، ظرف أسري', 'كانت جيدة… وتراجعت بعد الغياب'] }
};
function prof(s, p) {
  const cols = $$(s, '.col:not(.ghost)'), gh = $$(s, '.col.ghost');
  $(s, '.avgl').style.bottom = (60 + 190) + 'px';
  $$(s, '.tab').forEach(t => { const sel = +t.dataset.p === p; t.classList.toggle('sel', sel); t.style.background = sel ? PROF[p].col : '#eef1f4'; });
  const cn = $(s, '.cnote'); cn.style.opacity = 0; if (p) setTimeout(() => { cn.textContent = PROF[p].n; cn.style.opacity = 1; cn.style.color = PROF[p].col === C.gold ? '#a8720a' : PROF[p].col; }, 300);
  if (!p) { $(s, '.iqm').classList.remove('on'); $$(s, '.iqz').forEach(e => e.classList.remove('hit')); cols.forEach(c => { c.style.height = '8px'; c.style.background = '#cfd6df'; }); gh.forEach(g => g.style.height = 0); ['.i1', '.i2', '.i3', '.i4'].forEach(q => $(s, q).textContent = '—'); return; }
  const P = PROF[p];
  const m = $(s, '.iqm'); m.classList.add('on'); m.style.left = IQX(P.iq) + 'px'; m.querySelector('b').textContent = P.iql; m.querySelector('b').style.background = P.col;
  const zi = IQZONES.findIndex(z => P.iq >= z[0] && P.iq < z[1]); $$(s, '.iqz').forEach(e => { e.classList.remove('hit'); }); setTimeout(() => { const e = $(s, `.iqz[data-z="${zi}"]`); if (e) e.classList.add('hit'); }, 450);
  cols.forEach((c, i) => { c.style.height = P.h[i] + 'px'; c.style.background = i ? (p === 1 && i === 1 ? C.coral : P.col) : C.ink; c.style.opacity = 1; c.style.opacity = i ? .92 : 1; });
  gh.forEach(g => { g.style.height = P.g ? P.g + 'px' : 0; g.style.opacity = P.g ? 1 : 0; });
  ['.i1', '.i2', '.i3', '.i4'].forEach((q, i) => { const b = $(s, q); b.style.opacity = 0; setTimeout(() => { b.textContent = P.i[i]; b.style.opacity = 1; b.style.color = i === 1 ? P.col : ''; }, 250); });
}
function road(s, st) {
  const m = $(s, '.marker'); const k = Math.max(1, Math.min(st, 4));
  m.style.opacity = st ? 1 : 0; m.style.right = ((k - 1) * 360 + 115) + 'px';
}
// timers
function setupTimer(s) {
  if (s._t) return; s._t = 1;
  const bar = $(s, '.tbar i'), clk = $(s, '.tclock'), done = $(s, '.tdone'); let run = false, left = s.timer * 1000, t0 = 0, raf;
  const show = ms => { const sec = Math.ceil(ms / 1000); clk.textContent = AR(Math.floor(sec / 60)) + ':' + AR(String(sec % 60).padStart(2, '0')); bar.style.width = (ms / (s.timer * 1000) * 100) + '%'; };
  const tick = t => { const ms = Math.max(0, left - (t - t0)); show(ms); if (ms <= 0) { run = false; left = 0; done.classList.add('on'); return; } if (run) raf = requestAnimationFrame(tick); };
  const stop = () => { if (!run) return; run = false; cancelAnimationFrame(raf); left = Math.max(0, left - (performance.now() - t0)); };
  $(s, '.tgo').onclick = e => { e.stopPropagation(); if (run || left <= 0) return; run = true; t0 = performance.now(); raf = requestAnimationFrame(tick); };
  $(s, '.tstop').onclick = e => { e.stopPropagation(); stop(); };
  $(s, '.tre').onclick = e => { e.stopPropagation(); stop(); left = s.timer * 1000; done.classList.remove('on'); show(left); };
  s.stopTimer = stop; show(left);
}
// videos
S.forEach(s => { if (!s.el) return; s.el.querySelectorAll('.vbox').forEach(b => { const v = b.querySelector('video'), p = b.querySelector('.play'), src = v.getAttribute('src');
  b.style.background = `#000 url(${v.getAttribute('poster')}) center/contain no-repeat`; v.removeAttribute('src'); v.style.display = 'none';
  (s._v = s._v || []).push({ on() { if (!v.getAttribute('src')) { v.setAttribute('src', src); v.style.display = ''; } }, off() { v.pause(); if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); } v.style.display = 'none'; p.classList.remove('gone'); } });
  const z = document.createElement('button'); z.className = 'vzoom'; z.textContent = '⤢ تكبير الفيديو'; b.appendChild(z);
  z.addEventListener('click', e => { e.stopPropagation(); if (v.webkitEnterFullscreen) { v.play(); v.webkitEnterFullscreen(); } else if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen(); }); p.addEventListener('click', e => { e.stopPropagation(); p.classList.add('gone'); v.play(); }); v.addEventListener('play', () => p.classList.add('gone')); }); });

// camera per step
function camRect(s, st) {
  if (s.map) return WORLD;
  if (s.wall) return s.rect;
  if (s.id === 'ice' && st === 2) return sub(s, 0, 380, W, 520);
  if (s.id === 'nbs' && st >= 1 && st <= 2) return sub(s, 700, 150, 880, 700);
  if (s.id === 'form' && st === 1) return sub(s, 360, 220, 880, 330);
  if (s.id === 'form' && st === 2) return sub(s, 360, 390, 880, 420);
  if (s.id === 'def' && st >= 1) return sub(s, 40, 190, 1520, 660);
  return stageRect(s);
}

// ---------- state machine
let si = 0, st = 0;
// ---------- soft sounds
let AC = null, SND = true; try { SND = localStorage.getItem('ws_snd') !== '0'; } catch (e) {}
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
addEventListener('pointerdown', () => ac(), { once: true });
let NB = null;
function noiseBuf(c) { if (NB) return NB; NB = c.createBuffer(1, c.sampleRate * 1.2, c.sampleRate); const d = NB.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = .97 * b + .03 * (Math.random() * 2 - 1); d[i] = b * 3; } return NB; }
function whoosh(dur, vol) {
  const c = SND && ac(); if (!c) return; const t = c.currentTime;
  const n = c.createBufferSource(); n.buffer = noiseBuf(c);
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1400, t + dur * .55); f.frequency.exponentialRampToValueAtTime(500, t + dur);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
  const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .45); g.gain.linearRampToValueAtTime(0, t + dur);
  n.connect(f); f.connect(lp); lp.connect(g); g.connect(c.destination); n.start(t); n.stop(t + dur + .05);
}
function tone(f0, f1, dur, vol, type) {
  const c = SND && ac(); if (!c) return; const t = c.currentTime;
  const o = c.createOscillator(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * .6);
  const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000;
  o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
}
const SFX = {
  far() { whoosh(.75, .07); setTimeout(() => tone(523, 784, .5, .025), 420); },
  near() { whoosh(.4, .045); },
  step() { tone(740, 880, .16, .03); },
  chime() { tone(880, 880, .7, .025); setTimeout(() => tone(1318, 1318, .8, .018), 90); }
};

function render(i, step, dir) {
  const prev = S[si], s = S[i];
  if (prev !== s) {
    if (prev.el) { prev.el.classList.remove('act'); (prev._v || []).forEach(v => v.off()); if (prev._pg) prev._pg.forEach(freePg); if (prev.stopTimer) prev.stopTimer(); }
    timers.forEach(f => f()); timers.clear();
  }
  const enter = prev !== s || dir === 'init' || dir === 'init0';
  if (dir === 'f' || dir === 'b') { if (s.map) SFX.chime(); else if (enter) (prev && prev.sec !== s.sec ? SFX.far : SFX.near)(); else if (dir === 'f') SFX.step(); }
  if (prev !== s) was = prev;
  si = i; st = step;
  if (s.el) {
    s.el.classList.add('act'); if (enter) (s._v || []).forEach(v => v.on());
    s.el.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('on', step >= +e.dataset.s));
    s.el.querySelectorAll('[data-only]').forEach(e => { const on = step === +e.dataset.only; e.classList.toggle('on', on); e.style.pointerEvents = on ? '' : 'none'; });
    s.el.querySelectorAll('[data-cls]').forEach(e => e.classList.toggle('on', step >= +e.dataset.cls));
    s.el.querySelectorAll('[data-f]').forEach(e => e.classList.toggle('on', step >= +e.dataset.f));
    s.el.querySelectorAll('[data-t]').forEach(e => e.classList.toggle('on', step >= +e.dataset.t));
    s.el.querySelectorAll('[data-c]').forEach(e => e.classList.toggle('on', step >= +e.dataset.c));
    s.el.querySelectorAll('[data-h]').forEach(e => e.classList.toggle('on', step >= +e.dataset.h));
    if (s.timer) setupTimer(s);
    if (s.id && H_[s.id]) H_[s.id](s, step, enter);
  }
  mapOv(s, step, prev);
  // map highlighting
  secs.forEach(k => lab[k].style.opacity = s.map ? (step === 0 || k <= step ? 1 : .25) : 1);
  // camera
  const target = fit(camRect(s, step));
  if (enter && dir !== 'init' && dir !== 'init0' && prev) {
    const a = camRect(prev, 0), b = camRect(s, step);
    const far = prev.sec !== s.sec;
    if (prev.map || s.map || prev.wall || s.wall) apply(target, '');
    else { const mid = fit(pad(union(a, b), far ? .08 : .18)); apply(mid, far ? 'out' : 'pull', () => apply(target, far ? '' : 'in')); }
  } else apply(target, dir === 'init0' ? 'slow' : dir === 'init' ? 'now' : 'fast');
  // ui
  document.querySelectorAll('#dots i').forEach((d, k) => { d.classList.toggle('on', k === s.sec); d.classList.toggle('done', k < s.sec); });
  document.getElementById('prev').style.visibility = (i === 0 && step === 0) ? 'hidden' : 'visible';
  document.getElementById('next').textContent = (i === S.length - 1 && step === S[i].steps) ? 'النهاية' : 'التالي ◀';
  try { sessionStorage.setItem('ws_pos', i + ',' + step); } catch (e) {}
}

function gzoomSetup(s) {
  const win = $(s, '.gwin'); let b = $(s, '.gzb');
  const old = $(s, '.gzo'); if (old) old.remove();
  if (!b) {
    b = document.createElement('button'); b.className = 'gzb'; b.innerHTML = '🔍 تكبير'; win.appendChild(b);
    ['touchstart', 'touchend', 'mousedown'].forEach(ev => b.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
    b.addEventListener('click', e => { e.stopPropagation(); gzoom(s); });
  }
}
function gzoom(s) {
  const zb = s._zb, win = $(s, '.gwin'); if (!zb) return;
  const cur = $(s, '.gzo'); if (cur) { gunzoom(s, cur); return; }
  const o = document.createElement('div'); o.className = 'gzo';
  const c = zb.pg.cloneNode(true); c.style.display = 'block'; c.style.transition = 'transform .8s cubic-bezier(.6,0,.2,1)';
  o.appendChild(c); s.el.appendChild(o);
  const wx = win.offsetLeft, wy = win.offsetTop, px = parseFloat(zb.pg.style.left) || 0, py = parseFloat(zb.pg.style.top) || 0;
  c.style.left = '0px'; c.style.top = '0px';
  const t0 = `translate(${wx + px}px,${wy + py}px) scale(${zb.k})`;
  const r = s.el.getBoundingClientRect(), sc = r.width / 1600, vw = innerWidth, vh = innerHeight - 70;
  const vx0 = Math.max(0, -r.left / sc), vx1 = Math.min(1600, (vw - r.left) / sc), vy0 = Math.max(0, -r.top / sc), vy1 = Math.min(900, (vh - r.top) / sc);
  const pad = 30, bw = zb.x1 - zb.x0 + 2 * pad, bh = zb.y1 - zb.y0 + 2 * pad, z = Math.min((vx1 - vx0 - 60) / bw * 1.35, (vy1 - vy0 - 60) / bh, 3.4);
  const cx = (zb.x0 + zb.x1) / 2, cy = (zb.y0 + zb.y1) / 2;
  let tx = (vx0 + vx1) / 2 - cx * z; if (bw * z > vx1 - vx0 - 60) tx = vx1 - 30 - (zb.x1 + pad) * z;
  const t1 = `translate(${tx}px,${(vy0 + vy1) / 2 - cy * z}px) scale(${z})`;
  c.style.transform = t0; o._t0 = t0;
  requestAnimationFrame(() => requestAnimationFrame(() => { o.classList.add('on'); c.style.transform = t1; }));
  ['touchstart', 'touchend', 'mousedown'].forEach(ev => o.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  // drag to move along the sentence, pinch to zoom, tap to close
  let T = { x: tx, y: (vy0 + vy1) / 2 - cy * z, z }, pts = new Map(), moved = 0, st0 = null;
  const apply = () => { c.style.transform = `translate(${T.x}px,${T.y}px) scale(${T.z})`; };
  o.style.touchAction = 'none';
  o.addEventListener('pointerdown', e => { e.stopPropagation(); o.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; c.style.transition = 'none'; st0 = { T: { ...T }, p: [...pts.values()].map(v => v.slice()) }; });
  o.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    const P = [...pts.values()];
    if (P.length === 1 && st0.p.length === 1) { const dx = (P[0][0] - st0.p[0][0]) / sc, dy = (P[0][1] - st0.p[0][1]) / sc; if (Math.abs(dx) + Math.abs(dy) > 6) moved = 1; T.x = st0.T.x + dx; T.y = st0.T.y + dy; }
    else if (P.length >= 2 && st0.p.length >= 2) {
      moved = 1; const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
      const f = d(P[0], P[1]) / Math.max(1, d(st0.p[0], st0.p[1])), nz = Math.max(.8, Math.min(5, st0.T.z * f));
      const mx = ((st0.p[0][0] + st0.p[1][0]) / 2 - r.left) / sc, my = ((st0.p[0][1] + st0.p[1][1]) / 2 - r.top) / sc;
      T.z = nz; T.x = mx - (mx - st0.T.x) * nz / st0.T.z; T.y = my - (my - st0.T.y) * nz / st0.T.z;
    }
    apply();
  });
  const up = e => { e.stopPropagation(); pts.delete(e.pointerId); if (pts.size) { st0 = { T: { ...T }, p: [...pts.values()].map(v => v.slice()) }; return; } if (!moved) gunzoom(s, o); };
  o.addEventListener('pointerup', up); o.addEventListener('pointercancel', up);
  o.addEventListener('wheel', e => { e.preventDefault(); const f = Math.exp(-e.deltaY / 400), nz = Math.max(.8, Math.min(5, T.z * f)), mx = (e.clientX - r.left) / sc, my = (e.clientY - r.top) / sc; c.style.transition = 'none'; T.x = mx - (mx - T.x) * nz / T.z; T.y = my - (my - T.y) * nz / T.z; T.z = nz; apply(); }, { passive: false });
  const hint = document.createElement('div'); hint.className = 'gzh'; hint.textContent = 'اسحبي لتتنقلي على الجملة… وبإصبعين كبّري أو صغّري… ونقرة للرجوع'; o.appendChild(hint);
  $(s, '.gzb').innerHTML = '✕ رجوع';
}
function gunzoom(s, o) {
  const c = o.firstChild; c.style.transition = 'transform .7s cubic-bezier(.6,0,.2,1)'; o.classList.remove('on'); c.style.transform = o._t0; $(s, '.gzb').innerHTML = '🔍 تكبير';
  setTimeout(() => o.remove(), 820);
}
function next() { const s = S[si]; if (st < s.steps) render(si, st + 1, 'f'); else if (si < S.length - 1) render(si + 1, 0, 'f'); }
function prev() { if (st > 0) render(si, st - 1, 'b'); else if (si > 0) render(si - 1, S[si - 1].steps, 'b'); }

// ---------- journey map overlay
const MOV = document.getElementById('mapov'), MW = MOV.querySelector('.mw'), RB = MOV.querySelector('.rb'), RF = MOV.querySelector('.rf'), PIN = MOV.querySelector('.mpin');
const MP = [[1400, 250], [1030, 205], [660, 255], [300, 340], [430, 640], [800, 600], [1160, 665], [1420, 560]];
const MCOL = [C.ink, C.teal, C.gold, C.sky, C.plum, C.coral, C.teal, C.gold];
(function () {
  let d = `M${MP[0][0]} ${MP[0][1]}`;
  for (let i = 0; i < MP.length - 1; i++) { const p0 = MP[i - 1] || MP[i], p1 = MP[i], p2 = MP[i + 1], p3 = MP[i + 2] || p2; d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; }
  RB.setAttribute('d', d); RF.setAttribute('d', d);
  secs.forEach(k => { const e = document.createElement('div'); e.className = 'mst'; e.style.left = MP[k][0] + 'px'; e.style.top = (MP[k][1] - 56) + 'px'; e.innerHTML = `<div class="c" style="background:${MCOL[k]}">${k ? AR(k) : '★'}</div><div class="t">${SECTIONS[k].t}</div>`; e.onclick = () => { const j = S.findIndex(s => s.sec === k && !s.map); render(j, 0, 'f'); }; MW.appendChild(e); });
})();
const MST = [...MW.querySelectorAll('.mst')];
let mLen = [], mTot = 0, mAt = 0, mRaf, mCur = 0;
function mMeasure() { mTot = RF.getTotalLength(); mLen = MP.map(p => { let best = 0, bd = 1e9; for (let l = 0; l <= mTot; l += 4) { const q = RF.getPointAtLength(l), dd = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (dd < bd) { bd = dd; best = l; } } return best; }); RF.style.strokeDasharray = mTot + ' ' + mTot; }
function mFit() { const vw = innerWidth, vh = innerHeight - 58, sc = Math.min(vw / 1600, vh / 900); MW.style.transform = `scale(${sc})`; MW.style.left = (vw - 1600 * sc) / 2 + 'px'; MW.style.top = (vh - 900 * sc) / 2 + 'px'; }
addEventListener('resize', mFit);
function mGo(to, ms) {
  cancelAnimationFrame(mRaf); const from = mAt, t0 = performance.now();
  const f = t => { const p = ms ? Math.min(1, (t - t0) / ms) : 1, e = 1 - Math.pow(1 - p, 3); mAt = from + (to - from) * e; RF.style.strokeDashoffset = mTot - mAt; const q = RF.getPointAtLength(Math.max(0, mAt)); PIN.style.left = q.x + 'px'; PIN.style.top = q.y + 'px'; if (p < 1) mRaf = requestAnimationFrame(f); };
  mRaf = requestAnimationFrame(f);
}
function mapOv(s, step, prev) {
  const on = !!s.map; MOV.classList.toggle('on', on);
  if (!on) { mCur = s.sec; return; }
  if (!mTot) mMeasure(); mFit();
  const fromBtn = prev && !prev.map && prev !== s && step === s.steps && prev.sec > 0;
  const k = Math.min(step, MST.length - 1);
  const cur = fromBtn ? mCur : k;
  MST.forEach((e, i) => { e.style.transitionDelay = (fromBtn || step === s.steps) && !e.classList.contains('in') ? (i * .12) + 's' : '0s'; e.classList.toggle('in', i <= k || fromBtn); e.classList.toggle('cur', i === cur); e.classList.toggle('done', i < cur); });
  PIN.classList.add('on');
  mGo(mLen[cur], prev && prev.map ? 900 : (fromBtn ? 1400 : 1000));
}

// ui wiring
const dots = document.getElementById('dots'); secs.forEach(k => { const d = document.createElement('i'); d.title = SECTIONS[k].t; dots.appendChild(d); });
document.getElementById('next').onclick = next; document.getElementById('prev').onclick = prev;
document.getElementById('mapb').onclick = () => { const m = S.findIndex(s => s.map); if (si === m) return; render(m, S[m].steps, 'f'); };
secs.forEach(k => { lab[k].style.pointerEvents = 'auto'; lab[k].style.cursor = 'pointer'; lab[k].onclick = () => { if (!S[si].map) return; const j = S.findIndex(s => s.sec === k && !s.map); render(j, 0, 'f'); }; });
addEventListener('keydown', e => { if (['ArrowLeft', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); next(); } if (['ArrowRight', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); } });
let tx0 = null; vp.addEventListener('touchstart', e => { tx0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
vp.addEventListener('touchend', e => { if (!tx0) return; const dx = e.changedTouches[0].clientX - tx0[0], dy = e.changedTouches[0].clientY - tx0[1]; if (Math.abs(dx) > 90 && Math.abs(dx) > 2 * Math.abs(dy)) { dx > 0 ? next() : prev(); } tx0 = null; });
const sb = document.getElementById('snd'); const sbl = () => { sb.textContent = SND ? '🔈 الصوت' : '🔇 بلا صوت'; sb.classList.toggle('off', !SND); }; sbl();
sb.onclick = () => { SND = !SND; try { localStorage.setItem('ws_snd', SND ? '1' : '0'); } catch (e) {} sbl(); if (SND) SFX.step(); };
const fsb = document.getElementById('fs'), DE = document.documentElement;
const canFS = !!(DE.requestFullscreen || DE.webkitRequestFullscreen);
const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
fsb.onclick = () => {
  if (!canFS) { document.getElementById('fsh').classList.add('on'); return; }
  if (isFS()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else { const r = (DE.requestFullscreen || DE.webkitRequestFullscreen).call(DE); if (r && r.catch) r.catch(() => document.getElementById('fsh').classList.add('on')); }
};
const fsl = () => { fsb.textContent = isFS() ? 'خروج من ملء الشاشة' : 'ملء الشاشة'; setTimeout(() => apply(fit(camRect(S[si], st)), 'now'), 300); };
document.addEventListener('fullscreenchange', fsl); document.addEventListener('webkitfullscreenchange', fsl);
document.getElementById('fshx').onclick = () => document.getElementById('fsh').classList.remove('on');
addEventListener('resize', () => apply(fit(camRect(S[si], st)), 'now'));
let start = [0, 0]; try { const p = (sessionStorage.getItem('ws_pos') || '').split(',').map(Number); if (p.length === 2 && S[p[0]]) start = p; } catch (e) {}
const q = new URLSearchParams(location.search); if (q.has('s')) start = [Math.min(S.length - 1, +q.get('s')), +(q.get('t') || 0)];
cam = fit(pad(stageRect(S[0]), 1.2)); draw(cam);
if (start[0] === 0 && start[1] === 0 && !q.has('s')) { si = 0; setTimeout(() => { render(0, 0, 'init0'); }, 700); }
else render(start[0], start[1], 'init');
const nav = document.getElementById('nav'), hud = document.getElementById('hud'); let hideT;
function wake() { nav.classList.remove('hid'); hud.classList.remove('hid'); clearTimeout(hideT); hideT = 0; }
['touchstart', 'mousemove', 'keydown'].forEach(ev => addEventListener(ev, wake, { passive: true })); wake();
['gesturestart', 'gesturechange'].forEach(ev => document.addEventListener(ev, e => e.preventDefault()));
let lastT = 0; document.addEventListener('touchend', e => { const t = Date.now(); if (t - lastT < 350) e.preventDefault(); lastT = t; }, { passive: false });
if (navigator.standalone || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches) document.getElementById('fs').style.display = 'none';
window.__ws = { S, render, next, prev, get pos() { return [si, st]; }, get cam() { return cam; } };
})();
