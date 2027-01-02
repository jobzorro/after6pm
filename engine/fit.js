 
 
 
 
 
import * as GEN from "../gen/data.js";
import { CHAR, reqHas } from "./core.js"; import * as SJL from "./sj.js"; import { RANKS } from "./defs.js";
import { jonOf } from "./love.js"; import * as CT from "./coteam.js"; import * as SPO from "./spouse.js"; import { atWork } from "./leave.js";

const F = () => GEN.FIT || {};
const ON = !(typeof process !== "undefined" && process.env?.FIT === "0");
export const emp = (s) => !(s.co?.quit || s.co?.fired || s.co?.retired);
const inCal = (s, L) => L.includes(s.cal);
const near12 = (d) => d >= 11 && (d % 12 === 0 || (d + 1) % 12 === 0);  
const coWorker = (c) => !!(c && (c.team || c.co || (c.hangouts || []).includes("office")));
export function need1(s, k, id) {
  if (k === "emp") return emp(s);
  if (k === "out") return !emp(s);
  if (k === "isBoss") return CHAR[id]?.rank === "boss";  
  if (k === "mate") return CT.isNowMate(s, id);
  if (k === "exmate") return coWorker(CHAR[id]) && !CT.isNowMate(s, id);
  if (k === "nokid") return !(s.fam?.kids || []).length && !s.fam?.pregnant;
  if (k === "cer") return !s.fam?.nocer;  
  if (k === "wedM") return s.fam?.marriedT != null && near12(s.t - s.fam.marriedT);
  if (k === "newwed") return s.fam?.marriedT != null && s.t - s.fam.marriedT < 24;
  if (k === "lvM3") { const t = s.rel?.[id]?.loverSince; return t != null && s.t - t >= 2 && s.t - t <= 4; }
  if (k === "holi") return inCal(s, [12, 1, 8, 9]);  
  if (k === "lvY") { const t = s.rel?.[id]?.loverSince; return t != null && near12(s.t - t); }
  if (k === "spEmp") return SPO.spEmp(s);
  if (k.startsWith("cal:")) return inCal(s, k.slice(4).split(",").map(Number));
  if (k.startsWith("age:")) { const [a, b] = k.slice(4).split("-").map(Number), g = (s.startAge || 27) + s.t / 12; return g >= a && g < b + 1; }
  if (k.startsWith("kid:")) { const [a, b] = k.slice(4).split("-").map(Number); return (s.fam?.kids || []).some((q) => { const g = (s.t - q.born) / 12; return g >= a && g <= b; }); }
  if (k === "rep") return emp(s) && (s.flags?.sideRep ?? -9) > (s.co.newT ?? -1);  
  if (k === "guest") return (s.sj?.active || []).some((j) => ["pr", "cs", "airbnb", "chicken", "tarot", "tutoring", "carwash", "petsit"].includes(j));  
  if (k === "intern") { const m = s.rel?.[id]?.met; return m == null || s.t - m < 12; }  
  if (k.startsWith("met<")) { const m = s.rel?.[id]?.met; return m == null || s.t - m < +k.slice(4); }  
  if (k.startsWith("coM<")) return emp(s) && (s.co.newT == null || s.t - s.co.newT < +k.slice(4));  
  if (k.startsWith("rank<")) return emp(s) && (s.co.rank || 0) < +k.slice(5);
  return reqHas(s, k);
}
 
export function ok(s, L, id) {
  if (!ON || !L) return true;
  for (const q of Array.isArray(L) ? L : [L]) { const neg = q[0] === "!", has = (neg ? q.slice(1) : q).split("|").some((k) => need1(s, k, id)); if (neg ? has : !has) return false; }
  return true;
}
const row = (g, key) => { const v = F()[g]?.[key]; return Array.isArray(v) ? { need: v } : v || null; };
 
export const fits = (s, g, key, id) => ok(s, row(g, key)?.need, id);
export const timed = (g, key) => (row(g, key)?.need || []).some((q) => /^(wedM|holi|lvM3|cal:)/.test(q));  
 
const swap = (x, S) => (typeof x === "string" ? S.reduce((t, [a, b]) => t.split(a).join(b), x) : Array.isArray(x) ? x.map((y) => swap(y, S)) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, swap(v, S)])) : x);
export function dress(s, g, key, obj, id) { const R = row(g, key); if (!R || ok(s, R.need, id)) return obj; return R.sub ? swap(obj, R.sub) : null; }
 
export const firstSay = (s, id) => { const R = F().say1?.[id]; return ON && R && !ok(s, R.need, id) ? R.say : null; };
 
let _fd = null;
export const seenFirst = (s, id) => { if (!ON || !CT.isNowMate(s, id) || !(s.co?.newT > 0)) return false; if (!_fd && Object.keys(GEN.MOVE?.first || {}).length) _fd = JSON.stringify(GEN.MOVE.first); const n = CHAR[id]?.name; return !!n && !!_fd && _fd.includes(n); };
export const canMeet = (s, id) => { if (CHAR[id]?.rank === "boss" && coWorker(CHAR[id]) && CT.isNowMate(s, id) && CT.bossSwap(s)) return false;   const R = row("meet", id); return !R || ok(s, R.need, id) || !!R.sub; };
 
const CO_RE = /탕비실|구내식당|사내|우리 팀|같은 팀|옆 팀|그쪽 팀|옆자리|회의실|회의 때|회의록|결재|교차 평가|본부 |본부장|휴게실|우리 회사|같은 회사|이 회사|3층|복도에서|엘리베이터/;
export const staleCo = (s, id, text) => ON && coWorker(CHAR[id]) && !CT.isNowMate(s, id) && CO_RE.test(String(text || ""));
export const isCoWorker = (id) => coWorker(CHAR[id]);
export const FIT_ON = () => ON;
export const seminarOk = (s, id) => !coWorker(CHAR[id]) && canMeet(s, id) && !frozen(s, id);  
 
const YOUNG = /학생|취준|준비생|과대|휴학|새내기|학년|인턴|졸업반|복학/;  
export const frozen = (s, id) => ON && (s.startAge || 27) + s.t / 12 >= 35 && YOUNG.test(CHAR[id]?.job || "");
 
export const GROW_Y = 4;
export const grown = (s, c) => ON && !!c && !coWorker(c) && YOUNG.test(c.job || "") && (s?.t || 0) / 12 >= GROW_Y;
 
const grownIntern = (s, c) => { if (!/인턴/.test(c?.job || "") || !coWorker(c)) return null; const m = s?.rel?.[c.id]?.met; if (m == null) return null; const d = (s.t || 0) - m; return d >= 60 ? "대리" : d >= 12 ? "사원" : null; };
export function jobAged(s, c) { const gi = grownIntern(s, c); if (gi) return gi; const j = String(c?.job || ""); if (!grown(s, c)) return j; const m = /([가-힣]+?과)\s*\d학년/.exec(j) || /\(([가-힣]+?과) 졸업\)/.exec(j); return m ? `회사원 · ${m[1]} 출신` : "회사원"; }
 
const earns = (s) => { const L = (s.hist || []).slice(-6); if (!L.length) return false; const a = (k) => L.reduce((t, h) => t + (h[k] || 0), 0) / L.length; return a("side") >= Math.max(150, a("sal")); };
 
export function fork(s, t) {
  if (typeof t !== "string" || t.indexOf("{") < 0) return t;
  return t.replace(/\{(co|sj|pa|sp|wi|wk|gu|ern|wn|js):([^|{}]*)\|([^{}]*)\}/g, (_, k, a, b) => ((k === "js" ? !!s.fam?.spouse && jonOf(s.fam.spouse, s)   : k === "wn" ? (s.sj?.active || []).includes("webnovel") : k === "ern" ? earns(s) : k === "gu" ? need1(s, "guest") : k === "co" ? emp(s) : k === "sj" ? (s.sj?.active || []).length > 0 : k === "sp" ? !!s.fam?.spouse : k === "wk" ? atWork(s) : k === "wi" ? inCal(s, [11, 12, 1, 2]) : need1(s, "parents")) ? a : b));
}
export const mateOf = (s, id) => CT.isNowMate(s, id);
 
export function jobNow(s, c) { if (!coWorker(c)) return jobAged(s, c);   if (CT.isNowMate(s, c.id)) return c.rank === "boss" && CT.bossSwap(s) ? "다른 본부로 간 팀장"   : grownIntern(s, c) || c.job; return "옛 회사 " + String(grownIntern(s, c) || c.job || "사람").replace(/^(우리 회사|우리 팀|회사)\s*/, ""); }
const sideOn = (s) => (s.sj?.active || []).length > 0;
const SIDE_RE = /투잡|부업/;
const chTxt = (ch) => (ch.msg || []).join(" ");
 
export function dressK(s, g, id, o) { if (!ON || !o?.k) return o; const R = row(g, `${id}:${o.k}`); if (!R || ok(s, R.need, id)) return o; return R.sub ? { ...swap(o, R.sub), dressed: true } : o; }
 
export function chatOk(s, id, ch) {
  if (!ON) return true;
  if (!ch.dressed && !fits(s, "chat", `${id}:${ch.k}`, id)) return false;
  if (ch.k === "myjob" && !SJL.sideLive(s)) return false;   if (!sideOn(s) && (ch.k === "myjob" || SIDE_RE.test(chTxt(ch)))) return false;
  return !staleCo(s, id, chTxt(ch));
}
 
const FRIEND_SAL = new Set(["quit", "jobhop", "boss", "haircut", "foodie", "channel", "toast"]);  
export function friendOk(s, id, ch) {
  if (!ON) return true; const c = CHAR[id], R = row("friend", ch.k) || (FRIEND_SAL.has(ch.k) ? { salary: 1, age: [23, 58] } : null);
  if (!sideOn(s) && SIDE_RE.test(chTxt(ch))) return false;
  if (!R) return true; const age = (c?.age || 30) + s.t / 12, j = c?.job || "";
  if (R.shop && (coWorker(c) || !/사장|주인|점주|공방|카페|식당|포차|꽃집|베이커/.test(j))) return false;
  if (R.salary && !(coWorker(c) || /과장|팀장|대리|차장|부장|매니저|사원|주임|책임|선임|은행원|MD|PM|디자이너|기획|인사|재무|마케/.test(j))) return false;
  if (R.age && (age < R.age[0] || age > R.age[1])) return false;
  if (R.single === true && c?.single === false) return false;
  if (R.single === false && c?.single !== false) return false;
  if (R.affMax && (s.rel?.[id]?.aff || 0) > R.affMax) return false;  
  return ok(s, R.need, id);
}
 
export function hevOk(s, id, tier, P) { if (!ON) return true; if (!fits(s, "hev", `${id}:${tier}`, id)) return false; return !P || !staleCo(s, id, `${P.title || ""} ${P.text || ""} ${(P.choices || []).map((c) => [c.t, c.text, c.ok, c.ng].map((x) => (typeof x === "string" ? x : "")).join(" ")).join(" ")}`); }
 
const CR_THEIRS = new Set(["c064", "c067"]);  
export function loveOk(s, g, id, k, o) {
  if (!ON) return true; if (!o?.dressed && !fits(s, g, `${id}:${k}`, id)) return false;
  const t = typeof o === "string" ? o : `${o?.title || ""} ${o?.text || ""} ${o?.q || ""} ${(o?.choices || []).map((c) => `${c.t || ""} ${c.text || ""} ${c.re || ""}`).join(" ")}`;
  if (g === "crisis" && !atWork(s) && /회식/.test(t) && !CR_THEIRS.has(id)) return false;  
  if (!sideOn(s) && SIDE_RE.test(typeof o === "string" ? o : `${o?.text || ""} ${o?.q || ""}`)) return false;
  return !staleCo(s, id, t);
}
 
export function reword(T, g, key) { const S = ON && F()[g]?.[key]; return S ? { ...swap(T, S), k: T.k } : T; }
 
 
let _nm = null;
const KEEP = new Set(["우리", "저희", "옆", "새", "전", "옛", "다른", "그쪽"]);
const upTop = (s, t) => (ON && typeof t === "string" && t.includes("팀장님") && emp(s) && RANKS[s.co?.rank]?.exec ? t.replace(/([가-힣A-Za-z]+ )?팀장님(?!들)/g, (m, p) => { _nm ??= new Set(Object.values(CHAR).map((c) => c.name)); const w = (p || "").trim(); return w && (KEEP.has(w) || _nm.has(w)) ? m : `${p || ""}대표님`; }) : t);
 
const SPJ = { 가: ["이", "가"], 는: ["은", "는"], 를: ["을", "를"], 와: ["과", "와"], 랑: ["이랑", "랑"] };
function spName(s, sc, t) {
  const id = s.fam?.spouse; if (!id || typeof t !== "string" || !t.includes("배우자") || !(sc.onChoose === "l45" || sc.who === id || /^fam_/.test(sc.id || "") || (sc.when?.req || []).includes("married"))) return t;
  const full = CHAR[id]?.name || ""; if (!full) return t; const n = full.length >= 3 ? full.slice(-2) : full, j = (n.charCodeAt(n.length - 1) - 0xac00) % 28 > 0;
  return t.replace(/(?<![가-힣])배우자(가|는|를|와|랑|에게|한테|의|도)?(?= |\.(?!\d)|$)/g, (m, p) => n + (!p ? "" : SPJ[p] ? SPJ[p][j ? 0 : 1] : p));
}
export function forkSc(s, sc) {
  const f = (t) => upTop(s, spName(s, sc, fork(s, t))), g = (o) => (o ? { ...o, text: f(o.text) } : o);
  return { ...sc, title: upTop(s, fork(s, sc.title)), text: f(sc.text), ...(sc.choices ? { choices: sc.choices.map((c) => ({ ...c, t: f(c.t), text: f(c.text), ...(c.textBad ? { textBad: f(c.textBad) } : {}), ...(c.ok ? { ok: g(c.ok) } : {}), ...(c.ng ? { ng: g(c.ng) } : {}) })) } : {}) };
}
