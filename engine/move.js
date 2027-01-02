 
 
 
 
 
import * as L45 from "./life45.js";  
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import * as FIT from "./fit.js";  
import { CHAR, log, jobMainStat, ageNow, addMoney, mod } from "./core.js";  
import * as CT from "./coteam.js";
import * as H40 from "./hard40.js";  
import * as SJ from "./sj.js";
import * as SEAT from "./coseat.js";  
import { hashStr } from "./rng.js"; import * as BM from "./banmal.js"; import * as PTK from "./ptalk.js";  
import { on as lvOn } from "./leave.js";  
import { outWait } from "./mid40.js"; export { outWait };  

 
export const MV = {
  on: true, max: 2, rejobFree: "fired",  
  tier: { startup: 1, mid: 2, public: 3, big: 4, fin: 4 },  
  docT: { b: 41, rank: 10, step: 6 },  
  doc: { base: 0.5, k: 140, step: 0.05, age: 0.02, ageFrom: 35, cnt: 0.07, lo: 0.05, hi: 0.95, gate: 25, gateP: 0.03, mba: 8, grade: { S: 8, A: 4, B: 0, C: -4, D: -8 }, offSeason: -0.05 },
  docW: { career: 0.6, write: 0.25, resume: 0.12 },  
  path: { hh: 0.10, hhpost: 0, apply: -0.05, refer: 0.25, rejob: 0.1, boom: 0 },  
  intT: { b: 40, rank: 6, step: 5 },  
  intW: { talk: 0.6, job: 0.25, charm: 0.15 },  
  int: { base: 0.5, k: 150, step: 0.03, mental: 250, lo: 0.15, hi: 0.95, gate: 30, gateP: 0.05, refer: 0.10, exp: 0.03, expMax: 0.09, lang: 200, staMin: 30, staP: -0.10, consult: 0.05 },
  pay: { p: 0.95, p40: 0.85, card: 0.10 },  
  season: { m: [3, 4, 9, 10], hi: 1.6, lo: 0.8 },  
  rest: { doc: 3, int: 6, fin: 6, pay: 6 }, mental: { doc: -1, int: -4, fin: -6, pay: -2 },
  eye: { int: 3, int2: 5, boss3: -3 },  
  leak: { p: 0.10, pNear: 0.20, boss: -8, warnAff: 60 },  
  gap: { from: 2, per: 0.04, max: 0.08, iFrom: 6, iPer: 0.02, iMax: 0.04,   cap: [[3, 3], [12, 2], [24, 1]], rest: { doc: 1, int: 2, fin: 2, pay: 1 } },  
  fail: { career: 0.5 }, streakN: 3, buffM: 3, buffK: 0.2, consultCash: [30, 60],
  final: { share: 0.5 },  
  apply: { ap: 1, hp: 2 },
  applyDocPass: true,  
};
const M = () => GEN.MOVE || {};
const u01 = (s, tag) => (hashStr(`${s.seed}|mv|${tag}`) >>> 0) / 4294967296;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const working = (s) => !(s.co?.quit || s.co?.fired);
export const mvOf = (s) => (s.co.mv = s.co.mv && typeof s.co.mv === "object" ? s.co.mv : { st: null, tryN: 0, fails: 0, exp: 0 });
export const movesLeft = (s) => Math.max(0, MV.max - (s.co?.mvN || 0));
export const busy = (s) => !!(s.co?.mv?.st || s.co?.move);
export const resting = (s) => (s.co?.mv?.rest ?? -1) > (s.t ?? 0);
 
 
export function rejobWhy(s) {
  if (!MV.on) return null;
  if (busy(s)) return "이미 지원 결과를 기다리는 중이에요";
  { const w = outWait(s); if (w > 0) return `희망퇴직하고 반년은 회사 밖에서 지내요 · ${w}달 뒤`; }  
  if (resting(s)) return `지난 지원 뒤 쉬는 중이에요 · ${s.co.mv.rest - s.t}달 뒤`;
  if (movesLeft(s) > 0 || MV.rejobFree === "any" || (MV.rejobFree === "fired" && s.co?.fired)) return null;
  return "이직 두 번을 다 쓰고 스스로 나와서 재취업은 막혔어요 · 투잡으로 버텨야 해요";
}
export function canStart(s) { return MV.on && movesLeft(s) > 0 && outWait(s) <= 0   && !busy(s) && !resting(s) && !lvOn(s); }
export const seasonMul = (s) => (MV.season.m.includes(s.cal) ? MV.season.hi : MV.season.lo);
const tierOf = (t) => MV.tier[t] || 2;
const stepOf = (s, to) => Math.max(0, tierOf(to.type) - tierOf(s.co?.type));

 
function gradeBonus(s) { const G = (s.co?.grades || []).slice(-2); return G.reduce((a, g) => a + (MV.doc.grade[g] || 0), 0); }
export function docScore(s) { const W = MV.docW; return W.career * (s.st.career || 0) + W.write * (s.st.write || 0) + W.resume * (s.co?.resume || 0) + gradeBonus(s) + (s.grad?.done && s.grad.k === "mba" ? MV.doc.mba : 0); }
export const docLine = (s, to) => MV.docT.b + MV.docT.rank * (s.co?.rank || 0) + MV.docT.step * stepOf(s, to);
export function intScore(s) { const W = MV.intW, k = jobMainStat(s); return W.talk * (s.st.talk || 0) + W.job * (k ? s.st[k] || 0 : 40) + W.charm * (s.st.charm || 0); }
export const intLine = (s, to) => MV.intT.b + MV.intT.rank * (s.co?.rank || 0) + MV.intT.step * stepOf(s, to);
 
export const gapM = (s) => { if (working(s)) return 0; const q = s.co?.exitT ?? s.co?.quitT ?? s.co?.outT; return q == null ? 0 : Math.max(0, (s.t ?? 0) - q); };
function gapPen(s) { const m = gapM(s) - MV.gap.from; return m > 0 ? Math.min(MV.gap.max, m * MV.gap.per) : 0; }
function gapPenI(s) { const m = gapM(s) - MV.gap.iFrom; return m > 0 ? Math.min(MV.gap.iMax, m * MV.gap.iPer) : 0; }
 
export function gapCap(s) { const m = gapM(s); let c = 4; for (const [mo, top] of MV.gap.cap) if (m > mo) c = top; return c; }
export const gapTypes = (s) => CT.TYPES.filter((ty) => tierOf(ty) <= gapCap(s));
export function gapNote(s) { const m = gapM(s), c = gapCap(s); if (c >= 4) return ""; return `회사를 나온 지 ${m}달 · ${c >= 3 ? "대기업·금융은" : c >= 2 ? "대기업·금융·공기업은" : "스타트업 말고는"} 서류에서 걸러져요`; }
export function docP(s, to, path) {
  if (path === "apply" && MV.applyDocPass && to?.set) return 1;  
  const C = docScore(s), T = docLine(s, to), st = stepOf(s, to), age = ageNow(s);
  if (C < T - MV.doc.gate) return MV.doc.gateP;
  if (to && !working(s) && tierOf(to.type) > gapCap(s)) return MV.doc.gateP;  
  let p = MV.doc.base + (C - T) / MV.doc.k - MV.doc.step * st - MV.doc.age * Math.max(0, age - MV.doc.ageFrom) - MV.doc.cnt * Math.max(0, s.co?.mvN || 0) + (MV.path[path] || 0) + mod(s, "mvDoc", 0) - gapPen(s);
  if (path === "apply" && !MV.season.m.includes(s.cal)) p += MV.doc.offSeason;
  return clamp(p, MV.doc.lo, MV.doc.hi);
}
export function intP(s, to, path) {
  const I = intScore(s), Ti = intLine(s, to), st = stepOf(s, to), v = mvOf(s);
  if (I < Ti - MV.int.gate) return MV.int.gateP;
  let p = MV.int.base + (I - Ti) / MV.int.k - MV.int.step * st + ((s.mental ?? 50) - 50) / MV.int.mental + Math.min(MV.int.expMax, v.exp || 0) - gapPenI(s);
  if (path === "refer") p += MV.int.refer;
  if (to.type === "big" || to.type === "fin") p += Math.max(0, (s.st.lang || 0) - 50) / MV.int.lang;
  if ((s.hp ?? 100) < MV.int.staMin) p += MV.int.staP;
  if (v.buff?.consult) p += MV.int.consult;
  return clamp(p, MV.int.lo, MV.int.hi);
}
export function payP(s) { return Math.min(0.99, (ageNow(s) >= 40 ? MV.pay.p40 : MV.pay.p) + (s.flags?.offer_in_hand ? MV.pay.card : 0)); }
 
export function preview(s, to, path = "hh") { return { doc: docP(s, to, path), int: intP(s, to, path), pay: payP(s) }; }

 
function docWhy(s, to) {
  const T = docLine(s, to), need = T / MV.docW.career;
  const g = { resume: (50 - (s.co?.resume || 0)) / 50, write: (55 - (s.st.write || 0)) / 55, career: (need - (s.st.career || 0)) / Math.max(1, need), grade: gradeBonus(s) < 0 ? 0.5 - gradeBonus(s) / 16 : -1 };
  return pickWhy(s, "doc", g);
}
 
function pickWhy(s, kind, g) {
  const L = Object.entries(g).sort((a, b) => b[1] - a[1]), last = String(mvOf(s).wl?.[kind] || "").split(",")  , x = L.find(([k, v]) => v > 0 && !last.includes(k));
  return x ? x[0] : M()[kind + "_fail"]?.seat ? "seat" : L[0][0];
}
function intWhy(s, to) {
  const Ti = intLine(s, to), k = jobMainStat(s);
  const g = { talk: (Ti - (s.st.talk || 0)) / Ti, job: (Ti - (k ? s.st[k] || 0 : 40)) / Ti, charm: (Ti - (s.st.charm || 0)) / Ti * 0.8, mental: (50 - (s.mental ?? 50)) / 50 };
  return pickWhy(s, "int", g);
}
function finalWhy(s, to) { if (stepOf(s, to) >= 2) return "step"; if (ageNow(s) >= 40) return "age"; if ((s.co?.mvN || 0) >= 1) return "count"; return null; }
const HINT_X = { low: "숫자가 낮았다. 다음엔 지금 연봉에 성과급까지 더한 합계부터 말하자" };  
export const hint = (k) => M().hint?.[k] || HINT_X[k] || "";

 
const coN = (to) => to?.name || "";
function sc(s, T, extra = {}, V = {}) {
  if (!T) return null; if (!working(s)) T = FIT.reword(T, "mv", T.k);  
  const to = mvOf(s).to || {}; T = CT.bossWord(T, CHAR[CT.bossOf(s)]); if (CT.bossSwap(s)) T = CT.noBossName(T);  
  return CT.moveScene(s, T, { co: coN(to), kind: D.COMPANY_TYPES[to.type]?.n || "", boss: CHAR[CT.bossOf(s)]?.name || "팀장", ...V }, extra.onChoose || "mv_x", { tag: "이직", pace: "keep", rpF: { co: coN(to), ...V }  , ...extra });
}
const queue = (s, x) => { if (x) (s.sceneQ = s.sceneQ || []).unshift(x); };

 
 
export function start(s, path, to) {  
  if (path === "rejob") { const why = rejobWhy(s); if (why) return { ok: false, msg: why }; }
  const rejobOk = path === "rejob";
  if (!canStart(s) && path !== "boom" && !rejobOk) return { ok: false, msg: movesLeft(s) <= 0 ? "이번 판 이직은 두 번까지예요" : resting(s) ? "지난 지원 뒤 쉬는 중이에요" : "이미 이직을 진행 중이에요" };
  const v = mvOf(s); to = to || CT.offerFor(s, `${path}|${s.t}`, !working(s) ? gapTypes(s) : path === "rejob" || path === "apply" ? CT.TYPES : null);  
  if (!to && !working(s)) to = CT.offerFor(s, `${path}|${s.t}|w`, CT.TYPES.filter((ty) => tierOf(ty) <= gapCap(s) + 1)) || CT.offerFor(s, `${path}|${s.t}|w2`, CT.TYPES);  
  if (!to) return { ok: false, msg: "갈 수 있는 회사가 없어요" };
  v.st = path === "boom" ? "pass" : "doc"; v.to = to; v.t = s.t; v.path = path; v.tryN = (v.tryN || 0) + 1; v.leak = 0;
  log(s, `${to.name}에 지원했다.`, "work");
  if (path === "boom") return { ok: true, pass: true };
  return { ok: true };
}
 
export function cancel(s) { const v = s.co?.mv; if (!v?.st) return false; v.st = null; delete v.pend; log(s, `${v.to?.name || "지원한 회사"} 지원을 접었다.`, "work"); return true; }
 
export function acceptOffer(s) { const o = s._offer; delete s._offer; return start(s, "hh", o?.set ? o : CT.offerFor(s, `hh|${s.t}`)); }
 
export function offer(s) { const o = CT.offerFor(s, `hho|${s.t}`); if (!o) return null; s._offer = o; return o; }
 
 
export function hhPostScene(s, sc) {
  if (!canStart(s)) return null;
  const o = CT.offerFor(s, `hhp|${s.t}`); if (!o) return null; s._offerP = o;
  const k = CT.knownLine(s, o), ch = sc.choices || [];
  return { ...sc, title: "헤드헌터의 공고", onChoose: "mv_hhpost", text: `리멤바 알림. 헤드헌터가 공고 하나를 보내왔다. "${o.name} ${D.COMPANY_TYPES[o.type]?.n || ""} 경력직 공고예요. 연봉 ${Math.round((CT.CO_MOVE.payUp - 1) * 100)}% 인상 가능합니다." 링크드온에도 같은 사람이 연락했다.${k ? " " + k : ""}${H40.waveLine(s, o.name) ? " " + H40.waveLine(s, o.name) : ""}`,
    choices: [{ t: "지원서를 낸다", eff: { mental: 2 }, text: "경력기술서를 다시 열었다. 서류 결과는 이번 달 말." }, ...ch.slice(1)] };
}
export function chooseHhPost(s, r, i) { const o = s._offerP; delete s._offerP; if (i !== 0) return []; const x = start(s, "hhpost", o?.set ? o : null); return x.ok ? [`${mvOf(s).to?.name || "새 회사"} 지원 · 서류 결과는 이번 달 말`] : [x.msg]; }
export function offerText(s, o) { const k = CT.knownLine(s, o); return `링크드온 메시지가 왔다. "${o.name} ${D.COMPANY_TYPES[o.type]?.n || ""} 포지션, 연봉 ${Math.round((CT.CO_MOVE.payUp - 1) * 100)}% 인상 가능합니다." 겸업 규정은 모른다.${k ? " " + k : ""}${H40.waveLine(s, o.name) ? " " + H40.waveLine(s, o.name) : ""}`; }

 
export function canApply(s) { if (!MV.on) return "없음"; if (lvOn(s)) return "휴직 중이에요"; if (movesLeft(s) <= 0) return "이번 판 이직은 두 번까지예요"; if (busy(s)) return "이미 이직을 진행 중이에요"; if (resting(s)) return `지난 지원 뒤 쉬는 중이에요(${mvOf(s).rest - s.t}달)`; return null; }
 
export function applyOptions(s) {
  return CT.applyList(s).map((x) => ({ ...x, kind: D.COMPANY_TYPES[x.type]?.n || "", pay: D.COMPANY_TYPES[x.type]?.pay || 0, whoN: x.who && CHAR[x.who] ? CHAR[x.who].name : "", wave: H40.waveTag(s, x.name), again: !!(mvOf(s).last && mvOf(s).last.name === x.name && mvOf(s).last.t > s.t - 24) }));
}
 
export function botApplyPick(s) {
  const L = applyOptions(s); if (!L.length) return null;
  const ord = (x) => (CT.initCos(s).sets[x.type]?.ord || ["A", "B"]).indexOf(x.set);
  return L.sort((a, b) => (b.w || 0) - (a.w || 0) || b.pay - a.pay || ord(a) - ord(b))[0].cid;
}
export function applyScene(s, cid) {
  const why = canApply(s); if (why) return { ok: false, msg: why };
  const v = mvOf(s), A = M().apply || [];
  const L = applyOptions(s), pick = L.find((x) => x.cid === (cid || botApplyPick(s)));
  if (!pick) return { ok: false, msg: cid ? "지원할 수 없는 회사예요" : "갈 수 있는 회사가 없어요" };
  const to = { type: pick.type, set: pick.set, name: pick.name, who: pick.who }, again = pick.again;
  const T = again ? A[2] : MV.season.m.includes(s.cal) ? A[0] : A[1];
  v.pend = to;
  const x = sc(s, T, { onChoose: "mv_apply" }, { co: to.name }), wl = H40.waveLine(s, to.name);  
  return { ok: true, scene: { ...x, text: wl ? `${x.text} ${wl}` : x.text, mvTo: to } };
}
 
export function chooseApply(s, r, i, okv, scn) { const v = mvOf(s), to = scn.mvTo || v.pend; delete v.pend; const res = start(s, "apply", to); return res.ok ? [`${to.name} 지원 · ${docP(s, to, "apply") >= 1 ? "서류 통과는 이번 달 말 · 다음 달 면접" : "서류 결과는 이번 달 말"}`] : [res.msg]; }

 
 
export function month(s, notes, scenes) {
  if (!MV.on) return;
  const v = mvOf(s); if (!v.st) return;
  const to = v.to, tag = `${v.tryN}|${v.st}`;
  if (v.st === "doc" && s.t >= v.t) {
    if (u01(s, `doc|${tag}`) < docP(s, to, v.path)) { v.st = "int"; v.t = s.t + 1; notes.push(`${to.name} 서류 합격 · 다음 달 면접`); leakRoll(s, scenes); }
    else fail(s, "doc", docWhy(s, to), scenes, notes);
    return;
  }
  if (v.st === "int" && s.t >= v.t) {
    const p = intP(s, to, v.path), pass = u01(s, `int|${tag}`) < p, payOk = u01(s, `pay|${tag}`) < payP(s);
    halfDay(s, notes);
    const T = rot(s, M().int?.[to.type] || M().int?.big, `int|${to.type}`);
    const x = sc(s, T, { onChoose: "mv_int", noLead: true, bg: to.type === "startup" ? "cowork" : "meeting" });
    if (x) { x.mvPass = pass; x.mvPay = payOk; x.choices = x.choices.map((c, i) => { const src = T.choices?.[i] || {}; return { t: c.t, eff: {}, text: CT.fill(s, (pass ? src.ok?.text : src.ng?.text) || "", { co: to.name }) }; }); x.best = []; scenes.push(x); }
    else resolveInt(s, pass, payOk);
    v.st = "intWait";
  }
}
 
export function chooseInt(s, r, i, okv, scn) { return resolveInt(s, !!scn.mvPass, !!scn.mvPay); }
function resolveInt(s, pass, payOk) {
  const v = mvOf(s), to = v.to, L = [];
  if (!v.st || !to) return ["지원은 이미 접었다"];  
  if (s.co.move?.why === "full") { cancel(s); return ["본잡으로 가기로 해서 지원을 접었다"]; }  
  if (!pass) {
    const fw = finalWhy(s, to), sc2 = [];
    if (fw && u01(s, `fin|${v.tryN}`) < MV.final.share) fail(s, "fin", fw, sc2, L); else fail(s, "int", intWhy(s, to), sc2, L);
    for (const x of sc2.reverse()) queue(s, x);
    return L;
  }
  if (!payOk) { const sc2 = []; fail(s, "pay", s.flags?.offer_in_hand ? "low" : "nocard", sc2, L); for (const x of sc2.reverse()) queue(s, x); return L; }
   
  v.st = null; v.fails = v.fails || 0; v.last = null;
  const P = M().pass?.[v.path === "refer" && to.who && CHAR[to.who] ? "refer" : v.path === "apply" || v.path === "rejob" || v.path === "refer" ? "apply" : "hh"];  
  { let P2 = null; if (v.path === "rejob") { try { P2 = SEAT.passAlt(s); } catch (e) { P2 = null; } } queue(s, sc(s, lvOn(s) && (P2 || P)?.text ? { ...(P2 || P), text: (P2 || P).text.replace("내일 아침 팀장님 얼굴을 어떻게 보지.", "휴직 중이라 팀장님께는 전화로 말해야 한다.") } : { ...(P2 || P), choices: ((P2 || P)?.choices || []).map((c) => (working(s) && /하던 엑셀을 마저/.test(c.text || "") ? { ...c, text: L45.resLine(s, "movelast", c.text) } : c)) }, { onChoose: "mv_x" }, { n: to.who && CHAR[to.who] ? CHAR[to.who].name : "" })); }  
  if (working(s)) { s.co.move = { to, at: s.t + 1, why: v.path === "rejob" ? "rejob" : "move", leak: v.leak || 0 }; L.push(`${to.name} 최종 합격 · 다음 달 말까지 인수인계`); }
  else { s.co.move = { to, at: s.t, why: "rejob" }; L.push(`${to.name} 최종 합격 · 다음 달부터 출근`); }
  delete s.flags?.offer_in_hand;
  return L;
}
 
function halfDay(s, notes) {
  if (!working(s)) return;
  const v = mvOf(s), y = Math.floor(s.t / 12); v.hd = v.hd && v.hd.y === y ? v.hd : { y, n: 0 }; v.hd.n++;
  const e = v.hd.n === 1 ? MV.eye.int : MV.eye.int2; s.co.eye = clamp((s.co.eye || 0) + e, 0, 100); notes.push(`면접 반차 · 회사 눈치 +${e}`);
  if (v.hd.n >= 3) { s.co.boss = clamp((s.co.boss || 0) + MV.eye.boss3, 0, 100); notes.push(`팀장: "요즘 반차가 잦네" · 팀장 호감 ${MV.eye.boss3}`); }
}
 
function leakRoll(s, scenes) {
  if (!working(s)) return;
  const v = mvOf(s), to = v.to, near = !!to.who || to.type === s.co.type;
  if (u01(s, `leak|${v.tryN}`) >= (near ? MV.leak.pNear : MV.leak.p)) return;
  const deep = CT.teamNow(s).filter((id) => id !== CT.bossOf(s)   && (s.rel[id]?.aff || 0) >= MV.leak.warnAff && !s.rel[id]?.spouse).sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0];
  if (deep) { const x = sc(s, M().leak?.warn, { onChoose: "mv_leak", who: deep }, { n: CHAR[deep].name }); if (x) { const ban = BM.eased(s, deep) || !PTK.isJon(CHAR[deep].lines?.hello || "요."); scenes.push(ban ? BM.voice(x, { b: true, peer: CHAR[deep].rank === "peer", w: "너", me: s.me?.name || "나" }) : x); return; } }  
  leakBoss(s, scenes);
}
function leakBoss(s, scenes) { const v = mvOf(s); v.leak = 1; s.co.boss = clamp((s.co.boss || 0) + MV.leak.boss, 0, 100); const x = sc(s, M().leak?.boss, { onChoose: "mv_x" }); if (x) scenes.push(x); }
 
export function chooseLeak(s, r, i, okv, scn) {
  const k = scn.choices?.[i]?.key, v = mvOf(s);
  if (k === "cover") return ["귀띔 덕에 소문이 막혔다"];
  if (k === "own") { s.co.boss = clamp((s.co.boss || 0) - 3, 0, 100); return ["팀장에게 먼저 말했다 · 팀장 호감 −3"]; }
  v.leak = 1; s.co.boss = clamp((s.co.boss || 0) + MV.leak.boss, 0, 100); return [`지원 사실이 팀장 귀에 들어갔다 · 팀장 호감 ${MV.leak.boss}`];
}

 
 
 
function rot(s, T, key) { if (!Array.isArray(T)) return T; if (!T.length) return null; const m = (s.co.mvSeen = s.co.mvSeen || {}), n = m[key] || 0; m[key] = n + 1; return T[n % T.length]; }
function fail(s, kind, why, scenes, notes) {
  const v = mvOf(s), to = v.to;
  const SEC = { doc: "doc_fail", int: "int_fail", fin: "final_fail", pay: "pay_fail" }[kind];
  if (kind === "doc" || kind === "int") (v.wl ||= {})[kind] = [why, ...String(v.wl[kind] || "").split(",")].filter(Boolean).slice(0, 3).join(","); if (to?.type && to.set) (v.bad ||= {})[`${to.type}:${to.set}`] = s.t;  
  const own = why === "resume" && SJ.isActive(s, "cs") && M()[SEC]?.resume_cs && (v.csN || 0) < 2 ? (v.csN = (v.csN || 0) + 1, "resume_cs") : why;  
  const T = rot(s, M()[SEC]?.[own] || Object.values(M()[SEC] || {})[0], `${SEC}|${own}`);
  const x = sc(s, T, { onChoose: "mv_x", tag: "이직", now: 1   }, { hint: hint(why) });
  if (x && !/\{hint\}/.test(T?.text || "") && hint(why)) x.text += " " + hint(why);  
  if (x && SEC === "int_fail" && why === "job" && x.choices[0]?.eff?.stat) { const k = jobMainStat(s) || "career"; x.choices[0].eff = { ...x.choices[0].eff, stat: { [k]: 0.3 } }; }  
  if (x) scenes.push(x);
  const out = !working(s), noRest = false, rk = out ? MV.gap.rest[kind] || 1 : MV.rest[kind] || 3;  
  if (v.fy !== s.year) { v.fy = s.year; v.fails = 0; }  
  v.st = null; v.fails = (v.fails || 0) + 1; v.rest = s.t + rk + (out ? 1 : 0); v.last = { ...to, t: s.t, kind, why };
  if (!out) { s.co.hhT = s.t; s.co.hhGap = Math.max(s.co.hhGap || 0, rk); }
  s.mental = clamp((s.mental ?? 50) + (MV.mental[kind] || 0), 0, 100);
  s.st.career = Math.min(D.STAT_MAX || 200, (s.st.career || 0) + MV.fail.career);
  if (kind === "int" || kind === "fin") v.exp = Math.min(MV.int.expMax, (v.exp || 0) + MV.int.exp);
  if (v.buff?.consult) delete v.buff.consult;
  notes.push(`${to.name} ${{ doc: "서류", int: "면접", fin: "최종", pay: "처우" }[kind]} 탈락 · ${rk}달 쉼${out && kind === "doc" && gapM(s) > MV.gap.from ? ` · 공백 ${gapM(s)}달이 걸렸다` : ""} · 멘탈 ${MV.mental[kind]} · 커리어 +${MV.fail.career}`);
  if (to.who && v.path === "refer" && s.rel?.[to.who]) { s.rel[to.who].aff = Math.min(100, (s.rel[to.who].aff || 0) + 1); notes.push(`${CHAR[to.who].name}: "내가 더 밀어 줄 걸" · 호감 +1`); }
  if (v.fails === MV.streakN) {   const A = sc(s, M().streak?.ask, { onChoose: "mv_streak" }); if (A) scenes.push(A); }
}
 
export function chooseStreak(s, r, i, okv, scn) {
  const k = scn.choices?.[i]?.key, v = mvOf(s), L = []; v.buff = v.buff || {};
  if (k === "study") { v.buff.study = { until: s.t + MV.buffM, stats: ["talk", jobMainStat(s)].filter(Boolean) }; L.push(`면접 스터디 · ${MV.buffM}달 말빨·직무 공부 효율 +${Math.round(MV.buffK * 100)}%`); }
  if (k === "consult") {
    const c = Math.round(MV.consultCash[0] + u01(s, `cons|${s.t}`) * (MV.consultCash[1] - MV.consultCash[0]));
    s.cash -= c; addMoney(s, "exp", "이직 컨설팅", c);
    v.buff.consult = 1; L.push(`컨설팅 ${c}만 원 · 다음 면접 +${Math.round(MV.int.consult * 100)}%p`);
    if (SJ.isActive(s, "cs")) { L.push("남의 경력기술서는 그렇게 고쳐 주면서, 내 건 한 번도 안 봤다."); try { SJ.addInt(s, "cs", 1); } catch (e) {} }  
  }
  if (k === "resume") { v.buff.resume = 1; L.push("다음 경력기술서 업데이트 효과 두 배"); }
  const T = M().streak?.[k]; if (T) queue(s, sc(s, T, { onChoose: "mv_x" }));
  return L;
}
 
export function studyMul(s, stat) { const b = s.co?.mv?.buff?.study; return b && b.until > s.t && b.stats.includes(stat) ? 1 + MV.buffK : 1; }
export function resumeMul(s) { const b = s.co?.mv?.buff; if (b?.resume) { delete b.resume; return 2; } return 1; }
 
export function statusLine(s) {
  const v = s.co?.mv, m = s.co?.move, left = movesLeft(s);
  if (m && m.why === "full") return `본잡 전환 · ${m.at > s.t ? "다음 달 말" : "이번 달 말"} 퇴사(인수인계 중)`;
  if (m?.to) return `${m.to.name} 합격 · ${m.at > s.t ? "다음 달 말" : "이번 달 말"} 퇴사(인수인계 중)`;
  if (v?.st === "doc") return `${v.to.name} 서류 심사 중`;
  if (v?.st === "int" || v?.st === "intWait") return `${v.to.name} 면접 ${v.t > s.t ? "다음 달" : "이번 달"}`;
  if (resting(s)) return `이직 쉬는 중 · ${v.rest - s.t}달 · 남은 이직 ${left}번`;
  const gn = working(s) ? "" : gapNote(s);  
  if (!working(s) && left <= 0 && !rejobWhy(s)) return `남은 이직 0번 · ${s.co?.retired ? "희망퇴직" : "해고·권고사직"} 뒤 재취업은 열려 있어요${gn ? " · " + gn : ""}`;
  return [left < MV.max ? `남은 이직 ${left}번` : "", gn].filter(Boolean).join(" · ");
}
