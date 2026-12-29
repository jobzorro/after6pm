 
 
 
import * as GEN from "../../gen/data.js";
import * as LJ from "../late_job.js";
import * as GU from "./guest.js";
export const AG = { from: 2, gap: 6, mem: 3 };
export const opN = (s) => s.club?.opN || 1;
export const open = (C) => { C.opN = (C.opN ?? (C.peak > 0 ? 1 : 0)) + 1; };
const fill = (t, v) => String(t || "").replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
export function two(s, of, sc, v = {}) {  
  const W = opN(s) === 2 ? GEN.CLUB_AGAIN?.[of] : sc && more(s, of); if (!W || !sc) return sc; if (W.t) sc.title = fill(W.t, v); sc.text = fill(W.x, v); return sc;
}
export const more = (s, of) => { if (opN(s) < 3) return null; const L = GU.pack("club", `m_${of}`); if (of !== "out" || !L?.some((x) => x.in) || !["run", "photo", "travel"].includes(s.club.kind)) return GU.alt(s, "club", `m_${of}`); const M = L.filter((x) => !x.in), n = s.club.moN = (s.club.moN || 0) + 1;   return M[n % M.length]; };  
export const txt = (s, of) => (opN(s) === 2 && GEN.CLUB_AGAIN?.[of]?.x) || null;
export const many = (s) => opN(s) >= 3;
export function scene(s) {  
  const C = s.club, n = Math.min(3, opN(s)); if (n < 2 || (C.months || 0) < AG.from || C.members < AG.mem || s.t - (C.agT ?? -99) < AG.gap) return null; const x = LJ.again(s, "club", n); if (x) C.agT = s.t; return x;
}
