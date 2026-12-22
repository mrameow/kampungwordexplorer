/* land.js — where everything is: five places round an open middle, hills all round. */
import { noise2, smooth } from './art.js';
export const clock = { value: 0 };
export const ZONES = { farm: [-19, 3], home: [-11.5, -15], forest: [8.5, -18], school: [20, -1], road: [1, 14] };
export const edge = (x, z) => Math.hypot(x / 1.12, (z + 1) / (z > -1 ? 1.0 : 1.05));   /* 0 in the middle, about 27 where the hills start */
export function height(x, z) {
  const r = edge(x, z), back = smooth(24, 4, z);
  return 0.16 * noise2(x * 0.3, z * 0.3) * smooth(6, 12, r) + (smooth(27, 62, r) * 17 * (0.6 + 0.8 * noise2(x * 0.09 + 3, z * 0.09))) * back;
}
/* keep tall things out of the camera's way in front of every place */
export const clearView = (x, z) => ![...Object.values(ZONES), [0, 0]].some(([a, b]) => Math.abs(x - a) < 8.6 && z > b - 4.8 && z < b + 21);
export const segDist = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
