/* music.mjs — writes the game's own walking tune: stamping bamboo tubes as a walking bass,
   plucked bamboo zither, soft wooden flute, bamboo xylophone, hand drum, seed rattle,
   a faint breeze and a few far birds. All original, made from plain maths. */
export const SR = 32000, BPM = 112, BARS = 20, EIGHTH = 60 / BPM / 2, LOOP = BARS * 8 * EIGHTH;
const N = Math.round(LOOP * SR), TAU = Math.PI * 2;
const SKIP = 0.18; /* how late the in-between beats come (part of an eighth): the skipping step */
const LOUD = 0.122; /* overall loudness (rms before the soft limiter) */
let seed = 23; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const L = new Float32Array(N), R = new Float32Array(N), wetL = new Float32Array(N), wetR = new Float32Array(N);
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = (n) => { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** ((NOTE[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12 - 9) / 12); };
/* mixes one sound in; everything wraps round the loop */
function put(buf, at, gain, pan = 0, wet = 0.25) { let i = Math.round(at * SR); const l = gain * Math.cos((pan + 1) * Math.PI / 4), r = gain * Math.sin((pan + 1) * Math.PI / 4); for (let k = 0; k < buf.length; k++, i++) { const j = ((i % N) + N) % N; L[j] += buf[k] * l; R[j] += buf[k] * r; wetL[j] += buf[k] * l * wet; wetR[j] += buf[k] * r * wet; } }

function tube(f, dur = 0.4) { /* bamboo tube stamped on the ground */
  const n = dur * SR | 0, o = new Float32Array(n); let ph = 0, p2 = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += TAU * f * (1 + 0.12 * Math.exp(-t * 60)) / SR; p2 += TAU * f * 2.76 / SR; lp += 0.12 * ((rnd() * 2 - 1) - lp);
    o[i] = (Math.sin(ph) * Math.exp(-t * 10) + 0.28 * Math.sin(p2) * Math.exp(-t * 26) + lp * 1.3 * Math.exp(-t * 70)) * Math.min(1, t * 400) * Math.min(1, (n - i) / 600); }
  return o;
}
function pluck(f, dur = 1.1, bright = 0.4) { /* tube zither: a damped string on bamboo */
  const n = dur * SR | 0, o = new Float32Array(n), per = SR / f, D = Math.floor(per - 0.5), fr = per - 0.5 - D, line = new Float32Array(D + 1); let lp = 0, prev = 0;
  for (let i = 0; i <= D; i++) { lp += bright * ((rnd() * 2 - 1) - lp); line[i] = lp; }
  const mean = line.reduce((a, b) => a + b) / line.length; for (let i = 0; i <= D; i++) line[i] -= mean;
  const damp = Math.pow(0.001, 1 / (f * dur * 0.8)); let w = 0;
  for (let i = 0; i < n; i++) { const a = line[w], b = line[(w + 1) % (D + 1)], y = a * fr + b * (1 - fr); const v = damp * 0.5 * (y + prev); prev = y; const t = i / SR; o[i] = (a + 0.35 * Math.sin(TAU * f * t) * Math.exp(-t * 6)) * Math.min(1, t * 700) * Math.min(1, (n - i) / 800); line[w] = v; w = (w + 1) % (D + 1); }
  return o;
}
function xylo(f, dur = 0.6) { /* bamboo slat tapped with a soft beater */
  const n = dur * SR | 0, o = new Float32Array(n); let lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; lp += 0.15 * ((rnd() * 2 - 1) - lp);
    o[i] = (Math.sin(TAU * f * t) * Math.exp(-t * 8.5) + 0.16 * Math.sin(TAU * f * 2.71 * t) * Math.exp(-t * 32) + lp * 0.5 * Math.exp(-t * 110)) * Math.min(1, t * 350) * Math.min(1, (n - i) / 600); }
  return o;
}
function drum(f) { /* small hand drum, played with the fingers */
  const n = 0.28 * SR | 0, o = new Float32Array(n); let ph = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += TAU * f * (1 + 0.5 * Math.exp(-t * 45)) / SR; lp += 0.08 * ((rnd() * 2 - 1) - lp);
    o[i] = (Math.sin(ph) * Math.exp(-t * 17) + lp * 0.9 * Math.exp(-t * 60)) * Math.min(1, t * 300) * Math.min(1, (n - i) / 500); }
  return o;
}
function flute(f, dur, from = 0) {
  const n = (dur + 0.15) * SR | 0, o = new Float32Array(n); let ph = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / 0.05) * (t > dur ? Math.max(0, 1 - (t - dur) / 0.15) : 1), vib = 1 + 0.005 * Math.sin(TAU * 5 * t) * Math.min(1, Math.max(0, t - 0.25) * 4);
    const glide = from ? f + (from - f) * Math.exp(-t * 60) : f * (1 - 0.015 * Math.exp(-t * 35)); ph += TAU * glide * vib / SR;
    /* breath: noise tuned round the note */
    const w = TAU * f * 2 / SR, q = 0.985; const x = (rnd() * 2 - 1) * 0.02, y = x + 2 * q * Math.cos(w) * b1 - q * q * b2; b2 = b1; b1 = y;
    o[i] = env * ((Math.sin(ph) + 0.16 * Math.sin(2 * ph) + 0.05 * Math.sin(3 * ph)) * (0.9 + 0.1 * Math.sin(TAU * 5 * t)) + y * (0.25 + 0.6 * Math.exp(-t * 18))); }
  return o;
}
function rattle(g = 1) { const n = 0.09 * SR | 0, o = new Float32Array(n); let p = 0, a = 0; for (let i = 0; i < n; i++) { const x = rnd() * 2 - 1, t = i / SR; a += 0.55 * ((x - p) - a); p = x; o[i] = a * 0.6 * g * Math.min(1, t * 90) * Math.exp(-t * 48); } return o; }

const step = (e) => (e + (((e % 2) + 2) % 2 === 1 ? SKIP : 0)) * EIGHTH; /* eighth number in the whole tune, to seconds */
const T = (bar, e) => step(bar * 8 + e) + (rnd() - 0.5) * 0.007;

/* A = bars 1-8, B = bars 9-16, breather = bars 17-20, all inside G A B D E */
const roots = ['G', 'G', 'E', 'D', 'G', 'E', 'D', 'G', 'E', 'G', 'A', 'D', 'E', 'G', 'D', 'G', 'E', 'G', 'A', 'D'];
if (roots.length !== BARS) throw new Error('harmony is ' + roots.length + ' bars');
const walk = { G: ['G2', 'D3', 'E3', 'D3'], E: ['E3', 'B2', 'D3', 'B2'], A: ['A2', 'E3', 'G3', 'E3'], D: ['D3', 'A2', 'B2', 'A2'] };
const arp = { G: ['G3', 'D4', 'B3', 'G4', 'D4'], E: ['E3', 'B3', 'G3', 'E4', 'B3'], A: ['A3', 'E4', 'B3', 'A4', 'E4'], D: ['D3', 'A3', 'E4', 'D4', 'A3'] };
for (let b = 0; b < BARS; b++) {
  const r = roots[b], partB = b >= 8 && b < 16, thin = b >= 16;
  walk[r].forEach((n, k) => { if (thin && k % 2) return; put(tube(hz(n)), T(b, k * 2), [0.33, 0.22, 0.27, 0.22][k], k % 2 ? 0.3 : -0.3, 0.18); });
  if (!thin && b % 2) put(tube(hz(walk[r][1]) * 2, 0.22), T(b, 7), 0.1, 0.45, 0.25); /* a little skip into the next bar */
  (partB ? [1, 3, 4, 5, 7] : [0, 1, 3, 5, 6]).forEach((e, k) => { if (thin && k % 2) return; put(pluck(hz(arp[r][k])), T(b, e), (k ? 0.2 : 0.25) * (0.88 + rnd() * 0.2), -0.35 + 0.1 * (k % 3), 0.3); });
  if (!thin) { put(drum(98), T(b, 0), 0.2, 0.05, 0.12); put(drum(147), T(b, 3), 0.1, 0.12, 0.12); put(drum(147), T(b, 6), 0.13, 0.12, 0.12); if (partB) put(drum(147), T(b, 7), 0.08, 0.12, 0.12); }
  for (const [e, g] of thin ? [[2, 0.6], [6, 0.6]] : [[0, 0.35], [2, 1], [3, 0.45], [4, 0.35], [6, 1], [7, 0.45]]) put(rattle(g), T(b, e), 0.06, 0.4, 0.1);
}

/* tunes: note, eighths; "-" rests. Every bar is checked. */
const fluteTune = `G4 2 A4 1 B4 1 D5 2 B4 2 | A4 1 B4 1 A4 1 G4 1 E4 2 - 2 | G4 2 A4 1 B4 1 D5 2 E5 2 | D5 3 B4 1 A4 2 - 2 |
G4 2 A4 1 B4 1 D5 2 B4 2 | E5 2 D5 1 B4 1 G4 2 A4 2 | B4 2 A4 1 G4 1 A4 2 D4 2 | G4 5 - 3 |
- 8 | - 8 | A4 3 B4 1 A4 2 E4 2 | A4 5 - 3 | - 8 | - 8 | A4 2 B4 1 A4 1 G4 2 E4 2 | G4 5 - 3 |
- 8 | - 4 D5 2 B4 2 | A4 5 - 3 | - 8`;
const xyloTune = `- 8 | - 8 | - 8 | - 6 A4 1 B4 1 | - 8 | - 8 | - 8 | - 4 D5 2 B4 1 D5 1 |
E5 3 D5 1 E5 2 G5 2 | D5 3 B4 1 D5 4 | - 8 | - 4 A4 1 B4 1 D5 2 | E5 3 D5 1 B4 2 E5 2 | D5 2 B4 1 A4 1 G4 4 | - 8 | - 6 D5 1 B4 1 |
G4 2 - 1 B4 1 E5 2 - 2 | - 8 | - 4 E5 2 D5 1 B4 1 | A4 2 - 2 D4 2 E4 2`;
function play(tune, sound) {
  const bars = tune.split('|'); if (bars.length !== BARS) throw new Error('tune is ' + bars.length + ' bars');
  bars.forEach((bar, b) => { const tk = bar.trim().split(/\s+/); let at = 0; for (let i = 0; i < tk.length; i += 2) { const d = +tk[i + 1]; if (tk[i] === '-') sound(null, 0, 0); else sound(hz(tk[i]), b * 8 + at, d); at += d; } if (at !== 8) throw new Error('bar ' + (b + 1) + ' is ' + at + ' eighths'); });
}
{ let last = 0; play(fluteTune, (f, e, d) => { if (!f) { last = 0; return; } const len = step(e + d) - step(e); put(flute(f, len * 0.88, last), step(e) + 0.008, 0.145, 0.12, 0.6); last = d > 3 ? 0 : f; }); }
play(xyloTune, (f, e, d) => { if (f) put(xylo(f, d > 2 ? 0.8 : 0.6), step(e) + (rnd() - 0.5) * 0.006, 0.23, 0.3, 0.45); });

/* open air between the houses: small stereo reverb, run twice so the loop has no seam */
function reverb(inp, combs, out) { const lines = combs.map(d => ({ b: new Float32Array(d), i: 0, lp: 0 })), ap = [347, 113].map(d => ({ b: new Float32Array(d), i: 0 }));
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) { let s = 0; for (const c of lines) { const y = c.b[c.i]; c.lp += 0.4 * (y - c.lp); c.b[c.i] = inp[i] + c.lp * 0.72; c.i = (c.i + 1) % c.b.length; s += y; } s *= 0.25; for (const a of ap) { const y = a.b[a.i]; const v = s + y * 0.5; a.b[a.i] = v; s = y - v * 0.5; a.i = (a.i + 1) % a.b.length; } if (pass) out[i] += s * 0.65; } }
/* far birds, only now and then */
function bird(kind) { const n = (kind ? 0.5 : 0.36) * SR | 0, o = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR, u = t * (kind ? 6 : 8.5) % 1, f = kind ? 1900 + 400 * Math.sin(u * 3.1) : 2600 - 700 * u; ph += TAU * f / SR; o[i] = Math.sin(ph) * Math.pow(Math.sin(Math.PI * u), 1.5) * (1 - t / (n / SR)); } return o; }
[[15.6, 0, -0.8], [35.2, 1, 0.7], [40.4, 0, -0.6]].forEach(([t, k, p]) => put(bird(k), t, 0.016, p, 0.9));
reverb(wetL, [1187, 1361, 1499, 1613], L); reverb(wetR, [1213, 1327, 1523, 1657], R);

/* breeze: very faint, slow soft noise, cross-faded so it wraps */
for (const ch of [L, R]) { const X = SR * 2, raw = new Float32Array(N + X); let a = 0, b = 0, c = 0; for (let i = 0; i < raw.length; i++) { const x = rnd() * 2 - 1; a += 0.05 * (x - a); b += 0.01 * (a - b); c += 0.1 * ((a - b) - c); raw[i] = c * (0.6 + 0.4 * Math.sin(TAU * i / SR * 0.11)); } for (let i = 0; i < N; i++) { const k = i < X ? i / X : 1; ch[i] += 0.05 * (raw[i] * Math.sqrt(k) + (i < X ? raw[N + i] * Math.sqrt(1 - k) : 0)); } }

export function render() {
  let pk = 0, sq = 0; for (let i = 0; i < N; i++) { pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); sq += L[i] * L[i]; }
  const g = LOUD / Math.sqrt(sq / N), pre = Math.round(0.5 * SR), M = N + 2 * pre, out = [L, R].map(c => { const o = new Int16Array(M); for (let i = 0; i < M; i++) o[i] = Math.tanh(c[(i - pre + N) % N] * g) * 29000; return o; });
  return { sr: SR, chans: out, loopStart: 0.25, loop: N / SR, peak: pk, rms: Math.sqrt(sq / N) * g, bad: L.some(Number.isNaN) || R.some(Number.isNaN) };
}
