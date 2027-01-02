 
 
 
 
 
import * as D from "../defs.js";
import { addMoney, log, won, jo, gainStat, pushUnl, quitCompany, monthlySpend } from "../core.js";
import * as SYN from "../syn.js";
import * as GU from "./guest.js";  
import * as EVD from "./pioneer_ev.js";  
import * as P2 from "./pioneer2.js";  
import { MN2, ACTIONS2, CHOOSE2 } from "./pioneer2_ev.js";
import * as P3 from "./pioneer3.js";  
import * as EV3 from "./pioneer3_ev.js";
import * as P4 from "./pioneer4.js";  
import * as X4 from "./pioneer4_ev.js";
import * as P5 from "./pioneer5.js";  
import * as X5 from "./pioneer5_ev.js";  
import * as MGP from "../mg_phase.js";  
import { hashStr } from "../rng.js";  
export const { BR, UP_COST, TREE, OLD_TREE, OPS, WHO } = EVD;

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const pi = (s) => SYN.pi(s);
const env = (k) => (typeof process !== "undefined" && process.env?.[k] ? JSON.parse(process.env[k]) : null);

 
 
 
 
export const HOBS = {
  vibe: { n: "바이브코딩 모임", ic: "💻", tag: "말빨·기획", st: "talk", st2: "mkt", line: "코딩 몰라도 AI랑 하룻밤에 앱 하나.", pro: "기업 워크숍이 크다", con: "이름값이 빨리 식는다", mat: 0.3, kit: 0.6, cls: 1, biz: 1.6, vid: 1.1, fade: 1, like: { w: "office", p: "work", m: "lab" }, hb: ["code", "board"], co: ["startup", "big"], fans: [] },
  scent: { n: "나만의 향 만들기", ic: "🌿", tag: "감각", st: "sense", st2: "charm", line: "향료 몇 병으로 '내 향' 하나.", pro: "키트가 잘 팔린다", con: "재료비가 비싸다", mat: 1.6, kit: 1.5, cls: 1.2, biz: 0.9, vid: 0.9, like: { w: "cafe", p: "work", m: "play" }, hb: ["flower", "cook"], co: ["fin", "big"], fans: [] },
  boulder: { n: "도심 볼더링 산책", ic: "🧗", tag: "체력", st: "body", st2: "charm", line: "암장 대신 동네 계단과 놀이터로 하는 맨몸 퍼즐.", pro: "장소비 0, 영상이 잘 퍼진다", con: "겨울에 사람이 준다", mat: 0, kit: 0.5, cls: 0.85, biz: 0.9, vid: 1.5, winter: 0.55, like: { w: "out", p: "univ", m: "duel" }, hb: ["climb", "run"], co: ["startup", "mid"], fans: [] },
  bgmake: { n: "보드게임 직접 만들기", nn: "보드게임 만들기", ic: "🎲", tag: "숫자·머리", st: "num", st2: "hands", line: "사서 하는 게 아니라 만들어서 서로 해 본다.", pro: "잘 만든 게임은 키트로 크게 팔린다", con: "실력이 천천히 는다", mat: 0.6, kit: 1.4, cls: 0.9, biz: 1, vid: 0.9, slow: 0.8, like: { w: "cafe", p: "univ", m: "lab" }, hb: ["board", "code"], co: ["mid", "public"], fans: [] },
  zine: { n: "한 장짜리 동네 신문", nn: "동네 신문", ic: "📮", tag: "글쓰기", st: "write", st2: "sense", line: "한 달에 한 장, 우리 동네 이야기를 손으로 만들어 돌린다.", pro: "동네 가게 협찬이 붙는다", con: "돈이 늦게 된다", mat: 0.4, kit: 0.8, cls: 0.85, biz: 0.8, vid: 0.8, late: 0.6, like: { w: "cafe", p: "senior", m: "lab" }, hb: ["write", "book"], co: ["public", "mid"], fans: [] },
  brew: { n: "집에서 술 빚기", ic: "🍶", tag: "맛", st: "hands", st2: "sense", line: "막걸리·과실주를 집에서 빚어 품평한다.", pro: "클래스 값이 높다", con: "신고·위생 같은 고비", mat: 1.2, kit: 1.1, cls: 1.4, biz: 1, vid: 0.9, risk: 1, like: { w: "office", p: "work", m: "lab" }, hb: ["cook", "wine"], co: ["fin", "mid"], fans: [] },
  impro: { n: "직장인 즉흥연기", ic: "🎭", tag: "사람·감정", st: "talk", st2: "charm", line: "대본 없이 상황극. 회의 울렁증이 낫는다는 입소문.", pro: "기업 소통 교육으로 이어진다", con: "처음 오는 사람이 쑥스러워한다", mat: 0.1, kit: 0.4, cls: 1, biz: 1.5, vid: 1.2, shy: 0.7, like: { w: "office", p: "work", m: "play" }, hb: ["tarot", "mentor", "band"], co: ["big", "fin"], fans: [] },
  plant: { n: "희귀 식물 들이고 나누기", nn: "희귀 식물 나누기", ic: "🪴", tag: "손재주", st: "hands", st2: "sense", line: "잎 한 장 꺾꽂이로 키워 서로 바꾼다.", pro: "꾸준하고 바닥이 단단하다", con: "크게 터지지는 않는다", mat: 0.5, kit: 1.1, cls: 0.9, biz: 0.7, vid: 1.1, steady: 1, like: { w: "cafe", p: "parent", m: "play" }, hb: ["flower", "camp"], co: ["public", "mid"], fans: [] },
};
if (D.PN3_ON) for (const [k, L] of Object.entries(EV3.FANS)) if (HOBS[k]) HOBS[k].fans = L;  
 
export const WAYS = {
  w: { n: "어디서", L: {
    cafe: { n: "카페 구석", d: "음료값만 내면 된다. 자리는 좁다", cap: 8, per: 0.5, ven: 0 },
    office: { n: "공유 오피스", d: "대관료가 든다. 넓고 조용하다", cap: 14, per: 0, ven: 5 },
    out: { n: "야외", d: "장소비 0. 날씨를 탄다", cap: 20, per: 0, ven: 0, weather: 1 },
    online: { n: "온라인", d: "멀리서도 온다. 참가비는 싸게", cap: 30, per: 0, ven: 0.3, fee: 0.6, vid: 1.4 },
  } },
  p: { n: "누구랑", L: {
    work: { n: "직장인", d: "참가비를 잘 낸다. 회사로 이어진다", fee: 1.2, grow: 1, biz: 1.3, cls: 1 },
    univ: { n: "대학생", d: "잘 모이고 잘 퍼진다. 지갑은 얇다", fee: 0.7, grow: 1.3, biz: 0.8, cls: 0.85, vid: 1.2 },
    parent: { n: "부모", d: "낮에 모인다. 키트를 잘 산다", fee: 1, grow: 1, biz: 0.9, cls: 1.05, kit: 1.3 },
    senior: { n: "은퇴자", d: "꾸준히 온다. 영상은 잘 안 본다", fee: 1.1, grow: 0.85, biz: 0.9, cls: 1.15, vid: 0.7, keep: 1.2 },
  } },
  m: { n: "분위기", L: {
    lab: { n: "진지한 연구회", d: "실력이 빨리 는다. 사람은 천천히 모인다", skill: 1.2, grow: 0.85, price: 1.15, show: 0.45 },
    play: { n: "가벼운 놀이", d: "사람이 잘 모인다. 값은 조금 싸게", skill: 1, grow: 1.25, price: 0.92, show: 0.5 },
    duel: { n: "대결", d: "이름이 빨리 난다. 나가는 사람도 많다", skill: 1.05, grow: 1.05, price: 1, show: 0.42, fame: 1.25, churn: 1.4 },
  } },
};
 
export const RECRUIT = {
  flyer: { n: "전단", ic: "📄", d: "동네 게시판과 카페 벽에 붙인다(2만)", cost: 2, base: 2, st: "mkt", w: { cafe: 1.2, out: 1.2, online: 0.5 }, p: { parent: 1.2, senior: 1.4, univ: 0.8 } },
  board: { n: "동네 커뮤니티 글", ic: "📝", d: "동네 커뮤니티에 소개 글 한 편", cost: 0, base: 1.8, st: "write", w: { online: 1.2 }, p: { parent: 1.5, senior: 1.2 } },
  cowork: { n: "회사 동료", ic: "💼", d: "점심시간에 슬쩍 권한다(회사 눈치 조금)", cost: 0, base: 2.2, st: "talk", w: {}, p: { work: 1.6, univ: 0.6 }, co: 1 },
  friend: { n: "친구 끌고 오기", ic: "🫂", d: "적게 오지만 잘 남는다", cost: 0, base: 1.3, st: "charm", keep: 0.25, w: {}, p: {} },
  video: { n: "짧은 영상", ic: "🎬", d: "모임 장면을 30초로. 가끔 크게 퍼진다", cost: 0, base: 1.4, st: "mkt", st2: "sense", hp: 3, w: { online: 1.5, out: 1.2 }, p: { univ: 1.4, senior: 0.6 }, fame: 0.5 },
};
 
export const GR = ["취미 고르기", "입문자", "동네 고수", "강사", "그 분야 전문가", "1호 전문가"];
export const SKILL_CELLS = [[0, "어설픔"], [30, "손에 익음"], [50, "가르칠 만함"], [70, "깊이 앎"], [90, "경지"]];
export const FAME_CELLS = [[0, "아무도 모름"], [10, "몇몇이 앎"], [20, "동네에서 앎"], [50, "업계가 앎"], [80, "모두가 앎"]];
export const cellOf = (C, v) => { let n = C[0][1]; for (const [a, b] of C) if (v >= a) n = b; return n; };
export const PEOPLE_AT = [3, 10, 30, 100];

 
export const PN_BAL = {
  meets: 4, full: { meets: 4, Q: 2 }, fee: [0.5, 0.6, 0.8, 1.3, 1.1, 1.1], feeStep: [1, 1.2, 1.4], feeChurn: 0.02, matPass: 0.95,  
  show: 1, keep: 0.5, wom: 0.025, churn: 0.03, miss: 0.035, freshCarry: 0.35,
  skP: 0.85, skS: 1.35, skMeet: 0.2, skCls: 0.3, skT: [[30, 1], [50, 0.23], [70, 0.12], [101, 0.1]],  
  fmLog: 0.75, fmMeet: 0.05, fmCls: 0.12, fmBiz: 1.4, fmMedia: 0.9, fmT: [[20, 0.6], [50, 0.5], [80, 0.35], [101, 0.3]], fmDecay: 0.008, fmVid: 0.5,
  g2: { sk: 30, meets: 20 }, g3: { sk: 50, fm: 20 }, g4: { sk: 70, fm: 50, studs: 300 }, g5: { sk: 90, fm: 80, studs: 800 },
  goods: 0.15, Q: { fm: 0.045, fans: 0.03, base: 3, carry: 0.4 }, one: { size: 6, p0: 2.5, pSk: 25 }, course: { size: 8, x: 1.7 },
  kit: { per: 0.42, m: 1.6 }, ws: { p: 0.3, fee: 50, sk: 0.4 }, adv: { from: 60, per: 20 }, media: { x: 7.5, cap: 24 }, book: { need: 6, roy: 0.45 },  
  taste: { share: 0.6, max: 5, half: 0.8 },  
  ev: { p: 0.3, gap: 3 }, op: { p: 0.4, max: 4, bore: 0.012, idle: 24, idleC: 0.01 }, up: { cap: 2, ven: 0.2, rc: 0.06, keep: 0.03, sk: 0.05, churn: 0.08, fm: 0.06, cls: 0.04, Q: 0.04 },
};
{ const o = env("PNB"); if (o) for (const [k, v] of Object.entries(o)) if (v && typeof v === "object" && !Array.isArray(v) && PN_BAL[k]) Object.assign(PN_BAL[k], v); else PN_BAL[k] = v; }
 
export const OLD = { side: 0.45, full: 0.97, dev: 0.29, fame: 0.7 };  
{ const o = env("PNO"); if (o) Object.assign(OLD, o); }
 
export const CO = { side: 0.8, all: 0.85 }; if (typeof process !== "undefined" && process.env?.PNALL) CO.all = +process.env.PNALL;  
{ const o = env("PNCO"); if (o) Object.assign(CO, o); }
 
export const DEV = {
  curri: { n: "정규 과정 커리큘럼", d: "정규 과정 값 +25%", cost: 200 },
  kitline: { n: "키트 작업대", d: "키트가 강사 때부터 · 키트 +60%", cost: 500 },
  room: { n: "전용 작업실", d: "장소비 0 · 클래스 자리 +4 · 클래스 값 +10%", cost: 300, dep: 1000, rent: 35 },
};
 
export const PN_HOOK = { boomK: null, boomPassed: null };
const tk3 = (s, k) => (D.PN3_ON ? P3.tk(s, k) : 1);  
const boomK = (s) => (PN_HOOK.boomK ? PN_HOOK.boomK(s) : D.PN2_ON ? P2.hookK(s) : 1);  

 
const G0 = () => ({ hb: null, old: null, nm: "", way: null, made: false, fans: 0, fresh: 0, fi: 0, meets: 0, t0: null });  
export const grp = (s) => s.pioneer?.groups?.[0] || null;
export const hobOf = (g) => { if (!g?.hb) return null; if (!g.old) return HOBS[g.hb] || null; const H = D.HOBBIES[g.hb]; if (!H) return null; const st = Object.keys(H.stat || {}).sort((a, b) => H.stat[b] - H.stat[a]); return { n: H.n, ic: "🎟️", tag: "다니던 취미", st: st[0] || "charm", st2: st[1] || "talk", line: H.desc, mat: Math.min(1.5, 0.3 + (H.fee || 3) / 12), kit: 0.8, cls: 1, biz: 0.8, vid: 1, like: null, fans: [] }; };
export const isOld = (s) => !!grp(s)?.old;
export const atCo = (s) => !(s.co?.quit || s.co?.fired);
const devN = (s) => Object.keys(s.pioneer?.dev || {}).length;
export const oldK = (s) => (!isOld(s) ? 1 : atCo(s) ? OLD.side : OLD.full + OLD.dev * devN(s));
export const coK = (s) => (isOld(s) ? 1 : (!atCo(s) || (s.pioneer?.g || 0) >= 5 ? 1 : CO.side) * CO.all);  
export const wayOf = (g) => { const w = g?.way || {}; return { w: WAYS.w.L[w.w] || WAYS.w.L.cafe, p: WAYS.p.L[w.p] || WAYS.p.L.work, m: WAYS.m.L[w.m] || WAYS.m.L.play }; };
const UB = () => PN_BAL.up;
export const fitK = (g, H) => { if (!H?.like || !g?.way) return 1; let n = 0; for (const k of ["w", "p", "m"]) if (H.like[k] === g.way[k]) n++; return 1 + 0.06 * n; };
export const stK = (s, k) => 0.7 + (s.st?.[k] || 0) / 150;
export const winterOff = (s, g) => { const H = hobOf(g), W = wayOf(g); return [12, 1, 2].includes(s.cal) ? (H?.winter || 1) * (W.w.weather ? 0.8 : 1) : 1; };
export const gradeOf = (s) => s.pioneer?.g || 0;
 
export const treeOf = (s) => { const g = grp(s); return !g?.hb ? {} : g.old ? OLD_TREE : TREE[g.hb] || {}; };
 
export const meetsOf = (s) => PN_BAL.meets + (s.fullJob === "pioneer" ? PN_BAL.full.meets : 0);
export const upN = (s, b) => s.pioneer?.up?.[b] || 0;
export const upCost = (s, b) => Math.round(UP_COST[upN(s, b)] * pi(s));
const boomPassed = (s) => (PN_HOOK.boomPassed ? PN_HOOK.boomPassed(s) : D.PN2_ON ? P2.boomPassed(s) : (s.pioneer?.studs || 0) >= PN_BAL.g5.studs);
 
export function needOf(s, g) {
  const z5 = P5.needOf(s, g); if (z5) return z5;  
  const T = s.pioneer, B = PN_BAL, it = (n, ok, now) => ({ n, ok, now });
  if (g === 2) return [it(`실력 '${cellOf(SKILL_CELLS, B.g2.sk)}'`, T.skill >= B.g2.sk), it(`모임 ${B.g2.meets}번`, (grp(s)?.meets || 0) >= B.g2.meets, `${grp(s)?.meets || 0}/${B.g2.meets}`)];
  if (g === 3) return [it(`실력 '${cellOf(SKILL_CELLS, B.g3.sk)}'`, T.skill >= B.g3.sk), it(`이름값 '${cellOf(FAME_CELLS, B.g3.fm)}'`, T.fame >= B.g3.fm)];
  if (g === 4) return [it(`실력 '${cellOf(SKILL_CELLS, B.g4.sk)}'`, T.skill >= B.g4.sk), it(`이름값 '${cellOf(FAME_CELLS, B.g4.fm)}'`, T.fame >= B.g4.fm), it(`수강생 ${B.g4.studs}명`, T.studs >= B.g4.studs, `${Math.floor(T.studs)}/${B.g4.studs}`)];
  if (g === 5) return [it(`실력 '${cellOf(SKILL_CELLS, B.g5.sk)}'`, T.skill >= B.g5.sk), it(`이름값 '${cellOf(FAME_CELLS, B.g5.fm)}'`, T.fame >= B.g5.fm), ...(PN_HOOK.boomPassed && !isOld(s) && !D.PN2_ON ? [it("큰 유행 한 번 넘김", boomPassed(s))] : [it(`수강생 ${B.g5.studs}명`, T.studs >= B.g5.studs, `${Math.floor(T.studs)}/${B.g5.studs}`)]), ...(D.PN2_ON && !isOld(s) && (T.bm?.n || 0) > 0 ? [it("큰 유행 한 번 넘김", boomPassed(s))] : [])];  
  return [];
}
const gradeNow = (s) => { const g = grp(s); if (!g?.made) return 0; let n = 1; for (let k = 2; k <= 5; k++) { if (needOf(s, k).every((x) => x.ok)) n = k; else break; } return n; };
const gain = (v, now, L) => v * (L.find(([a]) => now < a) || L[L.length - 1])[1];
export function addSkill(s, v) { const T = s.pioneer, H = hobOf(grp(s)), W = wayOf(grp(s)); const x = gain(v * stK(s, H?.st || "sense") * W.m.skill * (H?.slow || 1), T.skill, PN_BAL.skT); T.skill = clamp(T.skill + x * (1 + UB().sk * upN(s, "way")), 0, 100); return x; }
export function up(s, k, v) { const T = s.pioneer, b = T[k] || 0; (k === "fame" ? addFame : addSkill)(s, v); const d = Math.round((T[k] - b) * 10) / 10, n = k === "fame" ? "이름값" : "실력"; return Math.abs(d) >= 0.1 ? `${n} ${d > 0 ? "+" : "−"}${Math.abs(d)}` : v < 0 ? `${n}이 조금 내렸어요` : T[k] >= 100 ? `${n}은 이미 꽉 찼어요` : `${n}이 조금 올랐어요`; }  
export function addFame(s, v) { const T = s.pioneer, W = wayOf(grp(s)); const x = gain(v * (W.m.fame || 1) * (isOld(s) ? OLD.fame : 1) * boomK(s) ** (D.PN2_ON ? 0.5 : 1), T.fame, PN_BAL.fmT);   T.fame = clamp(T.fame + x * (1 + UB().fm * upN(s, "show")) * tk3(s, "fm"), 0, 100); return x; }
export const book = (s, side, k, v) => { v = Math.round(v * 10) / 10; if (!v) return; s.cash += side === "inc" ? v : -v; addMoney(s, side, k, v); const T = s.pioneer; T.mo = T.mo || { inc: 0, exp: 0 }; T.mo[side] += v; if (side === "inc") { T.moK = T.moK || {}; T.moK[k] = (T.moK[k] || 0) + v; } };
export const MN = { taste: "취미 개척 체험비", fee: "취미 개척 참가비", goods: "취미 개척 소품", cls: "취미 개척 클래스", kit: "취미 개척 키트", biz: "취미 개척 워크숍·강연", media: "취미 개척 책·영상·자문", mat: "취미 개척 재료·장소", ad: "취미 개척 모집비", rent: "취미 개척 작업실 월세", dev: "취미 개척 창업비(장치)", up: "취미 개척 업그레이드", etc: "취미 개척 협찬·기타", etcx: "취미 개척 사고·수리" };
 
export const feeOf = (s) => { const g = grp(s), W = wayOf(g); return Math.round((PN_BAL.fee[gradeOf(s)] * PN_BAL.feeStep[g?.fi || 0] * W.p.fee * (W.w.fee || 1) * oldK(s) * tk3(s, "fee") + ((hobOf(g)?.mat || 0) + (s.pioneer?.dev?.room ? 0 : W.w.per)) * PN_BAL.matPass) * pi(s) * 10) / 10; };
export const matOf = (s) => { const g = grp(s), H = hobOf(g), W = wayOf(g); return Math.round(((H?.mat || 0) + (s.pioneer?.dev?.room ? 0 : W.w.per)) * pi(s) * 10) / 10; };
export const venueOf = (s) => (s.pioneer?.dev?.room ? 0 : Math.round(wayOf(grp(s)).w.ven * (1 - PN_BAL.up.ven * upN(s, "place")) * pi(s) * 10) / 10);
export const capOf = (s) => wayOf(grp(s)).w.cap + (s.pioneer?.dev?.room ? 4 : 0) + PN_BAL.up.cap * upN(s, "place");
export const clsPrice = (s) => { const H = hobOf(grp(s)), W = wayOf(grp(s)), T = s.pioneer, B = PN_BAL.one; return Math.round((B.p0 + T.skill / B.pSk) * (H?.cls || 1) * W.m.price * W.p.cls * (T.dev?.room ? 1.1 : 1) * (1 + PN_BAL.up.cls * upN(s, "show")) * oldK(s) * coK(s) * tk3(s, "cls") * pi(s) * 10) / 10; };
export const clsSize = (s) => PN_BAL.one.size + (s.pioneer?.dev?.room ? 4 : 0) + (D.PN2_ON ? P2.asstN(s, 0, "cls") : 0);
export const tastePx = (s) => Math.round(clsPrice(s) * PN_BAL.taste.half * 10) / 10;  
export const tasteOf = (s, att) => { const B = PN_BAL.taste; if ((s.pioneer?.g || 0) !== 2 || att <= 0 || (s.ng?.n || 1) > 1) return { n: 0, v: 0 };   const n = Math.min(B.max, Math.round(att * B.share)); return { n, v: Math.round(n * tastePx(s) * 10) / 10 }; };
export const wsFee = (s) => { const H = hobOf(grp(s)), W = wayOf(grp(s)); return Math.round((PN_BAL.ws.fee + s.pioneer.skill * PN_BAL.ws.sk) * (H?.biz || 1) * W.p.biz * oldK(s) * coK(s) * tk3(s, "biz") * pi(s)); };
 
export const cleanName = (x) => String(x ?? "").replace(/[<>"'`&\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 12).trim();
 
export const cutName = (H, n = 12) => { const t = String(H?.n ?? H ?? "").trim(), q = H?.nn; if (t.length <= n) return t; if (q && q.length <= n) return q; const i = t.slice(0, n + 1).lastIndexOf(" "); return (i >= 2 ? t.slice(0, i) : t.slice(0, n)).trim(); };

 
const hashN = (x) => { let h = 7; for (const c of String(x)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export function cards(s) {
  const T = s.pioneer; if (T.cand?.length) return T.cand;
  const seed = String(s.seed ?? s.me?.name ?? "") + ":" + (T.t0 ?? s.t);
  const sc = Object.entries(HOBS).map(([k, H]) => [k, (s.st?.[H.st] || 0) * 0.6 + (s.st?.[H.st2] || 0) * 0.25 + (H.hb.some((h) => (s.hb?.cnt?.[h] || 0) > 0 || (s.hb?.joined || []).includes(h)) ? 14 : 0) + (H.co.includes(s.co?.type) ? 6 : 0) + (k === s.ng?.pnLast ? -30 : 0) + (hashN(seed + k) % 23)]);
  T.cand = sc.sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
  return T.cand;
}
export const oldCards = (s) => Object.keys(D.HOBBIES).filter((k) => (s.hb?.joined || []).includes(k) || (s.hb?.cnt?.[k] || 0) >= 3).sort((a, b) => (s.hb.cnt[b] || 0) - (s.hb.cnt[a] || 0)).slice(0, 3);
export function discText(s) {
  const L = ["퇴근길, 한참 같은 생각을 했다. '이거 재밌는데, 왜 하는 사람이 없지?'", "점심시간에 혼자 끄적이던 걸 옆자리 동료가 들여다봤다. \"그거 뭐예요? 나도 해 보고 싶은데.\"", "주말 내내 붙잡고 있던 게 있다. 검색해 보니 모임이 하나도 없다. 그럼 내가 만들면 되나?"];
  return L[hashN(String(s.seed ?? "") + (s.pioneer?.t0 ?? 0)) % L.length];
}
export function discScene(s) {
  const ks = cards(s), olds = oldCards(s);
  return { kind: "event", tag: "취미 개척", title: "이거 재밌는데, 하는 사람이 없네", text: discText(s) + "\n\n세상에 없던 취미를 만들 수도 있고, 다니던 취미로 사람을 모을 수도 있다.", bg: "studio", onChoose: "pn_disc", pnK: [...ks, ...olds.map((k) => "old:" + k)],
    choices: [...ks.map((k) => ({ t: `${HOBS[k].ic} ${HOBS[k].n} · ${HOBS[k].tag}`, eff: {}, text: "" })), ...olds.map((k) => ({ t: `🎟️ 다니던 ${jo(D.HOBBIES[k].n, "으로", "로")} 해 본다`, eff: {}, text: "" })), { t: "조금 더 생각해 본다", eff: {}, text: "" }] };
}
function pick(s, arg) {
  const T = s.pioneer, g = T.groups[0], old = /^old:/.test(arg || ""), k = old ? arg.slice(4) : arg;
  if (old ? !D.HOBBIES[k] || !oldCards(s).includes(k) : !cards(s).includes(k)) return null;
  Object.assign(g, { hb: k, old: old ? 1 : null, nm: old ? cutName(D.HOBBIES[k]) : "" });
  return hobOf(g);
}
 
export function make(s, arg) {
  const T = s.pioneer, g = T.groups[0]; if (!g?.hb || g.made) return null;
  const [w, p, m, ...rest] = String(arg || "").split("|"), nm = cleanName(rest.join("|")) || g.nm || cutName(hobOf(g));
  if (!WAYS.w.L[w] || !WAYS.p.L[p] || !WAYS.m.L[m] || nm.length < 2) return null;
  Object.assign(g, { way: { w, p, m }, nm, made: true, t0: s.t, fresh: 1 }); if (T.fromCl && !g.fans) { g.fans = 3; T.peakFans = Math.max(T.peakFans || 0, 3); }  
  T.g = 1; if (T.stg) T.stg = { sg: 1, sn: 1 };
  if (P5.solo(s)) log(s, `「${nm}」. ${P5.jobName(s)}에 이름을 붙였다.`, "work"); else log(s, `${jo(`「${nm}」`, "을", "를")} 만들었다. ${WAYS.w.L[w].n} · ${WAYS.p.L[p].n} · ${WAYS.m.L[m].n}.`, "work");
  return g;
}
 
export function preview(hk, old, way) {
  const H = old ? hobOf({ hb: hk, old: 1 }) : HOBS[hk], W = { w: WAYS.w.L[way.w], p: WAYS.p.L[way.p], m: WAYS.m.L[way.m] }; if (!H || !W.w || !W.p || !W.m) return null;
  const f = fitK({ way }, H), word = (v, a, b, w = ["적음", "보통", "많음"]) => (v >= b ? w[2] : v >= a ? w[1] : w[0]), SP = ["느림", "보통", "빠름"];
  const ppl = W.p.grow * W.m.grow * f * (H.shy || 1), money = W.p.fee * (W.w.fee || 1) * W.m.price * (old ? OLD.side : 1), sk = W.m.skill * (H.slow || 1) * f, fm = (W.m.fame || 1) * ((W.w.vid || 1) * (W.p.vid || 1) * H.vid) ** 0.5 * (old ? OLD.fame : 1);
  return { ppl: word(ppl, 0.95, 1.15), money: word(money, 0.85, 1.1, ["낮음", "보통", "높음"]), skill: word(sk, 1, 1.12, SP), fame: word(fm, 0.95, 1.12, SP), fit: f > 1.1 ? "이 취미와 잘 맞는 조합" : f > 1 ? "괜찮은 조합" : "새로운 조합" };
}

 
export const STG_N = GR;
const uL = (s, U) => U.L.filter((x) => x[2] !== "taste" || (s.ng?.n || 1) <= 1);  
const STG_U = {
  2: { t: (s) => `「${grp(s).nm}」 하면 동네에서 이름이 하나 나온다. 내 이름이다.`, L: [["참가비 단계", "참가비를 올리거나 내려요. 올리면 남는 돈이 늘고 나가는 사람도 늘어요", "fee"], ["맛보기 체험", "모임이 끝나면 몇 명이 체험비를 내고 따로 배워 가요", "taste"], ["소품 판매", "모임에서 쓰는 소품을 팔아요. 사람이 많을수록 조금씩", "goods"]] },
  3: { t: (s) => `"${grp(s).nm} 가르쳐 주실 수 있어요?" 처음으로 돈을 내고 배우겠다는 사람이 왔다.${s.pioneer?.tasteN ? " 맛보기 체험은 이제 원데이 클래스가 된다." : ""}`, L: [["원데이 클래스", "문의가 오면 하루짜리 클래스를 열어요", "one"], ["정규 과정", "4주짜리 과정. 행동력 2로 한 번에 여러 명", "course"], ["사업 장치", "커리큘럼 · 키트 작업대 · 전용 작업실", "dev"]] },
  4: { t: (s) => `그 분야를 물으면 사람들이 내 이름을 댄다. 「${grp(s).nm}」 하면 나다.`, L: [["나만의 키트", "집에서 혼자 해 보는 키트가 달마다 팔려요", "kit"], ["수료증", "정규 과정 값 +15%", "cert"], ["기업 워크숍·강연", "회사에서 문의가 오면 하루 나가요", "biz"]] },
  5: { t: (s) => `업계가 먼저 연락해 온다. 「${grp(s).nm}」의 1호 전문가.`, L: [["책·영상", "원고를 쓰고 영상을 찍으면 달마다 들어와요", "media"], ["브랜드 자문", "이름값이 높을수록 자문료가 붙어요", "adv"]] },
};
const STG_CINE = { 2: "pn_g2", 3: "pn_g3", 4: "pn_g4", 5: "pn_g5" };
export function stageOf(s) { const T = s.pioneer; if (!T) return 0; const g = gradeNow(s); if (g > (T.g || 0)) T.g = g; if (!T.stg) T.stg = { sg: T.g, sn: T.g }; else if (T.g > T.stg.sg) T.stg.sg = T.g; return T.g; }
export function stageTick(s, notes, scenes) {
  const T = s.pioneer; if (!T?.stg) return; const g = stageOf(s);
  while ((T.stg.sn || 0) < g) { const n = (T.stg.sn = (T.stg.sn || 0) + 1), U = P5.stgU(s, n) || STG_U[n]; if (!U) continue;
    T.stg.nw = { ...(T.stg.nw || {}), ...Object.fromEntries(uL(s, U).map((x) => [x[2], 1])) };
    const gn = P5.GR5(s, n); notes.push(`취미 개척 ${n}단계 「${gn}」: ${uL(s, U).map((x) => x[0]).join(" · ")}`); log(s, `「${grp(s).nm}」 ${jo(gn, "이", "가")} 됐다.`, "work");
    if (n >= 3 && !P5.solo(s)) mg3(s, n);  
    const title = `${n}단계 · ${gn} 해금`, L = uL(s, U).map((x) => [x[0], x[1]]);
    if (scenes) pushUnl(scenes, { kind: "story", tag: "해금", title, text: U.t(s) + "\n\n" + L.map((x) => `🔓 ${x[0]}: ${x[1]}`).join("\n"), bg: "studio", once: "big", unl: { title, L }, mergeCine: P5.solo(s) ? P5.cineOf(s, n) : STG_CINE[n], choices: [{ t: "확인", eff: {}, text: "" }] }); }
}
export function stageSeen(s, k) { const S = s.pioneer?.stg; if (S?.nw?.[k]) { delete S.nw[k]; if (!Object.keys(S.nw).length) delete S.nw; } }
export function stageNext(s) { const g = stageOf(s); if (g < 1 || g >= 5) return { g, next: null, nw: { ...(s.pioneer?.stg?.nw || {}) } }; const items = needOf(s, g + 1); return { g, next: { name: P5.GR5(s, g + 1), items, locks: uL(s, P5.stgU(s, g + 1) || STG_U[g + 1]).map((x) => x[0]), pct: Math.round(items.filter((x) => x.ok).length / items.length * 100) }, nw: { ...(s.pioneer?.stg?.nw || {}) } }; }

 
 
export const upLeft = (s) => Object.entries(treeOf(s)).some(([b, L]) => upN(s, b) < L.length);
function addOp(s, r, b) {
  const T = s.pioneer, g = grp(s), tr = treeOf(s); T.ops = T.ops || []; if (T.ops.length >= PN_BAL.op.max) return null;
  const open = Object.keys(tr).filter((k) => upN(s, k) < tr[k].length); if (!open.length) return null; if (!b || !open.includes(b)) b = r ? r.pick(open) : open[0];
  const seen = T.ops.filter((o) => o.b === b).map((o) => o.tx), pool = OPS[b].filter((x) => !seen.includes(x)), whoL = WHO[g.way?.p] || WHO.work;
  const o = { b, tx: (r ? r.pick(pool.length ? pool : OPS[b]) : (pool[0] || OPS[b][0])), who: r ? r.pick(whoL) : whoL[T.ops.length % whoL.length], t: s.t }; T.ops.push(o); return o;
}
 
function ev(s, r) {
  const T = s.pioneer, g = grp(s), nm = `「${g.nm}」`, L = [...EVD.EV_COMMON, ...(g.old ? [] : EVD.EV_HOB[g.hb] || [])].filter((e) => !(e.id === "boss" && !atCo(s)) && !(e.id === "kicked" && (g.way?.w !== "cafe" || T.dev?.room || upN(s, "place") >= 2 || (T.months || 0) >= 72))   && !(e.id === "b_cold" && ![11, 12, 1, 2].includes(s.cal))).concat(D.PN2_ON ? P2.evPool(s) : []).concat(D.PN3_ON ? P3.evPool(s) : []).concat(P5.evTeach(s));  
  const S = (T.evS = T.evS || {}); let fresh = L.filter((y) => S[y.id] == null); if (!fresh.length) { const o = Math.min(...L.map((y) => S[y.id])); fresh = L.filter((y) => S[y.id] === o); }
  const e = r.pick(fresh); S[e.id] = s.t; return evScene(s, e);
}
 
export function evScene(s, e) { if (D.PN3_ON && typeof e === "string") e = P3.evById(s, e) || e; const sc0 = evScene0(s, e); return D.PN3_ON && sc0 ? P3.evAdj(s, sc0, e) : sc0; }  
export const famed = (s) => (s.pioneer?.months || 0) >= 72 || (s.pioneer?.bm?.n || 0) > 0 || (s.pioneer?.fame || 0) >= 50;  
const bareHb = (s) => { const g = grp(s); return g?.old ? !["cook", "flower", "wine", "camp", "photo"].includes(g.hb) : ["vibe", "boulder", "impro"].includes(g?.hb); };  
function evScene0(s, e) {
  if (typeof e === "string") { const id = e; e = [...EVD.EV_COMMON, ...Object.values(EVD.EV_HOB).flat()].find((x) => x.id === id) || (D.PN2_ON ? P2.evById(s, id) : null); if (!e) return P5.evScene(s, id); } if (!e) return null;
  if (!e) return null; const w = [["bare", bareHb(s)], ["late", famed(s)]].find((q) => q[1] && e[q[0]]); if (w) { const v = e[w[0]]; e = { ...e, t: v.t || e.t, x: v.x || e.x, c: e.c.map((c, i) => ({ ...c, t: v.c?.[i] || c.t, ...(v.r?.[i] ? { text: v.r[i] } : {}) })) }; }   const nm = `「${grp(s)?.nm || "내 모임"}」`, f = (x) => String(x).replace(/\{nm\}/g, nm);
  return { kind: "event", tag: "취미 개척", title: f(e.t), text: f(e.x), bg: "studio", choices: e.c.map((c) => (c.check ? { ...c, t: f(c.t), ok: { ...c.ok, text: f(c.ok.text) }, ng: { ...c.ng, text: f(c.ng.text) } } : { ...c, t: f(c.t), text: f(c.text) })) };
}
 
export const GO = { gap: 24, emer: 12 };
 
export const PASV = { dev: 2, cls: 0.35, fee: 0.1 };
function goScene(s) {
  const g = grp(s);
  return { kind: "event", tag: "취미 개척", title: "이걸 본업으로 키워 볼까?", text: `「${g.nm}」 클래스 문의가 꾸준하다. 그런데 회사 다니며 저녁에만 하니 남는 게 거의 없다. 다들 아는 취미라 값을 못 올린다.\n\n하루 종일 매달리면 정규 과정도, 키트도, 작업실도 해 볼 수 있다.`, bg: "studio", onChoose: "pn_go",
    choices: [{ t: "회사를 나와 이걸 본업으로 한다", eff: {}, text: "사직서를 냈다. 인수인계가 끝나면 출근지는 내 클래스다." }, { t: "지금처럼 저녁에만 한다", eff: {}, text: "아직은 이대로. 모임 날 저녁이 제일 즐거우면 됐다." }] };
}

 
const NOONE = ["공지 시간이 지났다. 아무도 안 왔다. 준비한 걸 혼자 다 해 봤다. 생각보다 재밌다.", "아무도 안 왔다. 카페 사장님이 \"오늘은 혼자세요?\" 하고 쿠키를 하나 줬다.", "아무도 안 왔다. 그래서 단톡방에 혼자 하는 사진을 올렸다. 읽음 1.", "빈자리 일곱 개. 의자마다 이름표를 붙여 봤다. 다음 주엔 이 중 하나라도 진짜 이름이 되길."];
export default {
  key: "pioneer", prefix: "pn_", hubName: "취미 개척",
  init: (s) => ({ v: 1, ...(D.PIONEER_ON ? { stg: { sg: 0, sn: 0 } } : {}), groups: [G0()], g: 0, skill: 0, fame: 0, studs: 0, Q: 0, wsQ: 0, media: 0, bookP: 0, bookOut: false, dev: {}, meetM: 0, rcT: -1, rcLast: null, rcN: {}, cand: null, t0: null, cum: 0, months: 0, hist: [], last: null, mo: { inc: 0, exp: 0 }, evT: -99, goT: -99, noOne: 0, peakFans: 0, up: {}, ops: [], upT: null }),
  money: { inc: [MN.fee, MN.taste, MN.goods, MN.cls, MN.kit, MN.biz, MN.media, MN.etc, ...(D.PN2_ON ? [MN2.boom, MN2.celeb] : []), ...(D.PN4_ON ? [X4.MN4.mix] : []), ...(D.PNW_ON ? [X5.MN5.make, X5.MN5.sub, X5.MN5.care, X5.MN5.map] : [])], exp: [MN.mat, MN.ad, MN.rent, MN.dev, MN.up, MN.etcx, ...(D.PN2_ON ? [MN2.pay] : []), ...(D.PNW_ON ? [X5.MN5.ex, X5.MN5.wage] : [])] },
  actions: {
    pn_find: { n: "취미 고르기", ap: 0, hp: 0, desc: "후보 카드 셋 중 하나, 또는 다니던 취미" },
    pn_make: { n: "취미 만들기", ap: 1, hp: 2, desc: "이름을 짓고 어디서·누구랑·분위기를 고른다" },
    pn_meet: { n: "이번 주 모임 열기", ap: 1, hp: 3, mental: 1, desc: "한 달에 네 번. 빠지면 사람이 흩어져요. 말빨·매력 +", stat: { talk: 0.2, charm: 0.2 } },
    pn_recruit: { n: "사람 모으기", ap: 1, hp: 2, desc: "모집 카드 하나(한 달에 한 번)" },
    pn_practice: { n: "연습", ap: 1, hp: 2, desc: "혼자 손에 익힌다. 실력 +" },
    pn_study: { n: "연구", ap: 1, hp: 3, mental: -1, desc: "자료를 뒤지고 새 방법을 시험한다. 실력 ++" },
    pn_log: { n: "기록", ap: 1, hp: 2, desc: "한 일을 글과 사진으로 남긴다. 이름값 +", stat: { write: 0.3 } },
    pn_fee: { n: "참가비 조정", ap: 0, hp: 0, desc: "올리면 남는 돈이 늘고 나가는 사람도 늘어요" },
    pn_class: { n: "원데이 클래스", ap: 1, hp: 3, desc: "문의 온 사람들과 하루 클래스", stat: { talk: 0.3 } },
    pn_course: { n: "정규 과정", ap: 2, hp: 5, desc: "4주 과정을 한 번에 연다. 여러 명", stat: { talk: 0.4 } },
    pn_biz: { n: "기업 워크숍·강연", ap: 2, hp: 5, desc: "회사에서 온 문의. 하루 나가서 가르친다", stat: { talk: 0.5, career: 0.3 } },
    pn_media: { n: "책·영상 만들기", ap: 1, hp: 3, desc: "원고를 쓰거나 영상을 찍는다", stat: { write: 0.4 } },
    pn_invest: { n: "사업 장치 갖추기", ap: 0, hp: 0, desc: "정규 과정 커리큘럼 · 키트 작업대 · 전용 작업실" },
    pn_up: { n: "의견 반영하기", ap: 1, hp: 2, desc: "회원 의견 하나를 골라 내 취미를 한 칸 업그레이드", stat: { sense: 0.2, talk: 0.2 } },
    ...(D.PNW_ON ? { pn_way: { n: "돈 버는 길 고르기", ap: 0, hp: 0, desc: "네 길 가운데 하나. 한 번 고르면 못 바꿔요" }, pn_try: { n: "이번 달 실험", ap: 1, hp: 2, desc: "안 해 본 방법 하나를 해 본다. 먹히면 지도에 남아 달마다 돈이 돼요" }, pn_work: { n: "이번 주 일하기", ap: 1, hp: 3, mental: 0, desc: "한 달에 네 번까지. 고른 길의 일을 한다", stat: { hands: 0.2, sense: 0.2 } } } : {}),  
    ...(D.PN2_ON ? ACTIONS2 : {}),  
  },
  can(s, id, arg) {
    { const w5 = P5.can(s, id, arg); if (w5 !== undefined) return w5; }  
    if (D.PN4_ON && id === "pn_role") { const w = P4.roleWhy(s, arg); if (w) return w; }  
    if (D.PN2_ON) { const w = P2.can(s, id, arg); if (w !== undefined) return w; }  
    const T = s.pioneer, g = grp(s), G = stageOf(s);
    if (id === "pn_find") return g?.hb ? "이미 골랐어요" : !arg || !(cards(s).includes(arg) || (/^old:/.test(arg) && oldCards(s).includes(arg.slice(4)))) ? "카드를 고르세요" : null;
    if (id === "pn_make") return !g?.hb ? "먼저 취미를 골라요" : g.made ? "이미 만들었어요" : null;
    if (!g?.made) return "먼저 취미를 만들어요";
    if (id === "pn_meet") return T.meetM >= meetsOf(s) ? "이번 달 모임은 다 열었어요" : null;
    if (id === "pn_recruit") { const C = RECRUIT[arg]; if (!C) return "모집 카드를 고르세요"; if (T.rcT === s.t) return "모집 카드는 한 달에 하나예요"; if (C.co && !atCo(s)) return "회사를 다닐 때만 돼요"; if (C.cost && s.cash < C.cost) return "돈이 모자라요"; return null; }
    if (id === "pn_fee") return G < 2 ? "동네 고수부터" : null;
    if (id === "pn_class") return G < 3 ? "강사부터" : T.Q < 1 ? "클래스 문의가 없어요" : null;
    if (id === "pn_course") return G < 3 ? "강사부터" : T.Q < 3 ? "문의가 세 명은 있어야 해요" : null;
    if (id === "pn_biz") return G < 4 ? "그 분야 전문가부터" : T.wsQ < 1 ? "회사 문의가 없어요" : null;
    if (id === "pn_media") return G < 5 ? "1호 전문가부터" : null;
    if (id === "pn_up") { const tr = treeOf(s)[arg]; if (!tr) return "갈래를 고르세요"; const n = upN(s, arg); if (n >= tr.length) return "다 채웠어요"; if (G < n + 1) return `${GR[n + 1]}부터`; if (!(T.ops || []).some((o) => o.b === arg)) return "이 갈래 의견이 아직 없어요"; return s.cash < upCost(s, arg) ? `돈이 모자라요(${won(upCost(s, arg))})` : null; }
    if (id === "pn_invest") { const X = P5.devOf(s)[arg]; if (!X) return "장치를 고르세요"; if (G < 3) return `${P5.GR5(s, 3)}부터`; if (T.dev[arg]) return "이미 갖췄어요"; const c = Math.round((X.cost + (X.dep || 0)) * pi(s)); return s.cash < c ? `돈이 모자라요(${won(c)})` : null; }
    return null;
  },
  act(s, r, id, arg, boost = 1) {
    if (D.PNW_ON) { const o5 = P5.act(s, r, id, arg, boost); if (o5) return o5; }  
    if (D.PN2_ON && (ACTIONS2[id] || (id === "pn_meet" && String(arg) === "1") || (id === "pn_recruit" && /^1:/.test(arg || "")))) { const o = P2.act(s, r, id, arg, boost); if (D.PN3_ON) P3.after(s, id, arg, o); return o; }
    const T = s.pioneer, g = grp(s), B = PN_BAL;
    if (id === "pn_find") { const H = pick(s, arg); if (!H) return { lines: ["카드를 고르세요"], msg: "" }; P5.ensure(s); return { lines: [`${H.n} · ${g.old ? "다니던 취미" : H.tag}`, P5.needWay(s) ? "이제 돈 버는 길을 골라요" : "이제 이름을 짓고 방식을 골라요"], msg: g.old ? "다들 아는 취미다. 대신 사람 모으기는 덜 막막하다." : `"${H.line}" 메모장 첫 줄에 적었다.` }; }
    if (id === "pn_make") { const x = make(s, arg); if (!x) return { lines: ["이름(2~12자)과 방식을 골라요"], msg: "" }; const W = wayOf(x); stageOf(s); return { lines: [`「${x.nm}」 시작`, `${W.w.n} · ${W.p.n} · ${W.m.n}`, T.fromCl ? "모임에서 따라온 세 사람과 시작해요" : "모집 카드로 첫 세 명을 모아요"], msg: T.fromCl ? "모임 공지 첫 글을 올렸다. 참석 3명. 아는 이름 셋이다." : "모임 공지 첫 글을 올렸다. 참석 0명. 아직은." }; }
    const H = hobOf(g), W = wayOf(g);
    if (id === "pn_meet") {
      T.meetM++; g.meets++;
      const cap = capOf(s), show = B.show * W.m.show * winterOff(s, g), fromFans = g.fans * show * r.range(0.75, 1.25), fromFresh = g.fresh * 0.8 * (H.shy || 1);
      let att = Math.min(cap, Math.round(fromFans + fromFresh * r.range(0.6, 1.1)));
      if (att <= 0) { T.noOne++; const sk = up(s, "skill", B.skMeet * 2), first = T.noOne === 1 && g.meets <= 4; return { lines: ["오늘 온 사람 0명", `혼자 연습했다 · ${sk}`], msg: NOONE[(T.noOne - 1) % NOONE.length], ...(first ? { scene: { kind: "story", tag: "취미 개척", title: "아무도 안 오는 날", text: `「${g.nm}」 첫 모임. 공지 시간 7시. 7시 20분. 7시 40분.\n\n${NOONE[0]}\n\n집에 와서 공지를 다시 읽었다. 장소를 안 적었다.`, bg: "studio", choices: [{ t: "다음 주엔 장소도 적는다", eff: { mental: 1 }, text: "공지 맨 위에 굵게 적었다. 장소, 시간, 그리고 \"처음 오셔도 괜찮아요\"." }] } } : {}) }; }
      const fresh = Math.min(g.fresh, Math.max(0, att - Math.round(fromFans))); g.fresh = Math.max(0, g.fresh - fresh); g._conv = (g._conv || 0) + fresh;
      const fee = feeOf(s) * (H.late && T.g < 3 ? H.late : 1), mat = matOf(s), ven = venueOf(s), rev = att * fee, cost = (att * mat + ven) * (D.PN2_ON ? P2.costK(s, 0) : 1);
      book(s, "inc", MN.fee, rev); book(s, "exp", MN.mat, cost);
      addSkill(s, B.skMeet * boost); addFame(s, B.fmMeet * att / 5 * boost);
      const tz = tasteOf(s, att); if (tz.n) { book(s, "inc", MN.taste, tz.v); T.tasteN = (T.tasteN || 0) + tz.n; }  
      const net = Math.round((rev - cost) * 10) / 10;  
      return { lines: [`오늘 온 사람 ${att}명${fresh ? ` (처음 ${fresh}명)` : ""}`, `참가비 ${won(Math.round(rev))} · 재료·장소 −${won(Math.round(cost))}`, ...(tz.n ? [`맛보기 체험 ${tz.n}명 · +${won(Math.round(tz.v))}`] : []), `이번 달 모임 ${T.meetM}/${meetsOf(s)}`], msg: net <= 0 ? "들인 값도 안 나왔다. 그래도 끝나고 다들 사진을 찍어 갔다." : att >= cap ? "자리가 모자라 서서 한 사람도 있었다." : r.pick(["끝나고 다음 모임 날짜를 묻는 사람이 있었다.", "처음 온 사람이 제일 크게 웃었다.", "정리하는데 한 명이 남아 의자를 같이 날랐다."]) };
    }
    if (id === "pn_recruit") {
      const C = RECRUIT[arg], same = T.rcLast === arg, n0 = T.rcN[arg] || 0; T.rcT = s.t; T.rcLast = arg; T.rcN[arg] = n0 + 1;
      if (C.cost) book(s, "exp", MN.ad, C.cost * pi(s)); if (C.hp) s.hp = Math.max(0, s.hp - C.hp);
      if (C.co) s.co.eye = Math.min(100, (s.co.eye || 0) + 1);
      let k = C.base * (C.w[g.way.w] || 1) * (C.p[g.way.p] || 1) * stK(s, C.st) * (C.st2 ? stK(s, C.st2) ** 0.5 : 1) * W.p.grow * W.m.grow * fitK(g, H) * (arg === "friend" ? 1 : H.shy || 1) * (same ? 0.8 : 1) * (C.co ? Math.max(0.3, 0.6 ** n0) : 1) * (1 + T.fame / 60) * (1 + UB().rc * upN(s, "place")) * boomK(s) * boost * (D.PN2_ON ? P2.rcK(s, 0) : 1) * tk3(s, "rc") * (D.PN4_ON ? P4.rcK(s, arg) : 1);  
      let big = false, fL = ""; if (arg === "video") { k *= (W.w.vid || 1) * (W.p.vid || 1) * H.vid; if (r.chance(0.1)) { k *= 4; big = true; } fL = up(s, "fame", B.fmVid * (big ? 3 : 1) * H.vid * (D.PN4_ON ? P4.vidFm(s) : 1)); }
      const n = Math.max(0, Math.round(k * r.range(0.7, 1.3))); g.fresh += n; if (C.keep) g._keep = C.keep;
      const M = { flyer: ["전단 스무 장. 편의점 앞 게시판에 붙인 건 다음 날 학원 전단에 덮였다.", "전단을 보고 전화가 왔다. \"이거 무료예요?\""], board: ["동네 커뮤니티에 글을 올렸다. 댓글 첫 줄: \"이게 뭐예요?\" 두 번째 줄: \"저 가도 돼요?\"", "글 조회수 312. 댓글 4. 그중 하나는 내 친구다."], cowork: ["점심시간에 슬쩍 말했다. 옆 팀 대리가 진지하게 물었다. \"회사엔 비밀이죠?\"", "탕비실에서 권했다. 팀장님이 들은 것 같다."], friend: ["친구를 끌고 왔다. \"딱 한 번만\"이라고 했는데 세 번째다.", "친구에게 밥을 샀다. 대가는 모임 참석 한 번."], video: big ? ["30초 영상이 조금 퍼졌다. 알림이 멈추지 않는다.", "모르는 사람이 영상을 퍼 갔다. 출처에 내 이름이 있다."] : ["30초 영상을 올렸다. 조회수 대부분은 나다.", "영상 첫 3초를 열 번 고쳤다."] }[arg];
      return { lines: [`${C.ic} ${C.n}: 관심 보인 사람 +${n}`, ...(same ? ["같은 카드라 효과 조금 ↓"] : []), ...(big ? [`영상이 퍼졌다 · ${fL}`] : [])], msg: r.pick(M) };
    }
    if (id === "pn_practice") { const sk = up(s, "skill", B.skP * boost); gainStat(s, H.st, 0.3); return { lines: [sk], msg: r.pick(["같은 동작을 스무 번 했다. 스물한 번째에 감이 왔다.", "어제 안 되던 게 오늘 됐다. 이유는 모른다.", "혼자 해 보고 혼자 감탄했다."]) }; }
    if (id === "pn_study") { const sk = up(s, "skill", B.skS * boost); gainStat(s, H.st2 || H.st, 0.3); return { lines: [sk], msg: r.pick(["밤새 자료를 뒤졌다. 결론: 아무도 안 해 봤다. 그래서 내가 해 봤다.", "실패한 방법 일곱 개를 적었다. 여덟 번째가 됐다.", "비슷한 다른 분야 책을 읽다가 '이거다' 싶은 줄을 찾았다."]) }; }
    if (id === "pn_log") { const x = up(s, "fame", B.fmLog * (0.6 + ((s.st.write || 0) + (s.st.mkt || 0)) / 200) * boost * (D.PN4_ON ? P4.logK(s) : 1));   addSkill(s, 0.15); return { lines: [x], msg: r.pick([`「${g.nm}」 기록 ${Math.max(1, Math.round(T.months / 2))}번째 글. 저장 수가 하나 늘었다.`, "모임 사진에 한 줄씩 설명을 붙였다. 나중에 보니 이게 교재다.", "처음 만들었을 때 메모를 다시 올렸다. '원조'라는 댓글이 달렸다."]) }; }
    if (id === "pn_fee") { g.fi = arg === "down" ? Math.max(0, (g.fi || 0) - 1) : Math.min(B.feeStep.length - 1, (g.fi || 0) + 1); return { lines: [`참가비 ${won(feeOf(s))}`], msg: g.fi >= 2 ? "공지를 올리고 한참 단톡방을 못 봤다." : "참가비를 다시 정했다." }; }
    if (id === "pn_class" || id === "pn_course") {
      const course = id === "pn_course", n = Math.min(Math.floor(T.Q), course ? B.course.size + (T.dev.room ? 4 : 0) + (D.PN2_ON ? P2.asstN(s, 0, "crs") : 0) : clsSize(s)), p = clsPrice(s) * (course ? B.course.x * (T.dev.curri ? 1.25 : 1) * (T.g >= 4 ? 1.15 : 1) : 1) * boost;
      const rev = n * p, cost = (n * matOf(s) * (course ? 4 : 1.5) + venueOf(s) * (course ? 8 : 2) * (D.PN4_ON ? P4.venK(s) : 1)) * (D.PN2_ON ? P2.costK(s, 0) : 1);  
      T.Q -= n; T.studs += n; book(s, "inc", MN.cls, rev); book(s, "exp", MN.mat, cost); addSkill(s, B.skCls); addFame(s, B.fmCls * (course ? 2 : 1) * n / 5);
      return { lines: [`${course ? "정규 과정" : "원데이 클래스"} ${n}명 · +${won(Math.round(rev))}`, `재료·장소 −${won(Math.round(cost))}`], msg: course ? "4주 마지막 날, 수강생들이 각자 만든 걸 들고 단체 사진을 찍었다." : r.pick(["처음 온 사람이 끝나고 물었다. \"정규 과정도 있어요?\"", "준비물 목록에 하나를 빼먹었다. 다들 웃으며 넘어가 줬다."]) };
    }
    if (id === "pn_biz") { const f = wsFee(s) * boost; T.wsQ = Math.max(0, T.wsQ - 1); book(s, "inc", MN.biz, f); const fL = up(s, "fame", B.fmBiz); return { lines: [`기업 워크숍 +${won(Math.round(f))}`, fL], msg: r.pick([`회사 강당에 「${g.nm}」 현수막이 걸렸다. 맨 앞줄 부장님이 제일 열심이었다.`, "워크숍 끝나고 인사팀이 물었다. \"내년에도 되시죠?\""]) }; }
    if (id === "pn_media") { T.media += 1 * boost; addFame(s, B.fmMedia); if (!T.bookOut) { T.bookP += boost; if (T.bookP >= B.book.need) { T.bookOut = true; log(s, `「${g.nm}」 첫 책이 나왔다.`, "work"); return { lines: ["첫 책 출간", "달마다 인세가 들어와요"], msg: "서점 취미 코너 맨 아래 칸. 그래도 내 이름이 등에 적혀 있다." }; } return { lines: [`원고 ${Math.min(B.book.need, Math.floor(T.bookP))}/${B.book.need} · 영상 +`], msg: "원고 한 꼭지를 쓰고 짧은 영상 하나를 찍었다." }; } return { lines: ["영상 +"], msg: "새 영상을 올렸다. 댓글에 질문이 줄을 섰다." }; }
    if (id === "pn_up") { const n = upN(s, arg), [un, story] = treeOf(s)[arg][n], c = upCost(s, arg), oi = T.ops.findIndex((o) => o.b === arg), op = T.ops[oi]; T.ops.splice(oi, 1);
      book(s, "exp", MN.up, c); T.up[arg] = n + 1; T.upT = s.t; g.fans += 1; addFame(s, 0.6); log(s, `「${g.nm}」 ${BR[arg].n} 업그레이드: ${un}`, "work");
      return { lines: [`${BR[arg].ic} ${BR[arg].n} ${n + 1}칸: ${un}`, `−${won(c)} · 모이는 사람 +1`], msg: `"${op?.tx || ""}" 그 말을 반영했다. ${story}` }; }
    if (id === "pn_invest") { const X = P5.devOf(s)[arg], c = Math.round(X.cost * pi(s)), d = Math.round((X.dep || 0) * pi(s)); book(s, "exp", MN.dev, c); if (d) { s.cash -= d; addMoney(s, "exp", "취미 개척 작업실 보증금", d); } T.dev[arg] = { t: s.t, dep: d }; log(s, `「${g.nm}」 ${jo(X.n, "을", "를")} 갖췄다.`, "work"); return { lines: [`${X.n} −${won(c + d)}`, X.d], msg: arg === "room" ? "작은 방 하나. 문에 「" + g.nm + "」 종이를 붙였다." : P5.solo(s) ? "상자를 뜯고 자리를 잡아 줬다. 설명서는 안 읽었다. 첫날 밤에 한 번 읽었다." : "이제 '취미'가 아니라 '과정'이라고 부를 수 있다." }; }
    return { lines: [], msg: "" };
  },
  choose: {
    ...(D.PN2_ON ? Object.fromEntries(CHOOSE2.map((k) => [k, (...a) => { const o = P2.choose[k](...a); if (D.PN3_ON) P3.afterChoose(k, ...a); return o; }])) : {}),
    ...(D.PN3_ON ? Object.fromEntries(["pn_tech", "pn_fate"].map((k) => [k, (...a) => P3.choose[k](...a)])) : {}),
    ...(D.PNW_ON ? { pn_way: (...a) => P5.choose.pn_way(...a), pn_way2: (...a) => P5.choose.pn_way2(...a) } : {}),  
    ...(D.PN4_ON ? { pn_mix: (...a) => P4.choose.pn_mix(...a) } : {}),      
    pn_disc(s, r, i, ok, sc) { const k = sc?.pnK?.[i]; if (!k || grp(s)?.hb) { s._sceneText = "메모장을 덮었다. 생각은 가끔 다시 찾아온다."; if (!grp(s)?.hb) s.pioneer.discT = s.t; return []; } const H = pick(s, k); if (!H) return []; s._sceneText = grp(s).old ? `다니던 ${H.n}. 아는 사람이 많은 취미다. 이걸로 사람을 모아 보자.` : `"${H.line}" 이걸로 하자. 이름은 내가 짓는다.`; P5.ensure(s); if (P5.needWay(s)) { const wy = P5.wayScene(s); if (wy) (s.sceneQ = s.sceneQ || []).unshift(wy); return [`${H.n} 골랐다`]; } return [`${H.n} 골랐다`, "보드에서 이름을 짓고 방식을 골라요"]; },
    pn_go(s, r, i) { const T = s.pioneer; T.goT = s.t; if (i !== 0) return ["부업으로 이어 간다"]; const q = quitCompany(s); if (!q.ok) { s._sceneText = `사직서를 쓰다 멈췄다. ${q.msg || "아직은 회사를 나올 때가 아니다."}`; return [q.msg]; } s.fullJob = "pioneer"; log(s, `${jo(`「${grp(s).nm}」`, "을", "를")} 본업으로 삼았다.`, "work"); return ["회사를 나왔다 · 취미 개척이 본업", "사업 장치를 갖출수록 벌이가 붙어요"]; },
  },
  eff(s, eff, out) {
    const T = s.pioneer, g = grp(s); if (!T || !g?.made) return;
    if (D.PN2_ON) P2.eff(s, eff, out);
    if (D.PN3_ON) P3.eff(s, eff, out);
    P5.eff(s, eff, out);
    if (eff.pn_fans && !P5.effFans(s, eff.pn_fans, out)) { g.fans += eff.pn_fans; out.push(`모이는 사람 ${eff.pn_fans > 0 ? "+" : "−"}${Math.abs(eff.pn_fans)}`); }
    if (eff.pn_fame) out.push(up(s, "fame", eff.pn_fame));
    if (eff.pn_skill) out.push(up(s, "skill", eff.pn_skill));
    if (eff.pn_cash) { const v = Math.round(Math.abs(eff.pn_cash) * pi(s)); book(s, eff.pn_cash > 0 ? "inc" : "exp", eff.pn_cash > 0 ? MN.etc : MN.etcx, v); out.push(`돈 ${eff.pn_cash > 0 ? "+" : "−"}${won(v)}`); }
    if (eff.pn_Q && !P5.effQ(s, eff.pn_Q, out)) { T.Q += eff.pn_Q; out.push(`클래스 문의 +${eff.pn_Q}`); }
    if (eff.pn_op && !P5.solo(s) && treeOf(s)[eff.pn_op] && upN(s, eff.pn_op) < treeOf(s)[eff.pn_op].length && addOp(s, null, eff.pn_op)) { out.push(`의견 카드 +1 · ${BR[eff.pn_op].n}`); }
  },
  onStart(s) { const T = s.pioneer; if (T.t0 == null) T.t0 = s.t; cards(s); if (D.PN2_ON) P2.ensure(T); if (D.PN3_ON) P3.ensure(T); if (D.PN4_ON) P4.ensure(T); },
  month(s, r, notes, scenes) {
    const T = s.pioneer, g = grp(s), B = PN_BAL; T.mo = T.mo || { inc: 0, exp: 0 };
    if (!g?.made) { if (!g?.hb && s.t - (T.discT ?? -99) >= 6 && !scenes.some((x) => x.onChoose === "pn_disc")) scenes.push(discScene(s));   else if (g?.hb) notes.push("취미 개척: 보드에서 이름을 짓고 방식을 골라요."); const p0 = T.mo.inc - T.mo.exp; T.mo = { inc: 0, exp: 0 }; T.meetM = 0; T.hist.push(p0); if (T.hist.length > 24) T.hist.shift(); return p0; }
    if (P5.solo(s)) return P5.month(s, r, notes, scenes);  
    P5.teachMonth(s, notes);  
    const H = hobOf(g), W = wayOf(g), G = stageOf(s), P = pi(s);
     
    const conv = g._conv || 0, keep = clamp(B.keep * (W.p.keep || 1) * fitK(g, H) + (g._keep || 0) + B.up.keep * upN(s, "way") + (tk3(s, "keep") - 1), 0.1, 0.95), stay = Math.round(conv * keep * r.range(0.8, 1.2));
    const miss = (D.PN2_ON ? P2.missOf(s, 0, Math.max(0, B.meets - T.meetM)) : Math.max(0, B.meets - T.meetM)) / B.meets, bore = Math.max(0, (T.ops || []).length - 2) * B.op.bore + (G >= 2 && s.t - (T.upT ?? T.t0 ?? s.t) > B.op.idle && upLeft(s) ? B.op.idleC : 0), churnR = (B.churn + B.miss * miss + B.feeChurn * (g.fi || 0) + bore) * (W.m.churn || 1) * (1 - B.up.churn * upN(s, "way")) / (W.p.keep || 1), out = Math.round(g.fans * churnR * r.range(0.6, 1.4));
    const f0 = g.fans; g.fans = Math.max(0, g.fans + stay - out); T.peakFans = Math.max(T.peakFans, g.fans);
    g.fresh = Math.round(g.fresh * B.freshCarry + g.fans * B.wom * W.p.grow * W.m.grow * (1 + T.fame / 40) * boomK(s) * winterOff(s, g) * (D.PN2_ON ? P2.womK(s, 0) : 1));
    g._conv = 0; delete g._keep;
     
    if (G >= 2) { const v = g.fans * B.goods * (H.kit || 1) * oldK(s) * P; book(s, "inc", MN.goods, v); }
    if (G >= 3) T.Q = Math.min(40, T.Q * B.Q.carry + (B.Q.base + T.fame * B.Q.fm + g.fans * B.Q.fans) * W.p.cls * (H.cls || 1) ** 0.5 * (1 + B.up.Q * upN(s, "show")) * boomK(s) * winterOff(s, g) * (isOld(s) && atCo(s) ? 0.8 : 1) * (s.fullJob === "pioneer" ? B.full.Q : 1) * tk3(s, "sat") * (D.PN4_ON ? P4.qK(s) : 1) * r.range(0.8, 1.2));  
    if (G >= 4 || (G >= 3 && T.dev.kitline)) { const v = T.fame * B.kit.per * (H.kit || 1) * (W.p.kit || 1) * (T.dev.kitline ? B.kit.m : 1) * boomK(s) * oldK(s) * coK(s) * tk3(s, "kit") * (D.PN4_ON ? P4.kitK(s) : 1) * P; book(s, "inc", MN.kit, v); }  
    if (G >= 4) T.wsQ = Math.min(2, T.wsQ + T.fame / 100 * B.ws.p * (H.biz || 1) * W.p.biz * (isOld(s) && atCo(s) ? 0.7 : 1) * (D.PN4_ON ? P4.wsK(s) : 1));  
    if (G >= 5) { const adv = Math.max(0, Math.round((T.fame - B.adv.from) / 10)) * B.adv.per * (H.biz || 1) * oldK(s) * P, med = Math.min(T.media, B.media.cap) ** 0.5 * T.fame / 100 * B.media.x * (H.vid || 1) * (W.w.vid || 1) * oldK(s) * P, roy = T.bookOut ? T.fame * B.book.roy * oldK(s) * P : 0; book(s, "inc", MN.media, adv + med + roy); }
    if (T.dev.room) book(s, "exp", MN.rent, DEV.room.rent * P);
     
    T.fame = clamp(T.fame - T.fame * B.fmDecay * (H.fade ? 1.6 : H.steady ? 0.5 : 1) * (D.PN4_ON ? P4.decK(s) : 1), 0, 100);  
    if (D.PN2_ON) P2.month(s, r, notes, scenes);
    if (D.PN4_ON) P4.month(s, r, notes, scenes);  
    if (D.PN3_ON) P3.month(s, r, notes, scenes);    
    stageTick(s, notes, scenes); P5.teachEnd(s, notes);
    GU.month(s, "pioneer", notes, scenes, T.months);  
    if ((T.g || 0) >= 3 && g.fans >= PN_MG3.fans && s.t - (+s.mgp?.once?.pioneer3 || -99) >= PN_MG3.gap && u01(`${s.seed}:${s.ng?.n || 1}:pn3:${s.t}`) < PN_MG3.p) mg3(s, 0);  
    const profit = Math.round((T.mo.inc - T.mo.exp) * 10) / 10; T.cum += profit; T.months++;
    T.last = { fans: g.fans, inN: stay, outN: out, meets: T.meetM, rev: Math.round(T.mo.inc), cost: Math.round(T.mo.exp), profit: Math.round(profit), Q: Math.floor(T.Q), wsQ: Math.floor(T.wsQ) };
    if (T.meetM < B.meets && T.months >= 2) notes.push(`취미 개척: 이번 달 모임을 ${B.meets - T.meetM}번 못 열었어요. ${g._vc ? `부모임장이 ${g._vc}번 대신 열었어요.` : "사람이 흩어져요."}`); delete g._vc;  
    if (profit <= 5 && T.months <= 30 && g.fans >= 3 && T.months % 3 === 0) notes.push(`취미 개척: 이번 달 남은 돈 ${won(Math.max(0, Math.round(profit)))} · 대신 ${r.pick(["처음 온 사람이 다음 달에 친구를 데려온대요", "단톡방이 밤늦게까지 시끄러웠어요", "모임 사진이 누군가의 프로필 사진이 됐어요", "\"이번 주도 해요?\"라는 말을 세 번 들었어요"])}`);
    if (isOld(s) && atCo(s) && !s.co?.move && G >= 3 && s.t - T.goT >= GO.gap && s.cash + (s.invest || 0) >= monthlySpend(s) * GO.emer && !scenes.some((x) => x.kind === "event")) scenes.push(goScene(s));
    else if (g.fans >= 3 && !(D.PN3_ON && T.fromCl && !T.x3?.f3 && s.t - (g.t0 ?? -99) < 6)   && s.t - T.evT >= B.ev.gap && r.chance(B.ev.p + (D.PN2_ON ? P2.P2B.evAdd : 0)) && !scenes.some((x) => x.kind === "event")) { T.evT = s.t; scenes.push(ev(s, r)); }
    if (!isOld(s) && P5.earlyDue(s) && !scenes.some((x) => x.kind === "event")) scenes.push(P5.earlyScene(s));  
    if (T.meetM >= 2 && g.fans >= 3 && r.chance(B.op.p)) { const o = addOp(s, r); if (o) notes.push(`취미 개척: 의견 카드 · ${o.who}: "${o.tx}"`); }
    if ((T.ops || []).length >= 3 && T.months % 3 === 0 && rare(s, "ops", 12)) notes.push(`취미 개척: 반영 안 한 의견이 ${T.ops.length}장. 회원들이 조금 지루해해요.`);
    { const k = T.moK || {}; T.pas = s.fullJob === "pioneer" && devN(s) >= PASV.dev ? Math.round((k[MN.kit] || 0) + (k[MN.media] || 0) + (k[MN.cls] || 0) * PASV.cls + (k[MN.fee] || 0) * PASV.fee) : 0; T.moK = {}; }
    T.meetM = 0; T.mo = { inc: 0, exp: 0 };
    T.hist.push(profit); if (T.hist.length > 24) T.hist.shift();
    if (f0 < 3 && g.fans >= 3) log(s, `「${g.nm}」에 고정 멤버가 세 명 생겼다.`, "work");
    return profit;
  },
  value: (s) => (s.pioneer?.dev?.room?.dep || 0),
  passive: (s) => (s.sj?.active?.includes("pioneer") ? s.pioneer?.pas || 0 : 0),  
  todos(s) { const T = s.pioneer, g = grp(s), t = []; if (!g?.hb) t.push({ lv: 1, text: "취미 개척: 무엇을 개척할지 고르기", at: "pn_find" }); else if (P5.needWay(s)) P5.todos(s, t); else if (!g.made) t.push({ lv: 1, text: P5.solo(s) ? "취미 개척: 이름 짓기" : "취미 개척: 이름 짓고 방식 고르기", at: ["[data-pnmake]", `[data-pn2tab="0"]`] }); else if (P5.solo(s)) P5.todos(s, t); else { P5.todos(s, t); if (T.meetM < PN_BAL.meets) t.push({ lv: T.meetM === 0 ? 2 : 1, text: `취미 개척: 이번 달 모임 ${T.meetM}/${PN_BAL.meets}`, at: [`[data-act="pn_meet"]:not([data-arg="1"])`, `[data-pn2tab="0"]`] }); if (T.rcT !== s.t && (g.fans < 30 || T.g < 3)) t.push({ lv: 0, text: "취미 개척: 이번 달 모집 카드", at: [`[data-act="pn_recruit"]:not([data-arg="1"])`, `[data-pn2tab="0"]`] }); if (T.g >= 3 && T.Q >= 3) t.push({ lv: 1, text: `취미 개척: 클래스 문의 ${Math.floor(T.Q)}명`, at: [`[data-act="pn_class"]`, `[data-pn2tab="0"]`] }); } if (D.PN2_ON && g?.made && !P5.solo(s)) P2.todos(s, t); return t; },
  stopWhy: () => null,
  stopNote: (s) => [s.pioneer?.dev?.room ? "전용 작업실은 빼고 보증금을 돌려받아요." : "", s.sj?.dum?.k === "pioneer" && D.SLOT15_ON && !s.sj.u2 ? "취미 모임에서 이어받은 자리라, 접으면 바로 다시 열 수 없어요." : ""].filter(Boolean).join(" "),  
  onStop(s) { const T = s.pioneer; if (!T) return ""; const d = T.dev?.room?.dep || 0; if (d) { s.cash += d; addMoney(s, "inc", "취미 개척 작업실 보증금", d); } T.dev = {}; return d ? `작업실 보증금 +${won(d)}` : ""; },
  migrate(s, T) { if (!T.v) T.v = 1; if (!Array.isArray(T.groups) || !T.groups.length) T.groups = [G0()]; T.hist = T.hist || []; T.dev = T.dev || {}; T.rcN = T.rcN || {}; T.mo = T.mo || { inc: 0, exp: 0 }; T.up = T.up || {}; T.ops = T.ops || []; if (D.PN2_ON) P2.ensure(T); if (D.PN3_ON) P3.ensure(T); if (D.PN4_ON) P4.ensure(T); P5.ensure(s); },
  milestones: [
    ...(D.PN4_ON ? [] : [ 
    { key: "pn_p3", title: "첫 세 명", test: (s) => !D.PN3_ON && (s.pioneer?.groups?.[0]?.fans || 0) >= 3,   lines: (s) => [`「${s?.pioneer?.groups?.[0]?.nm || "내 모임"}」에 고정으로 오는 사람이 셋이 됐다.`, "의자 셋, 컵 셋. 처음으로 단톡방이 생겼다."] }]),
    { key: "pn_p10", title: "열 명", test: (s) => !P5.solo(s) && (s.pioneer?.groups?.[0]?.fans || 0) >= 10, lines: () => ["모임 날 자리가 모자라 바닥에 앉은 사람이 생겼다.", "\"여기 원래 이렇게 사람 많아요?\" 원래는 없었다."] },
    { key: "pn_p30", title: "서른 명", test: (s) => !P5.solo(s) && (s.pioneer?.groups?.[0]?.fans || 0) >= 30, lines: () => ["단톡방 이름 옆 숫자가 30.", "모르는 사람이 내 취미를 남에게 설명하는 걸 들었다. 반은 틀렸다. 그래도 좋았다."] },
    { key: "pn_p100", title: "백 명", test: (s) => !P5.solo(s) && (s.pioneer?.groups?.[0]?.fans || 0) >= 100, lines: (s) => [`${jo(`「${s?.pioneer?.groups?.[0]?.nm || "내 모임"}」`, "을", "를")} 하는 사람이 백 명을 넘었다.`, "이제 이건 내 취미가 아니라 우리 취미다."] },
    ...(D.PN4_ON ? [...X4.MILES, ...X4.ENDS] : []), ...(D.PNW_ON ? [...X5.MILES5, ...X5.ENDS5] : []),    
  ],
  ...(D.PN4_ON ? { perks: X4.PERKS, perkCine: X4.PERK_CINE, traits: X4.TRAITS, spots: X4.SPOTS, mg: { pn_class: "talk" }, slot: (s) => P4.slotOk(s) } : {}),  
  synergy: [
    { id: "pn_late", kind: "bad", n: "주 1회 모임 × 회사", need: "취미 개척 + 회사 다니는 중", desc: "매주 저녁을 비워야 해요: 한 달 행동력 4", test: (s) => !!s.sj?.active?.includes("pioneer") && !(s.co.quit || s.co.fired) && !P5.solo(s) },
    ...(D.PN4_ON ? X4.SYNERGY : []), ...(D.PNW_ON ? X5.SYN5 : []),  
  ],
  info: { inc: "처음엔 거의 안 남는다 · 이름이 나면 클래스·키트·워크숍", hours: "주 1회 저녁 + 연습" },
};
 
export function botFind(s, path) { if (path === "old") { const o = oldCards(s)[0]; if (o) return "old:" + o; } return cards(s)[0]; }
export function botMake(s, seed) { const g = grp(s), H = hobOf(g), ks = (o) => Object.keys(o), p = (L, i) => L[(seed * 7 + i * 3) % L.length]; const like = H?.like && seed % 2 === 0; return like ? `${H.like.w}|${H.like.p}|${H.like.m}|${cutName(H)}` : `${p(ks(WAYS.w.L), 1)}|${p(ks(WAYS.p.L), 2)}|${p(ks(WAYS.m.L), 3)}|${cutName(H || "새 취미")}`; }
export const P5X = P5;  
export function botPick(s, sc, mode) { if (sc.onChoose === "pn_way") return Math.max(0, (sc.pnW || []).indexOf(P5.botWay(s, typeof globalThis.__pnSeed === "number" ? globalThis.__pnSeed : undefined))); if (sc.onChoose === "pn_way2") return (typeof process !== "undefined" && process.env?.PNW2 === "1") ? 0 : (sc.choices.length - 1); if (D.PN4_ON && sc.onChoose === "pn_mix") return P4.botPick(s, sc);   if (D.PN3_ON) { const k = P3.botPick(s, sc); if (k != null) return k; } if (D.PN2_ON) { const k = P2.botPick(s, sc); if (k != null) return k; } if (sc.onChoose === "pn_disc") { const L = sc.pnK || [], i = mode === "old" ? L.findIndex((k) => /^old:/.test(k)) : 0; return i >= 0 ? i : 0; } if (sc.onChoose === "pn_go") return mode === "full" ? 0 : 1; return null; }
 
export function demo(s, G, unlock, hk, wy) {
  const T = s.pioneer, g = T.groups[0]; if (!g.hb) pick(s, hk && (cards(s).includes(hk) || /^old:/.test(hk)) ? hk : cards(s)[0]);
  if (D.PNW_ON && wy && !T.wy) P5.demo(s, wy, 0); if (G <= 0) return null; if (!T.wy) P5.demo(s, "teach", 0); if (!g.made) make(s, `${(hobOf(g).like || { w: "cafe" }).w || "cafe"}|${(hobOf(g).like || {}).p || "work"}|${(hobOf(g).like || {}).m || "play"}|${cutName(hobOf(g))}`);
  const P = [null, { sk: 12, fm: 4, fans: 4, meets: 6, studs: 0 }, { sk: 38, fm: 14, fans: 18, meets: 30, studs: 0 }, { sk: 56, fm: 32, fans: 46, meets: 70, studs: 120 }, { sk: 76, fm: 58, fans: 90, meets: 140, studs: 420 }, { sk: 93, fm: 86, fans: 160, meets: 240, studs: 900 }][Math.min(5, G)];
  Object.assign(T, { skill: P.sk, fame: P.fm, studs: P.studs, Q: G >= 3 ? 8 : 0, wsQ: G >= 4 ? 1 : 0, months: G * 14, meetM: 1 }); Object.assign(g, { fans: P.fans, meets: P.meets, fresh: 3 }); T.up = Object.fromEntries(Object.keys(treeOf(s)).map((b, i) => [b, Math.max(0, Math.min(3, G - 1 - (i === 2 ? 1 : 0) + (i === 0 ? 1 : 0)))]).filter((x) => x[1] > 0)); T.ops = []; for (const b of Object.keys(treeOf(s))) addOp(s, null, b); T.upT = s.t;
  T.last = { fans: P.fans, inN: 2, outN: 1, meets: 4, rev: [0, 14, 60, 180, 420, 760][G], cost: [0, 10, 30, 60, 120, 180][G], profit: [0, 4, 30, 120, 300, 580][G], Q: Math.floor(T.Q), wsQ: T.wsQ };
  T.hist = Array.from({ length: 12 }, (_, i) => Math.round(T.last.profit * (0.7 + i * 0.03)));
  T.g = G; if (D.PNW_ON && T.wy) P5.demo(s, T.wy.k, G); T.stg = { sg: unlock ? G - 1 : G, sn: unlock ? G - 1 : G };
  if (!unlock) return null; T.stg.sg = G; const sc = []; stageTick(s, [], sc); return sc[0] || null;
}

 
 
 
export const PN_MG3 = { p: 0.05, gap: 30, fans: 20, fans2: 2, fame: 2 };  
const u01 = (str) => { let h = hashStr(str); h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const fmL = (x) => (Math.round(x * 10) / 10 >= 0.1 ? `이름값 +${Math.round(x * 10) / 10}` : "이름값이 조금 올랐어요");
function mg3(s, n) {
  const T = s.pioneer, g = grp(s); if (!T || !g?.made) return;
  const who = (T.mem || []).filter((m) => m && m.nm && !m.gone).slice(-6).map((m) => m.nm);
  MGP.event(s, "pioneer3", { job: "pioneer", g: n, hob: g.old ? "" : g.hb || "", nm: g.nm || "", who }, s.t);
}
 
const rwOf = (s, d) => { const L = GU.pack("pioneer", "rulebook"), T = s.pioneer; if (!L?.length) return null; if (d.rw == null) { d.rw = T?.rwN || 0; if (T) T.rwN = d.rw + 1; } return d.rw ? L[(d.rw - 1) % L.length] : null; };  
const rbOf = (s, d) => { if (d.rb == null) { const T = s.pioneer; d.rb = Math.min(2, T?.rbN || 0); if (T) T.rbN = (T.rbN || 0) + 1; } return RB[d.rb]; };
const RB = [
  { t: "첫 공식 규칙서", x: (nm) => `${nm} 하면 내 이름이 나온다. 따라 하는 모임도 하나둘 생긴다. 원조라면 규칙서가 있어야 한다는 말이 나왔다. 회원들이 넣고 싶은 규칙을 한 장씩 써 왔다.` },
  { t: "규칙서 두 번째 판", x: (nm) => `첫 규칙서는 접힌 자리가 닳아서 두 줄이 안 읽힌다. 하필 제일 많이 싸우는 두 줄이다. ${nm} 회원들이 새 종이를 들고 왔다. 지난번에 떨어진 규칙을 이름만 바꿔 다시 낸 사람도 있다.` },
  { t: "규칙서 세 번째 판", x: (nm) => `모르는 동네의 모임에서 규칙서를 한 부 보내 달란다. 받아 보니 ${nm} 규칙서를 베낀 것에 빨간 줄이 잔뜩 그어져 있다. 고친 데가 우리 것보다 나은 줄도 있다. 회원들이 분해하며 새 규칙을 써 왔다.` },
];
 
const rbAll = (s) => { const L = GU.pack("pioneer", "rbAll") || ["받은 규칙을 다 붙였다. 벽이 종이로 빽빽해졌다. 다들 한 번씩 읽고 지나갔다."], T = s.pioneer || {}; return L[((T.rbN || 0) + (T.rwN || 0) + hashN(`${s.seed}:rbAll`)) % L.length]; };
MGP.reg("pioneer3", {
  job: "pioneer", kind: "ev", stat: "talk", tag: "규칙서", name: () => "원조 규칙서",
  head: (s, d) => (d.g ? `${GR[d.g] || "다음 등급"}가 된 달, 규칙서를 만든다` : "모임이 커져 규칙서를 다시 쓴다"),
  sub: (s, d) => `「${d.nm || "내 모임"}」 회원들이 넣고 싶은 규칙을 한 장씩 들고 왔다.`,
  gain: "재미·안심·새 얼굴을 다 맞추면 사람이 붙어요. 못 맞춰도 지금보다 나빠지지 않아요. 건너뛰면 보통 결과예요.",
  ctx: (s, d) => ({ hob: d.hob || "", nm: d.nm || "", who: d.who || [] }),
  scene: (s, d) => ({ title: d.g ? rbOf(s, d).t : rwOf(s, d)?.t || "규칙서를 다시 쓰는 날", bg: "studio",
    text: d.g ? rbOf(s, d).x(`「${d.nm || "내 모임"}」`) : rwOf(s, d) ? GU.slot(rwOf(s, d).x, { 모임: `「${d.nm || "내 모임"}」` }) : `「${d.nm || "내 모임"}」 회원이 늘었다. 처음 정한 규칙이 안 맞는다는 말이 나온다. 회원들이 새 규칙을 한 장씩 써 왔다.`,
    yes: "한 장씩 읽고 넣을지 정한다", no: "다 넣어 둔다", noText: rbAll(s) }),
  great(s, d, L) { const T = s.pioneer, g = grp(s); if (!T || !g?.made) return; g.fans += PN_MG3.fans2; L.push(`모이는 사람 +${PN_MG3.fans2}`, fmL(addFame(s, PN_MG3.fame))); },
  good(s, d, L) { const g = grp(s); if (!g?.made) return; g.fans += 1; L.push("모이는 사람 +1"); },
  said: (s, d, t) => ({ great: "재미도, 안심도, 처음 온 사람 자리도 딱 맞는 규칙서가 됐다. 벽에 붙이자 다들 사진을 찍어 갔다.", good: "거의 맞는 규칙서가 됐다. 한 줄은 다음 달에 다시 보기로 했다.", mid: "규칙서는 붙였다. 몇 줄은 벌써 안 지켜진다.", fail: "규칙이 한쪽으로 쏠렸다. 회원 몇이 고개를 갸웃했다." })[t] || "",
  card: (s, d) => ({ title: "\"그 규칙서, 빌려 가도 돼요?\"", bg: "studio", text: `다른 동네에서 ${hobOf(grp(s))?.n || "같은 취미"} 모임을 차린 사람이 연락해 왔다. "「${d.nm || "그 모임"}」 규칙서 그대로 쓰고 싶어요. 출처는 꼭 적을게요."`,
    choices: [{ t: "규칙서를 공개하고 출처를 적게 한다 (다음 달 행동력 −1)", eff: { ap: -1 }, text: "규칙서 맨 아래에 '원조 「" + (d.nm || "내 모임") + "」' 한 줄을 적어 공개했다.", run: (s2) => { const g = grp(s2); if (!g?.made) return []; return [fmL(addFame(s2, PN_MG3.fame))]; } },
      { t: "우리 모임 안에서만 쓴다", eff: {}, text: "고맙다고만 답했다. 규칙서는 우리 벽에만 붙어 있다." }] }),
  ask: (s, d) => ({ title: "규칙이 안 맞는다는 회원", bg: "studio", text: "단톡방에 긴 글이 올라왔다. \"새 규칙 때문에 오기가 좀 어려워졌어요. 저만 그런가요?\" 답이 아직 없다.",
    choices: [{ t: "따로 만나 이야기를 듣는다 (멘탈 −1)", eff: { mental: -1 }, text: "커피 한 잔을 사고 한 시간을 들었다. 규칙 한 줄을 고치기로 했다." }, { t: "다음 모임에서 같이 정하자고 답한다", eff: {}, text: "\"다음 모임 때 다 같이 정해요.\" 좋아요가 몇 개 붙었다." }] }),
  news: "모임 규칙서를 처음으로 회원들과 같이 만들었다.",
  demo: (s) => { const g = grp(s); return { job: "pioneer", g: 3, hob: g && !g.old ? g.hb || "" : "", nm: g?.nm || "퇴근길 놀이터 퍼즐", who: (s.pioneer?.mem || []).slice(-6).map((m) => m.nm).filter(Boolean) }; },
});
export function rare(s, k, n) { const L = (s.pioneer.nl ||= {}); if (s.t - (L[k] ?? -99) < n) return false; L[k] = s.t; return true; }  
 
const THING = { vibe: "키보드", scent: "유리병", boulder: "초크통", bgmake: "주사위 통", zine: "스테이플러", brew: "주걱", impro: "소품 모자", plant: "분무기",
  run: "러닝화", climb: "초크통", book: "독서대", mentor: "만년필", photo: "사진기", wine: "와인잔", board: "주사위 통", cook: "앞치마", camp: "손전등", band: "악보집", travel: "배낭", tarot: "카드 주머니", flower: "꽃가위", soccer: "응원 머플러", code: "키보드", write: "만년필", lingo: "단어장" };
GU.use({ pnName: (s) => hobOf(grp(s))?.n || "이 취미", pnThing: (s) => THING[grp(s)?.hb] || "공책" });  
