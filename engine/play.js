 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import * as GU from "./jobs/guest.js";
import * as SJ from "./sj.js";
import { h01 } from "./fun4.js";
import { applyEff, jo } from "./core.js";

export const PL = { gap: 4, gapBusy: 8, gap2: 6, w0: 100, w1: 160, len: 6 };  
const K = ["hp", "mental", "stat", "eye", "family"];
const lose = (o, f, r, min = 0) => { const n = Math.max(0, Math.round((o[f] || 0) * r)); if (n > 0 && o[f] - n >= min) { o[f] -= n; return n; } return 0; };
const CFG = {  
  ucafe: { bg: "ucafe", first: /^uc_(check|promo)$/, hit: { star: -0.12, buzz: -20 }, mo: { buzz: -4, cash: -6 }, ret: { buzz: 30 } },
  chicken: { bg: "ch_deliv", pbg: "street", first: /^ch_(shift|market)$/, hit: { star: -0.12, buzz: -20 }, mo: { buzz: -4, cash: -8 }, ret: { buzz: 30 } },
  vibe: { need: (s) => (s.vibe?.apps || []).reduce((a, x) => a + (x.users || 0), 0) >= 9, yr: "rep", can: (s) => (s.vibe?.apps || []).some((x) => (x.users || 0) >= 3), bg: "home", first: /^vb_build$/, hit: { rep: -5 }, mo: { rep: -1 }, ret: { rep: 4 }, back: (s, n) => { const a = (s.vibe?.apps || []).filter((x) => (x.users || 0) >= 1).sort((x, y) => y.users - x.users)[0]; if (!a) return ""; a.users += n; return `돌아온 사람 ${n}명`; }, fix: (s, W) => { let n = 0; for (const a of s.vibe?.apps || []) n += lose(a, "users", 0.33); W.n = n; return n ? `떠난 사람 ${n}명` : ""; } },
  tutoring: { need: (s) => (s.tutoring?.studs || []).filter((x) => !x.grp).length >= 4, yr: "sat", bg: "online", first: /^tu_(class|make)$/, hit: { par: -8, sat: -6 }, mo: { par: -2 }, ret: { par: 8, sat: 4 }, fix: (s) => { const L = s.tutoring?.studs || []; let n = 0; for (let k = L.length - 1; k >= 0 && n < 2 && L.length > 2; k--) if (!L[k].grp) { L.splice(k, 1); n++; }   return n ? `떠난 학생 ${n}명` : ""; } },
  club: { need: (s) => (s.club?.members || 0) >= 8, yr: "sat", bg: "cafe", first: /^cl_host$/, m0: 72, hit: { sat: -8 }, mo: { sat: -2 }, fix: (s, W) => { const n = W.n = lose(s.club || {}, "members", 0.5, 3); return n ? `떠난 회원 ${n}명` : ""; } },
  pioneer: { need: (s) => (s.pioneer?.groups?.[0]?.fans || 0) >= 8, yr: "fame", bg: "studio", first: /^pn_(meet|class)$/, m0: 72, hit: { fame: -4 }, mo: { fame: -1 }, ret: { fame: 3 }, back: (s, n) => { const g = s.pioneer?.groups?.[0]; if (!g) return ""; g.fans = (g.fans || 0) + n; return `돌아온 회원 ${n}명`; }, fix: (s, W) => { let n = 0; for (const g of s.pioneer?.groups || []) n += lose(g, "fans", 0.4, 3); W.n = n; return n ? `떠난 회원 ${n}명` : ""; } },
};
const ENVX = typeof process !== "undefined" ? process.env || {} : {}; if (ENVX.PLX) Object.assign(PL, JSON.parse(ENVX.PLX));  
const T = (j) => GEN.PLAY?.[j] || null, O = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
const box = (s, j) => { const a = (s.pl = O(s.pl)), B = (a[j] = O(a[j])); B.h = O(B.h); B.v = O(B.v); return B; };
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:pl:${k}`);
export const mon = (s, j) => { const t = Math.min(s.pl?.[j]?.t0 ?? s.t, SJ.backT0?.(s, j) ?? s.t); return s.t - t; };
const live = (s, j) => !!s.sj?.active?.includes(j) && !!GU.jobOf(j)?.ok(s), playOn = (j) => (D.PLAY_JOBS || []).includes(j) && !!T(j)?.one, woundOn = (j) => (D.WOUND_JOBS || []).includes(j) && !!T(j)?.wound;
const busy = (s) => s.age >= 39 && s.age < 43;
const fill = (s, j, t) => { const w = GU.jobOf(j).where(s, "pl" + s.t); return String(t || "").replace(/\{(취미|매장|동네)(?::([^/{}]+)\/([^{}]+))?\}/g, (_, k, a, b) => (a ? jo(w, a, b) : w)); };
const eff = (e) => { const o = {}; for (const k of K) if (e?.[k]) o[k] = e[k]; return o; };
const rest = (e) => { const o = { ...(e || {}) }; for (const k of K) delete o[k]; return o; };
const find = (j, id) => { const X = T(j); return [...X.one, ...(X.two || []), ...Object.values(X.own || {}).flat()].find((x) => x.id === id); };
export const tally = (s, j) => { const X = T(j), B = s.pl?.[j]; if (!X || !B) return ""; return Object.keys(X.ax).map((a) => `${X.ax[a].n} ${B.v?.[a] || 0}`).join(" · "); };
export const nameOf = (s, j) => { const a = s.pl?.[j]?.nm; return a ? T(j)?.nm?.[a]?.t || "" : ""; };
const mk = (s, j, x, f, lead) => ({ kind: "event", tag: `${GU.jobOf(j).tag}${f.k === "play" ? ` · ${T(j).name}` : ""}`, title: fill(s, j, x.t), text: [lead, x.x].filter(Boolean).map((t) => fill(s, j, t)).join("\n\n") + (f.k === "play" ? `\n\n여태 고른 것: ${tally(s, j)}` : ""), bg: x.bg || (f.k === "play" && CFG[j].pbg) || CFG[j].bg, view: x.bg || (f.k === "play" && CFG[j].pbg) || CFG[j].bg, id: `pl_${f.id}`, onChoose: "play", stem: "sj", pace: "keep", _nofold: true, noKin: 1, noLead: true, pl: { j, ...f },
  choices: x.c.map((c) => ({ t: fill(s, j, c.t), ...(c.sub ? { sub: fill(s, j, c.sub) } : {}), eff: eff(c.e), text: fill(s, j, c.r) })) });
const mix = (s, x) => { const p = x.c.map((_, i) => i).sort((a, b) => hs(s, `${x.id}${a}`) - hs(s, `${x.id}${b}`)); return { ...x, c: p.map((i) => x.c[i]), p }; };
function next(s, j) {
  const X = T(j), B = box(s, j), m = mon(s, j), C = CFG[j]; if (m < (C.m0 ?? 96) || (C.can && !C.can(s))) return null;  
  const lead = B.n ? find(j, B.n[0])?.c[B.n[1]]?.n : "", big = m >= 156, sum = Object.values(B.v).reduce((a, b) => a + b, 0);
  if (s.t - (B.l ?? -99) < (big ? PL.gap2 : busy(s) ? PL.gapBusy : PL.gap)) return null;
  if (big && !B.nm && sum >= 4 && X.nm) { const a = Object.keys(X.ax).sort((p, q) => (B.v[q] || 0) - (B.v[p] || 0) || hs(s, "nm" + p) - hs(s, "nm" + q))[0]; return mk(s, j, X.nm[a], { k: "name", id: "nm_" + a, a }, lead); }
  const L = (B.nm ? [...(X.own?.[B.nm] || []), ...(X.two || [])] : X.one).filter((x) => B.h[x.id] == null); if (!L.length) return null;
  const x = mix(s, L.sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]); return mk(s, j, x, { k: "play", id: x.id, p: x.p }, lead);
}
 
export function after(s, id, res) {
  if (res.scene || s.pending || s.over) return;
  for (const j of Object.keys(CFG)) { if (!CFG[j].first.test(id) || !playOn(j) || !live(s, j)) continue; const sc = next(s, j); if (sc) { const B = box(s, j); B.l = s.t; if (sc.pl.k === "play") B.h[sc.pl.id] = s.t; res.scene = sc; return; } }
}
 
export function month(s, j, notes, scenes) {
  if (!CFG[j] || !live(s, j)) return; if (!playOn(j) && !woundOn(j)) return;
  const X = T(j), B = box(s, j), tag = GU.jobOf(j).tag; B.t0 ??= s.t;
  if (playOn(j) && B.nm && s.cal === 1) { const L = X.year?.[B.nm] || []; if (L.length) { const o = []; GU.give(s, j, { [CFG[j].yr || "buzz"]: 2 }, o); notes.push(`${tag}: ${fill(s, j, L[s.year % L.length])}${o.length ? ` (${o.join(" · ")})` : ""}`); } }
  if (!woundOn(j)) return; const W = B.w, m = mon(s, j);
  if (!W) { if ((CFG[j].need?.(s) ?? true) && m >= PL.w0 && (m < PL.w1 || s.age >= 43.5) && (s.age < 38.4 || s.age >= 43.5) && s.cal !== 11 && s.cal !== 12 && !scenes.length && hs(s, "w" + j + s.t) < 0.25) { B.w = { t: s.t, c: -1, k: 0 }; scenes.push(mk(s, j, X.wound, { k: "wound", id: X.wound.id })); } return; }
  if (W.d || W.c < 0) return; W.k = s.t - W.t;
  if (W.k >= PL.len) { if (scenes.length > 1) return; W.d = 1; scenes.push(mk(s, j, X.wound.back[W.c], { k: "back", id: "wb" + W.c, c: W.c })); return; }
  const l = X.wound.mo[W.k - 1]; if (!l) return; const o = [], e = CFG[j].mo; GU.give(s, j, W.c === 0 ? Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v === -1 ? (W.k % 2 ? 0 : -1) : Math.round(v * 0.6)]).filter(([, v]) => v)) : e, o);   notes.push(`${tag}: ${fill(s, j, l)}${o.length ? ` (${o.join(" · ")})` : ""}`);
}
 
export function choose(s, i, sc) {
  const f = sc?.pl; if (!f || !T(f.j) || !live(s, f.j)) return []; const j = f.j, X = T(j), B = box(s, j), out = [];
  if (f.k === "play") { const k = f.p?.[i] ?? i, c = find(j, f.id)?.c[k]; if (!c) return out; B.v[c.a] = (B.v[c.a] || 0) + 1; B.n = [f.id, k]; GU.give(s, j, rest(c.e), out); out.push(`${T(j).name}: ${X.ax[c.a].n} ${B.v[c.a]}번째`); return out; }
  if (f.k === "name") { B.nm = f.a; B.n = null; GU.give(s, j, rest(X.nm[f.a].c[i]?.e), out); out.push(`새 이름: ${X.nm[f.a].t}`); return out; }
  if (f.k === "wound") { const W = (B.w ||= { t: s.t, k: 0 }); W.c = i; if (s.t - W.t > 1) W.t = s.t - 1;   const l = CFG[j].fix?.(s, W); if (l) out.push(l); GU.give(s, j, CFG[j].hit, out); if (i === 0) out.push(...applyEff(s, { hp: -6 })); out.push("여섯 달은 간다"); return out; }
  if (f.k === "back") { const e = rest(X.wound.back[f.c]?.c[i]?.e);   const k = f.c === 0 ? 1 : 0.75, W = B.w || {}, n = Math.round((+W.n || 0) * 0.8 * k), l = n > 0 && CFG[j].back?.(s, n); if (l) out.push(l); for (const [a, v] of Object.entries(CFG[j].ret || {})) e[a] = (e[a] || 0) + Math.round(v * k); GU.give(s, j, e, out); return out; }
  return out;
}
export const stale = (s, sc) => { const f = sc?.pl; return !!f && (!live(s, f.j) || !(f.k === "wound" || f.k === "back" ? woundOn(f.j) : playOn(f.j))); };
export const wounded = (s, j) => { const W = s.pl?.[j]?.w; return W && !W.d && W.c >= 0 ? Math.max(1, PL.len - (s.t - W.t)) : 0; };  
export function boardLine(s, j) {  
  const X = T(j), B = s.pl?.[j], L = []; if (!X || !B || !s.sj?.active?.includes(j)) return null; const w = woundOn(j) ? wounded(s, j) : 0;
  if (playOn(j) && Object.keys(B.v || {}).length) L.push([`${X.name}${nameOf(s, j) ? ` · ${nameOf(s, j)}` : ""}`, tally(s, j)]); if (w) L.push([X.wound.t, `흠이 남았다. ${w}달 더 간다.`]); return L.length ? L : null;
}
export function demo(s, j, k, id) {  
  const X = T(j), B = box(s, j), X0 = Object.keys(X.ax || {}); if (k === "wound") { B.w = { t: s.t, c: -1, k: 0 }; return mk(s, j, X.wound, { k, id: X.wound.id }); } if (k === "back") { const c = +(id || 0); B.w = { t: s.t - 6, c, k: 6, d: 1 }; return mk(s, j, X.wound.back[c], { k, id: "wb" + c, c }); }
  if (k === "name") { const a = X.nm[id] ? id : X0[0]; B.v[a] = 6; return mk(s, j, X.nm[a], { k, id: "nm_" + a, a }); } const x = find(j, id) || X.one[0], y = X.one.find((z) => z.id !== x.id); return mk(s, j, mix(s, x), { k: "play", id: x.id, p: mix(s, x).p }, y.c[0].n);
}
export const first = (j, id) => !!CFG[j]?.first.test(id);  
