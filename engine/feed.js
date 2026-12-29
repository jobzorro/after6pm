 
 
 
import { CHAR, addAff, charAge } from "./core.js"; import * as GEN from "../gen/data.js"; import { hashStr } from "./rng.js"; import * as SAY from "./say.js"; import * as LOVE from "./love.js"; import * as PTK from "./ptalk.js"; import * as HL from "./heroine.js"; import * as WL from "./wedline.js";
const DT = () => GEN.PFEED || {}, N = 6, KEEP = 280, NEAR = 60;  
const hn = (s, ...k) => { let h = hashStr(`${s.seed}|pf|${k.join("|")}`); h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); return (h ^ (h >>> 16)) >>> 0; };
const shuf = (s, L, ...k) => L.map((x, i) => [hn(s, ...k, i), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
 
export function okC(s, c) {
  if (!c) return true; if (c.mo && !c.mo.includes(s.cal)) return false; const K = s.fam?.kids || [], out = !!(s.co?.quit || s.co?.fired || s.co?.retired);
  if (c.kid && !K.some((k) => { const a = Math.floor((s.t - k.born) / 12); return a >= c.kid[0] && a <= c.kid[1]; })) return false;
  if (c.nokid && K.length) return false; if (c.sp && (!s.fam?.spouse || HL.isAway(s, s.fam.spouse))) return false;   if (c.rk != null && (s.co?.rank ?? 0) > c.rk) return false; if (c.emp && out) return false; if (c.age && !(s.age >= c.age[0] && s.age < c.age[1])) return false; return true;
}
const crewOf = (id) => (DT().crew?.[id] || []).map((p, i) => ({ ...p, id: `${id}_${i}` }));  
export const find = (id) => { const m = /^(s\d+)_(\d+)$/.exec(id); return (m ? crewOf(m[1])[+m[2]] : (DT().posts || []).find((p) => p.id === id)) || null; };
const okP = (s, id, c) => { if (!c) return true; const { age, solo, ...o } = c; if (solo && (s.rel?.[id]?.spouse || s.rel?.[id]?.lover)) return false; if (age) { const a = charAge(s, CHAR[id]); if (!(a >= age[0] && a < age[1])) return false; } return okC(s, o); };  
const whoOk = (s, id) => { const x = s.rel?.[id]; return !!(CHAR[id] && x && x.gone == null && !x.lost && x.exT == null && !CHAR[id].deceased && !WL.cutOf(s, id)); };  
export function list(s) {
  const F = DT(); if (!F.posts?.length) return []; if (s.pf?.t === s.t && Array.isArray(s.pf.L)) return s.pf.L.filter((q) => CHAR[q[0]] && find(q[1]));
  const seen = Array.isArray(s.pf?.seen) ? s.pf.seen : [], used = new Set(seen), late = new Set(seen.slice(-NEAR)), L = [], pics = new Set(), LK = (p) => [].concat(p.like || []);
  const put = (id, P) => { const c0 = P.filter((p) => !late.has(p.id) && !pics.has(p.p) && okP(s, id, p.c)), c1 = c0.filter((p) => !used.has(p.id)), c = c1.length ? c1 : c0; if (!c.length) return false; const like = c.filter((p) => LK(p).some((k) => (CHAR[id].likes || []).includes(k))), pool = like.length && hn(s, "lk", id, s.t) % 100 < 75 ? like : c, p = pool[hn(s, "p", id, s.t) % pool.length]; used.add(p.id); late.add(p.id); if (p.p) pics.add(p.p); L.push([id, p.id]); return true; };
  const crew = F.crew || {}, cr = shuf(s, Object.keys(crew).filter((id) => CHAR[id] && (!s.rel?.[id] || whoOk(s, id))), "cr", s.t), near = Object.keys(s.rel || {}).filter((id) => whoOk(s, id) && !crew[id] && (s.rel[id].aff || 0) >= 10);
  near.sort((a, b) => (hn(s, "w", b, s.t) % 60) + (s.rel[b].aff || 0) - (hn(s, "w", a, s.t) % 60) - (s.rel[a].aff || 0));  
  const nf = Math.min(near.length, N - 2); for (const id of near) { if (L.length >= nf) break; put(id, F.posts); }
  for (const id of cr) { if (L.length >= N) break; put(id, crewOf(id)); }
  s.pf = { t: s.t, L: shuf(s, L, "o", s.t), seen: [...seen, ...L.map((q) => q[1])].slice(-KEEP) }; return s.pf.L;
}
export const liked = (s, i) => !!(s.pf?.h || []).includes(i);
export function heart(s, i) { if (!list(s)[i]) return false; const h = (s.pf.h = s.pf.h || []); if (h.includes(i)) h.splice(h.indexOf(i), 1); else h.push(i); return h.includes(i); }
export const canCm = (s) => s.pf?.cmT !== s.t || s.pf?.cm == null;
const isBan = (s, id) => { const x = s.rel?.[id]; return x && (x.lover || x.spouse) ? !LOVE.jonOf(id, s) : !PTK.isJon(HL.cur(s, id, "hello") || CHAR[id].lines?.hello || "요."); };
export function comment(s, i) {  
  const q = list(s)[i]; if (!q || !canCm(s)) return null; const [id, pid] = q, p = find(pid), F = DT(), ban = isBan(s, id), x = s.rel?.[id], love = !!(x?.lover || x?.spouse), mb = ban && (love || charAge(s, CHAR[id]) - s.age <= 2)  , my = love ? SAY.fresh(s, "pfrl", F.replyL?.[ban ? "ban" : "yo"]) : SAY.fresh(s, mb ? "pfrb" : "pfr", mb ? F.replyB : F.reply), re = love ? SAY.fresh(s, "pfbl", F.back?.[ban ? "loveBan" : "loveYo"]) : SAY.fresh(s, "pfb", F.back?.[ban ? "ban" : "yo"]);
  s.pf.cm = i; s.pf.cmT = s.t; s.pf.my = my; s.pf.re = re; const g = s.rel?.[id] ? addAff(s, id, 1) : 0; return { id, p, my, re, g };
}
 
const KEEP_RE = { work_hard: /^해외 법인/, office_chat: /^"옆 팀 누구는/, co_lunch: /^(?!구내식당)/ };  
export function dress(s, id, res) {
  const A = GEN.ACT_MORE?.[id]; if (!A || !res || res.pic || !res.msg || KEEP_RE[id]?.test(res.msg) || (id === "company_dinner" && hn(s, "cd", s.t) % 2) || (res.lines || []).some((l) => /돈이 모자|관심/.test(l))) return;
  if (res.scene && /^(overtime|company_dinner|visit_parents)$/.test(id)) { res.msg = ""; return; }  
  const pa = !/빈 본가/.test(res.msg), ok = (x) => okC(s, x.c) && (x.c?.pa === undefined || !!x.c.pa === pa), P = res.scene ? [] : (A.pic || []).filter(ok)  , W = (A.say || []).filter(ok);
  const old = res.msg, nw = P.length && (!W.length || hn(s, "ap", id, s.t, s.hp | 0) % 100 < 65);
  if (nw) { const p = SAY.fresh(s, "ap:" + id, P.map((q) => q.p)), l = SAY.fresh(s, `al:${id}:${p}`, P.filter((q) => q.p === p).flatMap((q) => [].concat(q.l))); if (!l) return; res.pic = p; res.msg = l; }
  else if (W.length) { const l = SAY.fresh(s, "aw:" + id, W.map((q) => q.l)); if (l) res.msg = l; }
  if (id === "house_tour" && res.msg !== old) (res.lines = res.lines || []).unshift(old);  
}
