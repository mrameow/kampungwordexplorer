/* world.js — the whole kampung on a warm afternoon. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge, toon, toonVC, toonVC2, RAMP, rng, noise2, smooth, canvasTex } from './art.js';
import { ZONES, height, edge, clearView, segDist, clock } from './land.js';
import { furnish } from './places.js';
import { windy, strip, plantGeo, crownGeo, leafTex, scatter, hut, basket, campfire, laundry, clouds } from './props.js';

const inZone = (x, z, m = 1) => Object.values(ZONES).some(([a, b]) => Math.hypot((x - a) / 7.6, (z - b) / 4.7) < m) || Math.hypot(x, z) < 5 * m;
function terrain() {
  const nx = 170, nz = 150, pos = [], col = [], uv = [], idx = [], C = (h) => new THREE.Color(h), c = new THREE.Color();
  const g1 = C(0xa3b850), g2 = C(0x7f9e42), lush = C(0x5f8a3a), sand = C(0xe3bd7c), soil = C(0xc08a55), moss = C(0x6c9440), paddy = C(0x9fc45a), mud = C(0x8a7a4c);
  const map = (t, a, b) => { const s = t * 2 - 1; return Math.sign(s) * Math.pow(Math.abs(s), 1.35) * (s < 0 ? a : b); };
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = map(i / nx, 90, 90), z = map(j / nz, 88, 62), w = (noise2(x * 0.8, z * 0.8) - 0.5) * 1.1;
    c.copy(g1).lerp(g2, noise2(x * 0.35, z * 0.35)).lerp(lush, smooth(22, 40, edge(x, z)) * 0.75);
    let k = smooth(5.4, 4.2, Math.hypot(x, z) + w);
    for (const id in ZONES) { const p = ZONES[id]; if (id !== 'road') k = Math.max(k, smooth(1.5, 0.8, segDist(x, z, [0, 0], p) + w * 0.5)); const d = Math.hypot((x - p[0]) / 7.4, (z - p[1]) / 4.5) + w * 0.08; if (id === 'forest') c.lerp(moss, smooth(1.1, 0.8, d) * 0.7); else k = Math.max(k, smooth(1.05, 0.88, d)); }
    k = Math.max(k, smooth(1.5, 0.8, segDist(x, z, [0, 0], ZONES.road) + w * 0.5)); c.lerp(sand, k * 0.86);
    const rd = Math.abs(z - 13.4 - 0.9 * Math.sin(x * 0.12)); c.lerp(soil, smooth(2.9, 2.3, rd + w * 0.4) * 0.8); if (Math.abs(rd - 1.1) < 0.22) c.lerp(mud, 0.25);
    if (z > 20.5 && Math.abs(x) < 46) { c.lerp(paddy, 0.75); if (Math.abs((x + 100) % 9 - 4.5) > 4 || Math.abs((z - 20.5) % 6 - 3) > 2.6) c.lerp(mud, 0.55); }
    pos.push(x, height(x, z), z); uv.push(x * 0.16, z * 0.16); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, e = a + nx + 1, f = e + 1; idx.push(a, e, b, b, e, f); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const R = rng(4), tex = canvasTex(256, 256, (x) => { x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 520; i++) { const v = 208 + R() * 47 | 0; x.fillStyle = `rgba(${v},${v},${v - 12},.55)`; const px = R() * 256, py = R() * 256; for (const ox of [0, -256, 256]) for (const oy of [0, -256, 256]) { x.beginPath(); x.ellipse(px + ox, py + oy, 4 + (i % 9), 2 + (i % 4), (i % 7) * 0.45, 0, 7); x.fill(); } } }, { repeat: [1, 1] });
  const m = new THREE.Mesh(g, new THREE.MeshToonMaterial({ vertexColors: true, map: tex, gradientMap: RAMP })); m.receiveShadow = true; return m;
}

function greenery() {
  const g = new THREE.Group(), R = rng(77), mk = (o, a) => windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide, ...o }), a), leafy = mk({}, 0.05), stiff = mk({}, 0.012), crownM = mk({ map: leafTex(), alphaTest: 0.45 }, 0.012);
  const crowns = [crownGeo(1, [[0, 0, 0, 1.6], [1.4, -0.5, 0.3, 1.1], [-1.3, -0.4, -0.3, 1.2], [0.2, 0.2, 1.2, 1.0], [0.1, 0.9, -0.3, 1.0]], 22), crownGeo(2, [[0, 0, 0, 1.4], [0.9, 0.9, 0, 1.0], [-0.9, 0.6, 0.4, 1.0], [0, 1.6, 0, 0.8]], 24)], bush = crownGeo(3, [[0, 0.5, 0, 0.8], [0.7, 0.3, 0.2, 0.55], [-0.6, 0.35, 0.2, 0.6]], 18);
  const tb = new Builder(); tb.add(G.cyl(0.14, 0.28, 5, 8), 0x9a8060, { p: [0, 2.5, 0], top: 0xc0a478 }); const trees = [];
  const [fx, fz] = ZONES.forest; [[-8, -4.6], [-5.6, -6.2], [-2.8, -5.6], [0.2, -6.6], [3, -5.7], [5.8, -6.3], [8.4, -4.8], [-9.8, -6.6], [10, -7]].forEach(([a, b], i) => trees.push([fx + a, fz + b, 1 + (i % 3) * 0.14]));
  for (let i = 0; i < 2600 && trees.length < 240; i++) { const x = -74 + R() * 148, z = -72 + R() * 88, r = edge(x, z); if (r < 21 || !clearView(x, z) || (z > 9 && Math.abs(x) < 34) || trees.some(t => Math.hypot(t[0] - x, t[1] - z) < 2.5)) continue; trees.push([x, z, 0.9 + R() * 0.6]); }
  const ys = (i) => 0.85 + (i % 5) * 0.09;
  g.add(scatter(strip(tb), toonVC, trees.map(([x, z, s], i) => [x, z, s, i, null, ys(i)])));
  [0, 1].forEach(k => g.add(scatter(crowns[k], crownM, trees.map((t, i) => [t, i]).filter(q => q[1] % 2 === k).map(([[x, z, s], i]) => [x, z, s * 1.12, i * 1.7, height(x, z) + 5 * s * ys(i), 0.9]), { tint: 0.18, shadow: true })));
  const bushes = []; for (let i = 0; i < 1500 && bushes.length < 170; i++) { const x = -50 + R() * 100, z = -46 + R() * 62; if (inZone(x, z, 1.32) || !clearView(x, z) || segDist(x, z, [-50, 13.4], [50, 13.4]) < 4) continue; bushes.push([x, z, 0.8 + R() * 1.1]); }
  g.add(scatter(bush, crownM, bushes, { tint: 0.18 }));
  const near = { bamboo: [[-27.5, -2.5, 1.1], [-3.2, -21, 1.1], [28.6, -6.6, 1.1], [-20.5, -20.6, 1.15], [10.6, 7.6, 0.8]], banana: [[-25.6, -2.6, 1.2], [-13.4, -2.6, 1.05], [-18.6, -20.2, 1.2], [-4.8, -20, 1.2], [13.2, -6.6, 1.1], [27, -6.4, 1.2], [-7.4, 8.8, 1.05]], palm: [[-10.6, 9.2, 1.1], [-23.6, -4.8, 1.1], [27.6, -8, 1.15], [-2.4, -23.4, 1.2], [12.6, 8.8, 1.0]], fern: [], broad: [] };
  for (const [a, b] of [[-7.6, -2.6], [-6.4, -4], [-3.6, -4.4], [0, -4.5], [3.6, -4.3], [6.6, -3.9], [7.8, -2.4], [-7.9, 0.2], [8, 0.4]]) near[Math.abs(a) > 5 ? 'broad' : 'fern'].push([fx + a, fz + b, 0.8 + R() * 0.35]);
  for (let i = 0; i < 900 && near.fern.length + near.broad.length < 90; i++) { const x = -34 + R() * 68, z = -32 + R() * 42; if (!inZone(x, z, 1.25) && Object.values(ZONES).every(p => segDist(x, z, [0, 0], p) > 1.9)) near[i % 2 ? 'fern' : 'broad'].push([x, z, 0.55 + R() * 0.5]); }
  for (const k of ['bamboo', 'palm']) g.add(scatter(plantGeo[k](), stiff, near[k], { shadow: true, tint: 0.08 }));
  for (const k of ['banana', 'fern', 'broad']) g.add(scatter(plantGeo[k](), leafy, near[k], { shadow: true, tint: 0.1 }));
  const tufts = [], fl = []; for (let i = 0; i < 3000 && tufts.length < 520; i++) { const x = -34 + R() * 68, z = -30 + R() * 49; if (inZone(x, z, 1.02) || Object.values(ZONES).some(p => segDist(x, z, [0, 0], p) < 1.5) || Math.abs(z - 13.4) < 3) continue; (i % 5 ? tufts : fl).push([x, z, 0.7 + R() * 0.8]); }
  const gr = scatter(plantGeo.grass(), leafy, tufts, { tint: 0.14 }); gr.userData.small = true; g.add(gr);
  const crops = []; for (let x = -45; x < 45; x += 1.05) for (let z = 21.4; z < 40; z += 1.2) if (Math.abs((x + 100) % 9 - 4.5) < 3.9 && Math.abs((z - 20.5) % 6 - 3) < 2.5) crops.push([x + R() * 0.2, z + R() * 0.2, 0.75]);
  const cr = scatter(plantGeo.grass(), leafy, crops, { tint: 0.12 }); cr.userData.small = true; g.add(cr);
  const fb = new Builder(); fb.add(G.cyl(0.012, 0.012, 0.3, 4), 0x5a8a3a, { p: [0, 0.15, 0] }); for (let i = 0; i < 5; i++) fb.add(new THREE.OctahedronGeometry(0.055, 1), 0xffffff, { p: [Math.cos(i * 1.256) * 0.055, 0.31, Math.sin(i * 1.256) * 0.055], s: [1, 0.5, 1] }); fb.add(new THREE.OctahedronGeometry(0.035, 0), PAL.yellow, { p: [0, 0.33, 0] });
  const fm = scatter(strip(fb), leafy, fl), fc = [0xffc9a8, 0xfff6d8, 0xff9f80, 0xffe07a].map(c => new THREE.Color(c)); fl.forEach((_, i) => fm.setColorAt(i, fc[i % 4])); fm.userData.small = true; g.add(fm);
  return g;
}

/* the little things that tell each place apart */
function dressing() {
  const b = new Builder(), at = (id, x, z) => [ZONES[id][0] + x, 0, ZONES[id][1] + z], add = (geo, c, [x, , z], y, o = {}) => b.add(geo, c, { ...o, p: [x, height(x, z) + y, z] });
  /* farm: bamboo fence and straw */
  for (let i = 0; i <= 14; i++) add(G.cyl(0.06, 0.07, 1.1, 7), i % 2 ? PAL.bamboo : PAL.bambooDark, at('farm', -7.4 + i * 1.06, -4.1), 0.5); for (const y of [0.45, 0.85]) add(G.cyl(0.045, 0.045, 15, 7), PAL.bambooLight, at('farm', 0, -4.02), y, { r: [0, 0, Math.PI / 2] });
  for (const [x, s] of [[6.6, 1], [7.6, 0.7]]) add(G.lathe([[0.95 * s, 0], [1.0 * s, 0.5 * s], [0.6 * s, 1.2 * s], [0.08, 1.6 * s]], 14), 0xc99a45, at('farm', x, -3.2), 0, { top: 0xf0cf78 });
  /* home: water jars and firewood */
  for (const [x, z, s] of [[-7, -2.9, 1], [-7.7, -2.2, 0.75]]) add(G.lathe([[0.2 * s, 0], [0.46 * s, 0.3 * s], [0.4 * s, 0.7 * s], [0.22 * s, 0.85 * s], [0.28 * s, 0.95 * s]], 16), 0xa8583a, at('home', x, z), 0, { top: 0xd08a5a }); for (let i = 0; i < 9; i++) add(G.cyl(0.11, 0.11, 1.0, 7), i % 2 ? 0x9a6a3c : 0xb98a52, at('home', 7.2 + (i % 3) * 0.23 - (i / 3 | 0) * 0.0, -2.9), 0.12 + (i / 3 | 0) * 0.21, { r: [Math.PI / 2, 0, 0] });
  /* forest: stones and red-capped mushrooms */
  for (const [x, z, r] of [[-7.4, 1.6, 0.7], [7.7, -1.2, 0.8], [-8.3, 0.9, 0.45], [8.5, 1.6, 0.5]]) add(G.rock(1, r * 10, 2), PAL.stoneDark, at('forest', x, z), r * 0.25, { s: [r * 1.1, r * 0.8, r], top: PAL.stoneLight, flat: true }); for (const [x, z, s] of [[-6.9, 2.4, 1], [-6.5, 2.7, 0.7], [7.3, 0.1, 0.9]]) { add(G.cyl(0.06 * s, 0.09 * s, 0.3 * s, 8), 0xf6e6c2, at('forest', x, z), 0.15 * s); add(new THREE.SphereGeometry(0.23 * s, 14, 8, 0, 6.3, 0, 1.6), 0xd9503c, at('forest', x, z), 0.26 * s, { top: 0xf08a5a }); }
  /* school: flag pole; road: signpost */
  add(G.cyl(0.05, 0.07, 5, 8), 0xf0e2c0, at('school', 7.6, -3.7), 2.5);
  add(G.cyl(0.06, 0.08, 2.0, 7), PAL.barkDark, at('road', 6.4, -3.7), 1.0); add(G.slab([[-0.7, -0.2], [0.5, -0.2], [0.8, 0], [0.5, 0.2], [-0.7, 0.2]], 0.09), PAL.barkLight, at('road', 6.5, -3.62), 1.65); add(G.slab([[0.7, -0.2], [-0.5, -0.2], [-0.8, 0], [-0.5, 0.2], [0.7, 0.2]], 0.09), 0xe0a83c, at('road', 6.3, -3.6), 1.2);
  return b.build({ outline: 0.016, material: toonVC2 });
}

export function buildWorld(scene) {
  const w = new THREE.Group(), ticks = []; scene.fog = new THREE.Fog(0xf8dfb6, 20, 90); scene.background = new THREE.Color(0xf8dfb6);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float h; void main(){ vec3 c=mix(vec3(1.,.87,.66),vec3(.98,.76,.55),smoothstep(-.02,.1,h)); c=mix(c,vec3(.52,.76,.86),smoothstep(.08,.42,h)); gl_FragColor=vec4(c,1.); }' })); sky.raycast = () => {}; w.add(sky);
  w.add(new THREE.HemisphereLight(0xfff0dc, 0xb08a50, 1.7)); const sun = new THREE.DirectionalLight(0xffd59a, 2.75), off = new THREE.Vector3(-13, 14, 9); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 15, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; w.add(sun, sun.target);
  const light = (x, z) => { sun.target.position.set(x, 0, z); sun.position.copy(sun.target.position).add(off); }; light(0, 0);
  const rooms = furnish(); w.add(terrain(), greenery(), dressing(), rooms); const cl = clouds(); w.add(cl); ticks.push(cl.userData.tick);
  const put = (o, x, z, ry = 0, s = 1) => { o.position.set(x, height(x, z), z); o.rotation.y = ry; o.scale.setScalar(s); w.add(o); if (o.userData.tick) ticks.push(o.userData.tick); return o; }, Z = (id, x, z) => [ZONES[id][0] + x, ZONES[id][1] + z];
  put(hut({ w: 3.4, d: 2.4, h: 1.5, stilt: 0.9, roof: 'zinc' }), ...Z('farm', -1.5, -7), 0.12, 1.05); put(hut({ w: 4.4, d: 2.8, h: 1.7, stilt: 1.0 }), ...Z('home', 0, -7), 0, 1.15); put(laundry(), ...Z('home', 6.2, -4.4), -0.1, 1.2);
  put(hut({ w: 6, d: 2.8, h: 1.7, stilt: 0.7, roof: 'zinc' }), ...Z('school', 1.6, -7.2), -0.04, 1.1); put(hut({ w: 3, d: 2.2, h: 1.4, stilt: 0.8 }), -7.2, 4.6, 0.5, 0.9);
  [[-30, -14, 0.5, 'thatch'], [31, -15, -0.5, 'zinc'], [-1.5, -31, 0, 'thatch'], [-24, -27, 0.3, 'zinc'], [22, -27, -0.3, 'thatch']].forEach(([x, z, r, roof]) => put(hut({ w: 2.8, d: 2.1, h: 1.35, stilt: 1.1, roof, porch: false, ladder: false }), x, z, r, 1.15));
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8, 8, 2).translate(0.65, 0, 0), toon(0xe5663c, { side: THREE.DoubleSide })); flag.position.set(ZONES.school[0] + 7.65, 4.5, ZONES.school[1] - 3.7); w.add(flag); const fp = flag.geometry.attributes.position; ticks.push((t) => { for (let i = 0; i < fp.count; i++) fp.setZ(i, Math.sin(fp.getX(i) * 4 - t * 5) * 0.12 * fp.getX(i)); fp.needsUpdate = true; });
  const fire = put(campfire(), 0, -2.4, 0.3, 1.1); put(basket(0.34, 0.36), -2.4, -2.9); put(basket(0.26, 0.5), -1.9, -3.4, 1);
  const smoke = canvasTex(64, 64, (x) => { const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }), puffs = Array.from({ length: 6 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smoke, transparent: true, depthWrite: false })); s.raycast = () => {}; w.add(s); return s; });
  ticks.push((t) => puffs.forEach((s, i) => { const k = (t * 0.16 + i / 6) % 1; s.position.set(fire.position.x + 0.5 * k * Math.sin(i + t * 0.3), 0.9 + k * 3.6, fire.position.z); s.scale.setScalar(0.4 + k * 1.3); s.material.opacity = 0.34 * Math.sin(k * 3.14); }));
  /* butterflies keep the child company */
  const wing = new THREE.CircleGeometry(0.09, 8); wing.scale(1, 1.3, 1); wing.translate(0.09, 0, 0); const focus = new THREE.Vector3(), flies = [0xffc23a, 0xff8a5a, 0xffffff].map((c, i) => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }), a = new THREE.Mesh(wing, m), b = new THREE.Mesh(wing, m); b.scale.x = -1; g.add(a, b); g.rotation.x = -1; w.add(g); return { g, a, b, i }; });
  ticks.push((t) => flies.forEach(({ g, a, b, i }) => { g.position.set(focus.x + [-5, 5.6, 0.5][i] + Math.sin(t * 0.4 + i * 2) * 1.6, 1.3 + Math.sin(t * 0.9 + i) * 0.4, focus.z + [-2.4, -1, -4][i] + Math.cos(t * 0.33 + i) * 1.1); g.rotation.y = t * 0.4 + i; const f = Math.abs(Math.sin(t * 11 + i)); a.rotation.y = -f * 1.2; b.rotation.y = f * 1.2; }));
  scene.add(w);
  return { sun, road: rooms.userData.road, light: (x, z) => { focus.set(x, 0, z); light(x, z); }, lite: () => w.traverse(o => { if (o.userData.small) o.visible = false; }), far: (d) => { scene.fog.near = d + 9; scene.fog.far = d * 1.25 + 72; }, tick: (t, dt) => { clock.value = t; ticks.forEach(f => f(t, dt)); } };
}

/* kancil, the clever mousedeer: the child's guide */
export function makeKancil() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); const F = 0xc27a3c, D = 0x8f5328, W = 0xfff0d6, I = 0x2a1810, b = new Builder(), o = (c, p, s, r) => b.add(G.ball(1, 30), c, { p, s, r });
  o(F, [0, 0.6, -0.08], [0.25, 0.25, 0.4]); o(W, [0, 0.47, -0.04], [0.19, 0.17, 0.33]); o(W, [0, 0.72, -0.48], [0.06, 0.1, 0.06]); o(D, [0, 0.77, -0.46], [0.06, 0.09, 0.05]); b.add(G.capsule(0.12, 0.2), F, { p: [0, 0.82, 0.27], r: [0.5, 0, 0] }); o(W, [0, 0.74, 0.37], [0.085, 0.16, 0.05], [0.45, 0, 0]); body.add(b.build({ outline: 0.012 }));
  const head = new THREE.Group(); head.position.set(0, 1.02, 0.36); const h = new Builder(), q = (c, p, s, r) => h.add(G.ball(1, 18), c, { p, s, r });
  q(F, [0, 0.1, 0], [0.23, 0.21, 0.23]); q(W, [0, 0.03, 0.2], [0.13, 0.1, 0.16]); q(I, [0, 0.075, 0.35], [0.055, 0.04, 0.03]); for (const s of [-1, 1]) { q(F, [s * 0.2, 0.31, -0.06], [0.085, 0.17, 0.05], [0, 0, -s * 0.5]); q(0xf0a58a, [s * 0.202, 0.3, -0.025], [0.05, 0.12, 0.035], [0, 0, -s * 0.5]); q(I, [s * 0.135, 0.13, 0.155], [0.062, 0.078, 0.05]); q(0xffffff, [s * 0.125, 0.163, 0.202], [0.02, 0.024, 0.012]); q(0xf09a7a, [s * 0.165, 0.03, 0.14], [0.04, 0.025, 0.03]); } const hm = h.build({ outline: 0.007 }); hm.receiveShadow = false; head.add(hm); body.add(head);
  const legs = [[-0.086, 0.17], [0.086, 0.17], [-0.086, -0.26], [0.086, -0.26]].map(([x, z]) => { const l = new Builder(); l.add(G.cyl(0.05, 0.034, 0.42, 8), F, { p: [0, -0.2, 0] }); l.add(G.cyl(0.04, 0.05, 0.08, 8), I, { p: [0, -0.42, 0.01] }); const g = new THREE.Group(); g.add(l.build({ outline: 0.009 })); g.position.set(x, 0.46, z); body.add(g); return g; });
  root.scale.setScalar(1.25); root.userData = { run: false, hop: 0, tick(t, dt) { const u = root.userData, k = Math.min(1, dt * 14), s = Math.sin(t * 16); legs.forEach((l, i) => { const a = u.run ? s * (i % 3 ? -0.8 : 0.8) : 0; l.rotation.x += (a - l.rotation.x) * k; }); u.hop = Math.max(0, u.hop - dt); body.position.y = u.run ? Math.abs(Math.cos(t * 16)) * 0.09 : u.hop ? Math.abs(Math.sin(t * 8)) * 0.35 : 0; head.rotation.x = Math.sin(t * 1.7) * 0.06; head.rotation.z = Math.sin(t * 0.9) * 0.1; } };
  root.traverse(m => { if (m.userData.hull) m.castShadow = true; }); return softEdge(root, 1.3);
}
