 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as TU from "./f4_tu_txt.js";
import * as CH from "./f4_ch_txt.js";
import * as NT from "./f4_night_txt.js";
import { ACT } from "./f4_act_txt.js";
import { ACT2 } from "./f4_act2_txt.js";
import * as TB from "./f4_tu_back.js";
import * as CB from "./f4_ch_back.js";
import * as GEN from "../gen/data.js"; import * as CTX from "./ctx.js";
import * as BE from "./bigev.js"; import * as GU from "./jobs/guest.js";  
var NX; export function useNight(o) { NX = { ...(NX || {}), ...o }; }   var VW; export function useVibe(o) { VW = o; }  
const all6 = (J) => Object.keys(J?.own || {}).length >= 6;  
const calm = (s, J) => (s.age ?? 27) >= 38 || all6(J);
const half = (job) => D.TUHALF_ON && job === "tutoring";  
export const on = () => !!D.FUN4_ON;
export const F4 = {
  sit: [1, 4, 7, 10], big: [2, 5, 8, 11], rest: 24, wayAge: 35, night: { from: 35, ap: 6, more: 3 },
  bond: 5, skip: [9, 4], slot: 2, unseen: -1.5,  
  fee1: 0.025, fee1Max: 0.25, clsUp: 0.03, clsMax: 0.2,  
  mktTaste: 0.5, flagQ: 10,  
  wk: { taste: 1, quick: 1.3, chain: 1 }, wdem: { taste: 1.05, quick: 1.07, chain: 1.14 }, fry: { quick: 0.42, chain: 0.3 },  
  nodeDem: 1.06, nodeP: 4,  
  own: 3, ownDem: 0.03, lose: 7, back: [2, 5, 8, 11], backOpen: 1,  
  sign: 3, signDem: 1.05, away: 0.97,  
};
var X = { emp: () => true, ...(X || {}) };  
export function use(o) { X = { ...(X || {}), ...o }; }
export const has = (s, k) => !!X.has?.(s, k);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:f4:${s.t}:${k}`);
const jo = (w, a, b) => { const c = String(w).charCodeAt(String(w).length - 1) - 0xac00; return w + (c >= 0 && c < 11172 && c % 28 ? a : b); };
const fill = (x, nm) => (nm == null ? String(x) : String(x).replace(/\{N이\}/g, jo(nm, "이", "가")).replace(/\{N은\}/g, jo(nm, "은", "는")).replace(/\{N을\}/g, jo(nm, "을", "를")).replace(/\{N과\}/g, jo(nm, "과", "와")).replace(/\{N\}/g, nm));
const jq = (s, job) => s?.f4?.[job] || null;  
const jw = (s, job) => { const F = (s.f4 ||= {}), J = (F[job] ||= {}); J.h ||= {}; J.sn ||= {}; J.mods ||= []; J.mem ||= {}; J.ix ||= {}; return J; };
export const mine = (s, job) => on() && !!JB[job] && !!s.sj?.active?.includes(job);
export const add = (s, job, k, v, m, st) => push(s, job, k, v, m, st); export const val = (s, job, k) => (on() ? jq(s, job)?.[k] : undefined); export const set = (s, job, k, v) => { jw(s, job)[k] = v; };
 
function turn(s, J, key, L) {
  if (!L?.length) return ""; const n = L.length, k = J.ix[key] || 0; J.ix[key] = k + 1;
  const r = Math.floor(k / n), O = (q) => L.map((_, i) => i).sort((a, b) => h01(`${s.seed}:${key}:${q}:${a}`) - h01(`${s.seed}:${key}:${q}:${b}`)), o = O(r);
  if (r > 0 && n >= 6) { const z = O(r - 1).slice(-2); for (const i of [0, 1]) if (z.includes(o[i])) { let q = 2; while (z.includes(o[q])) q++; [o[i], o[q]] = [o[q], o[i]]; } }  
  if (n === 5 && r > 0 && key.startsWith("form_")) { let a = O(0); for (let q = 1; q <= r; q++) { const z = a.slice(-2), b = O(q), f = b.filter((i) => !z.includes(i)).slice(0, 2); a = [...f, ...b.filter((i) => !f.includes(i))]; } return L[a[k % n]]; }  
  return L[o[k % n]];
}
 
const push = (s, job, k, v, m = 0, st) => { jw(s, job).mods.push({ k, v, to: s.t + m, ...(st ? { st } : {}) }); };
const live = (s, job, k, st) => (mine(s, job) ? (jq(s, job)?.mods || []).filter((x) => x.k === k && x.to >= s.t && (!x.st || !st || x.st === st)) : []);
export const mul = (s, job, k, st) => live(s, job, k, st).reduce((a, x) => a * x.v, 1);
export const sum = (s, job, k, st) => live(s, job, k, st).reduce((a, x) => a + x.v, 0);

 
 
const kd = (T) => T.studs.filter((x) => !x.grp && x.g !== "성인");
const S0 = (C) => C.stores[0];
const SITU = {
  tutoring: {
    exam3: { cal: [4, 10], ok: (s, T) => kd(T).length >= 3, up: ["tu_make", 1, 1, { exam: 2 }], dn: ["tu_learn", 1, 9, { par: -6 }], w: { one: "drill", cls: "quick", prob: "past" } },
    card: { ok: (s, T) => kd(T).some((x) => (x.last || 0) <= -7), up: ["tu_report", 1, 1, { par: 6, keep: 1 }], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "drill", cls: "calm", prob: "base" } },
    vac: { cal: [7], ok: (s, T) => kd(T).length >= 3, up: ["tu_learn", 1, 1, { learn: 1 }], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "ease", cls: "funny", prob: "twist" } },
    newyr: { cal: [1], fx: { trial: 0.15 }, up: ["tu_trial", 1, 9, {}], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "hear", cls: "funny", prob: "base" } },
    camoff: { ok: (s, T) => kd(T).some((x) => x.sat < 45), up: ["tu_class", "need", 1, { kid: { sat: 18, par: 4 } }], dn: ["tu_make", 1, 9, { sat: -3 }], w: { one: "hear", cls: "funny", prob: "base" } },
    free1: { ok: (s, T) => T.lv >= 4 && T.studs.length >= 5, up: ["tu_chan", 1, 1, { chan: 10 }], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "hear", cls: "calm", prob: "base" } },
    wifi: { cal: [7], fx: { trial: -0.12 }, up: ["tu_make", 1, 1, { exam: 1.5 }], dn: ["tu_trial", 1, 9, {}], w: { one: "drill", cls: "calm", prob: "base" } },
    trip: { cal: [10], ok: (s, T) => kd(T).length >= 1, up: ["tu_learn", 1, 1, { learn: 1 }], dn: ["tu_report", 1, 1, { par: -6 }], w: { one: "ease", cls: "funny", prob: "twist" } },
    meet: { cal: [4], ok: (s, T) => kd(T).length >= 1, up: ["tu_report", 1, 1, { rev: 2, par: 4 }], dn: ["tu_find", 1, 9, { par: -2 }], w: { one: "ease", cls: "calm", prob: "past" } },
    book: { cal: [1], fx: { trial: -0.08 }, up: ["tu_make", 1, 1, { rec: 20, exam: 1 }], dn: ["tu_trial", 1, 9, {}], w: { one: "drill", cls: "quick", prob: "twist" } },
    full: { ok: (s, T) => X.tuUsed?.(s) >= T.open - 1 && T.studs.length >= 4, up: ["tu_report", 1, 1, { par: 6 }], dn: ["tu_find", 1, 9, { par: -3 }], w: { one: "hear", cls: "calm", prob: "base" } },
    empty: { ok: (s, T) => T.lv >= 2 && T.studs.length <= 3, up: ["tu_find", 1, 1, { lead: 1 }], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "hear", cls: "funny", prob: "past" } },
    top: { ok: (s, T) => T.lv >= 4 && kd(T).some((x) => x.sc >= 90), up: ["tu_chan", 1, 1, { chan: 10 }], dn: ["tu_report", 1, 1, { par: -5 }], w: { one: "ease", cls: "quick", prob: "twist" } },
    voice: { ok: (s) => s.hp < (s.hpMax || 100) * 0.4, up: ["tu_make", 1, 1, { hp: 8, mental: 3 }], dn: ["tu_class", 1, 9, { hp: -2 }], w: { one: "ease", cls: "calm", prob: "base" } },
    rumor: { ok: (s, T) => X.tuPar?.(s) < 58, up: ["tu_report", 1, 1, { par: 7, stars: 0.05 }], dn: ["tu_find", 1, 9, { par: -2 }], w: { one: "hear", cls: "calm", prob: "base" } },
    late: { cal: [7], ok: (s, T) => kd(T).length >= 1, up: ["tu_report", 1, 1, { par: 6 }], dn: ["tu_learn", 1, 9, { par: -4 }], w: { one: "drill", cls: "quick", prob: "past" } },
    quit: { ok: (s, T) => T.lv >= 3 && s.age >= 32, up: ["tu_find", 1, 1, { lead: 1 }], dn: ["tu_make", 1, 9, { buzz: -7 }], w: { one: "hear", cls: "calm", prob: "past" } },
    aihw: { ok: (s, T) => kd(T).length >= 2, up: ["tu_class", "need", 1, { sat: 4, exam: 1.5 }], dn: ["tu_make", 1, 9, { buzz: -5 }], w: { one: "hear", cls: "quick", prob: "twist" } },
    last: { cal: [10], ok: (s, T) => kd(T).some((x) => x.g === "고3"), up: ["tu_class", "need", 1, { exam: 2.5 }], dn: ["tu_find", 1, 9, { par: -4 }], w: { one: "ease", cls: "calm", prob: "past" } },
    flu: { cal: [1], ok: (s, T) => kd(T).length >= 1, up: ["tu_report", 1, 1, { par: 6 }], dn: ["tu_class", 3, 9, { sat: -2 }], w: { one: "ease", cls: "funny", prob: "base" } },
  },
  chicken: {
    price: { ok: (s, C) => C.costUp >= 2, up: ["ch_shift", 1, 3, { mat: -0.03 }], dn: ["ch_market", 1, 9, { buzz: -8 }], w: { taste: "twice", quick: "noon", chain: "pay" } },
    match: { cal: [4, 10], up: ["ch_crew", 1, 1, { dem: [1.1, 0] }], dn: ["ch_market", 1, 9, { star: -0.04 }], w: { taste: "twice", quick: "eve", chain: "crew" } },
    jan: { cal: [1], up: ["ch_market", 1, 2, { buzz: 13 }], dn: ["ch_shift", 2, 9, { star: -0.02 }], w: { taste: "sauce", quick: "night", chain: "week" } },
    flags: { ok: (s, C) => C.stores.some((x) => (x.rv ?? 2) >= 4), mon: "flags", w: { taste: "sauce", quick: "noon", chain: "pay" } },
    exam: { cal: [4, 10], ok: (s, C) => S0(C).crew > 0, up: ["ch_shift", 2, 2, { quit: 6 }], dn: ["ch_crew", 1, 9, { morale: -8 }], w: { taste: "rest", quick: "night", chain: "crew" } },
    rain: { cal: [7], mon: "rain", dn: ["ch_market", 1, 9, { star: -0.05 }], w: { taste: "twice", quick: "night", chain: "week" } },
    heat: { cal: [7], up: ["ch_crew", 1, 1, { morale: 12, quit: 3 }], dn: ["ch_shift", 2, 9, { hp: -5 }], w: { taste: "sauce", quick: "night", chain: "crew" } },
    fall: { cal: [10], up: ["ch_shift", 1, 2, { dem: [1.04, 0] }], dn: ["ch_crew", 1, 9, { cash: -12 }], w: { taste: "rest", quick: "noon", chain: "pay" } },
    rival: { ok: (s, C) => S0(C).months >= 12, up: ["ch_market", 1, 1, { buzz: 12 }], dn: ["ch_crew", 1, 9, { morale: -6 }], w: { taste: "sauce", quick: "eve", chain: "pay" } },
    lowstar: { ok: (s, C) => C.stores.some((x) => x.rating < 4.6), up: ["ch_shift", 1, 2, { star: 0.03 }], dn: ["ch_market", 1, 9, { star: -0.03 }], w: { taste: "twice", quick: "noon", chain: "crew" } },
    short: { ok: (s, C) => C.stores.some((x) => !x.mgr && x.crew < x.crewNeed), up: ["ch_crew", 1, 1, { crew: 1, morale: 8 }], dn: ["ch_market", 1, 9, { star: -0.04 }], w: { taste: "rest", quick: "noon", chain: "crew" } },
    old: { ok: (s, C) => S0(C).months >= 40, up: ["ch_shift", 1, 1, { dem: [1.03, 2] }], dn: ["ch_market", 1, 9, { buzz: -6 }], w: { taste: "rest", quick: "eve", chain: "week" } },
    wvac: { cal: [1], up: ["ch_crew", 1, 1, { dem: [1.05, 0] }], dn: ["ch_shift", 3, 9, { hp: -4 }], w: { taste: "sauce", quick: "noon", chain: "week" } },
    apt: { ok: (s, C) => S0(C).months >= 6, up: ["ch_market", 1, 2, { buzz: 9 }], dn: ["ch_crew", 1, 9, { cash: -8 }], w: { taste: "sauce", quick: "eve", chain: "crew" } },
    oil: { ok: (s, C) => S0(C).months >= 5, up: ["ch_shift", 1, 2, { mat: -0.02 }], dn: ["ch_market", 1, 9, { cash: -12 }], w: { taste: "rest", quick: "noon", chain: "pay" } },
    bird: { ok: (s, C) => S0(C).months >= 8, up: ["ch_shift", 1, 2, { mat: -0.02, star: 0.02 }], dn: ["ch_market", 1, 9, { star: -0.04 }], w: { taste: "sauce", quick: "noon", chain: "week" } },
    blog: { ok: (s, C) => C.stores.some((x) => x.rating >= 4.75), up: ["ch_shift", 1, 1, { star: 0.03, dem: [1.03, 1] }], dn: ["ch_crew", 1, 9, { star: -0.02 }], w: { taste: "twice", quick: "eve", chain: "week" } },
    wrist: { ok: (s) => s.hp < (s.hpMax || 100) * 0.45, up: ["ch_crew", 1, 1, { hp: 8, morale: 6 }], dn: ["ch_shift", 1, 9, { hp: -3 }], w: { taste: "rest", quick: "noon", chain: "week" } },
    picnic: { cal: [4], up: ["ch_crew", 1, 1, { dem: [1.06, 0] }], dn: ["ch_shift", 3, 9, { hp: -4 }], w: { taste: "rest", quick: "noon", chain: "crew" } },
    rider: { ok: (s, C) => S0(C).months >= 4, up: ["ch_shift", 1, 1, { star: 0.02 }], dn: ["ch_market", 1, 9, { star: -0.04 }], w: { taste: "twice", quick: "night", chain: "pay" } },
  },
};
export const SITU_KEYS = Object.fromEntries(Object.entries(SITU).map(([k, v]) => [k, Object.keys(v)]));
const JB = {
  tutoring: { st: (s) => s.tutoring, ok: (s) => (s.tutoring?.studs?.length || 0) >= 1, base: (w) => (w === "prob" ? "tu_make" : "tu_class"), txt: TU, tag: "화상과외", kinds: { one: ["hear", "drill", "ease"], cls: ["calm", "quick", "funny"], prob: ["base", "twist", "past"] } },
  chicken: { st: (s) => s.chicken, ok: (s) => !!s.chicken?.stores?.some((x) => x.months >= 1), base: (w) => ({ quick: "ch_market", chain: "ch_crew" }[w] || "ch_shift"), txt: CH, tag: "치킨집", kinds: { taste: ["rest", "twice", "sauce"], quick: ["eve", "night", "noon"], chain: ["pay", "week", "crew"] } },
};
export const wayOf = (s, job) => (!on() ? null : job === "chicken" ? s.chicken?.tr?.c1?.d || null : jq(s, job)?.way || null);
export const nodeN = (s, job) => { if (!wayOf(s, job)) return 0; if (job === "tutoring") return Math.min(4, jq(s, job)?.g || 0); if (D.F4NODE_ON) { const T = s.chicken.tr; return Math.min(4, Math.floor(((T.pt || 0) + (T.xp || 0) + Math.floor((T.am || 0) / 12)) / F4.nodeP)); } return Math.min(4, Math.floor(Object.values(s.chicken?.tr?.got || {}).filter((v) => v === 1).length / 5)); };
const T_ = (s, job) => JB[job].st(s);
const situNow = (s, job) => { const q = jq(s, job)?.si; return mine(s, job) && q?.t === s.t && SITU[job][q.id] ? { id: q.id, f: q.f, ...SITU[job][q.id], x: JB[job].txt.SITU[q.id] } : null; };
const face = (s, job) => {  
  const w = wayOf(s, job), c = s.cal; if (!JB[job].ok(s)) return null;
  if (w) { const J = jq(s, job) || {}; if (w === "cls" && !T_(s, job).studs.some((x) => x.grp)) return null; if (((w === "taste" && J.sign) || (w === "quick" && calm(s, J)) || (job === "chicken" && w === "chain" && s.age >= 38)    ) && !F4.sit.includes(c)) return "rep"; if (half(job)) return F4.sit.includes(c) ? "way" : "rep"; return F4.sit.includes(c) || F4.big.includes(c) ? "way" : "rep"; }
  return F4.big.includes(c) && s.age < F4.night.from ? "small" : null;
};

 
export function start(s) {
  if (!on() || s.over || s.ended) return;
  for (const job of Object.keys(JB)) {
    if (!mine(s, job)) { const J = jq(s, job); if (J && !T_(s, job)?.stores?.length && !T_(s, job)?.studs?.length) for (const k of ["way", "wt", "wt0", "g", "gt", "sign", "signT", "oil", "hole", "cls", "pg", "own", "al", "vis", "last", "kn", "si", "xr", "byq", "lp", "alT", "pu", "so", "sk", "six"]) delete J[k]; continue; } const J = jw(s, job), T = T_(s, job); J.mods = J.mods.filter((x) => x.to >= s.t); J.m = { t: s.t, n: {} }; delete J.si;
    if (job === "chicken" && T.stores?.length) J.m.p0 = T.stores.map((x) => [x.id, x.price, x.flags ?? 2]);
    if (!F4.sit.includes(s.cal) || !JB[job].ok(s)) continue;
    const all = Object.entries(SITU[job]).filter(([id, d]) => JB[job].txt.SITU[id] && (!d.cal || d.cal.includes(s.cal)) && (!d.ok || d.ok(s, T)) && s.t - (J.h[id] ?? -99) >= F4.rest);
    if (!all.length) continue;
    const id = all.map(([k, d]) => [k, (J.h[k] ?? -1) + (d.ok && !d.cal ? 0 : 3) + hs(s, job + k) * 8]).sort((a, b) => a[1] - b[1])[0][0];  
    J.si = { t: s.t, id, f: J.sn[id] ? 0 : 1 }; J.h[id] = s.t; J.sn[id] = (J.sn[id] || 0) + 1;
  }
  nightSet(s);
}
 
export function situView(s, job) {
  const q = situNow(s, job); if (!q) return null; const n = (jq(s, job).sn[q.id] || 1) - 1, L = q.x.t, w = wayOf(s, job);
  return { id: q.id, job, tag: JB[job].tag, t: L[n % L.length], first: !!q.f && !w, up: q.f && !w ? q.x.up : "", dn: q.f && !w ? q.x.dn : "" };
}
export const rule = (s, job) => { const q = situNow(s, job); return q ? { id: q.id, up: q.up, dn: q.dn, mon: q.mon, w: q.w } : null; };  
export const fx = (s, job, k) => { const q = situNow(s, job); return q && !wayOf(s, job) ? q.fx?.[k] || 0 : 0; };

 
const pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`;
function give(s, job, e, o = {}, out = []) {
  if (!e) return out; const T = T_(s, job), K = o.k || 1;
  if (e.hp) { s.hp = clamp(s.hp + e.hp, 0, s.hpMax || 100); out.push(`스태미너 ${pm(e.hp)}`); }
  if (e.mental) { s.mental = clamp(s.mental + e.mental, 0, 100); out.push(`멘탈 ${pm(e.mental)}`); }
  if (e.ap) { s.apNext = (s.apNext || 0) + e.ap; out.push(`다음 달 행동력 ${pm(e.ap)}`); }
  if (X.emp(s) && e.perf) { s.co.perf = clamp(s.co.perf + e.perf, 0, 100); out.push(`회사 성과 ${pm(e.perf)}`); }
  if (X.emp(s) && e.eye) { s.co.eye = clamp((s.co.eye || 0) + e.eye, 0, 100); out.push(`회사 눈치 ${pm(e.eye)}`); }
  if (e.cash) { const v = Math.round(e.cash * (X.pi?.(s) || 1)); X.money(s, job, v); out.push(`돈 ${v < 0 ? "−" : "+"}${X.won(Math.abs(v))}`); }
  if (job === "tutoring") {
    const st = o.kid;
    if (e.exam) push(s, job, "exam", e.exam * K, 5);
    if (e.exam) out.push(`다음 시험 ${pm(e.exam * K, 1).replace(/\.0$/, "")}점`);
    if (e.par) { for (const x of T.studs) x.par = clamp(x.par + e.par * K, 0, 100); out.push(`학부모 만족 ${pm(Math.round(e.par * K))}`); }
    if (e.sat) { for (const x of T.studs) x.sat = clamp(x.sat + e.sat * K, 0, 100); out.push(`학생 만족 ${pm(Math.round(e.sat * K))}`); }
    if (e.keep) { const x = [...T.studs].sort((a, b) => a.par - b.par)[0]; if (x) { (x.f4 ||= {}).keep = s.t + 6; out.push(`${x.nm || "한 집"}: 떠나려던 마음을 접었다`); } }
    if (e.buzz) T.buzz = clamp(T.buzz + e.buzz, 0, 60);
    if (e.learn) { const l = X.tuLearn?.(s); if (l) out.push(l); }
    if (e.lead) { for (let i = 0; i < e.lead; i++) X.tuLead(s, "ref"); out.push(`문의 +${e.lead}`); }
    if (e.rev) { T.reviews += e.rev; out.push(`학부모 후기 +${e.rev}`); }
    if (e.stars) T.stars = clamp(T.stars + e.stars, 2.5, 5);
    if (e.chan) { const l = X.tuChan?.(s, e.chan); if (l) out.push(l); }
    if (e.rec && T.lv >= 4) { T.rec = Math.min(99, T.rec + e.rec); out.push(`자료집 제작 +${e.rec}%`); }
    if (e.mats) { push(s, job, "mats", e.mats[0], e.mats[1]); out.push(`자료집 판매 ${pm(Math.round((e.mats[0] - 1) * 100))}%(${e.mats[1]}달)`); }
    const x = e.kid && (st || kd(T).sort((a, b) => a.sat - b.sat)[0]);
    if (x) { const k1 = (v) => v * (v > 0 ? K : 1); if (e.kid.sat) x.sat = clamp(x.sat + k1(e.kid.sat), 0, 100); if (e.kid.par) x.par = clamp(x.par + e.kid.par, 0, 100); if (e.kid.ex) { (x.f4 ||= {}).ex = (x.f4.ex || 0) + k1(e.kid.ex); }
      out.push(`${x.nm || "그 학생"}: ` + [e.kid.sat ? `만족 ${pm(Math.round(k1(e.kid.sat)))}` : "", e.kid.ex ? `다음 시험 ${pm(Math.round(k1(e.kid.ex)))}점` : "", e.kid.par ? `학부모 만족 ${pm(e.kid.par)}` : ""].filter(Boolean).join(", ")); }
  } else {
    const st = o.st || T.stores[0], L = o.all ? T.stores : [st]; if (!st) return out;
    if (e.star) { const v = e.star * (e.star > 0 ? K : 1); for (const x of L) x.rating = clamp(x.rating + v, 3.4, 5); out.push(`별점 ${pm(v, 2)}`); }
    if (e.buzz) { for (const x of L) x.buzz = clamp(x.buzz + e.buzz * K, 0, 100); out.push(`입소문 ${pm(Math.round(e.buzz * K))}`); }
    if (e.dem) { const v = 1 + (e.dem[0] - 1) * (e.dem[0] > 1 ? K : 1); push(s, job, "dem", v, e.dem[1], o.all ? null : st.id); out.push(`주문 ${pm(Math.round((v - 1) * 100))}%${e.dem[1] ? `(${e.dem[1] + 1}달)` : "(이번 달)"}`); }
    if (e.mat) { push(s, job, "mat", 1 + e.mat, 0, st.id); out.push(`재료비 ${pm(Math.round(e.mat * 100))}%(이번 달)`); }
    if (e.quit) { push(s, job, "quit", 0, e.quit, st.id); out.push(`알바가 ${e.quit}달은 안 그만둔다`); }
    if (e.morale) { st.morale = clamp(st.morale + e.morale, 0, 100); out.push(`알바 사기 ${pm(e.morale)}`); }
    if (e.crew && st.crew < st.crewNeed) { st.crew++; out.push(`알바 ${st.crew}/${st.crewNeed}명`); }
  }
  return out;
}

 
export function tell(s, job, e, k = 1) {
  if (!e) return ""; if (e.hide) return "어떻게 될지는 모른다"; if (k !== 1) e = { ...e, ...(e.kid ? { kid: Object.fromEntries(Object.entries(e.kid).map(([q, v]) => [q, v > 0 ? Math.round(v * k) : v])) } : {}), ...(e.dem?.[0] > 1 ? { dem: [1 + (e.dem[0] - 1) * k, e.dem[1]] } : {}), ...(e.star > 0 ? { star: e.star * k } : {}), ...(e.buzz ? { buzz: Math.round(e.buzz * k) } : {}) }; const o = [], p = (k, n, d = 0, u = "") => { if (e[k]) o.push(`${n} ${pm(e[k], d)}${u}`); };
  if (job === "tutoring") { p("sat", "학생 만족"); p("par", "학부모 만족"); if (e.exam) o.push(`다음 시험 ${pm(e.exam)}점`); if (e.kid) { if (e.kid.sat) o.push(`만족 ${pm(e.kid.sat)}`); if (e.kid.ex) o.push(`다음 시험 ${pm(e.kid.ex)}점`); if (e.kid.par) o.push(`학부모 만족 ${pm(e.kid.par)}`); } if (e.lead) o.push(`문의 +${e.lead}`); if (e.rev) o.push(`학부모 후기 +${e.rev}`); if (e.mats) o.push(`자료집 판매 ${pm(Math.round((e.mats[0] - 1) * 100))}%(${e.mats[1]}달)`); }
  else { if (e.dem) o.push(`주문 ${pm(Math.round((e.dem[0] - 1) * 100))}%${e.dem[1] ? `(${e.dem[1] + 1}달)` : ""}`); p("star", "별점", 2); p("buzz", "입소문"); if (e.mat) o.push(`재료비 ${pm(Math.round(e.mat * 100))}%`); p("morale", "알바 사기"); if (e.quit) o.push(`알바가 ${e.quit}달은 안 그만둔다`); if (e.crew) o.push("빈자리에 알바 한 명"); }
  p("mental", "멘탈"); p("hp", "스태미너"); if (e.ap) o.push(`다음 달 행동력 ${pm(e.ap)}`); if (X.emp(s)) { p("perf", "회사 성과"); p("eye", "회사 눈치"); } if (e.cash) { const v = Math.round(e.cash * (X.pi?.(s) || 1)); o.push(`돈 ${v < 0 ? "−" : "+"}${X.won(Math.abs(v))}`); } return o.join(" · ");
}

 
export function after(s, id, arg, res) {
  if (!on() || !res) return; note(s, id, arg); say2(s, id, arg, res);
  const job = Object.keys(JB).find((k) => id.startsWith(k === "tutoring" ? "tu_" : "ch_")); if (!job || !mine(s, job)) return;
  const J = jw(s, job), T = T_(s, job); if (J.m?.t !== s.t) J.m = { t: s.t, n: {} };
  const n = (J.m.n[id] = (J.m.n[id] || 0) + 1), w = wayOf(s, job), q = situNow(s, job), out = (res.lines = res.lines || []), st = job === "chicken" ? T.stores?.find((x) => x.id === arg) || T.stores?.[0] : null;
  if (ACT[id] && res.msg && !/자료집 묶음|보강 영상 묶음|면접 세 명/.test(res.msg)) res.msg = turn(s, J, "act_" + id, ACT[id]);  
  if (q && !w) for (const [k, E] of [["up", q.up], ["dn", q.dn]]) { if (!E || E[0] !== id) continue; const from = E[1] === "need" ? (X.tuNeed?.(s) || 1) + 1 : E[1], u = n - from; if (u < 0 || u >= E[2]) continue; const l = give(s, job, E[3], { st }); if (l.length) out.push(...l); if (k === "up") J.hit = (J.hit || 0) + 1; else J.mis = (J.mis || 0) + 1; }
  if (w === "taste" && id === "ch_market" && st) { const v = Math.round((14 + (s.st.mkt || 0) / 8) * (1 - F4.mktTaste) * (n <= 2 ? 1 : 0.35)); st.buzz = clamp(st.buzz - v, 0, 100); }
  if (id !== JB[job].base(w) || n !== 1 || res.scene || s.pending) return;
  const f = face(s, job); if (f === "rep") { const l = repeat(s, job, w, st); if (l) out.push(...l); return; }
  if (f) { const sc = f === "small" ? smallScene(s, job, st) : wayScene(s, job, w, st); if (sc) res.scene = sc; }
}

 
const SAME2 = { workout: /^땀 흘리니/, work_hard: /^보고서/, rest: /^이불 밖/, overtime: /^밤 10시/, study_home: /^책상 앞/, visit_parents: /^본가에 다녀왔다\.$/, co_project: /^신사업/, tu_study: /./, tu_learn: /./, tu_find: /./, tu_make: /자료집 묶음|보강 영상 묶음/, tu_chan: /./ };
function say2(s, id, arg, res) {
  const R = SAME2[id]; if (!R || !res.msg || !R.test(res.msg)) return; if (id === "tu_find" && !res.lines?.includes("답장 없음")) return; if (id === "tu_study" && /교육청|시범 운영/.test(res.msg)) return;
  const k = id === "tu_make" ? "tu_mats" : id === "tu_chan" ? (/설명회/.test(res.msg) ? "tu_fair" : /카페에/.test(res.msg) ? "tu_cafe" : /자료집 맨/.test(res.msg) ? "tu_tube" : "tu_acad") : id, L = ACT2[k]; if (L?.length) res.msg = turn(s, { ix: ((s.f4 ||= {}).ix ||= {}) }, "a2_" + k, L);
}

 
const ev = (job, title, text, choices, f4) => ({ kind: "event", tag: JB[job].tag, title, text, onChoose: "f4", f4: { job, ...f4 }, f4c: 1, ...(job === "chicken" ? { noKin: 1, noLead: true } : {})  , choices: choices.map((c) => ({ eff: {}, text: "", ...c })) });
 
const TAG_BEST = { cam: "hear", drop: "drill", up: "hear", top: "ease", low: "drill", miss: "hear", fresh: "hear", old: "ease", press: "ease", exam: "drill", tired: "ease", quiet: "hear", hab: "drill", adult: "ease" };
export const TAGS = TAG_BEST;
function tagOf(s, st) {
  if (st.g === "성인" || st.g === "재수생") return "adult"; const L = [], g = st.f4 || {}, nx = s.cal % 12 + 1, ex = [4, 6, 10, 12];
  if (st.sat < 45) L.push("cam", "cam"); if ((st.last || 0) <= -5) L.push("drop"); if ((st.last || 0) >= 7) L.push("up"); if (st.sc >= 88) L.push("top"); if (st.sc < 62) L.push("low"); if (s.t - (g.t ?? st.joinT ?? s.t) >= 6) L.push("miss"); if ((st.months || 0) <= 3) L.push("fresh"); if ((st.months || 0) >= 30) L.push("old"); if (st.par < 55) L.push("press"); if (ex.includes(s.cal) || ex.includes(nx)) L.push("exam"); L.push("tired", "quiet", "hab");
  const M = L.filter((x) => x !== g.tg), P = M.length ? M : L; return P[Math.floor(hs(s, "tg" + st.id) * Math.min(P.length, 4))];
}
function kidList(s, n) {
  const T = s.tutoring, L0 = T.studs.filter((x) => !x.grp && x.nm && !x.pause), K = L0.filter((x) => x.g !== "성인" && x.g !== "재수생"), L = K.length >= 2 ? K : L0, used = new Set();
  const A = L.map((st) => ({ st, v: (st.sat < 45 ? -30 : 0) + st.sat / 4 - Math.min(18, s.t - (st.f4?.t ?? st.joinT ?? s.t)) * 1.5 + hs(s, "kl" + st.id) * 20 + (wayOf(s, "tutoring") !== "one" ? 0 : (st.f4?.b || 0) >= F4.bond ? 10 : (leftM(s, st) ?? 99) <= 9 ? -10 : 0) })).sort((a, b) => a.v - b.v).slice(0, n);
  return A.map(({ st }) => { let tg = tagOf(s, st); if (used.has(tg)) for (const x of ["tired", "quiet", "hab"]) if (!used.has(x)) { tg = x; break; } used.add(tg); return { id: st.id, nm: st.nm, tg }; });
}
const lineOf = (s, J, k) => { const sj = s.tutoring.studs.find((x) => x.id === k.id)?.subj; let x = ""; for (let i = 0; i < 4; i++) { x = turn(s, J, "kid_" + k.tg, TU.KID[k.tg]); if ((/영어/.test(x) && sj !== "영어") || (/분수|빼기/.test(x) && sj !== "수학")) continue; break; } return fill(x, k.nm); };  
function kidScene(s, small) {
  const J = jw(s, "tutoring"), L = kidList(s, small ? 2 : 3 + (nodeN(s, "tutoring") >= 1 ? 1 : 0)); if (L.length < 2) return null;
  for (const k of L) k.x = lineOf(s, J, k); const q = situNow(s, "tutoring");
  if (!small && wayOf(s, "tutoring") === "one") { const V = L.map((k) => { const x = s.tutoring.studs.find((y) => y.id === k.id), a = s.t - (x?.f4?.t ?? x?.joinT ?? s.t); return { k, v: (x?.f4?.b || 0) >= F4.bond ? 0 : (x?.sat < 45 ? 50 : 0) + (a >= 5 ? a : 0) }; }).filter((x) => x.v).sort((a, b) => b.v - a.v)[0]; if (V) V.k.rk = 1; }  
  return ev("tutoring", TU.T.kid, `${turn(s, J, "kidIn", TU.KID_IN)}\n\n${L.map((k) => k.x).join("\n")}`, L.map((k) => ({ t: small ? fill(turn(s, J, "sm_" + TAG_BEST[k.tg], TU.SMALL[TAG_BEST[k.tg]]), k.nm) : `${jo(k.nm, "을", "를")} 먼저 부른다`, sub: small ? tell(s, "tutoring", howE(s, TAG_BEST[k.tg], adult(s, k.id)), 1.5) : kidSub(s, k.id) + (k.rk ? ` · 이번에도 넘기면 만족 −${F4.skip[0]}${adult(s, k.id) ? "" : `, 다음 시험 −${F4.skip[1]}점`}` : ""), text: small ? "" : `${k.nm}부터 화면을 켰다.` })), { k: small ? "kids" : "kid", L, ...(q ? { sit: q.w.one } : {}) });
}
const leftM = (s, st) => { const L = X.tuLeft?.(s, st) ?? 999; return L < 999 ? L : null; };  
const kidSub = (s, id) => {  
  const x = s.tutoring.studs.find((y) => y.id === id); if (!x) return ""; const a = s.t - (x.f4?.t ?? x.joinT ?? s.t), w = wayOf(s, "tutoring") === "one", l = w ? leftM(s, x) : null, o = [];
  if (w) o.push(`사이 ${x.f4?.b || 0}/${F4.bond}`); if (!w || x.sc < 90) o.push(`성적 ${Math.round(x.sc)}점`); if (!w || x.sat < 85) o.push(`만족 ${Math.round(x.sat)}`); if (l != null && l <= 24) o.push(l <= 0 ? "이번 달 졸업" : `졸업까지 ${l}달`); if (a >= 3) o.push(`따로 못 본 지 ${a}달`); return o.join(" · "); };
const recall = (s, J, kid) => { const f = s.tutoring.studs.find((x) => x.id === kid.id)?.f4; if (wayOf(s, "tutoring") !== "one" || !f?.lh) return ""; const long = s.t - (f.t ?? s.t) >= 9, k = long ? "long" : `${f.lh}_${f.lg ? "g" : "p"}`; return fill(turn(s, J, "rc_" + k, long ? TB.RECALL.long : TB.RECALL[f.lh][f.lg ? "g" : "p"]), kid.nm) + "\n\n"; };  
function howScene(s, kid, sit) {
  const J = jw(s, "tutoring"), H = TU.HOW; return ev("tutoring", kid.nm, (recall(s, J, kid) || fill(turn(s, J, "open", TB.OPEN), kid.nm)).trim(), ["hear", "drill", "ease"].map((h) => ({ t: turn(s, J, "how_" + h, H[h].t), sub: [tell(s, "tutoring", howE(s, h, adult(s, kid.id)), nodeN(s, "tutoring") >= 2 ? 1.25 : 1), h === "drill" && termK(s).ex && !adult(s, kid.id) ? "시험이 가깝다" : h !== "drill" && termK(s).sat && !adult(s, kid.id) ? "방학이라 마음이 크게 풀린다" : ""].filter(Boolean).join(" · "), h })), { k: "how", kid, sit });
}
 
function oneScene(s) {
  const J = jw(s, "tutoring"), k = kidList(s, 1)[0]; if (!k) return null; k.x = lineOf(s, J, k); const ad = adult(s, k.id);
  return ev("tutoring", k.nm, `${fill(turn(s, J, "open", TB.OPEN), k.nm)}\n\n${k.x}`, ["hear", "drill", "ease"].map((h) => ({ t: turn(s, J, "how_" + h, TU.HOW[h].t), sub: tell(s, "tutoring", howE(s, h, ad), 1), h })), { k: "how1", kid: k });
}
const HOWE = { hear: { kid: { sat: 14, ex: -2 } }, drill: { kid: { ex: 5, sat: -4 } }, ease: { kid: { sat: 7, par: -3 } } };
 
const termK = (s) => (X.tuExam?.(s.cal) ? { ex: 1.6 } : [1, 2, 7, 8].includes(s.cal) ? { sat: 1.5 } : {}), adult = (s, id) => s.tutoring.studs.find((x) => x.id === id)?.g === "성인", howE = (s, h, ad) => { if (ad) return { kid: { sat: { hear: 12, drill: 9, ease: 7 }[h] } };   const t = termK(s), k = { ...HOWE[h].kid }; if (t.ex && k.ex > 0) k.ex = Math.round(k.ex * t.ex); if (t.sat && k.sat > 0) k.sat = Math.round(k.sat * t.sat); return { kid: k }; };  
function treat(s, kid, h, sit, auto) {  
  const J = jw(s, "tutoring"), T = s.tutoring, st = T.studs.find((x) => x.id === kid.id); if (!st) return []; const best = TAG_BEST[kid.tg] === h, fit = sit === h, K = (best ? 1.5 : 1) * (fit ? 1.3 : 1) * (nodeN(s, "tutoring") >= 2 ? 1.25 : 1), f = (st.f4 ||= {});
  if (auto !== 1) f.t = s.t; f.n = (f.n || 0) + 1; f.tg = kid.tg; f[h] = (f[h] || 0) + 1; if (h === "hear") f.keep = Math.max(f.keep || 0, s.t + (best ? 6 : 3)); if (h === "ease") f.fl = 1; J.last = h; if (auto !== 1) f.xs = 1; if (!auto || auto === 3) { f.lh = h; f.lg = best ? 1 : 0; } const b0 = f.b || 0; if (wayOf(s, "tutoring") === "one" && auto !== 1) f.b = Math.min(F4.bond, b0 + (best && (!auto || auto === 3) ? 2 : 1));
  s._sceneText = fill(turn(s, J, `r_${h}_${best ? "g" : "p"}`, TU.HOW[h][best ? "g" : "p"]), st.nm) + (fit && !best ? " " + turn(s, J, "fit", TU.FIT) : "");
  const out = give(s, "tutoring", howE(s, h, st.g === "성인"), { kid: st, k: K }); if (best && !auto) out.unshift("이 아이에게 통했다"); if ((f.b || 0) > b0) out.push(f.b >= F4.bond ? `${st.nm}: 사이 ${f.b}/${F4.bond}. 졸업하고도 연락할 아이다` : `사이 +${Math.round(f.b - b0)} (${f.b}/${F4.bond})`); return out;
}
 
function clsState(s) {
  const J = jw(s, "tutoring"), nm = (k) => X.tuName(s, "cls" + k, [...(J.cls?.m || []).map((x) => x.nm), J.cls?.h?.nm, ...(J.cls?.past || [])]);
  if (!J.cls) { J.cls = { m: [], b: 0, n: 0 }; for (const tr of ["calm", "quick", "funny"]) J.cls.m.push({ tr, nm: nm(tr) }); }
  if (!J.cls.h) { J.cls.h = { nm: nm("h" + J.cls.n), p: 0 }; (J.cls.past ||= []).push(J.cls.h.nm); if (J.cls.past.length > 14) J.cls.past.shift(); } J.cls.h.k ||= ["calm", "quick", "funny"][Math.floor(h01(`${s.seed}:clsk:${J.cls.n}`) * 3)]; return J.cls;
}
function pickKind(s, job, w) { const q = situNow(s, job); return q ? q.w[w] : JB[job].kinds[w][Math.floor(hs(s, "clue" + w) * 3)]; }
const missT = (s) => (s.tutoring.lv < 4 || nodeN(s, "tutoring") >= 3 ? "안 나오면 그대로" : "안 나오면 석 달 자료집 판매 −55%");
 
const TG_OF = { hear: "quiet", drill: "hab", ease: "tired" };
function formScene(s, w) {
  const F = GEN.TU_FORM?.[w]; if (!F?.length) return null; const J = jw(s, "tutoring"); let b, L, nm, ex = {};
  if (w === "one") { const k = kidList(s, 1)[0]; if (!k || adult(s, k.id)) return null; b = TAG_BEST[k.tg]; nm = k.nm; ex = { kid: { id: k.id, nm: k.nm, tg: TG_OF[b] } }; }
  else if (w === "cls") { const C = clsState(s); if (C.m.some((m) => m.tr === C.h.k && (m.f || 0) >= 2)) return null; b = C.h.k; nm = C.h.nm; }  
  else { b = pickKind(s, "tutoring", w); J.pu ||= subjOf(s); nm = turn(s, J, "unit_" + J.pu, TB.UNIT[J.pu]); ex = { u: nm }; }
  L = F.filter((x) => x.b === b && !x.late); if (!L.length) return null; const LT = s.age >= 44 ? F.filter((x) => x.b === b && x.late && (x.late < 2 || s.t - (s.tutoring.t0 ?? s.sj?.know?.tutoring ?? s.t) >= 168)  ) : [], lk = `form_${w}_${b}_l`, x0 = LT.length && (J.ix?.[lk] || 0) < LT.length ? turn(s, J, lk, LT)   : turn(s, J, `form_${w}_${b}`, L), x = x0.alt && !x0.late && Math.floor(((J.ix?.[`form_${w}_${b}`] || 1) - 1) / L.length) % 2 ? { ...x0, ...x0.alt } : x0  , C = w === "cls" ? J.cls : null;
  const mf = (t, o) => { const m = C?.m.find((y) => y.tr === o)?.nm; t = fill(t, nm); return m ? t.replace(/\{M이\}/g, jo(m, "이", "가")).replace(/\{M은\}/g, jo(m, "은", "는")).replace(/\{M을\}/g, jo(m, "을", "를")).replace(/\{M과\}/g, jo(m, "과", "와")).replace(/\{M\}/g, m) : t; };
  const sub = (o) => (w === "one" ? tell(s, "tutoring", howE(s, o, false), nodeN(s, "tutoring") >= 2 ? 1.25 : 1) : w === "cls" ? clsSub(s, C.m.find((m) => m.tr === o)) : probSub(s, J, o));
  return ev("tutoring", x.t, fill(x.x, nm), x.c.map((c) => ({ t: mf(c.t, c.o), sub: sub(c.o) })), { k: "form", w, b, o: x.c.map((c) => c.o), r: x.c.map((c) => mf(c.r, c.o)), ...ex });
}
export const tuSubj = (s) => s.f4?.tutoring?.pu || subjOf(s);  
const subjOf = (s) => { const n = {}; for (const x of s.tutoring.studs) if (TB.UNIT[x.subj]) n[x.subj] = (n[x.subj] || 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || "수학"; };
const clsSub = (s, m) => (m.tr === "quick" ? `반 다음 시험 +${Math.round(2 * ((m.f || 0) >= 2 ? 0.5 : 1) * (nodeN(s, "tutoring") >= 2 ? 1.25 : 1))}점 · 반 만족 −4` : CLSE[m.tr].sub) + ((m.f || 0) >= 2 ? " · 지쳐서 효과 절반, 반 만족 −6" : "");
const probSub = (s, J, o) => (J.lp === o ? { base: `지난번과 같은 쪽 · ${s.tutoring.lv >= 4 ? "자료집 판매 +6%" : "학생 점수는 그대로"}`, twist: "지난번과 같은 쪽 · 학생 점수 +1 · 학부모 만족 −3", past: `지난번과 같은 쪽 · 나올 확률이 낮다 · ${missT(s)}` } : { base: s.tutoring.lv >= 4 ? "시험 뒤 석 달 자료집 판매 +12%" : "시험 뒤 학생 점수 +1", twist: "학생 점수 +1~2 · 학부모 만족 −3", past: s.tutoring.lv >= 4 ? `나오면 석 달 자료집 판매 +50%, 학부모 후기 +1 · ${missT(s)}` : "나오면 학부모 후기 +1 · 안 나오면 그대로" })[o];
function wayScene(s, job, w, st) {
  if (half(job) && [4, 10].includes(s.cal)) { const f = formScene(s, w); if (f) return f; }
  const J = jw(s, job), k00 = pickKind(s, job, w), k0 = k00, sit = "";  
  if (w === "one") return kidScene(s, false);
  if (w === "cls") {  
    const C = clsState(s), h = C.h, N = TB.NEED[h.k], x = h.v ? N.next[Math.min(N.next.length - 1, Math.floor(h.p * 1.4) + (h.v - 1) % 2)] : N.first[Math.floor(h01(`${s.seed}:nf:${C.n}`) * N.first.length)], tr = C.m.filter((m) => (m.f || 0) >= 2); h.v = (h.v || 0) + 1;
    return ev(job, TU.T.cls, [GU.alt(s, "tutoring", "seat"), fill(x, h.nm), ...tr.map((m) => fill(turn(s, J, "tired", TB.TIRED), m.nm))].filter(Boolean).join("\n"), C.m.map((m) => ({ t: fill(turn(s, J, "seat_" + m.tr, TU.CLS.seat[m.tr]), m.nm), sub: clsSub(s, m) })), { k: "cls", b: h.k, o: C.m.map((m) => m.tr) }); }
  if (w === "prob") { const sj = (J.pu ||= subjOf(s)), u = turn(s, J, "unit_" + sj, TB.UNIT[sj]), O = ["base", "twist", "past"]; return ev(job, TU.T.prob, `${sit}${fill(turn(s, J, "clue_" + k0, TU.PROB.clue[k0]), u)}`, O.map((o) => ({ t: fill(turn(s, J, "opt_" + o, TU.PROB.opt[o]), u), sub: J.lp === o ? { base: `지난번과 같은 쪽 · ${s.tutoring.lv >= 4 ? "자료집 판매 +6%" : "학생 점수는 그대로"}`, twist: "지난번과 같은 쪽 · 학생 점수 +1 · 학부모 만족 −3", past: `지난번과 같은 쪽 · 나올 확률이 낮다 · ${missT(s)}` }[o] : { base: s.tutoring.lv >= 4 ? "시험 뒤 석 달 자료집 판매 +12%" : "시험 뒤 학생 점수 +1", twist: "학생 점수 +1~2 · 학부모 만족 −3", past: s.tutoring.lv >= 4 ? `나오면 석 달 자료집 판매 +50%, 학부모 후기 +1 · ${missT(s)}` : "나오면 학부모 후기 +1 · 안 나오면 그대로" }[o] })), { k: "prob", b: k0, o: O, u }); }
  if (w === "taste") {
    if (J.sign) { const q0 = turn(s, J, "signAsk", CH.OIL.signAsk), x0 = seat(st, turn(s, J, "oc_" + k0, CH.OIL.clue[k0])); return ev(job, CH.T.sign, `${sit}${q0.replace(/\{S\}/g, CH.OIL.name[J.sign])}\n\n${x0}`, [{ t: fill(CH.OIL.keep, null).replace(/\{S\}/g, CH.OIL.name[J.sign]), sub: (J.sk || 0) >= 2 ? `주문 +1%(3달) · ${CB.KEEP3.replace(/\.$/, "")}` : "주문 +4%(3달)" }, ...["rest", "twice", "sauce"].filter((o) => o !== J.sign).map((o) => ({ t: turn(s, J, "oil_" + o, CH.OIL.opt[o]), sub: `${tell(s, job, OILE[o][0], 0.6)}${J.so?.[o] ? ` · 새 간판 ${J.so[o]}/${F4.sign}` : ""}` }))], { k: "sign", b: k0, o: ["keep", ...["rest", "twice", "sauce"].filter((o) => o !== J.sign)], st: st?.id, w: whoOf(q0), w2: whoOf(x0) }); }
    return oilScene(s, st, ["rest", "twice", "sauce"], k0, sit);
  }
  if (w === "quick") { const O = alO(J), k0 = O[AL0.indexOf(k00)], n = snagOf(s, k0, O), kq = (nodeN(s, job) >= 2 ? 1.25 : 1) * F4.wk.quick, late = alLack(s, st);
    return ev(job, CH.T.alley, `${sit}${turn(s, J, "clue_" + k0, alT(k0, "clue"))}\n\n${turn(s, J, `sn_${n.o}_${n.k}`, alT(n.o, "snag")[n.k])}`, O.map((o) => { const e = snE(alE(s, o)[0], n.o === o ? n.k : "", kq), hv = n.o === o && n.k === "riv"; return { t: turn(s, J, "al_" + o, alT(o, "opt")), sub: [tell(s, job, e, kq * (hv ? 0.5 : 1)), (n.o === o && SNG[n.k]) || "", late && o !== "noon" ? "사람이 모자라 늦는다(별점 −0.05)" : "", J.own?.[o] ? `우리 골목${alAge(s, J, o) >= 3 ? `(${alAge(s, J, o)}달 안 감)` : ""}` : J.al?.[o] ? `${J.al[o]}/${F4.own}` : ""].filter(Boolean).join(" · ") }; }), { k: "alley", b: k0, o: O, st: st?.id, sn: n }); }
  if (w === "chain") { const Ms = s.chicken.stores.filter((x) => x.mgr); if (!Ms.length) return oilScene(s, st, ["rest", "twice", "sauce"], pickKind(s, job, "taste"), sit);   if (Ms.length > 1) { J.vis ||= {}; return ev(job, CH.T.visit, `${sit}${turn(s, J, "visIn", CH.MGR.visit)}`, Ms.map((x) => { const a = awayM(s, J, x); return { t: `${x.name} · 별점 ${x.rating.toFixed(1)}${a >= 3 ? ` · ${a}달 만` : ""}`, sub: `알바 ${x.crew}/${x.crewNeed}명 · 사기 ${Math.round(x.morale)}${a >= 3 ? " · 주문 −${Math.round((1 - F4.away) * 100)}% 중" : ""}`, text: `${x.name} 뒷문으로 들어갔다.` }; }), { k: "visit", b: k0, o: Ms.map((x) => x.id) }); } return askScene(s, Ms[0], k0, sit); }
  return null;
}
function oilScene(s, st, O, b, sit = "") { const J = jw(s, "chicken"), x = seat(st, turn(s, J, "clue_" + b, CH.OIL.clue[b])); return ev("chicken", CH.T.oil, `${sit}${x}`, O.map((o) => ({ t: turn(s, J, "oil_" + o, CH.OIL.opt[o]), sub: tell(s, "chicken", OILE[o][0], (nodeN(s, "chicken") >= 2 ? 1.25 : 1) * (wayOf(s, "chicken") ? F4.wk.taste : 1)) })), { k: "oil", b, o: O, st: st?.id, w: whoOf(x) }); }
function askScene(s, st, b, sit = "") { const J = jw(s, "chicken"), O = ["pay", "week", "crew"]; return ev("chicken", CH.T.ask, `${sit}${turn(s, J, "clue_" + b, CH.MGR.clue[b]).replace(/\{M\}/g, st.name)}`, O.map((o) => ({ t: turn(s, J, "mg_" + o, CH.MGR.opt[o]), sub: tell(s, "chicken", { ...mgE(s, o), ...(o === "week" && nodeN(s, "chicken") < 3 ? { ap: -1 } : {}) }) })), { k: "ask", b, o: O, st: st.id }); }
function smallScene(s, job, st) {
  if (job === "tutoring") { const J = jw(s, "tutoring"); J.smN = (J.smN || 0) + 1; return (J.smN % 2 === 0 && oneScene(s)) || kidScene(s, true); }
  const b = ["rest", "twice", "sauce"][Math.floor(hs(s, "sm") * 3)], o = ["rest", "twice", "sauce"].filter((x) => x !== b)[Math.floor(hs(s, "sm2") * 2)]; return oilScene(s, st, hs(s, "sm3") < 0.5 ? [b, o] : [o, b], b);
}
const OILE = { rest: [{ star: 0.02, mat: 0.02 }, { star: 0.035, dem: [1.03, 2], mat: 0.02 }], twice: [{ dem: [1.03, 1], hp: -6 }, { dem: [1.05, 1], hp: -6 }], sauce: [{ buzz: 8, star: -0.01 }, { buzz: 13, dem: [1.04, 2], star: -0.01 }] };
const CLSE = { calm: { sub: "반 학부모 만족 +4 · 다음 시험 −2점" }, funny: { sub: "반 만족 +4 · 반 학부모 만족 −3" } };
const ALE = { eve: [{ dem: [1.02, 0], eye: 4 }, { dem: [1.09, 0], eye: 4 }], night: [{ dem: [1.02, 0], hp: -9 }, { dem: [1.1, 0], hp: -9 }], noon: [{ dem: [1.02, 0], mental: -3 }, { dem: [1.08, 0], star: 0.03, mental: -3 }], dock: [{ dem: [1.02, 0], morale: -4 }, { dem: [1.1, 0], morale: -4 }], ball: [{ dem: [1.02, 0], hp: -6 }, { dem: [1.09, 0], buzz: 6, hp: -6 }], hosp: [{ dem: [1.02, 0], mental: -3 }, { dem: [1.08, 0], star: 0.04, mental: -3 }] };  
const AL0 = ["eve", "night", "noon"], ALN = ["dock", "ball", "hosp"], ALL6 = [...AL0, ...ALN], alO = (J) => { const L = AL0.slice(), P = ALN.slice(); for (const o of Object.keys(J?.own || {})) { const i = L.indexOf(o); if (i >= 0 && P.length) L[i] = P.shift(); } return L; };  
const alN = (o) => CB.NEWAL[o]?.n || { eve: "학원 앞", night: "오피스텔", noon: "놀이터" }[o];
const alT = (o, k) => (ALN.includes(o) ? { opt: CB.NEWAL[o].opt, clue: CB.NEWAL[o].clue, r: CB.NEWAL[o].r, own: CB.NEWAL[o].own, snag: CB.NEWAL[o].snag }[k] : { opt: CH.ALLEY.opt[o], clue: CH.ALLEY.clue[o], r: CH.ALLEY.r[o], own: CB.GOLMOK[o], snag: CB.SNAG[o] }[k]);
const alE = (s, o) => (o === "eve" && !X.emp(s) ? ALE.eve.map((e) => ({ dem: e.dem, hp: -5 })) : ALE[o]);  
const snagOf = (s, b, O) => { const o = hs(s, "snO") < 0.7 ? b : O.filter((x) => x !== b)[Math.floor(hs(s, "snP") * 2)]; return { o, k: ["riv", "leg", "cold"][Math.floor(hs(s, "snK") * 3)] }; };  
const SNG = { riv: "옆집과 나눠 가져 반만 온다" }, snE = (e, k, K) => (k === "leg" ? { ...e, hp: (e.hp || 0) - 10 } : k === "cold" ? { ...e, star: Math.round(((e.star || 0) * K - 0.06) * 100) / 100 } : e);
const alLack = (s, st) => !!st && !st.mgr && st.crewNeed - st.crew > Math.floor(st.shifts / 2) + (nodeN(s, "chicken") >= 3 ? 1 : 0);
const alAge = (s, J, o) => s.t - (J.alT?.[o] ?? s.t);  
const mgE = (s, o) => { const K = (nodeN(s, "chicken") >= 2 ? 1.25 : 1) * F4.wk.chain, e = { ...MGE[o] }; if (e.morale) e.morale = Math.round(e.morale * K); if (e.dem) e.dem = [1 + (e.dem[0] - 1) * K, e.dem[1]]; return e; };
const MGE = { pay: { cash: -40, morale: 16 }, week: { dem: [1.02, 5] }, crew: { crew: 1, morale: 8, cash: -20 } };
const seat = (st, x) => (st && st.type !== "hall" && CH.DV[x]) || x;  
const fit = (s, J, key, L, ok, tag) => {  
  const F = L.filter(ok), P = F.length > 1 ? F : L, z = key + "_z"; let x = turn(s, J, `${key}_${tag}`, P); if (P.length > 2 && L.indexOf(x) === J.ix[z]) x = turn(s, J, `${key}_${tag}`, P); J.ix[z] = L.indexOf(x); return x;
};
const alTurn = (s, J, key, L, a) => fit(s, J, key, L, (x) => a < 0 || !CB.AT[x] || CB.AT[x].includes(a), a);  
const head = (M, x) => { for (const k in M) if (x.startsWith(k)) return M[k]; return null; };
const whoOf = (x) => head(CH.WHO, x) || "매";  
const forWho = (s, J, key, L, st, w) => seat(st, fit(s, J, key, L, (x) => { const f = head(CH.FOR, seat(st, x)); return !w || !f || f.includes(w); }, w || "x"));  
const nthOk = (n) => `${["첫", "두", "세", "네"][n - 1] || n}${n > 4 ? "" : " "}번째 성공`;
const rtxt = (s, J, key, P, g) => turn(s, J, `${key}_${g ? "g" : "p"}`, P[g ? "g" : "p"]);
function doOil(s, o, b, st, lines, who) {
  const J = jw(s, "chicken"), g = o === b, w = wayOf(s, "chicken"); s._sceneText = forWho(s, J, `or_${o}_${g ? "g" : "p"}`, CH.OIL.r[o][g ? "g" : "p"], st, who); lines.push(...give(s, "chicken", !g && nodeN(s, "chicken") >= 3 ? { ...OILE[o][0], star: Math.max(0, OILE[o][0].star || 0) } : OILE[o][g ? 1 : 0], { st, k: (nodeN(s, "chicken") >= 2 ? 1.25 : 1) * (w ? F4.wk.taste : 1) })); J.last = o;
  if (g) lines.unshift("손님 입에 맞았다"); if (g) { (J.oil ||= {})[o] = (J.oil[o] || 0) + 1; if (w === "taste" && !J.sign && J.oil[o] >= F4.sign) { J.sign = o; J.signT = s.t; lines.push(`간판에 한 줄이 붙었다: ${CH.OIL.name[o]}`); X.log?.(s, `치킨집 간판에 '${CH.OIL.name[o]}'${jo(CH.OIL.name[o], "이라고", "라고").slice(CH.OIL.name[o].length)} 적었다`, "work"); } else if (w !== "chain") lines.push(`${CH.OIL.name[o]} ${nthOk(J.oil[o])}`); }
}
 
export function choose(s, i, sc, okv) {
  const f = sc?.f4; if (!f) return []; const job = f.job, out = [], T = job ? T_(s, job) : null, J = job ? jw(s, job) : null, st = f.st && T?.stores ? T.stores.find((x) => x.id === f.st) || T.stores[0] : null;
  if (f.k === "kids") { const k = f.L[i]; return treat(s, k, TAG_BEST[k.tg], null, 2); }
  if (f.k === "kid") { if (!(nodeN(s, job) >= 3)) for (const x of T.studs) if (!x.grp && x.id !== f.L[i].id) x.sat = clamp(x.sat + F4.unseen, 0, 100); s.sceneQ.unshift(howScene(s, f.L[i], f.sit));
    const rk = f.L.find((k, j) => k.rk && j !== i), rx = rk && T.studs.find((x) => x.id === rk.id); if (!rx) return []; rx.sat = clamp(rx.sat - F4.skip[0], 0, 100); (rx.f4 ||= {}).ex = (rx.f4.ex || 0) - F4.skip[1]; s._sceneText = fill(turn(s, J, "skip", TB.SKIP), rx.nm); return [`${rx.nm}: 만족 −${F4.skip[0]}${rx.g === "성인" ? "" : ` · 다음 시험 −${F4.skip[1]}점`}`]; }
  if (f.k === "how1") return treat(s, f.kid, sc.choices[i].h, null, 2);  
  if (f.k === "how") { const h = sc.choices[i].h; qk(s, J, { h, g: TAG_BEST[f.kid.tg] === h ? 1 : 0, id: f.kid.id, nm: f.kid.nm }); return treat(s, f.kid, h, f.sit); }
  if (f.k === "cls") { qk(s, J, { h: f.o[i], g: f.o[i] === f.b ? 1 : 0, n: J.cls?.n }); return doCls(s, f.o[i], f.b); }
  if (f.k === "prob") { qk(s, J, { h: f.o[i], g: f.o[i] === f.b ? 1 : 0, u: f.u }); return doProb(s, f.o[i], f.b, f.u); }
  if (f.k === "form") { const o = f.o[i], g = o === f.b ? 1 : 0; let L;
    if (f.w === "one") { if (!T.studs.some((x) => x.id === f.kid.id)) return []; if (!(nodeN(s, job) >= 3)) for (const x of T.studs) if (!x.grp && x.id !== f.kid.id) x.sat = clamp(x.sat + F4.unseen, 0, 100); qk(s, J, { h: o, g, id: f.kid.id, nm: f.kid.nm }); L = treat(s, f.kid, o, null); }
    else { qk(s, J, { h: o, g, n: J.cls?.n, ...(f.u ? { u: f.u } : {}) }); L = f.w === "cls" ? doCls(s, o, f.b) : doProb(s, o, f.b, f.u); }
    s._sceneText = f.r[i]; return L; }
  if (f.k === "oil") { doOil(s, f.o[i], f.b, st, out, f.w); return out; }
  if (f.k === "sign") {
    const o = f.o[i]; if (o === "keep") { s._sceneText = forWho(s, J, "keepR", CH.OIL.keepR, st, f.w); const hit = f.b === J.sign; J.sk = hit ? 0 : (J.sk || 0) + 1; return [...(hit ? ["간판을 보고 온 손님이었다"] : []), ...give(s, job, { dem: [hit ? 1.07 : J.sk > 2 ? 1.01 : 1.04, 2] }, { st })]; }
    const g = o === f.b, L = []; J.sk = 0; s._sceneText = forWho(s, J, `or_${o}_${g ? "g" : "p"}`, CH.OIL.r[o][g ? "g" : "p"], st, f.w2); if (g) { L.push("손님 입에 맞았다"); (J.so ||= {})[o] = (J.so[o] || 0) + 1; }
    if (g && J.so[o] >= F4.sign) { J.sign = o; J.signT = s.t; J.so = {}; s._sceneText = turn(s, J, "signch", CB.SIGNCH).replace(/\{S\}/g, CH.OIL.name[o]); X.log?.(s, `치킨집 간판을 '${CH.OIL.name[o]}'${jo(CH.OIL.name[o], "으로", "로").slice(CH.OIL.name[o].length)} 바꿨다`, "work"); return [...L, "간판이 바뀌었다", ...give(s, job, { dem: [1.1, 3], buzz: 12 }, { st })]; }  
    return [...L, ...give(s, job, OILE[o][g ? 1 : 0], { st, k: g ? 1.4 : 0.6 }), ...(g ? [`새 간판 ${J.so[o]}/${F4.sign}`] : [])]; }
  if (!st && /^(alley|ask|sign|oil)$/.test(f.k)) return [];
  if (f.k === "alley") { doAlley(s, f.o[i], f.b, st, out, f.sn, alT(f.o[i], "opt").indexOf(sc.choices?.[i]?.t)); return out; }
  if (f.k === "visit") { const x = T.stores.find((y) => y.id === f.o[i]); if (x) s.sceneQ.unshift(askScene(s, x, f.b)); return []; }
  if (f.k === "ask") { doAsk(s, f.o[i], f.b, st, out); return out; }
  if (f.k === "wayt") { J.way = f.o[i]; J.wt = s.t; J.g = 0; if (X.tuMax) T.open = Math.min(T.open, Math.max(1, X.tuMax(s))); X.log?.(s, `화상과외 갈래를 정했다: ${TU.WAY[J.way].n}`, "work"); return [`갈래: ${TU.WAY[J.way].n}`, TU.WAY[J.way].d]; }
  if (f.k === "exam") return examPick(s, i, f);
  if (f.k === "bye") { const st = (J.gr || []).find((x) => x.nm === f.nm); if (st) st.c = i; return give(s, job, [{ mental: 6 }, { lead: 1 }, { rev: 1, mental: 3 }][i]); }
  if (f.k === "back") return backPick(s, job, i, f);
  if (f.k === "late") { J.mem["L_" + f.id] = i; return []; }
  if (f.k === "night") return nightChoose(s, i, f, sc?.title);
  return [];
}
const qk = (s, J, q) => { if (D.TUHALF_ON) J.qk = { t: s.t, ...q }; };  
function doCls(s, o, b, rep  ) {
  const J = jw(s, "tutoring"), T = s.tutoring, C = clsState(s), m = C.m.find((x) => x.tr === o), tr = !rep && (m.f || 0) >= 2, g = o === (b === "*" ? C.h.k : b), G = T.studs.find((x) => x.grp), out = [], K = (nodeN(s, "tutoring") >= 2 ? 1.25 : 1) * (tr ? 0.5 : 1); J.last = o;
  s._sceneText = fill(rtxt(s, J, "cr_" + o, TU.CLS.r[o], g), C.h.nm).replace(/\{M\}/g, m.nm).replace(/\{M이\}/g, jo(m.nm, "이", "가")); C.h.p += (g ? 2 : nodeN(s, "tutoring") >= 3 ? 1 : 0.5) * (tr ? 0.5 : 1); for (const x of C.m) x.f = x === m ? (x.f || 0) + (rep ? 0 : 1) : Math.max(0, (x.f || 0) - 1); if (G) { const f = (G.f4 ||= {}); if (o === "calm") f.ex = (f.ex || 0) - 2; if (o === "quick") G.sat = clamp(G.sat - 4, 0, 100); if (o === "funny") G.par = clamp(G.par - 3, 0, 100); if (tr) { G.sat = clamp(G.sat - 6, 0, 100); out.push("반 만족 −6"); } }
  if (G) { if (o === "quick") { (G.f4 ||= {}).ex = (G.f4.ex || 0) + (g ? 5 : 2) * K; out.push(`반 다음 시험 +${Math.round((g ? 5 : 2) * K)}점`); } if (o === "calm") { G.par = clamp(G.par + (g ? 10 : 4) * K, 0, 100); out.push(`반 학부모 만족 +${Math.round((g ? 10 : 4) * K)}`); } if (o === "funny") { G.sat = clamp(G.sat + (g ? 10 : 4) * K, 0, 100); if (g && G.size < 4) { G.size++; T.gtot++; out.push(`빈자리에 한 명이 왔다(${G.size}명)`); } else out.push(`반 만족 +${Math.round((g ? 10 : 4) * K)}`); } if (!g && G.size > 2 && nodeN(s, "tutoring") < 3 && hs(s, "clsx") < 0.25) { G.size--; out.push(`한 명이 말없이 나갔다(${G.size}명)`); } }
  if (C.h.p >= 6) { C.n++; C.b = Math.min(F4.clsMax, C.b + F4.clsUp); out.push(`${C.h.nm}: 자리를 잡았다. 반 수업료 +${Math.round(C.b * 100)}%`); C.h = null; }
  for (const x of T.studs) if (!x.grp && nodeN(s, "tutoring") < 3) x.par = clamp(x.par - 1.5, 0, 100); return out;
}
function doProb(s, o, b, u) { const J = jw(s, "tutoring"), T = s.tutoring, re = u && J.lp === o ? 1 : 0; J.last = o; if (u) J.lp = o; if (o === "twist") for (const x of T.studs) x.par = clamp(x.par - 3, 0, 100); (J.pg ||= []).push({ o, g: o === b ? 1 : 0, t: s.t, ...(u ? { u } : {}), ...(re ? { r: 1 } : {}) }); s._sceneText = turn(s, J, "pr_" + o, TU.PROB.r[o]); const g = Math.round(10 * (nodeN(s, "tutoring") >= 2 ? 1.25 : 1)); if (T.lv >= 4) T.rec = Math.min(99, T.rec + g); return [`이번 시험에 낼 쪽지 ${J.pg.length}장`, ...(T.lv >= 4 ? [`자료집 제작 +${g}%`] : [])]; }
function doAlley(s, o, b, st, out, sn, a = -1) {
  const J = jw(s, "chicken"), g = o === b, lack = alLack(s, st), sk = sn?.o === o ? sn.k : ""; s._sceneText = lack && o !== "noon" ? turn(s, J, "lateD", CH.ALLEY.late) : alTurn(s, J, `ar_${o}_${g ? "g" : "p"}`, alT(o, "r")[g ? "g" : "p"], a); J.last = o; (J.alT ||= {})[o] = s.t; J.alH = g && !lack ? s.t : null;  
  if (g) out.push("손님이 몰린 골목이었다"); if (sk === "cold") out.push("늦게 닿아 식은 봉지가 있었다"); if (lack && o !== "noon") out.push("일손이 모자라 늦게 나갔다");  
  { const kq = (nodeN(s, "chicken") >= 2 ? 1.25 : 1) * F4.wk.quick; out.push(...give(s, "chicken", snE(alE(s, o)[g ? 1 : 0], sk, kq), { st, k: kq * (sk === "riv" ? 0.5 : 1) })); } if (g && lack) out.push("사람이 모자라 골목 단골은 못 만들었다"); if (g && !lack && !J.own?.[o]) { const O0 = alO(J); (J.al ||= {})[o] = Math.min(F4.own, (J.al[o] || 0) + (calm(s, J) ? 2 : 1));   if (J.al[o] >= F4.own) { (J.own ||= {})[o] = 1; const re2 = !!J.ix["own_" + o + "_z1"]; J.ix["own_" + o + "_z1"] = 1; s._sceneText = re2 ? turn(s, J, "own2", CB.OWN2) : alTurn(s, J, "own_" + o, alT(o, "own"), a); const nw = alO(J).find((x) => !O0.includes(x)); out.push(`${re2 ? "우리 골목을 되찾았다" : "우리 골목이 하나 생겼다"}: 주문이 늘 +${Math.round(F4.ownDem * 100)}%`, ...(nw ? [`${alN(o)} 골목은 저절로 들어온다. 다음 달부터 그 자리에 ${CB.NEWAL[nw].n}${jo(CB.NEWAL[nw].n, "이", "가").slice(CB.NEWAL[nw].n.length)} 들어간다`] : [])); } else out.push(`이 골목 ${J.al[o]}/${F4.own}`); } if (lack && o !== "noon") out.push(...give(s, "chicken", { star: -0.05 }, { st }));
}
function doAsk(s, o, b, st, out) {
  const J = jw(s, "chicken"), g = o === b, K = (g ? 1.6 : 1) * (nodeN(s, "chicken") >= 2 ? 1.25 : 1) * F4.wk.chain; s._sceneText = rtxt(s, J, "mr_" + o, CH.MGR.r[o], g).replace(/\{M\}/g, st.name); J.last = o; (J.vis ||= {})[st.id] = s.t;
  const e = { ...MGE[o] }, d0 = e.dem ? (e.dem[0] - 1) * K : 0; if (g) e.dem = [1.04 + d0, 5]; else if (d0) e.dem = [1 + d0, 5]; if (e.morale) e.morale = Math.round(e.morale * K); out.push(...give(s, "chicken", e, { st })); push(s, "chicken", "quit", 0, g ? 5 : 2, st.id); if (g) out.push(`${st.name}: 한동안 조용하겠다`); if (o === "week" && nodeN(s, "chicken") < 3) { s.apNext = (s.apNext || 0) - 1; out.push("다음 달 행동력 −1"); }
}
function repeat(s, job, w, st) {  
  const J = jw(s, job), out = [], keep = s._sceneText, q = half(job) && J.qk && s.t - J.qk.t === 1 ? J.qk : null;
  if (q) {  
    if (w === "one") { const x = s.tutoring.studs.find((y) => y.id === q.id && !y.pause); if (x) { out.push(`${x.nm}: 지난달에 하던 대로 한 달 더 봤다`, ...treat(s, { id: x.id, nm: x.nm, tg: q.g ? TG_OF[q.h] : TG_OF[q.h === "hear" ? "drill" : "hear"] }, q.h, null, 3)); s._sceneText = keep || null; return out; } }
    else if (w === "prob") { out.push(...doProb(s, q.h, q.g ? q.h : null)); if (q.u) J.pg[J.pg.length - 1].u = q.u;   s._sceneText = keep || null; return out; }
    else if (w === "cls" && J.cls?.n === q.n) { out.push(...doCls(s, q.h, q.g ? q.h : null, 1)); s._sceneText = keep || null; return out; }
  }
  if (w !== "one" && !(w === "quick" ? ALL6 : JB[job].kinds[w]).includes(J.last)) return null;   const b = nodeN(s, job) >= 1 ? J.last : null;  
  if (w === "one") { const k = kidList(s, 1)[0]; if (k) { k.x = ""; out.push(...treat(s, k, TAG_BEST[k.tg], null, 1)); } }
  else if (w === "cls") { const C = clsState(s), h = C.h.k, hf = half(job), t = !hf && (C.m.find((x) => x.tr === h)?.f || 0) >= 2; out.push(...doCls(s, b && !t ? h : J.last, b ? "*" : null, hf)); } else if (w === "prob") out.push(...doProb(s, J.last, null)); else if (w === "taste") { if (J.sign) return null; doOil(s, J.last, b, st, out); } else if (w === "quick") { const on2 = calm(s, J) && J.alH != null && s.t - J.alH === 1; if (on2) out.push(`지난달에 몬 골목에서 한 달 더 주문이 들어왔다`); out.push(...give(s, "chicken", { dem: [on2 ? 1.12 : b ? 1.06 : 1.03, 0] }, { st })); }  
  else if (w === "chain") { const V = J.vis || {}, x = s.chicken.stores.filter((y) => y.mgr).sort((a, b) => (V[a.id] ?? -1) - (V[b.id] ?? -1))[0]; if (x) { const o = J.last === "week" ? "pay" : J.last; out.push(`${x.name} 점장 말을 지난번처럼 들어줬다`); doAsk(s, o, b ? o : null, x, out); } }
  s._sceneText = keep || null; return out;
}

 
export const tuOpen = (s) => (on() && ["one", "prob"].includes(wayOf(s, "tutoring")) ? F4.slot - (nodeN(s, "tutoring") >= 4 ? 1 : 0) : 0);  
export const tuFee = (s, st) => { const w = wayOf(s, "tutoring"); if (!w) return 1; if (w === "one" && !st.grp) return 1 + Math.min(F4.fee1Max, (st.f4?.n || 0) * F4.fee1); if (w === "cls" && st.grp) return 1 + (jq(s, "tutoring")?.cls?.b || 0) * (nodeN(s, "tutoring") >= 4 ? 1.3 : 1); return 1; };
export const kept = (s, st) => on() && st.f4?.keep != null && st.f4.keep >= s.t;
export function examD(s, st, d) {  
  if (!on()) return d; const f = st.f4 || {}; let v = d + sum(s, "tutoring", "exam") + (f.ex || 0) - (f.pen || 0); if (f.fl) v = Math.max(-3, v); if (st.f4) { delete f.ex; delete f.fl; if (f.pn > 1) f.pn--; else { delete f.pen; delete f.pn; } if (f.nx) { f.pen = (f.pen || 0) + f.nx; f.pn = f.pn || 1; delete f.nx; } } return clamp(Math.round(v), -15, 15);
}
function examNote(s, J) {  
  const K = kd(s.tutoring).filter((x) => x.nm && !x.pause && s.t - (x.joinT ?? -99) >= 2); if (J.way === "one" && K.length >= 2) { const A = K.filter((x) => x.f4?.xs).sort((a, b) => b.last - a.last), B = K.filter((x) => !x.f4?.xs).sort((a, b) => a.last - b.last); if (A[0] && B[0]) J.xr = { t: s.t, k: "one", a: { id: A[0].id, nm: A[0].nm, d: A[0].last }, b: { id: B[0].id, nm: B[0].nm, d: B[0].last } }; }
  for (const x of K) if (x.f4) delete x.f4.xs; if (J.way === "cls" && J.cls?.h && s.tutoring.studs.some((x) => x.grp)) J.xr = { t: s.t, k: "cls" };
}
const lowG = (s, g) => { if (!g?.mats || s.tutoring.lv >= 4) return g; const { mats, ...r } = g; return { ...r, ...(mats[0] > 1 ? { rev: 1 } : { mental: 2 }) }; };  
function examScene(s, J) {
  const x = J.xr, E = TB.EXAM; delete J.xr; if (!x || s.t - x.t > 1) return null; const jan = s.cal === 12 ? TB.EXAM1[(Math.floor(s.t / 12) + Math.floor(h01(`${s.seed}:jan`) * TB.EXAM1.length)) % TB.EXAM1.length] + "\n\n" : "";   const T = s.tutoring, bnd = (q) => ((T.studs.find((y) => y.id === q.id)?.f4?.b || 0) < F4.bond ? " · 사이 +1" : ""), dd = (d) => (d ? `${pm(d)}점` : "그대로");
  if (x.k === "one") { if (![x.a, x.b].every((q) => T.studs.some((y) => y.id === q.id))) return null; const up = x.a.d > 1 ? "up" : x.a.d < -1 ? "dn" : "same", lo = x.b.d < 0 ? "dn" : x.b.d > 4 ? "up" : "same";
    return ev("tutoring", E.t, `${jan}${turn(s, J, "xi", E.one.in)}\n\n${x.a.nm} ${dd(x.a.d)}. ${fill(turn(s, J, "xo_" + up, E.one[up]), x.a.nm)}\n${x.b.nm} ${dd(x.b.d)}. 그동안 따로 못 봤다. ${fill(turn(s, J, "xo_" + lo, E.one[lo]), x.b.nm)}`, [[x.a, "만족 +8" + bnd(x.a)], [x.b, "다음 시험 +4점" + bnd(x.b)]].map(([q, sub], i) => ({ t: fill(turn(s, J, "xc", E.one.c1), q.nm), sub, text: turn(s, J, "xr" + i, E.one[i ? "r2" : "r1"]) })), { k: "exam", w: "one", a: x.a.id, b: x.b.id }); }
  if (x.k === "prob") { const C = E.prob.c[x.w] || E.prob.c.other; return ev("tutoring", E.t2, jan + turn(s, J, "xp_" + x.w, E.prob[x.w]).replace(/\{U는\}/g, jo(x.u, "은", "는")).replace(/\{U가\}/g, jo(x.u, "이", "가")).replace(/\{U\}/g, x.u), C.map((c) => ({ t: c.t, sub: tell(s, "tutoring", lowG(s, c.g)), text: turn(s, J, "xz_" + c.t, [].concat(c.r)) })), { k: "exam", w: "prob", o: x.w }); }
  const C = J.cls; if (!C?.h) return null; const m = C.m[Math.floor(hs(s, "xm") * C.m.length)], F = (t) => fill(String(t).replace(/\{M이\}/g, jo(m.nm, "이", "가")).replace(/\{M을\}/g, jo(m.nm, "을", "를")).replace(/\{M\}/g, m.nm), C.h.nm);
  return ev("tutoring", E.t3, jan + F(turn(s, J, "xk", E.cls.in)), E.cls.c.map((c, i) => ({ t: F(c.t), sub: i ? "반 만족 +8 · 반 다음 시험 +2점" : `${C.h.nm} 자리 잡기 +1칸`, text: F(c.r) })), { k: "exam", w: "cls" });
}
function examPick(s, i, f) {
  const J = jw(s, "tutoring"), T = s.tutoring;
  if (f.w === "prob") return give(s, "tutoring", lowG(s, (TB.EXAM.prob.c[f.o] || TB.EXAM.prob.c.other)[i].g));
  if (f.w === "one") { const x = T.studs.find((y) => y.id === (i ? f.b : f.a)); if (!x) return []; const g = (x.f4 ||= {}), b0 = g.b || 0; g.b = Math.min(F4.bond, b0 + 1); g.t = s.t; g.xs = 1; return [...give(s, "tutoring", { kid: i ? { ex: 4 } : { sat: 8 } }, { kid: x }), ...(g.b > b0 ? [`사이 +1 (${g.b}/${F4.bond})`] : [])]; }
  const G = T.studs.find((x) => x.grp), C = J.cls; if (i === 0) { if (C?.h) C.h.p += 1; return ["자리 잡기 +1칸"]; } if (G) { G.sat = clamp(G.sat + 8, 0, 100); (G.f4 ||= {}).ex = (G.f4.ex || 0) + 2; } return ["반 만족 +8 · 반 다음 시험 +2점"];
}
export function examEnd(s, notes) {  
  if (!on()) return; const J = jq(s, "tutoring"); if (!J) return; J.mods = (J.mods || []).filter((x) => x.k !== "exam"); examNote(s, J); if (!J.pg?.length) return;
  let hit = 0, past = 0; for (const p of J.pg) { if (p.o === "past") { past++; if (hs(s, "hit" + p.t) < (p.g ? 0.75 : 0.3) * (p.r ? 0.6 : 1)) { hit++; p.h = 1; } } }
  const nb = J.pg.filter((p) => p.o === "base").reduce((a, p) => a + (p.r ? 0.5 : 1), 0), tw = J.pg.filter((p) => p.o === "twist"); for (const st of s.tutoring.studs) if (tw.length || (nb && s.tutoring.lv < 4)) { st.sc = clamp(st.sc + (s.tutoring.lv < 4 && nb >= 1 ? 1 : 0) + tw.length + tw.filter((p) => p.g && !p.r).length, 30, 100); }
  if (nb) push(s, "tutoring", "mats", 1 + 0.12 * nb, 3); if (hit) { push(s, "tutoring", "mats", 1 + 0.5 * hit, 3); s.tutoring.reviews += hit; } else if (past && nodeN(s, "tutoring") < 3) push(s, "tutoring", "mats", 0.45, 3);
  notes.push(`화상과외: 쪽지 ${J.pg.length}장을 돌린 시험이 끝났다${hit ? `. ${hit}장이 그대로 나왔다. 자료집 주문이 늘었다` : past ? `. 찍은 단원은 안 나왔다${missT(s).includes("−") ? ". 자료집이 석 달은 조용하겠다" : ""}` : tw.length ? ". 꼬인 문제를 풀어 본 아이들 점수가 조금 올랐다" : ". 기본 유형은 이번에도 나왔다"}`);
  { const h1 = J.pg.find((x) => x.h); if (h1 && !h1.u && J.way === "prob") { const sj = J.pu || "수학"; h1.u = turn(s, J, "unit_" + sj, TB.UNIT[sj]); }   const L = J.pg.filter((p) => p.u), p = L.find((x) => x.h) || L.find((x) => x.o === "past") || L[L.length - 1]; if (p && J.way === "prob") J.xr = { t: s.t, k: "prob", w: p.h ? "hit" : p.o === "past" ? "miss" : p.o, u: p.u }; } J.pg = [];
}
const awayM = (s, J, st) => Math.min(s.t - (J.vis?.[st.id] ?? J.wt0 ?? s.t), st.months || 0);  
export function chMul(s, st) {  
  if (!mine(s, "chicken")) return 1; const J = jq(s, "chicken") || {}, w = wayOf(s, "chicken"); let v = mul(s, "chicken", "dem", st.id); if (J.sign && w === "taste") v *= F4.signDem; if (J.own && w === "quick") v *= 1 + F4.ownDem * Object.keys(J.own).length; if (w === "chain" && s.chicken.stores.length > 1 && st.mgr && awayM(s, J, st) >= 3) v *= F4.away; if (w) v *= (F4.wdem[w] ?? 1) * (D.F4NODE_ON ? F4.nodeDem : 1); if (w && nodeN(s, "chicken") >= 4) v *= 1.03; return v;
}
export const chMat = (s, st) => (mine(s, "chicken") ? mul(s, "chicken", "mat", st.id) * (1 + (jq(s, "chicken")?.hole ? 0.01 : 0)) : 1);
export const chQuit = (s, st) => (mine(s, "chicken") ? mul(s, "chicken", "quit", st.id) : 1);
export const chFry = (s) => F4.fry[wayOf(s, "chicken")] ?? 1;  
export const chCost = (s) => (wayOf(s, "chicken") === "quick" ? F4.flagQ : 0);
export const one = (s) => wayOf(s, "chicken") === "taste";
export function month(s, job, notes, scenes) {
  if (!mine(s, job)) return; const J = jw(s, job), T = T_(s, job), q = situNow(s, job);
  if (job === "chicken" && wayOf(s, job) && J.wt0 == null) J.wt0 = s.t;
  if (q?.mon && !wayOf(s, job)) for (const st of T.stores) { const p0 = J.m?.p0?.find((x) => x[0] === st.id); if (!p0) continue; const fl = st.flags ?? 2;
    if (q.mon === "flags") { if (st.price < p0[1] - 0.001) { push(s, job, "dem", 1.04, 3, st.id); notes.push(`${st.name}: 값을 내린 달에 온 손님들이 석 달은 더 온다(주문 +4%)`); } if (fl > p0[2]) push(s, job, "dem", 0.98, 0, st.id); }
    if (q.mon === "rain" && fl < p0[2]) { st.rating = clamp(st.rating + 0.05, 3.4, 5); notes.push(`${st.name}: 가까운 곳만 받았더니 안 식고 갔다(별점 +0.05)`); } }
  if (job === "chicken" && wayOf(s, job) === "chain" && T.stores.length > 1) for (const st of T.stores) if (st.mgr && awayM(s, J, st) === 3) notes.push(turn(s, J, "awayN", CB.AWAY).replace(/\{S\}/g, st.name) + ` (주문 −${Math.round((1 - F4.away) * 100)}%)`);
  if (job === "chicken" && wayOf(s, job) === "quick" && J.own) { if (calm(s, J)) J.six = 1; for (const o of Object.keys(J.own)) { if (!alO(J).includes(o)) continue; (J.alT ||= {})[o] ??= s.t; if (alAge(s, J, o) < F4.lose * (J.six ? 2 : 1)) continue;   delete J.own[o]; J.al[o] = F4.own - 1; notes.push(`${CB.LOST[o] ? turn(s, J, "lose_" + o, CB.LOST[o]) : `${CB.NEWAL[o].n}에 옆집 오토바이가 섰다. 우리 자리였다.`} (우리 골목 하나가 넘어갔다 · 주문 −${Math.round(F4.ownDem * 100)}%)`); } }
  if (s.over || s.ended) return; const room = scenes.length < 3 && !s.sceneQ?.some((x) => x?.f4?.k === "wayt");
  if (job === "tutoring" && !J.way && s.age >= F4.wayAge && T.lv >= 2 && T.mon >= 12 && kd(T).length >= 2 && room && s.t - (J.wq ?? -9) >= 3) { J.wq = s.t; scenes.push(wayAsk(s)); return; }
  if (job === "tutoring" && J.byq?.length) { const L = J.byq.filter((x) => s.t - x.t <= 2 && T.arG?.nm !== x.nm && !scenes.some((y) => String(y.title || "").startsWith(x.nm)));   L.sort((a, b) => (a.m || 0) - (b.m || 0)); J.byq = scenes.length < 4 ? L.slice(1) : L; if (L[0] && scenes.length < 4) { const b = L[0]; scenes.push({ ...ev(job, fill(TB.BYEQ.t, b.nm), fill(b.m ? turn(s, J, "byeM", TB.BYE.mid) : turn(s, J, "byeF", TB.BYE.full), b.nm), TB.BYEQ.c.map((c, i) => ({ t: c.t, text: turn(s, J, "byr" + i, c.r), sub: tell(s, job, [{ mental: 6 }, { lead: 1 }, { rev: 1, mental: 3 }][i]) })), { k: "bye", nm: b.nm }), pace: "keep" }); return; } }
  if (half(job) && J.xr && [4, 10].includes(s.cal)) delete J.xr;  
  if (job === "tutoring" && J.xr) { const x = scenes.length < 3 ? examScene(s, J) : null; if (x) { scenes.push(x); return; } }
  if (room && F4.back.includes(s.cal) && !scenes.some((x) => x?.f4?.k === "back")) { const b = backNext(s, job, J); if (b) { scenes.push(b); return; } }
  if (room && s.age >= 45 && s.t - (J.lt ?? -99) >= 14) { const L = JB[job].txt.LATE.find((x) => J.mem["L_" + x.id] == null && (!x.ok || x.ok(s, J, T))); if (L) { J.lt = s.t; const v = L.by ? L.by(s, J, T) : 0, tx = Array.isArray(L.x) ? L.x[v] ?? L.x[0] : L.x; scenes.push({ ...ev(job, L.t, L.fill ? L.fill(tx, s, J, T) : tx, L.c, { k: "late", id: L.id }), pace: "keep" }); J.mem["L_" + L.id] = -1; } }
}
 
const BACKS = { tutoring: TB.BACK, chicken: CB.BACK };
const backOf = (job, id) => { for (const L of Object.values(BACKS[job])) { const x = L.find((y) => y.id === id); if (x) return x; } return null; };
const bkOk = (s, job, id) => job !== "chicken" || (/^c_/.test(id) ? s.chicken.stores.length >= 2 && s.chicken.stores.some((x) => x.mgr) : id !== "a_learn" || !s.chicken.corp);  
function backNext(s, job, J) {
  const w = wayOf(s, job); if (!w) return null; const B = (J.bk ||= { q: [], d: {} }); B.q = B.q.filter((x) => backOf(job, x.id)?.p[x.p]);
  let x = B.q.filter((y) => y.at <= s.t && bkOk(s, job, y.id)).sort((a, b) => a.at - b.at)[0];
  if (!x) { if (B.q.length >= F4.backOpen) return null; const P = [...(BACKS[job][w] || []), ...(BACKS[job].any || [])].filter((y) => !B.d[y.id] && bkOk(s, job, y.id)).sort((a, b) => h01(`${s.seed}:bk:${a.id}`) - h01(`${s.seed}:bk:${b.id}`))[0]; if (!P) return null; B.d[P.id] = 1; x = { id: P.id, p: 0, a: 0, at: s.t, ...(job === "tutoring" ? { nm: X.tuName(s, "bk" + P.id, B.q.map((y) => y.nm)) } : {}) }; B.q.push(x); }
  const p = backOf(job, x.id).p[x.p], C = p.by ? p.by[x.a] || p.by[0] : p.c, nm = (z) => (x.nm ? fill(String(z).replace(/\{K(이|은|을|과)?\}/g, "{N$1}").replace(/\{K([가-힣]+)\}/g, "{N}$1"), x.nm) : z);
  return { ...ev(job, nm(p.ts?.[x.a] ?? p.t), nm(Array.isArray(p.x) ? p.x[x.a] ?? p.x[0] : p.x), C.map((c) => ({ t: nm(c.t), text: nm(c.r), sub: tell(s, job, c.g) })), { k: "back", id: x.id, p: x.p, a: x.a }), pace: "keep" };
}
function backPick(s, job, i, f) {
  const J = jw(s, job), B = (J.bk ||= { q: [], d: {} }), S0 = backOf(job, f.id), p = S0?.p[f.p]; if (!p) return []; const c = (p.by ? p.by[f.a] || p.by[0] : p.c)[i], x = B.q.find((y) => y.id === f.id && y.p === f.p); if (x) { if (S0.p[f.p + 1]) Object.assign(x, { p: f.p + 1, a: i, at: s.t + 2 }); else B.q = B.q.filter((y) => y !== x); }
  if (!c?.g) return []; const { hide, ...e } = c.g; return give(s, job, e, { all: 1 });
}
export function wayAsk(s) { const O = ["one", ...(s.tutoring.lv >= 4 ? ["cls"] : []), "prob"]; const two = O.length < 3; return { ...ev("tutoring", two ? TU.WAYQ.t2 : TU.WAYQ.t, two ? TU.WAYQ.x2 : TU.WAYQ.x, O.map((o) => ({ t: TU.WAY[o].pick, text: TU.WAY[o].got })), { k: "wayt", o: O }), pace: "keep" }; }
export function grad(s, st, notes) {  
  if (!on() || !mine(s, "tutoring")) return; const J = jw(s, "tutoring"), f = st.f4 || {};
  if (J.way === "one" && st.nm) { if ((f.b || 0) >= F4.bond) { s.tutoring.reviews++; X.tuLead(s, "ref"); s.mental = clamp(s.mental + 6, 0, 100); notes?.push(`${st.nm}네가 동네에 소문을 내 줬다. (문의 +1 · 학부모 후기 +1 · 멘탈 +6)`); (J.byq ||= []).push({ nm: st.nm, t: s.t }); } else if ((f.b || 0) >= 2) (J.byq ||= []).push({ nm: st.nm, t: s.t, m: 1 }); else if ((f.b || 0) <= 1 && (st.months || 0) >= 12) { s.mental = clamp(s.mental - 4, 0, 100); notes?.push(`${fill(turn(s, J, "byeL", TB.BYE.low), st.nm)} (멘탈 −4)`); } }
  if (!J.way || (J.g || 0) >= 4 || J.gt === s.t) return; J.gt = s.t; J.g = (J.g || 0) + 1; const N = TU.WAY[J.way].nodes[J.g - 1]; notes?.push(`화상과외: ${st.nm} 졸업. 갈래 칸 '${N.n}' · ${N.d}`); if (f.n >= 3 || (f.b || 0) >= F4.bond) (J.gr ||= []).push({ nm: st.nm, t: s.t, h: ["hear", "drill", "ease"].sort((a, b) => (f[b] || 0) - (f[a] || 0))[0] }); if (J.gr?.length > 6) J.gr.shift();
}
const NODE4 = {  
  taste: [{ n: "늦게까지 켠 간판", d: "묻지 않고 넘기는 달에도 기름이 제대로 통한다" }, { n: "염지 스물네 시간", d: "오늘의 기름 효과가 네 번에 다섯 번 몫이 된다" }, { n: "레시피 노트", d: "맞지 않은 기름도 별점을 깎지 않는다" }, { n: "명인의 앞치마", d: "주문이 늘 3% 더 온다" }],
  quick: [{ n: "포장 동선 세 걸음", d: "묻지 않고 넘기는 달에도 골목이 제대로 몰린다" }, { n: "라이더 커피", d: "골목 몰아 받기 효과가 네 번에 다섯 번 몫이 된다" }, { n: "전속 라이더 둘", d: "사람이 한 명 모자라도 늦은 배달이 없다" }, { n: "동네 배달 지도", d: "주문이 늘 3% 더 온다" }],
  chain: [{ n: "점장 수첩", d: "묻지 않고 넘기는 달에도 면담이 제대로 통한다" }, { n: "매뉴얼 한 권", d: "점장 면담 효과가 네 번에 다섯 번 몫이 된다" }, { n: "근무표 두 벌", d: "주말을 대신 서도 다음 달 행동력이 안 준다" }, { n: "지도 위의 점들", d: "주문이 늘 3% 더 온다" }],
};
export const wayD = (w, d) => d.replace(/주문이 늘 \d+%/, () => `주문이 늘 ${Math.round((F4.wdem[w] * (D.F4NODE_ON ? F4.nodeDem : 1) - 1) * 100)}%`);  
export function wayView(s, job) { const w = wayOf(s, job); if (!w) return null; const N = job === "tutoring" ? TU.WAY[w] : CH.WAY[w], n = nodeN(s, job), J = jq(s, job) || {}; return { w, n: N.n, d: wayD(w, N.d), cost: N.cost, nodes: (N.nodes.length ? N.nodes : NODE4[w] || []).map((x, i) => ({ ...x, on: i < n })), show: job === "tutoring" || D.F4NODE_ON, sub: w === "cls" && J.cls?.h ? `${J.cls.h.nm} ${Math.min(6, Math.floor(J.cls.h.p))}/6 · 자리 잡은 아이 ${J.cls.n}명` : w === "prob" ? `이번 시험에 낼 쪽지 ${J.pg?.length || 0}장` : w === "quick" ? ALL6.filter((k) => J.own?.[k] || J.al?.[k]).map((k) => `${alN(k)} ${J.own?.[k] ? "우리 골목" : `${J.al[k]}/${F4.own}`}`).join(" · ") : w === "taste" ? (J.sign ? `간판: ${CH.OIL.name[J.sign]}` : Object.entries(J.oil || {}).map(([k, v]) => `${CH.OIL.name[k]} ${v}/${F4.sign}`).join(" · ")) : "" }; }
export const faceName = (s, job, id) => { const w = wayOf(s, job); return w && JB[job].base(w) === id ? (job === "tutoring" ? TU.WAY[w].act : w === "chain" && !s.chicken.stores.some((x) => x.mgr) ? CH.WAY.taste.act : CH.WAY[w].act) : null; };  

 
const NSRC = ["job", "co", "ppl"];
 
const NJ = {
  ucafe: { tag: "무인카페", ok: (s) => !!s.uc?.stores?.some((x) => x.months >= 1), give: (s, g, out) => { for (const x of s.uc.stores) { if (g.buzz) x.buzz = clamp((x.buzz || 0) + g.buzz, 0, 100); if (g.rate) x.rating = clamp((x.rating || 4) + g.rate, 3, 5); } if (g.buzz) out.push(`입소문 ${pm(g.buzz)}`); if (g.rate) out.push(`별점 ${pm(g.rate, 2)}`); } },
  buying: { tag: "구매대행", ok: (s) => (s.buying?.mode || 0) >= 2, give: (s, g, out) => { const B = s.buying; if (g.star) { B.rating = clamp((B.rating || 4.4) + g.star, 3, 5); out.push(`별점 ${pm(g.star, 2)}`); } if (g.post) { B.posts = (B.posts || 0) + g.post; out.push(`비교 글 ${pm(g.post)}`); } } },  
  vibe: { tag: "바이브코딩", ok: (s) => !!VW?.on() && (s.vibe?.refs > 0 || !!s.vibe?.apps?.length), give: (s, g, out) => { const r = { ...g }; delete r.cash;   VW.give(s, r, out); } },  
  club: { tag: "취미 모임", ok: (s) => !!s.club?.kind && (s.club.members || 0) >= 3, give: (s, g, out) => { if (g.sat) { s.club.sat = clamp((s.club.sat || 60) + g.sat, 0, 100); out.push(`회원 만족 ${pm(g.sat)}`); } } },
  webnovel: { tag: "웹소설", ok: (s) => (s.webnovel?.done || 0) >= 1 || !!s.webnovel?.work, give: (s, g, out) => { if (g.buzz) { s.webnovel.buzz = clamp((s.webnovel.buzz || 0) + g.buzz, 0, 70); out.push(`소문 ${pm(g.buzz)}`); } } },
};
const nJ = (j) => NJ[j] || NX?.[j];
const N2 = () => (D.NIGHT2_ON && GEN.NIGHTS) || {};
const njob = (s, j) => !!s.sj?.active?.includes(j) && (JB[j] ? JB[j].ok(s) : !!nJ(j) && nJ(j).ok(s) && !!N2().JOB?.[j]?.length);
const nTag = (o) => (o.src === "job" ? (JB[o.job] || nJ(o.job)).tag : o.src === "co" ? "회사" : "사람");
const nPool = (o) => (o.src === "job" ? NT.JOB[o.job] || N2().JOB?.[o.job] || [] : [...NT[o.src.toUpperCase()], ...(N2()[o.src.toUpperCase()] || [])]);
const nOk = (s, x) => !(x.once && s.f4?.ng?.h?.[x.id] != null)   && (!x.rank || (s.co.rank >= x.rank[0] && s.co.rank <= x.rank[1])) && (!x.age || s.age >= x.age) && (!x.need || X.has?.(s, x.need)) && !(x.hq && s.chicken?.corp) && (!x.way || wayOf(s, x.job) === x.way);
function nightSet(s) {
  if (s.f4) delete s.f4.now; if (!F4.big.includes(s.cal) || s.age < F4.night.from) return; const jobs = D.NIGHT2_ON ? [...Object.keys(JB), ...Object.keys({ ...NJ, ...(NX || {}) })].filter((j) => njob(s, j)) : Object.keys(JB).filter((j) => mine(s, j) && JB[j].ok(s)); if (!jobs.length && (!D.NIGHT2_ON || !s.sj?.active?.length)) return;
  const F = (s.f4 ||= {}), N = (F.ng ||= {}); N.h ||= {}; N.sk ||= {}; const job = jobs[Math.floor(hs(s, "nj") * jobs.length)], o = [];
  const seenN = (id) => N.c?.[id] ?? (N.h[id] != null ? 1 : 0);  
  for (const src of [...NSRC, "ppl", "co"]) { if ((o.length >= 2 && src === "co" && o.some((y) => y.src === "co")) || (src === "co" && !X.emp(s)) || (src === "job" && (!job || CTX.closed(s) && CTX.on()  )) || (o.length >= 2 && src === "ppl" && o.some((y) => y.src === "ppl"))) continue;   const P = nPool({ src, job }), L = P.filter((x) => !o.some((y) => y.id === x.id) && !BE.block(s, x.id) && nOk(s, { ...x, job }) && seenN(x.id) <= (x.alt?.length || 0)  ); if (!L.length) continue; const x = L.map((y) => [y, (N.h[y.id] ?? -60) + hs(s, "n" + y.id) * 10]).sort((a, b) => a[1] - b[1])[0]; if (s.t - (N.h[x[0].id] ?? -99) < 24) continue; { const v = nVer(s, x[0], N.h[x[0].id]); o.push({ src, id: x[0].id, job, ...(v ? { v } : {}) }); } }
  if (o.length < 2) { delete N.t; return; } N.t = s.t; N.o = o; N.d = 0; delete N.p;
}
const nGet = (o) => { const x = nPool(o).find((y) => y.id === o.id), a = x && o.v ? x.alt?.[o.v - 1] : null; return a ? { ...x, t: a.t, h: a.h, x: a.x, c: x.c.map((c, i) => ({ ...c, ...a.c[i] })), ...(x.m ? { m: { ...x.m, ...a.m } } : {}) } : x; };  
const nVer = (s, x, last) => (last != null && x.alt?.length ? 1 + (Math.max(1, s.f4?.ng?.c?.[x.id] || 1) - 1) % x.alt.length : 0);  
const nLive = (s, o, x) => (!x.need || !!X.has?.(s, x.need)) && (o.src !== "co" || X.emp(s)) && (o.src !== "job" || njob(s, o.job));  
export function nightView(s) { const N = s.f4?.ng; if (!on() || !N || N.t !== s.t) return null; if (!N.d && !N.o.some((o) => { const x = nGet(o); return x && nLive(s, o, x); })) return null; return { done: !!N.d, pick: N.p, ap: F4.night.ap, ok: s.ap >= F4.night.ap && s.hp > 8, o: N.o.map((o) => { const x = nGet(o); return x && (N.d || nLive(s, o, x)) ? { i: N.o.indexOf(o), src: o.src, tag: nTag(o), t: x.t, h: (N.sk[o.src] || 0) >= 2 ? NT.CALL[o.src] + " " + x.h : x.h } : null; }).filter(Boolean) }; }
export function nightGo(s, i) {
  const v = nightView(s), N = s.f4?.ng; if (!v || v.done) return { ok: false, msg: "이번 달 큰 저녁은 지나갔어요" }; if (s.pending) return { ok: false, msg: "장면을 먼저 끝내세요" }; if (s.ap < F4.night.ap) return { ok: false, msg: `행동력이 모자라요(${F4.night.ap} 필요)` }; if (s.hp <= 8) return { ok: false, msg: "스태미너가 바닥났어요. 쉬거나 다음 달로" };
  const o = N.o[v.o[i]?.i], x = o && nGet(o); if (!x) return { ok: false, msg: "지금은 갈 수 없어요" }; s.ap -= F4.night.ap; s.hp = clamp(s.hp - 8, 0, s.hpMax); N.d = 1; N.p = N.o.indexOf(o); (N.c ||= {})[x.id] = (N.c[x.id] ?? (N.h[x.id] != null ? 1 : 0)) + 1; N.h[x.id] = s.t; for (const y of N.o) { if (y.src === o.src) N.sk[y.src] = 0; else N.sk[y.src] = (N.sk[y.src] || 0) + 1; }
  const sc = { kind: "event", tag: "이달의 큰 저녁", title: x.t, text: x.x, onChoose: "f4", f4c: 1, ...(x.nk ? { noKin: 1 } : {}), f4: { k: "night", o, a: 0 }, choices: x.c.map((c) => ({ t: c.t, text: c.r, eff: c.e || {} })) }; return { ok: true, scene: X.open(s, sc), msg: "", lines: ["스태미너 −8"] };
}
function nightChoose(s, i, f, ti) {
  const x = nGet(f.o), out = []; if (!x) return out; const G = f.a ? (i === 0 ? x.m.g : null) : x.c[i]?.g; if (f.a && i === 0) { s.ap = Math.max(0, s.ap - F4.night.more); out.push(`행동력 −${F4.night.more}`); }
  if (G) { const job = f.o.job; if (G.perf) { s.co.perf = clamp(s.co.perf + G.perf, 0, 100); out.push(`회사 성과 ${pm(G.perf)}`); } if (G.boss) { s.co.boss = clamp((s.co.boss || 0) + G.boss, 0, 100); out.push(`팀장 호감 ${pm(G.boss)}`); } const R = { ...G }; delete R.perf; delete R.boss; if (Object.keys(R).length && mine(s, job)) give(s, job, R, {}, out); else if (nJ(job) && nJ(job).ok(s)) { nJ(job).give(s, R, out); if (R.cash) { const v = Math.round(R.cash * (X.pi?.(s) || 1)); X.money(s, job, v); out.push(`돈 ${v < 0 ? "−" : "+"}${X.won(Math.abs(v))}`); } } }
  if (!f.a && x.m && s.ap >= F4.night.more && !s.over) s.sceneQ.unshift({ kind: "event", tag: "이달의 큰 저녁", title: ti || x.t  , text: x.m.x, onChoose: "f4", f4c: 1, ...(x.nk ? { noKin: 1 } : {}), f4: { k: "night", o: f.o, a: 1 }, choices: [{ t: `${x.m.t} (행동력 −${F4.night.more})`, text: x.m.r, eff: x.m.e || {} }, { t: x.m.no || "여기서 일어난다", text: x.m.nr || "막차 시간이 남아 있었다. 천천히 걸었다.", eff: {} }] });
  return out;
}

 
export const workLeft = (s) => X.workLeft?.(s) || 0;
const HAB = /^(tu_|ch_)(?!prep|mgr|survey|trial|find|learn|study)|^(work_hard|overtime|workout|pt|rest|family_time|study|study_home|read)$/;
function note(s, id, arg) { const F = (s.f4 ||= {}), H = (F.hab ||= {}); if (H.t !== s.t) { if (H.L?.length >= 2) F.hab0 = { t: H.t, L: H.L }; H.t = s.t; H.L = []; } if (!HAB.test(id) || (id === "study" && arg == null)) return; const a = arg ?? null, x = H.L.find((y) => y[0] === id && y[1] === a); if (x) x[2]++; else H.L.push([id, a, 1]); }
export function plan(s) {  
  if (!on() || !Object.keys(JB).some((j) => mine(s, j))) return null; const F = s.f4 || {}, H0 = F.hab?.t === s.t ? F.hab0 : F.hab, now = F.hab?.t === s.t ? F.hab.L : [], out = []; let ap = s.ap - (X.hold?.(s) ? 1 : 0); if (ap < 1) return null;
  const top = D.QRULE_ON && s.qr?.t === s.t && s.qr.id === "usual" ? s.qr.top || [] : [], done = (id, a) => now.filter((y) => y[0] === id && y[1] === a).reduce((n, y) => n + y[2], 0);
  const add = (id, a, n, why) => { const A = D.ACTIONS[id]; if (!A || !(A.ap > 0) || n <= 0) return; const k = Math.min(n, Math.floor(ap / A.ap)); if (k <= 0) return; const e = out.find((y) => y.id === id && y.a === a); if (e) e.n += k; else out.push({ id, a, n: k, ap: A.ap, name: X.name(id), why }); ap -= k * A.ap; };
  const need = X.workLeft?.(s) || 0; if (need > 0) add("work_hard", null, need); if (mine(s, "tutoring")) add("tu_class", null, Math.max(0, Math.ceil((X.tuNeed?.(s) || 0) - (s.tutoring.ap || 0))));
  for (const [id, a, n] of H0?.L || []) { if (id === "work_hard" || id === "tu_class" || top.includes(id) || (/^workout|^pt|^rest/.test(id))) continue; if (/^ch_/.test(id) && a && !s.chicken?.stores?.some((x) => x.id === a)) continue; if (X.can(s, id, a ?? undefined) && !/행동력|스태미너/.test(X.can(s, id, a ?? undefined))) continue; add(id, a, n - done(id, a)); }
  if (ap > 0) { const lo = s.hp < (s.hpMax || 100) * 0.45; if (!top.includes("workout") && !lo) { add("workout", null, Math.min(ap, 4)); } if (ap > 0) add("rest", null, Math.min(ap, 3)); }
  return out.length ? { list: out, ap: out.reduce((a, x) => a + x.n * x.ap, 0), top: top.map((k) => X.name(k)), rule: s.qr?.t === s.t && s.qr.id ? 1 : 0 } : null;
}

 
export const mem = (s, job, k, v) => { const J = jw(s, job); J.mem[k] = v; };
export const memOf = (s, job, k) => jq(s, job)?.mem?.[k];
export const TXT = { TU, CH, NT, FORM: () => GEN.TU_FORM };
export function check() {  
  const P = []; for (const j in SITU) for (const id in SITU[j]) { const x = JB[j].txt.SITU[id]; if (!x?.t?.length) P.push(`${j}.${id} 글 없음`); else if (!SITU[j][id].mon && (!x.up || !x.dn)) P.push(`${j}.${id} 좋은 쪽·나쁜 쪽 글 없음`); for (const w in JB[j].kinds) if (!JB[j].kinds[w].includes(SITU[j][id].w[w])) P.push(`${j}.${id}.${w} 맞는 보기 없음`); } for (const t in TAG_BEST) if (!TU.KID[t]?.length) P.push(`아이 한 줄 ${t} 없음`); return P;
}
