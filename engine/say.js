 
 
 
import { hashStr } from "./rng.js"; import * as GEN from "../gen/data.js";
const KEEP = 24, KEYS = 160;
const mix = (h) => { h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16; return h >>> 0; };
const tagOf = (x) => (hashStr(typeof x === "string" ? x : String(x?.id || x?.t || x?.tx || x?.l || JSON.stringify(x))) >>> 0).toString(36).slice(-5);
export function fresh(s, key, L, r) {
  if (!Array.isArray(L) || !L.length) return null; const S = (s.say = s.say && typeof s.say === "object" ? s.say : {}), used = Array.isArray(S[key]) ? S[key] : [];
  let c = L.filter((x) => !used.includes(tagOf(x))); if (!c.length) { const half = used.slice(-Math.floor(L.length / 2)); c = L.filter((x) => !half.includes(tagOf(x))); if (!c.length) c = L; }
  const TK = /^(?:ro|po):/.test(key), G = TK ? (Array.isArray(S._g) ? S._g : []) : null; if (TK) { const f = c.filter((x) => !G.includes(tagOf(x))); if (f.length) c = f; }  
  const x = r ? r.pick(c) : c[mix(hashStr(`${s.seed}|say|${key}|${s.t}|${used.length}`)) % c.length];
  delete S[key]; S[key] = [...used.filter((q) => q !== tagOf(x)), tagOf(x)].slice(-Math.min(KEEP, Math.max(1, L.length - 1)));
  if (TK) { delete S._g; S._g = [...G, tagOf(x)].slice(-80); }
  const ks = Object.keys(S); if (ks.length > KEYS) delete S[ks[0]];  
  return x;
}
export const about = (s, w, ban) => { const t = fresh(s, "ab", M().about?.[ban ? "ban" : "jon"]); return `"${t ? t.replace(/\{w\}/g, w) : ban ? `요즘 ${w} 어때? 나 요즘 관심 생겼어.` : `요즘 ${w} 어때요? 저 요즘 관심 생겼어요.`}"`; };  
export function cyc(s, key, L, n = s.t) {  
  if (!L?.length) return null; if (L.length < 3) return L[((n % L.length) + L.length) % L.length];
  const ord = (c) => L.map((x, i) => [mix(hashStr(`${s.seed}|cyc|${key}|${c}|${i}`)), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const c = Math.floor(n / L.length), i = n - c * L.length, O = ord(c); if (c > 0 && ord(c - 1).at(-1) === O[0]) [O[0], O[1]] = [O[1], O[0]]; return L[O[i]];
}
 
export const isFar = (s, id) => { const a = s.hl?.[id]?.away; return a != null && (a === -1 || typeof a === "string" || a > s.t); };  
export const M = () => GEN.MORE_TALK || {};
const MK = { 이: "가", 은: "는", 을: "를", 과: "와" };
export const say = (t, m, jo) => String(t || "").replace(/\{(n|y|job)(?::(이|은|을|과))?\}/g, (q, k, j) => (m[k] === undefined ? q : j ? jo(String(m[k]), j, MK[j]) : m[k]));
 
export function okLine(s, x) {
  if (typeof x === "string") return true; if (!x?.t && !x?.l && !x?.tx) return false; if (x.mo && !x.mo.includes(s.cal)) return false;
  for (const q of x.need || []) { const [k, v] = String(q).split(":"); if (k === "kid" ? !(s.fam?.kids || []).some((q) => { const [a, b] = String(v || "0-99").split("-").map(Number), g = (s.t - q.born) / 12; return g >= a && g < (b || 99) + 1; }) : k === "nokid" ? (s.fam?.kids || []).length : k === "emp" ? s.co?.quit || s.co?.fired || s.co?.retired : k === "age" ? !(s.age >= +v.split("-")[0] && s.age <= +v.split("-")[1]) : false) return false; }
  return true;
}
export const text = (x) => (typeof x === "string" ? x : x?.t || "");
export const pool = (s, L) => (Array.isArray(L) ? L : []).filter((x) => okLine(s, x)).map(text);
