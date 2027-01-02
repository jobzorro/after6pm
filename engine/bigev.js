 
 
 
 
 
 
import * as D from "./defs.js"; import * as M4 from "./mid40.js";  
import * as GEN from "../gen/data.js"; import * as L45 from "./life45.js"; import * as CTX from "./ctx.js";
const TXT = () => GEN.BIGEV || {};
export const on = () => !!D.BIGEV_ON;
const X = { stay: () => [], exec: () => [], emp: () => true, leave: () => false, open: () => null, eff: () => [], pay: () => {}, sp: () => null, jon: () => false, boss: () => "팀장", bossN: () => "팀장", side: () => "", co: () => "회사", log: () => {}, spAff: () => 0, coOk: () => true, endAge: () => 50 };
export function use(o) { Object.assign(X, o); }
export const BE = { months: 3, rest: 9999  , go: 3, light: 1, goHp: 4, good: 2.5, mid: 1, later: 12, l6: { from: 44, gap: 7, jit: 4 }  , l4: { from: 38, to: 44, gap: 11, jit: 5 }   };
 
 
export const EV = {
  reloc: { k: "co", ic: "🚄", ap: 1  , m: { perfMult: 1.2 }, up: "회사 성과가 1.2배로 오른다", dn: "행동력 −2", go: { mental: 5, family: 3, aff: 3, cash: -8 }, light: { mental: 1, aff: 1 }, skip: { mental: -3, family: -2, aff: -2 }, end: { good: { mental: 4, boss: 4 }, mid: { perf: 3 }, bad: { mental: -5, family: -3, aff: -3 } } },
  boss: { k: "co", ic: "🪪", m: { perfMult: 0.8 }, up: "저녁을 쓰면 팀장 호감이 크게 오른다", dn: "회사 성과가 0.8배만 오른다", go: { boss: 7, cash: -5 }, light: { boss: 3 }, skip: { boss: -3 }, end: { good: { boss: 6, eye: -4 }, mid: { boss: 3 }, bad: { boss: -6, eye: 4 } } },
  reorg: { k: "co", ic: "🗂️", need: 1, up: "저녁을 쓰면 회사 성과가 오른다", dn: "회사 일이 하나 더", go: { perf: 6, career: 0.6 }, light: { perf: 2 }, skip: { perf: -3 }, end: { good: { perf: 5, boss: 4 }, mid: { perf: 3 }, bad: { perf: -6, mental: -3 } } },
  mba: { k: "co", ic: "🎓", ap: 1, up: "저녁을 쓰면 커리어가 오른다", dn: "행동력 −1", go: { career: 1.2, talk: 0.5 }, light: { career: 0.5 }, skip: { career: -0.6, mental: -2 }, end: { good: { career: 2, boss: 4 }, mid: { career: 1 }, bad: { mental: -4, boss: -3 } } },
  allin: { k: "co", ic: "📈", need: 1, m: { perfMult: 1.2 }, up: "회사 성과가 1.2배로 오른다", dn: "회사 일이 하나 더", go: { perf: 6, boss: 3, mental: -2 }, light: { perf: 3 }, skip: { boss: -3 }, end: { good: { perf: 6, boss: 6 }, mid: { perf: 4 }, bad: { perf: -4, mental: -5 } } },
  disp: { k: "co", ic: "🏭", ap: 1, m: { bossMult: 0 }, up: "저녁을 쓰면 성과와 대화가 오른다", dn: "행동력 −1 · 본사 팀장 호감이 거의 안 오른다", go: { perf: 5, talk: 0.8, cash: -5 }, light: { perf: 2 }, skip: { perf: -3 }, end: { good: { perf: 5, talk: 1.5 }, mid: { perf: 3 }, bad: { perf: -5, mental: -3 } } },
  newco: { k: "co", ic: "🔑", m: { perfMult: 0.8 }, up: "저녁을 쓰면 팀장 호감과 성과가 같이 오른다", dn: "회사 성과가 0.8배만 오른다", go: { boss: 5, perf: 3, cash: -5 }, light: { boss: 2, perf: 1 }, skip: { boss: -3, eye: 2 }, end: { good: { boss: 5, perf: 4 }, mid: { boss: 3 }, bad: { boss: -4, mental: -4 } } },
  fall: { k: "fam", ic: "🩹", par: 1, drift: { par: -0.6 }, up: "저녁을 쓰면 부모님 건강이 오른다", dn: "부모님 건강이 조금씩 빠진다", go: { par: 3, visit: 1, mental: 1, cash: -4 }, light: { par: 1 }, skip: { par: -1, mental: -2 }, end: { good: { par: 4, mental: 4 }, mid: { par: 1 }, bad: { par: -3, mental: -4 } } },
  knee: { k: "fam", ic: "🦯", par: 1, drift: { par: -0.6 }, up: "저녁을 쓰면 부모님 건강이 오른다", dn: "부모님 건강이 조금씩 빠진다", go: { par: 3, visit: 1, mental: 1, cash: -4 }, light: { par: 1 }, skip: { par: -1, mental: -2 }, end: { good: { par: 5, mental: 3 }, mid: { par: 1 }, bad: { par: -3, mental: -4 } } },
  hosp: { k: "fam", ic: "🏥", par: 1, drift: { par: -0.8 }, up: "저녁을 쓰면 부모님 건강이 오른다", dn: "부모님 건강이 조금씩 빠진다", go: { par: 4, visit: 1, cash: -5 }, light: { par: 1 }, skip: { par: -1.5, mental: -3 }, end: { good: { par: 6, mental: 5 }, mid: { par: 2 }, bad: { par: -3, mental: -5 } } },
   
  stage: { k: "fam", ic: "🎤", par: 1, gd: 1, up: "저녁을 쓰면 부모님 건강과 멘탈이 오른다", dn: "", go: { par: 2, visit: 1, mental: 3, cash: -4 }, light: { par: 1, mental: 1 }, skip: {}, end: { good: { par: 4, mental: 6 }, mid: { par: 2, mental: 3 }, bad: { par: 1, mental: 1 } } },
  wood: { k: "fam", ic: "🪑", par: 1, gd: 1, up: "저녁을 쓰면 부모님 건강과 멘탈이 오른다", dn: "", go: { par: 2, visit: 1, mental: 3, cash: -4 }, light: { par: 1, mental: 1 }, skip: {}, end: { good: { par: 4, mental: 6 }, mid: { par: 2, mental: 3 }, bad: { par: 1, mental: 1 } } },
  lice: { k: "fam", ic: "🚗", par: 1, gd: 1, up: "저녁을 쓰면 부모님 건강과 멘탈이 오른다", dn: "", go: { par: 2, visit: 1, mental: 3, cash: -4 }, light: { par: 1, mental: 1 }, skip: {}, end: { good: { par: 4, mental: 6 }, mid: { par: 2, mental: 3 }, bad: { par: 1, mental: 1 } } },
  photo: { k: "fam", ic: "📷", par: 1, gd: 1, up: "저녁을 쓰면 부모님 건강과 멘탈이 오른다", dn: "", go: { par: 2, visit: 1, mental: 3, cash: -4 }, light: { par: 1, mental: 1 }, skip: {}, end: { good: { par: 4, mental: 6 }, mid: { par: 2, mental: 3 }, bad: { par: 1, mental: 1 } } },
   
  exec: { k: "co", ic: "🗝️", ex: 1, need: 1, up: "저녁을 쓰면 멘탈과 대표 호감이 오른다", dn: "회사 일이 하나 더", go: { mental: 4, boss: 3, cash: -8 }, light: { perf: 3 }, skip: { mental: -4 }, end: { good: { mental: 7, boss: 4 }, mid: { perf: 3, mental: 2 }, bad: { perf: 4, mental: -7 } } },  
  move: { k: "co", ic: "📦", l6: 1, need: 1, up: "저녁을 쓰면 회사 성과와 팀장 호감이 오른다", dn: "회사 일이 하나 더", go: { perf: 4, boss: 3, mental: 1 }, light: { perf: 2 }, skip: { perf: -2, mental: -1 }, end: { good: { perf: 3, mental: 6 }, mid: { mental: 3 }, bad: { mental: -3 } } },
  sasa: { k: "co", ic: "📖", l6: 1, m: { perfMult: 0.8 }, up: "저녁을 쓰면 팀장 호감과 대화가 오른다", dn: "회사 성과가 0.8배만 오른다", go: { boss: 4, talk: 0.8, mental: 2, cash: -5 }, light: { boss: 2 }, skip: { boss: -2 }, end: { good: { boss: 6, mental: 5 }, mid: { boss: 3 }, bad: { boss: -3, mental: -2 } } },
  check: { k: "fam", ic: "🩺", l6: 1, any: 1, drift: { hp: -4 }, up: "저녁을 쓰면 스태미너와 멘탈이 오른다", dn: "스태미너가 조금씩 빠진다", go: { hp: 9, mental: 3 }, light: { hp: 4 }, skip: { hp: -3, mental: -2 }, end: { good: { hp: 10, mental: 6 }, mid: { hp: 5 }, bad: { hp: -4, mental: -4 } } },
  house: { k: "fam", ic: "🏺", l6: 1, par: 1, ap: 1, up: "저녁을 쓰면 부모님 건강과 멘탈이 오른다", dn: "행동력 −1", go: { par: 3, visit: 1, mental: 2, cash: -4 }, light: { par: 1 }, skip: { par: -1, mental: -1 }, end: { good: { par: 4, mental: 6 }, mid: { par: 2, mental: 2 }, bad: { mental: -3 } } },
  tent: { k: "fam", ic: "⛺", l6: 1, kid: 1, drift: { family: -2 }, up: "저녁을 쓰면 가족 행복과 멘탈이 오른다", dn: "가족 행복이 조금씩 빠진다", go: { family: 6, mental: 2 }, light: { family: 2 }, skip: { family: -3 }, end: { good: { family: 8, mental: 6 }, mid: { family: 3 }, bad: { family: -4, mental: -3 } } },
  band: { k: "fam", ic: "🥁", l6: 1, any: 1, gd: 1, up: "저녁을 쓰면 멘탈이 크게 오른다", dn: "", go: { mental: 6, cash: -5 }, light: { mental: 2 }, skip: {}, end: { good: { mental: 8, talk: 1 }, mid: { mental: 4 }, bad: { mental: 1 } } },
   
  rival: { k: "co", ic: "🥇", l6: 1, l4: 1, need: 1, up: "저녁을 쓰면 회사 성과와 팀장 호감이 오른다", dn: "회사 일이 하나 더", go: { perf: 5, boss: 3 }, light: { perf: 2, boss: 1 }, skip: { perf: -2, boss: -1 }, end: { good: { perf: 4, boss: 5, mental: 4 }, mid: { perf: 2, mental: 2 }, bad: { boss: -3, mental: -3 } } },
  gara: { k: "fam", ic: "🧰", l6: 1, l4: 1, any: 1, gd: 1, up: "저녁을 쓰면 멘탈과 대화가 오른다", dn: "", go: { mental: 4, talk: 0.6 }, light: { mental: 2 }, skip: {}, end: { good: { mental: 7, talk: 1 }, mid: { mental: 4 }, bad: { mental: 1 } } },
  run: { k: "fam", ic: "🏃", l6: 1, l4: 1, any: 1, gd: 1, up: "저녁을 쓰면 스태미너와 멘탈이 오른다", dn: "", go: { hp: 6, mental: 3 }, light: { hp: 3, mental: 1 }, skip: {}, end: { good: { hp: 8, mental: 7 }, mid: { hp: 4, mental: 3 }, bad: { mental: 1 } } },
  talk: { k: "fam", ic: "💬", l6: 1, l4: 1, sp: 1, nw: 1, drift: { family: -2 }, up: "저녁을 쓰면 가족 행복과 배우자 호감이 오른다", dn: "가족 행복이 조금씩 빠진다", go: { family: 6, aff: 4 }, light: { family: 2, aff: 1 }, skip: { family: -3, aff: -1 }, end: { good: { family: 7, aff: 6, mental: 3 }, mid: { family: 3 }, bad: { family: -4, aff: -3 } } },
  burn: { k: "fam", ic: "🕯️", sp: 1, drift: { family: -2 }, up: "저녁을 쓰면 가족 행복과 배우자 호감이 오른다", dn: "가족 행복이 조금씩 빠진다", go: { family: 6, aff: 4, mental: 1 }, light: { family: 2, aff: 1 }, skip: { family: -3, aff: -2 }, end: { good: { family: 8, aff: 6 }, mid: { family: 3 }, bad: { family: -5, aff: -4 } } },
  spjob: { k: "fam", ic: "🚉", sp: 1, ap: 1, up: "저녁을 쓰면 가족 행복과 배우자 호감이 오른다", dn: "집안일이 넘어와 행동력 −1", go: { family: 6, aff: 4 }, light: { family: 2, aff: 1 }, skip: { family: -3, aff: -2 }, end: { good: { family: 7, aff: 6 }, mid: { family: 2 }, bad: { family: -5, aff: -3 } } },
};
export const IDS = Object.keys(EV), SLOT = ["co", "fam"];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const one = (s, id, k, L0) => { const L1 = Array.isArray(L0) ? L0.filter((x) => CTX.ok(s, x)) : [], L = L1.length ? L1 : L0;   return Array.isArray(L) ? L[Math.floor(h01(`${s.seed}:${s.ng?.n || 1}:be:${id}:${s.be?.[EV[id].k]?.t0 ?? 0}:${k}`) * L.length)] : L; };
const jong = (w) => { const c = String(w).charCodeAt(String(w).length - 1) - 0xac00; return c >= 0 && c < 11172 ? c % 28 : 0; };
const JOSA = { 이: ["이", "가"], 가: ["이", "가"], 은: ["은", "는"], 는: ["은", "는"], 을: ["을", "를"], 를: ["을", "를"], 과: ["과", "와"], 와: ["과", "와"] };
const put = (w, j) => w + (j && JOSA[j] ? (jong(w) ? JOSA[j][0] : JOSA[j][1]) : "");
const kidI = (n) => (jong(n) ? n + "이" : n);  
export function fill(s, b, t) {  
  if (!t) return ""; const side = X.side(s), W = { kid: kidI(b?.kn || "아이"), me: s.me?.gender === "F" ? "엄마" : "아빠", sp: X.sp(s) || "그 사람", boss: X.boss(s), city: b?.city || "지방", co: X.co(s), job: side };
  return String(t).replace(/\{sg:([^|{}]*)\|([^{}]*)\}/g, (_, a, c) => (X.sp(s) ? c : a)).replace(/\{jon:([^|{}]*)\|([^{}]*)\}/g, (_, a, c) => (X.jon(s) ? c : a)).replace(/\{wk:([^|{}]*)\|([^{}]*)\}/g, (_, a, c) => (X.emp(s) && !X.leave(s) ? a : c))
    .replace(/\{(sp|boss|city|co|job|kid|me)(?::([가-힣]))?\}/g, (_, k, j) => put(W[k], j)).replace(/\{job\?([^|{}]*)\|([^{}]*)\}/g, (_, a, c) => (side ? a : c));
}
const flat = (s, b, t) => fill(s, b, t).replace(/\{(지문|나|x0\d)\}/g, "");  
const cur = (s, k) => (on() && s?.be?.[k] && EV[s.be[k].id] && TXT()[s.be[k].id] ? s.be[k] : null);
const mi = (s, b) => s.t - b.t0;  
const live = (s, k) => { const b = cur(s, k); if (!b) return null; const i = mi(s, b); return i >= 0 && i < BE.months && !(k === "co" && X.leave(s)) ? b : null; };
export const opNear = (s) => (s.dr?.O || []).some((o) => o.id === "opday" && s.t - (o.t ?? -99) < 18);  
const okBase = (s, b) => { const e = EV[b.id]; if (e.par && e.gd && opNear(s)) return false; if (e.k === "co") return X.emp(s) && (!b.cid || b.cid === (s.co.cid || "first")); if (e.any) return true; if (e.kid) return s.fam.spouse != null && String(s.fam.spouse) === String(b.sp) && !!s.fam.kids?.some((q) => q.born === b.kb && q.name === b.kn); if (e.par) return s.fam.parents > 0 && s.flags.parentGone == null; return s.fam.spouse != null && String(s.fam.spouse) === String(b.sp) && (e.nw || X.spWork(s)); };

 
export const spFar = (s) => { if (L45.apartNow(s)) return true;   const H = s.hl?.[s.fam.spouse]; return !!H && H.away != null && (H.away === -1 || typeof H.away === "string" || H.away > s.t); };  
const kidOf = (s) => (s.fam.spouse == null || spFar(s) ? null : (s.fam.kids || []).filter((q) => q.name && s.t - q.born >= 120 && s.t - q.born < 186).sort((a, b) => a.born - b.born)[0] || null);  
const l6seen = (s, id) => s.be?.l6o?.[id] != null || s.be?.h?.[id] != null;  
const kidB = (q) => (q ? { kn: q.name, kb: q.born } : {});
 
const L6 = Object.keys(EV).filter((id) => EV[id].l6);
const l6ok = (s, id) => { const e = EV[id]; if (!TXT()[id]?.open || l6seen(s, id)) return false; if (id === "house" && s.dr?.u?.includes("l_house")) return false;   if (id === "check" && s.dr?.O?.some((o) => o.id === "l_apart" && !o.end)) return false;   if (e.k === "co") return !(id === "rival" && (s.co.cid || "first") !== "first")   && X.emp(s) && !X.leave(s) && s.co.type !== "startup" && X.coOk(s) && !(id === "move" && s.t - (s.f4?.ng?.h?.co_move ?? -99) < 36);   if (id === "band" && (s.pm?.y?.id === "pm_band" || s.pm?.h?.pm_band)) return false;   if (e.sp) return s.fam.spouse != null && !spFar(s); if (e.kid) return !!kidOf(s); if (e.par) return s.fam.parents >= 50 && s.flags.parentGone == null && s.seen?.life_parent_care_long == null && s.flags.lt_pyeon2 == null;   return true; };
export function openSc(s, id) { const e = EV[id], x = TXT()[id]?.open; if (!x) return null; const b = { id, ...(e.k === "co" ? { cid: s.co.cid || "first" } : {}), ...(e.sp ? { sp: s.fam.spouse } : {}), ...(e.kid ? { sp: s.fam.spouse, ...kidB(kidOf(s)) } : {}) }; return { ...scOf(s, b, x, e.k === "co" ? "회사" : e.par || e.kid || e.sp ? "가족" : "생활", { k: e.k, id, op: 1 }), id: "be6_" + id, beOpen: id, pace: "keep" }; }
export function execSc(s) { if (!on() || s.co?.type === "startup" || X.leave(s) || s.be?.co || s.be?.h?.exec != null || !X.coOk(s)) return null; return openSc(s, "exec"); }  
function late(s, scenes) {
  if (s.over || s.ended) return; const mid = s.age < BE.l6.from, Z = mid ? BE.l4 : BE.l6; if ((mid ? !D.MID4_ON : !D.LATE6_ON) || s.age < Z.from) return; const B = s.be || {}; if (SLOT.some((k) => B[k])) return;
  const P = L6.filter((id) => !!EV[id].l4 === mid), n = P.filter((id) => B.h?.[id] != null).length, j = Math.floor(h01(`${s.seed}:${s.ng?.n || 1}:${mid ? "l4g" : "l6g"}:${n}`) * Z.jit); if (s.t - Math.max((Z.from - (s.startAge ?? 27)) * 12 - Z.gap, B.l6 ?? -99, ...Object.values(B.h || {})) < Z.gap + j) return;
  if ((X.endAge(s) - s.age) * 12 < 10  ) return; if (scenes.length >= 3 || scenes.some((x) => x && (x.onChoose === "be" || x.beOpen || /^fam_/.test(x.id || "")))) return;
  const L = P.filter((id) => l6ok(s, id)); if (!L.length) return; const w = (id) => h01(`${s.seed}:${s.ng?.n || 1}:l6:${id}`) + (id !== "tent" ? 0 : s.t - kidOf(s).born >= 156 ? 5 : 0.5)   + (EV[id].k !== B.l6k ? 0.35 : 0); L.sort((a, b) => w(b) - w(a));
  const sc = openSc(s, L[0]); if (!sc) return; (s.be ||= {}).l6 = s.t; s.be.l6k = EV[L[0]].k; scenes.push(sc);
}
export function open(s, id, o = {}) {
  const e = EV[id]; if (!on() || !e || !TXT()[id] || s.over || s.ended) return null; const B = (s.be ||= {}); if (B[e.k]) return null; if (B.h?.[id] != null && s.t - B.h[id] < BE.rest) return null;
  const b = { id, t0: s.t + (o.now ? 0 : 1), care: 0, skip: 0, ...(e.k === "co" ? { cid: s.co.cid || "first" } : {}), ...(e.sp || e.kid ? { sp: s.fam.spouse } : {}), ...(e.kid ? (o.kn ? { kn: o.kn, kb: o.kb } : kidB(kidOf(s))) : {}), ...(o.city ? { city: o.city } : {}), ...(id === "allin" ? { rk: s.co.rank } : {}) };
  if (!okBase(s, b)) return null; B[e.k] = b; if (e.l6) (B.l6o ||= {})[id] = s.t; X.log(s, `${e.ic} ${TXT()[id].n}: 석 달짜리 큰일`, e.k === "co" ? "work" : "life"); return b;
}
 
export function hook(s, sc, i, okv) {
  if (!on() || !sc) return []; const id = sc.id || "", f = sc.onChoose, G = []; let x = null, o = {};
  if (f === "co_ev") { if (sc.ev === "reloc" && i === 0) { x = "reloc"; o.city = /"?([가-힣]{2}) 사업장/.exec(sc.text || "")?.[1]; } else if (sc.ev === "boss" || sc.ev === "reorg") x = sc.ev; }
  else if (id === "co_training" && i === 0) x = "mba"; else if (id === "life_promo_pressure" && i === 0) x = "allin";
  else if (f === "co_seat" && sc.seat?.k === "dispatch" && sc.seat.ph !== "fu" && i === 0 && okv !== false) x = "disp";
  else if (id === "fam_p_fall") x = "fall"; else if (id === "fam_p_surgery" && i < 2) x = "knee"; else if (id === "life_parent_hospital") x = "hosp"; else if (sc.kind === "story" && sc.title === "부모님 간병") x = "hosp";
  else if (sc.beOpen === "exec" && i === 1) return X.stay(s);   else if (sc.beOpen && EV[sc.beOpen]) { if (sc.beOpen === "exec") G.push(...X.exec(s)); x = sc.beOpen; if (sc.be?.kn) o = { kn: sc.be.kn, kb: sc.be.kb };   } else if (id === "fam_s_burnout") x = "burn"; else if (id === "fam_s_offer" && (i === 0 || (i === 1 && okv))) x = "spjob";
  if (s.co?.type === "startup" && (x === "allin" || x === "reorg")) x = null;   if (x && open(s, x, o)) G.push(`${TXT()[x].n} · 앞으로 석 달`); return G;
}
function newJob(s) { if (!X.emp(s) || !s.ob && s.t < 1) return; const n = s.co?.newT; if (n == null || s.t - n > 1 || s.be?.nj === n) return; (s.be ||= {}).nj = n; if (s.be.co) { (s.be.h ||= {})[s.be.co.id] = s.t; delete s.be.co; }   open(s, "newco"); }  

 
export function m(s, key) { if (!s?.be) return undefined; const b = live(s, "co"), v = b ? EV[b.id].m?.[key] : undefined; return v ?? undefined; }  
export const ap = (s) => (s?.be ? SLOT.reduce((a, k) => { const b = live(s, k); return a + (b ? EV[b.id].ap || 0 : 0); }, 0) : 0);
export const need = (s) => { const b = s?.be && live(s, "co"); return b ? EV[b.id].need || 0 : 0; };
const BUSY_ID = { life_parent_hospital: "fam", co_training: "co", life_promo_pressure: "co" };
export const has = (s, id) => SLOT.some((k) => cur(s, k)?.id === id);
const OLD_HOME = new Set(["lt_parents_01", "lt_parents_08"]), CHECKUP = new Set(["lt_gym_01", "life_health_check"]);  
export const block = (s, id) => {
  if (id === "life_reading_glasses" && s?.c40?.n?.["v:s.eyes"]) return true;   if (!s?.be || !id) return false; if (BUSY_ID[id] && busy(s, BUSY_ID[id])) return true; const h = s.be.l6o?.house;
  if (h != null && (OLD_HOME.has(id) || (id === "life_parent_care_long" && s.t - h < 9) || (/^lt_parents_/.test(id) && has(s, "house")))) return true;  
  if (id === "co_move") return s.be.l6o?.move != null;  
  return CHECKUP.has(id) && has(s, "check");
};
export const busy = (s, k) => !!cur(s, k);  

 
const pm = (v) => `${v > 0 ? "+" : "−"}${Math.abs(Math.round(v * 10) / 10)}`;
function give(s, e, why) {
  const out = []; if (!e) return out; const r = {};
  for (const [k, v] of Object.entries(e)) {
    if (!v) continue;
    if (k === "perf") { if (X.emp(s) && !X.leave(s)) { s.co.perf = clamp((s.co.perf || 0) + v, 0, 100); out.push(`회사 성과 ${pm(v)}`); } }
    else if (k === "boss") { if (X.emp(s) && !X.leave(s)) { s.co.boss = clamp((s.co.boss || 0) + v, 0, 100); out.push(`${X.bossN(s)} 호감 ${pm(v)}`); } }
    else if (k === "par") { if (s.fam.parents > 0) { s.fam.parents = clamp(s.fam.parents + v, 1, 100); if (Math.abs(v) >= 1) out.push(`부모님 건강 ${pm(v)}`); } }
    else if (k === "visit") { if (s.fam.parents > 0) s.fam.lastVisit = s.t; }
    else if (k === "career" || k === "talk") { if (v > 0) (r.stat ||= {})[k] = v; else (r.statRaw ||= {})[k] = v; }
    else if (k === "aff") { if (s.fam.spouse != null) out.push(...X.spAff(s, v)); }
    else if (k === "family") { if (s.fam.spouse != null || s.fam.kids?.length) r.family = v; }
    else r[k] = v;
  }
  if (r.cash) r.cashAs = why || "큰일"; if (Object.keys(r).length) out.push(...X.eff(s, r)); return out;
}

 
const hpOf = (e) => (e.go.hp > 0 ? 0 : BE.goHp);  
export function view(s) {
  if (!on() || !s?.be) return []; const L = [];
  for (const k of SLOT) { const b = live(s, k); if (!b) continue; const e = EV[b.id], T = TXT()[b.id], i = mi(s, b), did = b.did === s.t;
    L.push({ k, id: b.id, ic: e.ic, n: T.n, i: i + 1, of: BE.months, line: flat(s, b, one(s, b.id, "l" + i, T.line[i])), up: e.up, dn: e.dn, did, last: b.last || "", go: { t: fill(s, b, T.go.t), ap: BE.go, hp: hpOf(e), tell: tell(e.go, s) }, light: { t: fill(s, b, T.light.t), ap: BE.light, tell: tell(e.light, s) }, care: b.care }); }
  return L;
}
const NM = { perf: "회사 성과", boss: "팀장 호감", eye: "회사 눈치", par: "부모님 건강", family: "가족", aff: "배우자 호감", mental: "멘탈", hp: "스태미너", career: "커리어", talk: "대화" };
export const tell = (e, s) => Object.entries(e || {}).filter(([k, v]) => v && k !== "visit" && !(s && k === "aff" && s.fam.spouse == null) && !(s && k === "family" && s.fam.spouse == null && !s.fam.kids?.length)).map(([k, v]) => (k === "cash" ? `돈 −${Math.abs(v)}만` : `${k === "boss" && s ? `${X.bossN(s)} 호감` : NM[k]} ${v > 0 ? "+" : "−"}`)).join(" · ");
export function can(s, k, how) { const b = live(s, k); if (!b) return "지금은 할 수 없어요"; if (b.did === s.t) return "이번 달엔 이미 다녀왔어요"; if (s.pending) return "장면을 먼저 끝내세요"; const n = how === "go" ? BE.go : BE.light; if (s.ap < n) return `행동력이 모자라요(${n} 필요)`; if (how === "go" && s.hp <= 8) return "스태미너가 바닥났어요. 쉬거나 다음 달로"; return null; }
const dbl = (e) => Object.fromEntries(Object.entries(e || {}).map(([k, v]) => [k, k === "cash" || k === "visit" ? v : v * 2]));  
export const ezOk = (s, k) => { const b = live(s, k); return !!b && !b.ez && M4.cells(s) > 0; };
export function go(s, k, how = "go", ez = false) {
  if (ez && (how !== "go" || !ezOk(s, k))) return { ok: false, msg: "여유는 큰일 하나에 한 칸만 써요" };
  const w = can(s, k, how); if (w) return { ok: false, msg: w }; const b = s.be[k], e = EV[b.id], T = TXT()[b.id], i = mi(s, b), big = how === "go";
  s.ap -= big ? BE.go : BE.light; const lines = []; if (big) { const h = hpOf(e); if (h) { s.hp = clamp(s.hp - h, 0, s.hpMax); lines.push(`스태미너 −${h}`); } }
  if (ez) { M4.spend(s); b.ez = 1; lines.push("여유 한 칸"); }
  b.did = s.t; b.care += big ? (ez ? 2 : 1) : 0.5; lines.push(...give(s, big ? (ez ? dbl(e.go) : e.go) : e.light, T.n)); const txt = flat(s, b, big ? one(s, b.id, "g" + i, T.go.r[i]) : T.light.r[i]); b.last = big ? T.go.t : T.light.t;
  if (s.stat) s.stat.actions++; return { ok: true, msg: txt, lines, title: `${T.n} · ${i + 1}/${BE.months}달` };
}

 
 
const BG6 = { move: "desk", sasa: "desk", tent: "home", band: "studio" };
const bgOf = (id, end) => (BG6[id] ? (id === "band" && end && end !== "bad" ? "concert" : BG6[id]) : id === "check" ? (end || end === 0 ? "hospital" : "home") : id === "hosp" ? "hospital" : !EV[id].par ? null : end && end !== "bad" && { stage: "center", photo: "studio" }[id] || "parents");
const scOf = (s, b, x, tag, be) => ({ kind: "event", tag, ...(EV[b.id].k === "co" ? { bgd: b.id === "mba" ? "studyst" : "desk" } : {})  , ...(bgOf(b.id, be.end || (be.op ? 0 : null)) ? { bg: bgOf(b.id, be.end || (be.op ? 0 : null)) } : {}), title: fill(s, b, x.title), text: fill(s, b, x.text), onChoose: "be", be: { ...be, ...(b.cid ? { cid: b.cid } : {}), ...(b.sp != null ? { sp: b.sp } : {}), ...(b.kn ? { kn: b.kn, kb: b.kb } : {}) }, ...(EV[b.id].sp ? { who: b.sp } : {}), choices: x.c.map((c) => ({ t: fill(s, b, c.t), text: fill(s, b, c.r), eff: {}, ...(c.e?.cash < 0 ? { cost: -c.e.cash } : {}) })) });
export function month(s, notes, scenes) {
  if (!on()) return; newJob(s); if (s.be) step(s, notes, scenes); late(s, scenes);
}
function step(s, notes, scenes) {
  const B = s.be;
  if (B.later?.length) { const D0 = B.later.filter((x) => s.t + 1 >= x.t); if (D0.length) { B.later = B.later.filter((x) => s.t + 1 < x.t); for (const x of D0) { const t = TXT()[x.id]?.later?.[x.g]; if (t && laterOk(s, x)) { notes.push(flat(s, x, t)); s.mental = clamp(s.mental + (x.g === "good" ? 3 : EV[x.id].gd ? 1 : -2), 0, 100); } } } }
  if (B.ai) { const A = B.ai; if (!X.emp(s) || (s.co.cid || "first") !== A.cid) delete B.ai; else if (s.co.rank > A.rk) { { const q = X.bet?.(s, 1); if (q) scenes.push(q); else notes.push("승진에 건 석 달: 심사 결과가 나왔다. 명단에 내 이름이 있다. 본부장은 한 장짜리 보고서를 돌려줬다. 모서리가 닳았다."); } s.mental = clamp(s.mental + 4, 0, 100); delete B.ai; } else if (s.cal === 1 && s.t - A.t >= 1) { { const q = X.bet?.(s, 0); if (q) scenes.push(q); else notes.push("승진에 건 석 달: 명단이 붙었다. 위에서부터 읽고 아래에서부터 다시 읽었다. 내 이름은 없다."); } s.mental = clamp(s.mental - 3, 0, 100); delete B.ai; } }  
  for (const k of SLOT) {
    const b = cur(s, k); if (!b) { if (B[k]) delete B[k]; continue; }
    if (!okBase(s, b)) { delete B[k]; continue; } if (k === "co" && X.leave(s)) { b.t0++; continue; }  
    const e = EV[b.id], T = TXT()[b.id], i = mi(s, b);
    if (i >= 0 && i < BE.months) { if (e.drift) give(s, e.drift); if (b.did !== s.t) { b.skip++; const L = give(s, e.skip); notes.push(`${T.n}: ${flat(s, b, T.skip[i])}${L.length ? ` (${L.join(" · ")})` : ""}`); } }
    const nx = i + 1; if (nx < 0) continue;
    if (nx < BE.months) { const x = one(s, b.id, "m" + nx, T.mon[nx]); if (x) scenes.push(scOf(s, b, x, `${T.n} · ${nx + 1}/${BE.months}달`, { k, id: b.id, m: nx, v: T.mon[nx].indexOf(x) })); }
    else { const g = b.care >= BE.good ? "good" : b.care >= BE.mid ? "mid" : "bad", x = T.end[g]; scenes.push({ ...scOf(s, b, x, `${T.n} · 석 달 뒤`, { k, id: b.id, end: g }), pace: "keep", now: 1   }); (B.h ||= {})[b.id] = s.t; if (b.id === "allin" && b.rk != null) B.ai = { rk: b.rk, t: s.t, cid: b.cid }; if (g !== "mid" && T.later?.[g]) (B.later ||= []).push({ t: s.t + BE.later, id: b.id, g, ...(b.cid ? { cid: b.cid } : {}), ...(b.sp != null ? { sp: b.sp } : {}), ...(b.city ? { city: b.city } : {}), ...(b.kn ? { kn: b.kn, kb: b.kb } : {}) }); delete B[k]; }
  }
}
const laterOk = (s, x) => okBase(s, { ...x, id: x.id });
export function choose(s, i, sc) {  
  const f = sc?.be, T = f && TXT()[f.id]; if (!T) return []; const x = f.op ? T.open : f.end ? T.end[f.end] : T.mon[f.m]?.[f.v], c = x?.c?.[i], b = s.be?.[f.k]; if (!c) return [];
  const { cash, mental, hp, ap: a, ...rest } = c.e || {}, L = give(s, { ...rest, ...(cash ? { cash } : {}), ...(mental ? { mental } : {}), ...(hp ? { hp } : {}), ...(a ? { ap: a } : {}) }, T.n);
  if (c.care && b?.id === f.id) { b.care += 0.5; L.push("마음을 더 썼다"); } if (f.end) L.push(...give(s, EV[f.id].end[f.end])); return L;
}
 
export const stale = (s, sc) => { const f = sc?.be; if (!f) return false; const e = EV[f.id]; if (!e) return true; if (f.op && (s.be?.[f.k] || l6seen(s, f.id) || (e.par && !l6ok(s, f.id)))) return true;   if (e.any) return false; if (e.kid) return !okBase(s, { ...f }); if (e.k === "co") return !X.emp(s) || X.leave(s) || (f.cid != null && f.cid !== (s.co.cid || "first")); if (e.par) return !(s.fam.parents > 0); return s.fam.spouse == null || (f.sp != null && String(f.sp) !== String(s.fam.spouse)); };
export function check() {  
  const P = [], KE = new Set(["cash", "mental", "hp", "perf", "boss", "eye", "family", "aff", "par", "ap"]), T = TXT();
  const tx = (w, t) => { if (typeof t !== "string" || !t.trim()) return P.push(`${w} 글 없음`); const r = t.replace(/\{(jon|wk|sg):[^|{}]*\|[^{}]*\}/g, "").replace(/\{(지문|나|x0\d)\}/g, "").replace(/\{job\?/g, "{").replace(/\{(sp|boss|city|co|job|kid|me)(:[가-힣])?\}/g, ""); if (/\{(?![^{}]*\|)/.test(r)) P.push(`${w} 모르는 이름표: ${t.slice(0, 40)}`); };
  const sc = (w, x) => { if (!x) return P.push(`${w} 없음`); tx(w + " 제목", x.title); tx(w, x.text); if (x.c?.length !== 2) P.push(`${w} 보기 둘이 아님`); for (const c of x.c || []) { tx(w + " 보기", c.t); tx(w + " 뒤", c.r); for (const k of Object.keys(c.e || {})) if (!KE.has(k)) P.push(`${w} 모르는 효과 ${k}`); } };
  for (const id of IDS) { const t = T[id]; if (!t) { P.push(`${id} 글 없음`); continue; } tx(id + ".n", t.n); for (let i = 0; i < 3; i++) { [].concat(t.line?.[i] || [""]).forEach((x) => tx(`${id}.line${i}`, x)); if (!t.mon?.[i]?.length) P.push(`${id}.mon${i} 없음`); (t.mon?.[i] || []).forEach((x, j) => sc(`${id}.mon${i}.${j}`, x)); [].concat(t.go?.r?.[i] || [""]).forEach((x) => tx(`${id}.go${i}`, x)); tx(`${id}.light${i}`, t.light?.r?.[i]); tx(`${id}.skip${i}`, t.skip?.[i]); } tx(id + ".go.t", t.go?.t); tx(id + ".light.t", t.light?.t); for (const g of ["good", "mid", "bad"]) sc(`${id}.end.${g}`, t.end?.[g]); for (const g of ["good", "bad"]) tx(`${id}.later.${g}`, t.later?.[g]); if (EV[id].l6) sc(id + ".open", t.open); }
  return P;
}
