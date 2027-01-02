 
 
 
 
import * as SAY from "./say.js";
import * as P5 from "./jobs/pioneer5.js";  
import * as GEN from "../gen/data.js";
import { hashStr as fnv } from "./rng.js";
import { atWork } from "./leave.js";  
 
const hashStr = (str) => { let h = fnv(str); h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return h >>> 0; };

const DATA = () => GEN.IG_POSTS || null;
export const ON = () => !!(GEN.IG_POSTS && GEN.IG_POSTS.subj);
 
const IC_TOPIC = { "☀": "daily", "💪": "fit", "🍜": "food", "🛋": "space", "💼": "career", "✈": "travel", "🐾": "pet", "👗": "fashion" };
const pickOf = (L, h) => (L && L.length ? L[h % L.length] : null);
const isReel = (p) => String(p || "").startsWith("reel_");  
const topicOf = (p) => String(p || "").replace(/^reel_/, "").split("_")[0];
const numOf = (p) => +String(p || "").replace(/^reel_/, "").split("_")[1] || 0;
const company = (s) => atWork(s);

 
const LV_IG = { lover: ["date", "night"], spouse: ["date", "night", "wed"] };
function lvPick(s, x, t, h, recentLv) {
  if (!LV_IG[x]) return null;
  const rel = s.rel || {}, id = x === "spouse" ? s.fam?.spouse : Object.keys(rel).filter((k) => rel[k]?.lover).sort((a, b) => (rel[b].aff || 0) - (rel[a].aff || 0))[0];
  const have = (GEN.LV_CUTS || {})[id]; if (!id || !Array.isArray(have)) return null;
  const ks = [...LV_IG[x]]; if (x === "spouse") { if ((s.fam?.kids || []).length) ks.push("kid"); if (ageAt(s, t) >= 46) ks.push("end50"); }
  let c = ks.filter((k) => have.includes(k)).map((k) => `${id}_${k}`); if (!c.length) return null;
  const fresh = c.filter((q) => !recentLv.has(q)); if (fresh.length) c = fresh;
  return c[h("lk") % c.length];
}
export const demoLvId = () => Object.keys(GEN.LV_CUTS || {}).find((id) => ["date", "wed"].every((k) => (GEN.LV_CUTS[id] || []).includes(k))) || null;  
const lvOk = (lv) => { if (!lv) return false; const i = lv.lastIndexOf("_"), id = lv.slice(0, i), k = lv.slice(i + 1); return ((GEN.LV_CUTS || {})[id] || []).includes(k); };

 
 
const ME_K = { daily: ["sf", "mirror", "ootd"], fit: ["gym", "mirror", "sf"], food: ["sf", "desk"], space: ["mirror", "sf", "desk"], career: ["desk", "sf", "mirror"], travel: ["travel", "ootd", "sf"], pet: ["sf", "ootd"], fashion: ["ootd", "mirror", "sf"] };
const ME = { rate: 30, age: 41 };
function mePick(s, tp, t, h, recentMe) {
  const av = s.me?.avatar, have = (GEN.ME_PICS || {})[av]; if (!av || !Array.isArray(have) || ageAt(s, t) > ME.age) return null;
  const c = (ME_K[tp] || ["sf"]).filter((k) => have.includes(k)).map((k) => `${av}_${k}`).filter((q) => !recentMe.has(q));  
  return c.length ? c[h("mk") % c.length] : null;
}
const meOk = (me) => { if (!me) return false; const i = me.lastIndexOf("_"); return ((GEN.ME_PICS || {})[me.slice(0, i)] || []).includes(me.slice(i + 1)); };
export const demoMe = (s) => { const av = s.me?.avatar, have = (GEN.ME_PICS || {})[av] || []; return have.map((k) => `${av}_${k}`); };  
function okPic(D, s, p) { const m = D.pics?.[p]; if (!m) return false; if (m.mo && !m.mo.includes(s.cal)) return false;   return !m.g || m.g === (s.me?.gender === "M" ? "M" : "F"); }
function subjPics(D, tp) { const out = []; for (const x of D.subj[tp] || []) for (const n of x.p || []) { const k = `${tp}_${n}`; if (!out.includes(k)) out.push(k); } return out; }
 
function reelPics(D, tp) { const pre = `reel_${tp}_`; return Object.keys(D.pics || {}).filter((k) => k.startsWith(pre)).sort((a, b) => numOf(a) - numOf(b)); }
 
function garCands(D, s, tp) {
  const G = D.gar || {}, fit = (k) => G[k] && (G[k].tp.includes("*") || G[k].tp.includes(tp)), out = [];
  for (const j of s.sj?.active || []) if (j !== "insta" && fit(j)) out.push(j);
  const rel = Object.values(s.rel || {});
  if (s.fam?.spouse) { if (fit("spouse")) out.push("spouse"); } else if (rel.some((x) => x.lover) && fit("lover")) out.push("lover");
  if ((s.fam?.kids || []).length && fit("kid")) out.push("kid");
  if (company(s)) { if (fit("commute")) out.push("commute"); if (fit("ot")) out.push("ot"); }
  return out;
}

 
const BRAG = { keep: 3, rate: 75, rich: 3000, flex: 8 };  
 
export function bragOf(s, I, src) { const D = DATA(); if (!D?.brag) return null; const recent = new Set((I.feed || []).slice(0, 8).map((f) => f.p).filter(Boolean)); let c = D.brag.filter((b) => (b.src || []).includes(src) && okPic(D, s, b.p)); if (!c.length) return null; const c2 = c.filter((b) => !recent.has(b.p)); if (c2.length) c = c2; const h = (x) => fnv(`${I.seed}:up:${s.t}:${(I.feed || []).length}:${x}`); return { p: c[h("p") % c.length].p, c: h("c") % 100000, tn: I.cc?.tone, bg: 1 }; }
export const hasBrag = (src) => !!DATA()?.brag?.some((b) => (b.src || []).includes(src));
export const bragPic = (s, src, salt = 0) => { const D = DATA(); const c = (D?.brag || []).filter((b) => (b.src || []).includes(src) && okPic(D, s, b.p)); return c.length ? SAY.fresh(s, "bp:" + src, c.map((b) => b.p)) : null; };  
 
export function bragSay(s, src, p) { const D = DATA(), b = (D?.brag || []).find((x) => x.p === p && (x.src || []).includes(src)), out = s.co?.quit || s.co?.fired, L = [...(b?.l || []), ...(b?.b || []).filter((t) => !/동료|회사/.test(t))].filter((t) => !(out && /퇴근|출근|회사/.test(t))); return SAY.fresh(s, "bs:" + src, L); }
 
export function itemPost(s, I, src, key, name, grp) {
  const D = DATA(); if (!D?.brag?.length) return null; const own = bragOf(s, I, src); if (own) return { ...own, it: key };
  const c = D.brag.filter((b) => okPic(D, s, b.p)); if (!c.length) return null; const h = (x) => fnv(`${I.seed}:it:${s.t}:${src}:${x}`);
  return { p: c[h("p") % c.length].p, c: h("c") % 100000, tn: I.cc?.tone, bg: 1, it: key, itw: name, itg: grp };
}
export const itemCan = (src, key) => !!(GEN.ITEM_IMG || []).includes(key) || hasBrag(src);  
export function note(I, t, src) { const D = DATA(); if (!D?.brag?.some((b) => (b.src || []).includes(src))) return; const q = (I.bq = (I.bq || []).filter((b) => t - b.t <= BRAG.keep && b.k !== src)); q.push({ k: src, t }); if (q.length > 4) q.shift(); }
function bragPick(D, s, I, h, recent) {
  const q = (I.bq || []).filter((b) => s.t - b.t <= BRAG.keep), ok = (src) => (D.brag || []).filter((b) => (b.src || []).includes(src) && okPic(D, s, b.p) && !recent.has(b.p));
  if (q.length && h("bq") % 100 < BRAG.rate) { const nt = q[q.length - 1], c = ok(nt.k); I.bq = q.filter((b) => b !== nt); if (c.length) return c[h("bg") % c.length]; }
  if ((s.cash || 0) >= BRAG.rich && h("fx") % 100 < BRAG.flex) { const c = ok("food"); if (c.length) return c[h("bg") % c.length]; }
  return null;
}
 
export function pick(s, I, k, fmtK, hid, brand) {
  const D = DATA(); if (!D || !I?.cc) return null;
  const n = (I.posts || 0) + (I.reels || 0) + (I.dealsDone || 0);
  const base = `${I.seed}:ig:${s.t}:${n}:${(I.feed || []).length}`, h = (x) => hashStr(base + ":" + x);
  const recent = new Set((I.feed || []).slice(0, 8).map((f) => f.p).filter(Boolean));
  let pool, tp = I.cc.topic, x = "", forced = null;
  if (k === "on" && !hid && fmtK !== "reels" && fmtK !== "vlog") { const bg = bragPick(D, s, I, h, recent); if (bg) return { p: bg.p, c: h("c") % 100000, tn: I.cc.tone, bg: 1 }; }  
  if (k === "ad" || hid) { const AB = brand ? (D.ad || []).filter((a) => a.brand === brand) : []; pool = (AB.length ? AB : (D.ad || []).filter((a) => !a.brand).length ? (D.ad || []).filter((a) => !a.brand) : D.ad || []).map((a) => a.p); }  
  else if (k === "off") pool = (D.off || []).map((o) => o.p);
  else {
    if (k === "drift") tp = pickOf(D.driftNb?.[I.cc.topic], h("nb")) || tp;
    pool = subjPics(D, tp);
    const gc = garCands(D, s, tp);
    if (gc.length && h("gx") % 100 < 30) { x = gc[h("gp") % gc.length]; const gp = D.gar[x]?.p; if (gp && okPic(D, s, gp)) { if (recent.has(gp)) x = ""; else forced = gp; } }
  }
  pool = pool.filter((p) => okPic(D, s, p)); if (!pool.length) return null;
  let cand = pool.filter((p) => !recent.has(p));
   
  if ((fmtK === "reels" || fmtK === "vlog") && k !== "ad" && k !== "off" && !hid) { const rc = reelPics(D, tp).filter((p) => okPic(D, s, p) && !recent.has(p)); if (rc.length) cand = rc; }
  if (!cand.length) cand = pool;
  const out = { p: forced || cand[h("p") % cand.length], c: h("c") % 100000, tn: I.cc.tone };
  if (x) out.x = x;
  if (I.cc.face === "face" && k !== "ad" && k !== "off" && k !== "drift" && !hid && fmtK !== "reels" && fmtK !== "vlog" && h("me") % 100 < ME.rate) {  
    const me = mePick(s, tp, s.t, h, new Set((I.feed || []).slice(0, 8).map((f) => f.me).filter(Boolean))); if (me) { out.me = me; delete out.x; x = ""; }
  }
  if (x && LV_IG[x] && h("lv") % 100 < 75) { const lv = lvPick(s, x, s.t, h, new Set((I.feed || []).slice(0, 8).map((f) => f.lv).filter(Boolean))); if (lv) out.lv = lv; }  
  return out;
}

 
function fill(D, s, I, f, idx, tones) {
  if (f.p && D.pics?.[f.p]) return f;
  const c = hashStr(`${I.seed}:old:${f.t}:${f.g}:${f.k}:${f.fmt}:${f.col}:${f.hit ? 1 : 0}`) % 100000;  
  let tn = f.tn; if (!tn && tones) for (const [k, T] of Object.entries(tones)) if (T.col.some((x) => String(f.col || "").startsWith(x))) { tn = k; break; }
  tn = tn || I.cc?.tone || "film";
  let pool;
  if (f.k === "ad" || f.hid) pool = (D.ad || []).map((a) => a.p);
  else if (f.k === "off") pool = (D.off || []).map((o) => o.p);
  else pool = subjPics(D, IC_TOPIC[f.ic] || I.cc?.topic || "daily");
  pool = pool.filter((p) => okPic(D, s, p));
  return { ...f, p: pool[c % pool.length] || "daily_1", c, tn };
}

const fmtN = (n) => (n >= 10000 ? (n / 10000).toFixed(n >= 100000 ? 0 : 1) + "만" : Math.round(n).toLocaleString());
const sub = (t, v) => String(t || "").replace(/\{w\}/g, v.w || "").replace(/\{k\}/g, v.k || v.w || "");

 
export function view(s, I, f, idx = 0, opt = {}) {
  const D = DATA(); if (!D || !f) return null;
  const v = fill(D, s, I, f, idx, opt.tones), R = (t) => hashStr(v.c + ":" + v.p + ":" + t);  
  const tn = D.tone[v.tn] ? v.tn : "film", T = D.tone[tn], tp = topicOf(v.p), num = numOf(v.p);
  const isAd = v.k === "ad" && !v.hid, isHid = !!v.hid, isOff = v.k === "off" && !isHid;
  const gender = s.me?.gender === "M" ? "M" : "F";
  let cap = [], tags = [], subj = null, acc = "", typoW = "";
  if (isAd || isHid) {
    const A = (D.ad || []).find((a) => a.p === v.p) || D.ad[0];
    const L = tn === "bmov" ? A.b : A.l;
    if (isAd) cap = [(D.adHead?.[tn] || "#광고 ") + pickOf(L, R("al")), pickOf(A.l, R("al2") + 1)];
    else cap = [pickOf(D.hid, R("hd")), pickOf(A.l, R("al"))];
    if (cap[0] === cap[1]) cap.pop();
    tags = isAd ? ["협찬", A.w.replace(/\s/g, "")] : ["일상", "추천", "요즘템"];  
  } else if (isOff) {
    const O = (D.off || []).find((o) => o.p === v.p) || D.off[0];
    cap = tn === "black" ? [O.l[0]] : [...O.l];
    tags = ["일상", "기록"];
  } else {
    const RL = isReel(v.p) ? (D.reel?.[tp] || []).filter((x) => (x.r || []).includes(num)) : [];  
    const L = RL.length ? RL : tp === "brag" ? (D.brag || []).filter((x) => x.p === v.p) : (D.subj[tp] || []).filter((x) => (x.p || []).includes(num));  
    subj = pickOf(L.length ? L : D.subj[tp], R("s")) || { w: "", k: "", l: [""], b: [""], t: [] };
    if (v.itw && v.itg && GEN.ITEM_BRAG?.[v.itg]) { const B = GEN.ITEM_BRAG[v.itg], w = (x) => String(x).split("{w}").join(v.itw); subj = { w: v.itw, k: v.itw, l: (B.l || [""]).map(w), b: (B.b || B.l || [""]).map(w), t: B.t || [] }; }  
    const body = pickOf(tn === "bmov" ? subj.b : subj.l, R("l"));
    if (tn === "black") { cap = [sub(T.head[0], subj)]; const tl = pickOf(T.tail, R("tl")); if (tl) cap.push(tl); }
    else {
      cap = [sub(pickOf(T.head, R("hd")), subj), body];
      if (v.k === "drift") cap.unshift(pickOf(D.drift?.[tn], R("dr")));
      if (v.me && meOk(v.me) && D.meCap) { const k = v.me.slice(v.me.lastIndexOf("_") + 1); const co = company(s), okL = (L) => (L || []).filter((l) => co || !(D.meCap.coOnly || []).includes(l)); cap = [pickOf(okL(D.meCap[k]).length ? okL(D.meCap[k]) : okL(D.meCap.sf), R("mec"))];   if (tn !== "black" && R("met") % 100 < 50) cap.push(pickOf(D.meCap.tail, R("mel"))); tags = [...(D.meCap.tags?.[k] || [])]; }
      else if (v.lv && lvOk(v.lv) && D.lvCap) { const k = v.lv.slice(v.lv.lastIndexOf("_") + 1), y = s.fam?.marriedT != null ? Math.floor((v.t - s.fam.marriedT) / 12) : 0, LC = (D.lvCap[k] || D.lvCap.date).filter((q) => (!q.includes("{y}") || y >= 1) && !(s.fam?.nocer && /결혼식|식장|뷔페/.test(q))); cap = [String(pickOf(LC, R("lvc"))).replace("{y}", String(y))]; if (tn !== "black" && R("lvt") % 100 < 45) cap.push(pickOf(D.lvCap.tail, R("lvl"))); tags = [...(D.lvCap.tags?.[k] || [])]; }
      else if (v.x && D.gar?.[v.x]) { const G = D.gar[v.x]; cap.push(pickOf(v.x === "spouse" && gender === "M" ? G.lm || G.l : G.l, R("gl"))); }
      else {
        const mo = monthAt(s, v.t), ss = mo === 1 ? "m1" : mo === 12 ? "m12" : mo <= 2 ? "winter" : mo <= 5 ? "spring" : mo <= 8 ? "summer" : mo <= 11 ? "fall" : "winter";
        if (R("sea") % 100 < 16) cap.push(pickOf(D.season?.[ss], R("sl")));
        else if (R("age") % 100 < 8) { const a = ageAt(s, v.t); cap.push(pickOf(D.age?.[a >= 40 ? "40" : a >= 30 ? "30" : "20"], R("agl"))); }
      }
      const tl = pickOf(T.tail, R("tl")); if (tl && R("lx") % 100 < (tn === "lux" ? 50 : 70)) cap.push(tl);
    }
    if (!(v.lv && lvOk(v.lv) && D.lvCap) && !(v.me && meOk(v.me) && D.meCap)) tags = [...(subj.t || [])];
  }
   
  if (!isAd && !isHid) {
    const a = R("acc") % 100;
    if (a < 4) { for (const [from, to] of D.typo || []) { const i = cap.findIndex((l) => l && l.includes(from)); if (i >= 0) { cap[i] = cap[i].replace(from, to); typoW = to; acc = "typo"; break; } } }
    else if (a < 7 && !v.lv) { cap = [pickOf(D.dawn, R("dw"))]; acc = "dawn"; }  
    else if (a < 10) { cap.push(pickOf(D.nof, R("nf"))); acc = "nof"; }
  }
  cap = cap.filter(Boolean).map((x) => P5.sx(s, x));
   
  const isLv = !!(v.lv && lvOk(v.lv) && D.lvCap) || !!(v.me && meOk(v.me) && D.meCap);  
  const pool = [...tags, ...((isAd || isHid || isLv) ? [] : D.tag?.[tp] || []), ...(T.tag || [])].filter((x, i, a) => x && a.indexOf(x) === i);
  const want = tn === "black" ? 1 : tn === "lux" ? 2 : 3 + (R("tn") % 4);
  const sorted = pool.map((x, i) => [x, i < 2 ? -1 : hashStr(v.c + x) % 1000]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  tags = acc === "dawn" ? [] : sorted.slice(0, want);
   
  const u = (R("u") % 1000) / 1000, g = Math.max(0, f.g || 0);
  let likes = isAd || isHid ? Math.sqrt((I.f || 0) + 100) * 3 * (0.6 + 0.8 * u) : (g * 2.4 + 6) * (0.7 + 0.6 * u);
  if (f.hit) likes *= 1.6;
  if (tp === "brag") likes *= 1.25;  
  likes = Math.max(1, Math.round(likes));
  const cmts = Math.round(likes * (f.hit ? 0.09 : 0.03 + 0.03 * u)) + (R("cm") % 3);
  const saves = Math.round(likes * (f.fmt === "info" ? 0.3 : 0.08) * (0.7 + 0.6 * u));
  const vid = f.fmt === "reels" || f.fmt === "vlog";
  const views = vid ? Math.round(likes * (8 + 6 * u)) : 0;
  const dur = f.fmt === "reels" ? `0:${String(15 + (R("d") % 45)).padStart(2, "0")}` : f.fmt === "vlog" ? `${3 + (R("d") % 10)}:${String(R("d2") % 60).padStart(2, "0")}` : "";
  const flop = !f.hit && !isAd && !isHid && likes < 45 && R("flp") % 100 < 55;
   
  const C = D.cmt || {}, best = [], nick = (i) => { let k = R("n" + i) % D.nick.length; while (best.some((b) => b.u === D.nick[k])) k = (k + 1) % D.nick.length; return D.nick[k]; };
  const add = (pool2, extra = {}) => { const t = pickOf(pool2, R("c" + best.length)); if (t && !best.some((b) => b.t === t)) best.push({ u: nick(best.length), t, ...extra }); };
  if (acc) add(C[acc]);
  if (f.hit) add(C.hit);
  else if (flop) { best.push({ me: 1, t: pickOf(C.flop, R("fl")).replace("{n}", String(vid ? views : likes * 3 + (R("fn") % 9))).replace("{l}", String(likes)) }); if (R("mom") % 3 === 0) best.push({ u: "엄마", t: pickOf(C.mom, R("mm")).replace("{child}", gender === "M" ? "아들" : "딸") }); }
  if (isAd) add(C.ad); else if (isHid) add(C.hid);
  if (v.me && meOk(v.me)) add(/_(mirror|ootd|travel)$/.test(v.me) ? [...(C.me || []), ...(C.meFull || [])] : C.me);  
  if (v.x === "lover" || v.x === "spouse") add(C.lover); else if (v.x === "kid") add(C.kid); else if (v.x === "commute" || v.x === "ot") add(C.work); else if (v.x) add(C.job);
  if (tp === "brag") add(C.brag);  
  if (best.length < 2) add(R("tt") % 2 && C[tn] ? C[tn] : C[tp] || C.any);
  if (best.length < 2) add(C.any);
  for (const b of best) if (b.t && b.t.includes("{t}")) b.t = b.t.split("{t}").join(typoW || "오타");  
  if (!isAd && !acc && best.length >= 2 && !best[1].me && best[1].u !== "엄마" && R("hate") % 100 < 10) best[1] = { u: nick(7), t: pickOf(C.hate, R("ht")) };
  best.length = Math.min(best.length, 2);
  best.forEach((b, i) => { b.h = b.me ? 0 : 1 + Math.round(likes * (i ? 0.004 : 0.012) * (1 + (R("bh" + i) % 5))); });
  const resK = f.hit ? "hit" : flop ? "flop" : isOff ? "off" : v.k === "drift" ? "drift" : "on";
  return { p: v.p, src: v.it && (GEN.ITEM_IMG || []).includes(v.it) ? `img/item/${v.it}.webp`   : v.lv && lvOk(v.lv) ? `img/lv/${v.lv}.webp` : v.me && meOk(v.me) ? `img/me/${v.me}.webp` : `img/ig/${v.p}.webp`, lv: v.lv && lvOk(v.lv) ? v.lv : null, me: v.me && meOk(v.me) ? v.me : null, filt: acc === "nof" ? "none" : tn, tn, cap, tags, likes, cmts, saves, views, dur, vid, best, hit: !!f.hit, ad: isAd, hid: isHid, acc, res: pickOf(D.res?.[resK], R("res")), first: cap[0] || "" };
}
 
function monthAt(s, t) { const c0 = (((s.cal - 1 - s.t) % 12) + 12) % 12; return ((c0 + t) % 12) + 1; }
function ageAt(s, t) { const c0 = (((s.cal - 1 - s.t) % 12) + 12) % 12; return Math.floor((s.startAge ?? 27) + 1e-9) + Math.floor((c0 + t) / 12); }
export { fmtN };
