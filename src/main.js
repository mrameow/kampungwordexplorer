/* main.js — Kampung Word Explorer: read a word, walk through the village to find it, then spell it. */
import { keepFresh, version } from './update.js'; import { homeButton, screenButton } from './hub.js'; import * as W from './who.js';
import * as THREE from 'three';
import { clamp, lerp, hullMaterial } from './art.js';
import { ZONES, height } from './land.js';
import { HOMES } from './places.js';
import { buildWorld, makeKancil } from './world.js';
import { makePerson, PEOPLE_MODELS } from './people.js';
import { makeRing, makeParticles } from './effects.js';
import { makeObject } from './objects.js';
import { PLACES, ALL_WORDS, LETTERS } from './words.js';
import { ICON } from './icons.js';
import * as A from './audio.js';

/* ---------- saved progress ---------- */
const TEST = location.search === '?test'; /* testing never touches a child's progress */
/* each pupil has their own (who.js) */
const load = (k, d) => W.load('kampung3d-' + k, d), save = (k, v) => { W.save('kampung3d-' + k, v); count(); };
const stars = {}, book = new Set(), count = () => W.prize('kampungwordexplorer', book.size, ALL_WORDS.length, 'words'); let heroName = 'girl';
function mine() { for (const k in stars) delete stars[k]; Object.assign(stars, load('stars', {})); book.clear(); [].concat(load('book', [])).forEach(w => ALL_WORDS.includes(w) && book.add(w)); heroName = load('hero', 'girl') === 'boy' ? 'boy' : 'girl'; if (W.now()) count(); }
mine(); W.setup({ sound: (k) => { A.start(); A.fx(k === 'yes' ? 'yes' : 'tap'); }, changed() { mine(); title(); } });

/* ---------- page ---------- */
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui');
function el(tag, cls = '', html = '', parent = ui) { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (parent) parent.append(e); return e; }
function button(cls, icon, text, parent, fn, name = text) { const b = el('button', cls, (icon ? `<i>${ICON[icon]}</i>` : '') + (text ? `<span>${text}</span>` : ''), parent); b.setAttribute('aria-label', name); b.addEventListener('click', (e) => { A.start(); idle = 0; fn(e, b); }); return b; }
let layer = null, lookForNew = () => {};
function newLayer(cls) { if (layer) layer.remove(); layer = el('div', 'layer ' + cls); ui.prepend(layer); if (cls === 'title') { el('div', 'ver', 'v' + version, layer); lookForNew(); } return layer; }

/* ---------- three.js ---------- */
const canvas = $('#view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let dpr = Math.min(devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.5, 420), world = buildWorld(scene), bits = makeParticles(scene);
const kids = { boy: makePerson({}), girl: makePerson({ girl: true }) }, kancil = makeKancil(), ring = makeRing(0xfff27a), here = makeRing(0xffffff); for (const p of Object.values(kids)) { p.scale.setScalar(1.36); scene.add(p); } scene.add(kancil, ring, here); here.scale.setScalar(0.45);
let me = kids[heroName];

/* ---------- time: everything runs on the game clock, so nothing fires after a scene is left ---------- */
let now = 0, jobs = [], idle = 0;
const after = (sec, fn) => { const j = { end: now + sec, fn }; jobs.push(j); return j; };
const EASE = { io: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, line: t => t };
const tween = (sec, step, done, ease = 'io') => { const j = { start: now, end: now + sec, sec, step, fn: done, ease: EASE[ease] }; jobs.push(j); step(0); return j; };
const drop = (list) => { if (list) jobs = jobs.filter(j => !list.includes(j)); };
function runJobs() { for (const j of jobs.slice()) { if (!jobs.includes(j)) continue; if (j.step) j.step(j.ease(clamp((now - j.start) / j.sec))); if (now >= j.end) { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); if (j.fn) j.fn(); } } }

/* ---------- camera: follows the child, fits any screen shape ---------- */
let narrow = 0, view = 'title', camNow = null, game = null;
const VIEWS = {
  title: () => ({ t: [0, lerp(2.0, 1.9, narrow), 0.5], w: lerp(12, 7, narrow), h: 7.4, d: [0.04, 0.2, 1] }),
  map: () => ({ t: [0.4, 0, lerp(-3.2, 1, narrow)], w: lerp(58, 53, narrow), h: 47, d: [0, 1.05, 1] }),
  play: () => { const [x, z] = game.at, k = lerp(0.42, 0.45, narrow); return { t: [x + (me.position.x - x) * k, 0.4, z + (me.position.z - z) * 0.35 + lerp(innerHeight < 430 ? -2.4 : -1.5, -0.6, narrow)], w: lerp(13.4, 8.5, narrow), h: 9, d: [0, lerp(0.62, 0.92, narrow), 1] }; },
  spell: () => ({ t: [me.position.x, lerp(1.3, 1.1, narrow), me.position.z], w: 5.6, h: lerp(7.7, 10.4, narrow), d: [0, 0.2, 1] }),
  camp: () => ({ t: [0, 1.5, 0.4], w: lerp(8, 5.8, narrow), h: 6, d: [0.05, 0.2, 1] }),
};
function camGoal() { const v = VIEWS[view](), fov = lerp(33, 46, narrow), tan = Math.tan(fov * Math.PI / 360); return { t: new THREE.Vector3(...v.t), d: new THREE.Vector3(...v.d).normalize(), dist: Math.max(v.h / 2 / tan, v.w / 2 / (tan * cam.aspect)), fov }; }
function moveCam(dt, snap) {
  const g = camGoal(); if (!camNow || snap) camNow = { t: g.t.clone(), d: g.d.clone(), dist: g.dist, fov: g.fov };
  const k = 1 - Math.exp(-dt * 3); camNow.t.lerp(g.t, k); camNow.d.lerp(g.d, k).normalize(); camNow.dist += (g.dist - camNow.dist) * k; camNow.fov += (g.fov - camNow.fov) * k;
  cam.position.copy(camNow.t).addScaledVector(camNow.d, camNow.dist); cam.lookAt(camNow.t);
  if (Math.abs(cam.fov - camNow.fov) > 0.01) { cam.fov = camNow.fov; cam.updateProjectionMatrix(); }
  world.far(camNow.dist);
}
const set = (o, x, z, ry = 0) => { o.position.set(x, height(x, z), z); o.rotation.y = ry; };
function placeCast() {
  world.road.visible = view !== 'title' && view !== 'camp';
  const other = kids[heroName === 'girl' ? 'boy' : 'girl']; me = kids[heroName];
  if (view === 'title' || view === 'camp') { const s = view === 'camp' ? 1.5 : lerp(2.6, 1.55, narrow); set(kids.boy, -s, 0.9, 0.18); set(kids.girl, s, 0.9, -0.18); view === 'camp' ? set(kancil, 0, 1.3, 0.1) : set(kancil, lerp(-4.5, 0, narrow), lerp(1.1, 0.4, narrow), lerp(0.4, 0, narrow)); ring.visible = view === 'title'; ring.userData.on = me; world.light(0, 0); }
  other.visible = view !== 'play' && view !== 'spell';
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; narrow = clamp((1.3 - cam.aspect) / 0.7); cam.updateProjectionMatrix(); if (!game) placeCast(); moveCam(0, true); }

/* ---------- walking ---------- */
let walk = null; const SPEED = 5.6;
const turnTo = (o, a, k) => { const d = ((a - o.rotation.y + Math.PI) % 6.2832 + 6.2832) % 6.2832 - Math.PI; o.rotation.y += d * k; };
function goTo(x, z, thing, done) { const d = Math.hypot(x - me.position.x, z - me.position.z); walk = { x, z, thing, done, end: now + d / SPEED + 2.2 }; me.userData.pose('walk'); here.visible = !thing; here.position.set(x, height(x, z) + 0.05, z); }
/* go round the things that stand in the way */
function steer(o, dt, x, z, stop, skip, speed = SPEED) {
  const dx = x - o.position.x, dz = z - o.position.z, d = Math.hypot(dx, dz); if (d <= stop) return true; let vx = dx / d, vz = dz / d;
  if (game) for (const t of game.things) { if (t === skip || !t.parent || t.userData.gone) continue; const ax = o.position.x - t.position.x, az = o.position.z - t.position.z, r = Math.hypot(ax, az) || 0.01, R = 1.25; if (r < R && Math.hypot(x - t.position.x, z - t.position.z) > 0.5) { const push = (R - r) / R * 2.6, side = Math.sign(ax * vz - az * vx) || 1; vx += ax / r * push + az / r * push * -side * 0.7; vz += az / r * push + ax / r * push * side * 0.7; } }
  const l = Math.hypot(vx, vz) || 1, s = Math.min(speed * dt, d - stop + 0.01); o.position.x += vx / l * s; o.position.z += vz / l * s; o.position.y = height(o.position.x, o.position.z); turnTo(o, Math.atan2(vx, vz), Math.min(1, dt * 12)); return false;
}
function walking(dt) {
  if (walk) { const w = walk; if (steer(me, dt, w.x, w.z, w.thing && !w.thing.userData.h.front ? 0.85 + w.thing.userData.s * 0.42 : 0.15, w.thing) || now > w.end) { walk = null; here.visible = false; me.userData.pose('idle'); if (w.thing) { me.rotation.y = Math.atan2(w.thing.position.x - me.position.x, w.thing.position.z - me.position.z); } if (w.done) w.done(); } }
  else if (game && ['look', 'find'].includes(game.phase) && idle > 0.5) turnTo(me, 0, dt * 4);
  /* kancil keeps close, or runs ahead to show the way */
  if (game) { const g = game.guide, side = g && g.position.x > game.at[0] + 0.5 ? -1 : 1, x = g ? g.position.x + 1.6 * side : me.position.x + 1.35, z = g ? g.position.z + 0.3 : me.position.z + 0.35, d = Math.hypot(x - kancil.position.x, z - kancil.position.z), u = kancil.userData; if (d > (u.run ? 0.1 : 0.7)) { u.run = !steer(kancil, dt, x, z, 0.1, g, Math.max(SPEED * 0.9, d * 2.2)); } else u.run = false; if (!u.run) { turnTo(kancil, g ? -0.9 * side : 0, dt * 6); if (g && !u.hop) u.hop = 0.8; } } else kancil.userData.run = false;
}

/* ---------- speech bubble and the pointing hand ---------- */
const bubble = el('div', 'say'), hand = el('div', 'hand', ICON.hand); bubble.setAttribute('role', 'status'); let sayer = null, sayEnd = 0;
function say(text, sec = 4.5, who = kancil) { sayer = text ? who : null; sayEnd = now + sec; bubble.classList.toggle('on', !!text); if (text) { bubble.innerHTML = text; bubble.classList.add('side'); bubble.wide = bubble.offsetWidth; } }
const v3 = new THREE.Vector3(), project = (p) => { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]; };
let pointAt = null, pointWait = 0; const point = (fn, wait = 3) => { pointAt = fn; pointWait = wait; idle = 0; };
const onEl = (e) => () => { if (!e.isConnected) return null; const r = e.getBoundingClientRect(); return [r.left + r.width * 0.62, r.top + r.height * 0.62]; };
const onThing = (o) => () => { if (!o.parent) return null; const p = project(new THREE.Vector3(o.position.x, o.userData.y + o.userData.s * 0.4, o.position.z)); return [clamp(p[0], 30, innerWidth - 60), clamp(p[1], 60, innerHeight - 90)]; };
function overlay() {
  if (sayer && now > sayEnd) say(null);
  if (sayer) { const w = bubble.offsetWidth, h = bubble.offsetHeight, bar = layer && $('.bar', layer), top = bar ? bar.getBoundingClientRect().bottom + 6 : 8, a = project(new THREE.Vector3(sayer.position.x, sayer === kancil ? 2.0 : 2.75, sayer.position.z)); let y = a[1];
    if (sayer === kancil) for (const k of Object.values(kids)) { if (!k.visible) continue; const q = project(new THREE.Vector3(k.position.x, view === 'spell' ? 2.2 : 2.75, k.position.z)); if (Math.abs(q[0] - a[0]) < w / 2 + 40) y = Math.min(y, q[1]); }
    let x = clamp(a[0] - w / 2, 8, innerWidth - w - 8); y -= h + 14;
    /* while the child holds something up, talk beside it, never over it */
    if (view === 'spell') { const c = project(new THREE.Vector3(me.position.x, 3.7, me.position.z)), side = project(new THREE.Vector3(me.position.x + 0.85, 2.9, me.position.z)); if (c[1] - h - 12 >= top) { y = c[1] - h - 12; } else { x = Math.min(side[0], innerWidth - w - 8); y = Math.min(a[1] - h - 14, side[1] - h * 0.4); } }
    /* on a walk: beside the kancil, over empty ground, when there is room */
    const c2 = project(new THREE.Vector3(kancil.position.x + 0.75, 0.4, kancil.position.z)), tl = layer && $('.tiles', layer), beside = view === 'play' && sayer === kancil && c2[0] + bubble.wide + 30 < innerWidth && !(tl && c2[1] + h * 0.6 > tl.getBoundingClientRect().top); bubble.classList.toggle('side', beside); if (beside) { x = c2[0] + 14; y = c2[1] - h * 0.5; bubble.style.setProperty('--ty', '50%'); }
    /* no room beside: under their feet */
    const foot = project(new THREE.Vector3(kancil.position.x, 0, kancil.position.z + 0.4))[1] + 18, under = !beside && view === 'play' && sayer === kancil && foot + h + 8 < (tl ? tl.getBoundingClientRect().top : innerHeight); bubble.classList.toggle('under', under); if (under) y = foot;
    y = Math.max(top, y); bubble.style.transform = `translate(${x | 0}px,${y | 0}px)`; bubble.style.setProperty('--tail', clamp((a[0] - x) / w * 100, 14, 86) + '%'); }
  const p = pointAt && idle > pointWait ? pointAt() : null; hand.classList.toggle('on', !!p); if (p) { const k = Math.abs(Math.sin(now * 3.4)); hand.style.transform = `translate(${p[0] - hand.offsetWidth * 0.4 + k * 7}px,${p[1] - 6 + k * 12}px) rotate(-14deg)`; }
  const signTop = signs && $('h2', layer).getBoundingClientRect().bottom + 10; if (signs) { const P = signs.map(({ b, at }) => { const q = project(new THREE.Vector3(at[0], 1, at[1])), mid = innerHeight / 2; return { b, w: b.offsetWidth + 10, h: b.offsetHeight + 14, x: q[0], y: mid + (q[1] - mid) * lerp(1, 1.9, narrow) }; });
    /* small screens: slide signs apart until none touch */
    for (let k = 0; k < 40; k++) { for (const p of P) { p.x = clamp(p.x, p.w / 2, innerWidth - p.w / 2); p.y = clamp(p.y, signTop + p.h / 2, innerHeight - p.h / 2 - 4); } for (const p of P) for (const q of P) { if (p === q) continue; const ox = (p.w + q.w) / 2 - Math.abs(p.x - q.x), oy = (p.h + q.h) / 2 - Math.abs(p.y - q.y); if (ox <= 0 || oy <= 0) continue; if (ox < oy) { const s = p.x < q.x ? -1 : 1; p.x += s * ox / 2; q.x -= s * ox / 2; } else { const s = p.y < q.y ? -1 : 1; p.y += s * oy / 2; q.y -= s * oy / 2; } } }
    for (const p of P) { p.b.style.left = p.x - p.w / 2 + 5 + 'px'; p.b.style.top = p.y - p.h / 2 + 5 + 'px'; } }
}

/* ---------- 3D things and their pictures ---------- */
const pics = {}, models = {}, FLAT = { rug: 1.05, mud: 0.75 };  /* flat things are tipped up to be seen */ let shotR = null, signs = null;
function person(w) { const p = PEOPLE_MODELS[w](), g = new THREE.Group(), b = new THREE.Box3().setFromObject(p), k = 1 / (b.max.y - b.min.y); p.scale.setScalar(k * 1.12); p.position.y = -b.min.y * k; g.add(p); return g; }
const make = (w) => PEOPLE_MODELS[w] ? person(w) : makeObject(w);
function picture(w) {
  if (pics[w]) return pics[w];
  if (!shotR) { shotR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); shotR.setSize(200, 200, false); shotR.sc = new THREE.Scene(); shotR.sc.add(new THREE.HemisphereLight(0xfff4e6, 0x9a8a5a, 1.7)); const d = new THREE.DirectionalLight(0xfff0d0, 2.4); d.position.set(3, 6, 5); shotR.sc.add(d); shotR.cam = new THREE.PerspectiveCamera(22, 1, 0.1, 20); }
  const o = make(w); o.rotation.x = FLAT[w] || 0; shotR.sc.add(o); const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); shotR.cam.position.set(c.x, c.y + 0.75, c.z + 3.2); shotR.cam.lookAt(c); shotR.render(shotR.sc, shotR.cam); pics[w] = shotR.domElement.toDataURL(); shotR.sc.remove(o); o.traverse(m => m.geometry && m.geometry.dispose()); return pics[w];
}
const donePics = () => { if (shotR) { shotR.dispose(); shotR.forceContextLoss(); shotR = null; } };
/* a warm pulsing rim on everything that can be tapped (all the same, so it never gives the answer away) */
const GLOW = [0.062, 0.1].map((q, i) => { const m = hullMaterial(q, i ? 0xffc93a : 0xfff3a0); m.transparent = true; m.depthWrite = false; return m; });
/* the shape itself is marked first, so the glow only shows round the outside */
const MASK = hullMaterial(0.019, 0x010203); Object.assign(MASK, { transparent: true, colorWrite: false, depthWrite: false, depthTest: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }); for (const m of GLOW) Object.assign(m, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc });
function addGlow(m) { if (m.userData.glow) return; const L = m.userData.glow = [], hulls = []; m.traverse(o => { if (o.userData.hull) hulls.push(o); }); for (const o of hulls) [MASK, ...GLOW].forEach((g) => { const k = new THREE.Mesh(o.geometry, g); k.raycast = () => {}; k.renderOrder = g === MASK ? 1 : 2; o.add(k); L.push(k); }); }
function thing(w, at) {
  const h = HOMES[w], t = new THREE.Group(), hold = new THREE.Group(), m = models[w] ||= make(w); m.scale.setScalar(1); m.rotation.y = 0; addGlow(m); hold.add(m); hold.scale.setScalar(h.s); hold.position.y = h.y; hold.rotation.y = h.turn; t.add(hold);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.8, h.s * 0.6), 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = h.y + h.s * 0.4; hit.userData.owner = t; t.add(hit); t.userData = { w, hold, hit, y: h.y, s: h.s, h, seed: h.x + h.z }; set(t, at[0] + h.x, at[1] + h.z); scene.add(t); return t;
}
function hop(t) { const u = t.userData; if (u.hop) return; u.hop = true; tween(0.75, (k) => { u.hold.position.y = u.y + Math.abs(Math.sin(k * 6.28)) * 0.5 * (1 - k * 0.4); u.hold.rotation.y = u.h.turn + k * 6.283; }, () => { u.hop = false; u.hold.rotation.y = u.h.turn; u.hold.position.y = u.y; }, 'line'); }

/* ---------- shared ---------- */
function soundButton(parent) { button('btn round small', A.isMuted() ? 'off' : 'on', '', parent, (e, b) => { A.mute(!A.isMuted()); $('i', b).innerHTML = ICON[A.isMuted() ? 'off' : 'on']; }, 'Sound'); }
function clean() { jobs = []; A.hush(); say(null); point(null); walk = null; signs = null; ring.visible = here.visible = false; if (game) { game.things.forEach(t => scene.remove(t)); game = null; } for (const p of Object.values(kids)) { p.userData.pose('idle'); p.userData.look('smile'); } }
const corner = (L, back) => { button('btn round small', 'home', '', el('div', 'corner l', '', L), back, 'Home'); const c = el('div', 'corner r', '', L); return c; };

/* ---------- title: tap a child to choose who walks ---------- */
function title() {
  clean(); view = 'title'; placeCast(); me.userData.pose('wave');
  const L = newLayer('title'); el('div', 'logo', '<h1><img src="logo.png" alt="Kampung Word Explorer" draggable="false"></h1>', L);
  homeButton((tap) => { if (L.isConnected) button('btn round small', 'home', '', el('div', 'corner l', '', L), () => { A.fx('tap'); tap(); }, 'All games'); });
  const menu = el('div', 'menu', '', L), go = button('btn go', 'play', 'Play', menu, () => { A.fx('yes'); W.need(map); }); button('btn', 'ear', 'Letter sounds', menu, practice);
  W.chip(L); const c = el('div', 'corner r', '', L); button('btn round small', 'book', '', c, () => openBook(0, title), 'My book'); soundButton(c); screenButton((tap) => button('btn round small', 'full', '', c, tap, 'Full screen'));
  point(onEl(go), 2.5);
}
function choose(n) { heroName = n; save('hero', n); A.start(); A.fx('tap'); for (const p of Object.values(kids)) p.userData.pose('idle'); placeCast(); me.userData.pose('cheer'); me.userData.look('happy'); after(1.1, () => { me.userData.pose('wave'); me.userData.look('smile'); }); }

/* ---------- letter sounds ---------- */
function practice() {
  clean(); view = 'title'; placeCast(); ring.visible = false; const L = newLayer('board'); el('h2', '', 'Tap a letter. Listen!', L); const grid = el('div', 'letters', '', L); let turn = 0;
  const first = LETTERS.map(ch => button(`letter ${'aeiou'.includes(ch) ? 'v' : ''}`, null, ch, grid, (e, b) => { const mine = ++turn; A.start().then(() => { if (mine !== turn || !b.isConnected) return; for (const x of grid.children) x.classList.remove('lit'); b.classList.add('lit', 'heard'); after(Math.max(0.45, A.sound(ch)), () => { if (mine === turn) b.classList.remove('lit'); }); }); point(null); }, 'letter ' + ch))[0];
  soundButton(corner(L, title)); point(onEl(first), 2);
}

/* ---------- the village from above: pick a place ---------- */
const starRow = (n) => [0, 1, 2].map(i => ICON.star.replace('<svg', `<svg style="--c:${i < n ? '#ffc933' : '#d8cba6'}"`)).join('');
function map() {
  clean(); view = 'map'; placeCast(); set(kancil, 0.2, 1.5); const L = newLayer('map'); el('h2', '', 'Where to go?', L); const next = PLACES.find(p => !stars[p.id]) || PLACES[Math.random() * PLACES.length | 0]; let target;
  signs = PLACES.map((p, i) => { const b = button('sign ' + (p === next ? 'now' : ''), null, '', L, () => { A.fx('tap'); start(i); }, p.name); b.innerHTML = `<img alt="" src="${picture(p.show)}"><b>${p.name}</b><div class="st">${starRow(stars[p.id] || 0)}</div>`; if (p === next) target = b; return { b, at: ZONES[p.id] }; }); donePics();
  const c = corner(L, title); button('btn round small', 'book', '', c, () => openBook(0, map), 'My book'); soundButton(c); point(onEl(target), 2.5);
}

/* ---------- my book: every word found, one place on each page ---------- */
function openBook(n, back) {
  A.fx('small'); clean(); view = 'title'; placeCast(); ring.visible = false; const p = PLACES[n], L = newLayer('board'), num = PLACES.length; el('h2', '', `My book: ${book.size} of ${ALL_WORDS.length}`, L);
  const row = el('div', 'bookrow', '', L), turn = (d) => openBook((n + d + num) % num, back); button('btn round flip', 'next', '', row, () => turn(-1), 'Page before'); const B = el('div', 'book', `<h3>${p.name}</h3>`, row); button('btn round', 'next', '', row, () => turn(1), 'Next page');
  const G = el('div', 'pics', '', B); p.words.forEach(w => { if (!book.has(w)) return el('div', 'got none', '', G); const b = button('got', null, '', G, () => A.word(w), w); b.innerHTML = `<img alt="" src="${picture(w)}"><span>${w}</span>`; }); donePics(); soundButton(corner(L, back));
}

/* ---------- in a place ---------- */
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function start(i) {
  clean(); const p = PLACES[i], at = ZONES[p.id], tall = narrow > 0.5; view = 'play';
  game = { i, p, at, things: [], words: shuffle(shuffle(p.words).sort((a, b) => book.has(a) - book.has(b)).slice(0, 5)), n: 0, slips: 0, seen: new Set(), phase: 'look', guide: null };
  set(me, at[0], at[1] + 3.9); set(kancil, at[0] + 1.4, at[1] + 4.2); placeCast(); world.light(...at);
  game.things = p.words.map((w, k) => { const t = thing(w, at); t.scale.setScalar(0.01); after(0.7 + k * 0.09, () => tween(0.4, (q) => t.scale.setScalar(Math.max(0.01, q * (1 + 0.5 * Math.sin(q * 3.14)))))); return t; });
  const L = newLayer('play'); soundButton(corner(L, map)); game.bar = el('div', 'bar', game.words.map(() => `<i>${ICON.star}</i>`).join(''), L); game.dock = el('div', 'dock', '', L);
  after(1.6, () => { if (game.phase === 'look' && !game.seen.size) { say('Tap a thing!', 7); point(onThing(game.things.reduce((a, t) => t.position.z > a.position.z ? t : a)), 0.4); } });
}
function tiles(word, parent, empty) { const g = game, t = el('div', 'tiles', '', parent); g.tiles = [...word].map((ch, i) => { const b = button(`tile ${'aeiou'.includes(ch) ? 'v' : ''} ${empty ? 'empty' : ''}`, null, empty ? '' : ch, t, () => { if (b.classList.contains('empty')) return; stopRead(); A.sound(ch); b.classList.add('lit'); after(0.5, () => b.classList.remove('lit')); }, 'letter ' + (empty ? i + 1 : ch)); return b; }); return t; }
function stopRead() { drop(game.lit); game.lit = null; game.tiles.forEach(t => t.classList.remove('lit')); }
function readOut(word) { const g = game; stopRead(); const b = A.blend(word), T = g.tiles; g.lit = b.steps.flatMap(s => [after(s.at, () => T[s.i].classList.add('lit')), after(s.at + s.len + 0.03, () => T[s.i].classList.remove('lit'))]); return b.total; }

function tapThing(t) {
  const g = game, w = t.userData.w; if (!['look', 'find'].includes(g.phase) || t.userData.gone) return; idle = 0; point(null); A.fx('small'); ring.visible = true; ring.userData.on = t;
  const f = t.userData.h.front; goTo(t.position.x, t.position.z + (f ? 1.3 : 0), t, () => { if (g !== game) return; ring.visible = false; g.phase === 'look' ? meet(t, w) : check(t, w); });
}
/* first a walk round: hear and see every word */
function meet(t, w) {
  const g = game; hop(t); A.word(w); bits.stars(t.position.x, 1.2, t.position.z, 10); g.seen.add(w); say(null); g.dock.innerHTML = ''; tiles(w, g.dock); const left = g.things.find(x => !g.seen.has(x.userData.w));
  if (g.seen.size >= 3) { const b = button('btn go', 'find', 'Find', g.dock, () => { b.disabled = true; A.fx('yes'); nextWord(); }); if (g.seen.size === 3) say('Good! Tap Find.', 5); point(onEl(b), left ? 5 : 1.5); } else { point(onThing(left), 3.5); }
}
/* then read a word and go and find it */
function nextWord() {
  const g = game; g.phase = 'find'; g.word = g.words[g.n]; g.miss = 0; g.slip = false; g.guide = null; walk = null; view = 'play'; me.userData.pose('idle'); me.userData.look('smile'); g.dock.innerHTML = ''; tiles(g.word, g.dock);
  const ear = button('btn round', 'ear', '', g.dock, () => { readOut(g.word); }, 'Hear the letters'); g.dock.prepend(ear); say(g.n ? 'Now find this!' : 'Read. Find it!', 6); point(onEl(g.tiles[0]), 3.5);
}
function check(t, w) {
  const g = game;
  if (w !== g.word) { g.miss++; g.slip = true; hop(t); me.userData.look('think'); const d = A.word(w); say(`No. This is <b>${w}</b>.`, 3); after(1.6, () => me.userData.look('smile')); after(d + 1, () => { if (g === game && g.phase === 'find' && !walk) readOut(g.word); });
    if (g.miss >= 2) after(1.2, () => { if (g.phase !== 'find') return; g.guide = g.things.find(x => x.userData.w === g.word); say('Come with me!', 4); point(onThing(g.guide), 2); }); else point(onEl(g.tiles[0]), 5); return; }
  /* found! */
  g.phase = 'found'; g.guide = null; stopRead(); const d = A.word(w); me.userData.look('happy'); me.userData.pose('cheer'); say(`Yes! <b>${w}</b>!`, 2.4, me); bits.stars(t.position.x, 1.4, t.position.z, 34); after(d + 0.1, () => A.fx('yes')); point(null); hop(t); after(1.9, () => lift(t));
}
/* the child holds it up, and we spell it */
function lift(t) {
  const g = game, u = t.userData, folk = !!PEOPLE_MODELS[u.w]; g.dock.innerHTML = ''; view = 'spell'; u.gone = true; me.userData.pose(folk ? 'idle' : 'carry'); const from = u.hold.getWorldPosition(new THREE.Vector3()), s0 = u.s, s1 = folk ? s0 : 1.25, sx = me.position.x, sz = Math.max(me.position.z, t.position.z + 1.2), r0 = me.rotation.y; g.held = t;
  tween(0.8, (k) => { set(me, sx, lerp(me.position.z, sz, k)); turnTo(me, 0, k); const to = folk ? new THREE.Vector3(sx - 1.35, 0, sz) : new THREE.Vector3(sx, 2.3, sz), p = from.clone().lerp(to, k); t.worldToLocal(p); u.hold.position.copy(p); u.hold.scale.setScalar(lerp(s0, s1, k)); u.hold.rotation.x = (FLAT[u.w] || 0) * k; }, () => spell(t)); for (const x of g.things) if (x !== t && x.position.z > sz - 0.5 && Math.hypot(x.position.x - sx, x.position.z - sz) < 2.6) { x.visible = false; }
}
/* six letter blocks: three right, three wrong */
function blocksFor(w) { const bad = new Set([...w, 'q', 'x']); if (bad.has('c') || bad.has('k')) { bad.add('c'); bad.add('k'); } const v = shuffle([...'aeiou'].filter(x => !bad.has(x)))[0], c = shuffle([...'bcdfghjklmnprstvwyz'].filter(x => !bad.has(x))).slice(0, 2); return shuffle([...w, v, ...c]); }
function spell(t) {
  const g = game, w = g.word; g.phase = 'spell'; g.at3 = 0; g.bad = 0; me.userData.look('smile'); g.dock.innerHTML = ''; g.dock.classList.add('tall'); const top = el('div', 'line', '', g.dock); button('btn round', 'ear', '', top, () => { A.word(w); }, 'Hear the word'); const T = tiles(w, top, true); T.classList.add('slots');
  const row = el('div', 'blocks', '', g.dock); g.blocks = blocksFor(w).map((ch, i) => { const b = button(`block ${'aeiou'.includes(ch) ? 'v' : ''}`, null, ch, row, () => tapBlock(ch, b), 'block ' + ch); b.style.animationDelay = i * 0.05 + 's'; return b; });
  say(g.n ? 'Spell it!' : 'Now spell it!', 4); A.word(w); g.tiles[0].classList.add('next'); point(() => { const b = g.blocks.find(x => !x.disabled && x.innerText.trim() === w[g.at3]); return b ? onEl(b)() : null; }, g.n ? 7 : 4);
}
function tapBlock(ch, b) {
  const g = game; if (g.phase !== 'spell' || b.disabled) return; const w = g.word, i = g.at3;
  if (ch !== w[i]) { g.bad++; g.slip = true; A.sound(ch); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); me.userData.look('think'); after(0.9, () => { if (g.phase === 'spell') me.userData.look('smile'); }); say(g.bad > 1 ? 'Look at my hand.' : 'Not this one. Listen!', 2.5); drop(g.again); g.again = [after(1.0, () => { if (g.phase === 'spell') { A.sound(w[g.at3]); idle = Math.max(idle, g.bad > 1 ? 99 : 0); } })]; return; }
  drop(g.again); A.sound(ch); b.disabled = true; b.classList.add('used'); g.bad = 0; g.at3++; const s = g.tiles[i]; s.classList.remove('empty', 'next'); s.innerHTML = `<span>${ch}</span>`; s.setAttribute('aria-label', 'letter ' + ch); if (g.at3 < 3) { g.tiles[g.at3].classList.add('next'); return; }
  /* the whole word is there */
  g.phase = 'done'; point(null); say(null); if (g.slip) g.slips++; after(0.7, () => { const total = readOut(w); after(total, () => { const d = A.word(w); me.userData.pose(PEOPLE_MODELS[w] ? 'cheer' : 'carry'); me.userData.look('happy'); g.tiles.forEach(x => x.classList.add('lit')); say(`${w}!`, 2, me); bits.stars(me.position.x, 2.4, me.position.z, 34); after(d + 0.1, () => A.fx('yes')); after(d + 0.9, () => keep()); }); });
}
/* into the book */
function keep() {
  const g = game, t = g.held, u = t.userData; book.add(g.word); save('book', [...book]); g.bar.children[g.n].classList.add('on'); g.dock.classList.remove('tall'); g.dock.innerHTML = ''; const pic = el('div', 'newpic', `<img alt="" src="${picture(g.word)}"><span>${g.word}</span>`, g.dock); donePics(); A.fx('star'); tween(0.35, (k) => u.hold.scale.setScalar(Math.max(0.01, 1.25 * (1 - k))), () => { u.hold.visible = false; }); me.userData.pose('cheer');
  const b = button('btn go', 'next', '', g.dock, () => { b.disabled = true; A.fx('tap'); g.n++; if (g.n >= g.words.length) return finish(); /* put it back in its place */
    u.hold.position.set(0, u.y, 0); u.hold.rotation.x = 0; u.hold.scale.setScalar(u.s); u.hold.visible = true; u.gone = false; g.things.forEach(x => { x.visible = true; }); nextWord(); }, 'Next'); point(onEl(b), 3);
}
function finish() {
  const { i, p, slips } = game, got = slips <= 1 ? 3 : slips <= 3 ? 2 : 1; stars[p.id] = Math.max(stars[p.id] || 0, got); save('stars', stars); clean(); view = 'camp'; placeCast(); for (const k of Object.values(kids)) { k.userData.pose('cheer'); k.userData.look('happy'); } kancil.userData.hop = 6; moveCam(0, true); A.fx('win');
  const L = newLayer('end'), s = el('div', 'stars', ICON.star.repeat(3), L), row = el('div', 'row', '', L); [...s.children].slice(0, got).forEach((e, q) => after(0.5 + q * 0.4, () => { e.classList.add('on'); A.fx('star'); })); bits.stars(0, 2.6, 0.6, 60); after(0.9, () => bits.stars(-1.4, 2.9, 0.6, 40)); after(1.6, () => bits.stars(1.4, 2.9, 0.6, 40));
  after(1.4, () => { button('btn round', 'again', '', row, () => { A.fx('tap'); start(i); }, 'Again'); button('btn round', 'book', '', row, () => openBook(i, map), 'My book'); const b = button('btn go', 'next', 'Next', row, () => { A.fx('tap'); map(); }); b.dataset.back = ''; point(onEl(b), 2.5); });
}

/* ---------- touch ---------- */
const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(), tapBall = {}; for (const n in kids) { const h = tapBall[n] = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); h.position.y = 0.75; h.userData.kid = n; kids[n].add(h); }
canvas.addEventListener('pointerdown', (e) => {
  idle = Math.min(idle, 0.5); m2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(m2, cam);
  if (view === 'title' && layer.classList.contains('title')) { const h = ray.intersectObjects(Object.values(tapBall))[0]; if (h) choose(h.object.userData.kid); return; }
  if (!game || !['look', 'find'].includes(game.phase)) return; A.start();
  const off = (o) => { const p = project(o.getWorldPosition(new THREE.Vector3())); return Math.hypot(p[0] - e.clientX, p[1] - e.clientY); }, h = ray.intersectObjects(game.things.filter(t => t.visible).map(t => t.userData.hit)).map(q => q.object).sort((a, b) => off(a) - off(b))[0]; if (h) return tapThing(h.userData.owner); /* things on one table: the nearest to the finger */
  const k = -ray.ray.origin.y / ray.ray.direction.y; if (k > 0) { ring.visible = false; goTo(clamp(ray.ray.origin.x + ray.ray.direction.x * k, game.at[0] - 7, game.at[0] + 7), clamp(ray.ray.origin.z + ray.ray.direction.z * k, game.at[1] - 3.6, game.at[1] + 4.6)); }
});
addEventListener('contextmenu', e => e.preventDefault()); addEventListener('keydown', () => { idle = 0; }); addEventListener('resize', resize);

/* ---------- main loop ---------- */
let last = 0, slow = 0, frames = 0;
function step(dt) {
  now += dt; idle += dt; runJobs(); walking(dt); world.tick(now, dt); for (const p of Object.values(kids)) p.userData.tick(now, dt); kancil.userData.tick(now, dt); bits.tick(dt); ring.userData.tick(now); here.userData.tick(now); if (game) world.light(me.position.x, me.position.z); moveCam(dt);
  if (ring.visible && ring.userData.on) ring.position.set(ring.userData.on.position.x, ring.userData.on.position.y + 0.08, ring.userData.on.position.z);
  const lit = game && ['look', 'find'].includes(game.phase), beat = 0.5 + 0.5 * Math.sin(now * 3.6); GLOW[0].opacity = 0.65 + 0.35 * beat; GLOW[1].opacity = 0.12 + 0.5 * beat;
  if (game) for (const t of game.things) { const u = t.userData; for (const g of models[u.w].userData.glow) g.visible = lit; if (!u.hop && !u.gone) { u.hold.rotation.y = u.h.turn + Math.sin(now * 0.9 + u.seed) * 0.16; if (u.h.fly) u.hold.position.y = u.y + Math.sin(now * 1.8 + u.seed) * u.h.fly; } else if (u.gone && game.phase === 'spell') u.hold.rotation.y = Math.sin(now * 1.3) * 0.4; }
  overlay();
}
function frame(ms) {
  requestAnimationFrame(frame); if (W.isOpen()) { last = ms; return; } const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); renderer.render(scene, cam);
  /* weak phone: draw fewer pixels, then drop shadows */
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); } else if (world.sun.castShadow) world.sun.castShadow = false; else world.lite(); } frames = 60; slow = 0; } }
}
document.fonts.load('700 40px Readable').catch(() => {}).then(() => { resize(); title(); step(0.016); renderer.render(scene, cam); requestAnimationFrame(frame); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); });
if (TEST) window.__ft = { VIEWS, step: (s) => { for (let t = 0; t < s; t += 0.03) step(0.03); renderer.render(scene, cam); }, snap: () => { moveCam(0, true); step(0.01); renderer.render(scene, cam); }, info: () => renderer.info.render, get game() { return game; }, get view() { return view; }, get walk() { return walk; }, A, tapThing, start, finish, map, title, practice, openBook, book, project, get me() { return me; }, kancil, ALL_WORDS, PLACES, bubble, scene, cam };
lookForNew = keepFresh(() => !!layer && layer.classList.contains('title') && !W.isOpen());
