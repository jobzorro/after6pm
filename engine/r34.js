 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as RD from "./round.js";
import * as SJ from "./sj.js";
import * as REG from "./reg.js";
import * as CS from "./cs.js";
import * as MT from "./cs_mentee.js";
import { log, won, jo } from "./core.js";  

export const JOBS = ["tutoring", "cs", "petsit"];
const TAG = { tutoring: "제자", cs: "멘티", petsit: "단골" };
const backFn = (k) => (k === "cs" ? CS.ledBack : REG.get(k)?.ledBack);
const recFn = (k) => (k === "cs" ? MT.ledRec : REG.get(k)?.ledRec);
const hsh = (str) => { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const nmOf = (p) => String(p?.nm || p?.n || "");

 
 
export function ledEnd(s, old) {
  if (!D.R34_ON || !s) return null; const o = { ...(old && typeof old === "object" ? old : {}) }; let ch = 0;
  for (const k of JOBS) { const f = recFn(k); if (!f || !s[k]) continue; let L = null; try { L = f(s); } catch (e) { console.warn(e); } if (Array.isArray(L) && L.length) { o[k] = L; ch = 1; } }
  return ch ? o : null;
}
 
export function backMonth(s, notes) {
  if (!RD.backOn(s)) return; const led = s.ng?.led; if (!led || typeof led !== "object") return;
  const B = RD.RD.r34.back;
  for (const k of JOBS) {
    const L = Array.isArray(led[k]) ? led[k].filter((p) => p && nmOf(p)) : null; if (!L?.length || !SJ.isActive(s, k)) continue;
    const fn = backFn(k); if (!fn) continue;
    const rb = (s.rb = s.rb && typeof s.rb === "object" ? s.rb : {});
    if (!rb[k]) rb[k] = { t0: s.t, n: 0, N: Math.min(L.length, B.min + (hsh(`${s.seed}:rb:${k}`) % (B.max - B.min + 1))) };
    const X = rb[k]; if (X.done) continue;
    if (X.n >= X.N || X.n >= L.length) { X.done = 1; continue; }
    const due = X.t0 + 1 + Math.floor((X.n * (B.win - 2)) / Math.max(1, X.N)); if (s.t < due) continue;
    let out = null; try { out = fn(s, L[X.n]); } catch (e) { console.warn(e); out = ""; }
    if (out === null || out === undefined) { if (X.n === 0) X.t0 = s.t; else if (s.t > X.t0 + B.win + B.late) X.done = 1; continue; }  
    X.n++; if (X.n >= X.N) X.done = 1;
    if (!out) continue;  
    notes.push(out);
    const nm = nmOf(L[X.n - 1]);
    log(s, k === "petsit" ? `지난 인생의 단골 집이 다시 연락해 왔다 · ${nm}` : `지난 인생의 ${TAG[k]} ${jo(nm, "이", "가")} 다시 찾아왔다`, "work");
  }
}
 
export function backInfo(s) { const rb = s?.rb; if (!rb) return null; const o = {}; for (const k of JOBS) if (rb[k]?.n) o[k] = rb[k].n; return Object.keys(o).length ? o : null; }

 
 
export function diaryRec(s, id, i, d, c) {
  if (!D.R34_ON || !s || !id) return;
  const o = (s.invDy = s.invDy && typeof s.invDy === "object" ? s.invDy : {});
  o[id] = [i, Math.round(d || 0), c?.reb ? 1 : 0];
}
 
export function diaryEnd(s, old) {
  if (!D.R34_ON || !s?.invDy || typeof s.invDy !== "object" || !Object.keys(s.invDy).length) return null;
  return { ...(old && typeof old === "object" ? old : {}), ...s.invDy };
}
 
export function diaryLine(s, e, tOf) {
  if (!RD.diaryOn(s) || !e?.id) return ""; const x = s.ng?.invDy?.[e.id]; if (!Array.isArray(x)) return "";
  let t = ""; try { t = String(tOf(x[0]) || ""); } catch (er) { t = ""; }
  t = t.replace(/\s*\([^)]*\)\s*$/, "").trim(); if (!t) return "";
  const d = +x[1] || 0, res = d >= 1 ? `${jo(won(d), "을", "를")} 벌었다` : d <= -1 ? `${jo(won(-d), "을", "를")} 잃었다` : x[2] ? "결과는 몇 달 뒤에 났다" : "큰돈은 오가지 않았다";
  return `\n\n지난 인생에선 ${jo(`'${t}'`, "을", "를")} 골랐다. ${res}.`;
}
