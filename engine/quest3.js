 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import * as GU from "./jobs/guest.js";
import * as SJ from "./sj.js";
import * as JF from "./jobfun.js";
import { h01 } from "./fun4.js";
import { won, addMoney, applyEff, jo } from "./core.js";
export const on = () => !!D.QUEST3_ON;
export const JOB = {
  cs: { bg: "consult", stat: ["talk", "write"], act: { work: { re: /^cs_(work|c2up|focus|group|friend)$/, n: 6, lab: "상담" }, post: { re: /^cs_(blog|insta|kakao|youtube|kmong|soomgo|flyer)$/, n: 5, lab: "글" } },
    give: { name: [{ rev: 5, lead: 2 }, { rev: 2, lead: 1 }, { rev: -2 }], cash: [{ rev: 2 }, { rev: 1 }, {}], calm: [{ lead: 3, mental: 8 }, { lead: 2, mental: 4 }, { mental: -2 }] } },
  airbnb: { bg: "airbnb", stat: ["sense", "hands"], act: { room: { re: /^ab_(clean|host|photo|reply)$/, n: 7, lab: "방 돌보기" } },
    give: { name: [{ star: 0.06, buzz: 8 }, { star: 0.03, buzz: 4 }, { star: -0.03 }], cash: [{ star: 0.02 }, {}, {}], calm: [{ nb: 12, mental: 8 }, { nb: 6, mental: 4 }, { mental: -2 }] } },
};
 
export const Q3 = { cut: { name: 0.08, cash: 0.15, calm: 0.05 }, up: { name: [[0.1, 8], [0.05, 6], [-0.05, 4]], calm: [[0.03, 12], [0.02, 8], null] }, lump: [0.9, 0.45, 0.1], big: 0.8, ok: 0.52, from: 12, y4: 36, y10: 72, max: 2 };  
if (typeof process !== "undefined" && process.env?.Q3X) Object.assign(Q3, JSON.parse(process.env.Q3X));  
const T = (j) => GEN.QUEST3?.[j] || {}, rows = (j) => T(j).q || [];
const box = (s, j) => { const a = (s.q3 && typeof s.q3 === "object" ? s.q3 : (s.q3 = {})), b = (a[j] ||= {}); b.u ||= {}; b.l ||= []; if (!Array.isArray(b.sn)) b.sn = []; if (!Array.isArray(b.up)) b.up = []; return b; };
const top = (L, k) => (L || []).filter((u) => u.r * k > 0).sort((a, c) => (c.r - a.r) * k || c.m - a.m)[0] || null;
const need = (s, j, o, A) => o?.a || (A.lab === "상담" ? Math.max(4, Math.min(A.n, 4 + Math.floor((mon(s, j) - 13) / 12))) : A.n);  
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:q3:${k}`);
const find = (j, id) => rows(j).find((x) => x.id === id) || null;
const has = (s, j) => !!JOB[j] && !!s.sj?.active?.includes(j);
const live = (s, j) => { const o = s.q3?.[j]?.o; return on() && has(s, j) && o && s.t - o.t <= 3 ? o : null; };
const base = (s, j) => { const [ic, ec] = GU.jobOf(j).inc; return Math.max(0, (s.month?.inc?.[ic] || 0) - (s.month?.exp?.[ec] || 0)); };  
const fill = (s, j, t, o) => { const w = o?.w || "우리 방"; return String(t || "").replace(/\{방(?::([^/{}]+)\/([^{}]+))?\}/g, (_, a, b) => (a ? jo(w, a, b) : w)); };
const room = (s, j) => (j === "airbnb" ? GU.jobOf(j).where(s, "q3" + s.t) : null);
const mk = (s, j, title, text, choices, q3, extra) => ({ kind: "event", tag: "석 달의 일", title, text, bg: JOB[j].bg, view: JOB[j].bg, id: `q3_${q3.ph}_${q3.id || "pick"}`, onChoose: "q3", stem: "sj", now: 1, _nofold: true, noKin: 1, noLead: true, q3: { j, ...q3 }, choices, ...extra });
export const act = (j, x) => JOB[j].act[x?.act] || Object.values(JOB[j].act)[0];

const fits = (s, j, x) => j !== "cs" || (s.cs?.ch?.kakao?.m || 0) >= 30 || !/오픈채팅/.test(typeof x === "string" ? x : JSON.stringify(x));  
 
function three(s, j) {
  const b = box(s, j), v = (x) => (b.u[x.id] || 0) * 10 + (b.l.includes(x.id) ? 5 : 0) + hs(s, x.id + s.t);
  const L = ["name", "cash", "calm"].map((k) => rows(j).filter((x) => x.kind === k && fits(s, j, x) && (b.u[x.id] || 0) < Q3.max  ).sort((a, c) => v(a) - v(c))[0]).filter(Boolean);
  while (L.length < 3) { const x = rows(j).filter((q) => !L.includes(q) && fits(s, j, q) && (b.u[q.id] || 0) < Q3.max).sort((a, c) => v(a) - v(c))[0]; if (!x) break; L.push(x); }  
  return L.sort((a, c) => hs(s, "o" + a.id + s.t) - hs(s, "o" + c.id + s.t));
}
 
function head(s, j, b) {
  const A = T(j).again || {}, P = T(j).pick || {}, pair = (P0, k) => (P0?.x || []).map((x, i) => ({ k: k + i, t: P0.t[i], x })), un = (L) => L.filter((q) => fits(s, j, q.x) && !b.sn.includes(q.k));
  const P1 = un([...pair(P, "p"), ...pair(A.pick, "a")]), G = b.g && A.af?.[KN[b.g.g]] ? un(A.af[KN[b.g.g]].map((q, i) => ({ k: KN[b.g.g] + i, ...q }))) : [];
  const g = G.length && (!P1.length || b.sn.length % 3 !== 0), L = g ? G : P1; if (!L.length) { const all = [...pair(P, "p"), ...pair(A.pick, "a")].filter((q) => fits(s, j, q.x)).sort((a, c) => b.sn.indexOf(a.k) - b.sn.indexOf(c.k)); return all[0] || null; }  
  const q = [...L].sort((a, c) => hs(s, "h" + a.k) - hs(s, "h" + c.k))[0]; return g ? { ...q, x: q.x.split("{last}").join(b.g.n) } : q;
}
export function pickScene(s, j) {
  const b = box(s, j), L = three(s, j), w = room(s, j), h = L.length >= 2 && head(s, j, b); if (!h) return null;
  return mk(s, j, fill(s, j, h.t, { w }), fill(s, j, h.x, { w }), L.map((x) => ({ t: fill(s, j, x.n, { w }), sub: fill(s, j, x.s, { w }), eff: {}, text: fill(s, j, (b.u[x.id] || 0) % 2 === 1 && T(j).again?.go2?.[x.id] || x.go, { w }) })), { ph: "pick", L: L.map((x) => x.id), w, h: h.k });
}
export function midScene(s, j, o) { const x = find(j, o.id), m = x?.mid?.[o.n % x.mid.length]; if (!m) return null; return mk(s, j, fill(s, j, m.t, o), fill(s, j, m.x, o), m.c.map((c) => ({ t: fill(s, j, c.t, o), sub: fill(s, j, c.sub, o), eff: { ...c.e }, text: fill(s, j, c.r, o) })), { ph: "mid", id: o.id, v: m.c.map((c) => c.v) }, { tag: fill(s, j, x.n, o) }); }
export function grade(s, j, o) {  
  const x = find(j, o.id), A = act(j, x), st = JOB[j].stat.reduce((a, k) => a + Math.min(1, (s.st?.[k] || 0) / 110), 0) / JOB[j].stat.length;
  const p = 0.5 * Math.min(1, (o.c || 0) / need(s, j, o, A)) + 0.25 * (((o.v ?? 0) + 1) / 2) + 0.25 * st + (hs(s, "g" + o.t) - 0.5) * 0.1; return p >= Q3.big ? 0 : p >= Q3.ok ? 1 : 2;
}
const KN = ["big", "ok", "no"], BT = ["이 맛에 한다", "이만하면 됐다", "다음에 하자"], RS = ["크게 됐다", "됐다", "안 됐다"];
export function endScene(s, j, o, g) { const x = find(j, o.id), L = x?.end?.[KN[g]], e = L?.[o.n % L.length]; if (!e) return null; return mk(s, j, fill(s, j, e.t, o), fill(s, j, e.x, o), [{ t: BT[g], eff: {}, text: `${fill(s, j, x.n, o)}: ${RS[g]}.` }], { ph: "end", id: o.id, g }, { tag: fill(s, j, x.n, o), win: 1 }); }

const mon = (s, j) => { const t = SJ.backT0?.(s, j) ?? (j === "airbnb" ? s.ab?.t0 : s.jf?.[j]?.t0); return t == null ? 0 : s.t + 1 - t; };  
export function due(s, j) {  
  const m = mon(s, j), c = (s.cal % 12) + 1; if (m < Q3.from || !(m < Q3.y4 ? [1, 4, 7, 10] : m < Q3.y10 ? [1, 7] : [1]).includes(c)) return false;
  if (s.age >= 49 && s.cal > 9 || s.ended || s.over) return false;  
  if (s.g3?.o || (s.yb?.y && ["on"].includes(s.yb.y.ph)) || JF.fallNow?.(s, j)?.bad || Object.keys(JOB).some((k) => live(s, k))) return false;
  const k = Object.keys(JOB).find((x) => x !== j && has(s, x) && rows(x).length && mon(s, x) >= Q3.from && GU.jobOf(x).ok(s)); if (k && tot(s, k) < tot(s, j)) return false;  
  return GU.jobOf(j).ok(s);
}
const tot = (s, j) => Object.values(s.q3?.[j]?.u || {}).reduce((a, x) => a + x, 0);
 
export function month(s, j, notes, scenes) {
  if (!on() || !has(s, j) || !rows(j).length) return false; const b = box(s, j), tag = GU.jobOf(j).tag, [ic, ec] = GU.jobOf(j).inc; let made = false;
  const cash = (v, n) => { v = Math.round(v); if (!v) return; s.cash += v; addMoney(s, v > 0 ? "inc" : "exp", v > 0 ? ic : ec, Math.abs(v)); if (v > 0) s.luckY = (s.luckY || 0) + v; notes.push(`${tag}: ${n} ${v > 0 ? "+" : "−"}${won(Math.abs(v))}`); };
  const B = base(s, j);
  { const L = b.up; for (const u of [top(L, 1), top(L, -1)]) if (u) cash(B * u.r, u.n + (u.m > 1 ? ` · ${u.m - 1}달 남음` : " · 이번까지")); b.up = L.filter((u) => --u.m > 0); }  
  const o = b.o;
  if (o) { const x = find(j, o.id), d = s.t - o.t; if (!x || d > 3) { delete b.o; }
    else { if (d <= 1) cash(-B * Q3.cut[x.kind], `${x.n} 하느라 못 받은 일`); o.b = Math.round(((o.b || 0) * d + B) / (d + 1));
      const sc = d === 0 ? midScene(s, j, o) : d === 1 ? endScene(s, j, o, (o.g = grade(s, j, o))) : null; if (sc) { scenes.push(sc); made = true; } } }
  else if (due(s, j)) { const sc = pickScene(s, j); if (sc) { scenes.push(sc); made = true; } }
  return made;
}
 
const HOLD = new WeakMap();
export function run(s, j, notes) { const L = []; month(s, j, notes, L); if (L.length) HOLD.set(s, [...(HOLD.get(s) || []), ...L]); return L; }
export function flush(s, scenes) { const L = HOLD.get(s); if (!L) return; HOLD.delete(s); scenes.push(...L); }
export function after(s, id, res) {  
  for (const j in JOB) { const o = live(s, j); if (!o) continue; const x = find(j, o.id), A = x && act(j, x); if (!A?.re.test(id) || s.t - o.t > 1) continue; o.c = (o.c || 0) + 1; if (o.c === need(s, j, o, A)) (res.lines ||= []).push(`${x.n}: 할 만큼 했다`); }
}
export function choose(s, i, sc) {  
  const f = sc?.q3, j = f?.j; if (!j || !JOB[j]) return []; const b = box(s, j);
  if (f.ph === "pick") { const id = f.L?.[i], x = find(j, id); if (!x) return []; const n = b.u[id] || 0; b.u[id] = n + 1; if (f.h) { b.sn = b.sn.filter((q) => q !== f.h); b.sn.push(f.h); } b.l = [id, ...b.l].slice(0, 6); b.o = { id, n, t: s.t, c: 0, ...(f.w ? { w: f.w } : {}) }; const A = act(j, x); b.o.a = need(s, j, null, A); return [`두 달 동안 ${A.lab} ${b.o.a}번`]; }
  const o = b.o; if (!o || o.id !== f.id) return []; const x = find(j, o.id);
  if (f.ph === "mid") { o.v = f.v?.[i] ?? 0; return []; }
  b.g = { n: fill(s, j, x.n, o), g: f.g }; const g = f.g, out = [], e = { ...(JOB[j].give[x.kind]?.[g] || {}) }; if (e.mental) { out.push(...applyEff(s, { mental: e.mental })); delete e.mental; }
  if (x.kind === "cash") { const v = Math.round((o.b || 0) * Q3.lump[g]); if (v > 0) { s.cash += v; addMoney(s, "inc", GU.jobOf(j).inc[0], v); s.luckY = (s.luckY || 0) + v; out.push(`목돈 +${won(v)}`); } }
  GU.give(s, j, e, out); const u = Q3.up[x.kind]?.[g]; if (u) { b.up.push({ r: u[0], m: u[1], n: u[0] > 0 ? "좋은 소문 덕" : "안 좋은 소문 탓" }); out.push(`${u[1]}달 동안 벌이 ${u[0] > 0 ? "+" : "−"}${Math.round(Math.abs(u[0]) * 100)}%`); }
  delete b.o; return out;
}
export const stale = (s, sc) => { const f = sc?.q3; if (!f) return false; if (!on() || !has(s, f.j)) return true; const o = s.q3?.[f.j]?.o; return f.ph === "pick" ? !!o : !o || o.id !== f.id; };
 
export function view(s, j) { const o = live(s, j), x = o && find(j, o.id), d = o ? s.t - o.t : 9; if (!x || d > 1) return null; const A = act(j, x), L = x.l?.[d] || [], N = need(s, j, o, A); return { n: fill(s, j, x.n, o), t: fill(s, j, L[o.n % L.length], o), c: Math.min(o.c || 0, N), of: N, lab: A.lab, full: (o.c || 0) >= N }; }
export const upOf = (s, j) => (on() && has(s, j) && (top(s.q3?.[j]?.up, 1) || top(s.q3?.[j]?.up, -1))) || null;
export const ids = (j) => rows(j).map((x) => x.id);
 
export function demo(s, k, id, g, j0) { const j = j0 || Object.keys(JOB).find((x) => s.sj?.active?.includes(x)); if (!j) return null; const b = box(s, j); if (k === "pick") { delete b.o; return pickScene(s, j); } const x = find(j, id) || rows(j)[0]; if (!x) return null; b.o = { id: x.id, n: 0, t: s.t - 1, c: 5, b: 200, ...(j === "airbnb" ? { w: room(s, j) } : {}) }; return k === "mid" ? midScene(s, j, b.o) : endScene(s, j, b.o, +g || 0); }
