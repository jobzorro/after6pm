 
 
 
 
import * as D from "./defs.js";
const ENV = typeof process !== "undefined" ? process.env || {} : {};
export const CURVE = {
   
  vibe: { on: true, up: 1.6, hold: 18, tau: 48, lo: D.VB_OWN_ON ? 0.7 : 0.9 },    
   
  insta: { on: true, up: 1, hold: 144, tau: 48, lo: 0.78 },  
};
for (const k of Object.keys(CURVE)) if (ENV["CV_" + k]) Object.assign(CURVE[k], JSON.parse(ENV["CV_" + k]));
export const curveOn = (job) => !!D.CURVE_ON && !!CURVE[job]?.on;
export function ageOf(s, job) { const t0 = s.mk?.t0?.[job] ?? s.sj?.rp?.[job]?.t0; return typeof t0 === "number" ? Math.max(0, (s.t || 0) - t0) : 0; }
export function heatAt(job, a) { const C = CURVE[job]; if (!curveOn(job)) return 1; if (a <= C.hold) return C.up; return C.lo + (C.up - C.lo) * Math.exp(-(a - C.hold) / C.tau); }
export const heat = (s, job) => heatAt(job, ageOf(s, job));
 
export function yearNote(s, job, o, notes, T) { if (!curveOn(job) || !o) return; const a = ageOf(s, job), y = Math.floor(a / 12); if (y < 1 || a % 12 !== 0 || (o.cvY || 0) >= y) return; o.cvY = y;
  const h0 = heatAt(job, a - 12), h1 = heatAt(job, a), C = CURVE[job]; if (h1 >= h0 - 0.001) { notes.push(T.hold(y)); return; }
  const pct = Math.round((1 - h1 / h0) * 100); notes.push(pct <= 3 || h1 <= C.lo * 1.08 ? T.floor(y) : T.down(y, pct)); }
