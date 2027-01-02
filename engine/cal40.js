 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
import * as GEN from "../gen/data.js"; import * as BE from "./bigev.js";
import * as FIT from "./fit.js";  
import { CHAR, won, fireInfo } from "./core.js";
import * as RD from "./round.js";
import { atWork } from "./leave.js";  
import * as D from "./defs.js"; import * as CTX from "./ctx.js";
import * as CT from "./coteam.js";
import * as MVJ from "./move.js";
import * as AL from "./alum.js";
import * as PL from "./place.js";
import * as HD from "./hidden.js";
import * as H2 from "./hidden2.js";
import * as G45 from "./goal45.js";
import * as SAGA from "./saga.js";  
import { hashStr } from "./rng.js";

export const C40 = { y0: 14, y1: 23, bigAt: [1, 3], halfA: [4, 6], halfB: [7, 10] };  
const T = () => GEN.LONGGAME?.cal40 || {};
const YR = (t) => Math.floor(t / 12) + 1;
const hn = (str) => hashStr(String(str)) >>> 0;
const out = (s) => !!(s.co?.quit || s.co?.fired);
const st = (s) => { const c = (s.c40 = s.c40 && typeof s.c40 === "object" ? s.c40 : {}); c.b = c.b || {}; c.h = c.h || {}; c.n = c.n || {}; return c; };
const JN = (j) => D.SIDEJOBS[j]?.n || j;
const OWN_K = ["pub", "cafe", "gym", "realty"];  
const OWNER = { pub: "x12", gym: "x13", cafe: "x11", realty: "x07" };
const TENY = 120;  
const tenYr = (s, k) => { const R = s.reg?.[k]; const t0 = R?.gt?.[1]; return t0 != null && s.t - t0 >= TENY; };
 
function vPick(s, key, L) { L = L || []; if (!L.length) return null; const C = st(s), n = C.n["v:" + key] || 0; const h = hn(`${s.seed}|c40|${key}`); for (let i = n; i < L.length; i++) { const v = L[(i + h) % L.length]; if (CTX.ok(s, v)) return { v, use: () => { C.n["v:" + key] = i + 1; } }; }   return null; }

 
export function month(s, notes, scenes) {
  if (!s || RD.isR1(s) || s.over || s.ended || !s.sj || s.cal === 12) return;
  const y = YR(s.t), mi = s.t % 12; if (y < C40.y0 || y > C40.y1) return;
  if ((scenes || []).some((x) => x && x.yrk)) return;  
  const C = st(s);
   
  if (C.b[y] === undefined) {
    const at = C40.bigAt[0] + (hn(`${s.seed}|c40b|${y}`) % (C40.bigAt[1] - C40.bigAt[0] + 1));
    if (mi >= at && y !== 19 && SAGA.bigYear(s, y)) { C.b[y] = "saga"; C.b["d" + y] = 1; }  
    else if (mi >= at) {
      let res = null; try { res = (BIG[y] || (() => "none"))(s, y); } catch (e) { console.warn("[40대 달력]", y, e); res = "none"; }
      if (typeof res === "string") C.b[y] = res; else { C.b[y] = res.code; scenes.push(res.sc); return; }
    }
  }
   
  for (const [h, w] of [["a", C40.halfA], ["b", C40.halfB]]) {
    const k = y + h; if (C.h[k] !== undefined) continue;
    const at = w[0] + (hn(`${s.seed}|c40h|${k}`) % (w[1] - w[0] + 1));
    if (mi < at) continue;
    if (mi > w[1] + (h === "a" ? 0 : 1)) { C.h[k] = "late"; continue; }  
    if (C.b["d" + y] === 1 && !(y === 23 && h === "a")) {  
      C.b["d" + y] = 2; let res = null; try { res = (BIG[y] || (() => "none"))(s, y); } catch (e) { console.warn("[40대 달력]", y, e); res = null; }
      if (res && typeof res === "object" && res.sc) { C.h[k] = "big:" + res.code; res.sc.pace = "soft"; scenes.push(res.sc); return; }
    }
    const sc = y === 23 && h === "a" ? closeScene(s, y) : smallScene(s, y);
    C.h[k] = sc ? sc.c40k : "none"; if (sc) { scenes.push(sc); return; }
  }
}

 
function fillT(s, t, V) {
  let x = CT.fill(s, String(t || ""), V);
  for (const [k, v] of Object.entries(V || {})) if (v != null) x = x.split("{" + k + "}").join(String(v));
  return x;
}
const OWN_BG = { gym: "gym", cafe: "cafe", pub: "pub", realty: "realty", library: "library", officest: "alley", alley: "alley" };  
function mkScene(s, y, grp, v, o = {}) {
  const V = o.V || {}, G = T()[grp] || {};
  return { kind: "event", tag: o.tag || G.tag || "40대", title: fillT(s, v.title, V), text: fillT(s, v.text, V), bg: o.bg || G.bg || "street", onChoose: "c40", pace: o.pace || "keep", stem: o.stem || "etc", yrk: y,
    ...(o.who ? { who: o.who, expr: "smile" } : o.spk || v.spk ? { spk: o.spk || v.spk } : {}), c40k: o.k || grp, c40to: o.to || null, c40pk: o.pk || null, c40rv: o.rv || null,
    choices: (v.choices || []).map((c) => ({ t: fillT(s, c.t, V), eff: { ...(c.eff || {}) }, text: fillT(s, c.text, V), ...(c.key ? { key: c.key } : {}) })) };
}
const done = (code, sc) => ({ code, sc });
const byOut = (s, grp) => ((out(s) ? (T()[grp] || {}).out : (T()[grp] || {}).work) || []).filter((v) => vReq(s, v));
const WAVE_SKIP = new Set(["public", "startup"]);  
function plainBig(s, y, grp, stem) { if (!out(s) && !atWork(s)) return null;   if (/^wave/.test(grp) && !out(s) && WAVE_SKIP.has(s.co?.type)) return null; const p = vPick(s, grp + (out(s) ? ".out" : ".work"), byOut(s, grp)); if (!p) return null; p.use(); return done(grp, mkScene(s, y, grp, p.v, { stem, V: { yrs: Math.max(1, Math.round(stay(s) / 12)) } })); }
 
const fb = (s, y) => hintBig(s, y) || shopBig(s, y) || "none";
const BIG = {
  14: (s, y) => plainBig(s, y, "h40a", out(s) ? "etc" : "co") || fb(s, y),
  15: (s, y) => offerBig(s, y) || fb(s, y),
  16: (s, y) => shopBig(s, y) || hintBig(s, y) || "none",
  17: (s, y) => plainBig(s, y, "wave2", out(s) ? "etc" : "co") || fb(s, y),
  18: (s, y) => hintBig(s, y) || shopBig(s, y) || "none",
  19: () => "g45",  
  20: (s, y) => ((s.fam?.kids || []).length ? "kidslot"   : hintBig(s, y) || shopBig(s, y) || offerBig(s, y) || "none"),
  21: (s, y) => plainBig(s, y, "wave3", out(s) ? "etc" : "co") || fb(s, y),
  22: (s, y) => retireBig(s, y) || fb(s, y),
  23: (s, y) => lastBig(s, y) || "none",
};
 
function offerBig(s, y) {
  if (!(out(s) ? !MVJ.rejobWhy(s) : MVJ.canStart(s))) return null;  
  const G = T().offer || {}, mates = (() => { try { return AL.oldMates(s).filter((id) => CHAR[id] && s.rel[id] && !s.rel[id].spouse && !s.rel[id].lover); } catch (e) { return []; } })();
  const id = mates.find((m) => { try { const o = CT.otherCoOf(s, m); return !!o && (!out(s) || MVJ.gapTypes(s).includes(o.type)); } catch (e) { return false; } });  
  if (id) { const to = CT.otherCoOf(s, id), p = vPick(s, out(s) ? "offer.outm" : "offer.mate", out(s) ? (G.out || []).filter((v) => v.need === "mate") : G.mate); if (p) { p.use(); return done("offer", mkScene(s, y, "offer", p.v, { who: id, to, stem: "ppl", V: { n: CHAR[id].name, co: to.name } })); } }
  let to = null; try { to = CT.offerFor(s, `c40|${s.seed}`, out(s) ? MVJ.gapTypes(s) : null); } catch (e) { to = null; } if (!to) return null;
  const L = out(s) ? (G.out || []).filter((v) => v.need !== "mate") : G.friend || [], p = vPick(s, out(s) ? "offer.out" : "offer.friend", L); if (!p) return null; p.use();
  return done("offer", mkScene(s, y, "offer", p.v, { to, stem: "co", V: { co: to.name } }));
}
 
const HEIR = (s, k) => ((k === "pub" || k === "realty") && PL.gradeOf(s, k) >= 4) || (k === "gym" && PL.gradeOf(s, k) >= 3)  ;  
function shopBig(s, y) {
  const G = T().shop || {}, own = OWN_K.filter((k) => PL.gradeOf(s, k) >= 2 && !PL.gone(s, k) && tenYr(s, k) && !HEIR(s, k)).sort((a, b) => (s.reg[b].n || 0) - (s.reg[a].n || 0))[0];
  if (own) { const p = vPick(s, "shop.own", G.own); if (p) { p.use(); return done("shop", mkScene(s, y, "shop", p.v, { spk: OWNER[own], pk: own, bg: OWN_BG[own], V: { place: PL.nameOf(own) } })); } }
  const pl = PL.KEYS.filter((k) => (s.reg?.[k]?.n || 0) > 0 && tenYr(s, k)).sort((a, b) => (s.reg[b].n || 0) - (s.reg[a].n || 0))[0];
  const L = (G.plain || []).filter((v) => v.need !== "place" || pl), p = vPick(s, "shop.plain", L); if (!p) return null; p.use();
  return done("shop", mkScene(s, y, "shop", p.v, { bg: pl ? OWN_BG[pl] : undefined, V: { place: pl ? PL.nameOf(pl) : "" } }));
}
 
function hintBig(s, y) {
  const G = T().hint || {};
  let L = []; try { L = [...HD.revCand(s).map((x) => ({ sys: 1, ...x })), ...H2.h2RevCand(s).map((x) => ({ sys: 2, ...x }))]; } catch (e) { L = []; }
  L = L.filter((x) => !(out(s) && ["tf", "vibe"].includes(x.k)));  
  if (L.length) { const x = L[hn(`${s.seed}|c40rv|${y}`) % L.length], n0 = ((x.sys === 1 ? s.hid?.j : s.h2?.p)?.[x.k]?.rev || 0) > 0  , p = n0 ? vPick(s, "hint.revN", G.revN) : vPick(s, "hint.rev", G.rev); if (p) { p.use(); return done("hint", mkScene(s, y, "hint", p.v, { stem: "sj", rv: { sys: x.sys, k: x.k }, V: { path: x.n, cond: x.t } })); } }
  const act = (s.sj?.active || []).slice().sort((a, b) => (s.sj.rp?.[a]?.t0 ?? 999) - (s.sj.rp?.[b]?.t0 ?? 999)); if (!act.length) return null;
  const p = vPick(s, "hint.job", G.job); if (!p) return null; p.use();
  return done("hint", mkScene(s, y, "hint", p.v, { stem: "sj", V: { sj: JN(act[0]) } }));
}
function retireBig(s, y) {
  const L = byOut(s, "retire"), p = vPick(s, "retire" + (out(s) ? ".out" : ".work"), L); if (!p) return null; p.use();
  const sv = !out(s) && stay(s) < 36 && p.v.text ? { ...p.v, text: p.v.text.replace("나는 지금 {yrs}년째다.", "나는 회사를 옮긴 지 3년이 안 됐다.") } : p.v;  
  return done("retire", mkScene(s, y, "retire", sv, { stem: out(s) ? "etc" : "co", V: { yrs: Math.max(1, Math.round(stay(s) / 12)) } }));
}
 
function lastBig(s, y) {
  let k = s.g45?.k || (s.fireAt ? "more" : "fire"); if (k === "fam" && !s.fam?.spouse && !(s.fam?.kids || []).length) k = "fire";   const G = T().last || {}, L = (G[k] || G.fire).filter((v) => vReq(s, v)), p = vPick(s, "last", L); if (!p) return null; p.use();
  const V = lastV(s, k);
  return done("last", { ...mkScene(s, y, "last", p.v, { k: "last", stem: "etc", V: { ...V, rank: D.RANKS[s.co?.rank]?.n || "" } }), c40v: { k, ...V } });
}
const lastV = (s, k) => { const gi = (k === s.g45?.k && G45.info(s)) || G45.infoOf(s, k);   return { goal: won(Math.round(gi.goal || 0)), pct: gi.pct, prep: gi.prep ?? 0, need: gi.need ?? "", fm: gi.fm ?? 0 }; };
 
export function nowV(s, sc) {
  const a = sc?.c40v; if (!a) return sc; const b = lastV(s, a.k); let t = String(sc.text || "");
  if (b.pct != null) t = t.split(`${a.pct}%`).join(`${b.pct}%`); if (a.goal !== b.goal) t = t.split(a.goal).join(b.goal);
  if (a.need !== "") t = out(s) && b.prep >= b.need ? t.replace(`전업 준비도 ${a.prep}/${a.need}. `, "") : t.replace(`${a.prep}/${a.need}`, `${b.prep}/${b.need}`);
  return { ...sc, text: t };
}
function closeScene(s, y) {
  const p = vPick(s, "close", (T().close || {}).all); if (!p) return null; p.use();
  return mkScene(s, y, "close", p.v, { k: "close", pace: "soft", V: { left: Math.max(1, Math.round((50 - s.age) * 12)) } });  
}
 
const REQ = { emp: (s) => atWork(s), out: (s) => out(s), eat: (s) => ["pub", "cafe"].includes(OWN_K.filter((k) => PL.gradeOf(s, k) >= 1 && !PL.gone(s, k)).sort((a, b) => (s.reg[b].n || 0) - (s.reg[a].n || 0))[0]), long: (s) => stay(s) >= 36, gone24: (s) => out(s) && gone(s) >= 24 };  
const stay = (s) => (out(s) ? 0 : s.co?.newT != null ? s.t - s.co.newT : (s.co?.years || 0) * 12),   gone = (s) => (s.co?.exitT != null ? s.t - s.co.exitT : s.moments?.quit != null ? s.t - s.moments.quit : 99);
const vReq = (s, v) => (!v.req || REQ[v.req]?.(s) !== false) && (!v.cal || v.cal.includes(s.cal)) && (!v.age || ((s.startAge || 27) + s.t / 12 >= v.age[0] && (s.startAge || 27) + s.t / 12 < v.age[1] + 1));
function smallScene(s, y) {
  const S = T().small || {}, C = st(s);
  const mates = (() => { try { return AL.oldMates(s).filter((id) => CHAR[id] && s.rel[id] && !s.rel[id].spouse && !s.rel[id].lover); } catch (e) { return []; } })();
  const own = OWN_K.filter((k) => PL.gradeOf(s, k) >= 1 && !PL.gone(s, k)).sort((a, b) => (s.reg[b].n || 0) - (s.reg[a].n || 0))[0];
  const act = s.sj?.active || [];
  const okK = (k, g) => !(k === "eyes" && s.seen?.life_reading_glasses != null)   && !(k === "checkup" && BE.has(s, "check"))   && (!g.req || REQ[g.req]?.(s) !== false) && (g.need !== "mate" || mates.length) && (g.need !== "owner" || own) && (g.need !== "sj" || act.length);
  const vOk = (g) => (g.v || []).filter((v) => vReq(s, v));
  const L = Object.entries(S).filter(([k, g]) => okK(k, g) && (C.n["v:s." + k] || 0) < vOk(g).length);
  if (!L.length) return null;
  const lo = Math.min(...L.map(([k]) => C.n["v:s." + k] || 0)), M = L.filter(([k]) => (C.n["v:s." + k] || 0) === lo);
  const [k, g] = M[hn(`${s.seed}|c40s|${y}|${s.t}`) % M.length];
  const p = vPick(s, "s." + k, vOk(g)); if (!p) return null;
  const who = g.need === "mate" ? mates[hn(`${s.seed}|c40m|${y}`) % mates.length] : null;
  const V = { place: own ? PL.nameOf(own) : "", sj: act.length ? JN(act[0]) : "", n: who ? CHAR[who].name : "", rank: D.RANKS[s.co?.rank]?.n || "" };
  p.use();
  return mkScene(s, y, "small", p.v, { k, tag: g.tag, bg: g.need === "owner" ? OWN_BG[own] || g.bg : p.v.bg || g.bg, pace: "soft", stem: g.tag === "회사" ? "co" : g.tag === "투잡" ? "sj" : g.tag === "옛 동료" ? "ppl" : "etc", ...(who ? { who } : g.need === "owner" ? { spk: OWNER[own] } : g.spk ? { spk: g.spk } : {}), V });
}

 
export function choose(s, r, i, okv, sc) {
  const key = sc?.choices?.[i]?.key, L = [];
  if (!key) return L;
  if (key === "resume") { if (!out(s)) { s.co.resume = Math.min(100, (s.co.resume || 0) + 15); L.push("이력서 +15 · 헤드헌터 제안 확률 +"); } }
  else if (key === "apply") {
    const to = sc.c40to; if (!to) { L.push("그 자리는 이미 찼다고 한다"); return L; }
    if (sc.who && s.rel[sc.who]) { s.rel[sc.who].referBy = sc.who; s.rel[sc.who].last = s.t; }
    const path = out(s) ? "rejob" : sc.who ? "refer" : "apply";
    let res = null; try { res = MVJ.start(s, path, to); } catch (e) { res = { ok: false, msg: "지금은 지원할 수 없어요" }; }
    L.push(res.ok ? `${to.name} 지원 · 서류 결과는 이번 달 말` : res.msg);
  } else if (key === "let") { const k = sc.c40pk; if (k) { const B = (s.reg = s.reg || {}); (B._gone = B._gone || {})[k] = s.t; L.push(`${PL.nameOf(k)} 주인이 가게를 넘기기로 했다`); } }
  else if (key === "rev") { const x = sc.c40rv; if (x) { const l = x.sys === 1 ? HD.hidReveal(s, x.k, 1) : H2.h2Reveal(s, x.k, 1); if (l) L.push(l); } }
  return L;
}
 
export function demo(s, y) {
  const keep = JSON.stringify(s.c40 || null); let res = null;
  try { res = (BIG[y] || (() => null))(s, y); } finally { s.c40 = JSON.parse(keep); if (s.c40 === null) delete s.c40; }
  return res && typeof res === "object" ? res.sc : null;
}
