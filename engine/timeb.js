 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import * as RD from "./round.js";
import { hashStr } from "./rng.js"; import * as FIT from "./fit.js";
export const on = () => !!D.TIMEB_ON;
export const TB = {
  job: { pr: 8, cs: 10, insta: 9, airbnb: 7, ucafe: 6, tutoring: 8, webnovel: 10, tarot: 7, petsit: 9, vibe: 10, carwash: 10, buying: 8, chicken: 22, club: 5, pioneer: 9 }, grow: 0.15, growMax: 0.6, crew: 0.6, half: 0.6, halfPay: 25,
  co: 45, rank: [0, 0, 4, 5, 6, 7, 7], crunch: 5, life: 25, rest: 10, spouse: 3, kid: 8, kid2: 4, kidBig: 3, go: [10, 8, 6], car: 7, sleep: 7.5,
  slip: 5.5, slipGap: 4, slipP: 0.3, eye: [0, 0, 3, 5, 7, 9], pushGap: 5, pushP: 0.5,
  fare: [8, 28, 60], out: 0.5, hp: [4, 2, 0],
};
if (typeof process !== "undefined" && process.env?.TBX) Object.assign(TB, JSON.parse(process.env.TBX));
export const GO = [["버스 · 지하철", "싸다. 서서 가느라 몸이 힘들다"], ["급할 때만 택시", "반반. 막차를 놓치면 택시를 탄다"], ["택시", "비싸다. 앉아서 가고 시간이 남는다"]];
const X = { log: () => {}, won: (v) => v + "만", pi: () => 1, eyeM: () => 1, car: () => false, leave: () => false, kidAge: () => [], boss: () => "팀장", fullJob: () => null, bet: () => null, due: () => false };
export function use(o) { Object.assign(X, o); }
const T = () => GEN.TIMEB || {}, hn = (x) => hashStr(String(x)) >>> 0, hu = (x) => (hn(x) % 1000) / 1000;
const live = (s) => on() && !RD.rankLock(s);
const outCo = (s) => !!(s.co?.quit || s.co?.fired);
export const modeOf = (s) => (s.tb?.go ?? 0);
export function crewOf(s, k) { return !!({ pr: s.pr?.sys?.manager, airbnb: s.ab?.cohost, ucafe: s.uc?.agent, tarot: s.tarot?.agent, tutoring: s.tutoring?.agent, vibe: s.vibe?.agent, carwash: s.carwash?.staff > 0, petsit: s.petsit?.staff > 0, buying: s.buying?.staff > 0, chicken: s.chicken?.stores?.some((x) => x.mgr) }[k]); }
export function jobHours(s, k) { const y = Math.max(0, s.t - (s.sj?.rp?.[k]?.t0 ?? s.t)) / 12; return (TB.job[k] || 8) * (1 + Math.min(TB.growMax, y * TB.grow)) * (crewOf(s, k) ? TB.crew : 1) * (s.tb?.half?.[k] ? TB.half : 1) * (X.bet(s, k)?.mul ?? 1) + (X.bet(s, k)?.add || 0); }  
export function week(s) {  
  const out = outCo(s), lv = X.leave(s), A = s.sj?.active || [], ages = X.kidAge(s);
  const co = out || lv ? 0 : TB.co + (TB.rank[s.co.rank] || 0) + (s.co.crunchM ? TB.crunch : 0), go = out || lv ? 0 : X.car(s) ? TB.car : TB.go[modeOf(s)];
  const kidN = ages.filter((a) => a < 7), fam = (s.fam?.spouse ? TB.spouse : 0) + (kidN.length ? TB.kid + (kidN.length - 1) * TB.kid2 : 0) + ages.filter((a) => a >= 7 && a < 16).length * TB.kidBig, jobs = A.map((k) => ({ k, n: D.SIDEJOBS[k]?.n || k, h: jobHours(s, k), half: !!s.tb?.half?.[k], crew: crewOf(s, k) })), jh = jobs.reduce((a, x) => a + x.h, 0);
  const left0 = 168 - co - go - TB.life - TB.rest - fam - jh, lack = Math.max(0, 17.5 - left0), cutL = Math.min(lack, TB.life + TB.rest - 14), cutF = Math.min(lack - cutL, fam * 0.5), cutJ = lack - cutL - cutF;  
  if (cutJ > 0 && jh > 0) for (const x of jobs) x.h *= Math.max(0.2, 1 - cutJ / jh);
  const left = Math.max(17.5, left0), sleep = Math.max(2.5, Math.min(TB.sleep, left / 7));
  return { co, go, life: TB.life + TB.rest - cutL, fam: fam - cutF, jobs, jh: Math.max(0, jh - cutJ), sleep, left: Math.max(0, left - TB.sleep * 7) };
}
export const sleepOf = (s) => (live(s) ? week(s).sleep : TB.sleep);
export const lvOf = (h) => (h < 4 ? 3 : h < 5 ? 2 : h < 6 ? 1 : 0);  
export const recOf = (s) => { if (!live(s)) return 0; const h = sleepOf(s); return Math.round(Math.max(0, 6 - h) * 5) + (outCo(s) || X.leave(s) || X.car(s) ? 0 : TB.hp[modeOf(s)]); };
export const mentalOf = (s) => (live(s) ? [0, 0, 2, 4][lvOf(sleepOf(s))] : 0);
export const apOf = (s) => (live(s) && lvOf(sleepOf(s)) === 3 ? 1 : 0);
export const halfCut = (s, k) => (on() && s?.tb?.half?.[k] ? -TB.halfPay / 100 : 0);  
export function setHalf(s, k, v) { const V = (s.tb ||= {}); V.half ||= {}; if (v) V.half[k] = 1; else delete V.half[k]; }
export function setGo(s, i) { (s.tb ||= {}).go = i; }
export const fareOf = (s, i = modeOf(s)) => Math.round(TB.fare[i] * (outCo(s) || X.leave(s) ? TB.out : 1) * X.pi(s));
export const pays = (s) => live(s) && !X.car(s);  
const pickL = (s, L, k) => { if (!L?.length) return null; const V = (s.tb ||= {}), S = ((V.seen ||= {})[k] ||= []), C = L.filter((x) => !S.includes(x.id)), P = C.length ? C : L, x = P[hn(`${s.seed}|${k}|${s.t}`) % P.length]; S.push(x.id); if (S.length >= L.length) S.splice(0, Math.ceil(L.length / 2)); return x; };
const line = (s, k) => { const L = T()[k] || []; if (!L.length) return ""; const I = ((s.tb ||= {}).i ||= {}), n = I[k] ?? hn(`${s.seed}|${k}`) % L.length; I[k] = (n + 1) % L.length; return L[n % L.length]; };
const fill = (s, t) => { const A = s.sj?.active || [], j = A[hn(`${s.seed}|jb|${s.t}`) % Math.max(1, A.length)]; return String(t || "").split("{job}").join(D.SIDEJOBS[j]?.n || "투잡").split("{rank}").join(D.RANKS[s.co?.rank || 0].n).split("{boss}").join(X.boss(s)); };
const scOf = (s, x, o) => ({ kind: "event", bg: "desk", view: "desk", pace: "keep", onChoose: "timeb", title: fill(s, x.t), text: fill(s, x.x), choices: x.c.map((c) => ({ t: fill(s, c.t), text: fill(s, c.r), eff: {} })), ...o });
export function askScene(s) { const x = T().ask; if (!x) return null; const sc = scOf(s, x, { tag: "출근길", id: "tb_ask", bg: "street", view: "street", tb: { k: "ask" } }); sc.choices.forEach((c, i) => { c.t += ` (한 달 ${X.won(fareOf(s, i))} · ${TB.hp[i] ? `회복 −${TB.hp[i]}` : "안 지친다"} · 주 ${TB.go[i]}시간)`; }); return sc; }
export function slipScene(s) {
  const out = outCo(s), n = (s.sj?.active || []).length, x = pickL(s, (T().slip || []).filter((q) => (!q.w || (q.w === "in") === !out) && (q.k !== "clash" || n >= 2) && (q.k !== "miss" || FIT.need1(s, "guest"))  ), "slip"); if (!x) return null;
  const P = X.pi(s), side = Math.max(0, s.lastSide || 0), v = Math.round(Math.max(40 * P, Math.min(side * 0.25, 300 * P))), atCo = x.k === "doze", sc = scOf(s, x, { tag: "잠이 모자라다", id: "tb_slip", ...(atCo ? {} : ((b) => ({ bg: b, view: b }))({ slip_glass: "cafe", slip_lap: "street", slip_knife: "home" }[x.id] || "home")), tb: { k: "slip", co: atCo ? 1 : 0 } });
  sc.choices[0].eff = atCo ? { boss: -5, eye: 6, mental: -2 } : { cash: -v, cashAs: x.k === "hurt" ? "병원비" : "약속 못 지킨 값" }; sc.choices[1].eff = atCo ? { hp: -14, eye: 3 } : { hp: -16, mental: -4, ap: -1 }; return sc;
}
 
const PUSH = { push_calendar: [1, 3, 4, 8], push_film: [1, 2, 7, 6], push_scout: [1, 4, 6, 5], push_chairs: [1, 5, 2, 8], push_folder: [2, 8, 3, 9], push_ailesson: [2, 4, 6, 11], push_newsys: [2, 7, 4, 9], push_visitor: [2, 3, 9, 9], push_calls: [2, 4, 5, 13], push_taskforce: [2, 6, 7, 8], push_audit: [3, 9, 3, 14], push_merge: [3, 11, 4, 9], push_interview: [3, 5, 8, 13], push_font: [3, 7, 8, 11], push_manual: [3, 10, 3, 12], push_power: [3, 8, 4, 15] };
export function pushScene(s) { const x = pickL(s, T().push, "push"); if (!x) return null; const sc = scOf(s, x, { tag: "회사", id: "tb_push", tb: { k: "push" } }), [w, p, b, e] = PUSH[x.id] || [2, 6, 5, 10], no = [0, 5, 8, 10][w]; sc.tb.p = [p, 0, -no]; sc.choices[0].eff = { ap: -Math.min(w, s.co.rank >= 4 ? 3 : 2), perf: p, boss: b, eye: -e }; sc.choices[1].eff = { ...(w > 1 ? { ap: -1 } : { hp: -3 }), eye: -Math.round(e * 0.3) }; sc.choices[2].eff = { perf: -no, boss: -no + 1, eye: no + 1 }; return sc; }
export function month(s, notes, scenes) {  
  if (!live(s)) return; const V = (s.tb ||= {}), out = outCo(s), lv0 = X.leave(s), A = s.sj?.active || [];
  for (const k of Object.keys(V.half || {})) if (!A.includes(k)) delete V.half[k];
  if (V.go == null && !out && !lv0 && !X.car(s) && T().ask) { const sc = askScene(s); if (sc) { V.go = 0; scenes.push(sc); } }
  const W = week(s), g = lvOf(W.sleep); if (g && s.t % (g === 3 ? 1 : 2) === 0) { const t = line(s, ["", "note6", "note5", "note4"][g]); notes.push(`${t ? t + " " : ""}하루 잠 ${W.sleep.toFixed(1)}시간`); }
  const busy = () => X.due(s) || scenes.some((x) => x.onChoose === "lone" || x.tb?.k === "slip");  
  if (!busy() && W.sleep < TB.slip && (V.sT == null || s.t - V.sT >= TB.slipGap) && hu(`${s.seed}|slip|${s.t}`) < TB.slipP * (g >= 2 ? 1.6 : 1)) { const sc = slipScene(s); if (sc) { V.sT = s.t; scenes.push(sc); } }
  if (!out && !lv0 && s.co.rank >= 2 && A.length >= 2) {
    const e = (TB.eye[Math.min(A.length, TB.eye.length - 1)] + (g ? 1 : 0)) * Math.min(1.3, X.eyeM(s)); s.co.eye = Math.min(100, s.co.eye + e); if (s.t % 3 === 0) { const t = line(s, "eye"); if (t) notes.push(`${fill(s, t)} 회사 눈치 +${Math.round(e)}`); }
    if (!busy() && (V.pT == null || s.t - V.pT >= TB.pushGap) && hu(`${s.seed}|push|${s.t}`) < TB.pushP) { const sc = pushScene(s); if (sc) { V.pT = s.t; scenes.push(sc); } }
  }
}
export function choose(s, i, sc) { const f = sc?.tb; if (f?.k === "ask") { setGo(s, i); return [`${GO[i][0]}로 다닌다 · 한 달 ${X.won(fareOf(s, i))}`]; } if (f?.k === "push") { const p = (f.p || [6, 0, -8])[i] || 0; if (p) { s.co.perf = Math.max(0, Math.min(100, s.co.perf + p)); return [`회사 성과 ${p > 0 ? "+" : "−"}${Math.abs(p)}`]; } } return []; }
export const stale = (s, sc) => { const f = sc?.tb; return !!f && ((f.k === "push" || f.k === "ask" || f.co) && (outCo(s) || X.leave(s))); };
