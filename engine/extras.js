 
 
 
 
 
import * as D from "./defs.js";  
import * as L45 from "./life45.js";  
import * as GEN from "../gen/data.js";
const XD = GEN.EXTRAS;
import * as FIT from "./fit.js";  
import { CHAR, BOND_N, jo, won, syncSta, calAt, addMoney } from "./core.js"; import { ban as toBan, eased } from "./banmal.js"; import { bondLabel } from "./heroine.js"; import { jonOf } from "./love.js"; import { isJon } from "./ptalk.js";  
import * as CT from "./coteam.js";  
import { obxJob, obxOf } from "./obx.js";  
import * as CS from "./cs.js";
import * as RD from "./round.js";
import * as CAL from "./yrcal.js";  
import * as PL from "./place.js";  

const X = XD || {};
export const EXTRA = Object.fromEntries((X.chars || []).map((c) => [c.id, c]));
export const BITS = X.bits || [];
export const who = (id) => CHAR[id] || EXTRA[id] || BIT[id] || null;
const hashN = (str) => { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
 
const BIT = {};
for (const b of BITS) { const id = "b" + (hashN(b.name) % 100000); b.id = id; BIT[id] = { id, name: b.name, gender: b.gender, age: b.older ? 52 : 30, job: "", bit: true, face: b.face }; }  

const rx = (k) => new RegExp(k, "g");
const RULES = [  
  ...BITS.filter((b) => /새 팀장|새 본부장|고객 어머니|김 대리/.test(b.name)).map((b) => ({ id: b.id, kind: "bit", re: b.keys.map(rx) })),
  ...(X.chars || []).map((c) => ({ id: c.id, kind: "extra", re: c.keys.map(rx), title: (c.titleKeys || []).map(rx) })),
  ...(X.cast || []).map((c) => ({ id: c.id, kind: "char", re: c.keys.map(rx) })),
  ...BITS.filter((b) => !/새 팀장|새 본부장|고객 어머니|김 대리/.test(b.name)).map((b) => ({ id: b.id, kind: "bit", re: b.keys.map(rx) })),
];
const SCREENS = (X.screens || []).map((c) => ({ name: c.name, ic: c.ic, re: c.keys.map(rx) }));
const ME_RE = /(내가|나는|나도)[^.!?…]{0,12}$/;

 
const cidIn = (s, sc) => sc?.alCid || s?.co?.cid || "first";
const bossIn = (s, sc) => { try { return CT.bossOf({ ...s, co: { ...s.co, cid: cidIn(s, sc) } }); } catch (e) { return null; } };
const CO_BIT = { x01: "본부장", x02: "인사 담당", x03: "대표" };
const bitId = (name) => BITS.find((b) => b.name === name)?.id;
function coSwap(s, sc, id, text) {
  if (!CO_BIT[id] || cidIn(s, sc) === "first" || String(text || "").includes(EXTRA[id]?.name)) return id;
  if (id === "x03" && cidIn(s, sc).startsWith("startup")) { const b = bossIn(s, sc); if (b) return b; }
  return bitId(CO_BIT[id]) || id;
}
const kindOf = (id) => (CHAR[id] ? "char" : EXTRA[id] ? "extra" : "bit");
 
const OTHER_BOSS = [/(?:총무|보안|생산|재무|영업|홍보|콘텐츠|브랜드|교육 |거점 |센터 |창구 |다른 팀 |옆 팀 |모시던 |(?<![가-힣])옛 |(?<![가-힣])전 )팀장/g];
 
const JOB_TAGS = new Set(["타로", "화상과외", "컨설팅", "파티룸", "펫시팅", "구매대행", "바이브코딩", "출장 세차", "무인카페", "웹소설", "치킨", "취미 개척", "평일 낮", "이달의 큰 저녁"]);
const QUIET = /^(?:히든|포기를 배우다|동네|옛 동료|송별|손님)/;  
const noKin = (sc) => !!sc?.noKin || (JOB_TAGS.has(sc?.tag) && !sc?.spk && !/본가|우리 (엄마|아빠|어머니|아버지)/.test(sc?.text || ""));
const kinGone = (s) => !!s?.fam && (s.flags?.parentGone != null || !((s.fam.parents || 0) > 0));  
const bossFace = (s, sc) => { if (sc?.who && CHAR[sc.who]?.rank === "boss") return sc.who; return bossIn(s, sc) || "c101"; };
function lastHit(res, text) { let best = -1; for (const re of res) { re.lastIndex = 0; let m; while ((m = re.exec(text))) { best = Math.max(best, m.index + m[0].length); if (!m[0].length) re.lastIndex++; } } return best; }
function findPerson(text, s, sc, bitsOk) {
  let best = null;
  const nk = noKin(sc) || kinGone(s);
  for (const R of RULES) { if ((R.kind === "bit" && !bitsOk) || (nk && (R.id === "x04" || R.id === "x05"))) continue; if (sc?.tag === "웹소설" && !sc?.spk && (R.id === "x01" || R.id === "x03")) continue;   if (JOB_TAGS.has(sc?.tag) && !sc?.spk && (R.id === "x02" || R.id === "x09" || R.id === "x11") && !String(sc?.text || "").includes(EXTRA[R.id]?.name)) continue;   const p = lastHit(R.re, text); if (p >= 0 && (!best || p > best.p)) best = { p, id: R.id, kind: R.kind }; }
  const KN = new Set((s?.fam?.kids || []).map((k) => k?.name).filter(Boolean));  
  for (const id of castIds(s, sc)) { const c = CHAR[id]; if (!c?.name || c.name.length < 2) continue; const p = lastHit([sc?.who !== id && (JOB_TAGS.has(sc?.tag)   || KN.has(c.name.slice(1)) || COMMON.has(c.name.slice(1)) || !s?.rel?.[id]) ? fullRe(c.name) : nameRe(c.name)], text); if (p >= 0 && (!best || p > best.p)) best = { p, id, kind: "char" }; }
  if (best && CHAR[best.id] && best.kind === "char" && !castIds(s, sc).includes(best.id) && best.id !== "c101") return null;
  const op = lastHit(OTHER_BOSS, text); if (op >= 0 && (!best || op > best.p || (op === best.p && best.id === "c101"))) return { p: op, none: 1 };
  if (best && CO_BIT[best.id]) { const id = coSwap(s, sc, best.id, sc?.text || text); if (id !== best.id) best = { p: best.p, id, kind: kindOf(id) }; }
  return best;
}
 
const COMMON = new Set(["한결", "지원", "하루", "겨울", "가을", "바람", "소리", "하늘", "솔", "아름", "미래", "보람", "새롬", "미소", "보름", "이루", "다정", "유명", "나래", "푸름", "명수", "윤슬", "기백", "여울"]);
const NAME_RE = {};
const FULL_RE = {}; const fullRe = (n) => (FULL_RE[n] = FULL_RE[n] || new RegExp(`(?<![가-힣])${n}(?=[ 은는이가의도와과에께,.]|씨|님|$)`, "g"));
const nameRe = (n) => (NAME_RE[n] = NAME_RE[n] || new RegExp(`(?<![가-힣])(?:${n}|${n.slice(1)})(?=[ 은는이가의도와과에께,.]|씨|님|$)`, "g"));
function castIds(s, sc) { const a = new Set(); if (sc?.who) a.add(sc.who); for (const id of Object.keys(s?.rel || {})) a.add(id); try { for (const id of CT.teamNow(s)) a.add(id); } catch (e) {}   return [...a].filter((id) => CHAR[id]); }
function findScreen(text) { let best = null; for (const R of SCREENS) { const p = lastHit(R.re, text); if (p >= 0 && (!best || p > best.p)) best = { p, name: R.name, ic: R.ic }; } return best; }

 
const SAY_END = /(요|다|죠|까|네|야|해|지|어|아|래|군|라|니)$/, SAY_AFTER = /^\s*(하고|한다|하신다|하셨다|라고|라며|라는|이라|란다|했다|하며|하는|하니)/;
function isSpeech(q, single, after) { if (!single) return q.length >= 2; if (q.length < 4) return false; if (/[.?!…]/.test(q) && / /.test(q)) return true; return SAY_END.test(q) && SAY_AFTER.test(after); }
const NAMED_Q = /^(?:다|이다|였다|이었다|를|을)(?![가-힣])/;  
const IN_Q = /^(?:이?라(?:고|는|며)|고|하고)(?=[\s,])/;  
const firstClause = (t) => (t.match(/^[^.!?…\n]{0,26}/) || [""])[0];

 
 
export function dialog(s, sc, text, prev = null) {
  text = String(text || ""); const out = []; if (!text) return out;
   
  const re = /(?:\{([^{}]+)\})?(?:"([^"]+)"|“([^”]+)”|'([^'\n]+)')/g; let m, pos = 0, last = prev; const hasWho = !!(sc?.who && CHAR[sc.who]);
  const push = (t) => { if (!t) return; const l = out[out.length - 1]; if (l && l.k === "n") l.t += t; else out.push({ k: "n", t }); };
  while ((m = re.exec(text))) {
    const tag = m[1], q = m[2] ?? m[3] ?? m[4], single = m[4] !== undefined, before = text.slice(pos, m.index), after = text.slice(m.index + m[0].length);
    if (!tag && (!isSpeech(q, single, after) || NAMED_Q.test(after) && !/[.?!…]/.test(q) || IN_Q.test(after))) continue;
    if (tag === "지문") { push(before); push(m[0].slice(tag.length + 2)); pos = m.index + m[0].length; last = null; continue; }  
    let spk = null;
    if (tag) { const b = BITS.find((x) => x.name === tag); spk = tag === "나" ? { id: "me", kind: "me" } : EXTRA[tag] ? { id: tag, kind: "extra" } : CHAR[tag] ? { id: tag, kind: "char" } : b ? { id: b.id, kind: "bit" } : null; }
    if (!spk && ME_RE.test(before.trimEnd())) spk = { id: "me", kind: "me" };
    const P = !spk && (findPerson(before, s, sc, !hasWho) || findPerson(firstClause(after), s, sc, !hasWho));
    if (P?.none) { push(before); push(m[0]); pos = m.index + m[0].length; last = null; continue; }
    if (P && P.id === "c101") P.id = bossFace(s, sc);  
    if (!spk && sc?.kind === "meet" && hasWho) spk = { id: sc.who, kind: "char" };  
    const S = findScreen(before) || findScreen(firstClause(after));
    if (!spk && P) spk = { id: P.id, kind: P.kind, via: S?.name };
    if (!spk && sc?.title) { for (const R of RULES) if (R.title?.length && lastHit(R.title, sc.title) >= 0) { spk = { id: R.id, kind: R.kind, via: S?.name }; break; } }
    if (!spk && S) spk = { screen: S };
    if (!spk && !before.trim() && sc?.title) { const T = findScreen(sc.title); if (T) spk = { screen: T }; }
    if (!spk && last && !/[.!?…]\s*$/.test(before.trim()) && !before.trim()) spk = last;  
    if (!spk && hasWho) spk = { id: sc.who, kind: "char" };
    if (!spk && sc?.spk && EXTRA[sc.spk]) { const id = coSwap(s, sc, sc.spk, sc.text); spk = { id, kind: kindOf(id) }; }
    if (!spk) { if (tag) { push(before); push(m[0].slice(tag.length + 2)); pos = m.index + m[0].length; } continue; }  
    push(before);
    if (spk.screen) out.push({ k: "p", t: q, name: spk.screen.name, ic: spk.screen.ic });
    else out.push({ k: "s", t: q, id: spk.id, kind: spk.kind, via: spk.via });
    last = spk; pos = m.index + m[0].length;
  }
  push(text.slice(pos));
  for (const o of out) if (o.k === "n") o.t = o.t.replace(/^[\s,.]+(?=\S)/, "").trim();
  return out.filter((o) => o.k !== "n" || /[가-힣A-Za-z0-9]/.test(o.t));
}
 
 
export function namedIn(text, id) { const n = (CHAR[id] || EXTRA[id])?.name; if (!n) return false; const t = String(text || "").replace(/\{[^{}]+\}/g, ""); return t.includes(n) || (n.length >= 3 && t.includes(n.slice(1))); }
export function leadOf(s, sc, segs) {
  if (sc?.noLead) return null;  
  if (sc?.who && CHAR[sc.who]) return sc.who;  
   
  const pre0 = sc?.spk && EXTRA[sc.spk] ? sc.spk : null, pre = pre0 && coSwap(s, sc, pre0, sc.text) === pre0 ? pre0 : null;
  if (pre) { const sp = (segs || []).filter((x) => x.k === "s" && (x.kind === "extra" || x.kind === "char") && x.id).map((x) => x.id); return !sp.length || sp.includes(pre) || namedIn(sc.text, pre) ? pre : sp[0]; }
  const sp = (segs || []).find((x) => x.k === "s" && (x.kind === "extra" || x.kind === "char")); if (sp) return sp.id;
  if (sc?.kind === "year" || sc?.kind === "perk" || sc?.kind === "goal" || !sc?.text) return null;
  if (!(segs || []).some((x) => x.k === "s") && !sc?.spk && (JOB_TAGS.has(sc?.tag) || QUIET.test(sc?.tag || "") || sc?.yrk != null)) return null;  
  if ((segs || []).some((x) => x.k === "s")) return null;  
  const bitSpan = []; for (const R of RULES) if (R.kind === "bit") for (const re of R.re) { re.lastIndex = 0; let m; while ((m = re.exec(sc.text))) { bitSpan.push([m.index, m.index + m[0].length]); if (!m[0].length) re.lastIndex++; } }
  const inBit = (a, b) => bitSpan.some(([x, y]) => a >= x && b <= y);  
  const nk = noKin(sc) || kinGone(s); let best = null; for (const R of RULES) { if (R.kind !== "extra" || (nk && (R.id === "x04" || R.id === "x05"))) continue; for (const re of R.re) { re.lastIndex = 0; let m; while ((m = re.exec(sc.text))) { if (!inBit(m.index, m.index + m[0].length)) { if (!best || m.index < best.p) best = { p: m.index, id: R.id }; break; } if (!m[0].length) re.lastIndex++; } } }
  if (best) { const id = coSwap(s, sc, best.id, sc.text); return CHAR[id] || EXTRA[id] ? id : null; }
  return null;
}
export const plain = (t) => String(t || "").replace(/\{[^{}]+\}(?=["“'])/g, "");  
export const lastSpeaker = (segs) => { const a = (segs || []).filter((x) => x.k === "s"); const l = a[a.length - 1]; return l ? { id: l.id, kind: l.kind } : null; };

 
export const XB = { from: 12, gap: 5, p: 0.07, nickP: 0.35, nickGap: 4 };  
const st = (s) => (s.xr = s.xr || { done: {}, lastT: -99, nk: {}, nkT: -99 });
const lastPx = (s, job) => (s.hist?.[s.hist.length - 1]?.px?.[job] || 0) > 0;
function jobLive(s, job) {
  if (!s.sj?.active?.includes(job)) return false;
  if (job === "pr") return (s.pr?.rooms || []).some((r) => r.status === "open");
  if (job === "cs") return !!s.cs?.open;
  if (job === "airbnb") return (s.ab?.units || []).length > 0;
  if (job === "ucafe") return (s.uc?.stores || []).length > 0;
  if (job === "insta") return !!s.ins;
  return lastPx(s, job);
}
const fill = (s, t) => FIT.fork(s, String(t || "")).replace(/\{자식\}/g, s.me.gender === "F" ? "딸" : "아들").replace(/\{nick\}/g, CS.nickName(s) || "").replace(/\{이에요\}/g, jo(CS.nickName(s) || "가", "이에요", "예요").slice((CS.nickName(s) || "가").length));
const PE_JO = { 이: ["이", "가"], 은: ["은", "는"], 을: ["을", "를"], 과: ["과", "와"] };
const peFill = (n, t) => String(t || "").replace(/\{n(?::(이|은|을|과))?\}/g, (_, k) => (k ? jo(n, PE_JO[k][0], PE_JO[k][1]) : n));  
const fillCh = (s, ch) => ({ ...ch, t: fill(s, ch.t), text: fill(s, ch.text), ...(ch.ok ? { ok: { ...ch.ok, text: fill(s, ch.ok.text) } } : {}), ...(ch.ng ? { ng: { ...ch.ng, text: fill(s, ch.ng.text) } } : {}), eff: ch.eff || {} });
const JOB_BG = { pr: "partyroom", cs: "consult", airbnb: "airbnb", ucafe: "ucafe", tarot: "tarot", chicken: "pub", webnovel: "home", insta: "home", vibe: "home", tutoring: "home", club: "cafe", petsit: "apt", carwash: "apt" };
JOB_BG.buying = "home";  
const CO_X = new Set(["x01", "x02", "x03"]);  
const CO_WORD = /회의|본부장|팀장|대리|과장|부장|탕비실|회사|사무실|구내식당|점심시간|식판/;
const gagCo = (N) => CO_WORD.test(JSON.stringify(N?.gag || ""));  
export function crossScene(s, c) { return { kind: "event", tag: "뜻밖의 얼굴", title: c.title, text: fill(s, c.text), spk: c.x, bg: c.bg || JOB_BG[c.job] || "street", expr: c.expr, onChoose: "x_cross", xk: c.x + c.job, pace: "keep", stem: "sj", ...(CO_X.has(c.x) ? { emp: 1 } : {}), choices: c.choices.map((ch) => fillCh(s, ch)) }; }
export function nickScene(s, kind) {
  const N = CS.nickOf(s); if (!N) return null; const E = X.nickEv || {};
  if (kind === "gag") return { kind: "event", tag: "닉네임", title: N.gag.title, text: fill(s, N.gag.text), onChoose: "x_nick", pace: "keep", stem: "sj", ...(gagCo(N) ? { emp: 1 } : {}), choices: N.gag.choices.map((ch) => fillCh(s, ch)) };
  if (kind === "boss") return { kind: "event", tag: "닉네임", title: E.boss.title, text: fill(s, E.boss.text), spk: "x01", bg: "meeting", expr: E.boss.expr, onChoose: "x_nick", pace: "keep", stem: "sj", emp: 1, choices: E.boss.choices.map((ch) => fillCh(s, ch)) };
  return { kind: "event", tag: "닉네임", title: E.why.title, text: fill(s, E.why.text), onChoose: "x_nick", pace: "keep", stem: "sj", choices: E.why.choices.map((ch, i) => fillCh(s, { ...ch, text: ch.text || N.why[i] })) };
}
 
 
 
 
 
export const BURN = { from: 55, to: 78, cFrom: 49, cTo: 59, gap: 3, cash: 1000, okX: 1.2, ngX: 0.8, halfX: 0.5, dc: 50, hp: -8, ap: -2 };
if (typeof process !== "undefined" && process.env?.BURNC) BURN.cash = +process.env.BURNC;  
const amt = (x) => Math.round(BURN.cash * x / 10) * 10;
export function burnScene(s, job) {
  const b = (X.burn || []).find((q) => q.job === job); if (!b) return null;
  const A = { ok: amt(BURN.okX), ng: amt(BURN.ngX), half: amt(BURN.halfX) };
  const f = (t) => fill(s, t).replace(/\{co:([^|{}]*)\|([^{}]*)\}/g, (_, a, b) => (s.co?.quit || s.co?.fired ? b : a)).replace(/\{ok\}/g, won(A.ok)).replace(/\{ng\}/g, won(A.ng)).replace(/\{half\}/g, won(A.half));
  return { kind: "event", tag: "버닝", title: b.title, text: f(b.text), burn: { head: b.title, sub: b.sub }, bg: JOB_BG[job], onChoose: "x_burn", xk: job, once: "big", pace: "keep", stem: "sj", choices: [
    { t: b.a, check: { stat: b.stat, dc: BURN.dc }, ok: { text: f(b.ok), eff: { cash: A.ok, cashAs: "버닝 이벤트", hp: BURN.hp, ap: BURN.ap } }, ng: { text: f(b.ng), eff: { cash: A.ng, cashAs: "버닝 이벤트", hp: BURN.hp - 2, mental: -3, ap: BURN.ap } } },
    { t: b.b, eff: { cash: A.half, cashAs: "버닝 이벤트", hp: -3 }, text: f(b.bText) },
    { t: b.c, eff: { mental: 4 }, text: f(b.cText) },
  ] };
}
function burnMonth(s, scenes) {
  const r1 = RD.isR1(s), V = st(s), nt = s.t + 1, lo = r1 ? BURN.from : BURN.cFrom, hi = r1 ? BURN.to : BURN.cTo; V.burn = V.burn || {};
  if (!r1 && s.cal === 12) return false;
  if (nt < lo || nt > hi || nt - (V.burnT ?? -99) < BURN.gap) return false;
  const job = (s.sj.active || []).find((j) => !V.burn[j] && jobLive(s, j) && (j !== "webnovel" || (s.webnovel?.work?.s20 && s.webnovel.work.paid   && s.webnovel.work.shape !== "쪽박"))   && (X.burn || []).some((q) => q.job === j)); if (!job) return false;
  const sc = burnScene(s, job); if (!sc) return false;
  V.burn[job] = nt; V.burnT = nt; scenes.push(r1 ? sc : { ...sc, yrk: 5 }); return true;
}
 
 
 
const NTH = ["", "첫", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
export const nthLife = (n) => (NTH[n] ? `${NTH[n]} 번째` : `${n}번째`);
 
export const startMono = (n) => n <= 1 ? "" : n === 2 ? "스물일곱. 첫 출근. …두 번째다." : n >= 5 ? `세는 걸 그만둘까 했는데, ${nthLife(n)}다.` : `이게 몇 번째지… ${nthLife(n)}. 이번엔 안 가 본 길로 간다.`;
const NOTE5 = ["이번엔 미루지 말 것.", "사람을 먼저 챙길 것.", "돈보다 시간을 볼 것.", "안 가 본 길로 갈 것.", "세는 걸 그만둘 것."];
const outOf = (s) => !!(s?.co?.quit || s?.co?.fired);  
const HINT5 = [
  { k: "sub", t: 1, tOb: 1, tag: "출근길", title: "처음 타는 칸", bg: "street", b: "그냥 익숙한 기분이겠지",
    x: (n) => n <= 1 ? `출근길 지하철. 처음 타는 칸인데, 어디에 서야 편한지 몸이 먼저 안다. 세 번째 문 옆, 손잡이가 낮은 자리.\n\n…처음인데?` : `출근길 지하철. 세 번째 문 옆, 손잡이가 낮은 자리에 이미 서 있다. 몸이 먼저 왔다.\n\n처음이 아니다. ${nthLife(n)}다.` },
  { k: "yr", t: 12, tOb: 12, tag: "새해", title: "한 번 살아 본 해", bg: "home", b: "기분 탓이다",
    x: (n) => n <= 1 ? `한 해가 갔다. 지난해 달력을 이제야 떼다가 손이 멈춘다.\n\n이상하게, 한 번 살아 본 해 같다.` : `한 해가 갔다. 지난해 달력을 이제야 뗀다.\n\n이 해는 지난번과 조금 달랐다. 달라지게 만든 건 나다.` },
  { k: "tarot", t: 28, tOb: 17, tag: "점집", title: "길을 아는 사람", bg: "alley", b: "웃고 넘긴다",
    x: (n, s) => (s.sj?.active || []).includes("tarot") && n <= 2 ? `${outOf(s) ? "저녁 약속 가는 길" : "회식 2차 가는 길"}, 누가 재미 삼아 들어가자고 한 타로 가게. 나도 카드를 본다는 말은 안 했다. 카드를 뒤집던 사람이 내 손을 한참 본다.\n\n"섞는 손이 처음이 아닌데요. ${n === 2 ? "또 오셨죠?" : "이 길도 처음 걷는 사람 같지가 않고요."}"`   : n <= 1 ? `${outOf(s) ? "저녁 약속 가는 길" : "회식 2차 가는 길"}, 누가 재미 삼아 들어가자고 한 타로 가게. 카드를 뒤집던 사람이 나를 한참 본다.\n\n"손님은 이 길을 처음 걷는 사람 같지가 않네요."` : n === 2 ? `그 타로 가게 앞을 또 지난다. 문을 열기도 전에 안에서 목소리가 난다.\n\n"또 오셨네요."` : `그 타로 가게. 주인은 카드를 뒤집지도 않는다.\n\n"이번엔 뭘 바꾸러 오셨어요?"` },
  { k: "senior", t: 38, tOb: 23, tag: "선배", title: "한 번 더 살 수 있으면", bg: "rooftop", b: "저는… 잘 모르겠어요",
    x: (n, s) => n <= 1 ? `${outOf(s) ? "오랜만에 만난 옛 회사 선배가 커피를 마시다 묻는다." : "옥상에서 커피를 마시던 선배가 묻는다."}\n\n"한 번 더 살 수 있으면 뭘 바꿀래요? 난 스물일곱으로 가면… 퇴근하고 뭐라도 하나 시작할 거예요."\n\n대답을 못 했다. 이미 하고 있다는 말이 이상하게 안 나왔다.` : `${outOf(s) ? "오랜만에 만난 옛 회사 선배가 커피를 마시다 묻는다." : "옥상에서 커피를 마시던 선배가 묻는다."}\n\n"한 번 더 살 수 있으면 뭘 바꿀래요?"\n\n웃음이 먼저 나왔다. 그 질문, 전에도 들었다.` },
  { k: "note", t: 48, tOb: 29, tag: "집", title: "쓴 기억이 없는 수첩", bg: "home", b: "서랍에 다시 넣는다",
    x: (n) => n <= 1 ? `서랍을 정리하다 수첩 하나가 나왔다. 쓴 기억이 없다. 첫 장에 내 글씨로 한 줄.\n\n"이번엔 미루지 말 것."` : `서랍 속 그 수첩. 줄이 늘어 있다.\n\n${NOTE5.slice(0, Math.min(NOTE5.length, n)).map((x) => `"${x}"`).join("\n")}\n\n맨 아래 줄은 잉크가 아직 새것이다.` },
  { k: "dream", t: 58, tOb: 33, tag: "꿈", title: "스물일곱의 문 앞", bg: "home", b: "…잠이 안 온다", r1: true,
    x: (n, s) => `꿈을 꿨다. 스물일곱의 내가 회사 문 앞에 서 있다. 사원증 줄이 꼬여 있다. 문을 열기 전에 이쪽을 돌아본다.\n\n깨고 나서도 선명하다. 곧 ${RD.r1Name(s)}이다.` },
];
function hintMonth(s, scenes) {
  if (s.rdCont || s.t > 60) return false; const V = st(s), nt = s.t + 1; V.h5 = V.h5 || {};
  const n = RD.roundOf(s), tt = (x) => (s.ob ? x.tOb ?? x.t : x.t), h = HINT5.find((x) => !V.h5[x.k] && nt >= tt(x) && nt <= tt(x) + 3 && (!x.r1 || RD.isR1(s))); if (!h) return false;
  V.h5[h.k] = nt; scenes.push({ kind: "story", tag: h.tag, title: h.title, text: h.x(n, s), bg: h.bg, pace: "keep", stem: "etc", choices: [{ t: h.b, eff: {}, text: "" }] }); return true;  
}
 
 
 
 
export const OBX = { crossFrom: 10, crossTo: 11, jugFrom: 13, jugTo: 23, jugAp: 2, jugN: 3, peak: [3, 4, 9, 10] };
const obImg = (s, k) => `img/story/${k}${s.me?.gender === "F" ? "_f" : ""}.webp`;
const JUG = { co: "회사", home: "집", sj: "투잡", ppl: "사람", body: "몸" }, JUG_T = { co: "회사: 시키는 일만 한다", home: "집: 집안일·본가 연락을 미룬다", sj: "투잡: 손님을 덜 받는다", ppl: "사람: 약속을 다 미룬다", body: "몸: 운동을 끊는다" };
export function obCrossScene(s) {
  const jk = obxJob(s), J = obxOf(s, jk);  
  return { kind: "event", tag: "포기를 배우다", title: "세 갈래 길", obImg: obImg(s, "tr_1_cross"), onChoose: "sj_obx", obk: "cross", obJob: jk, once: "big", pace: "keep", stem: "etc", emp: 1,  
    text: `6시. 회사에 남으면 팀장이 본다. ${J.way}. 본가로 가면 아버지 생신이다.\n\n${J.night}\n\n길은 셋인데, 오늘 밤 나는 하나다.`,
    choices: [{ t: "회사에 남는다", eff: {}, text: "" }, { t: J.t, eff: {}, text: "" }, { t: "본가로 간다", eff: {}, text: "" }] };
}
export function obJugScene(s) {
  const out = !!(s.co?.quit || s.co?.fired), ks = Object.keys(JUG).filter((k) => !(out && k === "co"));  
  return { kind: "event", tag: "포기를 배우다", title: "저글링", obImg: obImg(s, "tr_2_juggle"), onChoose: "sj_obx", obk: "jug", once: "big", pace: "keep", stem: "etc", jk: ks,
    text: `공 ${out ? "네" : "다섯"} 개를 쥐고 있었다. ${out ? "" : "회사, "}집, 투잡, 사람, 그리고 몸. 하나가 손에서 미끄러졌다.\n\n석 달만 하나를 내려놓으면 숨이 트인다. 무엇을 내려놓을까?`,
    choices: [...ks.map((k) => ({ t: `${k === "sj" ? obxOf(s, obxJob(s)).jug : JUG_T[k]} (석 달)`, eff: {}, text: "" })), { t: "다 쥐고 버틴다", eff: {}, text: "" }] };
}
const cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
 
 
function jobCash(s, v, n) { const base = Math.max(0, Math.round(s.lastSide || 0)); const amt = v > 0 ? Math.max(10, Math.round(base * v)) : -Math.round(base * -v); if (!amt) return 0; s.cash += amt; addMoney(s, amt > 0 ? "inc" : "exp", n, Math.abs(amt)); return amt; }
export function obChoose(s, r, i, sc) {
  const V = st(s), out = [], act = (s.sj?.active || []).length > 0, emp = !(s.co?.quit || s.co?.fired);
  const co = (v) => { if (!emp) return; s.co.boss = cl(s.co.boss + v, 0, 100); s.co.perf = cl(s.co.perf + v, 0, 100); out.push(`팀장 호감·회사 성과 ${v > 0 ? "+" : ""}${v}`); };
  const jk = sc?.obJob && act && s.sj.active.includes(sc.obJob) ? sc.obJob : obxJob(s), J = obxOf(s, jk);
  const sj = (v) => { if (!act) return; const a = jobCash(s, v, v > 0 ? J.on : J.off); if (a) out.push(`투잡 수입 ${v > 0 ? "+" : "−"}${Math.round(Math.abs(v) * 100)}%(${a > 0 ? "+" : "−"}${won(Math.abs(a))})`); };
  const home = (v) => { s.mental = cl(s.mental + v, 0, 100); if (v > 0 && !FIT.need1(s, "parents")) { s.hp = cl(s.hp + 6, 0, s.hpMax); out.push(`멘탈 +${v}`, "스태미너 +6"); } else if (v > 0) { s.hp = cl(s.hp + 6, 0, s.hpMax); s.fam.parents = cl((s.fam.parents ?? 100) + 4, 0, 100); s.fam.lastVisit = s.t; out.push(`멘탈 +${v}`, "스태미너 +6", "부모님 건강 +4"); } else out.push(`멘탈 ${v}`); };
  if (sc?.obk === "cross") {
    if (i === 0) { co(8); sj(-0.1); home(-3); }
    else if (i === 1) { sj(0.25); co(-4); home(-3); }
    else { home(8); co(-4); sj(-0.1); }
    s._sceneText = `${["회사에 남았다. 팀장이 내 이름을 한 번 더 불렀다.", J.go, "본가로 갔다. 아버지가 케이크 초를 두 번 껐다."][i] || ""}${i !== 1 && act ? ` ${J.miss}` : ""}\n\n다 가지려는 사람은 다 놓친다. 무엇을 내려놓을지 고르는 것도 실력이다.`;
    return out;
  }
  if (sc?.obk === "jug") {
    const ks = Array.isArray(sc.jk) ? sc.jk : Object.keys(JUG), k = ks[i];  
    V.jugK = k || "all";  
    if (!k) { s.mental = cl(s.mental - 4, 0, 100); s._sceneText = `다 쥐고 버티기로 했다. 손목이 시큰하다. 공은 다음 달에도 ${ks.length === 4 ? "네" : "다섯"} 개다.`; return ["멘탈 −4"]; }
    V.jug = { k, n: OBX.jugN };
    s._sceneText = `${jo(JUG[k], "을", "를")} 석 달 내려놓기로 했다. 손이 하나 비자 숨이 트인다. 대신 내려놓은 쪽은 조금씩 식어 간다. 포기가 숫자로 남는다.`;
    return [`석 달 동안 다음 달 행동력 +${OBX.jugAp}`, `${JUG[k]}: 석 달 동안 조금씩 떨어져요`];
  }
  return out;
}
 
function obMonth(s, notes, scenes) {
  if (!s.ob) return false; const V = st(s), nt = s.t + 1, act = s.sj?.active || [];
  if (V.jug?.n > 0) { const k = V.jug.k; V.jug.n--; s.apNext = (s.apNext || 0) + OBX.jugAp;
    const L = { co: () => { if (s.co?.quit || s.co?.fired) return ""; s.co.perf = cl(s.co.perf - 4, 0, 100); s.co.boss = cl(s.co.boss - 2, 0, 100); return "회사 성과 −4 · 팀장 호감 −2"; },
      home: () => { if (s.fam?.spouse) { s.fam.happy = cl(s.fam.happy - 4, 0, 100); return "가족 행복 −4"; } s.mental = cl(s.mental - 2, 0, 100); return "멘탈 −2"; },
      sj: () => { const a = jobCash(s, -0.12, `내려놓은 투잡(${obxOf(s, obxJob(s)).jugOff})`); return a ? `투잡 수입 −12%(−${won(-a)})` : ""; },
      ppl: () => { let n = 0; for (const x of Object.values(s.rel || {})) if (!x.spouse && (x.aff || 0) > 10) { x.aff = Math.max(10, x.aff - 1.5); n++; } return n ? `인연 ${n}명 호감 −1.5` : ""; },
      body: () => { s.st.body = cl((s.st.body || 0) - 1.5, 1, 999); syncSta(s); return "체력 −1.5"; } }[k];
    const l = L ? L() : ""; notes.push(`${jo(JUG[k], "을", "를")} 내려놓은 달: 다음 달 행동력 +${OBX.jugAp}${l ? ` · ${l}` : ""}${V.jug.n ? ` (${V.jug.n}달 더)` : " (이번 달까지)"}`);
    if (!V.jug.n) delete V.jug; }
  if (!act.length) return false;
  const t0 = s.flags?.questDone ?? nt - 1;  
  const emp = !(s.co?.quit || s.co?.fired), dec = (n) => calAt(s, n - 1) === 12;  
  if (V.obX == null && emp && nt >= Math.max(OBX.crossFrom, t0 + 1) && nt < OBX.jugFrom && !dec(nt)) {
    const short = (s.ap || 0) <= 1 || nt >= Math.max(OBX.crossTo, t0 + 2) || nt + 1 >= OBX.jugFrom || dec(nt + 1);  
    if (short) { V.obX = nt; scenes.push(obCrossScene(s)); return true; }
  }
  if (V.obJ == null && !V.jug && nt >= OBX.jugFrom && nt <= OBX.jugTo && (nt === OBX.jugFrom || OBX.peak.includes(calAt(s, nt)))) { V.obJ = nt; scenes.push(obJugScene(s)); return true; }
  return false;
}
 
 
OBX.g3 = 35;
const JUG3 = { co: "work", sj: "work", home: "ppl", ppl: "ppl", body: "body", all: "body" };
export function obG3Scene(s, k) {
  const T = X.cal?.jug3 || {}, g = JUG3[k] || "body", four = !!(s.co?.quit || s.co?.fired), P = (k === "co" && four && T.workOut)   || T[g] || {};
  const lead = g === "body" ? (P.lead || {})[k === "body" || k === "all" ? k : "none"] || "" : "";
  const text = String((g === "ppl" && k === "home" ? String(P.text || "").replace(/^[^.]*\./, "집에 가는 길을 자꾸 미뤘던 때다.") : P.text) || "").replace("{lead}", lead).replace(/\{balls\}/g, four ? "네" : "다섯").replace(/\{jn(?::(을))?\}/g, (_, j) => (j ? jo(JUG[k] || "몸", "을", "를") : JUG[k] || "몸"));
  return { kind: "story", tag: "포기를 배우다", title: T.title || "내려놓은 것", obImg: obImg(s, "tr_2_juggle"), pace: "keep", stem: "etc", choices: [{ t: P.b || "수첩을 덮는다", eff: {}, text: "" }], text };
}
function obG3(s, scenes) {
  const V = st(s), nt = s.t + 1;
  if (!s.ob || V.obJ == null || V.obG != null || nt < OBX.g3 || s.t > 35 || s.over) return;
  V.obG = nt; scenes.push(obG3Scene(s, V.jugK));
}
export function xMonth(s, r, notes, scenes) {
  if (s.over) return; const V = st(s), nt = s.t + 1;
  obG3(s, scenes);  
  if (obMonth(s, notes, scenes)) return;
  if (hintMonth(s, scenes)) return;
  if (nagMonth(s, notes, scenes)) return;
  if (burnMonth(s, scenes)) return;
   
  if (s.cs?.open && s.cs.nick === "nick" && CS.nickOf(s) && s.sj.active.includes("cs") && nt - V.nkT >= XB.nickGap) {
    const employed = !(s.co?.quit || s.co?.fired);
    const k = !V.nk.why && (s.cs.clients || 0) >= 3 ? "why" : !V.nk.gag && V.nk.why && (employed || !gagCo(CS.nickOf(s))) && (s.cs.reviews || 0) >= 8 ? "gag" : !V.nk.boss && V.nk.gag && employed && (s.cs.lv || 1) >= 2 ? "boss" : null;
    if (k && r.chance(XB.nickP)) { const sc = nickScene(s, k); if (sc) { V.nk[k] = nt; V.nkT = nt; scenes.push(sc); return; } }
  }
  if (nt < XB.from || nt - V.lastT < XB.gap) return;
  const C = (X.cross || []).filter((c) => !V.done[c.x] && jobLive(s, c.job) && !(c.niche && !(s.cs?.niches || [s.cs?.niche]).includes(c.niche))   && !(c.x === "x01" || c.x === "x02" || c.x === "x03" ? s.co?.quit || s.co?.fired || (s.co?.cid || "first") !== "first" : false)   && PL.crossOk(s, c.x) && !((c.x === "x04" || c.x === "x05") && !FIT.need1(s, "parents"))   && !(c.x === "x10" && !(s.vibe?.apps || []).some((A) => (A.st === "live" || A.st === "flop") && A.lt != null && s.t - A.lt <= 1))   && !(c.x === "x06" && !["oneroom", "wolse2", "jeonse"].includes(s.house?.type))  );
  if (!C.length || !r.chance(Math.min(0.2, XB.p * C.length))) return;
  const c = r.pick(C); V.done[c.x] = nt; V.lastT = nt; scenes.push(crossScene(s, c));
}
 
 
 
export const PE = { p: 0.25, aff: 20, gap: 12 };
const PE_BY = {};  
for (const e of GEN.PERSON_EV || []) for (const a of e.acts || []) (PE_BY[a] = PE_BY[a] || []).push(e);
const CO_ACT = new Set(["office_chat", "co_lunch", "network_lunch", "overtime", "work_hard", "company_dinner"]);
 
const PE_GRP_X = { kids_play: "", rest: "", cs_lecture: "", cs_seminar: "", cs_flyer: "" };
const PE_POOL_NO = { drink: /칵테일|바 테이블/, drink_fancy: /포장마차|어묵|편의점 앞/, company_dinner: /포장마차|어묵|칵테일|바 테이블/ };  
 
const peVoice = (s, id, t) => { const x = s.rel?.[id] || {}, b = (!jonOf(id, s) || eased(s, id)) && (x.lover || eased(s, id) || x.spouse || !isJon(CHAR[id]?.lines?.hello || "요.")); return b ? String(t).replace(/"[^"]*"/g, (q) => toBan(q)) : t; };
const PE_SPORT = /뛰|러닝|km|스쿼트|줄넘기|세트|원판|헬스장|스트레칭|등산|산길|자전거|수영|클라이밍|홀드|요가|필라테스|농구|풋살|배드민턴|테니스/;  
const PE_OWN_FIRST = new Set(["drink", "drink_fancy"]), PE_OWN_DRINK = /술|잔|맥주|포차|건배|안주|소주/;
export function personEvent(s, r, actId, arg) {
  const L = PE_BY[actId]; if (!L || !L.length) return null; const V = st(s); if (V.peT === s.t) return null;
  const C = L.filter((e) => { if (s.co?.remote > 0 && !s.co.quit && !s.co.fired && CO_ACT.has(actId)) return false;   const x = s.rel?.[e.who]; if (!x || !CHAR[e.who] || (x.aff || 0) < PE.aff) return false; if (x.gone != null || (x.exT != null && !x.lover && !x.spouse)) return false;   { const H = s.hl?.[e.who]; if (H && (H.home || H.away === -1 || typeof H.away === "string" || H.away > s.t)) return false; }   if (x.pe !== undefined && s.t - x.pe < PE.gap) return false; if (actId === "hb_go" && !(e.hb || []).includes(arg)) return false; if (CHAR[e.who].rank === "boss" && CT.isNowMate(s, e.who) && CT.bossSwap(s)) return false;   if (e.nolove && (x.lover || x.spouse)) return false; if ((s.fam?.pregnant != null || (s.fam?.kids || []).some((k) => s.t - k.born >= 0 && s.t - k.born < 4)  ) && (s.me?.gender === "F" || x.spouse) && (/^(?:workout|pt)$/.test(actId) || PE_SPORT.test(e.text || ""))) return false; if (FIT.isCoWorker(e.who) && !FIT.mateOf(s, e.who) && (CO_ACT.has(actId) || e.mate || FIT.staleCo(s, e.who, e.text))) return false;   return true; });
  if (!C.length || !r.chance(PE.p * L45.peK(s))) return null;
  const e = r.pick(C), c = CHAR[e.who], x = s.rel[e.who]; x.pe = s.t; V.peT = s.t;
   
  const PC = X.peCommon; let grp = actId in PE_GRP_X ? PE_GRP_X[actId] : PC?.acts?.[actId] || PC?.def;  
  if (grp === "office" && !FIT.mateOf(s, e.who)) grp = PC.def;  
  const pool = (grp && PC?.pool?.[grp]) || [], pNo = PE_POOL_NO[actId];
  const ownOk = (e.acts || [])[0] === actId || !PE_OWN_FIRST.has(actId) || PE_OWN_DRINK.test(e.text || "");  
  const Kc = pool.map((_, i) => "c" + i).filter((k) => !(pNo && pNo.test(pool[+k.slice(1)] || "")) && !((x.spouse || x.lover) && /영상 통화|좋아한다는 동네 서점/.test(pool[+k.slice(1)] || "")) && !(x.spouse && /공유 오피스 탕비실|헬스장 거울|스터디 카페 옆자리|같은 방향 택시|러닝 앱에/.test(pool[+k.slice(1)] || ""))  );
  let text = e.text;
  if (!ownOk && Kc.length) { const K2 = Kc.filter((k) => k !== x.peL), k = r.pick(K2.length ? K2 : Kc); x.peL = k; text = peVoice(s, e.who, peFill(c.name, pool[+k.slice(1)])); }
  else if (x.peL !== undefined && Kc.length) { const K = ["own", ...Kc].filter((k) => k !== x.peL), k = r.pick(K); x.peL = k; if (k !== "own") text = peVoice(s, e.who, peFill(c.name, pool[+k.slice(1)])); }
  else x.peL = "own";
  if (x.bond && BOND_N[x.bond] && s.t < 6 && x.peL === "own") text = `${bondLabel(s, e.who).replace(/ 사람$/, "")} ${jo(c.name, "이다", "다")}. ${text}`;  
  return { kind: "event", who: e.who, expr: "smile", tag: "같이", title: `${jo(c.name, "과", "와")} 함께`, text, onChoose: "x_pe", choices: [{ t: /메신저|까톡|문자|전화|메일|메시지|답장/.test(text || "") && !/만났|만나서|마주|나란히|같이 (?:걸|먹|앉|마)/.test(text || "") ? "고맙다고 답한다"   : "좋은 시간이었다", eff: e.eff || {}, text: "" }] };
}
 
 
 
export function visitScene(s, r) {
  const L = X.visit || []; if (!L.length) return null; const V = st(s); if (!["hosp", "fall", "knee"].includes(s.be?.fam?.id)) { const ps = L45.parScene(s); if (ps) return ps; if (ps === 0) return null; }   if (["hosp", "fall", "knee"].includes(s.be?.fam?.id)) return null;  
  const sp = s.fam?.spouse && CHAR[s.fam.spouse] ? CHAR[s.fam.spouse].name : null, kids = (s.fam?.kids || []).filter((k) => (s.t - (k.born ?? s.t)) / 12 < 10);  
  const P = L.map((t, i) => ["b" + i, t]);
  if (sp) (X.visitSp || []).forEach((t, i) => P.push(["s" + i, t]));
  if (kids.length) (X.visitKid || []).forEach((t, i) => P.push(["k" + i, t]));
  const SEA = ([k]) => (k === "b3" ? [6, 7, 8, 9] : k === "b17" ? [4, 5, 6, 7, 8, 9, 10] : [s.cal]).includes(s.cal);  
  const R = Array.isArray(V.visitR) ? V.visitR : [], C = P.filter((x) => !R.includes(x[0]) && SEA(x)); if (!C.length) return null;   const [k, t0] = r.pick(C);
  V.visitR = [...R, k].slice(-80); delete V.visitI;
  const kid = kids.length ? r.pick(kids).name : "";
  const t = t0.replace(/\{sp\}/g, sp || "").replace(/\{kid\}/g, kid).replace(/\{부모\}/g, s.me?.gender === "F" ? "엄마" : "아빠");
  const ti = (k[0] === "s" ? X.visitSpT : k[0] === "k" ? X.visitKidT : X.visitT)?.[+k.slice(1)];  
  return { kind: "story", tag: "본가", title: ti || "본가에 다녀왔다", text: fill(s, t), bg: "parents", choices: [{ t: "잘 먹고 간다", eff: {}, text: byeLine(s, r, t) }] };
}
 
const byeLine = (s, r, t) => { const q = BYE_L.filter(([, no, mo]) => !(no && no.test(t)) && (!mo || mo.includes(s.cal))).map((x) => x[0]), one = r.pick(q), M = L45.lines("bye"); return M.length ? L45.oldest(s, "_bye", [...q, ...M.filter((x) => !(/엘리베이터|차에서|차 열쇠/.test(t) && /골목 끝|네 번 했다|걸어|걷다/.test(x)))]) : one; };  
const BYE_L = [["현관에서 반찬 통 세 개를 받았다. 지난번 통을 안 가져와서 한 소리 들었다.", /엘리베이터|반찬/], ["가는 길에 전화가 왔다. \"김치 꼭 냉장고에 넣어.\" 아직 반도 못 왔다."], ["신발을 신는데 봉투가 하나 더 나왔다. 귤이다. 무거워서 두 번 쉬었다.", /엘리베이터/, [11, 12, 1, 2]], ["모퉁이를 돌기 전에 돌아봤다. 베란다에서 손을 흔드신다.", /엘리베이터|차에서|차 열쇠/], ["\"도착하면 전화해.\" 집에 와서 잊었다. 열한 시에 전화가 왔다."], ["배가 불러서 천천히 걸었다. 저녁은 안 먹어도 되겠다.", /저녁|9시|차에서|차 열쇠|엘리베이터/]];
 
 
export const NAG = { ages: [40, 45], months: 3, mental: -4, ap: -1 };
export function nagScene(s, a) {
  const N = X.nag?.[a]; if (!N) return null;
  return { kind: "event", tag: "부모님", title: N.title, text: fill(s, N.text), spk: N.spk, bg: "parents", expr: "sad", onChoose: "x_nag", once: "big", stem: "ppl",
    warn: { head: a === NAG.ages[0] ? "마흔, 아직 혼자" : "마흔다섯, 아직 혼자", sub: `부모님의 걱정이 ${NAG.months}달 간다 · 달마다 멘탈 −${-NAG.mental} · 행동력 −${-NAG.ap}` }, choices: N.choices.map((ch) => fillCh(s, ch)) };
}
function nagMonth(s, notes, scenes) {
  if (RD.isR1(s)) return false; const V = st(s), nt = s.t + 1; if (!FIT.need1(s, "parents")) V.nagLeft = 0; V.nag = V.nag || {}; const nagging = V.nagLeft > 0;
  if (V.nagLeft > 0) { V.nagLeft--; s.mental = Math.max(0, s.mental + NAG.mental); s.apNext = (s.apNext || 0) + NAG.ap; notes.push(`부모님의 걱정 전화: 멘탈 −${-NAG.mental} · 다음 달 행동력 −${-NAG.ap}${V.nagLeft ? ` (${V.nagLeft}달 더)` : " (이번 달까지)"}`); }
  const age = (s.startAge || 27) + nt / 12, lover = Object.values(s.rel || {}).some((x) => x.lover);
  for (const a of NAG.ages) {
    if (V.nag[a] !== undefined || age < a || age >= a + 1 || !FIT.need1(s, "parents")) continue; V.nag[a] = nt;
    const single = a === NAG.ages[0] ? !lover && !s.fam?.spouse : !s.fam?.spouse; if (!single) continue;
    const sc = nagScene(s, a); if (!sc) continue; V.nagLeft = NAG.months; (V.nagF = V.nagF || {})[a] = nt; scenes.push(sc); return true;  
  }
   
   
  if (!D.LONE_ON   && age >= EMPTY.from && !nagging && !(typeof process !== "undefined" && process.env?.NOEMPTY)) {  
    if (!lover && !s.fam?.spouse) {
      V.emp = (V.emp || 0) + 1; s.mental = Math.max(0, s.mental + EMPTY.mental);
      const L = X.empty || [], eff = `공허함: 스태미너 회복 −${EMPTY.rec} · 멘탈 −${-EMPTY.mental}`;
      if ((V.emp - 1) % EMPTY.gap === 0) notes.push(L.length ? `${L[Math.floor((V.emp - 1) / EMPTY.gap) % L.length]} ${eff}(연인이 생기면 사라져요)` : eff);  
    } else if (V.emp) { V.emp = 0; notes.push("현관에 신발이 두 켤레다. 공허함이 가셨다."); }
  }
  return false;
}
export const EMPTY = { from: 45, rec: 5, mental: -2, gap: 3 };
export const emptyHp = (s) => (s?.xr?.emp > 0 ? EMPTY.rec : 0);
 
export function demo(s, key) { if (/^jug3/.test(key)) return obG3Scene(s, key.slice(4) || "body"); if (/^yc/.test(key)) return CAL.demo(s, key.slice(2)); if (/^nag/.test(key)) return nagScene(s, +key.slice(3)); if (key === "visit") return visitScene(s, { pick: (a) => a[0] }); if (/^burn/.test(key)) return burnScene(s, key.slice(4)); const c = (X.cross || []).find((x) => x.x === key); if (c) return crossScene(s, c); return nickScene(s, key); }
export const roster = () => (X.chars || []).map((c) => ({ id: c.id, name: c.name, role: c.role, job: c.job, also: c.also }));
