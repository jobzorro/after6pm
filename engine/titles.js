 
 
 
 
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";

 
export function josa(w, a, b) { const c = String(w || "").charCodeAt(String(w || "").length - 1); const has = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0; return w + (has ? a : b); }
const T = () => GEN.FINALE?.titles || { mods: {}, nouns: {}, feats: {}, rar: [] };

 
export function all() {
  const t = T(), out = [], SJ = D.SIDEJOBS || {};
  for (const [j, L] of Object.entries(t.mods || {})) L.forEach((n, i) => out.push({ id: `m_${j}_${i + 1}`, kind: "mod", name: n, rar: j === "co" ? 1 : i + 1, job: j, hint: j === "co" ? "투잡 없이 회사만 다니면" : String((t.modHint || [])[i] || "").replace("{j을}", josa(SJ[j]?.n || j, "을", "를")).replace("{j}", (SJ[j]?.n || j)) }));
  for (const [k, v] of Object.entries(t.nouns || {})) out.push({ id: k, kind: "noun", name: v[0], rar: v[1], hint: v[2] });
  for (const [k, v] of Object.entries(t.feats || {})) out.push({ id: k, kind: "feat", name: v[0], rar: v[1], hint: v[2] });
  return out;
}
 
export const shown = (got) => all().filter((x) => { if (!x.job || x.job === "co" || got?.[x.id]) return true; return x.job === "pioneer" && D.CLUB1_ON ? [1, 2, 3].some((i) => got?.[`m_pioneer_${i}`]) : D.openJob(x.job); });
let IDX = null;
export const byId = (id) => { if (!IDX) IDX = Object.fromEntries(all().map((x) => [x.id, x])); return IDX[id] || null; };
export const rarName = (r) => (T().rar || [])[r] || "";

 
 
 
export function award(c) {
  const S = c.S, got = [], mods = T().mods || {};
  const add = (id) => { if (byId(id) && !got.includes(id)) got.push(id); };
   
  let mainMod = null;
  const goodOf = (j) => c.jobEnds.filter((e) => e.job === j && e.kind !== "bad");
  const ordered = [...c.jobs].sort((a, b) => goodOf(b).length - goodOf(a).length);  
  for (const j of ordered) {
    if (!mods[j]) continue;
    const allGood = (c.goodEndsOf(j) || []);
    const tier = goodOf(j).length ? (allGood.length && allGood.every((k) => c.seenEnds.has(k)) ? 3 : 2) : 1;
    const id = `m_${j}_${tier}`; for (let t = 1; t < tier; t++) add(`m_${j}_${t}`);   add(id); if (!mainMod) mainMod = id;
  }
  if (!mainMod) { mainMod = "m_co_1"; add(mainMod); }
   
  const ENDS = GEN.FINALE?.ends || [];
  for (const k of c.ends) { const e = ENDS.find((x) => x.k === k); if (e?.noun) add(e.noun); }
  const mainNoun = ENDS.find((x) => x.k === c.mainEnd)?.noun || null;
   
  const f = S.fireAt || 0, good = c.jobEnds.filter((e) => e.kind !== "bad").length, kids = (S.fam?.kids || []).length;
  const wedY = S.fam?.spouse && S.fam.marriedT != null ? (S.t - S.fam.marriedT) / 12 : 0;
  const wedAge = S.fam?.marriedT != null ? (S.startAge || 27) + S.fam.marriedT / 12 : 99;
  const rel = Object.keys(S.rel || {}).length, active = (S.sj?.active || []).length;
  const F = {
    f_legend: f && f < 40 && good >= 2, f_all14: c.playable.every((j) => c.played.has(j)), f_allend: c.endCount >= c.allEnds,
    f_hardlegend: f && f < 40 && S.ng?.hard, f_100: c.nw >= 1000000, f_comeback: f && c.prevRun?.kind === "over" && c.prevRun?.over === "bankrupt",
    f_three: active >= 3 && !S.over, f_hidden: c.hid > 0, f_long: wedY >= 15, f_35: f && f < 35, f_rel100: rel >= 100, f_album150: c.album >= 150,
    f_ends3: good >= 3, f_exec: (S.co?.rank || 0) >= 5 && good >= 1, f_g45: c.g45 > 0, f_run5: c.n >= 5,
    f_first: f && c.n === 1, f_nodebt: !S.over && !(S.loans || []).length && !(S.house?.loan > 0), f_30: c.nw >= 300000, f_kids3: kids >= 3,
    f_house: S.house?.type === "own" && !(S.loans || []).length && !S.over, f_two: active >= 2 && !S.over, f_loyal: !S.co?.quit && !S.co?.fired && !(S.co?.mvN > 0) && !S.over && (S.t || 0) >= 23 * 12, f_move2: (S.co?.mvN || 0) >= 2,
    f_hall3: (c.hallN || 0) >= 10 && c.hallRank >= 1 && c.hallRank <= 3,   f_wed30: wedAge < 30,
    f_done1: true, f_jobend1: c.jobEnds.length >= 1, f_wed: !!S.fam?.spouse || S.fam?.marriedT != null, f_10: c.nw >= 100000, f_rel25: rel >= 25,
    f_full1: c.full, f_album50: c.album >= 50, f_move1: (S.co?.mvN || 0) >= 1, f_run3: c.n >= 3, f_home1: S.house?.type === "own",
  };
  const feats = Object.keys(F).filter((k) => F[k] && byId(k));
  feats.forEach(add);
   
  const mainFeat = [...feats].sort((a, b) => byId(b).rar - byId(a).rar)[0] || null;
  return { got, mainMod, mainNoun, feats, mainFeat };
}

 
export function record(m, a, run) {
  const tt = (m.titles = m.titles || { got: {}, eq: {} }); tt.got = tt.got || {}; tt.eq = tt.eq || {};
  const fresh = [];
  for (const id of a.got) { const g = tt.got[id]; if (g) g.n = Math.min(99, (g.n || 1) + 1); else { tt.got[id] = { n: 1, t0: Date.now(), run }; fresh.push(id); } }
  if (!tt.eq.manual || !tt.eq.mod) { tt.eq.mod = a.mainMod; tt.eq.noun = a.mainNoun || tt.eq.noun || null; if (a.mainFeat) tt.eq.feat = a.mainFeat; }
  tt.last = { ...a, fresh, run, t: Date.now() };
  return tt.last;
}
 
export function merge(dst, src) {
  if (!src?.got) return false; let ch = false;
  dst.got = dst.got || {}; dst.eq = dst.eq || {};
  for (const [id, g] of Object.entries(src.got)) { const d = dst.got[id]; if (!d) { dst.got[id] = { ...g }; ch = true; } else if ((g.n || 1) > (d.n || 1)) { d.n = g.n; ch = true; } }
  if (!dst.eq.mod && src.eq?.mod) { dst.eq = { ...src.eq }; ch = true; }
  return ch;
}
export const stars = (n) => "★".repeat(Math.min(5, n || 1));
export const tier = (n) => ((n || 1) >= 5 ? "gold" : (n || 1) >= 3 ? "silver" : "");  
export function text(eq) { const m = byId(eq?.mod), n = byId(eq?.noun); return [m?.name, n?.name].filter(Boolean).join(" "); }
 
export function sets(m) {
  const got = m?.titles?.got || {}, A = all(), out = [];
  const jobs = [...new Set(shown(got).filter((x) => x.kind === "mod" && x.job !== "co").map((x) => x.job))];
  const doneJobs = jobs.filter((j) => [1, 2, 3].every((i) => got[`m_${j}_${i}`]));
  out.push({ id: "s_job", have: doneJobs.length, need: jobs.length, jobs: doneJobs });
  const nouns = A.filter((x) => x.kind === "noun"); out.push({ id: "s_noun", have: nouns.filter((x) => got[x.id]).length, need: nouns.length });
  const leg = A.filter((x) => x.kind === "feat" && x.rar === 4); out.push({ id: "s_legend", have: leg.filter((x) => got[x.id]).length, need: leg.length });
  return out;
}
