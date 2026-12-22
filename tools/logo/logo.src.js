/* Draws the logo (#wide) and app icon (#icon) from the game's own 3D kancil. See make.sh */
import * as THREE from 'three';
import { makeKancil } from '../../src/world.js';
import { clock } from '../../src/land.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 900, INK = '#3a2413';
const NS = document.body; NS.style.cssText = `margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden`;
const layer = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0'; d.innerHTML = html; NS.append(d); return d; };
const defs = `<defs>
 ${[['r', '#ff9d70', '#cf4a26'], ['o', '#ffc56b', '#f0702a'], ['y', '#fff08a', '#f7a823'], ['g', '#cdf07a', '#4f9f35'], ['t', '#9ff3e6', '#1b9aa8'], ['w', '#ffffff', '#ffe9b8'], ['lf', '#a9d957', '#3f8436'], ['wd', '#dba55f', '#a86a2e'], ['sky', '#ffe9a6', '#f98f4c'], ['pg', '#fffdf3', '#ffe8b9']].map(([i, a, b]) => `<linearGradient id="${i}" x2="0" y2="1"><stop offset=".12" stop-color="${a}"/><stop offset=".88" stop-color="${b}"/></linearGradient>`).join('')}</defs>`;
const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="font-family:Baloo;font-weight:800;overflow:visible">${defs}${s}</svg>`;
/* chunky letter: thick shadow side, dark rim, cream rim, coloured face with shine */
let clip = 0; const glyph = (ch, x, y, size, r, fill) => { const t = (o) => `<text x="0" y="0" font-size="${size}" text-anchor="middle" ${o}>${ch}</text>`, k = size / 430, id = 'c' + clip++; return { back: `<g transform="translate(${x} ${y}) rotate(${r})"><g transform="translate(0 ${26 * k})">${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>`, front: `<g transform="translate(${x} ${y}) rotate(${r})">${t(`fill="#fff6da" stroke="#fff6da" stroke-width="${46 * k}" stroke-linejoin="round"`)}${t(`fill="${INK}" stroke="${INK}" stroke-width="${16 * k}" stroke-linejoin="round"`)}${t(`fill="url(#${fill})"`)}<clipPath id="${id}">${t('')}</clipPath><g clip-path="url(#${id})"><ellipse cx="${-size * 0.06}" cy="${-size * 0.62}" rx="${size * 0.42}" ry="${size * 0.26}" fill="#fff" opacity=".36"/></g></g>` }; };
/* lay the letters out by their real widths: [letter, colour, tilt, lift] */
const word = (list, x, base, size, gap) => { const m = document.createElement('canvas').getContext('2d'); m.font = `800 ${size}px Baloo`; return list.map(([ch, fill, r, up]) => { const w = m.measureText(ch).width, g = glyph(ch, x + w / 2, base - up, size, r, fill); x += w + gap; return g; }); };
/* open book with two pictures and no letters */
const book = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"><path d="M0 34C-90-14-220-20-322 12V250C-220 218-90 224 0 270 90 224 220 218 322 250V12C220-20 90-14 0 34Z" fill="#cf4a26"/><path d="M0 22C-84-34-196-40-292-14V212C-196 186-84 192 0 240 84 192 196 186 292 212V-14C196-40 84-34 0 22Z" fill="url(#pg)"/><path d="M0 22V240" fill="none"/><g stroke-width="10"><circle cx="-226" cy="52" r="26" fill="#f6a92c"/><path d="M-138 164V112" fill="none" stroke-width="30"/><path d="M-138 164V112" fill="none" stroke="#8a5426" stroke-width="12"/><path d="M-138 126C-206 132-212 74-176 62-174 18-104 16-100 60-60 74-70 130-138 126Z" fill="#6fb648"/><path d="M-246 176Q-150 158-52 192" fill="none"/></g><g stroke-width="10" transform="translate(0 -10)"><path d="M92 192V150M204 192V150" fill="none"/><path d="M82 92H214V156H82Z" fill="#e0b86f"/><path d="M132 156V112H164V156Z" fill="#6b3f1d"/><path d="M52 98L98 34H198L244 98Z" fill="#f6a92c"/></g></g>`;

function three(draw, cam, at = [0, 0, 0]) {
  const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;filter:' + [[3, 0], [-3, 0], [0, 3], [0, -3]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${INK})`).join(' '); NS.append(c); const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H);
  const s = new THREE.Scene(); s.add(new THREE.HemisphereLight(0xfff6e6, 0xb09a60, 1.9)); const d = new THREE.DirectionalLight(0xfff0d0, 2.6); d.position.set(-3, 7, 6); s.add(d); const k = new THREE.PerspectiveCamera(20, W / H, 0.1, 60); k.position.set(...cam); k.lookAt(...at); clock.value = 0.35; draw(s); r.render(s, k);
}
const add = (s, o, p, r, z) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(z); s.add(o); };
const kancil = (headTurn) => { const k = makeKancil(); const [, head] = k.children[0].children; head.rotation.set(...headTurn); return k; };
document.fonts.load('800 40px Baloo').then(() => {
  if (icon) {
    three((s) => { add(s, kancil([0.04, 0, -0.07]), [-0.02, -4.2, 0], [0, 0, 0], 3.9); }, [0, 0.5, 15]);
    NS.lastChild.style.clipPath = 'inset(0 0 174px 0)'; /* the body stops behind the book */
    layer(svg(book(512, 675, 1.2)));
    NS.style.transformOrigin = '512px 583.5px'; NS.style.transform = 'translateY(-71.5px) scale(1.136)'; /* fill the canvas */
  } else {
    /* big letters, the kancil looks over them, and an arrow sign carries the rest of the name */
    const L = word([['K', 'r', -4, 0], ['a', 'o', 3, 2], ['m', 'y', -2, 6], ['p', 'g', 2, 8], ['u', 't', -3, 6], ['n', 'o', 3, 2], ['g', 'y', 4, 0]], 118, 560, 332, -3);
    three((s) => { add(s, kancil([0.05, -0.12, -0.08]), [1.75, -2.35, 0], [0, -0.12, 0], 2.95); }, [0, 0, 18]);
    NS.lastChild.style.clipPath = 'inset(0 0 430px 0)'; /* the body stops behind the letters */
    const sign = 'M150 640Q700 616 1290 632L1300 590 1500 742 1312 884 1302 846Q700 836 150 850 128 746 150 640Z';
    layer(svg(`<path d="${sign}" fill="${INK}" stroke="${INK}" stroke-width="34" transform="translate(0 14)" stroke-linejoin="round"/><path d="${sign}" fill="url(#wd)" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M176 668Q700 646 1312 664L1326 646 1440 736M200 816q80-6 170-6M1120 812q90 0 160 6" fill="none" stroke="#f3cf95" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>
      ${L.map(l => l.back).join('')}${L.map(l => l.front).join('')}
      ${[`fill="${INK}" stroke="${INK}" stroke-width="42" transform="translate(0 8)"`, `fill="url(#w)" stroke="${INK}" stroke-width="36" paint-order="stroke"`].map(o => `<text x="742" y="796" font-size="158" text-anchor="middle" letter-spacing="6" stroke-linejoin="round" ${o}>Word Explorer</text>`).join('')}`));
  }
  if (!icon) NS.style.transform = 'translateY(-4px) scale(.94)';
  document.title = 'ready';
});
