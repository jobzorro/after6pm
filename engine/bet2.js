 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import * as M4 from "./mid40.js";
import * as BET from "./bet.js";
import { give, menT } from "./jobs/guest.js";
import { wxOf } from "./jobs/carwash.js";
import { hashStr } from "./rng.js";
const ENV = typeof process !== "undefined" ? process.env || {} : {};
export const on = () => !!D.BET2_ON;
export const JOBS = () => D.BET2_JOBS || [];
export const YB = { from: [39, 40.6], to: 43.5, yrs: 5, nw: 0.04, lo: 900, hi: 9000, small: 0.25, ap: 3, met: 1.2, hi2: 1.5, lo2: 0.4, again: 0.6, wMax: 5, wK: 0.04, flaw: 12, rest: 2, earn: 0.45, win: 1.4, near: 0.95, lose: 0.2,
  net: { on: -0.05, win: 0.08, near: 0.04, lose: -0.08, no: -0.06 }, apWin: 1, hrs: { on: 6, onS: 3, win: 0.65 }, aft: { gap: [2, 4], back: [3, 6], to: 49.3 }, last: { at: [45.6, 46.9], to: 48.4, gap: 10, net: 0.05, mo: 24 } };
if (ENV.YBX) Object.assign(YB, JSON.parse(ENV.YBX));

 
 
export const JB = {
  pr: { ic: "🗓️", n: "예식장", bg: "partyroom", lab: "예식장 대관", kind: "fill", dur: 8, k: 0.535, good: { star: 0.03, rev: 3 }, P: { b: [["평일 낮", 8], ["평일 밤", 9], ["금·토", 8], ["일요일", 5]], need: 18, times: 3, leak: 0.3, stk: 0.1 },
    go: { senior: { ic: "🔵", g: "pu_03", b: 0, v: 5, stk: 1, e: { hp: -6 } }, dol: { ic: "🎂", g: "pu_02", b: 3, v: 5, e: { hp: -9 } }, mc: { ic: "🎤", g: "pu_04", b: 2, v: 6, e: { mental: -6 } }, hike: { ic: "⛰️", g: "pu_05", b: 3, v: 4, stk: 1, e: { hp: -5, mental: -1 } }, band: { ic: "🎸", g: "pu_06", b: 2, v: 8, e: {}, j: { star: -0.03 } }, part: { ic: "🍞", g: "pu_01", b: 1, v: 6, e: { mental: -5 } }, dance: { ic: "🩰", b: 1, v: 5, stk: 1, e: { hp: -10 } }, ad: { ic: "🪧", b: 2, v: 6, e: {}, c: 0.07 }, send: { ic: "📞", b: -1, v: 6, e: {}, j: { star: -0.02, rev: -2 } } } },
  carwash: { ic: "🚍", n: "시범 계약", bg: "street", lab: "시범 계약", kind: "bases", dur: 8, k: 0.76, wx: 1, good: { sat: 4, cust: 1 }, P: { b: ["버스 차고지", "지하 주차장", "공항 앞"], out: [1, 0, 1], v: 30, slip: 6 },
    go: { a1: { ic: "🌙", b: 0, v: 1.25, e: { hp: -14 } }, a2: { ic: "🍲", g: "cu_05", b: 0, v: 1, e: { hp: -3 }, c: 0.05 }, a3: { ic: "🚌", g: "cu_01", b: 0, v: 1.05, e: { hp: -6, mental: -4 } }, b1: { ic: "🅿️", g: "cu_02", b: 1, v: 1, e: { hp: -8 } }, b2: { ic: "🧒", g: "cu_06", b: 1, v: 0.9, e: { mental: -6 }, j: { sat: 2 } }, b3: { ic: "🧴", b: 1, v: 1.15, e: { hp: -2 }, c: 0.06 }, c1: { ic: "🚗", g: "cu_03", b: 2, v: 1.05, e: { hp: -9 } }, c2: { ic: "📆", g: "cu_04", b: 2, v: 1, e: { mental: -3 }, c: 0.03 }, c3: { ic: "✈️", b: 2, v: 1.15, e: { eye: 7 }, out: { hp: -10 } } } },
  webnovel: { ic: "📚", n: "다음 작품", bg: "home", lab: "다음 작품", kind: "stock", dur: 9, k: 0.28, good: { read: 5, ret: 1 }, ap: 2, up: { win: 0.25, near: 0.14 }, pay: { win: 11, near: 6 }  , P: { start: 8, fall: 6, burn: 14, grow: 0.045, punk: 0.72, win: 130, near: 104, must: 5 },
    go: { cliff: { ic: "🧗", g: "wu_02", v: 11, r: 9, e: { mental: -6 } }, calm: { ic: "🛏️", g: "wu_04", v: 15, r: 0, e: { mental: 3, hp: -3 } }, fast: { ic: "🏃", g: "wu_03", v: 21, r: 2, e: { hp: -9 } }, side: { ic: "👥", g: "wu_06", v: 13, r: 6, e: { mental: -3 } }, fix: { ic: "🩹", g: "wu_01", v: 5, r: 10, e: { hp: -4 } }, fine: { ic: "🖋️", g: "wu_05", v: 8, r: 14, e: { mental: -9 } }, night: { ic: "☕", v: 28, r: -2, e: { hp: -16, mental: -3 } }, trip: { ic: "🚆", v: 14, r: 5, e: {}, c: 0.07 } } },
  insta: { ic: "💯", n: "백 일", bg: "home", lab: "백 일", kind: "streak", dur: 4, k: 0.395, sk: 0.5, hrs: 9, good: { fan: 4, real: 4 }, P: { start: 12, day: 25, near: 7 },
    go: { near: { ic: "💞", v: 25, e: { family: -6, mental: -2 } }, office: { ic: "🏢", v: 25, e: { eye: 9 }, out: { mental: -6 } }, first: { ic: "🥇", g: "iu_01", v: 21, e: { hp: -8 } }, bet: { ic: "🍜", g: "iu_04", v: 21, e: { hp: -3 }, c: 0.04 }, no: { ic: "🙅", g: "iu_02", v: 21, e: { mental: -7 } }, brush: { ic: "🖌️", g: "iu_03", v: 17, e: { hp: -3 }, j: { fan: 2 } }, dawn: { ic: "🌅", v: 28, e: { hp: -16 } }, table: { ic: "🍚", g: "iu_06", v: 17, e: { mental: 3 } }, old: { ic: "📷", v: 22, e: {}, j: { real: -4 } } } },
  cs: { ic: "🏭", n: "서른 명", bg: "consult", lab: "서른 명 맡기", kind: "bases", dur: 8, k: 0.72, good: { rev: 3, lead: 1 }, P: { b: ["스무 살 반", "마흔 살 반", "쉰 살 반"], v: 30, slip: 6 },
    go: { a1: { ic: "🌙", b: 0, v: 1.2, e: { hp: -13 } }, a2: { ic: "🎙️", g: "su_01", b: 0, v: 1, e: { mental: -6 } }, a3: { ic: "✉️", g: "su_04", b: 0, v: 1, e: { hp: -7 } }, b1: { ic: "👔", g: "su_06", b: 1, v: 1, e: { hp: -8 } }, b2: { ic: "🍎", g: "su_03", b: 1, v: 0.95, e: { mental: -4 }, j: { rev: 1 } }, b3: { ic: "☎️", b: 1, v: 1.15, e: { mental: -2 }, c: 0.05 }, c1: { ic: "📄", b: 2, v: 1.1, e: { hp: -11 } }, c2: { ic: "🎒", g: "su_05", b: 2, v: 1, e: { hp: -4, mental: -3 } }, c3: { ic: "💬", g: "su_02", b: 2, v: 1.05, e: { mental: -7 } } } },
  airbnb: { ic: "🏝️", n: "섬 빈집", bg: "ab_busan", lab: "섬 빈집 다섯 채", kind: "pair", dur: 8, k: 0.56, good: { star: 0.04, nb: 4 }, P: { a: "찬 밤", b: "마을 인심", b0: 55, leak: 0.22, drift: 4, need: 55, safe: 40, floor: 12, times: 3 },
    go: { ferry: { ic: "⛴️", v: 24, q: 0, e: { hp: -10 } }, chief: { ic: "🧅", v: 3, q: 20, e: { hp: -11 } }, feast: { ic: "🍲", v: 6, q: 26, e: { hp: -3 }, c: 0.07 }, photo: { ic: "📸", v: 27, q: -4, e: {}, c: 0.07 }, fish: { ic: "🎣", v: 33, q: -16, e: { hp: -4 } }, quiet: { ic: "🧳", v: 17, q: 5, e: { mental: -4 } }, trash: { ic: "🗑️", v: 4, q: 17, e: { hp: -8 } }, song: { ic: "🎶", v: 40, q: -26, e: {} }, kids: { ic: "🎏", v: 9, q: 14, e: { mental: -6 } } } },
  club: { ic: "🏕️", n: "운동장 하룻밤", bg: "camp", lab: "운동장 하룻밤", kind: "prep", dur: 6, k: 0.58, good: { sat: 5, mem: 2 }, up: { win: 0.18, near: 0.1 }, pay: { win: 2, near: 1.2 }, P: { b: ["사람", "자리", "먹을 것", "비 올 때"], line: 60, slip: 2, v: 34 },
    go: { call: { ic: "📛", g: "lu_01", b: 0, v: 1, e: { mental: -5 } }, copy: { ic: "🖨️", g: "lu_05", b: 0, v: 1, e: { hp: -7 } }, mow: { ic: "🌿", b: 1, v: 1.15, e: { hp: -13 } }, chair: { ic: "🪑", g: "lu_03", b: 1, v: 1, e: { hp: -3 }, c: 0.04 }, pot: { ic: "🍲", g: "lu_04", b: 2, v: 1, e: { hp: -8 } }, vote: { ic: "🙋", g: "lu_02", b: 2, v: 1, e: { mental: -7 } }, tent: { ic: "⛺", b: 3, v: 1.15, e: {}, c: 0.08 }, wet: { ic: "🌧️", g: "lu_06", b: 3, v: 1, e: { hp: -9 } }, shop: { ic: "🏪", b: 0, v: 1.1, e: { mental: -7 }, c: 0.02 } } },
  pioneer: { ic: "🏅", n: "원조", bg: "studio", lab: "원조 다툼", kind: "tug", dur: 7, k: 0.31, good: { fame: 2, skill: 2 }, up: { win: 0.14, near: 0.08 }, pay: { win: 1.6, near: 1 }, P: { me: "여기", you: "바닷가 도시", say: "원조 소리", x0: 42, push: 10, win: 84, near: 55, v: 17 },
    go: { foot: { ic: "📑", g: "nu_06", v: 1, e: { mental: -6 } }, watch: { ic: "⏱️", g: "nu_03", v: 1, e: { hp: -7 } }, elder: { ic: "🎙️", g: "nu_04", v: 1, e: { hp: -6 } }, box: { ic: "📦", g: "nu_01", v: 1, e: { hp: -3, mental: -3 } }, fail: { ic: "💥", g: "nu_02", v: 1, e: { mental: -5 } }, same: { ic: "🙌", g: "nu_05", v: 1, e: { hp: -8 } }, sign: { ic: "🪧", v: 1.2, e: {}, c: 0.08 }, attic: { ic: "📒", v: 1.15, e: { hp: -13 } }, visit: { ic: "🚌", v: 1.1, e: { mental: -4 }, c: 0.03 } } },
  tarot: { ic: "🃏", n: "타로", bg: "tarot", lab: "타로 이야기", kind: "none", good: { rep: 3 }, P: {} },  
  vibe: { ic: "📈", n: "몰린 앱", bg: "home", lab: "사람이 몰린 앱", kind: "pair", dur: 7, k: 0.66, good: { mental: 3 }, P: { a: "쓰는 사람", b: "앱 상태", b0: 55, leak: 0.2, drift: 6, need: 58, safe: 40, floor: 12, times: 3 },
    go: { night: { ic: "🌙", v: 3, q: 24, e: { hp: -14 } }, mail: { ic: "✉️", v: 13, q: 9, e: { mental: -7 } }, server: { ic: "🖥️", v: 6, q: 26, e: {}, c: 0.09 }, button: { ic: "🔘", v: 27, q: -10, e: { hp: -6 } }, talk: { ic: "🎙️", v: 28, q: -3, e: { mental: -8 } }, cut: { ic: "✂️", v: -5, q: 27, e: { mental: -3 } }, ten: { ic: "🔟", v: 8, q: 16, e: { hp: -8 } }, invite: { ic: "🎟️", v: 38, q: -24, e: {} }, still: { ic: "☕", v: 6, q: 9, e: { mental: 4 } } } },
  ucafe: { ic: "☕", n: "바로 옆 가게", bg: "ucafe", lab: "바로 옆 가게", kind: "tug", dur: 7, k: 0.335, good: { star: 0.04, buzz: 6 }, up: { win: 0.26, near: 0.15 }, pay: { win: 2.4, near: 1.3 }, P: { me: "우리 가게", you: "옆 가게", say: "손님 줄", x0: 42, push: 10, win: 84, near: 55, v: 17 },
    go: { morn: { ic: "🌅", v: 1.15, e: {}, c: 0.06 }, corner: { ic: "🧹", g: "uu_05", v: 1, e: { hp: -8 } }, three: { ic: "💬", g: "uu_02", v: 1, e: { mental: -5 } }, exam: { ic: "📝", g: "uu_04", v: 1, e: { hp: -5, mental: -2 } }, paper: { ic: "📰", g: "uu_03", v: 0.95, e: { hp: -3 } }, knock: { ic: "🚪", g: "uu_01", v: 1, e: { mental: -4 } }, again: { ic: "🙋", g: "uu_06", v: 1, e: { hp: -4, mental: -2 } }, bean: { ic: "🫘", v: 1.2, e: {}, c: 0.08 }, light: { ic: "💡", v: 1.15, e: { hp: -13 } } } },
  tutoring: { ic: "🎓", n: "여섯 명", bg: "home", lab: "시험 앞 여섯 명", kind: "prep", dur: 7, k: 0.77, open: [4, 5], endCal: 11, good: { sat: 5, par: 4 }, up: { win: 0.16, near: 0.09 }, pay: { win: 1.8, near: 1.1 }, P: { b: ["국어", "영어", "수학", "마음"], line: 60, slip: 3, v: 32 },
    go: { night: { ic: "🌙", b: 2, v: 1.15, e: { hp: -13 } }, parrot: { ic: "🦜", g: "ru_01", b: 0, v: 1, e: { mental: -5 } }, plate: { ic: "🍎", g: "ru_02", b: 3, v: 1, e: { mental: -3, hp: -2 } }, ship: { ic: "🚢", g: "ru_03", b: 1, v: 1, e: { hp: -6 } }, hand: { ic: "✋", g: "ru_04", b: 2, v: 1, e: { hp: -7 } }, good: { ic: "❓", g: "ru_05", b: 0, v: 1, e: { mental: -6 } }, rest: { ic: "🛣️", g: "ru_06", b: 3, v: 1, e: { hp: -5 } }, mock: { ic: "📝", b: 1, v: 1.1, e: {}, c: 0.06 }, wake: { ic: "⏰", b: 1, v: 1.15, e: { hp: -11, mental: -2 } } } },
  buying: { ic: "🚢", n: "컨테이너", bg: "fleamkt", lab: "컨테이너 하나", kind: "sell", dur: 7, k: 0.325, good: { mental: 3 }, P: { L: 60, drop: 0.05, hold: 0.008, win: 1.1, near: 0.9, top: 1.75 },
    go: { fair: { ic: "⛺", v: 9, f: 1.05, e: { hp: -9 } }, live: { ic: "📱", v: 13, f: 0.92, e: { mental: -8 } }, bulk: { ic: "🚛", v: 20, f: 0.62, e: {} }, set: { ic: "🎁", v: 10, f: 1, e: { hp: -7 } }, mend: { ic: "🔧", v: 6, f: 1.35, e: { hp: -8, mental: -2 } }, school: { ic: "🏫", v: 14, f: 0.85, e: { eye: 7 }, out: { hp: -9 } }, old: { ic: "✉️", v: 8, f: 1.15, e: { mental: -5 } }, photo: { ic: "📸", v: 9, f: 1.2, e: {}, c: 0.05 }, shelf: { ic: "🗄️", v: 11, f: 0.95, e: {}, c: 0.02 } } },
  petsit: { ic: "🐾", n: "열흘 연휴", bg: "kids", lab: "열흘 연휴 맡기", kind: "pair", dur: 7, k: 0.455, good: { trust: 4, star: 0.03 }, P: { a: "찬 자리", b: "아이들 잠", b0: 60, leak: 0.2, drift: 4, need: 56, safe: 40, floor: 12, times: 3 },
    go: { boss: { ic: "🐕", g: "du_01", v: 24, q: -6, e: { hp: -7 } }, bell: { ic: "🔔", g: "du_02", v: 20, q: -3, e: { mental: -5 } }, bolt: { ic: "⚡", g: "du_03", v: 27, q: -13, e: { hp: -9 } }, leaf: { ic: "🥬", g: "du_04", v: 14, q: 8, e: { hp: -5 } }, big: { ic: "🔍", g: "du_05", v: 13, q: 9, e: { mental: -4 } }, lizard: { ic: "🦎", g: "du_06", v: 17, q: 3, e: { mental: -6 } }, night: { ic: "🌙", v: 5, q: 25, e: { hp: -14 } }, wall: { ic: "🧱", v: 6, q: 24, e: {}, c: 0.08 }, flyer: { ic: "🪧", v: 30, q: -16, e: { hp: -3 } } } },
  chicken: { ic: "🍗", n: "건너편과 한여름", bg: "ch_area1", lab: "건너편과 한여름", kind: "tug", dur: 7, k: 0.325, good: { star: 0.04, buzz: 5 }, P: { me: "우리 가게", you: "건너편 가게", say: "손님 줄", x0: 42, push: 10, win: 84, near: 55, v: 17 },
    go: { voice: { ic: "📣", g: "ku_01", v: 1, e: { mental: -4 } }, legs: { ic: "🍗", g: "ku_02", v: 1, e: { hp: -4 }, c: 0.03 }, right: { ic: "🛵", g: "ku_03", v: 1, e: { hp: -7 } }, flower: { ic: "💐", g: "ku_04", v: 0.95, e: { hp: -3 } }, smell: { ic: "👃", g: "ku_05", v: 1, e: { mental: -5 } }, sixty: { ic: "🎂", g: "ku_06", v: 1, e: { hp: -8 } }, robot: { ic: "🤖", g: "ku_07", v: 1, e: { mental: -4 }, c: 0.02 }, half: { ic: "🏷️", v: 1.25, e: {}, c: 0.08 }, dawn: { ic: "🔥", v: 1.15, e: { hp: -14 } } } },
};
if (ENV.JBX) { const o = JSON.parse(ENV.JBX); for (const j in o) { const { P, ...r } = o[j]; Object.assign(JB[j], r); if (P) Object.assign(JB[j].P, P); } }

var X; X ??= { eff: () => [], won: (v) => v + "만", nw: () => 0, log: () => {}, money: () => {}, eyeM: () => 1, leave: () => false, met: () => {}, alive: () => true, run: () => true };
export function use(o) { X = { ...X, ...o }; }  
export const TXT = (j) => GEN.BET2?.[j] || null;
const hn = (x) => hashStr(String(x)) >>> 0, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), pi = (s) => s.pi || 1, r1 = (v) => Math.round(v * 10) / 10;
const rng = (s, k, a, b) => a + (hn(`${s.seed}|yb|${k}`) % (b - a + 1)), pick = (s, k, L) => (L?.length ? L[hn(`${s.seed}|yb|${k}`) % L.length] : null), u01 = (s, k) => (hn(`${s.seed}|yb|${k}`) % 10001) / 10000;
const ageAt = (s, d = 0) => (s.startAge ?? 27) + (s.t + d) / 12, doing = (s, j) => !!s.sj?.active?.includes(j), out = (s) => !!(s.co?.quit || s.co?.fired) || X.leave(s);
const Y = (s) => s?.yb?.y || null, LS = (s) => s?.yb?.l || null;
export const live = (s, j) => { const g = on() && Y(s); return !!g && g.ph === "on" && (!j || g.j === j); };
export const wonJ = (s, j) => { const g = on() && Y(s); return !!g && (!j || g.j === j) && (g.ph === "win" || g.ph === "near"); };
const flawed = (s, g) => ((g.ph === "lose" && !g.fr) || g.ph === "no" ? s.t - g.te < YB.flaw : false);
const half = (g) => (g.how === "small" ? 0.5 : 1);

 
export function netCut(s, j) { if (!on() || !s?.yb) return 0; const g = Y(s), l = LS(s); let v = 0; if (g?.j === j) v += (g.ph === "on" ? YB.net.on : wonJ(s, j) ? JB[j].up?.[g.ph] ?? YB.net[g.ph]   : flawed(s, g) ? YB.net[g.ph] : 0) * half(g); if (l?.j === j && l.ph === "end" && s.t - l.te < YB.last.mo && l.got.length >= 3) v += YB.last.net; return v; }  
export const apOf = (s) => (on() && Y(s) && wonJ(s, Y(s).j) && doing(s, Y(s).j) && Y(s).how !== "small" ? YB.apWin : 0);
export const hours = (s, k) => { const g = on() && Y(s); if (!g || g.j !== k) return null; return g.ph === "on" ? { add: g.how === "small" ? YB.hrs.onS : JB[k].hrs || YB.hrs.on, mul: 1 } : wonJ(s, k) ? { add: 0, mul: YB.hrs.win } : null; };
export const LABS = () => Object.keys(JB).map((j) => JB[j].lab);
 
export function offset(s, M) { const g = Y(s); if (!on() || !g || !g.st) return 0; const v = (M?.inc?.[JB[g.j].lab] || 0) - (M?.exp?.[JB[g.j].lab] || 0); if (v < 0 && g.ph === "on") { g.tc = (g.tc || 0) - v; return -v; } const u = Math.min(g.tc || 0, Math.max(0, v)); g.tc = (g.tc || 0) - u; return -u; }
export const side = (M) => LABS().reduce((a, l) => a + (M?.inc?.[l] || 0) - (M?.exp?.[l] || 0), 0);
export const due = (s) => {  
  if (!on() || !s?.sj) return false; const g = Y(s); if (!g) return !!canOpen(s) && !(s.yb?.dw != null && s.t > s.yb.dw);
  if (LS(s)?.ph === "on") return true; if (g.ph !== "on" || s.t === g.t0) return false; return s.t - g.t0 >= g.dur || (g.tr != null && s.t + 1 >= g.tr) || (g.rv != null && s.t + 1 >= g.rv);
};

 
export const openAt = (s) => Math.round((YB.from[0] - (s.startAge ?? 27)) * 12) + rng(s, "at", 0, Math.round((YB.from[1] - YB.from[0]) * 12));
export const stakeOf = (s, j, how) => { const a = clamp(X.nw(s) * YB.nw, YB.lo, YB.hi) * (JB[j].sk || 1) * (how === "small" ? YB.small : 1); return Math.max(100, Math.round(a / 50) * 50); };
const canPay = (s, v) => s.cash + (s.invest || 0) >= v * 1.2;
const t0Of = (s, j) => s.sj?.rp?.[j]?.t0 ?? (j === "pioneer" ? s.sj?.rp?.club?.t0 ?? s.pioneer?.t0 ?? s.pioneer?.groups?.[0]?.t0 : undefined);  
const yrs = (s, j) => (s.t - (t0Of(s, j) ?? s.t)) / 12;
const tarotHas = (s) => BET.on() && (!!s.bet?.tarot || (doing(s, "tarot") && s.tarot?.lv >= 5 && s.s2g?.tarot?.in != null && ageAt(s) <= BET.BT.to));  
export function canOpen(s) {
  if (Y(s) || s.t < openAt(s) || ageAt(s) > YB.to || s.cal === 11 || s.cal === 12 || s.era?.pandemic || (s.lone?.st != null && s.t - s.lone.st < YB.rest) || tarotHas(s)) return null;
  const L = JOBS().filter((j) => JB[j] && TXT(j) && doing(s, j) && yrs(s, j) >= YB.yrs && X.alive(s, j) && X.run(s, j)).sort((a, b) => yrs(s, b) - yrs(s, a)); const j = L.find((x) => TXT(x).open); if (!j) return null;
  if (JB[j].open && !JB[j].open.includes(s.cal)) return null; return canPay(s, stakeOf(s, j, "small")) ? j : null;
}
const f = (s, g, t) => String(t || "").split("{돈}").join(X.won(g.st || 0)).split("{값}").join(X.won(g.cv || 0));
const sc = (s, g, x, k, extra = {}) => ({ kind: "event", tag: D.SIDEJOBS[g.j]?.n || "투잡", title: f(s, g, x.title), text: f(s, g, x.text), bg: x.bg || JB[g.j].bg, view: x.bg || JB[g.j].bg, noLead: true, _nofold: true, stem: "sj", id: `yb_${g.j}_${k}`, onChoose: "bet", yb: { j: g.j, k, ...(extra.o || {}) }, ...(extra.sc || {}), choices: x.c.map((c, i) => ({ t: f(s, g, c.t), text: f(s, g, c.r), eff: {}, ...(extra.ch ? extra.ch(i, c) : {}) })) });
const wk = (t, n) => (D.TIMEB_ON ? t.replace(/\)$/, ` · 주 ${n}시간)`) : t);
const YN = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟"];  
const ago = (x, s, g) => { const w = YN[clamp(Math.round((s.t - (g.te ?? g.t0)) / 12), 2, 8)] + " 해", r = (t) => String(t || "").split("여섯 해").join(w); x.text = r(x.text); for (const c of x.choices) { c.t = r(c.t); c.text = r(c.text); } return x; };
export function openSc(s, j) { const T = TXT(j); if (!T) return null; const st = [stakeOf(s, j, "big"), stakeOf(s, j, "small")]; return sc(s, { j, st: st[0] }, T.open, "open", { o: { st }, sc: { pace: "keep" }, ch: (i, c) => (i > 1 ? {} : { t: wk(f(s, { st: st[i] }, c.t), i ? YB.hrs.onS : JB[j].hrs || YB.hrs.on), text: f(s, { st: st[i] }, c.r), ...(canPay(s, st[i]) ? {} : { cost: st[i] }) }) }); }
function pay(s, g, v, L) { const need = v - Math.max(0, s.cash - 200); if (need > 0 && s.invest > 0) { const q = Math.min(s.invest, Math.ceil(need)); s.invest -= q; s.cash += q; s.invHold = 0;   L.push(`투자금에서 ${X.won(q)}을 뺐다`); } L.push(...X.eff(s, { cash: -Math.round(v), cashAs: JB[g.j].lab })); }
const earn = (s, g, v) => { v = Math.round(v); if (v > 0) { g.got += v; s.cash += v; X.money(s, v, JB[g.j].lab); } return v; };
function rep(s, j, o, m, L) { const q = {}; for (const [k, v] of Object.entries(o || {})) q[k] = k === "star" ? Math.round(v * m * 100) / 100 : Math.round(v * m) || Math.sign(v * m); if (q.mental) { L.push(...X.eff(s, { mental: q.mental })); delete q.mental; } if (Object.keys(q).length && X.alive(s, j)) try { give(s, j, q, L); } catch (e) { console.warn("[승부 평]", j, e); } }
function begin(s, o, i, L) {
  const how = i === 0 ? "big" : "small", J = JB[o.j], K = KIND[J.kind], dur = J.endCal ? ((J.endCal - s.cal + 12) % 12) || 12 : J.dur, g = (s.yb.y = { j: o.j, ph: "on", t0: s.t, how, st: o.st[i], dur, V: K.init(J.P, s), w: 0, us: {}, got: 0, mx: 0 });
  if (dur >= 6) { g.tr = s.t + rng(s, "tr", 2, 3); g.trk = pick(s, "trk", ["a", "b"]); g.rv = g.tr + rng(s, "rv", 1, 2); } else { g[u01(s, "tq") < 0.5 ? "tr" : "rv"] = s.t + 2; g.trk = pick(s, "trk", ["a", "b"]); }
  pay(s, g, g.st, L); L.push(K.goal(J.P, g)); X.log(s, `큰일을 시작했다: ${J.n}`);
}

 
const sum = (L) => L.reduce((a, b) => a + b, 0);
const KIND = {
  fill: { init: (P) => ({ b: P.b.map(() => 0), sk: P.b.map(() => 0), ok: 0 }), goal: (P, g) => `${P.need}칸 넘긴 달이 ${P.times}번이면 된다 · ${P.times - 1}번이면 아슬하게 넘어간다 · 많아야 ${g.dur + 1}달`,
    room: (P, g, q) => (q.b < 0 ? P.b.map((x, i) => [i, x[1] - g.V.b[i]]).sort((a, b) => b[1] - a[1])[0][0] : q.b),
    act(P, g, q, m, s, L) { const V = g.V, i = this.room(P, g, q), cap = P.b[i][1], n = Math.round(q.v * m), z = Math.min(n, Math.max(0, Math.round(cap - V.b[i]))); V.b[i] = Math.min(cap, V.b[i] + z); if (q.stk) V.sk[i] = Math.min(cap, V.sk[i] + z); L.push(`${P.b[i][0]} ${z}칸이 찼다${z < n ? " · 더는 자리가 없다" : ""}`); },
    say(P, g, q, m) { const i = this.room(P, g, q); return `${P.b[i][0]} ${Math.round(q.v * m)}칸 · 빈칸 ${Math.max(0, Math.round(P.b[i][1] - g.V.b[i]))}`; }, score(P, g, q, m) { const i = this.room(P, g, q); return Math.min(q.v * m, P.b[i][1] - g.V.b[i]) + (q.stk ? 1 : 0); },
    month(P, g, s, N) { const V = g.V; const T = Math.round(sum(V.b)); if (T >= P.need) { V.ok++; N.push(`달력이 ${T}칸 찼다. 월세를 넘긴 달이 ${V.ok}번째다`); } else N.push(`달력이 ${T}칸 찼다. 월세까지 ${P.need - T}칸 모자란다`); V.lastT = T; if (V.ok < P.times) V.b = V.b.map((x, i) => { const k = Math.min(V.sk[i], x); V.sk[i] = k * (1 - P.stk); return r1(V.sk[i] + (x - k) * (1 - P.leak)); }); },
    prog: (P, g) => (g.V.ok + Math.min(1, sum(g.V.b) / P.need) * 0.9) / (P.times + 0.9), end: (P, g, late) => (g.V.ok >= P.times ? "win" : late ? (g.V.ok === P.times - 1 ? "near" : "lose") : null),
    bump(P, g, x) { const V = g.V, i = x > 0 ? this.room(P, g, { b: -1 }) : V.b.indexOf(Math.max(...V.b)); V.b[i] = clamp(V.b[i] + x * 6, 0, P.b[i][1]); return `${P.b[i][0]} ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 6)}칸`; },
    view: (P, g) => ({ big: Math.round(sum(g.V.b)), of: `/ ${P.need}칸`, sub: `월세 넘긴 달 ${g.V.ok}/${P.times}`, cells: P.b.map((x, i) => ({ n: x[0], v: Math.round(g.V.b[i]), of: x[1] })) }) },
  bases: { init: (P) => ({ p: P.b.map(() => 0), at: -1 }), goal: (P, g) => `세 곳 모두 끝까지 채우면 된다 · 많아야 ${g.dur + 1}달 · 안 간 곳은 달마다 ${P.slip}%씩 빠진다 · 마지막 달에 한 곳만 남고 60%를 넘겼으면 아슬하게 넘어간다`,
    act(P, g, q, m, s, L) { const V = g.V, n = Math.round(P.v * q.v * m); V.p[q.b] = Math.min(100, V.p[q.b] + n); V.at = q.b; L.push(`${P.b[q.b]} +${n}%${V.p[q.b] >= 100 ? " · 도장을 받았다" : ""}`); }, say: (P, g, q, m) => `${P.b[q.b]} 보통 +${Math.round(P.v * q.v * m)}%`, score: (P, g, q, m) => Math.min(P.v * q.v * m, 100 - g.V.p[q.b]) + (g.V.p[q.b] > 60 ? 4 : 0),
    month(P, g, s, N) { const V = g.V; V.p = V.p.map((x, i) => (x >= 100 || i === V.at ? x : Math.max(0, x - P.slip))); V.at = -1; }, prog: (P, g) => sum(g.V.p) / (100 * P.b.length), end: (P, g, late) => { const n = g.V.p.filter((x) => x >= 100).length; return n === P.b.length ? "win" : late ? (n === P.b.length - 1 && Math.min(...g.V.p) >= 60 ? "near" : "lose") : null; },
    bump(P, g, x) { const V = g.V, L = V.p.map((v, i) => [v, i]).filter((q) => q[0] < 100).sort((a, b) => b[0] - a[0]), i = L[0]?.[1] ?? 0; V.p[i] = clamp(V.p[i] + x * 22, 0, 100); return `${P.b[i]} ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 22)}%`; }, view: (P, g) => ({ bars: P.b.map((n, i) => ({ n, v: Math.round(g.V.p[i]), ok: g.V.p[i] >= 100 })) }) },
  stock: { init: (P) => ({ st: P.start, rd: 100, op: null, punk: 0 }), goal: (P, g) => `여는 달은 내가 정한다. ${g.dur + 1}달째에 기다리는 독자가 ${P.win}% 넘게 남아 있으면 된다 · ${P.near}%면 아슬하게 넘어간다 · 쌓아 둔 화가 모자란 달은 휴재하고 독자가 ${Math.round((1 - P.punk) * 100)}% 떠난다`,
    act(P, g, q, m, s, L) { const V = g.V, n = Math.round(q.v * Math.sqrt(m) * (m > 1 ? Math.sqrt(m) : 1)), r = Math.round(q.r * (q.r > 0 ? m : 1)); V.st += n; V.rd = Math.max(20, V.rd + r); L.push(`쌓아 둔 화 +${n}`); if (r) L.push(`기다리는 독자 ${r > 0 ? "+" : "−"}${Math.abs(r)}%`); }, say: (P, g, q, m) => `쌓이는 화 ${Math.round(q.v * Math.sqrt(m) * (m > 1 ? Math.sqrt(m) : 1))}${q.r > 0 ? ` · 독자 +${Math.round(q.r * m)}%` : q.r < 0 ? ` · 독자 −${-q.r}%` : ""}`, score: (P, g, q, m) => { const V = g.V, low = V.op == null ? V.st < P.burn * 2.4 : V.st < P.burn * 1.2; return low ? q.v * m + q.r * 0.4 * m : q.r * m * 2 + q.v * m * 0.3; },
    month(P, g, s, N, T) { const V = g.V; if (V.op == null) { V.rd = Math.max(20, V.rd - P.fall); if (s.t - g.t0 >= g.dur - P.must + 1) this.open(P, g, s, N); } else { V.st -= P.burn; if (V.st < 0) { V.st = 0; V.punk++; V.rd *= P.punk; N.push(pick(s, "pk" + s.t, T.punk) || "이달은 휴재했다"); } else V.rd *= 1 + P.grow; } V.rd = r1(V.rd); },
    open(P, g, s, N) { g.V.op = s.t; N?.push?.("미루던 첫 화를 올렸다. 이제부터는 쌓아 둔 화로 버틴다"); }, prog: (P, g) => (g.V.op == null ? 0 : clamp(g.V.rd / P.win, 0, 1) * 0.8), end: (P, g, late) => (late ? (g.V.rd >= P.win ? "win" : g.V.rd >= P.near ? "near" : "lose") : null),
    bump(P, g, x) { const V = g.V; if (x < 0) { V.rd = Math.max(20, r1(V.rd + x * 12)); return `독자 −${Math.round(-x * 12)}%`; } V.st += Math.round(x * 12); return `쌓아 둔 화 +${Math.round(x * 12)}`; }, view: (P, g) => ({ big: Math.max(0, Math.round(g.V.st)), of: "화", sub: g.V.op == null ? "아직 안 열었다" : `연 지 ${g._t - g.V.op}달`, bars: [{ n: "기다리는 독자", v: Math.round(clamp(g.V.rd / P.win * 100, 0, 100)), t: `${Math.round(g.V.rd)}%`, ok: g.V.rd >= P.win }] }) },
  streak: { init: (P) => ({ d: P.start, day: 0, miss: 0 }), goal: () => "백 일을 다 채우면 된다 · 빈 날이 일주일 안이면 아슬하게 넘어간다",
    act(P, g, q, m, s, L) { const n = Math.round(q.v * m); g.V.d += n; L.push(`찍어 둔 것 +${n}일치`); }, say: (P, g, q, m) => `보통 ${Math.round(q.v * m)}일치`, score: (P, g, q, m) => q.v * m,
    month(P, g, s, N) { const V = g.V; V.day += P.day; V.d -= P.day; if (V.d < 0) { V.miss += Math.round(-V.d); N.push(`찍어 둔 것이 모자라 ${Math.round(-V.d)}일이 비었다`); V.d = 0; } else N.push(`${V.day}일째. 하루도 안 비었다`.replace("하루도 안 비었다", V.miss ? `빈 날은 ${V.miss}일이다` : "하루도 안 비었다")); }, prog: (P, g) => clamp(g.V.day / 100 - g.V.miss / 60, 0, 1), end: (P, g, late) => (g.V.day >= 100 || late ? (g.V.miss === 0 ? "win" : g.V.miss <= P.near ? "near" : "lose") : null),
    bump(P, g, x) { g.V.d = Math.max(0, g.V.d + Math.round(x * 9)); return `찍어 둔 것 ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 9)}일치`; }, view: (P, g) => ({ big: Math.round(g.V.d), of: "일치", sub: `${g.V.day}/100일 · 빈 날 ${g.V.miss}`, cells: [{ n: "올린 날", v: g.V.day, of: 100, tiny: 1 }] }) },
  pair: { init: (P) => ({ a: 10, b: P.b0, ok: 0 }), goal: (P, g) => `${P.a} ${P.need}, ${P.b} ${P.safe}을 함께 넘긴 달이 ${P.times}번이면 된다 · ${P.times - 1}번이면 아슬하게 넘어간다 · 많아야 ${g.dur + 1}달 · ${P.b} ${P.floor} 밑이면 거기서 끝`,
    act(P, g, q, m, s, L) { const V = g.V, a = Math.round(q.v > 0 ? q.v * m : q.v), b = Math.round(q.q > 0 ? q.q * m : q.q); V.a = clamp(V.a + a, 0, 100); V.b = clamp(V.b + b, 0, 100); if (a) L.push(`${P.a} ${a > 0 ? "+" : "−"}${Math.abs(a)}`); if (b) L.push(`${P.b} ${b > 0 ? "+" : "−"}${Math.abs(b)}`); }, say: (P, g, q, m) => "보통 " + [q.v ? `${P.a} ${q.v > 0 ? "+" : "−"}${Math.abs(Math.round(q.v > 0 ? q.v * m : q.v))}` : "", q.q ? `${P.b} ${q.q > 0 ? "+" : "−"}${Math.abs(Math.round(q.q > 0 ? q.q * m : q.q))}` : ""].filter(Boolean).join(" · "),
    score: (P, g, q, m) => { const V = g.V, a = clamp(V.a + (q.v > 0 ? q.v * m : q.v), 0, 100), b = clamp(V.b + (q.q > 0 ? q.q * m : q.q), 0, 100) - P.drift; return -Math.max(0, P.need + 12 - a) * 1 - Math.max(0, P.safe + 8 - b) * 1.3 - (b < P.floor + 8 ? 80 : 0); },
    month(P, g, s, N) { const V = g.V; if (V.a >= P.need && V.b >= P.safe) { V.ok++; N.push(`${P.a}도 ${P.b}도 넉넉한 달이 ${V.ok}번째다`); } if (V.ok < P.times) { V.a = r1(V.a * (1 - P.leak)); V.b = r1(V.b - P.drift); } }, prog: (P, g) => (g.V.ok + Math.min(1, g.V.a / P.need) * Math.min(1, g.V.b / P.safe) * 0.9) / (P.times + 0.9), end: (P, g, late) => (g.V.ok >= P.times ? "win" : g.V.b <= P.floor ? "lose" : late ? (g.V.ok === P.times - 1 ? "near" : "lose") : null),
    bump(P, g, x) { const V = g.V, k = V.b < P.safe ? "b" : "a"; V[k] = clamp(V[k] + x * 18, 0, 100); return `${P[k]} ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 18)}`; }, view: (P, g) => ({ sub: `둘 다 넉넉한 달 ${g.V.ok}/${P.times}`, bars: [{ n: P.a, v: Math.round(g.V.a), need: P.need, ok: g.V.a >= P.need }, { n: P.b, v: Math.round(g.V.b), need: P.safe, ok: g.V.b >= P.safe }] }) },
  prep: { init: (P) => ({ p: P.b.map(() => 15) }), goal: (P, g) => `${(g._left ?? g.dur) > 0 ? `${g._left ?? g.dur}달 뒤` : "이달 말"} 그날까지 넷을 모두 ${P.line} 넘게 맞춘다 · 달이 바뀔 때마다 넷 다 ${P.slip}씩 내려간다 · 하나만 모자라고 ${Math.round(P.line * 0.75)}은 넘겼으면 아슬하게 넘어간다`,
    act(P, g, q, m, s, L) { const n = Math.round(P.v * q.v * m); g.V.p[q.b] = Math.min(100, g.V.p[q.b] + n); g.V.at = q.b; L.push(`${P.b[q.b]} +${n}`); }, say: (P, g, q, m) => `${P.b[q.b]} 보통 +${Math.round(P.v * q.v * m)}`, score: (P, g, q, m) => Math.min(P.v * q.v * m, Math.max(0, P.line + 8 - g.V.p[q.b])),
    month(P, g) { g.V.p = g.V.p.map((x) => Math.max(0, x - P.slip)); }, prog: (P, g) => sum(g.V.p.map((x) => Math.min(1, x / P.line))) / P.b.length * 0.9, end: (P, g, late) => { if (!late) return null; const n = g.V.p.filter((x) => x >= P.line).length; return n === P.b.length ? "win" : n === P.b.length - 1 && Math.min(...g.V.p) >= P.line * 0.75 ? "near" : "lose"; },
    bump(P, g, x) { const V = g.V, i = x > 0 ? V.p.indexOf(Math.min(...V.p)) : V.p.indexOf(Math.max(...V.p)); V.p[i] = clamp(V.p[i] + x * 20, 0, 100); return `${P.b[i]} ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 20)}`; }, view: (P, g) => ({ sub: "그날까지 넷 모두", bars: P.b.map((n, i) => ({ n, v: Math.round(g.V.p[i]), need: P.line, ok: g.V.p[i] >= P.line })) }) },
  tug: { init: (P) => ({ x: P.x0 }), goal: (P, g) => `${P.say}${P.say === "손님 줄" ? "을" : "를"} ${P.win}까지 끌어오면 된다 · 많아야 ${g.dur + 1}달 · 마지막 달이 지나고 ${P.near}만 넘게 남아도 아슬하게 넘어간다 · 5까지 밀리면 거기서 끝`,
    act(P, g, q, m, s, L) { const n = Math.round(P.v * q.v * m); g.V.x = clamp(g.V.x + n, 0, 100); L.push(`${P.say} +${n}`); }, say: (P, g, q, m) => `${P.say} 보통 +${Math.round(P.v * q.v * m)}`, score: (P, g, q, m) => P.v * q.v * m,
    month(P, g, s, N) { const n = Math.round(P.push * (0.6 + 0.8 * u01(s, "pu" + s.t))); if (g.V.x < P.win) { g.V.x = Math.max(0, g.V.x - n); N.push(`${P.you}가 ${P.say}${P.say === "손님 줄" ? "을" : "를"} ${n} 끌어갔다`); } }, prog: (P, g) => clamp(g.V.x / P.win, 0, 1) * 0.9, end: (P, g, late) => (g.V.x >= P.win ? "win" : g.V.x <= 5 ? "lose" : late ? (g.V.x >= P.near ? "near" : "lose") : null),
    bump(P, g, x) { g.V.x = clamp(g.V.x + x * 11, 0, 100); return `${P.say} ${x > 0 ? "+" : "−"}${Math.round(Math.abs(x) * 11)}`; }, view: (P, g) => ({ tug: { n: P.say, me: P.me, you: P.you, x: Math.round(g.V.x), win: P.win } }) },
  sell: { init: (P) => ({ L: P.L, pr: 1 }), goal: (P, g) => `${g.dur + 1}달 안에 건 돈의 ${Math.round(P.win * 100)}%가 돌아오면 된다 · ${Math.round(P.near * 100)}%면 아슬하게 넘어간다 · 값은 달마다 내려가고 남은 상자는 창고값이 든다`,
    act(P, g, q, m, s, L) { const n = Math.min(g.V.L, Math.max(1, Math.round(q.v * m))), v = Math.round(n / P.L * g.st * P.top * g.V.pr * q.f); g.V.L -= n; earn(s, g, v); L.push(`${n}상자를 팔았다`, `판 돈 +${X.won(v)}`); }, say: (P, g, q, m) => `보통 ${Math.round(q.v * m)}상자 · 한 상자 ${X.won(Math.max(1, Math.round(g.st * P.top / P.L * g.V.pr * q.f)))}`, score: (P, g, q, m) => { const n = Math.min(g.V.L, q.v * m); return n * q.f + (g._left * 9 < g.V.L ? n * 0.6 : 0); },
    month(P, g, s, N) { const V = g.V; V.pr = Math.round(V.pr * (1 - P.drop) * 1000) / 1000; if (V.L > 0) { const h = Math.round(g.st * P.hold * V.L / P.L * 10); if (h > 0) { s.cash -= h; X.money(s, -h, JB[g.j].lab); g.got -= h; N.push(`창고값 ${X.won(h)} · 남은 상자 ${V.L}개`); } } }, prog: () => 0, end: (P, g, late) => (g.V.L <= 0 || late ? (g.got / g.st >= P.win ? "win" : g.got / g.st >= P.near ? "near" : "lose") : null),
    bump(P, g, x) { if (x > 0) { const n = Math.min(g.V.L, Math.round(x * 7)); g.V.L -= n; g.bn = n; return `${n}상자가 나갔다`; } g.V.L = Math.min(P.L, g.V.L + Math.round(-x * 6)); return `돌아온 상자 ${Math.round(-x * 6)}개`; }, view: (P, g) => ({ big: g.V.L, of: `/ ${P.L}상자`, sub: `지금 값 ${Math.round(g.V.pr * 100)}%`, bars: [{ n: "돌아온 돈", v: Math.round(clamp(g.got / g.st * 100, 0, 100)), t: `건 돈의 ${Math.max(0, Math.round(g.got / g.st * 100))}%`, ok: g.got >= g.st * P.win }] }) },
};
export const kind = (j) => KIND[JB[j].kind];

 
export const met = (s, j, k) => { const id = JB[j].go[k]?.g; return !!id && (s.gu?.[j]?.us?.[id]?.n || 0) >= 1; };
export function offers(s) {
  const g = Y(s); if (!g) return []; const J = JB[g.j], K = Object.keys(J.go), ok = (k) => (g.us[k] || 0) < 2 && g.pl !== k && !(J.kind === "fill" && J.go[k].b >= 0 && J.P.b[J.go[k].b][1] - g.V.b[J.go[k].b] < 1)  , o = (L, t) => L.map((k) => [k, (g.us[k] || 0) * 1e10 + hn(`${s.seed}|yb|of${t}|${k}|${s.t}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  if (J.kind === "bases" || J.kind === "prep") { const n = J.P.b.length, open = [...Array(n).keys()].filter((b) => J.kind === "prep" || g.V.p[b] < 100), by = (b) => o(K.filter((k) => J.go[k].b === b && g.pl !== k), "b"), L = []; const ord = open.map((b) => [b, (J.kind === "prep" ? Math.round(g.V.p[b]) * 1e10 : 0)   + hn(`${s.seed}|yb|bb${b}|${s.t}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]); for (let r = 0; L.length < 3 && r < 3; r++) for (const b of ord) { const c = by(b)[r]; if (c && L.length < 3) L.push(c); } return L; }
  const A = o(K.filter((k) => ok(k) && met(s, g.j, k)), 1), C = o(K.filter((k) => ok(k) && !met(s, g.j, k)), 2), L = [A[0], C[0], A[1] || C[1]].filter(Boolean); for (const k of [...A, ...C]) if (L.length < 3 && !L.includes(k)) L.push(k);
  if (J.kind === "pair" && L.length === 3) { const q = L.map((k) => J.go[k].q > 5), need = q.every((x) => !x) ? 1 : q.every(Boolean) ? -1 : 0; if (need) { const alt = [...A, ...C].find((k) => !L.includes(k) && (J.go[k].q > 5) === (need > 0)); if (alt) L[2] = alt; } }  
  return L.slice(0, 3);
}
 
export const rain = (s) => { const n = wxOf(s).filter((x) => x === "sun").length; return n >= 3 ? "dry" : n === 2 ? "mid" : "wet"; };  
export function cue(s, k) { const g = Y(s), J = JB[g.j]; if (J.wx) { const w = rain(s), o = J.P.out[J.go[k].b]; return w === "mid" ? "" : (w === "dry") === !!o ? "hi" : "lo"; } const L = offers(s), i = L.indexOf(k); if (i < 0) return ""; const h = hn(`${s.seed}|yb|cue|${s.t}`), a = h % L.length, b = (a + 1 + ((h >> 4) % Math.max(1, L.length - 1))) % L.length; return i === a ? "hi" : i === b && b !== a ? "lo" : ""; }
const mul0 = (s, k) => { const g = Y(s), J = JB[g.j]; return J.k * (met(s, g.j, k) ? YB.met : 1) * (1 + YB.wK * g.w) * (g.us[k] && !["bases", "prep"].includes(J.kind) ? YB.again : 1); };
export const mulOf = (s, k, ez) => { const g = Y(s), J = JB[g.j], c = cue(s, k), wx = J.wx; return mul0(s, k) * (c === "hi" ? (wx ? 1.25 : YB.hi2) : c === "lo" ? (wx ? 0.5 : YB.lo2) : 1) * (ez ? 2 : 1); };
const effOf = (s, g, k) => { const q = JB[g.j].go[k]; return { ...(q.out && out(s) ? q.out : q.e) }; }, NM = { hp: "스태미너", mental: "멘탈", eye: "회사 눈치", family: "가족" };
export function tell(s, k) { const g = Y(s), q = JB[g.j].go[k], L = Object.entries(effOf(s, g, k)).map(([a, v]) => a === "mental" ? menT(s, v)   : `${NM[a]} ${v < 0 ? "−" : "+"}${Math.round(Math.abs(a === "eye" && v > 0 ? v * X.eyeM(s) : v))}`); if (q.c) L.push(`돈 −${X.won(Math.round(g.st * q.c))}`); if (q.j) L.push(Object.values(q.j)[0] < 0 ? "평이 깎인다" : "평이 좋아진다"); return L.join(" · "); }
const needOf = (g) => JB[g.j].ap ?? YB.ap;  
export function why(s, k, ez) { const g = Y(s); if (!live(s)) return "지금은 할 수 없어요"; if (g.did === s.t) return "이번 달엔 이미 했어요"; if (s.pending) return "장면을 먼저 끝내세요"; if (k === "start") return s.ap < 1 ? "행동력이 모자라요(1 필요)" : null; if (s.ap < needOf(g)) return `행동력이 모자라요(${needOf(g)} 필요)`; if (s.hp <= 8) return "스태미너가 바닥났어요. 쉬거나 다음 달로"; if (ez && (g.ez || M4.cells(s) <= 0)) return "여유는 큰일 하나에 한 칸만 써요"; if (k && !offers(s).includes(k)) return "이번 달엔 고를 수 없어요"; const c = JB[g.j].go[k]?.c; if (c && s.cash + (s.invest || 0) < g.st * c) return "돈이 모자라요"; return null; }
export function go(s, k, ez = false) {
  const w = why(s, k, ez); if (w) return { ok: false, msg: w }; const g = Y(s), J = JB[g.j], K = KIND[J.kind], T = TXT(g.j), L = [];
  if (k === "start") { if (J.kind !== "stock" || g.V.op != null) return { ok: false, msg: "이미 열었어요" }; s.ap -= 1; g.did = s.t; const n = Math.round(g.V.st); K.open(J.P, g, s); g.pls = T.start.n; if (s.stat) s.stat.actions++; X.log(s, "다음 작품 첫 화를 올렸다."); return { ok: true, title: T.start.n, msg: T.start.r[n >= J.P.burn * 2.5 ? 0 : 1], lines: [`쌓아 둔 화 ${n}`, `기다리는 독자 ${Math.round(g.V.rd)}%`] }; }
  const q = J.go[k], G0 = T.go[k], n0 = g.us[k] || 0, mt = met(s, g.j, k), m = mulOf(s, k, ez) * (0.85 + 0.3 * u01(s, `g${k}${s.t}`)); s.ap -= needOf(g); if (ez) { M4.spend(s); g.ez = 1; L.push("여유 한 칸"); }
  g._left = g.dur - (s.t - g.t0); K.act(J.P, g, q, m, s, L); L.push(...X.eff(s, effOf(s, g, k))); if (q.c) pay(s, g, g.st * q.c, L); if (q.j) rep(s, g.j, q.j, 1, L);
  if (mt) g.w = Math.min(YB.wMax, g.w + 1); g.us[k] = n0 + 1; g.did = s.t; g.pl = k; g.pls = G0.n; if (s.stat) s.stat.actions++; if (mt) X.met(s);
  const a = s.gu?.[g.j]?.us?.[q.g]?.a || 0, msg = n0 ? G0.r2 : mt && G0.g?.length ? G0.g[Math.min(a, G0.g.length - 1)] : pick(s, "r" + k, G0.r); return { ok: true, title: G0.n, msg: f(s, g, msg), lines: L };
}
export function view(s, j) {  
  const g = Y(s); if (!on() || !g || (j && g.j !== j) || !TXT(g.j)) return null; const J = JB[g.j], K = KIND[J.kind], T = TXT(g.j); g._t = s.t;
  const h = { j: g.j, ic: J.ic, n: J.n, ph: g.ph, i: Math.min(g.dur || 0, s.t - g.t0) + (g.ph === "on" ? 1 : 0), of: (g.dur || 0) + 1, st: g.st, got: Math.round(g.got || 0) };
  if (g.ph === "on") { g._left = g.dur - (s.t - g.t0); return { ...h, hr: D.TIMEB_ON ? hours(s, g.j).add : 0, did: g.did === s.t, ap: needOf(g), last: g.pls || "", ez: !g.ez && M4.cells(s) > 0, goal: K.goal(J.P, g), V: K.view(J.P, g), wx: J.wx ? pick(s, "wx" + s.t, T.wx?.[rain(s)]) : "", start: J.kind === "stock" && g.V.op == null ? { n: T.start.n, d: T.start.d } : null, left: g._left,
    L3: offers(s).map((k) => { const c = J.wx ? "" : cue(s, k), G0 = T.go[k]; return { k, ic: J.go[k].ic, n: G0.n, d: G0.d, u: met(s, g.j, k) ? G0.u || "" : "", sea: c ? G0[c] || "" : "", b: K.say(J.P, g, J.go[k], mul0(s, k)), tell: tell(s, k), again: !!g.us[k] }; }) }; }
  const A = g.af; return { ...h, flaw: flawed(s, g) ? YB.flaw - (s.t - g.te) : 0, aft: wonJ(s, g.j) ? { n: A?.seen?.length || 0, cur: A?.cur ? T.aft?.find((x) => x.id === A.cur.id)?.title || "" : "" } : null };
}

 
const HARD = (x) => !!(x && (["year", "perk", "wedding"].includes(x.kind) || x.g45 || x.unl || x.mergeCine || x.once === "big" || x.pace === "keep" || x.trRpg === "dir" || x.trRpg === "cls2" || /^(saga|g45)/.test(x.onChoose || "")));
export function month(s, notes, scenes) {
  if (!on() || !s?.sj || s.over || s.ended) return; const free = !scenes.some(HARD), g = Y(s);
  if (!g) { const j = canOpen(s); if (j && !(s.yb?.op != null && s.t - s.yb.op < 4)) { const B = (s.yb ||= {}); if (!free) { B.dw ??= s.t; } else { const x = openSc(s, j); if (x) { B.op = B.dw = s.t; scenes.push(x); return; } } } }
  else if (g.ph === "on") { step(s, g, notes, scenes); return; }
  else {
    const T = TXT(g.j); if (T) {
      if (g.ph === "lose" && flawed(s, g)) { X.eff(s, { mental: g.how === "small" ? -1 : -2, family: -1 }); if ((s.t - g.te) % 3 === 1) { const n = pick(s, "wh" + s.t, T.wh); if (n) notes.push(n); } }
      if (!doing(s, g.j)) { g.h ??= s.t; if (ageAt(s, 1) >= 45.3) g.z ??= s.t; }   if (free && g.ph === "lose" && !g.h && s.t - g.te >= 5) { g.h = s.t; scenes.push(sc(s, g, T.half, "half")); return; }
      if (free && g.z == null && ageAt(s, 1) >= 45.3 + u01(s, "z") * 1.4 && s.t - g.te >= (g.ph === "lose" ? 30 : 18)) { g.z = s.t; const x = T.y45?.[g.ph]; if (x) { scenes.push(ago(sc(s, g, x, "y45"), s, g)); return; } }
      if (free && wonJ(s, g.j) && doing(s, g.j) && after(s, g, T, notes, scenes)) return;
    }
  }
  if (free) lastM(s, notes, scenes);
}
function step(s, g, notes, scenes) {
  const T = TXT(g.j), J = JB[g.j], K = KIND[J.kind]; if (!T || !doing(s, g.j) || !X.alive(s, g.j)) { if (J.kind !== "sell") earn(s, g, g.st * YB.lose - g.got); notes.push(`${J.lab}도 같이 접었다. 건 돈 ${X.won(g.st)} 가운데 ${X.won(Math.max(0, Math.round(g.got)))}이 돌아왔다`); Object.assign(g, { ph: "lose", te: s.t, fr: 1, h: 1, z: s.t }); return; }  
  if (s.t === g.t0 && J.kind !== "streak") return; if (g.did !== s.t && s.t !== g.t0) { const n = pick(s, "id" + s.t, T.idle); if (n) notes.push(n); }
  if (s.t === g.t0) return; K.month(J.P, g, s, notes, T); if (J.kind !== "sell") { const p = K.prog(J.P, g); if (p > g.mx) { const v = earn(s, g, g.st * YB.earn * (p - g.mx)); g.mx = p; if (v >= 10) notes.push(`${J.lab} +${X.won(v)}`); } }
  const n = s.t - g.t0, r = K.end(J.P, g, n >= g.dur); if (r) { finish(s, g, T, scenes, r); return; }
  if (scenes.some((x) => x.kind === "year" || x.kind === "wedding")) return;
  if (g.tr != null && s.t + 1 >= g.tr) { delete g.tr; scenes.push(fxSc(s, g, T.trouble[g.trk], g.trk)); return; } if (g.rv != null && s.t + 1 >= g.rv) { delete g.rv; scenes.push(fxSc(s, g, T.rival, "rival")); }
}
const FX = {  
  a: [{ e: { hp: -13, mental: -3 } }, { c: 0.1 }, { b: -0.9 }], b: [{ chk: { stat: "talk", dc: 58 }, ok: { b: 0.6, e: { mental: 2 } }, ng: { b: -0.6, e: { mental: -6 } } }, { c: 0.12 }, { b: -0.7, j: 0.7 }], rival: [{ b: 0.8, j: -0.6, e: { mental: -2 } }, { b: -0.3, e: { mental: 4 } }, { c: 0.1, b: 1 }] };
const fxSc = (s, g, x, id) => { const r = sc(s, g, x, "fx", { o: { id }, sc: { now: 1 } }); r.choices = x.c.map((c, i) => { const q = FX[id][i], cv = q.c ? Math.round(q.c * g.st) : 0, G = { ...g, cv }, t = f(s, G, c.t).replace(/ ?\(말빨 판정\)/, "") + (q.chk ? " (말빨 판정)" : ""); return q.chk ? { t, check: q.chk, ok: { text: f(s, G, c.r), eff: {} }, ng: { text: f(s, G, c.ng), eff: {} } } : { t, text: f(s, G, c.r), eff: {}, ...(cv && !canPay(s, cv) ? { cost: cv } : {}) }; }); return r; };
function finish(s, g, T, scenes, r) { const J = JB[g.j]; g.ph = r; g.te = s.t; if (J.kind !== "sell") earn(s, g, g.st * (J.pay?.[r] ?? YB[r]) - g.got); delete g.tr; delete g.rv; scenes.push(sc(s, g, T.end[r], "end", { sc: { pace: "keep", now: 1 } })); }
function after(s, g, T, notes, scenes) {  
  const L = T.aft || [], A = (g.af ||= { nx: g.te + 3, seen: [] }); if (!L.length) return false;
  if (A.cur) { if (s.t < A.cur.t) return false; const p = L.find((x) => x.id === A.cur.id), c = p?.c[A.cur.c]; if (!c) { delete A.cur; return false; } scenes.push(sc(s, g, { title: p.title, bg: c.bg || p.bg, text: c.b, c: [{ t: c.k || "그래, 그랬지", r: c.kr || ""   }] }, "back", { o: { id: p.id } })); A.cur.t = s.t + 99; return true; }
  if (s.t < A.nx || ageAt(s) > YB.aft.to || s.cal === 12) return false; const p = L.filter((x) => !A.seen.includes(x.id)).sort((a, b) => hn(`${a.id}|af|${s.seed}`) - hn(`${b.id}|af|${s.seed}`))[0]; if (!p) return false;
  A.seen.push(p.id); A.nx = s.t + 4; scenes.push(sc(s, g, p, "aft", { o: { id: p.id } })); return true;
}

 
export const lastAt = (s) => Math.round((YB.last.at[0] - (s.startAge ?? 27)) * 12) + rng(s, "lat", 0, Math.round((YB.last.at[1] - YB.last.at[0]) * 12));
const pairOf = (s, l) => { const P = TXT(l.j).last.p.map((p) => p.id).sort((a, b) => hn(`${a}|lp|${s.seed}`) - hn(`${b}|lp|${s.seed}`)); return P.slice(l.i * 2, l.i * 2 + 2); };
const lpCost = (s, L) => { const n = (k) => L.reduce((v, g) => v + (g?.[k] || 0), 0), c = Math.round(n("cash") * pi(s)); return ["다음 달 행동력 −1", c < 0 ? `돈 −${X.won(-c)}` : "", n("hp") < 0 ? `스태미너 −${-n("hp")}` : "", n("mental") < 0 ? `멘탈 −${-n("mental")}` : ""].filter(Boolean).join(" · "); };  
function lastM(s, notes, scenes) {
  let l = LS(s); if (l?.nn && s.t >= l.nn.t) { const p = TXT(l.j)?.last?.p.find((x) => x.id === l.nn.id); if (p?.n) notes.push(p.n); delete l.nn; }
  if (!l) { const g = Y(s); if (s.t < lastAt(s) || ageAt(s) > YB.last.to || s.cal === 12 || s.era?.pandemic || (g?.ph === "on") || (g?.te != null && s.t - g.te < YB.last.gap) || (g?.z != null && s.t - g.z < 3)) return;
    const j = JOBS().filter((k) => TXT(k)?.last && doing(s, k) && yrs(s, k) >= YB.yrs && X.alive(s, k) && X.run(s, k)).sort((a, b) => yrs(s, b) - yrs(s, a))[0]; if (!j) return; (s.yb ||= {}).l = l = { j, t0: s.t, i: 0, ph: "ask", got: [] }; scenes.push(sc(s, { j }, TXT(j).last.open, "lopen", { sc: { pace: "keep" } })); return; }
  if (l.ph !== "on" || s.t === l.t0) return; const T = TXT(l.j)?.last; if (!T) return; if (!doing(s, l.j)) { l.ph = "no"; return; }
  if (l.i >= 3) { l.ph = "end"; l.te = s.t; scenes.push(sc(s, { j: l.j }, T.end, "lend", { sc: { pace: "keep" } })); return; }
  const [a, b] = pairOf(s, l).map((id) => T.p.find((p) => p.id === id)); scenes.push(sc(s, { j: l.j }, { title: `${a.nm}, ${b.nm}`, text: `${a.x}\n\n${b.x}`, c: [a, b].map((p) => ({ t: p.t, r: p.r })).concat(M4.cells(s) ? [{ t: "둘 다 맡는다 (여유 한 칸)", r: `${a.r}\n\n${b.r}` }] : []) }, "lp", { o: { ids: [a.id, b.id] }, ch: (i) => ({ sub: lpCost(s, i === 2 ? [a.g, b.g] : [[a, b][i].g]) }) })); l.i++;
}

 
export function choose(s, i, sc0, okv) {
  const o = sc0?.yb, L = []; if (!o) return L; const T = TXT(o.j), J = JB[o.j]; if (!T) return L; const g = Y(s), l = LS(s);
  if (o.k === "open") { if (g) return L; if (i < 2) begin(s, o, i, L); else { s.yb.y = { j: o.j, ph: "no", t0: s.t, te: s.t, how: "big" }; rep(s, o.j, J.good, -0.5, L); X.log(s, `${J.n} 일은 하지 않기로 했다.`); } return L; }
  if (o.k === "lopen") { if (!l) return L; if (i === 0) { l.ph = "on"; l.t0 = s.t; } else { l.ph = "no"; L.push(...X.eff(s, { mental: 4 })); } return L; }
  if (o.k === "lp") { if (!l) return L; const two = i === 2 && M4.spend(s), ids = two ? o.ids : [o.ids[i === 1 ? 1 : 0]]; if (two) L.push("여유 한 칸"); else l.nn = { id: o.ids[i === 1 ? 0 : 1], t: s.t + 2 }; for (const id of ids) { const p = T.last.p.find((x) => x.id === id); l.got.push(id); take(s, o.j, p?.g, L); } L.push(...X.eff(s, { ap: -1 })); X.met(s); return L; }
  if (o.k === "lend") { const c = T.last.end.c[i]; L.push(...X.eff(s, { mental: 6 }), ...(c?.e ? X.eff(s, c.e) : [])); if (l?.got.length >= 3) L.push(`${D.SIDEJOBS[o.j]?.n || "투잡"} 수입 +${Math.round(YB.last.net * 100)}% · ${YB.last.mo}달`); return L; }
  if (!g || g.j !== o.j) return L;
  if (o.k === "fx") { const q0 = FX[o.id]?.[i]; if (!q0) return L; const q = q0.chk ? (okv ? q0.ok : q0.ng) : q0; if (q.c) pay(s, g, Math.round(q.c * g.st), L); if (q.b && g.ph === "on") { L.push(KIND[J.kind].bump(J.P, g, q.b)); if (g.bn) { const v = earn(s, g, g.bn / J.P.L * g.st * J.P.top * g.V.pr * 0.9); delete g.bn; L.push(`판 돈 +${X.won(v)}`); } } if (q.e) L.push(...X.eff(s, q.e)); if (q.j) rep(s, g.j, J.good, q.j, L); return L; }
  if (o.k === "end") { const m = half(g), E = { win: 10, near: 5, lose: -12 }[g.ph]; L.push(...X.eff(s, { mental: Math.round(E * m) })); rep(s, g.j, J.good, { win: 2, near: 1, lose: -1.5 }[g.ph] * m, L); L.push(`건 돈 ${X.won(g.st)} · 돌아온 돈 ${X.won(Math.max(0, Math.round(g.got)))}`); if (g.ph !== "lose") { if (D.TIMEB_ON) L.push(`이 일에 드는 시간 −${Math.round((1 - YB.hrs.win) * 100)}%`); if (g.how !== "small") L.push(`행동력 +${YB.apWin}`); } const c = T.end[g.ph].c[i]; if (c?.e) L.push(...X.eff(s, c.e)); X.log(s, `${J.n} 일이 ${{ win: "잘 끝났다", near: "그럭저럭 끝났다", lose: "안 됐다" }[g.ph]}.`); return L; }
  if (o.k === "half") { g.fr = 1; if (i === 0) L.push(...X.eff(s, { mental: -5 })); else { L.push(...X.eff(s, { hp: -14 })); rep(s, g.j, J.good, 1, L); } return L; }
  if (o.k === "y45") { const c = T.y45?.[g.ph]?.c?.[i]; return c?.e ? X.eff(s, c.e) : L; }
  const A = g.af; if (!A) return L;
  if (o.k === "aft") { const c = T.aft.find((x) => x.id === o.id)?.c[i]; A.cur = { id: o.id, c: i, t: s.t + rng(s, "ab" + s.t, YB.aft.back[0], YB.aft.back[1]) }; take(s, g.j, c?.g, L); }
  if (o.k === "back") { delete A.cur; A.nx = s.t + rng(s, "an" + s.t, YB.aft.gap[0], YB.aft.gap[1]); L.push(...X.eff(s, { mental: 2 })); }
  return L;
}
function take(s, j, g, L) { if (!g) return; const { cash, mental, hp, family, ...r } = g; L.push(...X.eff(s, { ...(cash ? { cash: Math.round(cash * pi(s)), cashAs: Y(s)?.j === j && Y(s).ph !== "no" ? JB[j].lab : "그 밖의 일"   } : {}), ...(mental ? { mental } : {}), ...(hp ? { hp } : {}), ...(family ? { family } : {}) })); if (Object.keys(r).length) rep(s, j, r, 1, L); }
export const stale = (s, x) => { const o = x?.yb; if (!o) return false; const g = Y(s), l = LS(s); if (o.k === "open") return !!g || !doing(s, o.j); if (/^l/.test(o.k)) return !l || l.j !== o.j || (o.k !== "lend" && !doing(s, o.j)); return !g || g.j !== o.j || (["fx", "aft", "back"].includes(o.k) && !doing(s, o.j)) || (o.k === "fx" && g.ph !== "on"); };

 
export function botGo(s) {
  if (!live(s) || why(s)) return false; const g = Y(s), J = JB[g.j], K = KIND[J.kind], lazy = ENV.BETBOT === "lazy"; g._left = g.dur - (s.t - g.t0);
  if (J.kind === "stock" && g.V.op == null) { const n = s.t - g.t0; if (lazy ? hn(`${s.seed}|bo|${s.t}`) % 5 === 0 : g.V.st >= J.P.burn * 2.6 || n >= g.dur - J.P.must) return go(s, "start").ok; }
  const L = offers(s).filter((k) => !(J.go[k].e.hp && s.hp < 20) && !(J.go[k].e.mental < 0 && s.mental < 25)); if (!L.length) return false;
  const k = lazy ? L[hn(`${s.seed}|bb|${s.t}`) % L.length] : L.map((k) => [k, K.score(J.P, g, J.go[k], mulOf(s, k))]).sort((a, b) => b[1] - a[1])[0][0]; return go(s, k, !lazy && !g.ez && M4.cells(s) > 0 && s.t - g.t0 >= 2).ok;
}
export function botPick(s, x) { const o = x.yb, n = x.choices.length, h = hn(`${s.seed}|ybot|${x.id}|${o.id || ""}|${s.t}`), P = ENV.BETPICK; if (o.k === "open") { if (P) return +P; const can = (i) => !(x.choices[i].cost > 0), q = h % 100; return q < 65 && can(0) ? 0 : q < 85 && can(1) ? 1 : 2; } if (o.k === "lopen") return h % 10 < 8 ? 0 : 1; const L = x.choices.map((c, i) => i).filter((i) => !(x.choices[i].cost > s.cash)); return L.length ? L[h % L.length] : h % n; }
 
export function demo(s, step, j) {
  const T = TXT(j); if (!T) return null; s.cash = Math.max(s.cash, 6000); s.invest = Math.max(s.invest || 0, 60000); s.yb = {}; if (step === "open") return openSc(s, j); let q;
  if (/^l/.test(step) && step !== "lose") { const l = (s.yb.l = { j, t0: s.t - 1, i: 0, ph: "on", got: ["p1", "p2", "p3"] }); if (step === "lopen") return sc(s, { j }, T.last.open, "lopen"); if (step === "lend") { l.ph = "end"; l.te = s.t; return sc(s, { j }, T.last.end, "lend"); } l.i = +(step.slice(2) || 0); l.got = []; const L = []; s.cal = 3; lastM(s, [], L); return L[0] || null; }
  begin(s, { j, st: [stakeOf(s, j, "big"), stakeOf(s, j, "small")] }, 0, []); const g = Y(s), J = JB[j], K = KIND[J.kind]; s.ease ||= { n: 1, p: 0, t: s.t - 3 }; g.t0 = s.t - 2; const ks = Object.keys(J.go); for (const x of ks.slice(0, 2)) K.act(J.P, g, J.go[x], 1, s, []); g.got = Math.round(g.st * 0.3);
  if ((q = /^on(\d)?/.exec(step))) { g.t0 = s.t - (+q[1] || 2); return null; } if ((q = /^fx_(a|b|rival)/.exec(step))) return fxSc(s, g, q[1] === "rival" ? T.rival : T.trouble[q[1]], q[1]);
  const set = (ph) => { g.ph = ph; g.te = s.t - 1; }; if (/^(win|near|lose)$/.test(step)) { set(step); return sc(s, g, T.end[step], "end"); } if (step === "half") { set("lose"); return sc(s, g, T.half, "half"); } if ((q = /^y45(win|near|lose|no)/.exec(step))) { set(q[1]); return sc(s, g, T.y45[q[1]], "y45"); }
  set("win"); if (step === "board") return null; if ((q = /^(aft|back)(\d+)?(?:_(\d))?/.exec(step))) { const p = T.aft[+(q[2] || 0)]; g.af = { nx: s.t, seen: [p.id], cur: { id: p.id, c: +(q[3] || 0), t: s.t } }; return q[1] === "aft" ? sc(s, g, p, "aft", { o: { id: p.id } }) : sc(s, g, { title: p.title, text: p.c[+(q[3] || 0)].b, c: [{ t: p.c[+(q[3] || 0)].k, r: p.c[+(q[3] || 0)].kr || "" }] }, "back", { o: { id: p.id } }); } return null;
}
const BAD = /승부|보상|단계|효과|이벤트|입소문|—/;
export function check(j) {  
  const T = TXT(j), J = JB[j], E = []; if (!T || (J.go && !T.open)) return ["글이 없다"]; const need = (x, n, w, ng) => { if (!x?.title || !x?.text) E.push(w + " 글"); if ((x?.c || []).length !== n) E.push(`${w} 보기 ${(x?.c || []).length}`); (x?.c || []).forEach((c, i) => { if (!c.t || !c.r) E.push(`${w} 보기 ${i}`); if (ng === i && !c.ng) E.push(w + " 진 글"); }); };
  if (J.go) { need(T.open, 3, "open"); for (const k of Object.keys(J.go)) { const g = T.go?.[k]; if (!g?.n || !g.d || !(g.r?.length >= 2) || !g.r2) E.push("go." + k); if (J.go[k].g && (g?.g?.length !== 2 || !g.u)) E.push(`go.${k} 단골`); if (!J.wx && (!g?.hi || !g.lo)) E.push(`go.${k} hi·lo`); } for (const k of Object.keys(T.go || {})) if (!J.go[k]) E.push("남는 열쇠 " + k);
  if (J.wx) for (const k of ["wet", "dry", "mid"]) if (!(T.wx?.[k]?.length >= 3)) E.push("wx." + k); if (J.kind === "stock" && (!T.start?.n || T.start.r?.length !== 2 || !(T.punk?.length >= 3))) E.push("start · punk");
  need(T.trouble?.a, 3, "a"); need(T.trouble?.b, 3, "b", 0); need(T.rival, 3, "rival"); for (const k of ["win", "near", "lose"]) need(T.end?.[k], 2, "end." + k); need(T.half, 2, "half"); for (const k of ["win", "near", "lose", "no"]) need(T.y45?.[k], 2, "y45." + k); if (!(T.idle?.length >= 3)) E.push("idle"); if (!(T.wh?.length >= 4)) E.push("wh");
  const ids = new Set(); for (const p of T.aft || []) { if (ids.has(p.id)) E.push("겹친 " + p.id); ids.add(p.id); need(p, 3, p.id); (p.c || []).forEach((c, i) => { if (!c.b || !c.k || !c.g) E.push(`${p.id} 뒷소식 ${i}`); }); } if ((T.aft || []).length < 12) E.push("aft " + (T.aft || []).length); }
  if (T.last) { need(T.last.open, 2, "last.open"); need(T.last.end, 2, "last.end"); if (T.last.p?.length !== 6) E.push("last.p"); for (const p of T.last.p || []) if (!p.nm || !p.x || !p.t || !p.r || !p.n || !p.g) E.push("last." + p.id); }
  const walk = (x, w) => { if (typeof x === "string") { const y = x.replace(/"[^"]*"/g, ""); if (BAD.test(x)) E.push(`금지 말 ${w}: ${x.match(BAD)[0]} … ${x.slice(0, 30)}`); if (/당신/.test(y)) E.push(`'당신' ${w}`); const q = x.match(/\{[^}]*\}/g); if (q?.some((z) => !["{돈}", "{값}", "{지문}", "{나}"].includes(z))) E.push(`끼움말 ${w} ${q}`); } else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) walk(v, `${w}.${k}`); }; walk(T, j); return E;
}
