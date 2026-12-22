/* Draws the logo (#wide) and app icon (#icon) from the game's own 3D kancil and hut. See make.sh */
import * as THREE from 'three';
import { makeKancil } from '../../src/world.js';
import { hut } from '../../src/props.js';
import { clock } from '../../src/land.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 900, INK = '#3a2413';
const NS = document.body; NS.style.cssText = `margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden`;
const layer = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0'; d.innerHTML = html; NS.append(d); return d; };
const defs = `<defs>
 ${[['r', '#ff9d70', '#cf4a26'], ['o', '#ffc56b', '#f0702a'], ['y', '#fff08a', '#f7a823'], ['g', '#cdf07a', '#4f9f35'], ['t', '#9ff3e6', '#1b9aa8'], ['w', '#ffffff', '#ffe9b8'], ['lf', '#a9d957', '#3f8436'], ['wd', '#dba55f', '#a86a2e'], ['sky', '#ffe9a6', '#f98f4c'], ['pg', '#fffdf3', '#ffe8b9']].map(([i, a, b]) => `<linearGradient id="${i}" x2="0" y2="1"><stop offset=".12" stop-color="${a}"/><stop offset=".88" stop-color="${b}"/></linearGradient>`).join('')}</defs>`;
const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="font-family:Baloo;font-weight:800">${defs}${s}</svg>`;
const leaf = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C40-74 150-84 226-8 150 62 44 58 0 0Z" fill="url(#lf)" stroke="${INK}" stroke-width="${11 / s}" stroke-linejoin="round"/><path d="M14-1Q110-22 200-9M70-12l26-30M112-16l28-26M76-10l30 28M120-14l32 22" fill="none" stroke="#2f6a2d" stroke-width="6" stroke-linecap="round" opacity=".75"/></g>`;
const flower = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cx="0" cy="-37" rx="27" ry="35" fill="url(#y)" stroke="${INK}" stroke-width="9"/>`).join('')}<circle r="19" fill="#ee7d2a" stroke="${INK}" stroke-width="8"/></g>`;
/* chunky letter: thick shadow side, dark rim, cream rim, coloured face with shine */
let clip = 0; const glyph = (ch, x, y, size, r, fill) => { const t = (o) => `<text x="0" y="0" font-size="${size}" text-anchor="middle" ${o}>${ch}</text>`, k = size / 430, id = 'c' + clip++; return { back: `<g transform="translate(${x} ${y}) rotate(${r})"><g transform="translate(0 ${26 * k})">${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>`, front: `<g transform="translate(${x} ${y}) rotate(${r})">${t(`fill="#fff6da" stroke="#fff6da" stroke-width="${46 * k}" stroke-linejoin="round"`)}${t(`fill="${INK}" stroke="${INK}" stroke-width="${16 * k}" stroke-linejoin="round"`)}${t(`fill="url(#${fill})"`)}<clipPath id="${id}">${t('')}</clipPath><g clip-path="url(#${id})"><ellipse cx="${-size * 0.06}" cy="${-size * 0.62}" rx="${size * 0.42}" ry="${size * 0.26}" fill="#fff" opacity=".36"/></g></g>` }; };
/* lay the letters out by their real widths: [letter, colour, tilt, lift] */
const word = (list, x, base, size, gap) => { const m = document.createElement('canvas').getContext('2d'); m.font = `800 ${size}px Baloo`; return list.map(([ch, fill, r, up]) => { const w = m.measureText(ch).width, g = glyph(ch, x + w / 2, base - up, size, r, fill); x += w + gap; return g; }); };
/* open book: a letter page and a picture page */
const book = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"><path d="M0 34C-90-14-220-20-322 12V250C-220 218-90 224 0 270 90 224 220 218 322 250V12C220-20 90-14 0 34Z" fill="#cf4a26"/><path d="M0 22C-84-34-196-40-292-14V212C-196 186-84 192 0 240 84 192 196 186 292 212V-14C196-40 84-34 0 22Z" fill="url(#pg)"/><path d="M0 22V240" fill="none"/><text x="-148" y="158" font-size="215" text-anchor="middle" fill="#3a2010" stroke="none" transform="rotate(3 -148 100)">k</text><g stroke-width="10" transform="translate(0 -10)"><path d="M92 192V150M204 192V150" fill="none"/><path d="M82 92H214V156H82Z" fill="#e0b86f"/><path d="M132 156V112H164V156Z" fill="#6b3f1d"/><path d="M52 98L98 34H198L244 98Z" fill="#f6a92c"/></g></g>`;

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
    const L = word([['K', 'r', -5, 0], ['a', 'o', 3, 4], ['m', 'y', -2, 10], ['p', 'g', 2, 12], ['u', 't', -3, 10], ['n', 'o', 3, 4], ['g', 'y', 5, 0]], 196, 558, 304, -4);
    layer(svg(`${leaf(240, 380, -152, 0.92)}${leaf(250, 360, -112, 0.9)}${leaf(226, 450, 172, 0.8)}${leaf(1360, 670, 30, 0.85)}${leaf(1390, 650, -2, 0.75)}`));
    three((s) => { add(s, hut({ ladder: false }), [-1.55, -0.12, -1], [0.1, 0.45, 0], 0.55); }, [0, 0.4, 18]);
    const plank = 'M218 628Q800 586 1382 628 1404 720 1382 828 800 786 218 828 196 720 218 628Z';
    layer(svg(`<g transform="translate(26 4) rotate(-1.5 800 720)"><path d="M230 668l-104 26 48 62-48 66 126 6zM1370 668l104 26-48 62 48 66-126 6z" fill="#8a5426" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><path d="${plank}" fill="${INK}" stroke="${INK}" stroke-width="15" transform="translate(0 15)"/><path d="${plank}" fill="url(#wd)" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><path d="M240 654Q800 612 1360 654M262 740q60-10 110-8M1230 770q70 0 130 10" fill="none" stroke="#f3cf95" stroke-width="7" stroke-linecap="round" opacity=".7"/></g>
      ${L.map(l => l.back).join('')}${L.map(l => l.front).join('')}
      <g transform="translate(26 4) rotate(-1.5 800 720)">${[`fill="${INK}" stroke="${INK}" stroke-width="30" transform="translate(0 8)"`, `fill="url(#w)" stroke="${INK}" stroke-width="23" paint-order="stroke"`].map(o => `<text x="800" y="768" font-size="140" text-anchor="middle" letter-spacing="4" stroke-linejoin="round" ${o}>Word Explorer</text>`).join('')}</g>
      ${flower(206, 670, 0.95)}${flower(162, 748, 0.66)}`));
    three((s) => { add(s, kancil([0.05, 0.35, 0.08]), [2.12, 0.53, 0.6], [0.06, -0.7, 0], 1.52); }, [0, 0.4, 18]);
  }
  document.title = 'ready';
});
