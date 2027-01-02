 
 
 
import * as D from "../defs.js";
import * as JF from "../jobfun.js"; import * as PLAY from "../play.js";
import * as GU from "./guest.js"; import * as L3 from "./low3.js"; import * as Q3 from "../quest3.js";  
import * as SJ from "../sj.js"; import * as F4 from "../fun4.js";
import { applyEff, canAct, jo, addMoney, won } from "../core.js";

const CFG = {  
  pr: { pre: "pr_", bg: "partyroom", first: /^pr_(manage|post|promo|review|reply)$/ },
  carwash: { pre: "cw_", bg: "street", first: /^cw_(wash|rx)$/, cal: [[1, 3, 7, 11], [3, 4, 6, 9, 10, 12], [2, 6, 9, 11]] },  
  webnovel: { pre: "wn_", bg: "home", first: /^wn_(write|reader|read)$/ },
  insta: { pre: "in_", bg: "home", first: /^in_(post|reel|engage|shoot|deal)$/ },
  cs: { pre: "cs_", bg: "consult", first: /^cs_(work|c2up|blog|kakao|insta)$/ },
  club: { pre: "cl_", bg: "cafe", first: /^cl_host$/ },
  pioneer: { pre: "pn_", nm: (s) => s.pioneer?.groups?.[0]?.nm  , bg: "studio", first: /^pn_(meet|class|study|practice|log|biz)$/ },
  tarot: { pre: "tr_", bg: "tarot", first: /^tr_(read|booth)$/ },
  vibe: { pre: "vb_", bg: "home", first: /^vb_build$/, cal: [[3, 7, 11], [3, 6, 9, 12]] },
  ucafe: { pre: "uc_", bg: "ucafe", first: /^uc_(check|promo)$/, cal: [[3, 7, 11], [3, 6, 9, 12]] },
  tutoring: { pre: "tu_", bg: "online", first: /^tu_(class|make)$/, cal: [[3, 6, 11], [3, 6, 9, 12]], off: [1, 4, 7, 10] },  
  chicken: { pre: "ch_", bg: "ch_deliv", first: /^ch_(shift|market)$/, cal: [[3, 6, 11], [3, 6, 9, 12]], off: [1, 4, 7, 10] },
  buying: { pre: "by_", bg: "home", first: /^by_(order|quote|buy|close|find|cs|post|sales)$/, cal: [[3, 7, 11], [1, 6, 11], [2, 6, 11]], it: (s) => L3.itemName(s, s.jf?.buying || {}) },  
  petsit: { pre: "ps_", bg: "apt", first: /^ps_(visit|care|meet|report|promo|mpromo|edu)$/, cal: [[3, 7, 11], [1, 6, 11], [2, 6, 11]] },  
};
const OK = { pro: (s) => !!(s.petsit?.g?.reg && s.petsit?.g?.place && (s.petsit?.mem || 0) > 0)  , solo: (s) => !(s.petsit?.g?.place || s.petsit?.g?.staff || s.petsit?.staff > 0), crew: (s) => (s.chicken?.stores || []).some((x) => x.crew > 0)  , y1: (s, m) => m >= 12, y5: (s, m) => m >= 60, y10: (s, m) => m >= 120, y13: (s, m) => m >= 156, work: (s) => !(s.co?.quit || s.co?.fired), free: (s) => !!(s.co?.quit || s.co?.fired), w2: (s) => (s.webnovel?.done || 0) > 0 || (s.webnovel?.works || []).length > 0 };  
GU.use({ jf: (s, j, notes, scenes, n0) => { PLAY.month(s, j, notes, scenes); let q = []; try { q = Q3.run(s, j, notes); } catch (e) { console.warn("[석 달의 일]", e); } scenes.push(...q); if (CFG[j]) JF.month(s, j, notes, scenes, n0); for (const x of q) scenes.splice(scenes.indexOf(x), 1);   } });  
for (const job of Object.keys(CFG)) {
  if (!(D.JF_JOBS || []).includes(job)) continue;
  const C = CFG[job], J = () => GU.jobOf(job), own = (s) => s.jf?.[job] || {};
  const mon = (s) => { const t = own(s).t0; if (t == null) return 0; return s.t - Math.min(t, SJ.backT0?.(s, job) ?? t); };  
  const late = (s) => mon(s) >= 156 && s.age >= 43, busy = (s) => s.age >= 39 && s.age < 43;  
  const cals = (s) => (mon(s) < 6 ? [] : mon(s) < 36 ? C.cal?.[2] || [6, 11] : late(s) ? C.cal?.[1] || [6, 12] : busy(s) ? [3, 9] : C.cal?.[0] || [3, 7, 11]);
  const okAll = (s, d) => [].concat(d?.ok || []).every((k) => !OK[k] || OK[k](s, mon(s))) && !((d?.fx || d?.mt) && s.era?.pandemic > 0);
  const where = (s, k) => C.nm?.(s) || J().where(s, k);
  JF.use(job, {
    mon, ...(C.it ? { fallIf: (s) => !!C.it(s)  , fallIt: (s) => C.it(s) || "도마" } : {}), get tag() { return J().tag; },
    fallCash: job === "webnovel" ? 0 : (s, k, w, x, notes) => { const [ic, ec] = J().inc, base = s.month.inc[ic] || 0, v = Math.round(base * Math.abs(k)); if (v < 1) return; if (k < 0) { s.cash -= v; addMoney(s, "exp", ec, v); notes.push(`${J().tag}: ${x.why} −${won(v)}(${w.left > 1 ? `${w.left - 1}달 남음` : "이제 끝"})`); } else { s.cash += v; addMoney(s, "inc", ic, v); s.luckY = (s.luckY || 0) + v;   notes.push(`${J().tag}: ${x.up} +${won(v)}`); } },   pre: C.pre, bg: C.bg, first: C.first, acts: new RegExp("^" + C.pre),
    ready: (s) => { const y = J().ok(s); if (y) JF.box(s, job).t0 ??= s.t; return y; },
    ok(s, d) { if (!okAll(s, d)) return false; if (!Array.isArray(d.up)) return true;   if (C.off?.includes(s.cal) && F4.on()) return false; const a = d.up[0]; if (a.endsWith("_odd")) return true; const w = canAct(s, a); return !w || /행동력|스태미너|장면/.test(w); },
    firstIn: (s) => cals(s).includes(s.cal),
    backIn: (s, B, c) => mon(s) >= 30 && (late(s) ? [2, 5, 8, 11] : [4, 5, 10, 11]).includes(c),
    backGap: (s) => (late(s) ? 3 : busy(s) ? 9 : 5), cap: (s) => (busy(s) ? 4 : JF.JF.cap),
    invIn: (s) => late(s) && [1, 2, 7, 8].includes(s.cal),
    fits: () => true, backs: () => [], stale: (s) => !J().ok(s),
    keepW: 1, pin: (s) => ({ w: where(s, "jf" + s.t) }),
    fill(s, t, f) { const w = f?.w || where(s, "jf" + s.t); return String(t || "").replace(/\{물건(?::([^/{}]+)\/([^{}]+))?\}/g, (m, a, b) => { const q = job === "buying" ? f?.it || own(s).fl?.it || C.it(s) || "도마" : null; return q == null ? m : a ? jo(q, a, b) : q; }).replace(/\{(방|동네|취미|매장)(?::([^/{}]+)\/([^{}]+))?\}/g, (_, k, a, b) => (a ? jo(w, a, b) : w)); },
    eff: (e) => { const o = {}; for (const k of ["hp", "mental", "stat", "eye", "family"]) if (e[k]) o[k] = e[k]; return o; },
    give(s, e, a, f, scene) { const out = scene ? [] : applyEff(s, this.eff(e)), o = { ...e }; for (const k of ["hp", "mental", "stat", "eye", "family"]) delete o[k]; GU.give(s, job, o, out); return out; },
    upTx(s, d) { const { stat, ...o } = d.up[1] || {}; const n = d.act?.n || D.ACTIONS[d.up[0]]?.n || "", t = [GU.tellOf(s, job, o), ...Object.entries(stat || {}).map(([k, v]) => `${D.STATS[k]} +${v}`)].filter(Boolean).join(" · "); return n && t ? `${n}: ${t}` : ""; },
  });
}
