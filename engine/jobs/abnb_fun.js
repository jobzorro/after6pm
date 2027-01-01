 
 
import * as D from "../defs.js";
import * as SYN from "../syn.js";
import * as JF from "../jobfun.js";
import * as AB from "../abnb.js";
import * as ABT from "./abnb_team.js";
import * as HL from "../heroine.js";
import { CHAR, addMoney, addAff, applyEff, jo, won } from "../core.js";

const JOB = "airbnb", clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const open = (s) => (s.ab?.units || []).filter((u) => (u.months || 0) >= 1 && !(u.banned > 0) && u.regT == null);  
const mon = (s) => (s.ab?.t0 != null ? s.t - s.ab.t0 : 0);  
const pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`;
const LAST = [3, 9];
const late = (s) => mon(s) >= 156 && s.age >= 43, firstCals = (s) => (mon(s) < 6 ? [] : mon(s) < 36 ? [6, 11] : late(s) ? [6, 12]   : busyAge(s) ? LAST : [3, 7, 11]);  
const busyAge = (s) => s.age >= 39 && s.age < 43;
const ago = (m) => (m < 18 ? "작년" : `${Math.round(m / 12)}년 전`);
const OK = {  
  house: (s, f) => (f ? !!f.h : open(s).some((u) => AB.houseU(u))), flat: (s, f) => (f ? !f.h : open(s).some((u) => !AB.houseU(u))),
  far: (s, f) => (f ? !!f.far : open(s).some((u) => D.AB_REGIONS[u.rk]?.far)), near: (s, f) => (f ? !f.far : open(s).some((u) => !D.AB_REGIONS[u.rk]?.far)),
  fixed: (s, f) => (f?.fx || 0) >= 1, worn: (s, f) => !(f?.fx >= 1), offer: (s, f) => f?.how === "offer", self: (s, f) => f?.how === "self",
  y1: (s) => mon(s) >= 12, team: (s) => ABT.size(s) > 0, two: (s) => open(s).length >= 2, work: (s) => !(s.co?.quit || s.co?.fired), free: (s) => !!(s.co?.quit || s.co?.fired), super: (s) => !!s.ab?.super,
};
for (const k of ["minimal", "retro", "korea", "family", "work"]) OK["th_" + k] = (s, f) => f?.th === k;
const okAll = (s, d, f) => (!d.ok || [].concat(d.ok).every((k) => OK[k]?.(s, f))) && !((d.fx || d.mt) && s.era?.pandemic > 0);  
const AT = { house: (u) => AB.houseU(u), flat: (u) => !AB.houseU(u), far: (u) => !!D.AB_REGIONS[u.rk]?.far, near: (u) => !D.AB_REGIONS[u.rk]?.far };  
const fit = (s, x) => { const K = [].concat(x?.ok || []).filter((k) => AT[k]); return open(s).filter((u) => K.every((k) => AT[k](u))); };
const gone = (s, id) => { const r = s.rel?.[id]; return !r || (r.exT != null && !r.lover && !r.spouse) || HL.isHidden(s, id); };  
const ours = (x) => (x?.c || []).some((c) => c.e?.star || c.e?.photo || c.e?.buzz);  
const unit = (s, id) => (s.ab?.units || []).find((u) => u.id === id);

JF.use(JOB, {
  tag: "에어씨앤씨", pre: "ab_", bg: "airbnb", acts: /^ab_(clean|host|photo|reply|team|odd)$/, first: "ab_host",
  ready: (s) => open(s).length > 0,
  ok(s, d) {
    if (!okAll(s, d)) return false; if (!d.up) return true; const a = d.up[0], A = s.ab;
    if (a === "ab_reply") return open(s).some((u) => (u.unrep || 0) >= 3); if (a === "ab_team") return ABT.can(s) == null; if (a === "ab_clean") return !A.cohost; return true;
  },
  invIn: (s) => late(s) && [1, 2, 7, 8].includes(s.cal),
  firstIn: (s) => firstCals(s).includes(s.cal),
  backIn: (s, J, c) => mon(s) >= 30 && (late(s) ? [2, 5, 8, 11] : [4, 5, 10, 11]).includes(c), backGap: (s) => (late(s) ? 3 : busyAge(s) ? 9 : 5), cap: (s) => (busyAge(s) ? 4 : JF.JF.cap),  
  fits: (s, x) => fit(s, x).length > 0,
  which: (s, id, arg) => arg ?? (id === "ab_reply" ? (s.ab?.units || []).find((u) => u.replyT === s.t)?.id : undefined),  
  pin(s, arg, x) { const L = fit(s, x), u = L.find((x) => x.id === arg) || L[Math.floor(JF.hs(s, "pin" + s.t) * L.length)] || s.ab.units[0]; return u ? { u: u.id, w: u.name } : {}; },
  fill(s, t, f) {
    const w = f?.w || this.pin(s, null).w || "우리 방", n = f?.nm || "", W = { 방: w, 이름: n, 때: f?.ago || "" };
    return String(t || "").replace(/\{(방|이름):([^/{}]+)\/([^{}]+)\}/g, (_, k, a, b) => jo(W[k], a, b)).replace(/\{(방|이름|때)\}/g, (_, k) => W[k]);
  },
  eff: (e) => { const o = {}; for (const k of ["hp", "mental", "stat", "eye", "family"]) if (e[k]) o[k] = e[k]; return o; },
   
  give(s, e, uid, f, scene) {
    const out = scene ? [] : applyEff(s, this.eff(e)), u = unit(s, uid) || open(s)[0];
    if (e.cash) { const v = Math.sign(e.cash) * Math.max(1, Math.round(Math.abs(e.cash) * SYN.pi(s))); s.cash += v; addMoney(s, v > 0 ? "inc" : "exp", v > 0 ? "에어씨앤씨 매출" : "에어씨앤씨 비용", Math.abs(v)); out.push(`돈 ${v > 0 ? "+" : "−"}${won(Math.abs(v))}`); }
    if (e.star && u) { u.rating = clamp(u.rating + e.star, 3.4, 4.99); out.push(`${u.name} 별점 ${pm(e.star, 2)}`); }
    if (e.photo && u) { u.photo = clamp(u.photo + e.photo, 0, 100); out.push(`${u.name} 사진·소개 ${pm(e.photo)}`); }
    if (e.buzz && u) { u.buzz = clamp((u.buzz || 0) + e.buzz, 0, 100); out.push(`${u.name} 입소문 ${pm(e.buzz)}`); }
    if (e.nb) { AB.nbAdd(s, e.nb); out.push(`이웃 인심 ${pm(e.nb)}`); }
    if (e.aff && f?.who && CHAR[f.who]) { const g = addAff(s, f.who, e.aff); if (g) out.push(`${CHAR[f.who].name} 호감 ${g > 0 ? "+" : ""}${Math.round(g)}`); }
    return out;
  },
  backs(s, J) {  
    const T = JF.txt(JOB), out = [];
    for (const o of Array.isArray(J.sold) ? J.sold : []) { const m = s.t + 1 - o.t; if (m < 12 || m > 54) continue; if (J.bk["own" + o.t] != null && s.t - J.bk["own" + o.t] < 14) continue;
      for (const x of T.own || []) if (J.b[x.id] == null && m >= (x.m?.[0] ?? 12) && m <= (x.m?.[1] ?? 54) && okAll(s, x, o) && (open(s).length || !ours(x))) out.push({ k: "own", id: x.id, x, f: { w: ((s.ab?.units || []).some((u) => u.name === o.w) ? "예전 " : "") + o.w  , ago: ago(m), sd: o.t } }); }
    for (const [k, q] of Object.entries(J.tm || {})) { const x = q && this.teamX(k, q); if (!x || J.b["tm_" + k] != null || s.t - q.t < 24 || !CHAR[q.a] || gone(s, q.a)) continue; if ((k !== "leave" || (q.i === 0 && !!q.ok)) !== !!ABT.isMate(s, q.a)) continue; if (s.rel[q.a].spouse && (k === "leave" || (k === "sick" && q.i === 0))) continue;  
      out.push({ k: "team", id: "tm_" + k, x, f: { who: q.a, nm: CHAR[q.a].name, tk: k, ago: ago(s.t + 1 - q.t), ...this.pin(s, null) } }); }
     
    const seen = new Set(); return out.sort((a, b) => (b.x.ok ? 1 : 0) - (a.x.ok ? 1 : 0) || JF.hs(s, a.id) - JF.hs(s, b.id)).filter((c) => { const q = c.k === "own" ? "o" + c.f.sd : c.id; if (seen.has(q)) return false; seen.add(q); return true; });
  },
  teamX: (k, q) => JF.txt(JOB).team?.[k]?.[k === "leave" && q.i === 0 && !q.ok ? "0x" : String(q.i)] || null,
  back(s, f) { const T = JF.txt(JOB); if (f.tk) return this.teamX(f.tk, s.jf.airbnb.tm?.[f.tk] || { i: 0 }); return (T.own || []).find((x) => x.id === f.id) || null; },
  sold(s, u, how) { if (!JF.on()) return; const J = JF.box(s, JOB); (Array.isArray(J.sold) ? J.sold : (J.sold = [])).push({ t: s.t, w: u.name, h: AB.houseU(u) ? 1 : 0, far: D.AB_REGIONS[u.rk]?.far ? 1 : 0, ...(u.thm ? { th: u.thm } : {}), fx: u.fixN || 0, how }); if (J.sold.length > 12) J.sold.shift(); },  
  ans(s, k, i, ok, a) { if (!JF.on() || !a || !k || k === "hint" || k === "form") return; (JF.box(s, JOB).tm ||= {})[k] = { i, ok: !!ok, a, t: s.t }; },  
  stale: (s, f) => (f.who ? gone(s, f.who) : !open(s).length && (!f.sd || ours(JF.txt(JOB).own?.find((x) => x.id === f.id)))),
  demo(s, J, k, id) {
    if (k === "own") { const x = (JF.txt(JOB).own || []).find((y) => y.id === id) || (JF.txt(JOB).own || [])[0]; return x ? { id: x.id, x, f: { w: s.ab.units[0]?.name || "2호", ago: ago(x.m?.[0] || 24), sd: s.t - 24 } } : null; }
    const [tk, i] = String(id || "night.0").split("."), a = Object.keys(s.rel).find((x) => CHAR[x]); if (!a) return null; (J.tm ||= {})[tk] = { i: +i[0], ok: i !== "0x", a, t: s.t - 30 }; const x = this.teamX(tk, J.tm[tk]); return x ? { id: "tm_" + tk, x, f: { who: a, nm: CHAR[a].name, tk, ago: "2년 전", ...this.pin(s, null) } } : null;
  },
});
