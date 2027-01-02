 
 
 
 
 
 
 
 
 
 
 
 
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import * as RD from "./round.js";
import * as MVJ from "./move.js";
import { G45 } from "./goal45.js";
import { hashStr } from "./rng.js";
import { on as lvOn } from "./leave.js";  
import * as IT from "./items.js";  

export const SEAT = {
  stall: 2, newM: 12, p: 0.3, gap: [8, 13], toAge: 49.5,  
  age: { lead: 38, tf: 37, dispatch: 39, junior: 37, post: 38, shrink: 40, office: 41, lecturer: 40, judge: 44, trip: 41, escort: 43, survey: 42 },  
  rank: { lead: [2, 4], tf: [1, 4], dispatch: [2, 4], junior: [2, 4], post: [1, 4], shrink: [2, 4], office: [2, 4], lecturer: [2, 4], judge: [3, 4], trip: [2, 4], escort: [3, 4], survey: [2, 4] },  
  fu: { lead: [8, 12], tf: [5, 7], dispatch: [20, 24], junior: [5, 8], post: [6, 9], shrink: [6, 9], office: [6, 10], lecturer: [10, 14], judge: [8, 12], trip: [4, 6], escort: [6, 9], survey: [5, 8] },  
   
  k2: ["shrink", "office", "lecturer", "judge", "trip", "escort", "survey"], age40: 40, p40: 0.8, gap40: [3, 5], k2max: 2, k2gap: 24,  
  noStartup: ["escort", "lecturer", "office", "judge"],  
  dispatchTypes: ["big", "fin", "mid"], postMax: 3, postGap: 18, postW: 1.5, payCap: 0.06,
};
const T = () => GEN.COSEAT || {};
export const ON = () => !!D.LGD_ON;
const hn = (x) => hashStr(String(x)) >>> 0;
const u01 = (s, tag) => (hn(`${s.seed}|seat|${tag}`) % 10007) / 10007;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const out = (s) => !!(s.co?.quit || s.co?.fired);
const cidOf = (s) => s.co?.cid || "first";
const st = (s) => { const o = (s.seat = s.seat && typeof s.seat === "object" ? s.seat : {}); o.k = o.k && typeof o.k === "object" ? o.k : {}; o.fu = Array.isArray(o.fu) ? o.fu : []; return o; };
const rkN = (s) => D.RANKS[s.co?.rank]?.n || "과장";
const exec = (s) => !!D.RANKS[s.co?.rank]?.exec;
 
export const bossN = (s) => (s?.co && !out(s) && exec(s) ? "대표"   : ON() && s?.seat?.lead != null && !out(s) ? "본부장" : "팀장");
 
export const bossT = (s, t) => { const n = bossN(s), b = (n.charCodeAt(n.length - 1) - 0xac00) % 28 > 0; return String(t || "").replace(/\{팀장\}(은|이|을|과)?(?![가-힣])|\{팀장\}/g, (m, j) => n + (j ? (b ? j : { 은: "는", 이: "가", 을: "를", 과: "와" }[j]) : "")); };
 
export function dropLead(s) { let d = false; if (s?.co?.seatPay?.lead) { delete s.co.seatPay.lead; d = true; } if (s?.seat?.lead != null) { delete s.seat.lead; d = true; } if (Array.isArray(s?.seat?.fu)) s.seat.fu = s.seat.fu.filter((f) => f.k !== "lead"); return d; }
 
const nar = (t) => String(t || "").replace(/(\{[^{}]+\})?("[^"\n]*"|“[^”\n]*”)/g, (m, tag, q) => (tag ? m : "{지문}" + q));
function fillT(s, t, V) { let x = String(t ?? ""); for (const [k, v] of Object.entries(V)) if (v != null) x = x.split("{" + k + "}").join(String(v)); return x; }
const effM = (s, e) => { if (!e) return {}; const o = { ...e }; if (typeof o.cash === "number") o.cash = Math.round(o.cash * (s.pi || 1)); if (o.stat) o.stat = { ...o.stat }; return o; };

 
const hard = (x) => !!(x && (x.kind === "year" || x.kind === "perk" || x.kind === "wedding" || x.yrk || x.c40k || x.g45 || x.unl || x.mergeCine || x.once === "big" || x.pace === "keep" || /^(saga|c40|g45)/.test(x.onChoose || "")));
const coBusy = (x) => !!(x && (/^(co_ev|co_seat|h40|ct_first|ct_greet|mv_|rejob_offer|al_bye|al_boss|al_party|al_early)/.test(x.onChoose || "") || x.id === "co_headhunter"));  

 
export function month(s, notes, scenes) {
  if (!ON() || !s?.co || s.over || s.ended || RD.isR1(s) || s.cal === 12) return;
  const S0 = s.seat; if (S0?.fu?.length) S0.fu = S0.fu.filter((f) => f.cid === cidOf(s) && !out(s) && !(f.k === "lead" && f.a === "no" && (s.h40?.juniorT ?? -1) > (S0.k?.lead ?? 999))  );  
  if (out(s) || s.co.move || MVJ.busy(s)) return;
  if ((s.co.waitPost ?? -1) > s.t) return;  
  if (lvOn(s) || s.co.remote > 0) return;  
  { const dp = s.co.seatPay; if (dp?.dispatch && s.t - (s.seat?.k?.dispatch ?? s.t) > 30) delete dp.dispatch; }  
  const age = s.age ?? 27; if (age >= SEAT.toAge) return;
  { const a1 = (s.startAge ?? 27) + (s.t + 1) / 12; if (!s.g45 && a1 >= G45.age && a1 < G45.last) return; }  
  const L = [...(scenes || []), ...(s.sceneLater || []).filter((x) => x && (x.pace === "keep" || s.t - (x._lt ?? s.t) <= 3))].filter(Boolean);
  if (L.some(hard) || (scenes || []).some(coBusy) || (s.sceneLater || []).some((x) => coBusy(x) || hard(x))) return;  
  const S = st(s);
   
  const f = S.fu.filter((x) => s.t >= x.at).sort((a, b) => a.at - b.at)[0];
  if (f) { S.fu = S.fu.filter((x) => x !== f); const sc = fuScene(s, f); if (sc) { scenes.push(sc); S.nx = Math.max(S.nx ?? 0, s.t + 3); if (f.k === "dispatch" && s.co.seatPay?.dispatch) { delete s.co.seatPay.dispatch; notes?.push?.("본사 복귀 · 파견 수당 끝"); } return; } }
  if (s.t < (S.nx ?? 0) || s.t - (s.co.newT ?? -99) < SEAT.newM) return;
  const C = cands(s, S, age); if (!C.length) return;
  const a40 = age >= SEAT.age40, G = a40 ? SEAT.gap40 : SEAT.gap;
  if (u01(s, `p|${s.t}`) >= (a40 ? SEAT.p40 : SEAT.p)) return;
  const tot = C.reduce((a, x) => a + x[1], 0); let x = u01(s, `k|${s.t}`) * tot, k = C[C.length - 1][0];
  for (const [kk, w] of C) { x -= w; if (x <= 0) { k = kk; break; } }
  const sc = offerScene(s, S, k); if (!sc) return;
  scenes.push(sc);
  S.nx = s.t + G[0] + (hn(`${s.seed}|seat|gap|${s.t}`) % (G[1] - G[0] + 1));
}
const stall = (s) => (s.co.yrsRank || 0) >= SEAT.stall;
const rkIn = (s, k) => { const r = s.co.rank || 0, R = SEAT.rank[k]; return r >= R[0] && r <= R[1] && !exec(s); };
export function cands(s, S = st(s), age = s.age ?? 27) {
  const L = [];
  for (const k of ["lead", "tf", "dispatch", "junior", ...SEAT.k2]) {
    const k2 = SEAT.k2.includes(k), again = k2 && S.k[k] != null && (S.kn?.[k] || 1) < Math.min(SEAT.k2max, (T().seat?.[k]?.v || []).length) && s.t - S.k[k] >= SEAT.k2gap;
    if ((S.k[k] != null && !again) || age < SEAT.age[k] || !rkIn(s, k) || (!k2 && !stall(s)) || !(T().seat?.[k]?.v || []).length) continue;
    if ((k === "dispatch" || k === "trip") && (!SEAT.dispatchTypes.includes(s.co.type) || (s.co.remote || 0) > 0)) continue;  
    if (SEAT.noStartup.includes(k) && s.co.type === "startup") continue;  
    if (k === "office" && (s.co.remote || 0) > 0) continue;  
    if (k === "junior" && (s.h40?.juniorT != null || S.lead != null)) continue;  
    if (k === "lead" && S.k.junior != null) continue;
    L.push([k, 1]);
  }
   
  const P = T().post || [];
  if (MVJ.movesLeft(s) <= 0 && age >= SEAT.age.post && rkIn(s, "post") && (S.pn || 0) < Math.min(SEAT.postMax, P.length) && s.t - (S.pt ?? -99) >= SEAT.postGap) L.push(["post", SEAT.postW]);
  return L;
}

 
function mk(s, v, o) {
  const V = { rk: rkN(s), co: s.co?.name || "회사", yrs: Math.max(1, Math.round(s.co?.years || 1)) };
  const F = (t) => fillT(s, t, V), N = (t) => nar(F(t));
  const ch = (v.choices || []).map((c) => (c.check
    ? { t: F(c.t), check: c.check, ok: { text: N(c.ok?.text), eff: effM(s, c.ok?.eff) }, ng: { text: N(c.ng?.text), eff: effM(s, c.ng?.eff) } }
    : { t: F(c.t), eff: effM(s, c.eff), text: N(c.text), ...(c.key ? { key: c.key } : {}), ...(c.eff?.cash < 0 ? { cost: -Math.round(c.eff.cash * (s.pi || 1)) } : {}) }));
  if (!ch.length) return null;
  return { kind: "event", tag: o.k === "post" ? "회사 · 사내 공모" : "회사", title: F(v.title), text: N(v.text), bg: "desk", onChoose: "co_seat", seat: { k: o.k, ph: o.ph, vi: o.vi, a: o.a || null }, cid: cidOf(s), emp: true, noLead: true, now: true  , pace: o.pace || "keep", stem: "co", choices: ch };
}
function offerScene(s, S, k) {
  if (k === "post") {
    const P = T().post || []; if (!P.length) return null;
    const vi = ((S.pn || 0) + hn(`${s.seed}|seat|post`)) % P.length;
    S.pn = (S.pn || 0) + 1; S.pt = s.t; S.k.post = s.t;
    return mk(s, P[vi], { k, ph: "v", vi });
  }
  const V0 = T().seat?.[k]?.v || [], V = (s.co?.cid || "first") === "first" ? V0 : V0.filter((v) => !v.first);   if (!V.length) return null;
  const n0 = S.k[k] != null ? S.kn?.[k] || 1 : 0, vi = V0.indexOf(V[(hn(`${s.seed}|seat|${k}`) + n0) % V.length]);  
  S.k[k] = s.t; if (SEAT.k2.includes(k)) (S.kn = S.kn || {})[k] = n0 + 1;
  if (k === "junior") (s.h40 = s.h40 || {}).juniorT = s.t;  
  return mk(s, V0[vi], { k, ph: "v", vi });
}
const fuPool = (k, a) => (k === "post" ? T().postAfter : T().seat?.[k]?.[a]) || [];
 
const fuSeen = (S, k, a) => new Set([...((S.fs || {})[k + "|" + a] || []), ...S.fu.filter((f) => f.k === k && f.a === a && f.vi != null).map((f) => f.vi)]);
const fuMark = (S, k, a, vi) => { const F = (S.fs = S.fs && typeof S.fs === "object" ? S.fs : {}), key = k + "|" + a; F[key] = [...new Set([...(F[key] || []), vi])]; };
function fuScene(s, f) {
  const P = fuPool(f.k, f.a); if (!P.length) return null;
  const vi = f.vi ?? hn(`${s.seed}|seat|fu|${f.k}|${f.a}`) % P.length;
  fuMark(st(s), f.k, f.a, vi % P.length);
  return mk(s, P[vi % P.length], { k: f.k, ph: "fu", vi: vi % P.length, a: f.a, pace: "soft" });
}
const dataOf = (o) => (o.ph === "fu" ? fuPool(o.k, o.a)[o.vi] : o.k === "post" ? (T().post || [])[o.vi] : T().seat?.[o.k]?.v?.[o.vi]);

 
export function choose(s, r, i, okv, sc) {
  const o = sc?.seat, L = []; if (!o || !s.co) return L;
  if (out(s) || (sc.cid && sc.cid !== cidOf(s))) return L;
  const v = dataOf(o), c = v?.choices?.[i]; if (!c) return L;
  const p = c.check ? (okv ? c.ok : c.ng) || {} : c, x = { ...(c.x || {}), ...(p.x || {}) }, co = s.co, S = st(s);
  if (x.perf) { co.perf = clamp((co.perf || 0) + x.perf, 0, 100); L.push(`회사 성과 ${x.perf > 0 ? "+" : ""}${x.perf}`); }
  if (x.pay) { const kk = o.k === "dispatch" ? "dispatch" : "lead", SP = (co.seatPay = co.seatPay && typeof co.seatPay === "object" ? co.seatPay : {}), now = Object.values(SP).reduce((a, v) => a + (+v || 0), 0); const d = Math.min(x.pay, Math.max(0, SEAT.payCap - now)); if (d > 0) { SP[kk] = +((SP[kk] || 0) + d).toFixed(4); S.pay = +((S.pay || 0) + d).toFixed(4);   L.push(`월급 +${Math.round(d * 100)}%${o.k === "lead" ? " (보직 수당)" : o.k === "dispatch" ? " (파견 수당)" : ""}`); } }
  if (x.up) { const nowLead = o.ph === "v" && o.k === "lead" && c.key === "yes"; co.boss = clamp((co.boss || 0) + x.up, 0, 100); L.push(`${nowLead ? "본부장" : bossN(s)} 호감 ${x.up > 0 ? "+" : ""}${x.up}`); }  
  if (x.resume) { co.resume = clamp((co.resume || 0) + x.resume, 0, 100); L.push("경력기술서 손봄 · 헤드헌터 제안 +"); }
  if (x.team) { co.boss = Math.max(co.boss || 0, 55); co.perf = Math.max(co.perf || 0, 50); S.team = (S.team || 0) + 1; L.push("새 팀으로 옮겼다 · 직급·연봉은 그대로"); if (dropLead(s)) L.push("팀장 보직·보직 수당 끝"); }  
  if (o.ph === "v") {
    const a = o.k === "post" ? (c.check && okv ? "ok" : null) : c.key || null;
    if (o.k === "lead" && a === "yes") { S.lead = s.t; L.push("팀장 보직 · 직급은 그대로"); if (!IT.has(s, "m_plate")) { const g = IT.grant(s, "m_plate", "ms"); if (g.line) L.push(g.line); } }
    const P = a ? fuPool(o.k, a) : [];
    const seen = P.length ? fuSeen(S, o.k, a) : null, free = P.map((_, j) => j).filter((j) => !seen?.has(j));  
    if (free.length) { const R = SEAT.fu[o.k], vi = free[hn(`${s.seed}|seat|fv|${o.k}|${a}|${s.t}`) % free.length]; S.fu.push({ k: o.k, a, at: s.t + R[0] + (hn(`${s.seed}|seat|fu|${o.k}|${s.t}`) % (R[1] - R[0] + 1)), cid: cidOf(s), vi }); fuMark(S, o.k, a, vi); }
  }
  return L;
}

 
 
export const rejobN = (s) => (s?.cos?.hist || []).filter((h) => h && h.why === "rejob").length;
const rot = (s, key, L, n) => (L?.length ? L[(n + hn(`${s.seed}|seat|rj|${key}`)) % L.length] : null);
 
export function passAlt(s) { if (!ON() || !out(s)) return null; const n = rejobN(s); return rot(s, "pass", T().rejob?.pass, Math.max(0, n - 1)); }  
 
export function firstLead(s, why) { if (!ON() || why !== "rejob") return ""; const n = rejobN(s); if (n < 2) return ""; return rot(s, "first", T().rejob?.first, n - 2) || ""; }
 
 
export function earlyAlt(s, m) {
  if (!ON() || !s?.co) return null; const S = st(s), cid = cidOf(s), prev = (S.eC || []).some((c) => c !== cid);
  S.eC = [...new Set([...(S.eC || []), cid])].slice(-6);
  if (rejobN(s) < 1) return null; const R = T().rejob || {}, mo = Math.max(1, s.t - (s.co?.newT ?? s.t));
  if (mo > 24) return null;  
  const L = [...(prev ? R.early2 || [] : []), ...(R.early || [])]; if (!L.length) return null;
  const H = (s.h40 = s.h40 || {}), n = (H.n_early2 = (H.n_early2 || 0) + 1);
  return rot(s, "early", L, n - 1).replace("{mo}", mo).replace("{m}", m);
}
export function layAlt(s, b) {
  if (!ON() || !s?.co) return null; const S = st(s), prev = (S.lN || 0) >= 1; S.lN = (S.lN || 0) + 1;
  if (rejobN(s) < 1 || s.t - (s.co?.newT ?? s.t) > 24) return null;   const R = T().rejob || {}, L = [...(prev ? R.lay2 || [] : []), ...(R.lay || [])]; if (!L.length) return null;
  const H = (s.h40 = s.h40 || {}), n = (H.n_lay2 = (H.n_lay2 || 0) + 1);
  return rot(s, "lay", L, n - 1).replace("{b}", b);
}

 
 
export function demo(s, key) {
  const [k, a] = String(key || "").split("_");
  const keep = JSON.stringify(s.seat || null), keepH = JSON.stringify(s.h40 || null);
  try {
    if (a) { const m = /^([a-z]+)(\d)?$/.exec(a) || [], aa = m[1] || a, j = Math.max(0, (+m[2] || 1) - 1), P = fuPool(k, aa); return P.length ? mk(s, P[j % P.length], { k, ph: "fu", vi: j % P.length, a: aa, pace: "keep" }) : null; }  
    return offerScene(s, st(s), k);
  } finally { s.seat = JSON.parse(keep); if (s.seat === null) delete s.seat; s.h40 = JSON.parse(keepH); if (s.h40 === null) delete s.h40; }
}
