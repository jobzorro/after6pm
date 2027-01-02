 
 
 
 
 
 
 
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import { CHAR, jo, log, ensureRel, addAff, fixCoSpots, sasuOf } from "./core.js";
import { stageOf } from "./love.js";
import { isR1 } from "./round.js";
import * as PL from "./place.js";
import * as SJ from "./sj.js";
import { hashStr } from "./rng.js";
import * as SEAT from "./coseat.js";  

 
 
export const Q = {
  pubHH: false,  
  r1Out: "friend",  
  appTeam: false,  
  byeAt: "team",  
};
export const CO_MOVE = {
  aff0: 0, buddy: 10,  
  affK: 0.7, affM: 6, affMFriend: 3,  
  boss0: 30, bossK: 0.7, proveM: 12,  
  gradeZ: -0.5, gradeCapA: true,  
  eye0: 10, payUp: 1.12, payCap: 1.3, ptsKeep: 1,  
  ref: { good: 8, zero: 0, bad: -5 },  
  greet: { met: 5, know: 8, friend: 0, refer: 0, bossFriend: 3, referBoss: 6, referBadAff: -10 },  
  alumMoveP: 0.4,  
  secretP: 0.03, secretEye: 6,  
  outN: 6, outY0: 2, outY1: 8, outWait: 24, altPlace: "hot", altVisits: 1,  
  referAff: 40, referGap: 12,  
  bannedNames: ["사성전자", "KP궁민은행", "스크하이닉스", "엘쥐전자", "모레투자증권"],  
   
  fixed: { big: { A: "현재자동차", B: "한와솔루션" }, fin: { A: "신안은행", B: "하니은행" }, mid: { A: "코웨어", B: "오뚝이" }, public: { A: "대한철도공사", B: "대한토지주택공사" }, startup: { A: "홍당무", B: "토쓰" } },  
  alt: { big: ["포스크", "CZ제일제당", "롯대쇼핑"], fin: ["우리들은행", "사성증권", "사성생명", "현재카드"], mid: ["한셈", "농신", "동완F&B", "대승"], public: ["대한전력공사", "국민튼튼보험공단", "인청국제공항공사"], startup: ["유신사", "야놀까", "마켓걸리", "직빵"] },
  fixOld: true,  
};
export const TYPES = ["big", "fin", "mid", "public", "startup"];
const ROLE_RANK = { boss: 4, sasu: 2, senior: 3, peer: 1, junior: 0 };  

 
const TEAM = () => GEN.TEAM || {};
export const TX = (id) => (GEN.TEAMX || {})[id] || {};
export const FX = (id) => (GEN.FRAGX || {})[id] || {};
const MOVE = () => GEN.MOVE || {};
export const isTeam = (c) => !!c?.team;
export const cidOf = (type, set) => `${type}:${set}`;
export const teamIds = (type, set) => (TEAM()[type]?.[set] || []).filter((id) => CHAR[id]);
const u01 = (s, tag) => (hashStr(`${s.seed}|ct|${tag}`) >>> 0) / 4294967296;
const pickH = (s, tag, L) => (L.length ? L[Math.floor(u01(s, tag) * L.length)] : null);
const working = (s) => !(s.co?.quit || s.co?.fired);
const yrOf = (t) => Math.floor((t ?? 0) / 12) + 1;

 
 
 
const NAMEY = new Set(["n", "who", "boss", "me"]);
function fixJo(w, rest) {
  const m = rest.match(/^(이었|이에요|이라|이다|이|가|은|는|을|를|과|와|아|야)/); if (!m) return w + rest;
  const p = m[1], tail = rest.slice(p.length), bat = jo(w, "1", "0").endsWith("1");
  if (p === "이었") return w + (bat ? "이었" : "였") + tail;
  if (p === "이에요") return w + (bat ? "이에요" : "예요") + tail;
  if (p === "이라") return w + (bat ? "이라" : "라") + tail;
  if (p === "이다") return w + (bat ? "이다" : "다") + tail;
  if (p === "이" || p === "가") { if (/^[다라었에여]/.test(tail)) return w + (bat ? "이" : "") + tail; return w + (bat ? "이" : "가") + tail; }
  const P = { 은: ["은", "는"], 는: ["은", "는"], 을: ["을", "를"], 를: ["을", "를"], 과: ["과", "와"], 와: ["과", "와"], 아: ["아", "야"], 야: ["아", "야"] }[p];
  return w + (bat ? P[0] : P[1]) + tail;
}
export function fill(s, text, V = {}) {
  let t = String(text ?? "");
  const vals = { me: s?.me?.name || "나", nowco: s?.co?.name || "", rank: D.RANKS[s?.co?.rank]?.n || "", job: D.JOBS?.[s?.me?.job]?.n || "", ...V };
   
  t = t.replace(/\{(n|who|boss)(이|은|을|과|의|에게|아)\}/g, "{$1}$2");
   
  t = t.replace(/\{(me|n|co|nowco|kind|rank|name|job|boss|place|line|hint|who|m)\}([가-힣]{0,3})/g, (m0, k, rest) => {
    const v = vals[k]; if (v == null || v === "") return m0;
    return NAMEY.has(k) ? fixJo(String(v), rest) : String(v) + rest;
  });
  return t;
}

 
 
export function fixedName(ty, st, first, taken = []) {
  const F = CO_MOVE.fixed[ty] || {}, own = F[st];
  const bad = (n) => !n || n === first || CO_MOVE.bannedNames.includes(n) || taken.includes(n);
  if (!bad(own)) return own;
  const alt = (CO_MOVE.alt[ty] || []).concat(D.COMPANY_TYPES[ty]?.names || []).filter((n) => n !== F.A && n !== F.B);
  return alt.find((n) => !bad(n)) || own || D.COMPANY_TYPES[ty]?.n;
}
export function initCos(s) {
  if (s.cos && typeof s.cos === "object" && !Array.isArray(s.cos) && s.cos.sets) return s.cos;
  const first = s.co?.name || "", sets = {};
  for (const ty of TYPES) {
    const A = fixedName(ty, "A", first, [CO_MOVE.fixed[ty]?.B]), B = fixedName(ty, "B", first, [A]);
    sets[ty] = { A, B, ord: u01(s, `set|${ty}|o`) < 0.5 ? ["A", "B"] : ["B", "A"] };
  }
  s.cos = { hist: [{ cid: "first", type: s.co?.type || "mid", set: null, name: first, from: s.t ?? 0, to: null, why: "start" }], sets, out: [], fx: 1 };
  if (s.co) s.co.cid = s.co.cid || "first";
  planOut(s);
  return s.cos;
}
 
 
 
export function fixOldSets(s) {
  const C = s.cos; if (!C?.sets || C.fx) return 0;
  C.fx = 1; if (!CO_MOVE.fixOld) return 0;
  const first = s.co?.name || "", used = new Set((C.hist || []).map((h) => h.cid)), v = s.co?.mv || {};
  const live = [v.to, v.pend, v.last, s.co?.move?.to, s._offer, s._offerP].filter(Boolean);
  const logTxt = (s.log || []).map((x) => x.text || "").join(" | ");
  const seen = (ty, st, n) => used.has(cidOf(ty, st)) || live.some((o) => (o.type === ty && o.set === st) || o.name === n) || (n && logTxt.includes(n));
  let n = 0;
  for (const ty of TYPES) {
    const S = C.sets[ty]; if (!S) continue;
    for (const st of ["A", "B"]) {
      const old = S[st]; if (seen(ty, st, old)) continue;
      const other = S[st === "A" ? "B" : "A"], want = fixedName(ty, st, first, [other, ...(st === "A" ? [CO_MOVE.fixed[ty]?.B] : [])].filter((x) => x && x !== CO_MOVE.fixed[ty]?.[st]));
      if (want && want !== old && want !== other) { S[st] = want; n++; }
    }
  }
  return n;
}
 
export function ensureCos(s) {
  if (!s || !s.co) return;
  if (!s.cos || Array.isArray(s.cos) || !s.cos.sets) { delete s.cos; initCos(s); }
  else if (!s.cos.fx) fixOldSets(s);  
  if (!s.co.cid) s.co.cid = "first";
  if (s.co.mvN == null) { const n = (s.log || []).filter((x) => /환승 이직했다|다시 입사했다/.test(x.text || "")).length; s.co.mvN = Math.min(2, n); }
}

 
export const nowCid = (s) => (working(s) ? s.co?.cid || "first" : null);
export function isNowMate(s, id) {
  const c = CHAR[id], cid = nowCid(s); if (!c || !cid) return false;
  if (c.hire && !(s.co.hired || []).includes(id)) return false;
  if ((s.rel?.[id]?.avoidT ?? -1) > s.t) return false;  
  if (c.team) return cidOf(c.team, c.set) === cid;
  if (cid !== "first") return false;  
  return !!(c.co || (c.hangouts || []).includes("office"));
}
 
export function charCid(id) { const c = CHAR[id]; if (!c) return null; if (c.team) return cidOf(c.team, c.set); return c.co || (c.hangouts || []).includes("office") ? "first" : null; }
export function sameCo(s, id) { const c = CHAR[id], k = charCid(id), now = nowCid(s); return !!k && k === now && !(c.hire && !(s.co.hired || []).includes(id)); }  
export function everMate(s, id) { const k = charCid(id); return !!k && (s.cos?.hist || []).some((h) => h.cid === k); }
 
export function teamNow(s) {
  const cid = nowCid(s); if (!cid) return [];
  if (cid === "first") return (s.cast || []).filter((id) => isNowMate(s, id));
  const [ty, st] = cid.split(":"); return teamIds(ty, st).filter((id) => (s.cast || []).includes(id));
}
const FIRST_BOSS = () => Object.values(CHAR).find((c) => c.co && c.rank === "boss")?.id;
export function bossOf(s) {
  const cid = s.co?.cid || "first"; if (cid === "first") return FIRST_BOSS();
  const [ty, st] = cid.split(":"); return teamIds(ty, st).find((id) => CHAR[id].rank === "boss" && TX(id).us !== false) || null;
}
 
export const bossSwap = (s) => s.be?.co?.id === "boss" || (s.be?.h?.boss ?? -99) > (s.co?.newT ?? -1) + 1;
export const noBossName = (T) => (T && JSON.stringify(T).includes("{boss} ") ? JSON.parse(JSON.stringify(T).replace(/\{boss\} /g, "")) : T);
 
export const bossTitle = (c) => /지점장|처장|부장|대표|팀장/.exec(c?.job || "")?.[0] || "팀장";
 
export function noDivision(T) {
  const j = JSON.stringify(T); if (!j.includes("본부장")) return T; const J = { 이: "가", 은: "는", 을: "를", 과: "와", 으로: "로" };
  return JSON.parse(j.replace(/본부장실/g, "대표실").replace(/본부장(님)?(?:(으로|이|은|을|과)(?![가-힣]))?/g, (_, n, p) => "대표" + (n || "") + (p ? (n ? p : J[p]) : "")));
}
export function bossWord(T, c) {
  const w = bossTitle(c), j = JSON.stringify(T); if (w === "팀장" || !j.includes("{boss}")) return T;
  const v = w === "대표", J = { 이: "가", 은: "는", 을: "를", 과: "와" };
  return JSON.parse(j.replace(/(?<![가-힣])팀장(?!실| 자리| 회의)(님)?([이은을과](?![가-힣]))?/g, (_, n, p) => w + (n || "") + (p ? (v && !n ? J[p] : p) : "")));
}
export function sasuNow(s) {
  const cid = s.co?.cid || "first"; if (cid === "first") return sasuOf(s);
  const [ty, st] = cid.split(":"); return teamIds(ty, st).find((id) => CHAR[id].rank === "sasu") || null;
}
export const inFirst = (s) => working(s) && (s.co?.cid || "first") === "first";  
 
export function arcOk(s, id) {
  const c = CHAR[id]; if (!c) return false; if (c.rank === "boss" && bossSwap(s)) return false;  
  { const x = s.rel?.[id]; if (x && (x.lover || x.spouse) && c.arc?.find((a) => a.stage === (x.stage || 0) + 1)?.choices?.some((h) => [h.eff, h.ok?.eff, h.ng?.eff].some((e) => e?.flag === "lover"))) return false; }  
  { const x = s.rel?.[id], d = s.d3; if (d && ((d.o?.id === id && !(x?.stage > 0)) || (d.ms || []).some((q) => q.id === id && (!(x?.stage > 0) || s.t - q.t < 18)))) return false; }  
  if (c.team) return c.roles?.includes("romance") ? true : isNowMate(s, id);
  if (c.co || (c.hangouts || []).includes("office")) return isNowMate(s, id);  
  return true;
}
 
export const wallOn = (s, id) => isNowMate(s, id);

 
export function rankIdxOf(c) {
  const j = `${c?.job || ""}`;
  for (const [re, v] of [[/전무/, 6], [/상무|본부장/, 5], [/부장|팀장|지점장|처장|실장|대표/, 4], [/차장|수석/, 3], [/과장|책임/, 2], [/대리|선임/, 1], [/사원|주임|인턴|신입/, 0]]) if (re.test(j)) return v;
  return ROLE_RANK[c?.rank] ?? 1;
}
 
export function aboveTalk(s, id) {
  const c = CHAR[id]; if (!c) return null; const my = s.co?.rank ?? 0;
  if (!c.team || c.rank === "boss") return my >= Math.max(c.rank === "junior" ? 2 : 4, rankIdxOf(c)) && isNowMate(s, id) && !(c.team && newcomer(s)) ? { open: [], opts: [] } : null;  
  if ((s.co?.rank ?? 0) < rankIdxOf(c)) return null;
  return MOVE().above?.[c.rank] || null;
}

 
export const newcomer = (s) => (s.co?.cid || "first") !== "first" && s.co?.newT != null;
export function affMul(s, id) {  
  if (!newcomer(s) || !isNowMate(s, id)) return 1;
  const m = s.co.friendIn ? CO_MOVE.affMFriend : CO_MOVE.affM;
  return s.t - s.co.newT < m ? CO_MOVE.affK : 1;
}
export const bossMul = (s) => (newcomer(s) && s.t - s.co.newT < CO_MOVE.proveM ? CO_MOVE.bossK : 1);  
export function gradeAdj(s) {  
  if (!newcomer(s) || s.t - s.co.newT >= 12) return { z: 0, capA: false };
  return { z: CO_MOVE.gradeZ, capA: CO_MOVE.gradeCapA };
}

 
const usedCids = (s) => new Set((s.cos?.hist || []).map((h) => h.cid));
 
export function relKind(s, id) {
  const x = s.rel?.[id]; if (!x) return null;
  if (x.spouse) return "spouse"; if (x.lover) return "lover";
  if (x.exT != null) return "ex";
  try { if (stageOf(s, id) === "crush") return "some"; } catch (e) {}
  if (x.referBy) return "refer";
  if (x.metBy === "guest" || x.client) return "guest";
  return x.aff >= 40 ? "friend" : x.aff >= 20 ? "know" : "met";
}
const knownW = { spouse: 9, lover: 8, some: 6, ex: 3, refer: 7, guest: 2, friend: 5, know: 4, met: 0 };
 
 
export const cooled = (s, cid) => { const t = s.co?.mv?.bad?.[cid]; return t != null && s.t - t < 12; };
export function setFor(s, type, any) {
  initCos(s);
  const used = usedCids(s), cand = (s.cos.sets[type]?.ord || ["A", "B"]).filter((st) => !used.has(cidOf(type, st)) && (any || !cooled(s, cidOf(type, st))));
  if (!cand.length) return null;
  let best = null;
  for (const st of cand) for (const id of teamIds(type, st)) {
    const k = relKind(s, id), w = knownW[k] || 0; if (!w) continue;
    if (!best || w > best.w || (w === best.w && (s.rel[id].aff || 0) > (s.rel[best.id].aff || 0))) best = { st, id, w };
  }
  return best ? { set: best.st, who: best.id } : { set: cand[0], who: null };
}
 
export function offerFor(s, tag, types) {
  initCos(s);
  const TY = types || TYPES.filter((t) => t !== "public" || Q.pubHH); let L = TY.map((ty) => ({ ty, f: setFor(s, ty) })).filter((x) => x.f); if (!L.length) L = TY.map((ty) => ({ ty, f: setFor(s, ty, 1) })).filter((x) => x.f);  
  if (!L.length) return null;
  const known = L.filter((x) => x.f.who);
  const pick = known.length && u01(s, `known|${tag}`) < 0.6 ? pickH(s, `ok|${tag}`, known) : pickH(s, `any|${tag}`, L);
  return { type: pick.ty, set: pick.f.set, name: s.cos.sets[pick.ty][pick.f.set], who: pick.f.who };
}
 
export function applyList(s) {
  initCos(s); const used = usedCids(s), L = [];
  for (const ty of TYPES) for (const st of ["A", "B"]) {
    const cid = cidOf(ty, st); if (used.has(cid)) continue;
    let who = null, w0 = 0;
    for (const id of teamIds(ty, st)) { const w = knownW[relKind(s, id)] || 0; if (w && (w > w0 || (w === w0 && (s.rel[id].aff || 0) > (s.rel[who].aff || 0)))) { who = id; w0 = w; } }
    L.push({ cid, type: ty, set: st, name: s.cos.sets[ty][st], mood: TEAM()[ty]?.mood?.[st] || "", who, w: w0 });
  }
  const F = L.filter((x) => !cooled(s, x.cid)); return F.length ? F : L;
}
export const nameFor = (s, type, set) => (initCos(s), s.cos.sets[type]?.[set] || D.COMPANY_TYPES[type]?.n || "");
 
export function knownLine(s, to) { return to?.who && CHAR[to.who] ? `${jo(CHAR[to.who].name, "이", "가")} 다니는 회사다.` : ""; }

 
 
 
export function switchCo(s, to, why = "move", opt = {}) {
  initCos(s);
  const co = s.co, oldCid = co.cid || "first", mates = teamNow(s);
  const H = s.cos.hist, last = H[H.length - 1]; if (last && last.to == null) last.to = s.t;
  const cid = to.cid === "first" ? "first" : cidOf(to.type, to.set);  
  H.push({ cid, type: to.type, set: to.set, name: to.name, from: s.t, to: null, why });
  s.fullJob = null;  
  if (typeof opt.onLeave === "function") { try { opt.onLeave(s, oldCid, mates); } catch (e) { console.warn(e); } }
   
  const oldType = co.type;
  co.type = to.type; co.name = to.name; co.cid = cid; co.newT = s.t; co.friendIn = false;
  const pip0 = why === "move" && !co.quit && !co.fired && co.pip > 0;   co.quit = false; co.fired = false; co.retired = false; co.pip = 0; delete co.exitT;
  co.pay = 0; co.eye = CO_MOVE.eye0; co.warns = 0; co.perf = 50; co.remote = 0; co.discipline = 0;
  delete co.seatPay; if (s.seat) delete s.seat.lead;  
  delete co.waitPost; delete co.waitFrom; delete co.leave;   co.waveNo = 0; delete co.waveLayT; delete co.waveT; co.capB = false; co.capC = false; if (co.mv) delete co.mv.counter;  
  co.boss = Math.max(0, Math.min(100, CO_MOVE.boss0 + (co.ref?.boss || 0)));
  co.pts = Math.floor((co.pts || 0) * CO_MOVE.ptsKeep); co.yrsRank = Math.floor((co.yrsRank || 0) * CO_MOVE.ptsKeep); co.gradesHere = []; co.workDone = 0;  
  if (why === "move") {  
    const p0 = D.COMPANY_TYPES[oldType]?.pay || 0, p1 = D.COMPANY_TYPES[to.type]?.pay || p0 || 1, f0 = p0 * (co.payBoost || 1);
    const up = CO_MOVE.payUp * (1 + (opt.payPlus || 0)), byType = Math.min(CO_MOVE.payCap, (co.payBoost || 1) * up), byNow = Math.min(CO_MOVE.payCap * Math.max(p0, p1) / p1, (f0 * up) / p1);
    co.payBoost = Math.max(byType, byNow);  
  }
  if (why === "boom") co.rank = Math.min(4, (co.rank || 0) + 1);
  delete co.party; delete co.move;
  try { fixCoSpots(s); } catch (e) { console.warn(e); }
   
  const ids = cid === "first" ? teamNow(s) : teamIds(to.type, to.set);  
  for (const id of ids) if (!(s.cast || []).includes(id)) s.cast.push(id);
  const sc = []; if (pip0) sc.push({ kind: "story", title: "못 간 면담", text: "옛 회사 인사팀에서 메일이 왔다. 성과 개선 기간은 퇴사한 날로 끝났단다. 마지막 면담 날짜가 아직 달력에 적혀 있다. 그 줄을 지우고 첫 출근 날을 적었다. 숫자는 같은 날이다.", choices: [{ t: "계속", eff: {}, text: "" }] });
  const F = MOVE().first?.[to.type]?.[to.set]; if (F) { const x = moveScene(s, F, { co: to.name, kind: D.COMPANY_TYPES[to.type]?.n }, "ct_first", { now: true, bg: /회의실/.test(F.text || "") ? "meeting" : "desk" }); let lead = ""; try { lead = SEAT.firstLead(s, why); } catch (e) { lead = ""; } if (lead) x.text = lead + " " + x.text; sc.push(x); }  
   
  const byRef = why !== "boom" && co.mv?.path === "refer" ? to.who : null, kOf = (id) => { const k = relKind(s, id); if (k !== "refer" || id === byRef) return k; const a = s.rel[id]?.aff || 0; return a >= 40 ? "friend" : a >= 20 ? "know" : "met"; };  
  const known = ids.map((id) => ({ id, k: kOf(id) })).filter((x) => x.k).sort((a, b) => (knownW[b.k] || 0) - (knownW[a.k] || 0) || (s.rel[b.id].aff || 0) - (s.rel[a.id].aff || 0));
  if (known[0]) { const g = greetScene(s, known[0].id, known[0].k); if (g) sc.push(g); }
  for (const x of known.slice(1, 3)) addAff(s, x.id, 2);
   
  const bud = known.find((x) => ["know", "friend", "refer", "lover", "spouse", "some"].includes(x.k))?.id || ids.find((id) => CHAR[id].rank === "peer" && TX(id).us !== false) || null;
  if (bud) { const x = ensureRel(s, bud); x.aff = Math.max(x.aff || 0, CO_MOVE.buddy); co.buddy = bud; }
  const verb = why === "rejob" ? "다시 입사했다" : why === "boom" ? "다시 돌아갔다" : "환승 이직했다";
  log(s, `${jo(to.name, "으로", "로")} ${verb}.`, "work");
  return sc;
}

 
 
function lineOf(s, id, k) {
  const F = FX(id).greet || {}, T = TX(id);
  let v = ["some", "lover", "spouse", "ex"].includes(k) ? F[k] : k === "refer" ? T.refer?.in : (T.greet || {})[k];
  if (v == null && k === "refer") v = (T.greet || {}).friend;
  if (v == null && ["some", "lover", "spouse", "ex"].includes(k)) v = (T.greet || {}).friend;
  if (Array.isArray(v)) v = v[Math.floor(u01(s, `gl|${id}|${s.t}`) * v.length)];
  return v || GREET_LINE[k] || GREET_LINE.met;
}
 
const GREET_LINE = { met: "세상 좁네요. 여기서 또 보네요.", know: "잘됐다. 모르는 거 있으면 저한테 먼저 물어봐요.", friend: "온다는 얘기 듣고 기다렸어요. 첫 점심은 제가 살게요.",
  refer: "이력서 넣은 보람 있네요. 이제 실력으로 보여 줘요.", guest: "회사에서는 처음 보는 사이로 해요. 괜찮죠?", some: "여기서는 모르는 척해요. 나중에 연락할게요.", lover: "출근 첫날 축하해요. 회사에서는 존댓말이에요.", spouse: "점심은 같이 먹어도 되죠? 다른 팀이니까.", ex: "잘 지냈어요? 일은 일이니까, 잘해 봐요." };
export function greetScene(s, id, k) {
  const x0 = s.rel?.[id], near = k === "met" && x0 && s.t - (x0.last ?? x0.met ?? -99) < 12; const T = (near && MOVE().greet?.met2) || MOVE().greet?.[k]; if (!T || !CHAR[id]) return null;  
  const line = lineOf(s, id, k);
  const sc = moveScene(s, T, { n: CHAR[id].name, co: s.co.name, line, place: placeName(s) }, "ct_greet", { now: true   });
  return { ...sc, who: id, ctk: k };
}
const placeName = (s) => { const j = (s.sj?.active || [])[0] || s.fullJob || Object.keys(s.sj?.found || {})[0]; return (j && D.SIDEJOBS[j]?.n) || "가게"; };  
 
export function chooseGreet(s, r, i, okv, sc) {
  const id = sc.who, k = sc.ctk, ch = sc.choices?.[i] || {}, L = [], G = CO_MOVE.greet, x = id && ensureRel(s, id);
  if (!x) return L;
  if (k === "met") { L.push(`${CHAR[id].name} 호감 +${addAff(s, id, G.met)}`); }
  if (k === "know") { L.push(`${CHAR[id].name} 호감 +${addAff(s, id, G.know)}`, "온보딩 버디"); s.co.buddy = id; }
  if (k === "friend") { s.co.friendIn = true; s.co.buddy = id; s.co.boss = Math.min(100, s.co.boss + G.bossFriend); L.push("온보딩 버디", `텃세 ${CO_MOVE.affMFriend}달`, `팀장 호감 +${G.bossFriend}`); }
  if (k === "refer") { s.co.refBy = id; L.push(`팀장 호감 +${G.referBoss}(추천)`); s.co.boss = Math.min(100, s.co.boss + G.referBoss); }
  if (k === "guest") { if (ch.key === "ask") { x.keep = (x.aff || 0) >= 60 ? 1 : 0; if (x.keep) L.push("투잡 비밀을 지켜 주기로 했다"); else { s.co.eye = Math.min(100, s.co.eye + 5); L.push("회사 눈치 +5"); } } else { s.co.eye = Math.min(100, s.co.eye + 5); L.push("회사 눈치 +5"); } }
  if (k === "some") { x.coHide = ch.key === "hide" ? 1 : 0; L.push(ch.key === "hide" ? "회사에서는 모르는 척" : "아는 사이라고만"); }
  if (k === "lover" || k === "spouse") { x.coOpen = ch.key === "secret" ? 0 : 1; if (x.coOpen) { s.co.eye = Math.min(100, s.co.eye + 5); L.push("공개 · 회사 눈치 +5"); } else L.push(`비밀 · 달마다 ${Math.round(CO_MOVE.secretP * 100)}%쯤 들킬 수 있다`); }
  { const x2 = greetMore(s, id, k, x); if (x2) (s.sceneQ = s.sceneQ || []).unshift(x2); }  
  if (k === "ex") { s.co.eye = Math.min(100, s.co.eye + 3); L.push("회사 눈치 +3"); if (ch.key === "avoid") { x.avoidT = s.t + 6; L.push("6달 동안 회사에서 덜 마주친다"); } else x.exHi = s.t; }
  return L;
}

 
function greetMore(s, id, k, x) {
  const ty = s.co?.type, n = CHAR[id]?.name || "";
  if (k === "guest" && (ty === "fin" || ty === "public") && !x.keep) return { kind: "event", tag: "회사", expr: "neutral", pace: "keep", title: "겸업 점검표", bg: "desk", onChoose: "ct_first",
    text: `입사 둘째 주, ${ty === "fin" ? "준법감시" : "감사"}팀이 신규 입사자 겸업 점검표를 돌린다. '퇴근 뒤 영리 활동' 칸 앞에서 펜이 멈춘다. 복도 끝에서 ${jo(n, "이", "가")} 이쪽을 한 번 보고 지나간다.`,
    choices: [{ t: "칸을 채워 정직하게 신고한다", eff: { stat: { career: 0.2 } }, text: "담당자가 서류를 넘겨보다 고개를 든다. \"규정 안이면 괜찮아요. 근무 시간에만 안 하시면요.\" 마음이 한결 가볍다." },
      { t: "일단 비워 두고 낸다", check: { stat: "talk", dc: 45 }, ok: { text: "점검표는 그대로 통과했다. 대신 한동안 사내 메신저 알림이 울릴 때마다 심장이 먼저 뛴다.", eff: {} }, ng: { text: "\"이 칸 비어 있네요?\" 다시 불려 가 설명했다. 회사 눈치가 한 칸 올라갔다.", eff: { eye: 6 } } }] };
  if (k === "spouse" && ty === "public") return { kind: "event", tag: "회사", expr: "neutral", pace: "keep", title: "순환 근무 명단", onChoose: "ct_first",
    text: `인사 발령 예고. 부부가 같은 기관이면 한 사람은 지역 순환 근무 1순위라는 소문이 돈다. 저녁 식탁에서 ${jo(n, "이", "가")} 숟가락을 내려놓는다. "누가 갈지 정해 두자."`,
    choices: [{ t: "내가 먼저 손을 든다", eff: { mental: -3, family: 2 }, text: "\"주말마다 올라올게.\" 다행히 이번 명단에선 빠졌다. 그래도 손을 든 기억은 둘 다 오래 간직한다." },
      { t: "이번엔 버텨 보자고 한다", eff: { mental: 2 }, text: "명단은 다른 팀에서 채워졌다. 다음 발령까지는 같은 구내식당이다." }] };
  return null;
}
 
export function moveScene(s, T, V, onChoose, extra = {}) {
  const f = (t) => fill(s, t, V);
  return {
    kind: "event", id: T.k, tag: extra.tag || "회사", title: f(T.title), text: f(T.text), expr: T.expr || "neutral", onChoose, pace: extra.pace || "keep", ...extra,
    choices: (T.choices || [{ t: "계속", text: "" }]).map((c) => {
      const o = { t: f(c.t), key: c.key, eff: c.eff || {}, text: f(c.text || "") };
      if (c.check) { o.check = c.check; o.ok = { text: f(c.ok?.text || ""), eff: c.ok?.eff || {} }; o.ng = { text: f(c.ng?.text || ""), eff: c.ng?.eff || {} }; }
      return o;
    }),
  };
}

 
 
export function planOut(s) {
  if (!s.cos) return;
  const g = s.me?.gender, pool = Object.values(CHAR).filter((c) => c.team && c.roles?.includes("romance") && c.gender !== g && !s.rel?.[c.id]).map((c) => c.id);
  const ord = pool.map((id) => ({ id, h: u01(s, `out|${id}`) })).sort((a, b) => a.h - b.h).map((x) => x.id);
  const y0 = Math.max(CO_MOVE.outY0, yrOf(s.t) + 1), span = Math.max(2, CO_MOVE.outY1 - y0 + 1), n = Math.min(CO_MOVE.outN, ord.length, span * 2);  
  s.cos.out = ord.slice(0, n).map((id, i) => ({ id, t: (y0 - 1 + Math.floor((i * span) / Math.max(1, n))) * 12 + Math.floor(u01(s, `outm|${id}`) * 12), done: 0 }));
  s.cos.spare = ord.slice(n);  
}
 
function secretMonth(s, scenes) {
  if (!working(s)) return;
  for (const id of Object.keys(s.rel || {})) {
    const x = s.rel[id]; if (x.coOpen !== 0 || !(x.lover || x.spouse) || !isNowMate(s, id)) continue;
    if (u01(s, `sec|${id}|${s.t}`) >= CO_MOVE.secretP) continue;
    x.coOpen = 1; s.co.eye = Math.min(100, (s.co.eye || 0) + CO_MOVE.secretEye);
    const n = CHAR[id]?.name || "";
    scenes.push({ kind: "event", tag: "회사", who: id, expr: "blush", pace: "keep", title: "들켰다", onChoose: "ct_first",
      text: `퇴근길 엘리베이터 앞. ${jo(n, "과", "와")} 나란히 서 있는데 옆 팀 사람이 웃으며 말한다. "두 분, 다들 알아요. 비밀인 줄 아는 건 두 분뿐이에요." 다음 날 팀 단톡방이 조용히 시끄럽다.`,
      choices: [{ t: "이제 숨기지 않기로 한다", eff: {}, text: `공개가 됐다. 회사 눈치 +${CO_MOVE.secretEye}.` }] });
    return;
  }
}
 
const OUT_BG = { univ: "gate", newtown: "apt", officest: "alley", library: "library", pub: "pub", cafe: "cafe", gym: "gym", realty: "realty", popup: "popup", seminar: "center" };
 
const outBg = (t, by, pl) => { t = String(t || ""); for (const [re, k] of [[/국숫집|칼국숫집|골목/, "alley"], [/공방|공유 오피스/, "cowork"], [/강당|강연|특강/, "center"], [/결혼식|예식장/, "wedding"], [/포차|술집|맥주|2차/, "pub"], [/카페|커피/, "cafe"], [/도서관/, "library"], [/헬스장/, "gym"], [/부동산/, "realty"], [/팝업/, "popup"]]) if (re.test(t)) return k; return OUT_BG[pl] || OUT_BG[OWN_PLACE[by]] || null; };
const OWN_PLACE = { x12: "pub", x11: "cafe", x07: "realty", x09: "officest", x10: "officest" };
function meetReady(s, o) {
  const c = CHAR[o.id], T = TX(o.id).out || {}; if (!c) return "drop";
  if (s.rel?.[o.id]) return "drop";
  if (T.date && (s.fam?.spouse || Object.values(s.rel || {}).some((x) => x.lover))) return FX(o.id).meetAlt ? "alt" : "wait";  
  if (T.by && OWN_PLACE[T.by]) { try { if (PL.gradeOf(s, OWN_PLACE[T.by]) < 2) return "wait"; } catch (e) { return "wait"; } }
  if (T.place === "guest") {
    const jobs = T.jobs || [];
    if (jobs.some((j) => SJ.isActive(s, j))) return "meet";
    if (FX(o.id).meetAlt && (s.reg?.[CO_MOVE.altPlace]?.n || 0) >= CO_MOVE.altVisits) return "alt";  
    return "wait";
  }
  return "meet";
}
 
export function outMonth(s, scenes) {
  secretMonth(s, scenes);
  if (!s.cos?.out?.length || s.over || s.ended) return;
  if (isR1(s) && Q.r1Out === "off") return;
  for (const o of s.cos.out) {
    if (o.done || s.t < o.t) continue;
    const st = meetReady(s, o);
    if (st === "drop") { o.done = -1; continue; }
    if (st === "wait") { o.wait = (o.wait || 0) + 1; if (o.wait >= CO_MOVE.outWait) { o.done = -1; const nx = (s.cos.spare || []).shift(); if (nx) s.cos.out.push({ id: nx, t: s.t + 1, done: 0 }); } continue; }
    const F = FX(o.id), T = st === "alt" ? F.meetAlt : F.meet; if (!T) { o.done = -1; continue; }
    const c = CHAR[o.id], by = TX(o.id).out?.by;
    const sc = moveScene(s, { ...T, k: `ct_out_${o.id}` }, { co: nameFor(s, c.team, c.set), n: c.name }, "ct_meet", { tag: "새 얼굴", pace: "keep", ...(outBg(T.text, by, TX(o.id).out?.place) ? { bg: outBg(T.text, by, TX(o.id).out?.place) } : {}) });
    scenes.push({ ...sc, who: o.id, ...(by && OWN_PLACE[by] ? { spk: by } : {}), ctPath: st === "alt" ? "alt" : TX(o.id).out?.place || "" });
    o.done = s.t; return;  
  }
}
 
export function chooseMeet(s, r, i, okv, sc) {
  const id = sc.who; if (!id || !CHAR[id]) return [];
  const x = ensureRel(s, id); x.heart = x.heart ?? s.t; x.metBy = sc.ctPath === "guest" ? "guest" : "out"; x.last = s.t;
  if (!(s.cast || []).includes(id)) s.cast.push(id);
  if (isR1(s) && Q.r1Out === "friend") x.r1Friend = 1;  
  return [`${jo(CHAR[id].name, "과", "와")} 아는 사이가 됐다`];
}

 
 
 
export function otherCoOf(s, id) {
  const c = CHAR[id]; if (!c || isNowMate(s, id)) return null;
  const used = usedCids(s);
  if (c.team) { if (c.team === "public") return null; const cid = cidOf(c.team, c.set); if (!used.has(cid)) return { type: c.team, set: c.set, name: nameFor(s, c.team, c.set), who: id }; }
   
  const e = s.alum?.[id]; if (!e || typeof e !== "object") return null;
  if (e.moved === undefined) {
    if (u01(s, `amv|${id}`) >= CO_MOVE.alumMoveP) e.moved = 0;
    else { const L = TYPES.filter((t) => t !== "public").flatMap((t) => ["A", "B"].map((st) => [t, st])).filter(([t, st]) => !used.has(cidOf(t, st))); const p = L[Math.floor(u01(s, `amv2|${id}`) * L.length)]; e.moved = p ? { type: p[0], set: p[1] } : 0; }
  }
  if (!e.moved || used.has(cidOf(e.moved.type, e.moved.set))) return null;
  return { type: e.moved.type, set: e.moved.set, name: nameFor(s, e.moved.type, e.moved.set), who: id, moved: 1 };
}
export function referMonth(s, scenes, canStart, okTypes) {  
  if (!working(s) && !s.co?.quit) return;
  if (s.t - (s.cos?.refT ?? -99) < CO_MOVE.referGap) return;
  if (typeof canStart === "function" && !canStart(s)) return;
  const used = usedCids(s);
  const C = Object.keys(s.rel || {}).filter((id) => { const c = CHAR[id], x = s.rel[id]; return c?.team && c.team !== "public" && !x.refAsk && (x.aff || 0) >= CO_MOVE.referAff && !used.has(cidOf(c.team, c.set)) && (working(s) || typeof okTypes !== "function" || okTypes(s).includes(c.team)) && !isNowMate(s, id) && TX(id).refer?.ask; });
  if (!C.length) return;
  const id = C.sort((a, b) => (s.rel[b].aff || 0) - (s.rel[a].aff || 0))[0], c = CHAR[id];
  s.rel[id].refAsk = s.t; s.cos.refT = s.t;
  const co = nameFor(s, c.team, c.set);
  scenes.push({ kind: "event", tag: "지인 추천", who: id, expr: "smile", title: `${c.name}의 연락`, text: fill(s, `${c.name}에게서 까톡이 왔다. "${TX(id).refer.ask}" ${co} ${D.COMPANY_TYPES[c.team]?.n || ""} 자리다.`), onChoose: "ct_refer", pace: "keep",
    ctTo: { type: c.team, set: c.set, name: co, who: id },
    choices: [{ t: "추천해 달라고 한다", key: "yes", eff: {}, text: "\"이력서 보내요. 내 이름 걸고 넣을게요.\"" }, { t: "지금은 괜찮다고 한다", key: "no", eff: {}, text: "\"알겠어요. 자리 또 나면 말할게요.\"" }] });
}
