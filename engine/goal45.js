 
 
 
 
 
 
 
import * as GEN from "../gen/data.js";
import { won, fireInfo, jo } from "./core.js";
import * as RD from "./round.js";
import * as D from "./defs.js";
import * as BIG from "./big.js";
import * as FP from "./fullprep.js";

export const G45 = { age: 45, last: 48, half: 0.5, prep: 70, famN: 24, more: 1.5, botFire: 0.6, botPrep: 50 };  
const T = () => GEN.LONGGAME?.g45 || {};
const ageAt = (s, t) => (s.startAge ?? 27) + t / 12;
const NAME = { fire: "끝까지 파이어", half: "반파이어", full: "전업 투잡", fam: "가족 엔딩", more: "더 큰 파이어" };
const END = { fire: "fire", half: "half", full: "boss", fam: "famtime", more: "fireplus" };  
export const ENDN = { half: "반파이어로 맞은 쉰", boss: "투잡 사장으로 끝", famtime: "가족과 보낸 다섯 해", fireplus: "파이어 뒤 한 번 더" };
const fill = (t, V) => String(t || "").replace(/\{(\w+)\}/g, (m, k) => (V[k] != null ? String(V[k]) : m));
 
const KN = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"], AGEK = { 45: "마흔다섯", 46: "마흔여섯", 47: "마흔일곱", 48: "마흔여덟", 49: "마흔아홉" };
export function leftOf(s) {
  const end = RD.endAgeOf(s), a = ageAt(s, s.t), ai = Math.floor(a + 1e-9), mo = Math.max(1, Math.round((end - a) * 12)), y = Math.max(1, end - ai);
  return { end, age: ai, y, mo, ageK: AGEK[ai] || `${ai}세`, yK: KN[y] || String(y), endK: end === 50 ? "쉰" : `${end}세`, famN: Math.max(6, Math.min(G45.famN, Math.round((G45.famN * mo) / 60))) };
}
export function bestPrep(s) { let b = 0; for (const j of s.sj?.active || []) { try { b = Math.max(b, FP.prepOf(s, j)); } catch (e) {   } } return b; }
export const chosen = (s) => !!s?.g45?.k;

 
export function month(s, scenes) {
  if (!s || s.g45 || RD.isR1(s) || s.over || s.ended || !s.sj) return;
  const a = ageAt(s, s.t); if (a < G45.age || a >= G45.last) return;  
  s.g45 = { sh: s.t };
  scenes.push(scene(s));
}
 
export function famMonth(s) {
  const G = s.g45; if (!G?.k || G.fmT === s.t) return;
  if (s.flags?.familyThisMonth === s.t || s.fam?.lastVisit === s.t) { G.fm = (G.fm || 0) + 1; G.fmT = s.t; }
}
export function scene(s) {
  const X = T(), fi = fireInfo(s), fired = !!s.fireAt, P = X.pick || {};
  const LF = leftOf(s), V = { nw: won(Math.round(fi.nw)), goal: won(Math.round(fi.need ?? fi.target)), pct: Math.round(fi.ratio * 100), age: s.fireAt || "", nowK: LF.ageK, left: LF.y, leftK: LF.yK, endK: LF.endK, need: LF.famN };
  const ks = fired ? ["more", "full", "fam"] : ["fire", "half", "full", "fam"];
  const choices = ks.map((k) => { const I = infoOf(s, k, true), p = P[k] || {}; return { t: `${p.t || NAME[k]} · ${fill(p.d || "", { goal: won(Math.round(I.goal || 0)), pct: I.pct, prep: I.prep ?? 0, need: I.need ?? "" })}`, eff: {}, text: fill(p.text || "", V), key: k }; });
  return { kind: "event", tag: "마지막 5년", title: fill(fired ? X.firedTitle || "파이어 뒤 {leftK} 해" : X.title || "마지막 {left}년", V), text: fill(fired ? X.firedText : X.text, V), bg: "home", onChoose: "g45", pace: "keep", stem: "etc", yrk: 19, g45: 1, choices };
}
export function choose(s, r, i, okv, sc) {
  const k = sc?.choices?.[i]?.key; if (!k) return [];
  const fi = fireInfo(s);
  const LF = leftOf(s); s.g45 = { ...(s.g45 || {}), k, t: s.t, base: Math.round(fi.target), p0: +fi.ratio.toFixed(3), fm: 0, fn: LF.famN, ly: LF.y };  
  const I = info(s);
  return [`마지막 5년 목표: ${NAME[k]} · ${I.conds.map((x) => x.t).join(" · ")}`];
}
 
export function botPick(s, sc, want) {
  const ix = (k) => (sc.choices || []).findIndex((c) => c.key === k);
  if (want && ix(want) >= 0) return ix(want);
  if (s.fireAt) return Math.max(0, ix("more"));
  if (fireInfo(s).ratio >= G45.botFire) return Math.max(0, ix("fire"));
  if (BIG.isFull(s) && bestPrep(s) >= G45.botPrep) return Math.max(0, ix("full"));
  return Math.max(0, ix("half"));
}

 
 
export function infoOf(s, k, pre) {
  const fi = fireInfo(s), G = s.g45 || {}, base = pre || !G.base ? fi.target : G.base, end = RD.endAgeOf(s), atEnd = s.ended === "age";
  const pc = (v) => Math.max(0, Math.round(v * 100));
  if (k === "fire") { const r = fi.ratio; return { k, n: NAME[k], goal: fi.need ?? fi.target, pct: pc(Math.min(3, r)), conds: [{ t: `파이어 기준 채우기(지금 ${pc(Math.min(1, r))}%)`, ok: r >= 1 || !!s.fireAt }, { t: "파이어 선언", ok: !!s.fireAt }], ok: !!s.fireAt }; }
  if (k === "half") { const g = fi.target * G45.half, r = fi.nw / Math.max(1, g); return { k, n: NAME[k], goal: g, pct: pc(Math.min(3, r)), conds: [{ t: `순자산 ${won(Math.round(g))} (지금 ${pc(Math.min(1, r))}%)`, ok: r >= 1 }, { t: `${end}세까지 버티기`, ok: atEnd }], ok: r >= 1 }; }
  if (k === "more") { const g = base * G45.more, r = fi.nw / Math.max(1, g); return { k, n: NAME[k], goal: g, pct: pc(Math.min(3, r)), conds: [{ t: `순자산 ${won(Math.round(g))} (지금 ${pc(Math.min(1, r))}%)`, ok: r >= 1 }], ok: r >= 1 }; }
  if (k === "full") { const p = bestPrep(s), fu = BIG.isFull(s); return { k, n: NAME[k], goal: 0, prep: p, need: G45.prep, pct: Math.round((p / G45.prep) * 100), conds: [{ t: `전업 준비도 ${p}/${G45.prep}`, ok: p >= G45.prep }, { t: "퇴사하고 투잡을 본업으로", ok: fu }], ok: p >= G45.prep && fu }; }
  if (k === "fam") { const m = G.fm || 0, N = G.fn || (pre ? leftOf(s).famN : G45.famN); return { k, n: NAME[k], goal: 0, fm: m, need: N, pct: Math.round((m / N) * 100), conds: [{ t: `가족과 보낸 달 ${m}/${N}`, ok: m >= N }], ok: m >= N }; }
  return null;
}
export function info(s) {
  const k = s?.g45?.k; if (!k) return null;
  const I = infoOf(s, k); if (!I) return null;
  return { ...I, end: END[k], have: I.conds.filter((x) => x.ok).length, m: I.conds.length, short: k === "full" ? `${I.prep}/${I.need}` : k === "fam" ? `${I.fm}/${I.need}` : `${Math.min(999, I.pct)}%` };
}
 
export function goalLine(s) { const I = info(s); return I ? { k: I.end, n: `마지막 5년 · ${I.n}`, conds: I.conds, have: I.have, m: I.m } : null; }
 
export function endsOf(s) {
  const I = info(s); if (!I || s.over || s.ended !== "age" || I.k === "fire") return [];
  return I.ok ? [END[I.k]] : [];
}
export function endCard(s) {
  const I = info(s); if (!I || (s.ended !== "age" && s.ended !== "fire")) return null;
  const E = T().ends || {}, yK = KN[s.g45?.ly] || "다섯";
  if (s.ended === "fire" && I.k !== "fire" && I.k !== "more") return { n: I.n, hit: true, line: fill(E.early || "고른 목표보다 먼저 파이어까지 닿았다.", { n: jo(I.n, "을", "를"), leftK: yK }), conds: I.conds };  
  const hit = I.k === "fire" ? !!s.fireAt : I.ok;
  return { n: I.n, hit, line: fill(hit ? (I.k === "fire" ? "고른 그대로 파이어까지 닿았다." : E[{ half: "half", full: "boss", fam: "famtime", more: "fireplus" }[I.k]] || "") : E.miss || "", { leftK: yK }), conds: I.conds };
}
 
export function endTitle(s) { const I = info(s); if (!I || I.k === "fire" || s.fireAt || !I.ok) return ""; return ENDN[END[I.k]] || ""; }
