 
 
 
 
import * as P5 from "./jobs/pioneer5.js";  
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import * as FIT from "./fit.js";  
import { CHAR, jo, log, addAff, applyEff, workNeed, quitCompany, netWorth, clientOk } from "./core.js";
import * as CT from "./coteam.js";
import * as MVJ from "./move.js";
import * as SJ from "./sj.js";
import { on as lvOn } from "./leave.js";  
import { hashStr } from "./rng.js";
import * as BM from "./banmal.js"; import { isJon } from "./ptalk.js";  

 
export const AL = {
  on: true,
  byeMin: 45, byeMax: 2,  
  byeEff: { thanks: 4, smile: 1, promise: 0 },
  counterM: 24, counterBoss: 10,  
  boss: { hold: 60, go: 40 },  
  stay: { pay: 1.06, pts: 1, aff: 5, again: 24, againBoss: -10 },  
  goAff: 3, useNg: -8, usePay: 0.05,
  party: { go: 3, skip: -3 },
  tier: { deep: 60, near: 35 }, decay: { to: 30, months: 12, acqCap: 15, lostM: 6 },
  gap: { ev: 1, per: 12, same: 24  , chat: 5, chatMax: 5 },  
  promiseM: 6, boomM: [24, 48],
  rum: { gap: 6, max: 6, react: { deep: 4, near: 2, bad: 0, hold: 5, go: 4, cold: 3 }, laughEye: 6 },
   
  ceo: { path: "advisor", fee: 150, months: 12, fame: 3 },
  lecture: { fame: 30, fee: [60, 150] },
  x0: { from: 12, gap: 12 },
};
const A = () => GEN.ALUM || {};
const u01 = (s, tag) => (hashStr(`${s.seed}|al|${tag}`) >>> 0) / 4294967296;
const pickH = (s, tag, L) => (L?.length ? L[Math.floor(u01(s, tag) * L.length)] : null);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const working = (s) => !(s.co?.quit || s.co?.fired);
 
const ALS = typeof process !== "undefined" && process.env?.ALSTAT ? { leave: 0, bossV: [], br: {}, pick: {}, chat: 0, runs: new Set(), ev: {}, rum: 0, why: {} } : null;
if (ALS) process.on("exit", () => { const v = ALS.bossV.sort((a, b) => a - b), q = (f) => v.length ? v[Math.floor((v.length - 1) * f)] : "-"; console.error("ALSTAT " + JSON.stringify({ leave: ALS.leave, why: ALS.why, bossP25: q(0.25), bossMed: q(0.5), bossP75: q(0.75), br: ALS.br, pick: ALS.pick, chatPerRun: +(ALS.chat / Math.max(1, ALS.runs.size)).toFixed(1), runs: ALS.runs.size, ev: ALS.ev, rum: ALS.rum })); });
const book = (s) => (s.alum = s.alum && typeof s.alum === "object" ? s.alum : {});
const meta = (s) => (book(s)._ = book(s)._ || { evT: -99, chatT: -99, x0: {}, used: {} });
const ppl = (s) => Object.keys(book(s)).filter((k) => k !== "_" && CHAR[k] && s.rel?.[k] && !CT.isNowMate(s, k));  
const cidName = (s, cid) => (s.cos?.hist || []).find((h) => h.cid === cid)?.name || "";
const coKind = (s, cid) => (cid === "first" ? (s.cos?.hist?.[0]?.type || s.co?.type) : cid.split(":")[0]);
const BOSS_CALL = new Set(["al_rumor_s2_4", "al_rumor_s3_4", "al_rumor_job_6"]);
const roleOf = (c) => (c.team ? (CT.TX(c.id).us === false ? "other" : c.rank || "peer") : c.rank === "boss" ? "boss" : c.rank === "sasu" ? "sasu" : c.rank === "senior" ? "senior" : c.rank === "junior" ? "junior" : c.rank ? "peer" : "other");

 
 
const BOOTH = new Set(["pr", "airbnb", "ucafe", "chicken", "cs", "tarot", "tutoring", "buying", "petsit", "carwash", "club"]);  
const PAR_BOSS = new Set(["al_guest_tutoring_2", "al_guest_cs_2"]), PAR_WHO = new Set(["al_rumor_s3_6"]);
const momOf = (T) => JSON.parse(JSON.stringify(T).replace(/아빠/g, "엄마").replace(/아버지/g, "어머니"));
const ageOf = (s, id) => (CHAR[id]?.age || 0) + Math.floor((s.t || 0) / 12);
const parentOk = (s, id) => CHAR[id]?.single === false && ageOf(s, id) >= 33;  
 
 
const knowsSj = (s, id) => !!(Object.keys(book(s)[id]?.jobs || {}).length || s.hkL?.["n:me_sj:" + id] != null || s.hkL?.["n:me_boss:" + id] != null);
function vo(s, id, x, chat) {
  const c = CHAR[id], h = String(c?.lines?.hello || ""); if (!x || !c || !h) return x; const b = !isJon(h), me = s.me?.name || "나";
  return BM.voice(x, { b, peer: c.rank === "peer", w: b ? "너" : c.rank === "junior" ? "선배" : `${me} 씨`, me, chat });
}
function sc(s, T, V = {}, extra = {}) { const x = sc0(s, T, V, extra); return x && extra.who && !extra.own && !/^al_after_lecture/.test(T?.k || "") ? vo(s, BOSS_CALL.has(T?.k) ? x.who : extra.who, x) : x; }
function sc0(s, T, V = {}, extra = {}) {
  if (!T) return null; T = P5.sxAll(s, T);  
  const bid = extra.alCid ? CT.bossOf({ ...s, co: { ...s.co, cid: extra.alCid } }) : CT.bossOf(s);  
  if ((PAR_BOSS.has(T.k) && CHAR[bid]?.gender === "F") || (PAR_WHO.has(T.k) && CHAR[extra.who]?.gender === "F")) T = momOf(T);  
  if (CHAR[extra.who]?.gender === "F" && JSON.stringify(T).includes("넥타이")) T = JSON.parse(JSON.stringify(T).replace(/넥타이가 비뚤다/g, "옷깃이 비뚤다").replace(/넥타이를 반쯤 푼/g, "재킷을 벗어 든").replace(/넥타이/g, "사원증 줄"));  
  if (/내 가게/.test(JSON.stringify(T)) && !FIT.need1(s, "space")) T = JSON.parse(JSON.stringify(T).replace(/내 가게로 찾아온다/g, "나를 찾아온다").replace(/내 가게를 지키겠다/g, "내 일을 지키겠다").replace(/내 가게, 내 사업자/g, "내 이름, 내 사업자"));  
  if (T.k === "al_guest_cs_2" && extra.alCid !== "first") T = JSON.parse(JSON.stringify(T).replace(" 크레용으로 회사를 그리던 그 딸이다.", ""));  
  if (BOSS_CALL.has(T?.k) && CHAR[bid]) extra = { ...extra, who: bid, expr: "neutral" };  
  T = CT.bossWord(T, CHAR[bid]); if (!extra.alCid && CT.bossSwap(s)) T = CT.noBossName(T);  
  return CT.moveScene(s, T, { co: V.co ?? s.co?.name, boss: CHAR[bid]?.name || "팀장", place: (s.sj?.active || []).map((j) => D.SIDEJOBS[j]?.n).filter(Boolean)[0] || D.SIDEJOBS[s.fullJob]?.n || "투잡", ...V }, extra.onChoose || "al_x", { tag: extra.tag || "옛 동료", pace: "keep", ...extra });
}
 
function chatScene(s, C, id, V = {}) {
  if (!C) return null; const n = CHAR[id]?.name || "";
  const cid = book(s)[id]?.cid, bid = cid ? CT.bossOf({ ...s, co: { ...s.co, cid } }) : null;
  const f = (t) => CT.fill(s, P5.sx(s, t), { n, boss: CHAR[bid]?.name || "팀장", ...V });
  return vo(s, id, { kind: "event", id: C.k, tag: "옛 동료 까톡", who: id, expr: "smile", title: `${n}의 까톡 · ${C.time || ""}`, text: (C.msg || []).map(f).join("\n"), onChoose: "al_chat", pace: "soft",
    choices: (C.opts || []).map((o) => ({ t: f(o.t), eff: { aff: o.q === 2 ? 3 : o.q === 1 ? 1 : -1 }, text: f(o.re) })) }, true);
}

 
 
export function startFull(s, job) {
  if (s.co.move && s.co.move.why !== "full") return [`${s.co.move.to?.name || "새 회사"} 인수인계 중이라 본잡 얘기는 다음에`];  
  const L = MVJ.cancel(s) ? ["진행 중이던 지원은 접었다"] : [];  
  s.co.move = { to: null, at: s.t + 1, why: "full", job }; return [...L, `다음 달 말 퇴사 · 마지막 달까지 인수인계`];
}
 
function bossBranch(s) {
  const b = s.co?.boss || 0; let k = b >= AL.boss.hold ? 0 : b >= AL.boss.go ? 1 : 2;
  if (s.co?.move?.leak) k = Math.min(2, k + 1);
  return ["hold", "go", "cold"][k];
}
 
function byeList(s) {
  const mates = CT.teamNow(s).filter((id) => !s.rel[id]?.lover && !s.rel[id]?.spouse && s.rel[id]);
  const sasu = CT.sasuNow(s), boss = CT.bossOf(s), hasS = sasu && s.rel[sasu] && mates.includes(sasu) ? 1 : 0;
  const L = mates.filter((id) => id !== sasu && id !== boss && (s.rel[id].aff || 0) >= AL.byeMin).sort((a, b) => s.rel[a].aff - s.rel[b].aff).slice(-(AL.byeMax - hasS));
  const withSasu = sasu && s.rel[sasu] && mates.includes(sasu) ? [sasu] : [];
  if (!L.length && !withSasu.length) { const top = mates.filter((id) => id !== boss).sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0]; return top ? { solo: top, L: [] } : { L: [] }; }
  return { L: [...L, ...withSasu] };
}
 
const MOVE_LN = /거기|평판|처우|새 회사|가시는 곳/, esc = (t) => JSON.stringify(t).slice(1, -1);
const fullT = (T) => (T.full ? JSON.parse(T.full.reduce((o, [a, b]) => o.split(esc(a)).join(esc(b)), JSON.stringify({ ...T, full: undefined }))) : T);
function byeScene(s, id, full, k = 0) {
  const c = CHAR[id], B = A().bye || {}, by = B.by?.[id];
  const T0 = by || B.common?.[roleOf(c)] || B.common?.other; if (!T0) return null; const T = full ? fullT(T0) : T0;
  const own = String(CT.TX(id).bye || ""), fl = full && B.full?.length ? B.full[(Math.floor(u01(s, "fullbye") * B.full.length) + k) % B.full.length] : "", sw = !by && fl && MOVE_LN.test(own), line = sw ? fl : own,  
     x = sc(s, T, { n: c.name, line: line ? `"${line.replace(/^"|"$/g, "")}"` : "" }, { onChoose: "al_bye", who: id, own: !!by, tag: "송별", bg: "desk", now: true   });
  const tail = [];
  if ((s.rel[id].aff || 0) >= AL.tier.deep && B.deep?.length) { const U = ((s.say ||= {}).bd ||= []), N = B.deep.filter((_, i) => !U.includes(i)), t = pickH(s, `deep|${id}`, N.length ? N : B.deep); s.say.bd = [...U, B.deep.indexOf(t)].slice(-(B.deep.length - 1)); tail.push(CT.fill(s, t, { n: c.name })); }  
  if (fl && !sw) tail.push(CT.fill(s, fl, { n: c.name }));
  if (tail.length) x.text += "\n\n" + vo(s, id, { text: tail.join("\n") }).text;
  return x;
}
 
 
export function month(s, notes, scenes) {
  if (!AL.on) return; if (ALS) ALS.runs.add(s.seed);
  const m = s.co?.move;
  if (m) {
    const full = m.why === "full";
    if (working(s)) { const gap = Math.max(0, workNeed(s) - (s.co.workDone || 0)); m.hand = (m.hand ?? 1) && gap === 0 ? 1 : 0; }
    if (!m.bye && working(s)) {  
      m.bye = s.t;
      { const ct = MVJ.mvOf(s).counter; if (ct != null && !full && s.t - ct < AL.counterM) { s.co.boss = Math.max(0, (s.co.boss || 0) - AL.counterBoss); m.again = 1; notes.push(`붙잡았는데 또 떠난다 · 팀장 호감 −${AL.counterBoss} · 평판 조회 한 칸 나쁘게`); } }  
      if (ALS) { ALS.leave++; ALS.bossV.push(Math.round(s.co.boss || 0)); const b = bossBranch(s); ALS.br[b] = (ALS.br[b] || 0) + 1; ALS.why[m.why] = (ALS.why[m.why] || 0) + 1; }
      const { L, solo } = byeList(s);
      if (solo) { const x = sc(s, A().bye?.solo, { n: CHAR[solo].name }, { onChoose: "al_bye", who: solo, tag: "송별", bg: "desk", now: true }); if (x) scenes.push(x); }
      L.forEach((id, n) => { const x = byeScene(s, id, full, n); if (x) scenes.push(x); });
      const k = bossBranch(s), T = A().boss?.[full ? "full" : "move"]?.[k], bid = CT.bossOf(s);
      const swp = CT.bossSwap(s), line0 = swp ? A().boss?.swap?.[k] : bid === "c101" ? A().boss?.c101?.[k] : CT.TX(bid).boss3?.[k], line = full && MOVE_LN.test(line0 || "") ? A().boss?.fl?.[k] || line0 : line0;  
      const x = sc(s, T, { n: CHAR[bid]?.name || "팀장", line: line ? `"${String(line).replace(/^"|"$/g, "")}"` : "" }, { onChoose: "al_boss", ...(swp ? {} : { who: bid }), tag: "송별", bg: "meeting", alk: k, best: [], now: true   });
      if (x) { if (k === "hold" && full && !permitOk(s)) x.choices = x.choices.filter((c) => c.key !== "permit"); const i = scenes.findIndex((y) => y.onChoose === "al_bye"); i < 0 ? scenes.push(x) : scenes.splice(i, 0, x);   }
      notes.push(m.at > s.t ? "인수인계 중 · 다음 달 말 퇴사" : "인수인계 마지막 달");
    }
    if (s.t >= m.at) finish(s, notes, scenes);
    return;
  }
  decay(s);
  thirdMonth(s, notes, scenes);
}
const permitOk = (s) => !!s.h2?.p?.tf?.open && !FIT.need1(s, "rep");  
 
function finish(s, notes, scenes) {
  const m = s.co.move, full = m.why === "full";
  if (!working(s) && !full) { const to = m.to; delete s.co.move; s.co.ref = { k: "zero", boss: 0, t: s.t }; const sc2 = CT.switchCo(s, to, m.why === "boom" ? "boom" : "rejob"); s.co.mvN = (s.co.mvN || 0) + 1; scenes.push(...sc2); return; }  
  const k = m.bk || bossBranch(s);
   
  let r = k === "cold" ? (m.hand ? "zero" : "bad") : "good"; if (!m.hand && r === "good") r = "zero"; if (m.useNg) r = "zero"; if (m.again) r = r === "good" ? "zero" : "bad";
  s.co.ref = { k: r, boss: CT.CO_MOVE.ref[r] ?? 0, t: s.t };
  meta(s).party = CT.teamNow(s).filter((id) => s.rel[id] && !s.rel[id].spouse);
  notes.push(CT.fill(s, A().hand?.[m.hand ? "clean" : "loose"] || ""));
  const P = A().party?.[s.co.type]; if (P && working(s)) { const x = sc(s, P, {}, { onChoose: "al_party", tag: "송별회", now: true }); if (x) { x.rpH = "지난달 마지막 출근 날 저녁이었다. "; x.text = x.rpH + x.text;   scenes.push(x); } }
  if (m.boomOk) { book(s); s.flags.boom = s.flags.boom || {}; s.flags.boom[s.co.cid || "first"] = s.t; const B = sc(s, A().exit?.boom_open, {}, { onChoose: "al_x", now: true }); if (B) scenes.push(B); }
  if (full) {
    const gone = !working(s), res = gone ? { ok: true } : quitCompany(s, { quiet: 1 });   if (!res.ok) { delete s.co.move; notes.push(res.msg); return; }
    s.fullJob = m.job; s.moments = s.moments || {}; s.moments.quit = s.t; onLeave(s, s.co.cid || "first", CT.teamNow({ ...s, co: { ...s.co, quit: false } }));
    const F = gone ? null : sc(s, A().exit?.full_team, {}, { onChoose: "al_x", now: true }); if (F) scenes.push(F);
    log(s, `${jo(D.SIDEJOBS[m.job]?.n || "투잡", "을", "를")} 본잡으로. 회사를 나왔다.`, "work"); delete s.co.move; return;
  }
  const to = m.to; delete s.co.move;
  const sc2 = CT.switchCo(s, to, m.why === "rejob" ? "rejob" : m.why === "boom" ? "boom" : "move", { onLeave, payPlus: m.payPlus || 0 });
  s.co.mvN = (s.co.mvN || 0) + 1;
  const R = A().ref?.[r]; if (R) notes.push(CT.fill(s, R));
  scenes.push(...sc2);
}
 
export function chooseBye(s, r, i, okv, scn) {
  const id = scn.who, k = scn.choices?.[i]?.key, L = []; if (!id || !s.rel[id]) return L;
  const v = AL.byeEff[k] || 0; if (v) L.push(`${CHAR[id].name} 호감 +${addAff(s, id, v)}`);
  if (k === "promise" && s.co.move) { s.co.move.promise = [...(s.co.move.promise || []), id]; L.push(`${jo(CHAR[id].name, "과", "와")} 밥 한번 약속`); }  
  return L;
}
const unbye = (s) => { for (const k of ["sceneQ", "sceneLater"]) if (s[k]?.length) s[k] = s[k].filter((x) => x?.onChoose !== "al_bye"); };  
 
export function chooseBoss(s, r, i, okv, scn) {
  const k = scn.choices?.[i]?.key, m = s.co.move, bid = scn.who, L = []; if (!m) return L;
  if (ALS) { const kk = scn.alk + ":" + (k || i); ALS.pick[kk] = (ALS.pick[kk] || 0) + 1; }
  m.bk = scn.alk;
  if (k === "stay") {
    if (m.why === "full") { s.flags.fullWait = s.t + 12; L.push("1년 더 다니며 준비한다 · 본잡 신호는 내년에"); }
    else { s.co.payIdx = (s.co.payIdx || 1) * AL.stay.pay; s.co.pts = (s.co.pts || 0) + AL.stay.pts; if (bid && s.rel[bid]) L.push(`${CHAR[bid].name} 호감 +${addAff(s, bid, AL.stay.aff)}`); MVJ.mvOf(s).counter = s.t; L.push(`남았다 · 연봉 +${Math.round((AL.stay.pay - 1) * 100)}% · 승진 점수 +${AL.stay.pts}`, `${AL.counterM / 12}년 안에 또 떠나면 팀장 호감 −${AL.counterBoss}`); }
    delete s.co.move; unbye(s); return L;
  }
  if (k === "go") { m.boomOk = 1; if (bid && s.rel[bid]) L.push(`${CHAR[bid].name} 호감 +${addAff(s, bid, AL.goAff)}`); L.push("\"문은 열어 둘게\" · 부메랑 자격"); }
  if (k === "use") { if (okv) { m.payPlus = AL.usePay; L.push(`새 회사 월급 +${Math.round(AL.usePay * 100)}% 더`); } else { m.useNg = 1; if (bid && s.rel[bid]) addAff(s, bid, AL.useNg); L.push(`팀장 서운 · 호감 ${AL.useNg} · 평판 조회 0`); } }
  if (k === "permit") { delete s.co.move; unbye(s); s.co.eye = 0; L.push("겸업 허가 · 회사에 남는다"); }
  return L;
}
 
export function chooseParty(s, r, i) {
  const ids = (meta(s).party || []).filter((id) => s.rel[id]); delete meta(s).party;
  const v = i === 0 ? AL.party.go : AL.party.skip; let n = 0;
  for (const id of ids) if (i === 0 || (s.rel[id].aff || 0) >= AL.tier.near) { addAff(s, id, v); n++; }
  return n ? [`송별회 · ${n}명 호감 ${v > 0 ? "+" : ""}${v}`] : [];
}

 
export function onLeave(s, cid, mates) {
  const B = book(s), prom = s.co?.move?.promise || [];
  for (const id of mates || []) {
    const x = s.rel[id]; if (!x || x.spouse) continue;
    const deep = (x.aff || 0) >= AL.tier.deep || x.lover || x.helperOk || x.exT != null || s.flags?.bestfriend && x.bf;
    const tier = deep ? "deep" : (x.aff || 0) >= AL.tier.near ? "near" : "acq";
    B[id] = { cid, from: s.t, tier, aff0: x.aff || 0, last: x.last ?? s.t, promise: prom.includes(id) ? s.t : null };
    if (tier === "acq") x.aff = Math.min(x.aff || 0, AL.decay.acqCap);
  }
}
function decay(s) {
  for (const id of ppl(s)) {
    const e = book(s)[id], x = s.rel[id];
    if ((x.last ?? -1) > (e.last ?? -1)) { e.last = x.last; e.touch = s.t; }  
    if (e.tier === "near") {
      if ((x.aff || 0) >= AL.tier.deep) { e.tier = "deep"; continue; }
      if (s.t - (e.touch ?? e.from) >= 1 && x.aff > AL.decay.to) x.aff = Math.max(AL.decay.to, x.aff - Math.max(0.5, (e.aff0 - AL.decay.to) / AL.decay.months));
    } else if (e.tier === "acq" && s.t - e.from >= AL.decay.lostM) e.lost = 1;
  }
}
 
export function oldMates(s) { return ppl(s).filter((id) => ["deep", "near"].includes(book(s)[id].tier) && !s.rel[id].spouse).sort((a, b) => (s.rel[a].last ?? 0) - (s.rel[b].last ?? 0)); }
 
export function stageScene(s, id, where = "pub") {
  const L = A().stage?.[where] || [], M = meta(s); M.used.stage = (M.used.stage || 0) + 1;
  const T = L[(M.used.stage - 1) % Math.max(1, L.length)]; const e = book(s)[id];
  return sc(s, T, { n: CHAR[id]?.name || "", co: e ? cidName(s, e.cid) : "" }, { onChoose: "al_x", who: id });
}
export const groupOf = (s, id) => { const e = book(s)[id]; return e && !CT.isNowMate(s, id) ? { cid: e.cid, name: cidName(s, e.cid), lost: !!e.lost } : null; };  

 
function thirdMonth(s, notes, scenes) {
  const M = meta(s);
  rumorMonth(s, notes, scenes);
  if (s.t - M.evT < AL.gap.ev || scenes.some((x) => x?.tag === "옛 동료" || x?.tag === "소문")) return;
  const C = [], nw = (L) => (L || []).filter((T) => fresh(s, T)),   nv = (L) => (L || []).filter((T) => !T?.k || M.kT?.[T.k] == null);  
  for (const id of ppl(s)) {
    const e = book(s)[id], x = s.rel[id], m = s.t - e.from; if (e.lost || s.t - (e.evT ?? -99) < AL.gap.per) continue;
    const V = { n: CHAR[id].name, co: cidName(s, e.cid) }, fr = clientOk(s, id);  
    if (e.promise != null && !e.pDone && m <= AL.promiseM) C.push([9, id, "promise", pickH(s, `pr|${id}`, nw([...(A().promise?.pub || []), ...(A().promise?.alley || [])])), V]);
    if (m >= 6 && m < 24) {
      const g = guestFor(s, id); if (g) C.push([5, id, "guest", g, V]);
      if (e.tier === "deep" && !e.inv && MVJ.canStart(s) && working(s) && CT.otherCoOf(s, id)) C.push([3, id, "invite", pickH(s, `iv|${id}`, nw(A().reunion?.invite)), V]);
      if (e.tier !== "acq" && fr && u01(s, `fam|${id}|${Math.floor(s.t / 6)}`) < 0.35) C.push([2, id, "fam", famPick(s, id), V]);
    }
    if (m >= 24 && m < 60 && e.tier === "deep" && fr) {
      const sk = e.seenK || {};  
      if (working(s) && !sk.biz) C.push([2, id, "biz", pickH(s, `bz|${id}`, nv(A().reunion?.biz)), V]);
      if ((s.sj?.active || []).length && !sk.rival) C.push([1, id, "rival", pickH(s, `rv|${id}`, nv(A().reunion?.rival).filter((T) => T.k !== "al_reunion_rival_2" || (s.sj?.active || []).some((j) => BOOTH.has(j)))), V]);
      if (s.fullJob && !sk.partner) C.push([2, id, "partner", pickH(s, `pt|${id}`, nv(A().reunion?.partner)), V]);
    }
    const boomT = s.flags?.boom?.[e.cid];
    if (boomT != null && !M.used["boom" + e.cid] && s.t - boomT >= AL.boomM[0] && s.t - boomT <= AL.boomM[1] && CT.bossOf({ ...s, co: { ...s.co, cid: e.cid } }) === id && MVJ.movesLeft(s) > 0 && !MVJ.busy(s) && !(MVJ.outWait(s) > 0)  ) C.push([6, id, working(s) ? "boomerang" : "back", pickH(s, `bm|${id}`, working(s) ? A().reunion?.boomerang : A().after?.back), V]);
  }
  const pick = C.filter((c) => c[3]).sort((a, b) => b[0] - a[0] || u01(s, `ev|${a[1]}|${s.t}`) - u01(s, `ev|${b[1]}|${s.t}`))[0];
  if (pick) {
    const [, id, kind, T, V] = pick, e = book(s)[id];
    const x = sc(s, T, V, { onChoose: "al_ev", who: id, alKind: kind, alCid: e.cid, tag: "옛 동료" }); if (x) { scenes.push(x); if (ALS) ALS.ev[kind] = (ALS.ev[kind] || 0) + 1; e.evT = s.t; M.evT = s.t; if (T.k) (M.kT ||= {})[T.k] = s.t; if (kind === "promise") e.pDone = 1; if (/^al_fam_wed/.test(T.k || "")) e.wed = 1; if (kind === "invite") e.inv = 1; if (kind === "biz" || kind === "rival" || kind === "partner") (e.seenK = e.seenK || {})[kind] = s.t; if (kind === "guest") (e.jobs = e.jobs || {})[x.alJob = pick[3]._job] = s.t; if (kind === "boomerang" || kind === "back") M.used["boom" + e.cid] = 1; return; }
  }
   
  if (s.t - M.chatT >= AL.gap.chat && (M.chatN || 0) < AL.gap.chatMax) {
    const id = ppl(s).filter((k) => book(s)[k].tier !== "acq" && !book(s)[k].lost && clientOk(s, k) && s.t - (s.rel[k].last ?? 0) >= 2).sort((a, b) => (s.rel[a].last ?? 0) - (s.rel[b].last ?? 0))[0];
    if (id) {
      const own = (A().keep?.by?.[id] || []).filter((c) => FIT.ok(s, c.need, id)), i0 = M.used["k" + id] || 0, all = (A().keep?.chat || []).filter((c) => FIT.ok(s, c.need, id));
      const C1 = i0 < own.length ? own[i0] : all[(M.used.kc = (M.used.kc || 0) + 1) % Math.max(1, all.length)];
      if (i0 < own.length) M.used["k" + id] = i0 + 1;
      const x = chatScene(s, C1, id, { co: cidName(s, book(s)[id].cid) }); if (x) { scenes.push(x); M.chatT = s.t; M.chatN = (M.chatN || 0) + 1; if (ALS) ALS.chat++; }
    }
  }
  x0Month(s, scenes);
}
function famPick(s, id) { const F = A().fam || {}, c = CHAR[id], a = ageOf(s, id); const rom = c?.roles?.includes("romance") && c?.single !== false, k = !clientOk(s, id) ? null : pickH(s, `fk|${id}|${s.t}`, rom ? ["promo", "sad"]   : [...(c?.single !== false && a < 40 ? ["wed"] : []), ...(a < 46 ? ["baby"] : []), "promo", "promo", "sad"]);   const L = (F[k] || []).filter((x) => fresh(s, x) && !(k === "wed" && book(s)[id]?.wed)   && !(x.needs && /내 결혼식/.test(x.needs) && (!s.fam?.wedT || s.fam.nocer)) && !(x.k === "al_fam_baby_3" && c?.gender !== "F")  ); return pickH(s, `fm|${id}|${s.t}`, L); }
 
 
const elderOf = (s, id) => { const c = CHAR[id]; if (["boss", "sasu", "senior"].includes(c?.rank)) return true; if (["junior", "peer"].includes(c?.rank)) return false; return (c?.age || 0) > Math.floor((s.startAge ?? 27) + 1e-9); };
const fresh = (s, T) => !T?.k || s.t - (meta(s).kT?.[T.k] ?? -999) >= AL.gap.same;
const guestFit = (s, id, T) => !fresh(s, T) || (T?.k === "al_guest_chicken_2" && !s.chicken?.stores?.some((q) => q.type === "hall"))   || (T?.k === "al_guest_tutoring_2" && meta(s).kT?.[T.k] != null)   ? false : T?.cal && !T.cal.includes(s.cal % 12 + 1)   ? false : T?.k === "al_guest_buying_2" && !parentOk(s, id) ? false   : !T?.need ? true : T.need === "old40" ? (s.startAge ?? 27) + s.t / 12 >= 40 : (T.need === "junior" ? !elderOf(s, id) : T.need === "senior" ? elderOf(s, id) : T.need === "notboss" ? CHAR[id]?.rank !== "boss" : true);
function guestFor(s, id) {
  const e = book(s)[id]; if (e.tier === "acq" || !clientOk(s, id)) return null;
  const fit = (j) => (A().guest?.[j] || []).filter((T) => guestFit(s, id, T));
  const jobs = (s.sj?.active || []).filter((j) => fit(j).length && !(e.jobs || {})[j]); if (!jobs.length) return null;
  const j = pickH(s, `gj|${id}|${s.t}`, jobs), T = pickH(s, `gs|${id}|${j}`, fit(j));
  return T ? { ...T, _job: j } : null;
}
 
function x0Month(s, scenes) {
  const M = meta(s); if ((s.co?.cid || "first") === "first" && working(s)) return;
  const left = (s.cos?.hist || [])[0]?.to; if (left == null || s.t - left < AL.x0.from || s.t - (M.x0.t ?? -99) < AL.x0.gap) return;
  const k = ["x01", "x02", "x03"].find((x) => !M.x0[x]); if (!k) return;
  const x = sc(s, A().x0?.[k], { co: cidName(s, "first") }, { onChoose: "al_x", spk: k, tag: "옛 회사", bg: { x01: "riverside", x02: "cafe", x03: "dinner" }[k] }); if (x) { scenes.push(x); M.x0[k] = s.t; M.x0.t = s.t; }
}
 
export function chooseEv(s, r, i, okv, scn) {
  const k = scn.choices?.[i]?.key, kind = scn.alKind, id = scn.who, L = [];
  if (id && s.rel[id]) s.rel[id].last = s.t;
  if (kind === "invite" && i === 0) { const to = CT.otherCoOf(s, id);   if (!to) L.push("그 회사 자리는 이미 찼다고 한다"); else if ((s.rel[id].referBy = id)) { const res = MVJ.start(s, "refer", to); L.push(res.ok ? `${to.name} 추천 지원 · 서류 결과는 이번 달 말` : res.msg); } }
  if ((kind === "boomerang" || kind === "back") && k === "back") { const cid = scn.alCid, h = (s.cos?.hist || []).find((x) => x.cid === cid); if (h) { if (MVJ.busy(s)) { L.push("다른 회사 지원이 진행 중이라 지금은 못 돌아간다"); return L; } const to = { type: h.type, set: h.set, name: h.name, who: id, cid: h.cid }; s.co.move = { to, at: working(s) ? s.t + 1 : s.t, why: "boom" }; L.push(`${h.name} 복귀 확정${working(s) ? " · 다음 달 말까지 인수인계" : ""}`);   } }
  if (kind === "guest") L.push(...guestEff(s, scn.alJob));
  return L;
}
 
function guestEff(s, j) {
  const E = { pr: { prs_buzz: 1, cash: 40, cashAs: "파티룸 단체 예약" }, cs: { cs_rep: 2 }, ucafe: { ucs_buzz: 1 }, chicken: { cash: 30, cashAs: "단체 주문" }, airbnb: { abs_nb: 1 }, tutoring: { tu_lead: 1 }, webnovel: { wn_fans: 1, ...(working(s) ? { eye: 2 } : {}) }, tarot: { tr_booth: 1 }, carwash: { cw_cust: 1 }, buying: { by_star: 1, cash: 50, cashAs: "판촉물 대량 주문" }, petsit: { ps_tr: 1 }, club: { sj_int: { club: 1 } }, vibe: { vb_rep: 1, cash: 120, cashAs: "사내 툴 외주" }, insta: { ins_fp: 1 } }[j];
  return E ? applyEff(s, E) : [];
}

 
 
export function level(s) {
  const fame = s.fame || 0, nw = (() => { try { return netWorth(s); } catch (e) { return 0; } })();
  if (fame >= 55 || nw >= 100000 || s.fire || (s.h2?.n || 0) > 0) return 3;
  if (fame >= 30) return 2;
  const pay = (D.COMPANY_TYPES[s.co?.type]?.pay || 300) * (D.RANKS[s.co?.rank]?.pay || 1);
  return (s.lastSide || 0) >= pay ? 1 : 0;
}
function rumorMonth(s, notes, scenes) {
  const R = (s.rum = s.rum && typeof s.rum === "object" ? s.rum : {}); if (s.cal === 12 || s.t - (R._t ?? -99) < AL.rum.gap || (R._n || 0) >= AL.rum.max) return;
  const cids = [...new Set(ppl(s).map((id) => book(s)[id].cid))].filter((cid) => cid !== s.co?.cid || !working(s));
  if (!cids.length) return;
  if (working(s) && lvOn(s)) return;  
  if (working(s)) {  
    const ev = s.co.lastEval, career = ev && ev.year === s.year && (ev.promo || ev.g === "S") && s.co.cid !== "first";
    const side = level(s) >= 1 && (s.sj?.active || []).length;
    for (const cid of cids) {
      const n = R["j" + cid] || 0; if (n >= 2) continue;
      const pool = (A().rumor?.job || []).filter((x, i) => (career ? i < 3 && i !== 2 : side ? i >= 3 : false)).filter((x) => !R.u?.[x.k] && !(x.k === "al_rumor_job_5" && FIT.need1(s, "rep"))  );  
      const T = pickH(s, `rj|${cid}|${s.t}`, pool); if (!T) continue;
      const who = (T.k === "al_rumor_job_5"   && CT.teamNow(s).filter((q) => q !== CT.bossOf(s) && s.rel[q] && !s.rel[q].spouse && !s.rel[q].lover).sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0]) || teller(s, cid); if (!who) continue;
      const x = sc(s, T, { n: CHAR[who].name, who: CHAR[who].name, co: cidName(s, cid) }, { onChoose: "al_rum", who, tag: "소문", expr: "smile", alCid: cid }); if (!x) continue;
      scenes.push(x); (R.u ||= {})[T.k] = 1; R["j" + cid] = n + 1; R._t = s.t; R._n = (R._n || 0) + 1; return;
    }
    return;
  }
  const lv = level(s); if (!lv) return;
  for (const cid of cids) {
    const cur = R[cid] || 0; if (cur >= lv) continue;
    const st = cur + 1, who = teller(s, cid); if (!who) continue;
    let pool = A().rumor?.["s" + st] || [];
    const holdBoss = s.flags?.boom?.[cid] != null;  
    pool = pool.filter((x) => !(x.k === "al_rumor_s3_4" && !holdBoss));
    pool = pool.filter((x) => (!x.req || FIT.ok(s, x.req)) && ((!x.need && x.k !== "al_rumor_s3_6") || rumFit(s, who, x.need, x)) && !(D.PT_QA_ON && RUM_NEED[x.k] && !(RUM_NEED[x.k] === "pal" ? CHAR[who]?.rank === "peer" || /동기/.test(CHAR[who]?.job || "") : rumFit(s, who, RUM_NEED[x.k], x)))); if (!pool.length) continue;  
    const T = st === 3 && holdBoss && pool.find((x) => x.k === "al_rumor_s3_4") ? pool.find((x) => x.k === "al_rumor_s3_4") : pickH(s, `rs|${cid}|${st}`, pool.filter((x) => x.k !== "al_rumor_s3_4"));
    const x = sc(s, T, { n: CHAR[who].name, who: CHAR[who].name, co: cidName(s, cid) }, { onChoose: "al_rum", who, tag: "소문", expr: "smile", alCid: cid, alSt: st }); if (!x) continue;
    const rk = reactKind(s, who, cid), RX = A().react || {}, line = pickH(s, `rr|${cid}|${st}`, (isJon(String(CHAR[who].lines?.hello || "")) && RX[rk + "_p"]) || RX[rk]);  
    if (knowsSj(s, who) && typeof x.text === "string") x.text = x.text.replace("단톡방에서 보고 설마 했는데요.", "말만 듣다가 이제야 와 보네요.").replace("이거 보고 놀라서요. 별점 왜 이렇게 높아요?", "말만 듣다가 오늘 찾아봤어요. 별점 왜 이렇게 높아요?");
    if (line && D.PT_QA_ON) { const t0 = String(x.text || "").trim(); if (rk !== "bad" && !RUM_NOREACT.has(T.k) && !/[?？]["”]?$/.test(t0) && !t0.includes(String(line).replace(/^"|"$/g, ""))) x.text += "\n\n" + (/^"/.test(line) ? `${jo(CHAR[who].name, "이", "가")} 덧붙였다. ` : "") + vo(s, who, { text: CT.fill(s, line, { n: CHAR[who].name }) }).text; }  
    else if (line) x.text += "\n\n" + vo(s, who, { text: CT.fill(s, line, { n: CHAR[who].name }) }).text;
    x.alReact = rk; scenes.push(x); if (ALS) ALS.rum++; R[cid] = st; R._t = s.t; R._n = (R._n || 0) + 1; return;
  }
}
 
 
const RUM_NOREACT = new Set(["al_rumor_s1_4", "al_rumor_s2_3", "al_rumor_s2_4", "al_rumor_s3_2", "al_rumor_s3_4", "al_rumor_s3_5"]);
 
const RUM_NEED = { al_rumor_s1_1: "pal", al_rumor_s2_1: "pal", al_rumor_s3_1: "pal", al_rumor_s3_6: "pal", al_rumor_s2_2: "notboss" };
const rumFit = (s, id, need, T) => { if (T?.k === "al_rumor_s3_6" && !parentOk(s, id)) return false;   const k = CHAR[id]?.rank; return need === "notboss" ? k !== "boss" : need === "peer" ? !["boss", "sasu", "senior"].includes(k) : need === "junior" ? !elderOf(s, id) : true; };
function teller(s, cid) { return ppl(s).filter((id) => clientOk(s, id) && book(s)[id].cid === cid && book(s)[id].tier !== "acq").sort((a, b) => (book(s)[a].tier === "deep" ? 0 : 1) - (book(s)[b].tier === "deep" ? 0 : 1) || s.rel[b].aff - s.rel[a].aff)[0] || null; }
function reactKind(s, who, cid) {
  const bid = CT.bossOf({ ...s, co: { ...s.co, cid } });
  if (who === bid) return s.flags?.boom?.[cid] != null ? "hold" : (s.co?.ref?.k === "bad" ? "cold" : "go");
  const x = s.rel[who]; if ((x.aff || 0) < 25) return "bad";
  return book(s)[who]?.tier === "deep" ? "deep" : "near";
}
 
export function chooseRum(s, r, i, okv, scn) {
  const k = scn.choices?.[i]?.key, L = [], id = scn.who;
  if (scn.alReact) { const v = AL.rum.react[scn.alReact] || 0; if (v) { s.mental = clamp((s.mental ?? 50) + v, 0, 100); L.push(`옛 회사에 소문이 났다 · 멘탈 +${v}`); } }
  if (k === "hush" && id && s.rel[id]) { addAff(s, id, -1); L.push(`${CHAR[id].name} 호감 −1`); }
  if (k === "laugh" && working(s)) { s.co.eye = clamp((s.co.eye || 0) + AL.rum.laughEye, 0, 100); L.push(`회사 눈치 +${AL.rum.laughEye}`); }
  if (scn.id === "al_rumor_s3_4" && i === 1) L.push(...ceoOffer(s, scn.alCid));
  if (scn.alSt === 3) { s.moments = s.moments || {}; s.moments.rumor3 = s.moments.rumor3 ?? s.t; } else if (scn.alSt) { s.moments = s.moments || {}; s.moments["rumor" + scn.alSt] = s.moments["rumor" + scn.alSt] ?? s.t; }
  return L;
}
 
function ceoOffer(s, cid) {
  if (AL.ceo.path === "none") return [];
  if (AL.ceo.path === "advisor") { s.flags.advisor = { cid, until: s.t + AL.ceo.months, fee: AL.ceo.fee }; s.fame = (s.fame || 0) + AL.ceo.fame; return [`${cidName(s, cid)} 자문 ${AL.ceo.months}달 · 달마다 ${AL.ceo.fee}만 원 · 명성 +${AL.ceo.fame}`]; }
  return ["(진짜 복귀 길은 대표 결정 뒤에 연다)"];
}
 
export function advisorPay(s) { const a = s.flags?.advisor; if (!a || s.t >= a.until) return 0; return a.fee; }

 
 
export function exitScenes(s, kind) {
  const out = [], mates = CT.teamNow({ ...s, co: { ...s.co, quit: false, fired: false } }).filter((id) => s.rel[id] && !s.rel[id].spouse).sort((a, b) => s.rel[b].aff - s.rel[a].aff), top = mates[0];
  const add = (k, who) => { const x = sc(s, A().exit?.[k], { n: who ? CHAR[who].name : "" }, { onChoose: k === "early_boss" ? "al_early" : "al_x", who: who || undefined, tag: "퇴사", now: true   }); if (x) out.push(x); };
  if (kind === "early") { if (top) add("early_mate", top); add("early_boss", CT.bossOf(s)); }
  else if (kind === "fired") { if (top) add("fired_box", top); }
  else if (kind === "sorry") { add("fired_sorry", CT.bossOf(s)); if (top) add("fired_box", top); }
  else if (kind === "retire") add("early_retire", top);
  else if (kind === "quit") add("quit_team", top);
  if (kind !== "early") onLeave(s, s.co?.cid || "first", mates);
  return out;
}
 
 
export function exitCheck(s, wasW, scenes) {
  const k0 = s.co?.exitK; if (s.co) delete s.co.exitK;
  if (!AL.on || working(s) || s.co?.move) return;
  if (s.moments?.quit === s.t && s.fullJob) return;
  const k = k0 || (wasW ? (s.co.retired ? "retire" : s.co.fired ? "fired" : "quit") : null); if (!k) return;
  scenes.push(...exitScenes(s, k));
}
 
export function chooseEarly(s, r, i) {
  if (i === 0) { s.co.quit = false; s.co.fired = false; return ["사직서를 거둬들였다 · 재직을 이어 간다"]; }
  onLeave(s, s.co?.cid || "first", CT.teamNow({ ...s, co: { ...s.co, quit: false } })); return [];
}

 
 
export function afterMonth(s, scenes) {
  if (working(s) || !s.fullJob) return;
  const M = meta(s); if (s.t - M.evT < AL.gap.ev) return;
  const first = cidName(s, "first");
  if (!M.used.lec && (s.fame || 0) >= AL.lecture.fame) { const T = pickH(s, `lec|${s.t}`, A().after?.lecture); const fw = teller(s, "first") || CT.bossOf({ ...s, co: { ...s.co, cid: "first" } }); const x = sc(s, T, { co: first, n: CHAR[fw]?.name || "옛 팀장" }, { onChoose: "al_lec", tag: "옛 회사", alCid: "first", ...(CHAR[fw] ? { who: fw } : {}) }); if (x) { scenes.push(x); M.used.lec = s.t; M.evT = s.t; return; } }
  if (!M.used.corp && (s.sj?.active || []).some((j) => ["vibe", "buying", "carwash"].includes(j))) { const T = pickH(s, `corp|${s.t}`, A().after?.corp); const bw = teller(s, "first");   const x = sc(s, T, { co: first, n: CHAR[bw]?.name || "옛 동료" }, { ...(CHAR[bw] ? { who: bw } : {}), onChoose: "al_x", tag: "옛 회사", alJob: (s.sj.active || []).find((j) => ["vibe", "buying", "carwash"].includes(j)) }); if (x) { scenes.push(x); M.used.corp = s.t; M.evT = s.t; } }
}
export function chooseLecture(s) { const c = Math.round(AL.lecture.fee[0] + u01(s, `lf|${s.t}`) * (AL.lecture.fee[1] - AL.lecture.fee[0])); return applyEff(s, { cash: c, cashAs: "강연료", fame: 1 }); }
 
export function yearLines(s, t0) {
  const ids = ppl(s).filter((id) => (book(s)[id].evT ?? -99) >= t0 || (s.rel[id].last ?? -99) >= t0); if (!ids.length) return [];
  const id = ids.sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0];
  return [CT.fill(s, pickH(s, `yr|${s.year}`, A().year || []), { n: CHAR[id].name, co: cidName(s, book(s)[id].cid) })].filter(Boolean);
}
