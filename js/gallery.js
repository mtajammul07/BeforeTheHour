/* Before the Hour · gallery engine: the walk, the floor plan, the object view.
   No words live here. Every piece of text on the site is in museum-text.js. */
{
const EX = window.EXHIBITION, U = EX.ui;
const W = 1400, FL = 330, CE = -430, WH = FL - CE, WY = (FL + CE) / 2, P = 760, SEG = 1000;
const AW = 520, PW = (W - AW) / 2, SIDE = 402, GAP = 660, LEAD = 720, ANG = 32, ROOMGAP = 900;
const START = 1350, GZ = 600;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const world = $('#world'), gallery = $('#gallery'), scaler = $('#scaler');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const it = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const rich = s => it(esc(s));
const plain = s => String(s ?? '').replace(/\*/g, '').replace(/\[\[[\w-]+\|(.+?)\]\]/g, '$1');
const paras = s => String(s).split(/\n\s*\n/).map(p => `<p>${rich(p.trim())}</p>`).join('');
const draft = (brief, what) => EX.draft && brief ? `<div class="draft"><b>${esc(what)}</b> ${rich(brief)}</div>` : '';
const body = (text, brief, what) => text ? paras(text) : draft(brief, what);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const thumb = src => String(src).replace(/^img\//, 'img/t/');

/* ───────── Static page text (index.html carries no words of its own) ───────── */
document.title = EX.title;
$$('[data-ui]').forEach(el => { el.innerHTML = rich(U[el.dataset.ui] ?? '').replace(/\[(.+?)\]/g, '<kbd>$1</kbd>'); });
$$('[data-ui-label]').forEach(el => el.setAttribute('aria-label', U[el.dataset.uiLabel] ?? ''));

/* ───────── Data: one list of things to look at, in walking order ───────── */
const I = EX.intro, gw = I.gateway || null;   // an entrance artwork is optional
const entranceRoom = { id: 'entrance', n: '', name: U.entranceHall, color: '#F4F1EA', dark: false, accent: '#A07A33', quote: I.quote, objects: gw ? [gw] : [] };
if (gw) gw.room = entranceRoom;
const objects = [], rooms = [];
const textOf = room => room.id === 'entrance' ? { en: I.quote.en, source: I.quote.cite } : room.objects.find(o => o.stratum === 'text' && !o.empty);
EX.rooms.forEach(r => {
  r.objects.forEach(o => o.room = r);
  (r.pairs || []).forEach((p, i) => Object.assign(p, { id: `${r.id}-pair${i + 1}`, kind: 'pair', stratum: 'pair', room: r }));
});
(EX.refs || []).forEach(o => { o.room = EX.rooms.find(r => r.id === o.room) || entranceRoom; });
const findObj = id => [...entranceRoom.objects, ...EX.rooms.flatMap(r => [...r.objects, ...(r.pairs || [])]), ...(EX.refs || [])].find(o => o.id === id);
const RL = r => r.id === 'entrance' ? U.entranceHall : r.n === 'Coda' ? r.n : `${U.room} ${r.n}`;

/* ───────── Build the world ───────── */
const items = [];
function plane(cls, w, h, x, y, z, rot = '', html = '', zNear = z, style = '') {
  const d = document.createElement('div');
  d.className = 'pl ' + cls;
  d.style.cssText = `width:${w}px;height:${h}px;transform:translate3d(${x}px,${y}px,${z}px) translate(-50%,-50%) ${rot};${style}`;
  d.innerHTML = html;
  world.appendChild(d);
  items.push({ node: d, z, zNear });
  return d;
}
const STAR = (() => {
  const pts = []; const R = 440, r = R * 0.7654;
  for (let i = 0; i < 16; i++) { const a = (i * 22.5 - 90) * Math.PI / 180, rad = i % 2 ? r : R; pts.push((450 + rad * Math.cos(a)).toFixed(1) + ',' + (450 + rad * Math.sin(a)).toFixed(1)); }
  const pg = `points="${pts.join(' ')}"`;
  return `<svg viewBox="0 0 900 900"><polygon ${pg} fill="#e6e0d5" stroke="#4a3a2c" stroke-width="16"/><polygon ${pg} fill="none" stroke="#4a3a2c" stroke-width="4" transform="translate(450 450) scale(.84) translate(-450 -450)"/></svg>`;
})();
const wallVars = r => `--wall:${r.color};--wink:${r.dark ? '#f5f0ea' : '#1b1513'};--acc:${r.accent || '#A07A33'}`;

function quoteHTML(q) {
  return `<blockquote class="wq"><p class="ar" lang="ar" dir="rtl">${esc(q.ar)}</p><p class="wq-en">${rich(plain(q.en))}</p><cite>${esc(q.cite)}</cite></blockquote>`;
}
function roomPillar(r) {
  return `<div class="wt-num">${esc(RL(r))}</div><h2 class="wt-name">${esc(r.name)}</h2><div class="wt-ar ar">${esc(r.ar)}</div><div class="wt-gloss">${esc(r.gloss)}</div><div class="wt-claim">${esc(r.ask || '')}</div>${r.note ? `<div class="wt-note"><b>${esc(U.contentNote)}</b> ${esc(r.note)}</div>` : ''}<div class="wt-rule"></div>
    <div class="wt-body">${body(r.text, r.brief, U.draftRoom)}</div><div class="wt-more">${esc(U.clickRoom)}</div>`;
}
function inRoom(r) {
  const list = [...r.objects, ...(r.pairs || [])];
  return quoteHTML(r.quote);
}
function arch(z, left, right, lintel, room, hit) {
  const st = wallVars(room);
  const l = plane('pillar', PW, WH, -(AW / 2 + PW / 2), WY, z, '', left, z, st);
  const rr = plane('pillar', PW, WH, AW / 2 + PW / 2, WY, z, '', right, z, st);
  if (hit) { l.dataset.open = hit; rr.dataset.open = hit; l.classList.add('hit'); rr.classList.add('hit'); }
  plane('lintel', AW, 240, 0, CE + 120, z, '', `<svg class="archsvg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H600V240H600A300 108 0 0 0 0 240Z" fill="#f7f5f1"/><path d="M598 240A298 106 0 0 0 2 240" fill="none" style="stroke:var(--acc)" stroke-width="3" opacity=".8"/><path d="M590 240A290 98 0 0 0 10 240" fill="none" stroke="#b08a3e" stroke-width="1" opacity=".55"/><g transform="translate(300 112)" style="fill:var(--acc)"><rect x="-8" y="-8" width="16" height="16"/><rect x="-8" y="-8" width="16" height="16" transform="rotate(45)"/><circle r="3.2" fill="#f7f5f1"/></g></svg>` + lintel, z, st);
}
function card(o) {
  if (o.kind === 'pair') return `<div class="tcard"><b class="ct">${esc(U.compare)}</b><div>${rich(o.title)}</div></div>`;
  if (o.stratum === 'text') return `<div class="tcard"><b class="ct">${rich(o.title)}</b><div>${esc(o.source || '')}</div></div>`;
  if (o.empty) return `<div class="tcard"><b class="ct">${rich(o.title)}</b><div>${esc(U.noImage)}</div></div>`;
  return `<div class="tcard"><b class="ct">${rich(o.title)}</b><div>${esc(o.date)}</div><div>${esc(o.book)}</div><div class="gap"></div><div class="cc">${esc(o.collection)}</div>${o.thread ? `<div class="thr-mark"><i></i>${esc(o.thread.ms)} · ${esc(o.thread.fol)}</div>` : ''}</div>`;
}
function display(o, x, z) {
  let w = 600, h = 620, html, cls;
  const vars = wallVars(o.room);
  if (o.kind === 'pair') {
    const a = findObj(o.a), b = o.b ? findObj(o.b) : null, c = o.c ? findObj(o.c) : null;
    const m = q => q ? `<div class="mat sm${q.ref ? ' ref' : ''}"><img src="${esc(thumb(q.img))}" alt="" decoding="async"></div>` : `<div class="mat sm miss">${esc(U.notShown)}</div>`;
    html = `<div class="spot"></div><div class="fwall"></div><div class="lamp pr"></div><div class="pairbox${c ? ' three' : ''}">${m(a)}${m(b)}${c ? m(c) : ''}</div>${card(o)}`; cls = 'hung pair';
  } else if (o.img) {
    html = `<div class="spot"></div><div class="fwall"></div><div class="lamp"></div><div class="mat ${o.stratum === 'screen' ? 'black' : ''}"><img src="${esc(thumb(o.img))}" alt="" decoding="async"></div>${card(o)}`;
    cls = 'hung' + (o.dim ? ' dim' : '') + (o.stratum === 'screen' ? ' screen' : '');
  } else if (o.stratum === 'text') {
    w = 460; h = 600;
    html = `<div class="spot"></div><div class="fwall"></div><div class="lamp tx"></div><div class="plaque"><p class="ar" lang="ar" dir="rtl">${esc(o.ar)}</p><div class="pq-rule"></div><p class="pq-src">${esc(o.source)}</p></div>${card(o)}`; cls = 'hung text';
  } else {
    w = 420; h = 560;
    html = `<div class="spot"></div><div class="case"><div class="glass"><div class="vit-empty">${esc(U.noImage)}</div></div><div class="plinth"></div></div>${card(o)}`; cls = 'cased';
  }
  const d = plane('disp ' + cls, w, h, x, FL - h / 2, z, `rotateY(${x < 0 ? ANG : -ANG}deg)`, html, z + 200, vars);
  d.dataset.open = o.id;
  return d;
}

/* entrance hall */
const ENTZ = 300;
plane('star', 900, 900, 0, FL - 8, GZ, 'rotateX(90deg)', STAR);
if (gw) { Object.assign(gw, { x: -SIDE, z: ENTZ }); gw.node = display(gw, -SIDE, ENTZ); objects.push(gw); }
const keyHTML = `<div class="keyp">
  <p>${rich(U.keyWall)}</p><div class="wt-more">${esc(U.clickIntro)}</div></div>`;
const kp = plane('disp keywall', 460, 600, SIDE, FL - 300, ENTZ, `rotateY(${-ANG}deg)`, `<div class="fwall"></div>${keyHTML}`, ENTZ + 200, wallVars(entranceRoom));
kp.dataset.open = 'intro';
arch(0,
  `<div class="wt-num">${esc(U.aboutExhibition)}</div><div class="wt-body">${body(I.text, I.brief, U.draftIntro)}</div><div class="wt-more">${esc(U.clickIntro)}</div>`,
  `${quoteHTML(I.quote)}`,
  `<div class="title-wall"><div class="t1">${esc(EX.title)}</div><div class="t2">${esc(EX.subtitle)}</div></div>`, entranceRoom, 'intro');

let z = 0;
const spans = [{ id: 'entrance', a: START + 500, b: 0, color: entranceRoom.color, accent: entranceRoom.accent }];
EX.rooms.forEach(room => {
  z -= ROOMGAP;
  const zA = z;
  arch(zA, roomPillar(room), inRoom(room), `<span>${esc(RL(room))}</span>`, room, 'room:' + room.id);
  const reg = room.objects.filter(o => o.stratum !== 'screen' && !o.dim);
  const list = [...reg, ...room.objects.filter(o => o.stratum === 'screen'), ...(room.pairs || []), ...room.objects.filter(o => o.dim)];
  list.forEach((o, k) => {
    const oz = zA - LEAD - k * GAP, ox = k % 2 ? SIDE : -SIDE;
    if (o.stratum === 'screen' && k > 0) {   // a partition before the screen layer
      const pz = oz + GAP / 2;
      plane('partline', W - 120, 6, 0, FL - 2, pz, 'rotateX(90deg)');
      plane('partsign', 300, 70, ox > 0 ? -(W / 2 - 6) : (W / 2 - 6), FL - 300, pz, `rotateY(${ox > 0 ? 90 : -90}deg)`, `<span>${esc(U.screenSign)}</span>`, pz + 160, wallVars(rooms.length ? room : entranceRoom));
    }
    Object.assign(o, { x: ox, z: oz });
    o.node = display(o, ox, oz);
    objects.push(o);
  });
  const zEnd = zA - LEAD - (list.length - 1) * GAP - 300;
  if (room.coda) plane('coda', 420, 200, -SIDE - 20, -60, zEnd + 60, `rotateY(${ANG}deg)`, `<p>${rich(room.coda)}</p>`, zEnd + 260, wallVars(room));
  rooms.push(Object.assign(room, { zA, zEnd }));
  spans.push({ id: room.id, a: zA, b: zEnd - 220, color: room.color, accent: room.accent });
  z = zEnd;
});
for (let i = 1; i < spans.length; i++) spans[i].b = spans[i + 1] ? spans[i + 1].a : z - 700;
const EXITZ = z - 700;
spans.push({ id: 'exit', a: EXITZ, b: EXITZ - SEG, color: '#F4F1EA', accent: '#A07A33' });
const ex = EX.exit;
const exitWall = plane('exit-wall hit', W, WH, 0, WY, EXITZ, '',
  `<div class="wt-num">${esc(U.exit)}</div><h2 class="wt-name">${esc(ex.title || U.exit)}</h2>${ex.thesis ? `<p class="wt-thesis">${rich(ex.thesis)}</p>` : ''}<div class="wt-rule"></div>
   <div class="wt-body exit-body">${ex.text ? paras(ex.text.split(/\n\s*\n/).pop()) : ''}</div>
   <div class="wt-more">${esc(U.clickExit)}</div>
   <div class="wt-gloss" style="margin-top:auto">${esc(EX.author)} · ${esc(EX.course)}</div>`, EXITZ, wallVars({ color: '#F4F1EA' }));
exitWall.dataset.open = 'exit';
const NOTEZ = EXITZ + 150;
const noteWall = !ex.note ? null : plane('disp keywall', 460, 600, -SIDE - 60, FL - 300, NOTEZ, `rotateY(${ANG}deg)`,
  `<div class="fwall"></div><div class="keyp"><div class="wt-num">${esc(U.noteTitle)}</div><p>${rich(U.noteTeaser)}</p><div class="wt-more">${esc(U.clickNote)}</div></div>`, NOTEZ + 200, wallVars({ color: '#F4F1EA', dark: false }));
if (noteWall) noteWall.dataset.open = 'note';
const MAXZ = START, MINZ = EXITZ + 820;

/* painted walls and floor, cut at each room's arch so every room takes its colour */
for (const sp of spans) {
  for (let s = sp.a; s > sp.b + 1; s -= SEG) {
    const len = Math.min(SEG, s - sp.b), c = s - len / 2, st = `--wall:${sp.color};--acc:${sp.accent || '#A07A33'}`;
    plane('wall', len + 4, WH, -W / 2, WY, c, 'rotateY(90deg)', '', s, st);
    plane('wall', len + 4, WH, W / 2, WY, c, 'rotateY(-90deg)', '', s, st);
    plane('floor', W + 4, len + 4, 0, FL, c, 'rotateX(90deg)', '', s, st);
  }
}

/* ───────── Camera ───────── */
let camZ = START, camT = START, yaw = 0, look = 0, last = performance.now(), held = 0, nearObj = null, moved = false;
let DRAW = 4300, slow = 0, dirty = true;
function fit() {
  const w = innerWidth, h = innerHeight;
  let s = Math.min(w / 1400, h / 820);
  if (w < h) s = Math.max(s, (h / 820) * 0.62);
  scaler.style.transform = `scale(${s})`;
}
addEventListener('resize', () => { fit(); dirty = true; }); fit();

function frame(t) {
  requestAnimationFrame(frame);
  const raw = t - last, dt = Math.min(0.05, raw / 1000); last = t;
  if (held) camT += -held * 900 * dt;
  camT = clamp(camT, MINZ, MAXZ);
  camZ += (camT - camZ) * (reduce ? 1 : Math.min(1, dt * 5));
  const yawT = look * 7;
  yaw += (yawT - yaw) * (reduce ? 1 : Math.min(1, dt * 3.5));
  const still = !held && Math.abs(camT - camZ) < 0.3 && Math.abs(yawT - yaw) < 0.02;
  if (still && !dirty) return;
  if (still) { camZ = camT; yaw = yawT; }
  dirty = !still;
  if (!still && raw > 26 && raw < 200) { if (++slow > 30 && DRAW > 3000) { DRAW = 3000; slow = 0; } } else if (slow > 0) slow--;
  world.style.transform = `translateZ(${P}px) rotateY(${yaw.toFixed(3)}deg) translate3d(0,0,${(-camZ).toFixed(2)}px)`;
  for (const it of items) {
    const far = camZ - it.z, hide = it.zNear > camZ + 2 || far > DRAW;
    if (it.hidden !== hide) { it.node.style.visibility = hide ? 'hidden' : ''; it.hidden = hide; }
    if (!hide) { const f = far > DRAW - 900 ? Math.round(clamp((DRAW - far) / 900, 0, 1) * 20) / 20 : 1; if (it.fade !== f) { it.node.style.opacity = f < 1 ? f : ''; it.fade = f; } }
  }
  let best = null, bd = 1e9;
  for (const o of objects) { const d = camZ - o.z; if (d > 260 && d < 1250 && d < bd) { bd = d; best = o; } }
  if (best !== nearObj) setNear(best);
  hud();
}
function setNear(o) {
  nearObj?.node.classList.remove('near');
  nearObj = o;
  const box = $('#near');
  if (o && moved) { o.node.classList.add('near'); box.innerHTML = `<b>${rich(o.kind === 'pair' ? U.compare + ': ' + o.title : o.title)}</b><small>${esc(U.nearPrompt)}</small>`; box.classList.add('on'); }
  else box.classList.remove('on');
}

/* ───────── Floor plan ───────── */
const VBW = 1000;
function planSVG(big) {
  const H = big ? 200 : 92, padX = 14, padY = big ? 20 : 12;
  const px = zz => padX + (START + 200 - zz) / (START + 200 - EXITZ) * (VBW - 2 * padX);
  const py = xx => H / 2 + (xx / (W / 2)) * (H / 2 - padY);
  const top = py(-W / 2), bot = py(W / 2), r = big ? 7 : 4.6;
  let s = `<svg viewBox="0 0 ${VBW} ${H}" role="img" aria-label="${esc(U.floorPlanAria)}">`;
  const zones = [{ id: 'entrance', num: U.entranceShort, name: U.entranceHall, a: START + 200, b: 0, color: entranceRoom.color }, ...rooms.map((rm, i) => ({ id: rm.id, num: rm.n, name: rm.name, a: rm.zA, b: rooms[i + 1] ? rooms[i + 1].zA : EXITZ, color: rm.color, accent: rm.dark ? null : rm.accent }))];
  for (const zn of zones) s += `<rect class="roomhit" data-room="${zn.id}" x="${px(zn.a)}" y="${top}" width="${px(zn.b) - px(zn.a)}" height="${bot - top}" style="fill:${zn.accent || zn.color}"><title>${esc(zn.name)}</title></rect>`;
  s += `<path class="wallL" d="M${px(START + 200)} ${top}H${px(EXITZ)}V${bot}H${px(START + 200)}"/>`;
  for (const za of [0, ...rooms.map(rm => rm.zA)]) s += `<path class="wallL" d="M${px(za)} ${top}V${py(-AW / 2)}M${px(za)} ${py(AW / 2)}V${bot}"/>`;
  for (const zn of zones) s += `<text class="num" x="${(px(zn.a) + px(zn.b)) / 2}" y="${H / 2 + (big ? 5 : 4.5)}">${esc(zn.num)}</text>`;
  for (const o of objects) {
    const x = px(o.z), y = py(o.x * 1.25);
    const g = o.kind === 'pair' ? `<rect class="g pair" x="${x - r * 1.4}" y="${y - r * .8}" width="${2.8 * r}" height="${1.6 * r}"/>`
      : o.stratum === 'text' ? `<circle class="g" cx="${x}" cy="${y}" r="${r}"/>`
      : o.empty ? `<rect class="g hollow" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>`
      : o.stratum === 'screen' ? `<rect class="g" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" transform="rotate(45 ${x} ${y})"/>`
      : `<rect class="g" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>`;
    const th = o.thread ? `<circle class="thr" cx="${x}" cy="${y + (o.x < 0 ? r * 2.1 : -r * 2.1)}" r="${r * .45}"/>` : '';
    s += `<g class="ob" data-ob="${esc(o.id)}"><title>${esc(plain(o.title))}${o.thread ? ' · ' + esc(o.thread.ms) + ', ' + esc(o.thread.fol) : ''}</title>${g}${th}</g>`;
  }
  const L = big ? 46 : 30;
  s += `<g class="you" data-you><path d="M0 0L${L} ${-L * .42}L${L} ${L * .42}Z"/><circle r="${big ? 6 : 4.5}"/></g></svg>`;
  return { html: s, px, py };
}
const mini = planSVG(false), big = planSVG(true);
$('#planMini').innerHTML = mini.html; $('#planBig').innerHTML = big.html;
const YOU = [[$('#planMini [data-you]'), mini], [$('#planBig [data-you]'), big]];
function planInput(e, isBig) {
  const ob = e.target.closest('.ob'), rm = e.target.closest('[data-room]');
  if (ob) { if (isBig) { hideIndex(); open(ob.dataset.ob); } else { const o = findObj(ob.dataset.ob); camT = o.z + 520; walked(); } return; }
  if (rm) { if (isBig) hideIndex(); goRoom(rm.dataset.room); }
}
$('#planMini').addEventListener('click', e => planInput(e, false));
$('#planBig').addEventListener('click', e => planInput(e, true));
function goRoom(id) { if (id === 'entrance') camT = START - 100; else { const r = rooms.find(x => x.id === id); if (r) camT = r.zA + 380; } walked(); }

let curRoom = '';
function hud() {
  let r = null;
  for (const x of rooms) if (camZ <= x.zA + 450) r = x;
  const id = camZ < EXITZ + 1000 ? 'exit' : r ? r.id : 'entrance';
  if (id !== curRoom) {
    curRoom = id;
    $('#hudNum').textContent = r && id !== 'exit' ? r.n : '';
    $('#hudName').textContent = id === 'exit' ? U.exit : r ? r.name : U.entranceHall;
    $$('.roomhit').forEach(b => b.classList.toggle('cur', b.dataset.room === id || (id === 'exit' && b.dataset.room === rooms[rooms.length - 1].id)));
  }
  for (const [el, pl] of YOU) {
    if (pl === big && idx.hidden) continue;
    const v = `translate(${pl.px(camZ).toFixed(1)} ${pl.py(0).toFixed(1)}) rotate(${yaw.toFixed(1)})`;
    if (el._v !== v) { el.setAttribute('transform', v); el._v = v; }
  }
}

/* ───────── Walking and looking ───────── */
function walked() { if (!moved) { moved = true; $('#hint').classList.add('gone'); setNear(nearObj); } }
gallery.addEventListener('wheel', e => { e.preventDefault(); camT -= e.deltaY * (e.deltaMode === 1 ? 40 : 1) * 1.1; walked(); }, { passive: false });
let drag = null, lastHov = null;
gallery.addEventListener('pointerdown', e => { drag = { y: e.clientY, z: camT, dist: 0 }; });
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && viewer.hidden) {
    const L = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1); if (Math.abs(L - look) > 0.01) { look = L; dirty = true; }
    const hov = e.target.closest?.('#gallery [data-open]');
    if (hov !== lastHov) { lastHov?.classList.remove('hover'); hov?.classList.add('hover'); lastHov = hov; }
  }
  if (!drag) return;
  const dy = e.clientY - drag.y; drag.dist = Math.max(drag.dist, Math.abs(dy));
  if (drag.dist > 6) { camT = drag.z + dy * 3.2; walked(); }
});
addEventListener('pointerup', e => {
  if (drag && drag.dist <= 6) { const d = e.target.closest?.('[data-open]'); if (d && gallery.contains(d)) open(d.dataset.open, d); }
  drag = null;
});
gallery.addEventListener('pointerleave', () => { look = 0; });
addEventListener('keydown', e => {
  if (!zoom.hidden) return;
  if (!viewer.hidden) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key.toLowerCase() === 'f' && curObj?.img) openZoom(curObj);
    return;
  }
  if (!idx.hidden) { if (e.key === 'Escape') hideIndex(); return; }
  if (e.target.closest('input,button,a') && (e.key === 'Enter' || e.key === ' ')) return;
  const k = e.key.toLowerCase();
  if (k === 'arrowup' || k === 'w') { held = 1; walked(); e.preventDefault(); }
  else if (k === 'arrowdown' || k === 's') { held = -1; e.preventDefault(); }
  else if (k === 'arrowleft' || k === 'a') look = -1;
  else if (k === 'arrowright' || k === 'd') look = 1;
  else if (k === 'pagedown') { jump(1); e.preventDefault(); }
  else if (k === 'pageup') { jump(-1); e.preventDefault(); }
  else if (k === 'enter' && nearObj) { e.preventDefault(); open(nearObj.id, nearObj.node); }
});
addEventListener('keyup', e => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'w', 'arrowdown', 's'].includes(k)) held = 0;
  if (['arrowleft', 'a', 'arrowright', 'd'].includes(k)) look = 0;
});
function jump(dir) {
  const list = dir > 0 ? objects.filter(o => o.z + 520 < camT - 20) : objects.filter(o => o.z + 520 > camT + 20).reverse();
  if (list[0]) { camT = list[0].z + 520; walked(); }
}

/* ───────── Floor-plan dialog ───────── */
const idx = $('#index');
$('#indexList').innerHTML = [entranceRoom, ...rooms].filter(r => r.objects.length || r.pairs?.length).map(r => `<div><h3><em>${esc(r.n || '·')}</em>${esc(r.name)}</h3><ul>${[...r.objects, ...(r.pairs || [])].map(o => `<li><button type="button" data-ob="${esc(o.id)}"><span>${rich(o.title)}</span></button></li>`).join('')}</ul></div>`).join('');
$('#btnIndex').addEventListener('click', () => { idx.hidden = false; dirty = true; idx.querySelector('.x').focus(); });
function hideIndex() { idx.hidden = true; $('#btnIndex').focus({ preventScroll: true }); }
idx.addEventListener('click', e => {
  if (e.target === idx || e.target.closest('[data-close]')) return hideIndex();
  const b = e.target.closest('#indexList [data-ob]'); if (b) { hideIndex(); open(b.dataset.ob); }
});

/* ───────── Object view ───────── */
const viewer = $('#viewer'), vStage = $('#vStage'), vLabel = $('#vLabel');
let curObj = null;

function tomb(o) {
  const d = `${esc(o.date)}${o.textDate ? ` <span class="td">(${esc(o.textDate)})</span>` : ''}`;
  const rp = o.repro ? `<dd class="bw">${esc(o.repro)}</dd>` : o.bw ? `<dd class="bw">${esc(U.bwDefault)}</dd>` : '';
  return `<dl class="tomb"><dd class="maker">${esc(o.maker)}</dd><dd><em>${esc(o.book)}</em></dd><dd>${esc(o.place)}, ${d}</dd>${o.medium ? `<dd>${esc(o.medium)}</dd>` : ''}<dd>${esc(o.collection)}</dd>${rp}</dl>`;
}
const whoHTML = o => (o.who || []).map(k => EX.figures?.[k]).filter(Boolean).map(f => `<div class="who"><b>${esc(f.q)}</b><p>${rich(f.text)}</p>${f.sources?.length ? `<p class="who-src">${f.sources.map(rich).join(' · ')}</p>` : ''}</div>`).join('');
const srcList = o => o?.sources?.length ? `<div class="srcs"><b>${esc(U.sources)}</b><ul>${o.sources.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>` : '';
const argList = (h, f) => `<div class="look"><b>${esc(h)}</b><ol class="arg">${rooms.map(r => `<li><button type="button" data-goto="room:${esc(r.id)}"><span class="an">${esc(r.n)}</span><span><b>${rich(r[f] || '')}</b><br><small>${esc(r.name)}</small></span></button></li>`).join('')}</ol></div>`;
const roomLine = o => o.room.id === 'entrance' ? esc(U.entranceHall) : `${esc(RL(o.room))} · ${esc(o.room.name)}`;

function viewObject(o) {
  if (o.kind === 'pair') {
    const a = findObj(o.a), b = o.b ? findObj(o.b) : null, c = o.c ? findObj(o.c) : null;
    const fig = q => !q ? `<figure><div class="pmiss">${rich(o.bMissing || U.imageToAdd)}</div><figcaption>${esc(U.comparisonImage)}</figcaption></figure>`
      : q.ref ? `<figure class="ref"><button type="button" class="pimg" data-zoom="${esc(q.id)}" title="${esc(U.fullScreenShort)}"><img src="${esc(q.img)}" alt="${esc(plain(q.title))}"></button><figcaption>${rich(q.title)}<span>${esc(U.notHung)} · ${esc(q.collection)}</span></figcaption></figure>`
      : `<figure><button type="button" class="pimg" data-goto="${esc(q.id)}"><img src="${esc(q.img)}" alt="${esc(plain(q.title))}"></button><figcaption>${rich(q.title)}<span>${esc(q.date)}</span></figcaption></figure>`;
    vStage.innerHTML = `<div class="pfigs${c ? ' three' : ''}">${fig(a)}${fig(b)}${c ? fig(c) : ''}</div>`;
    const table = o.table ? `<div class="scroll"><table><thead><tr><th></th>${o.table.cols.map(c => `<th>${rich(c)}</th>`).join('')}</tr></thead><tbody>${o.table.rows.map(r => `<tr><th>${rich(r[0])}</th>${r.slice(1).map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    return `<div class="kick">${esc(U.comparison)}</div><h1 class="vt">${rich(o.title)}</h1><div class="pop-label">${body(o.text, o.brief, U.draftPanel)}</div>${table}${srcList(o)}`;
  }
  if (o.stratum === 'text') {
    vStage.innerHTML = `<div class="v-text"><p class="ar" lang="ar" dir="rtl">${esc(o.ar)}</p></div>`;
    return `<h1 class="vt">${rich(o.title)}</h1>
      <dl class="tomb"><dd class="maker">${esc(o.source)}</dd>${o.narrator ? `<dd>${esc(U.narratedBy)} ${esc(o.narrator)}</dd>` : ''}<dd>${esc(o.compiler)}</dd></dl>
      <div class="pop-label tr"><p>${rich(o.en)}</p>${o.more ? `<p class="more">${rich(o.more)}</p>` : ''}</div>
      <p class="small">${rich(o.trNote || U.translationNote)}</p>${whoHTML(o)}`;
  }
  if (o.empty) {
    vStage.innerHTML = `<div class="v-empty">${esc(U.noImage)}</div>`;
    return `<h1 class="vt">${rich(o.title)}</h1><div class="pop-label"><p>${rich(o.emptyLine)}</p></div>`;
  }
  vStage.innerHTML = `<div class="v-row"><div class="v-art ${o.stratum === 'screen' ? 'screen' : ''}"><div class="v-img"><img id="vImg" src="${esc(o.img)}" alt="${esc(plain(o.title))}" title="${esc(U.fullScreenTitle)}"></div></div></div>
    <div class="v-tools"><button type="button" id="tFull">${esc(U.fullScreen)}</button></div>`;
  return `<h1 class="vt">${rich(o.title)}</h1>${tomb(o)}
    <div class="pop-label">${body(o.label, o.brief, U.draftLabel)}</div>${whoHTML(o)}${srcList(o)}`;
}
function viewRoom(r) {
  vStage.innerHTML = `<div class="v-wall" style="${wallVars(r)}"><div class="wt-num">${esc(RL(r))}</div><div class="v-name">${esc(r.name)}</div><div class="wt-ar ar">${esc(r.ar)}</div><div class="wt-gloss">${esc(r.gloss)}</div><div class="wt-claim">${esc(r.ask || '')}</div></div>`;
  return `${r.note ? `<p class="flag"><b>${esc(U.contentNote)}</b> ${esc(r.note)}</p>` : ''}<div class="pop-label">${body(r.text, r.brief, U.draftRoom)}</div>${quoteHTML(r.quote)}${srcList(r)}`;
}
function viewIntro() {
  vStage.innerHTML = `<div class="v-wall" style="${wallVars(entranceRoom)}"><div class="v-name">${esc(EX.title)}</div><div class="wt-gloss">${esc(EX.subtitle)}</div><div class="wt-num" style="margin-top:12px">${esc(EX.author)} · ${esc(EX.course)}</div></div>`;
  return `<div class="pop-label">${body(I.text, I.brief, U.draftIntro)}</div>${quoteHTML(I.quote)}${argList(U.argumentIntro, 'ask')}${srcList(I)}`;
}
function viewExit() {
  vStage.innerHTML = `<div class="v-wall" style="${wallVars({ color: '#F4F1EA' })}"><div class="wt-num">${esc(U.exit)}</div><div class="v-name">${esc(ex.title || U.exit)}</div></div>`;
  return `${ex.thesis ? `<div class="thesis"><b>${esc(U.argumentLabel)}</b><p>${rich(ex.thesis)}</p></div>` : ''}<div class="pop-label">${body(ex.text, ex.brief, U.draftExit)}</div>
    ${argList(U.argumentExit, 'claim')}<div class="look"><b>${esc(U.readOne)}</b><p>${rich(ex.yourTurn)}</p></div>
    ${ex.note ? `<p class="link"><button type="button" data-goto="note">${esc(U.readNote)}</button></p>` : ''}${EX.statementUrl ? `<p class="link"><a href="${esc(EX.statementUrl)}">${esc(U.readStatement)}</a></p>` : ''}${EX.credits.map(c => `<p class="small">${rich(c)}</p>`).join('')}
    ${EX.bibliography?.length ? `<div class="srcs bib"><b>${esc(U.bibliography)}</b><ul>${EX.bibliography.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>` : ''}`;
}

function viewNote() {
  vStage.innerHTML = `<div class="v-wall" style="${wallVars({ color: '#F4F1EA' })}"><div class="wt-num">${esc(U.exit)}</div><div class="v-name">${esc(U.noteTitle)}</div></div>`;
  return `<div class="pop-label note">${paras(ex.note || '')}</div>`;
}
const seq = () => objects;
function render(key) {
  if (key === 'note' && !ex.note) key = 'exit';
  let label, top;
  if (key === 'intro') { label = viewIntro(); top = esc(U.entranceHall); curObj = null; }
  else if (key === 'exit') { label = viewExit(); top = esc(U.exit); curObj = null; }
  else if (key === 'note') { label = viewNote(); top = `${esc(U.exit)} · ${esc(U.noteTitle)}`; curObj = null; }
  else if (key.startsWith('room:')) { const r = rooms.find(x => x.id === key.slice(5)); label = viewRoom(r); top = `${esc(RL(r))} · ${esc(r.name)}`; curObj = null; }
  else { const o = findObj(key); curObj = o; label = viewObject(o); top = roomLine(o); }
  const i = curObj ? seq().indexOf(curObj) : -1, prev = seq()[i - 1], next = seq()[i + 1];
  vLabel.innerHTML = label + (curObj && i >= 0 ? `<div class="v-foot"><span>${prev ? `<button type="button" data-step="-1">← ${rich(prev.title)}</button>` : ''}</span><span style="text-align:right">${next ? `<button type="button" data-step="1">${rich(next.title)} →</button>` : ''}</span></div>` : '');
  $('#vRoom').innerHTML = top;
  $('#vPrev').hidden = !curObj || i < 0 || !prev;
  $('#vNext').hidden = !curObj || i < 0 || !next;
  viewer.scrollTop = 0;
}
function open(key, fromNode) {
  dirty = true;
  const o = findObj(key);
  if (o && o.z != null) camT = Math.max(camT, o.z + 950);
  render(key);
  viewer.hidden = false; look = 0;
  history.replaceState(null, '', '#' + key.replace('room:', ''));
  requestAnimationFrame(() => viewer.classList.add('show'));
  setTimeout(() => $('#vBack').focus({ preventScroll: true }), 30);
}
function close() {
  dirty = true;
  viewer.classList.remove('show');
  setTimeout(() => { viewer.hidden = true; }, reduce ? 0 : 300);
  history.replaceState(null, '', location.pathname + location.search);
}
function step(d) { if (!curObj || seq().indexOf(curObj) < 0) return; const o = seq()[seq().indexOf(curObj) + d]; if (o) { camT = o.z + 950; render(o.id); history.replaceState(null, '', '#' + o.id); } }

$('#vBack').addEventListener('click', close);
$('#vPrev').addEventListener('click', () => step(-1));
$('#vNext').addEventListener('click', () => step(1));
viewer.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('#tFull') || t.id === 'vImg') { if (curObj?.img) openZoom(curObj); }
  else if (t.closest('[data-step]')) step(+t.closest('[data-step]').dataset.step);
  else if (t.closest('[data-zoom]')) { const q = findObj(t.closest('[data-zoom]').dataset.zoom); if (q) openZoom(q); }
  else if (t.closest('[data-goto]')) { const id = t.closest('[data-goto]').dataset.goto; const o = findObj(id); if (o && o.z != null) camT = o.z + 950; render(id); history.replaceState(null, '', '#' + id.replace('room:', '')); }
});
/* ───────── Full-screen view: zoom with the wheel, pinch or buttons; drag to pan ───────── */
const zoom = $('#zoom'), zImg = $('#zImg'), zWrap = $('#zWrap');
let zs = 1, zx = 0, zy = 0, zDrag = null; const pts = new Map();
const zApply = () => { zImg.style.transform = `translate(${zx}px,${zy}px) scale(${zs})`; $('#zLevel').textContent = Math.round(zs * 100) + '%'; };
function zTo(ns, cx, cy) {
  ns = clamp(ns, 1, 8);
  const r = zWrap.getBoundingClientRect(), ox = (cx ?? r.left + r.width / 2) - (r.left + r.width / 2), oy = (cy ?? r.top + r.height / 2) - (r.top + r.height / 2);
  zx = ox - (ox - zx) * ns / zs; zy = oy - (oy - zy) * ns / zs; zs = ns;
  if (zs === 1) { zx = 0; zy = 0; }
  zApply();
}
function openZoom(o) {
  zImg.src = o.img; zImg.alt = plain(o.title);
  $('#zCap').innerHTML = `<b>${rich(o.title)}</b> <span>${esc(o.date)} · ${esc(o.collection)}</span>`;
  zs = 1; zx = 0; zy = 0; zApply();
  zoom.hidden = false; zoom.classList.toggle('dark', o.stratum === 'screen');
  setTimeout(() => $('#zClose').focus({ preventScroll: true }), 20);
}
function closeZoom() { zoom.hidden = true; $('#tFull')?.focus({ preventScroll: true }); }
$('#zClose').addEventListener('click', closeZoom);
$('#zIn').addEventListener('click', () => zTo(zs * 1.5));
$('#zOut').addEventListener('click', () => zTo(zs / 1.5));
$('#zFit').addEventListener('click', () => zTo(1));
zWrap.addEventListener('wheel', e => { e.preventDefault(); zTo(zs * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX, e.clientY); }, { passive: false });
zWrap.addEventListener('dblclick', e => zTo(zs > 1.2 ? 1 : 2.5, e.clientX, e.clientY));
zWrap.addEventListener('pointerdown', e => { zWrap.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); zDrag = { x: e.clientX - zx, y: e.clientY - zy, d: pts.size === 2 ? dist() : 0, s: zs }; });
zWrap.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId) || !zDrag) return;
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 2 && zDrag.d) { zTo(zDrag.s * dist() / zDrag.d); return; }
  if (zs > 1) { zx = e.clientX - zDrag.x; zy = e.clientY - zDrag.y; zApply(); }
});
const endPt = e => { pts.delete(e.pointerId); if (!pts.size) zDrag = null; };
zWrap.addEventListener('pointerup', endPt); zWrap.addEventListener('pointercancel', endPt);
function dist() { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
zoom.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.stopPropagation(); closeZoom(); }
  else if (e.key === '+' || e.key === '=') zTo(zs * 1.5); else if (e.key === '-') zTo(zs / 1.5); else if (e.key === '0') zTo(1);
});

/* ───────── Deep links (#object-id, #room-id, #intro, #exit) ───────── */
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return;
  dirty = true;
  if (h === 'intro' || h === 'exit' || h === 'note') { camZ = camT = h === 'intro' ? START : EXITZ + 900; open(h); return; }
  const o = findObj(h);
  if (o) { if (o.z != null) camZ = camT = o.z + 950; open(o.id); return; }
  const r = rooms.find(x => x.id === h);
  if (r) { if (!viewer.hidden) close(); camZ = camT = r.zA + 380; walked(); }
}
addEventListener('hashchange', route);
route();
requestAnimationFrame(frame);
}
