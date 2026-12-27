 
 
 
 
 
 
import { AB_REGIONS, CONCEPTS, NICHES, HOBBIES } from "./engine/defs.js";
import { IG_PLAT_ON, pkOf } from "./engine/insta_plat.js";  
import { poolKeys as mgpPool, isPhase as mgpIs } from "./engine/mg_phase.js";  

 
 
const pathOf = (s, job) => { const x = s?.wv?.[job]; if (!x) return null; if (job === "cs") return x.path === "b" ? "b" : null; return x.mode === "shift" ? x.path || "a" : null; };

 
 
 
export const CS_MG = {
  side: { newgrad: "doc", public: "doc", interview: "itv", career: "car" },
  games: { doc: ["cs", "cs3"], itv: ["cs4", "cs5", "cs2"], car: ["cs6"] },  
  all: ["cs3"],  
  allLv: 4,  
};
 
export function csSides(s) {
  const cs = s?.cs || {}, ns = (cs.niches && cs.niches.length ? cs.niches : [cs.niche]).filter(Boolean);
  let sides = [...new Set([cs.niche, ...ns].map((k) => CS_MG.side[k]).filter(Boolean))];
  if (!sides.length) sides = ["doc"];
  if (pathOf(s, "cs") === "b") sides = ["itv", ...sides.filter((x) => x !== "itv")];  
  const all = (sides.includes("doc") && sides.includes("itv")) || (cs.lv || 1) >= CS_MG.allLv;
  return { sides, all };
}
function csPool(s) {
  const { sides, all } = csSides(s), out = [];
  for (const k of sides) out.push(...CS_MG.games[k]);
  if (all) { out.push(...CS_MG.all); for (const k of ["doc", "itv"]) out.push(...CS_MG.games[k]); }  
  return [...new Set(out)];
}

 
 
export const IG_MG = { feed: "insta4", short: "insta3", live: "insta2", audio: "insta5", room: "insta4", letter: "insta5" };  
const IG_WORD = { feed: "인별그램", short: "쇼릴", live: "온에어", audio: "소곤", room: "룸인", letter: "레터함" };
const FIT = {
   
   
  insta(s) {
    const cc = s?.ins?.cc; if (!cc) return {};
    const F = {
      insta: cc.topic === "travel" ? 1 : cc.topic === "daily" ? 0 : -1,
      insta2: pathOf(s, "insta") === "a" ? 1 : 0,  
      insta3: cc.fmt === "reels" || cc.fmt === "vlog" ? 1 : 0,
    };
    if (!IG_PLAT_ON) return { ...F, insta4: -1, insta5: -1 };  
     
    F.insta4 = cc.fmt === "photo" ? 1 : 0; F.insta5 = cc.fmt === "info" ? 1 : 0;
    const at = s.ins?.pf?.at || 0, home = IG_MG[pkOf(at)];
    if (at >= 1) for (const k of ["insta2", "insta3", "insta4", "insta5"]) if (k !== home && !(F[k] > 0)) F[k] = -1;
    if (home) F[home] = 2;
    return F;
  },
   
  ucafe(s) {
    const st = s?.uc?.stores || []; if (!st.length) return {};
    return { ucafe: st.some((x) => x.cctv && x.night !== false) ? 1 : -1 };
  },
   
  vibe(s, arg) {
    const app = (s?.vibe?.apps || []).some((A) => A.st === "live" || A.st === "flop");  
    return { vibe3: !app ? -1 : arg === "app" || String(arg || "").startsWith("upd:") ? 1 : 0 };
  },
   
  chicken(s) {
    const p = pathOf(s, "chicken");
    return { chicken2: p === "a" ? -1 : p === "b" ? 1 : 0 };
  },
   
  airbnb(s, arg) {
    const us = s?.ab?.units || []; if (!us.length) return {};
    const pickU = us.filter((u) => u.id === arg), list = pickU.length ? pickU : us;
    const f = list.reduce((a, u) => a + (AB_REGIONS[u.rk]?.foreign ?? 0.5), 0) / list.length, many = f >= 0.5 || pathOf(s, "airbnb") === "b";  
    return many ? { airbnb: 1, airbnb3: 1 } : { airbnb2: 1 };
  },
   
  pr(s, arg) {
    const rs = (s?.pr?.rooms || []).filter((x) => x.status === "open"); if (!rs.length) return {};
    const rm = rs.find((x) => x.id === arg) || rs[0], c = CONCEPTS[rm.concept]; if (!c) return {};
    const quiet = c.noisy <= 0.15 || rm.concept === "kids";
    return quiet ? { pr3: -1, pr2: 1 } : {};
  },
   
  tarot(s) { return s?.tarot?.room && s.tarot.room !== "none" ? { tarot2: 1 } : {}; },
};

export function mgPool(s, job, keys, arg) {
  keys = mgpPool(s, job, (keys || []).slice(), arg);  
  if (!s || !keys.length) return keys;
  try {
    if (job === "cs") { const p = csPool(s).filter((k) => keys.includes(k)); return p.length ? [...p, ...keys.filter((k) => mgpIs(k) && !p.includes(k))  ] : keys; }
    const f = FIT[job] ? FIT[job](s, arg) || {} : {};
    const ok = keys.filter((k) => (f[k] || 0) >= 0);
    if (!ok.length) return keys;
    return ok.map((k, i) => [k, i]).sort((a, b) => (f[b[0]] || 0) - (f[a[0]] || 0) || a[1] - b[1]).map((x) => x[0]);
  } catch (e) { return keys; }
}
export function mgChoose(s, job, keys, plays = 0, arg) {
  let pool = mgPool(s, job, keys, arg);
  if (s) { const used = s.mgYr === s.year ? s.mgK || [] : []; pool = pool.filter((k) => !used.includes(k)); }  
  if (!pool.length) return undefined;
  if (!s) return pool[plays % pool.length];
  const c = s.mgC || {};
  let best = pool[0];
  for (const k of pool) if ((c[k] || 0) < (c[best] || 0)) best = k;
  return best;
}

 
export function mgSkillStat(s, job, stat) {
  try { if (job === "cs") return NICHES[s?.cs?.niche]?.stat || stat; } catch (e) {}
  return stat;
}

 
const WN_GENRE = { hyun: "reg", rofan: "rof", murim: "mur" };  
export function mgCtx(s, job) {
  try {
    if (job === "webnovel") { const g = WN_GENRE[s?.webnovel?.work?.g]; return g ? { genre: g } : {}; }
    if (job === "tutoring") { const T = s?.tutoring, nm = [...(T?.studs || []).filter((x) => !x.grp && x.nm).map((x) => x.nm), ...(T?.bk?.L || []).slice(-6).map((x) => x.nm)]; return nm.length ? { names: [...new Set(nm)] } : {}; }  
    if (job === "cs") { const { sides, all } = csSides(s); return { side: sides[0], all }; }
    if (job === "insta") { const k = pkOf(s?.ins?.pf?.at || 0); return IG_PLAT_ON ? { plat: k, topic: s?.ins?.cc?.topic, word: IG_WORD[k] } : {}; }  
    if (job === "pioneer") { const g = s?.pioneer?.groups?.[0]; return g?.hb ? { hb: g.old ? null : g.hb, old: g.old ? 1 : 0, hn: g.old ? HOBBIES[g.hb]?.n || "" : "", nm: g.nm || "", w: g.way?.w, m: g.way?.m } : {}; }  
  } catch (e) {}
  return {};
}
