/* places.js — where each thing lives, and the furniture that makes it make sense.
   x, z from the middle of the place; y = how high; s = size; front = the child stops in front of it. */
import * as THREE from 'three';
import { PAL, G, Builder, toonVC2, toon } from './art.js';
import { ZONES, height } from './land.js';
const T = (x, z, s, o = {}) => ({ x, z, s, y: 0, turn: 0, ...o }), F = (x, y, z, s, o = {}) => ({ x, y, z, s, turn: 0, front: true, ...o });
export const HOMES = {
  /* farm */
  mud: T(-3.5, -0.85, 2.0), tub: T(0.1, -0.9, 1.25), pig: T(-3.9, -2.4, 1.6), hen: T(-1.3, -2.9, 1.25, { y: 0.24 }), cat: F(1.25, 0.72, -2.95, 1.25), hat: F(3.75, 1.62, -2.9, 1.05), dog: T(-3.8, 1.3, 1.5, { turn: 0.35 }), yam: T(3.9, -0.5, 1.15, { y: 0.2 }), rat: T(3.0, 1.9, 0.95, { turn: 0.2 }),
  /* home */
  pot: F(-3.3, 0.5, -2.5, 1.1), pan: F(-5.1, 0.42, -1.5, 1.15), cup: F(-0.85, 0.78, -3.0, 0.8), jug: F(0.65, 0.78, -3.0, 1.0), tin: T(-2.6, 1.7, 0.75, { turn: 0.3 }), fan: T(2.15, -1.5, 1.7), rug: T(-0.4, -0.7, 2.2), bed: T(4.0, -2.2, 2.1), mop: T(3.7, 1.2, 1.6), bin: T(-3.9, 1.2, 1.4),
  /* forest */
  cub: T(-3.0, -0.6, 1.7), bat: F(-2.55, 1.5, -2.8, 1.3, { fly: 0.12 }), web: F(0.3, 0.75, -3.1, 1.7), bug: F(2.7, 0.62, -2.8, 1.05), log: T(4.1, -0.7, 1.8), rod: T(-4.5, 1.9, 1.7, { turn: 2.9 }), net: T(3.1, 1.8, 1.5),
  /* school */
  ten: F(-2.9, 0.95, -3.45, 1.2), map: F(0.2, 0.75, -3.3, 1.5), cap: F(-0.95, 1.3, -3.2, 0.85), bag: F(2.7, 0.72, -2.8, 1.15), pen: F(4.2, 0.72, -2.8, 0.95), pad: F(3.6, 0.44, 0.7, 1.0), pin: F(-5.35, 1.0, -1.9, 0.85), kid: T(-3.9, 0.3, 1.4),
  /* road */
  car: T(0.3, -0.5, 2.0), bus: T(-3.2, -1.2, 2.5), van: T(3.3, 0.9, 2.2), mum: T(-0.9, -3.1, 1.75), dad: T(0.7, -3.1, 1.8), hut: T(4.5, -3.0, 2.3), jet: F(-3.6, 1.75, -3.2, 1.9, { fly: 0.1 }), sun: F(2.45, 1.1, -3.5, 1.45, { fly: 0.08 }),
};

export function furnish() {
  const g = new THREE.Group(); let b = new Builder(); const P = (id, x, y, z) => [ZONES[id][0] + x, height(ZONES[id][0] + x, ZONES[id][1] + z) + y, ZONES[id][1] + z];
  let id = 'farm'; const add = (geo, c, x, y, z, o = {}) => b.add(geo, c, { ...o, p: P(id, x, y, z) });
  const table = (x, z, w, d, h, c = 0xb9803f) => { add(G.rbox(w, 0.12, d, 0.04), c, x, h - 0.06, z, { top: 0xdca765 }); for (const i of [-1, 1]) for (const j of [-1, 1]) add(G.cyl(0.055, 0.065, h - 0.1, 7), PAL.bambooDark, x + i * (w / 2 - 0.15), (h - 0.1) / 2, z + j * (d / 2 - 0.13)); add(G.cyl(0.04, 0.04, w - 0.3, 6), PAL.bamboo, x, h * 0.4, z + d / 2 - 0.13, { r: [0, 0, Math.PI / 2] }); };
  const leafy = (x, z, s = 1, n = 6) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283; add(G.ball(0.2 * s, 8), [PAL.leaf, PAL.leafLight, PAL.leafDark][i % 3], x + Math.cos(a) * 0.17 * s, 0.13 * s, z + Math.sin(a) * 0.17 * s, { s: [1, 0.35, 0.6], r: [0, -a, 0.6] }); } };
  const pool = (x, z, rx, rz, c, c2) => { add(G.cyl(1, 1, 0.04, 30), c, x, 0.03, z, { s: [rx, 1, rz] }); add(G.cyl(1, 1, 0.04, 30), c2, x, 0.045, z, { s: [rx * 0.86, 1, rz * 0.82] }); };

  /* FARM: mud for the pig, nest for the hen, straw for the cat, scarecrow for the hat, garden for the yam, rice for the rat, bowl for the dog */
  add(G.lathe([[0.45, 0], [0.72, 0.08], [0.78, 0.26], [0.55, 0.2], [0, 0.17]], 18), 0xc99a45, -1.3, 0, -2.9, { top: 0xf0cf78 }); for (let i = 0; i < 14; i++) { const a = i * 0.45; add(G.cyl(0.015, 0.015, 0.4, 4), 0xf3d68a, -1.3 + Math.cos(a) * 0.72, 0.2, -2.9 + Math.sin(a) * 0.72, { r: [1.2, -a, 0.6] }); }
  add(G.rbox(1.45, 0.7, 0.9, 0.1), 0xe0b455, 1.25, 0.36, -2.95, { top: 0xf5d88a }); for (const s of [-0.35, 0.35]) add(G.box(0.06, 0.74, 0.94), 0x9a6a34, 1.25 + s, 0.36, -2.95);
  add(G.cyl(0.055, 0.07, 1.9, 7), PAL.barkDark, 3.75, 0.8, -3.0); add(G.cyl(0.045, 0.045, 1.7, 7), PAL.barkDark, 3.75, 1.02, -3.0, { r: [0, 0, Math.PI / 2] }); add(G.cyl(0.24, 0.4, 0.75, 10), 0xc9553c, 3.75, 0.85, -3.0); for (const s of [-1, 1]) { add(G.cyl(0.14, 0.17, 0.6, 9), 0xc9553c, 3.75 + s * 0.45, 1.02, -3.0, { r: [0, 0, s * Math.PI / 2] }); add(G.cone(0.13, 0.28, 7), 0xf0cf78, 3.75 + s * 0.85, 1.02, -3.0, { r: [0, 0, s * Math.PI / 2] }); } add(G.ball(0.3, 16), 0xf0d9a4, 3.75, 1.46, -2.97); for (const s of [-1, 1]) add(G.ball(0.04, 8), PAL.outline, 3.75 + s * 0.1, 1.49, -2.68); add(G.tube([[-0.1, 0.03, 0], [0, -0.03, 0.02], [0.1, 0.03, 0]], 0.014, 8), PAL.outline, 3.75, 1.37, -2.68);
  for (const z of [-0.9, -0.1]) { add(G.capsule(0.3, 2.2), 0x8a5a36, 4.1, 0.0, z, { r: [0, 0, Math.PI / 2], s: [1, 1, 1] }); } for (const [x, z] of [[2.9, -0.95], [5.2, -0.95], [5.3, -0.05], [2.8, -0.05]]) leafy(x, z, 1.1);
  add(G.lathe([[0.36, 0], [0.5, 0.2], [0.47, 0.55], [0.24, 0.78], [0.32, 0.95]], 14), 0xd9bd86, 4.1, 0, 1.75, { top: 0xefdcae }); for (let i = 0; i < 12; i++) add(G.ball(0.045, 6), 0xfffaf0, 3.5 + (i % 4) * 0.09, 0.05, 2.0 + (i / 4 | 0) * 0.09);
  add(G.lathe([[0.34, 0], [0.4, 0.18], [0.32, 0.18], [0.3, 0.08], [0, 0.08]], 16), 0x4f93b8, -2.6, 0, 1.9); add(G.ball(0.26, 10), 0x9a5a30, -2.6, 0.12, 1.9, { s: [1, 0.35, 1] });

  /* HOME: cooking fire, kitchen table, mat and roof for the bed, bucket for the mop, rubbish by the bin */
  id = 'home'; for (const [X, Z, k] of [[-3.3, -2.5, 1], [-5.1, -1.5, 0.84]]) { for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.52; add(G.rock(0.3 * k, i + 3, 1), PAL.stoneDark, X + Math.cos(a) * 0.45, 0.2 * k, Z + Math.sin(a) * 0.45, { top: PAL.stoneLight, flat: true }); } for (let i = 0; i < 4; i++) add(G.cyl(0.06, 0.07, 1.2 * k, 7), 0x7a4f2a, X, 0.1, Z, { r: [Math.PI / 2, i * 0.8, 0] }); for (const [x, h, c] of [[-0.15, 0.5, 0xff8a2a], [0.17, 0.42, 0xffb02e], [0, 0.36, 0xfff0a0]]) add(G.cone(0.13, h * k, 7), c, X + x, h * k / 2 + 0.05, Z + 0.27); }
  table(-0.1, -3.05, 3.0, 0.95, 0.78);
  add(G.box(2.7, 0.04, 1.7), 0xe3b860, 4.0, 0.03, -2.1); for (let i = 0; i < 6; i++) add(G.box(0.12, 0.05, 1.72), 0xc9694a, 2.85 + i * 0.46, 0.035, -2.1); for (const x of [2.75, 5.25]) add(G.cyl(0.06, 0.07, 2.3, 7), PAL.bambooDark, x, 1.1, -3.1); add(G.rbox(3.1, 0.1, 1.1, 0.04), 0xc8a262, 4.0, 2.25, -3.0, { r: [0.25, 0, 0], top: 0xe6c988 });
  add(G.lathe([[0.3, 0], [0.4, 0.55], [0.35, 0.55], [0.28, 0.1], [0, 0.1]], 16), 0x3f88c5, 4.9, 0, 1.3); add(G.cyl(0.36, 0.36, 0.03, 16), 0xd6f3f5, 4.9, 0.48, 1.3); pool(3.9, 1.7, 0.85, 0.36, 0xa9d8dc, 0xc9ecee);
  for (const [x, z, c] of [[-3.1, 2.05, 0xe0a83c], [-4.9, 1.9, 0xc9694a]]) add(G.rock(0.14, x * 3, 0), c, x, 0.1, z, { flat: true });

  /* FOREST: a branch for the bat, two trunks for the web, a big leaf for the bug, a pond for the rod and net */
  id = 'forest'; const trunk = (x, z, h, r) => { add(G.cyl(r * 0.8, r, h, 9), 0x8a6a48, x, h / 2, z, { top: 0xb08c60 }); for (let i = 0; i < 4; i++) add(G.cone(r * 0.6, 0.6, 5), 0x7a5c3e, x + Math.cos(i * 1.57) * r * 0.9, 0.22, z + Math.sin(i * 1.57) * r * 0.9); };
  trunk(-3.9, -3.2, 5.2, 0.32); add(G.tube([[-3.9, 2.0, 0], [-3.2, 2.7, 0.1], [-2.3, 2.85, 0.2], [-1.6, 2.75, 0.2]], 0.1, 14), 0x8a6a48, 0, 0, -3.2); for (const x of [-1.7, -2.3, -3.0]) for (let i = 0; i < 4; i++) add(G.ball(0.26, 8), i % 2 ? PAL.leaf : PAL.leafDark, x + (i - 1.5) * 0.17, 2.9 + (i % 2) * 0.12, -3.0, { s: [1, 0.45, 0.7], r: [0, 0, (i - 1.5) * 0.4] });
  trunk(-0.75, -3.25, 4.6, 0.2); trunk(1.35, -3.25, 4.6, 0.2);
  add(G.cyl(0.05, 0.07, 0.6, 7), PAL.leafDark, 2.7, 0.3, -2.8); add(G.ball(0.85, 18), PAL.leafLight, 2.7, 0.56, -2.75, { s: [1.05, 0.1, 0.78] }); add(G.ball(0.7, 14), PAL.leaf, 3.55, 0.36, -3.15, { s: [1, 0.12, 0.7], r: [0, 0, -0.25] }); add(G.ball(0.7, 14), PAL.leaf, 1.95, 0.3, -3.1, { s: [1, 0.12, 0.7], r: [0, 0, 0.25] });
  pool(-5.6, 2.3, 1.5, 0.95, 0x9a8a60, 0x4fb3b8); pool(4.6, 2.2, 1.5, 0.85, 0x9a8a60, 0x4fb3b8); for (const [x, z] of [[-6.2, 2.5], [5.2, 2.4], [4.5, 1.9]]) add(G.cyl(0.2, 0.2, 0.04, 12), PAL.leafLight, x, 0.08, z); for (const [x, z] of [[-6.6, 1.5], [5.9, 1.5]]) for (let i = 0; i < 4; i++) { add(G.cyl(0.02, 0.025, 1.0, 5), PAL.leafDark, x + i * 0.12, 0.5, z, { r: [0, 0, (i - 1.5) * 0.12] }); add(G.capsule(0.05, 0.16), 0x7a4a24, x + i * 0.12 - (i - 1.5) * 0.06, 0.95, z); }

  /* SCHOOL: blackboard, map stand, desk, and a low bench */
  id = 'school'; add(G.rbox(3.1, 1.75, 0.14, 0.05), 0x8f5d2a, -2.9, 1.55, -3.85); add(G.box(2.8, 1.45, 0.1), 0x2f5f4a, -2.9, 1.55, -3.78); add(G.box(2.6, 0.07, 0.24), 0xb9803f, -2.9, 0.82, -3.6); for (const s of [-1.3, 1.3]) add(G.cyl(0.06, 0.07, 1.4, 7), PAL.bambooDark, -2.9 + s, 0.6, -3.9);
  for (const s of [-1, 1]) add(G.cyl(0.05, 0.06, 2.1, 7), PAL.bambooDark, 0.2 + s * 0.9, 1.0, -3.45); add(G.cyl(0.05, 0.05, 2.0, 7), PAL.bamboo, 0.2, 2.02, -3.45, { r: [0, 0, Math.PI / 2] }); add(G.cyl(0.05, 0.05, 2.0, 7), PAL.bamboo, 0.2, 0.72, -3.4, { r: [0, 0, Math.PI / 2] });
  add(G.cyl(0.05, 0.07, 1.3, 7), PAL.bambooDark, -0.95, 0.65, -3.25); add(G.ball(0.2, 12), PAL.bamboo, -0.95, 1.28, -3.25); table(3.45, -2.85, 3.3, 0.95, 0.72); table(3.6, 0.65, 1.7, 0.85, 0.42, 0xa9702f); add(G.rbox(0.9, 0.05, 0.9, 0.02), 0xc9694a, 3.6, 0.42, 0.65); for (const s of [-1, 1]) add(G.cyl(0.05, 0.06, 2.0, 7), PAL.bambooDark, -5.35 + s * 0.55, 0.95, -2.15); add(G.rbox(1.4, 1.1, 0.1, 0.04), 0x8f5d2a, -5.35, 1.4, -2.1); add(G.box(1.24, 0.94, 0.1), 0xdca765, -5.35, 1.4, -2.07); add(G.box(0.4, 0.3, 0.02), 0xfffaf0, -5.65, 1.62, -2.0); add(G.box(0.34, 0.4, 0.02), 0xbfe3ea, -5.0, 1.2, -2.0);
  add(G.ball(0.24, 16), 0xf5c63c, -2.9, 0.24, 0.9); add(G.torus(0.24, 0.02, 20), 0xd9503c, -2.9, 0.24, 0.9, { r: [0.4, 0.3, 0] });

  /* ROAD: bus stop for mum and dad, a garden round the hut, clouds for the jet and the sun */
  g.add(b.build({ outline: 0.014, material: toonVC2 })); b = new Builder(); const road = g.userData.road = new THREE.Group(); g.add(road);
  id = 'road'; add(G.rbox(3.3, 0.14, 0.55, 0.05), PAL.barkLight, 0, 0.5, -3.95); for (const s of [-1, 1]) { add(G.cyl(0.06, 0.07, 2.5, 7), PAL.bambooDark, s * 1.65, 1.2, -4.2); add(G.box(0.12, 0.45, 0.45), PAL.barkDark, s * 1.2, 0.22, -3.95); } add(G.rbox(3.8, 0.12, 1.3, 0.05), 0xc9694a, 0, 2.5, -4.1, { r: [0.14, 0, 0] });
  add(G.cyl(0.045, 0.055, 1.7, 7), 0xf0e2c0, -1.95, 0.85, -2.5); add(G.rbox(0.62, 0.62, 0.07, 0.05), 0x3f88c5, -1.95, 1.75, -2.5); add(G.rbox(0.38, 0.22, 0.06, 0.04), 0xffd84a, -1.95, 1.78, -2.45); for (const s of [-1, 1]) add(G.ball(0.05, 8), 0xfffaf0, -1.95 + s * 0.1, 1.64, -2.45, { s: [1, 1, 0.5] });
  for (let i = 0; i < 6; i++) add(G.ball(0.09, 8), [0xffc23a, 0xff8a5a, 0xf6b3c0][i % 3], 3.35 + (i > 2 ? 1.6 : 0) + (i % 3) * 0.28, 0.16, -2.1);
  road.add(b.build({ outline: 0.014, material: toonVC2 }));
  const c = new Builder(); for (const [x, y, z, s] of [[-3.7, 1.55, -3.9, 1], [2.6, 1.0, -3.95, 0.8]]) for (const [i, r] of [[-0.75, 0.32], [-0.3, 0.48], [0.25, 0.42], [0.75, 0.28]]) c.add(G.ball(r * s, 14), 0xffffff, { p: P('road', x + i * s, y, z), s: [1, 0.7, 0.6] }); const cm = c.build({ outline: 0, shadow: false, material: toon(0xffffff, { vertexColors: true, transparent: true, opacity: 0.92 }) }); road.add(cm); return g;
}
