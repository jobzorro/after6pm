 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
import * as P5 from "./jobs/pioneer5.js";  
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import * as RD from "./round.js";
import { G45 } from "./goal45.js";  
import { addMoney, log, won, jo } from "./core.js";
import * as PR from "./pr.js";
import * as CS from "./cs.js";
import * as TR from "./jobs/tarot.js";
import * as CL from "./jobs/club.js";
import * as CH from "./jobs/chicken.js";  
import { hashStr } from "./rng.js";

export const S2G = { first: [1, 3], gapMax: 15, wait: 2, busy: 1, minEv: 4, toAge: 48.5, afterGap: [12, 18], yrFrom: 36, yrFirst: [6, 10], yrGap: [6, 14], yrTo: 49.5 };  
export const ON = () => !!D.S2G_ON;
const PN4 = () => !!(D.PIONEER_ON && D.PN4_ON);  
const NEW5 = ["airbnb", "ucafe", "petsit", "carwash", "buying"];  
export const S5_ON = !((typeof process !== "undefined" && process.env?.S2G5 === "0") || (typeof location !== "undefined" && /-s2g5off/i.test(location.hash || "")));
const NEW2 = ["chicken", "tutoring"];  
export const S2_ON = !((typeof process !== "undefined" && process.env?.S2G2 === "0") || (typeof location !== "undefined" && /-s2g2off/i.test(location.hash || "")));
let _J = null;
const DATA = () => { if (_J) return _J; const J0 = GEN.S2GOAL?.jobs; if (!J0) return {}; const J = Object.fromEntries(Object.entries(J0).filter(([k]) => !(k === "pioneer" && !PN4()) && !(NEW5.includes(k) && !S5_ON) && !(NEW2.includes(k) && !S2_ON))); return (_J = J); };
export const KEYS = () => Object.keys(DATA());
export const def = (k) => DATA()[k] || null;
const hn = (x) => hashStr(String(x)) >>> 0;
const pi = (s) => s.pi || 1;
const onJob = (s, k) => !!s?.sj?.active?.includes(k);
const isOut = (s) => !!(s.co?.quit || s.co?.fired);
const st = (s) => (s.s2g && typeof s.s2g === "object" ? s.s2g : (s.s2g = {}));
const between = (s, key, a, b) => a + (hn(`${s.seed}|s2g|${key}|${s.t}`) % (b - a + 1));
const ageAt = (s) => (s.startAge ?? 27) + s.t / 12;
 
const endAt = (s, k) => (k === "petsit" ? s.petsit?.proT : k === "carwash" ? s.carwash?.proT : k === "buying" ? s.buying?.proT : null) ?? null;
const early = (s, k) => { const w = def(k)?.endWait, e = endAt(s, k); return w != null && e != null && s.t - e >= w; };
const alone = (s) => !s.fam?.spouse && !(s.fam?.kids || []).length;  
const parOk = (s) => (s.fam?.parents ?? 1) > 0 && s.flags?.parentGone == null;  
const vOf = (d, v) => (d && v && d.alone ? { ...d, ...(v === 2 && d.gone ? d.gone : d.alone) } : d);

 
export function atEnd(s, k) {
  try {
    if (k === "club") return !!s.club?.kind && !CL.stageNext(s).next;
    if (k === "tarot") return !!s.tarot && !TR.stageNext(s).next;
    if (k === "pr") return !!s.pr?.rooms?.length && (PR.STG_ON ? !PR.stageNext(s).next : s.pr.rooms.length >= 3);
    if (k === "cs") { if (!s.cs?.open) return false; return D.CSDESK_ON ? !CS.deskNext(s).next : !D.CS_LEVELS[s.cs.lv]; }
    if (k === "pioneer") return PN4() && !!s.pioneer?.groups?.[0]?.made && !s.pioneer.groups[0].old && (s.pioneer.g || 0) >= 5;  
     
    if (k === "airbnb") { const A = s.ab; if (!A) return false; return D.AB_STAGE_ON ? (A.stg?.sg || 0) >= 3 : (A.units?.length || 0) >= 2; }  
    if (k === "ucafe") { const U = s.uc; if (!U) return false; if (!D.UC_STAGE_ON) return (U.stores?.length || 0) >= 3; const T = U.stg; if (!T) return false; const h4 = T.h?.[4] ?? T.h?.[5]; return (T.sg || 0) >= 5 || ((T.sg || 0) >= 4 && h4 != null && s.t - h4 >= 48); }  
    if (k === "petsit") { const C = s.petsit; if (!C) return false; return D.PS_STAGE_ON ? (C.stg?.sg || 0) >= 3 : !!(C.g?.staff || C.lv >= 4); }  
    if (k === "carwash") { const C = s.carwash; if (!C) return false; const g = C.g; return D.CW_STAGE_ON ? (C.stg?.sg || 0) >= 4 : !!(g && g.site && g.bid && g.crew && g.ins); }  
    if (k === "buying") return (s.buying?.mode || 0) >= 4;  
    if (k === "chicken") return (s.chicken?.lv || 0) >= 4 && !!s.chicken.stores?.length;  
    if (k === "tutoring") return (s.tutoring?.lv || 0) >= 5;  
  } catch (e) { console.warn("[2부 목표] 끝 단계 판정", k, e); }
  return false;
}
const gradPupil = (s) => (s.tutoring?.bk?.L || []).find((x) => x.how === "grad" && x.dj && x.nm && s.t - x.t >= 12) || null;  
 
const noShop = (s, k) => k === "chicken" && !s.chicken?.stores?.length;
 
function preOf(s, k) {
  const G = s.saga, o = {}; if (k === "airbnb" && s.ab?.tm?.t0 != null) o.team = 1;  
  if (k === "tutoring" && gradPupil(s)) o.dj = 1;  
  if (!G || G.off || G.job !== k) return o;
  if (k === "pr" && G.R?.br === "인수") o.buy = 1;
  if (k === "cs" && G.M?.pupil) o.pupil = 1;
  return o;
}
function syncPre(s, k, G) {
  const X = def(k), P = preOf(s, k);
  for (const it of X.items || []) if (it.pre && P[it.pre] && !G.f[it.pre]) { G.f[it.pre] = 1; G.c[it.k] = Math.max((G.c[it.k] || 0) + 1, it.need === 1 ? 1 : 0); }
  for (const f of Object.keys(P)) G.f[f] = 1;
  if (P.dj && !G.pn) G.pn = gradPupil(s)?.nm;  
}
function start(s, k) {
  const G = (st(s)[k] = { t0: s.t, nx: s.t + between(s, k + "first", S2G.first[0], S2G.first[1]), w: 0, c: {}, d: {}, f: {}, ev: {}, af: {} });
  syncPre(s, k, G); return G;
}
 
const needOf = (s, it) => (it.k === "$cash" ? Math.round(it.need * pi(s)) : it.need);
const valOf = (s, G, it) => (it.k === "$cash" ? Math.max(0, Math.round(s.cash)) : Math.max(0, G.c[it.k] || 0));
export const allOk = (s, k, G) => (def(k).items || []).every((it) => valOf(s, G, it) >= needOf(s, it));
function drip(s, k, G) {  
  if (G.in == null || G.fin != null) return;
  for (const it of def(k).items || []) { if (!it.drip || (it.dripIf && !G.f[it.dripIf]) || (G.c[it.k] || 0) >= it.need) continue; G.d[it.k] = (G.d[it.k] || 0) + 1; if (G.d[it.k] >= it.drip) { G.d[it.k] = 0; G.c[it.k] = (G.c[it.k] || 0) + 1; } }
}

 
 
export function goal(s, k) {
  if (!ON() || !s) return null; const X = def(k), G = s.s2g?.[k]; if (!X || !G || G.in == null) return null;
  const items = (X.items || []).map((it) => { const need = needOf(s, it), v = valOf(s, G, it), ok = v >= need; return { n: P5.sx(s, it.n), now: Math.min(v, need), need, u: it.u || "", ok, ...(it.need === 1 && it.yes ? { t: ok ? it.yes : it.no } : {}) }; });
  const pct = items.length ? Math.round(items.reduce((a, x) => a + Math.min(1, x.need ? x.now / x.need : 1), 0) / items.length * 100) : 100;
  const wait = G.fin != null && [s.pending, ...(s.sceneQ || []), ...(s.sceneLater || [])].some((x) => x?.s2g?.k === k && x.s2g.ph === "fin");  
  return { k, name: X.name, desc: P5.sx(s, X.desc || ""), items, pct, done: G.fin != null && !wait, quit: !wait && quitOf(k, G), low: !!G.low, line: G.fin != null && !wait ? doneLine(s, k, G) : "" };
}
const quitOf = (k, G) => { const X = def(k); return !!(G && G.fin != null && X?.run && Object.keys(X.run).length && !G.run); };  
function doneLine(s, k, G) {
  const X = def(k), R = G.run, RD0 = R ? X.run?.[R.m] : null;
  if (R && R.off != null) return `${jo(RD0?.n || "운영", "을", "를")} 넘겼어요`;
  if (RD0 && noShop(s, k)) return `${RD0.n} · 쉬는 중`;
  if (RD0) { const rest = R.p != null && s.t < R.p, v = R.last; return `${RD0.n}${!onJob(s, k) ? " · 쉬는 중" : rest ? " · 잠시 쉬는 중" : v != null && RD0.base ? ` · 지난달 ${v >= 0 ? "+" : "−"}${won(Math.abs(v))}` : ""}`; }
  if (quitOf(k, G)) return X.quitLine || (k === "pr" ? "새 지점은 열지 않기로 했어요" : k === "cs" ? "다시 혼자 하기로 했어요" : "여기까지 하기로 했어요");  
  return G.low ? "작게 이뤘어요" : "이뤘어요";
}

 
 
function tags(s, k, G) {
  const T = new Set(); if (G.fin == null) T.add("@pre"); else T.add(quitOf(k, G) ? "@quit" : G.low ? "@low" : "@ok");
  if (G.run) T.add(G.run.off != null ? "@off" : "@run"); if (isOut(s)) T.add("out"); if (k === "buying" && s.jf?.buying?.my?.o?.length) T.add("@my");   if (alone(s)) T.add(parOk(s) ? "@alone" : "@gone"); for (const e of Object.keys(G.ev || {})) T.add("ev:" + e); for (const q of Object.keys(G.c || {})) if (G.c[q] > 0) T.add("c:" + q);     if (k === "tarot" && TR.treeOn(s) && s.tarot.rpg.tr.c1) T.add("@" + s.tarot.rpg.tr.c1.d);   return T;
}
const byOf = (G, T, by) => { for (const [f, v] of Object.entries(by || {})) if (G.f[f] || T.has(f)) return v; return null; };
const KN = () => Object.fromEntries(Object.entries(CL.KINDS || {}).map(([k, v]) => [k, v.n]));
function fillT(s, k, G, t, money) {
  let x = P5.sx(s, String(t || ""));  
  if (/\{다른\d\}/.test(x)) { const my = s.club?.kind, L = Object.keys(KN()).filter((q) => q !== my), o = hn(`${s.seed}|s2g|other`) % Math.max(1, L.length); for (let i = 1; i <= 3; i++) x = x.split(`{다른${i}}`).join(KN()[L[(o + (i === 1 && G?.f?.no1 ? 6 : (i - 1) * 2)) % L.length]] || "옆 모임"); }  
  { const mn = KN()[s.club?.kind] || "우리 모임"; x = x.replace(/\{모임:([^/{}]+)\/([^{}]+)\}/g, (_, a, b) => jo(mn, a, b)).split("{모임}").join(mn); }  
  x = x.split("{방}").join(String(s.pr?.rooms?.[0]?.name || "").replace(/^\d+호점\s*/, "") || "첫 방");  
  x = x.split("{곳}").join(String(Math.max(1, (G.c.ally || 0) + 1)));
  if (x.includes("{취미")) { const pn = s.pioneer?.groups?.[0]?.nm ? `「${s.pioneer.groups[0].nm}」` : "내 취미"; x = x.replace(/\{취미:([^/{}]+)\/([^{}]+)\}/g, (_, a, b) => jo(pn, a, b)).split("{취미}").join(pn); }  
  if (x.includes("{제자")) { const nm = G.pn || "그 아이"; x = x.replace(/\{제자:([^/{}]+)\/([^{}]+)\}/g, (_, a, b) => jo(nm, a, b)).split("{제자}").join(nm); }  
  x = x.split("{제목}").join(G.f.loud ? "'운명을 바꾸는 타로'" : G.f.quiet ? "'카드를 덮고 나서 하는 이야기'" : "책");
  if (money != null) x = x.split("{돈}").join(won(Math.abs(Math.round(money * pi(s)))));
  return x;
}
const sgn = (v) => (v < 0 ? "−" : "+");
const YR_CAP = 100;  
const cashOf = (s, v, cap) => { const m = Math.round(v * pi(s)); return cap ? Math.max(-cap, Math.min(cap, m)) : m; };
function effOf(s, k, p, cap) {  
  const e = { ...(p?.eff || {}) }; if (p?.cash) { e.cash = cashOf(s, p.cash, cap); e.cashAs = def(k).lab || "그 밖의 일"; } return e;
}
function chOf(s, k, G, c, T, cap) {
  if (c.by && T) { const v = byOf(G, T, c.by); if (v) c = { ...c, ...v }; }  
  if (c.textBy && T) { const v = byOf(G, T, c.textBy); if (v) c = { ...c, text: v }; }  
  if (c.tBy && T) { const v = byOf(G, T, c.tBy); if (v) c = { ...c, t: v }; }  
  const t = fillT(s, k, G, c.t).split("{돈}").join(c.cash ? sgn(c.cash) + won(Math.abs(cashOf(s, c.cash, cap))) : "");
  if (c.check) return { t, check: c.check, ok: { text: fillT(s, k, G, c.ok?.text), eff: effOf(s, k, c.ok, cap) }, ng: { text: fillT(s, k, G, c.ng?.text), eff: effOf(s, k, c.ng, cap) } };
  const cost = c.cash < 0 ? -cashOf(s, c.cash, cap) : 0;  
  return { t, text: fillT(s, k, G, c.text), eff: effOf(s, k, c, cap), ...(cost ? { cost } : {}) };
}
function mk(s, k, G, d, ph) {
  const X = def(k), T = tags(s, k, G), av = d.alone && alone(s) ? (parOk(s) ? 1 : 2) : 0; d = vOf(d, av); const text = byOf(G, T, d.textBy) || d.text, title = byOf(G, T, d.titleBy) || d.title;
  let tx = text; for (const [f, v] of Object.entries(d.textAdd || {})) if (G.f[f] || T.has(f)) tx += v;
  return { kind: "event", tag: X.tag, title: fillT(s, k, G, title), text: fillT(s, k, G, tx, d.money), bg: d.bg || X.bg, id: `s2g_${k}_${d.id}`, onChoose: "s2g", stem: "sj", _nofold: true, s2g: { k, id: d.id, ph, ...(av ? { av } : {}) }, ...(d.noLead ? { noLead: true } : {}),  
    choices: (d.choices || []).map((c) => chOf(s, k, G, c, T, ph === "yr" ? YR_CAP : 0)) };
}
const fits = (G, e) => Object.entries(e.need || {}).every(([q, v]) => (G.c[q] || 0) >= v) && !(e.no || []).some((f) => G.f[f]);
const runOk = (G, e) => !e.runIn || e.runIn.includes(!G.run ? "none" : G.run.off != null ? "off" : G.run.m);  
 
function nextScene(s, k, G) {
  const X = def(k);
  if (G.in == null) { G.in = s.t; return mk(s, k, G, X.intro, "in"); }
  if (G.fin == null) {
    const used = Object.keys(G.ev).length, L0 = (X.ev || []).filter((e) => G.ev[e.id] == null && fits(G, e)), L = L0.some((e) => e.pri) ? L0.filter((e) => e.pri) : L0;  
    const late = X.finBy != null && ageAt(s) >= X.finBy && used >= Math.min(X.finByEv ?? 2, (X.ev || []).length);  
    if (allOk(s, k, G) && (used >= Math.min(X.minEv ?? S2G.minEv, (X.ev || []).length) || !L.length || late)) { G.fin = s.t; G.low = 0; return mk(s, k, G, X.fin.ok, "fin"); }
    if (late) { G.fin = s.t; G.low = 1; return mk(s, k, G, X.fin.low, "fin"); }
    if (L.length) { const e = L[hn(`${s.seed}|s2g|${k}|ev${used}`) % L.length]; G.ev[e.id] = s.t; return mk(s, k, G, e, "ev"); }
    if (s.t - (G.lt ?? G.in) >= (X.fin.lowAfter ?? 14)) { G.fin = s.t; G.low = 1; return mk(s, k, G, X.fin.low, "fin"); }
    return null;
  }
  const A = (X.after || []).filter((e) => G.af[e.id] == null && fits(G, e) && runOk(G, e));
  if (A.length) { const e = A[0]; G.af[e.id] = s.t; return mk(s, k, G, e, "af"); }
  return null;
}
 
function gapAfter(s, k, G) {
  const X = def(k), [g0, g1] = X.gap || [8, 12];
  if (G.fin != null) { const AG = X.afterGap || S2G.afterGap; return between(s, k + "af", AG[0], AG[1]); }  
  const left = Math.max(1, (X.ev || []).filter((e) => G.ev[e.id] == null).length + 1 + (X.after || []).length), mo = Math.max(0, (S2G.toAge - ageAt(s)) * 12);
  const want = Math.max(g0, Math.min(X.gapMax ?? S2G.gapMax  , Math.round(mo / (left + 1))));
  return Math.max(g0, Math.min(Math.max(g1, want), want + between(s, k + "gap", -1, 2)));
}
 
 
 
function yrList(s, k, G) { const T = tags(s, k, G), Y = G.y || {}; return (def(k).yr || []).filter((e) => Y[e.id] == null && !(e.id === "y_couple" && s.t - (s.club?.evS?.couple ?? -99) < 24)   && fits(G, e) && runOk(G, e) && (!e.in || e.in.some((x) => T.has(x))) && (!e.cal || e.cal.includes(s.cal))); }  
function yrReady(s, k, G) {
  if (!(def(k).yr || []).length || G.in == null || ageAt(s) >= S2G.yrTo) return false;  
  if (G.yn == null) G.yn = Math.max(G.in + between(s, k + "yf", S2G.yrFirst[0], S2G.yrFirst[1]), Math.round(((def(k).yrFrom ?? S2G.yrFrom) - (s.startAge ?? 27)) * 12) + between(s, k + "yf2", 0, 4));
  return s.t >= G.yn && yrList(s, k, G).length > 0;
}
function yrScene(s, k, G) {
  const L = yrList(s, k, G); if (!L.length) return null; G.y = G.y || {};
  const e = L[hn(`${s.seed}|s2g|${k}|yr${Object.keys(G.y).length}`) % L.length]; G.y[e.id] = s.t; return mk(s, k, G, e, "yr");
}
function yrGap(s, k, G) {
  const left = Math.max(1, (def(k).yr || []).filter((e) => (G.y || {})[e.id] == null).length), mo = Math.max(0, (S2G.yrTo - ageAt(s)) * 12);
  const YG = def(k).yrGap || S2G.yrGap;  
  return Math.max(YG[0], Math.min(YG[1], Math.round(mo / left) + between(s, k + "yg", -1, 1)));
}
 
const hard = (x) => !!(x && (x.kind === "year" || x.kind === "perk" || x.kind === "wedding" || x.yrk || x.c40k || x.g45 || x.unl || x.mergeCine || x.once === "big" || x.pace === "keep" || x.trRpg === "dir" || x.trRpg === "cls2"   || /^(saga|c40|g45|vb_clone|by_mid)|_cls$/.test(x.onChoose || "")));
const must = (x) => !!(x && (x.kind === "year" || x.kind === "perk" || x.kind === "wedding" || x.g45 || x.unl || x.mergeCine || x.once === "big" || (x.c40k && x.pace === "keep") || /^(saga|g45)/.test(x.onChoose || "")));  

 
export function month(s, notes, scenes) {
  if (!ON() || !s || s.over || s.ended || !s.sj) return;
  for (const k of KEYS()) { const G = s.s2g?.[k]; if (G?.run) runMonth(s, k, G, notes); }  
  if (RD.isR1(s)) return;
  let done = false;
  for (const k of order(s)) {
    if (!onJob(s, k) || !def(k) || noShop(s, k) || s.bet?.[k]?.ph === "on" || (s.yb?.y?.j === k && s.yb.y.ph === "on")  ) continue;
    let G = s.s2g?.[k];
    if (!G) { if (!atEnd(s, k) || (def(k).from != null && ageAt(s) < def(k).from && !early(s, k)  )) continue; G = start(s, k); }  
    syncPre(s, k, G); drip(s, k, G);
    if (done || s.cal === 12) continue;
    const mainDue = s.t >= G.nx, yrDue = yrReady(s, k, G); if (!mainDue && !yrDue) continue;
    const L = [...(scenes || []), ...(s.sceneLater || []).filter((x) => x && (x.pace === "keep" || s.t - (x._lt ?? s.t) <= 3))].filter(Boolean);  
    if (L.some(hard)) { const ru = def(k).rush; if (!(ru != null && mainDue && s.t - G.nx >= ru && !(scenes || []).some(must))) continue; }  
    { const a1 = (s.startAge ?? 27) + (s.t + 1) / 12; if (!s.g45 && a1 >= G45.age && a1 < G45.last) continue; }  
    if (L.length >= S2G.busy && (G.w || 0) < S2G.wait && !(yrDue && def(k).yrNoWait && L.length < 2)) { G.w = (G.w || 0) + 1; continue; }  
    let sc = mainDue ? nextScene(s, k, G) : null, yr = false; if (!sc && yrDue) { sc = yrScene(s, k, G); yr = !!sc; }
    if (!sc) continue;
    scenes.push(sc); done = true; G.w = 0; G.lt = s.t;
    if (yr) { G.yn = s.t + yrGap(s, k, G); G.nx = Math.max(G.nx, s.t + 2); }  
    else { G.nx = s.t + gapAfter(s, k, G); if (G.yn != null) G.yn = Math.max(G.yn, s.t + 3); }
  }
}
 
function order(s) { const rot = (L, tag) => { const o = hn(`${s.seed}|s2g|ord${tag}|${Math.floor(s.t / 12)}`) % Math.max(1, L.length); return L.slice(o).concat(L.slice(0, o)); }; const K = KEYS(); return rot(K.filter((k) => !NEW5.includes(k) && !NEW2.includes(k)), "").concat(rot(K.filter((k) => NEW5.includes(k)), "5"), rot(K.filter((k) => NEW2.includes(k)), "2")); }  
function runMonth(s, k, G, notes) {
  const R = G.run, RD0 = def(k)?.run?.[R.m]; if (!RD0 || !RD0.base || R.off != null) return;
  if (!onJob(s, k) || noShop(s, k) || (R.p != null && s.t < R.p)) { R.last = 0; return; }
  const u = (hn(`${s.seed}|s2gr|${k}|${s.t}`) % 10001) / 10000, u2 = (hn(`${s.seed}|s2gq|${k}|${s.t}`) % 10001) / 10000;  
  const v = Math.round(((RD0.base + (u + u2 - 1) * (RD0.sd || 0)) * (R.cut ?? 1)) * pi(s)); R.last = v; if (!v) return;
  s.cash += v; addMoney(s, v > 0 ? "inc" : "exp", def(k).lab, Math.abs(v));
  if (v < 0 && notes) notes.push(`${RD0.n}: 이번 달은 ${won(-v)} 적자`);
}
 
export function side(M) { let v = 0; for (const X of Object.values(DATA())) if (X.lab) v += (M?.inc?.[X.lab] || 0) - (M?.exp?.[X.lab] || 0); return v; }

 
export function choose(s, r, i, okv, sc) {
  const o = sc?.s2g; if (!o) return []; const X = def(o.k), G = s.s2g?.[o.k]; if (!X || !G) return [];
  const d = o.ph === "in" ? X.intro : o.ph === "fin" ? (G.low ? X.fin.low : X.fin.ok) : o.ph === "af" ? (X.after || []).find((e) => e.id === o.id) : o.ph === "yr" ? (X.yr || []).find((e) => e.id === o.id) : (X.ev || []).find((e) => e.id === o.id);
  const c = vOf(d, o.av)?.choices?.[i]; if (!c) return [];
  const p = c.check ? (okv ? c.ok : c.ng) || {} : c, out = [];
  const add = { ...((c.check ? p.add : c.add) || {}) };  
  for (const [q, v] of Object.entries(add)) G.c[q] = Math.max(0, (G.c[q] || 0) + v);
  for (const f of [c.flag, p.flag].filter(Boolean)) G.f[f] = 1;
  const jx = c.jx || p.jx; if (jx?.mem && s.club?.kind) { const C = s.club, cap = CL.capOf ? CL.capOf(s) : 99, b = C.members; C.members = Math.min(Math.max(cap, b), b + jx.mem); C.peak = Math.max(C.peak || 0, C.members); if (C.members > b) out.push(`모임 회원 +${C.members - b}`); }
  if (c.run) { G.run = { m: c.run, t: s.t, cut: 1 }; const RD0 = X.run?.[c.run]; if (RD0) { log(s, `${X.tag}: ${RD0.n} 시작`, "work"); if (RD0.base) out.push(`${RD0.n}: 달마다 수입(오르내림 있음)`); } }
  if (G.run) {
    if (c.stop || p.stop) { G.run.off = s.t; out.push(`${X.run?.[G.run.m]?.n || "운영"} 정리`); }
    const pz = p.pause ?? c.pause; if (pz) { G.run.p = s.t + pz; out.push(`${pz}달 쉬어요`); }
    const ct = p.cut ?? c.cut; if (ct) { G.run.cut = Math.round((G.run.cut ?? 1) * ct * 100) / 100; if (X.run?.[G.run.m]?.base) out.push(`${X.lab} ×${ct}`); }
  }
  if (o.k === "club" && CL.mgEffect) out.push(...CL.mgEffect(s));  
  if (o.ph === "fin") log(s, `${X.tag}: ${X.name}${G.low ? " (작게)" : ""} 마무리`, "work");
  if (G.fin == null) { const g = goal(s, o.k), L = g ? g.items.filter((x, ix) => add[(X.items[ix] || {}).k]) : []; if (L.length) out.push(`${X.name} · ${L.map((x) => `${x.n} ${x.t || `${x.now}/${x.need}${x.u}`}`).join(" · ")}`); }  
  return out;
}
 
export function botPick(s, sc) {
  const L = sc?.choices || []; if (L.length < 2) return 0; const o = sc.s2g, X = o ? def(o.k) : null;
  const d = !X ? null : o.ph === "in" ? X.intro : o.ph === "fin" ? (s.s2g?.[o.k]?.low ? X.fin.low : X.fin.ok) : o.ph === "af" ? (X.after || []).find((e) => e.id === o.id) : o.ph === "yr" ? (X.yr || []).find((e) => e.id === o.id) : (X.ev || []).find((e) => e.id === o.id);
  const h = hn(`${s.seed}|s2gbot|${sc.id}`), fwd = (vOf(d, o?.av)?.choices || []).map((c, i) => ((c.add && Object.values(c.add).some((v) => v > 0)) || c.run || c.check ? i : -1)).filter((i) => i >= 0);
  const can = (i) => !(L[i]?.cost > 0) || s.cash >= L[i].cost * 2;  
  const F = fwd.filter(can), A = L.map((_, i) => i).filter(can);
  if (F.length && h % 100 < 65) return F[(h >>> 8) % F.length];
  return A.length ? A[(h >>> 4) % A.length] : (h >>> 4) % L.length;
}

 
 
export function forceEnd(s, k) {
  if (k === "club") { const C = s.club; if (!C) return false; if (!C.kind) C.kind = (CL.myKinds?.(s) || [])[0] || "wine"; C.members = Math.max(C.members || 0, CL.fullOf(s)); C.months = Math.max(C.months || 0, 40); C.lv = Math.max(C.lv || 0, 3); C.fullRun = Math.max(C.fullRun || 0, 24); if (D.CB_STAGE_ON) CL.stageTest(s, 4); }
  else if (k === "tarot") { if (!s.tarot) return false; s.tarot.lv = 5; if (D.TR_STAGE_ON) TR.stageTest(s, 5); }
  else if (k === "pr") { if (!s.pr) return false; if (PR.STG_ON) PR.stageTest(s, 4); }
  else if (k === "pioneer") { const T = s.pioneer; if (!T || !PN4()) return false; const g = T.groups?.[0]; if (g && !g.made) Object.assign(g, { hb: g.hb || "scent", nm: g.nm || "나만의 향", way: g.way || { w: "cafe", p: "work", m: "play" }, made: true, t0: g.t0 ?? s.t }); T.g = Math.max(T.g || 0, 5); }  
  else if (k === "airbnb") { if (!s.ab) return false; if (D.AB_STAGE_ON) s.ab.stg = { ...(s.ab.stg || {}), sg: Math.max(3, s.ab.stg?.sg || 0), sn: Math.max(3, s.ab.stg?.sn || 0) }; }  
  else if (k === "ucafe") { if (!s.uc) return false; if (D.UC_STAGE_ON) s.uc.stg = { ...(s.uc.stg || {}), sg: 5, sn: 5, h: { ...(s.uc.stg?.h || {}), 5: s.uc.stg?.h?.[5] ?? s.t } }; }
  else if (k === "petsit") { if (!s.petsit) return false; if (D.PS_STAGE_ON) s.petsit.stg = { ...(s.petsit.stg || {}), sg: 3, sn: 3 }; }
  else if (k === "carwash") { if (!s.carwash) return false; if (D.CW_STAGE_ON) s.carwash.stg = { ...(s.carwash.stg || {}), sg: 4, sn: 4 }; }
  else if (k === "buying") { const B = s.buying; if (!B) return false; if ((B.mode || 1) < 4) { B.g = { ...(B.g || {}), deal: true }; B.mode = 4; B.proT = B.proT ?? s.t; B.renewT = B.renewT ?? s.t + 36; B.dl = Math.max(B.dl || 0, 2); } }
  else if (k === "chicken") { const C = s.chicken; if (!C) return false; C.lv = Math.max(C.lv || 0, 4); C.step = Math.max(C.step || 0, 3); if (!C.stores.length) CH.testStore(s); }  
  else if (k === "tutoring") { const T = s.tutoring; if (!T) return false; T.lv = 5; T.started = true; }
  else if (k === "cs") { if (!s.cs?.open) return false; if (D.CSDESK_ON) { CS.deskTestStage(s, 4); const c2 = s.cs.c2; if (c2?.open && !Object.keys(c2.open).some((x) => /:top$/.test(x))) c2.open["total:top"] = s.t; } else s.cs.lv = Math.max(s.cs.lv, D.CS_LEVELS.length); }
  return true;
}
export function demo(s, k, step) {
  const X = def(k); if (!X || !ON()) return null; forceEnd(s, k);
  if (s.s2g) delete s.s2g[k]; const G = start(s, k); G.nx = s.t; const run = (step.match(/run_([a-z]+)/) || [])[1];
  const evN = (n) => (X.ev || [])[Math.max(0, Math.min((X.ev || []).length - 1, n - 1))];
  const fillAll = () => { for (const it of X.items || []) if (it.k !== "$cash") G.c[it.k] = it.need; else s.cash = Math.max(s.cash, Math.round(it.need * pi(s)) + 500); };
  if (step === "intro") return nextScene(s, k, G);
  G.in = s.t - 1;
  { const m = step.match(/^yr(\d+)(ok|low|quit|off)?/); if (m) { const Y = X.yr || [], e = Y[Math.max(0, Math.min(Y.length - 1, +m[1] - 1))]; if (!e) return null; const g = m[2];
    if (g) { for (const q of X.ev || []) G.ev[q.id] = s.t - 12; for (const it of X.items || []) if (it.k !== "$cash") G.c[it.k] = it.need; G.fin = s.t - 6; G.low = g === "low" ? 1 : 0;
      const rk = run || Object.keys(X.run || {})[0]; if (g !== "quit" && rk && rk !== "none") G.run = { m: rk, t: s.t - 6, cut: 1, last: Math.round((X.run[rk]?.base || 0) * pi(s)), ...(g === "off" ? { off: s.t - 2 } : {}) }; }
    G.y = { [e.id]: s.t }; return mk(s, k, G, e, "yr"); } }
  if (step === "goal") { G.c[(X.items || [])[0]?.k] = 1; return null; }
  let m = step.match(/^ev(\d)/); if (m) { const n = +m[1]; for (let i = 1; i < n; i++) G.ev[evN(i).id] = s.t - (n - i); const e = evN(n); G.ev[e.id] = s.t; return mk(s, k, G, e, "ev"); }
  for (const e of X.ev || []) G.ev[e.id] = s.t - 6;
  if (step === "fin" || step === "finlow") { if (step === "fin") fillAll(); G.fin = s.t; G.low = step === "finlow" ? 1 : 0; return mk(s, k, G, G.low ? X.fin.low : X.fin.ok, "fin"); }
  fillAll(); G.fin = s.t - 2; G.low = 0;
  const rk = run || Object.keys(X.run || {})[0]; if (rk && rk !== "none") G.run = { m: rk, t: s.t - 2, cut: 1, last: Math.round((X.run[rk]?.base || 0) * pi(s)) };
  m = step.match(/^af(\d)/); if (m) { const A = (X.after || []).filter((e) => runOk(G, e)), e = A[Math.max(0, Math.min(A.length - 1, +m[1] - 1))]; if (!e) return null; G.af[e.id] = s.t; return mk(s, k, G, e, "af"); }
  return null;  
}
