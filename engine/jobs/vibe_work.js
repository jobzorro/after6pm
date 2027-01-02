 
 
 
 
 
 
 
import { won, jo, addMoney } from "../core.js";
import * as GEN from "../../gen/data.js";
import * as F4 from "../fun4.js"; import * as GUX from "./guest.js";
const ENV = typeof process !== "undefined" ? process.env || {} : {}, hash = () => (typeof location !== "undefined" ? location.hash || "" : "");
export const VW = {
  cal: [1, 4, 7, 10], cal2: [1, 7], split: 35, m0: 4, wait: 2, wait2: 3,  
  pay: [0.25, 0.45], need: [0.05, 1.15],  
  fee: 6,  
  us: { first: 5, gap: [5, 8], mid: [13, 24], late: [46, 64], rest: 3 },  
  keep: 0.4,  
  voice: [6, 8],  
  up: { cash: 0.6, rep: 0.6, users: 0.6, buzz: 0.6, tech: 0.6 },  
  win: { rep: 1, buzz: 3 }, mid: { tech: 1 }, dud: { mental: -2 }, rot: { users: -1.5, rep: -1 },  
  pace: { ok: 0.2, bad: -0.25, m: 3 },  
  back: 0.5,  
  ef: { users: { users: -5 }, rep: { rep: -4 }, ret: { rep: -2, quit: 1 }, cash: { cash: -35 }, debt: { debt: 3 } },  
};
if (ENV.VBWK) Object.assign(VW, JSON.parse(ENV.VBWK));  
export const on = () => ENV.VBWORK !== "0" && !/-vbworkoff/i.test(hash());
const T = () => GEN.VBWORK || {}, pi = (s) => s.pi || 1, cl = (v, a, b) => Math.max(a, Math.min(b, v));
const hs = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:vw:${k}`), rng = (s, k, a, b) => a + Math.floor(hs(s, k) * (b - a + 1));
const busy = (scenes) => scenes.some((x) => x && (x.kind === "event" || x.kind === "story" || x.kind === "year"));
const ROLE = ["hot", "slow", "noise"], SHOP = { shop: "단골 식당", salon: "미용실", academy: "동네 학원", fit: "요가원", biz: "거래처" };
var X = X || { apps: () => [], onQuit: () => null };    
export function use(o) { X = { ...(X || {}), ...o }; }
const apps = (s) => X.apps(s);
const names = (s) => { const V = s.vibe, r = V.rets.length ? V.rets[Math.floor(hs(s, "rt" + s.t) * V.rets.length)] : null; return { id: r?.id,  a: apps(s)[0]?.nm || null, r: r ? (r.dom ? "거래처" : SHOP[r.ind] || "거래처") : V.refs > 0 ? "첫 손님 가게" : null }; };
const fill = (t, n = {}) => String(t || "").replaceAll("'{앱}", "'" + (n.a || "앱"))  .replace(/\{(앱|가게)(?::([^/{}]+)\/([^{}]+))?\}/g, (_, k, a, b) => { const w = k === "앱" ? (n.a ? `'${n.a}'` : "앱") : n.r || "가게", z = k === "앱" ? n.a || "앱" : w; return a ? w + jo(z, a, b).slice(z.length) : w; });
const turn = (s, L, k) => { if (!L?.length) return null; const W = s.vibe.wk, i = (W.i ||= {}), n = i[k] || 0; i[k] = n + 1; const o = L.map((_, j) => j).sort((a, b) => hs(s, `${k}:${a}`) - hs(s, `${k}:${b}`)); return L[o[n % L.length]]; };  
const bare = (t) => t && t.replace(/\{(나|지문)\}/g, "");  
export const line = (s, k) => { if (!on() || !s.vibe) return null; wk(s); return bare(turn(s, T().lines?.[k], k)); };
export const ban = () => (on() ? T().lines?.ban || [] : []);
const wk = (s) => (s.vibe.wk ||= { t: -99, L: [], c: -1, h: {} });

 
const pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d).replace(/\.0$/, "")}`;
const NAME = { rep: "평판", users: "앱 사용자", buzz: "앱 화제", tech: "기술 이해", debt: "밀린 코드 숙제", cash: "돈", mental: "멘탈", hp: "스태미너" };
function norm(s, g) {  
  const o = {}, has = apps(s).length > 0; for (const [k, v0] of Object.entries(g || {})) { let v = v0; if (!v) continue; if ((k === "users" || k === "buzz") && !has) { if (o.rep == null && !g.rep) o.rep = v > 0 ? 1 : -1; continue; }
    if (v > 0 && VW.up[k]) v = k === "users" ? Math.round(v * VW.up[k] * 10) / 10 : Math.max(1, Math.round(v * VW.up[k])); o[k] = k === "cash" ? Math.round(v * pi(s)) : v; }
  return o;
}
export const tell = (s, g) => Object.entries(norm(s, g)).map(([k, v]) => (k === "mental" ? GUX.menT(s, v)   : k === "cash" ? `돈 ${v > 0 ? "+" : "−"}${won(Math.abs(v))}` : k === "users" ? `${NAME[k]} ${pm(v, 1)}%` : k === "debt" ? (v > 0 ? `코드 숙제 ${v}달 밀림` : `코드 숙제 ${-v}달 줄어듦`) : `${NAME[k]} ${pm(v)}`)).join(" · ");
export function give(s, g, out, own, rid) {  
  const V = s.vibe, o = norm(s, g); if (!V) return;
  if (o.cash) { s.cash += o.cash; addMoney(s, o.cash > 0 ? "inc" : "exp", o.cash > 0 ? "바이브코딩 외주" : "바이브코딩 도구·서버", Math.abs(o.cash)); out.push(`돈 ${o.cash > 0 ? "+" : "−"}${won(Math.abs(o.cash))}`); }
  if (o.rep) { V.rep = cl(V.rep + o.rep, 0, 100); out.push(`개발 평판 ${pm(o.rep)}`); }
  if (o.users) { let d = 0; for (const A of apps(s)) { const x = Math.round((A.users || 0) * o.users / 100); A.users = Math.max(0, (A.users || 0) + x); d += x; } if (d) out.push(`앱 사용자 ${pm(d)}`); }
  if (o.buzz) { const A = apps(s)[0]; if (A) { A.buzz = cl((A.buzz || 0) + o.buzz, 0, 80); out.push(`앱 화제 ${pm(o.buzz)}`); } }
  if (o.tech) { V.tech = cl(V.tech + o.tech, 0, 100); out.push(`기술 이해 ${pm(o.tech)}`); }
  if (o.debt) { V.debt = Math.max(0, (V.debt || 0) + o.debt); out.push(o.debt > 0 ? "밀린 코드 숙제 +" : "밀린 코드 숙제 −"); }
  const k = g?.quit ? V.rets.findIndex((x) => x.id === rid) : -1; if (k >= 0 && s.t - (V.wkQ ?? -99) >= 24) { V.wkQ = s.t; const t = V.rets.splice(k, 1)[0];   out.push(`${t.nm} 유지보수 계약 종료`); }  
  if (own && o.mental) { s.mental = cl(s.mental + o.mental, 0, 100); out.push(`멘탈 ${pm(o.mental)}`); }
}
const effOf = (g) => ({ ...(g?.mental ? { mental: g.mental } : {}), ...(g?.hp ? { hp: g.hp } : {}) });

 
const ISS = () => T().issue || [], find = (id) => ISS().find((x) => x.id === id);
const paid = (s) => apps(s).find((A) => A.pay !== "ad" && !A.noPay);  
const okK = (s, x, n) => (x.need !== "site" || s.vibe.site) && (x.need !== "pay" || !!paid(s)) && (x.k === "app" ? !!n.a : x.k === "ret" ? !!n.r : true);
function draw(s) {  
  const W = wk(s), n = names(s), L = ISS().filter((x) => okK(s, x, n)); if (L.length < 3) return null;
  const seen = (x) => W.h[x.id]?.n || 0, key = (x) => seen(x) * 10 + (x.k === "any" ? 2.5 : 0) + hs(s, `is:${x.id}:${seen(x)}`) * 3;  
  const P = L.map((x) => [x, key(x)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]).reduce((a, x) => (a.length < 3 && !(x.g && a.some((y) => y.g === x.g)) ? [...a, x] : a), []), R = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const bk = W.nx && ISS().find((x) => x.id === W.nx); W.nx = 0; if (bk && okK(s, bk, n) && !P.includes(bk) && P.length === 3) { const c = P.findIndex((x) => x.g && x.g === bk.g); P[c < 0 ? 2 : c] = bk; const a = P.indexOf(bk), z = Math.floor(hs(s, "np" + s.t) * 3); [P[a], P[z]] = [P[z], P[a]]; } const bi = bk ? P.indexOf(bk) : -1;  
  const cost = (p) => p.reduce((a, r, i) => { const c = W.h[P[i].id]?.r?.[ROLE[r]] || 0; return a + c / P[i][ROLE[r]].length; }, 0) + hs(s, `ro:${s.t}:${p.join("")}`) * 0.2;
  const p = R.filter((q) => bi < 0 || q[bi] === 0).sort((a, b) => cost(a) - cost(b))[0];
  if (P.length < 3) return null; return P.map((x, i) => { const r = ROLE[p[i]], h = (W.h[x.id] ||= { n: 0, r: {} }), k = h.r[r] || 0; h.n++; h.r[r] = k + 1; return [x.id, r, (k + Math.floor(hs(s, `o${r}:${x.id}`) * x[r].length)) % x[r].length];   });
}
function askScene(s, L) {
  const W = wk(s), n = names(s); W.t = s.t; W.L = L; W.c = -1; W.n = n; W.b = 0; const first = !W.on; W.on = 1;
  return { kind: "event", tag: "바이브코딩", title: "코디에게 맡길 일", bg: "online", onChoose: "vb_work", _nofold: true, vw: { k: "ask", t: s.t }, text: `${turn(s, T().lines?.lead, "lead") || "이번 주에 들어온 이야기가 셋이다."}${first ? " 코디는 이런 일을 한 번에 하나만 붙잡는다. 안 맡긴 일은 그대로 남는다." : ""} 어느 것부터 맡길까?`,
    choices: L.map(([id, r, i]) => { const x = find(id); return { t: x.n, sub: fill(x[r][i], n), eff: { stat: { num: 0.4 } }, text: fill(turn(s, T().lines?.pick, "pick") || "코디에게 맡겼다.", n).replace(/\{일:([^/{}]+)\/([^{}]+)\}/g, (_, a, b) => jo(`'${x.n}'`, a, b))  .split("{일}").join(x.n) }; }) };
}
const boomScene = (s, x, n) => ({ kind: "event", tag: "바이브코딩", title: x.boom.t, bg: "online", onChoose: "vb_work", _nofold: true, vw: { k: "boom", id: x.id }, text: `${fill(x.boom.x, n)}`, choices: x.boom.c.map((c) => ({ t: fill(c.t, n), sub: tell(s, c.g), eff: effOf(c.g), text: fill(c.r, n) })) });
const say = (notes, t, o) => notes.push(`바이브코딩: ${bare(t)}${o?.length ? ` (${o.join(" · ")})` : ""}`);
export const waitOf = (s) => (s.age < VW.split ? VW.wait : VW.wait2);
export function month(s, notes, scenes) {  
  const V = s.vibe; if (!on() || !V) return; const W = wk(s), n0 = notes.length;
  if (W.c >= 0) {
    const d = s.t - W.t, P = W.L.map(([id, r]) => [find(id), r]), me = P[W.c]; if (!me[0]) { W.c = -1; return; }
    const w = W.w || VW.wait;
    if (d < w) { const l = me[0].p?.[Math.min(d - 1, (me[0].p.length || 1) - 1)]; if (d >= 1 && l) say(notes, fill(l, W.n)); }
    else if (!W.b) { const o = []; if (me[1] === "hot") { give(s, VW.win, o, 1); say(notes, fill(me[0].win, W.n), o); W.ok = (W.ok || 0) + 1; paceTo(s, 1, notes); } else if (me[1] === "slow") { give(s, VW.mid, o, 1); say(notes, fill(me[0].mid, W.n), o); } else { give(s, VW.dud, o, 1); say(notes, fill(me[0].dud, W.n), o); }
      const sl = P.find((x) => x[1] === "slow"); if (sl[0] && sl !== me) { const z = []; give(s, VW.rot, z, 1); say(notes, fill(sl[0].rot, W.n), z); W.nx = hs(s, "nx" + s.t) < VW.back ? sl[0].id : 0; }
      W.b = me[1] === "hot" ? 9 : 1; }
    if (W.b >= 1 && W.b < 9) { const x = P.find((y) => y[1] === "hot")[0]; if (!x || (x.k === "ret" && W.n?.id && !V.rets.some((t) => t.id === W.n.id))) W.b = 9;   else if (!busy(scenes)) { const o = []; give(s, VW.ef[x.ef] || VW.ef.rep, o, 1, W.n.id); paceTo(s, 0, o); const sc = boomScene(s, x, W.n); if (o.length) sc.text += `\n\n(${o.join(" · ")})`; scenes.push(sc); W.b = 9; W.bm = (W.bm || 0) + 1; } else if (++W.b > 4) W.b = 9; }
    if (W.b >= 9) W.c = -1;
  }
  if (W.c < 0 && (V.m || 0) >= VW.m0 && s.t - W.t >= 3) { const late = s.age >= VW.split, C = late ? VW.cal2 : VW.cal, slow = s.t - W.t >= (late ? 7 : 4) && W.t > 0;  
    if ((C.includes(s.cal) || slow) && s.cal !== 12 && !busy(scenes)) { const L = draw(s); if (L) { W.w = waitOf(s); scenes.push(askScene(s, L)); return; } } }
  users(s, scenes);
  if (notes.length === n0 && apps(s).length + V.rets.length > 0 && !V.agent && hs(s, "kp" + s.t) < VW.keep) { const l = line(s, "keep"); if (l) say(notes, l); }  
}
function paceTo(s, ok, out) { const W = wk(s), v = ok ? VW.pace.ok : VW.pace.bad; W.pc = { v, t: s.t + VW.pace.m }; const t = `만들기 ${pm(v * 100)}%(${VW.pace.m}달)`; if (ok) out.push(`바이브코딩: 코디 손이 비었다. ${t}`); else out.push(t); }
export const pace = (s) => { const p = s.vibe?.wk?.pc; return on() && p && s.t <= p.t ? 1 + p.v : 1; };  
export const now = (s) => { const W = s.vibe?.wk; if (!on() || !W || W.c < 0) return null; const x = find(W.L[W.c][0]); return x ? { n: x.n, d: s.t - W.t, w: W.w || VW.wait } : null; };  

 
const US = () => T().user || [];
function users(s, scenes) {
  const V = s.vibe, U = (V.us ||= {}), n = names(s); if (busy(scenes) || s.cal === 12 || s.t - (V.usL ?? -99) < VW.us.rest || (V.m || 0) < VW.us.first) return;
  const due = US().filter((x) => U[x.id] && U[x.id].n < 3 && (x.k !== "app" || n.a) && s.t - U[x.id].t >= (U[x.id].n === 1 ? rng(s, "u2" + x.id, ...VW.us.mid) : rng(s, "u3" + x.id, ...VW.us.late))).sort((a, b) => U[a.id].t - U[b.id].t)[0];
  let x = due; if (!x) { if (s.t < (V.usT ?? 0)) return; x = US().filter((y) => !U[y.id] && (y.k === "app" ? n.a : n.r)).sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]; if (!x) return; V.usT = s.t + rng(s, "ug" + s.t, ...VW.us.gap); }
  const u = (U[x.id] ||= { n: 0, a: -1, nm: { a: n.a, r: x.sh || n.r } }); u.n++; u.t = s.t; V.usL = s.t; scenes.push(userScene(s, x, u.n - 1, u.n === 2 ? u.a : u.a, u.nm));
}
const userScene = (s, x, k, a, nm) => { const c = x.ch[k], n = { a: (nm?.a && apps(s).some((A) => A.nm === nm.a) ? nm.a : names(s).a) || nm?.a,   r: x.sh || nm?.r || names(s).r }; return { kind: "event", tag: `바이브코딩 · ${x.nm}`, title: c.t, bg: "online", onChoose: "vb_work", _nofold: true, vw: { k: "user", id: x.id, ch: k }, text: fill(k ? (a === 0 ? c.a : c.b) : c.x, n), choices: c.c.map((y) => ({ t: fill(y.t, n), sub: tell(s, y.g), eff: effOf(y.g), text: fill(y.r, n) })) }; };

 
export function choose(s, i, sc) {
  const f = sc?.vw, V = s.vibe, out = []; if (!f || !V) return out; const W = wk(s);
  if (f.k === "ask") { if (W.t === f.t) W.c = i; return out; }
  if (f.k === "boom") { give(s, find(f.id)?.boom.c[i]?.g, out); return out; }
  if (f.k === "user") { const x = US().find((y) => y.id === f.id); give(s, x?.ch[f.ch].c[i]?.g, out); const u = V.us?.[f.id]; if (u && f.ch === 0) u.a = i; return out; }
  return out;
}
export const role = (s, i) => s.vibe?.wk?.L?.[i]?.[1];  
export const payOf = (n) => Math.max(VW.pay[1], 1 - VW.pay[0] * Math.max(0, n)), needOf = (n) => Math.min(VW.need[1], 1 + VW.need[0] * Math.max(0, n));
export const feeOf = (s, need) => (on() && need > 0 ? Math.round(need * VW.fee * pi(s)) : 0);
export function check() {
  const E = [], ids = {}, G = ["cash", "mental", "hp", "rep", "users", "buzz", "tech", "debt"], g = (id, c) => { for (const k of Object.keys(c.g || {})) if (!G.includes(k)) E.push(`${id} 모르는 효과 ${k}`); if (!c.t || !c.r) E.push(`${id} 보기 글 없음`); if (!Object.keys(c.g || {}).length) E.push(`${id} 효과 없는 보기: ${c.t}`); };
  for (const x of ISS()) { if (ids[x.id]) E.push(`${x.id} 겹침`); ids[x.id] = 1; if (!["app", "ret", "any"].includes(x.k)) E.push(`${x.id} 갈래`); for (const [k, n] of [["hot", 3], ["slow", 2], ["noise", 3], ["p", 2]]) if (!(x[k]?.length >= n)) E.push(`${x.id} ${k} ${x[k]?.length || 0}`); for (const k of ["win", "mid", "dud", "rot", "n"]) if (!x[k]) E.push(`${x.id} ${k} 없음`); if (!VW.ef[x.ef]) E.push(`${x.id} ef ${x.ef}`); if (x.boom?.c?.length !== 2) E.push(`${x.id} 보기 수`); for (const c of x.boom?.c || []) g(x.id, c); }
  if (ISS().filter((x) => x.k === "any").length < 6) E.push("아무 때나 맞는 일이 여섯보다 적다");
  for (const x of US()) { if (x.ch?.length !== 3) E.push(`${x.id} 장 수`); (x.ch || []).forEach((c, k) => { if (k ? !(c.a && c.b) : !c.x) E.push(`${x.id} ${k + 1}장 글`); if (c.c?.length !== 2) E.push(`${x.id} ${k + 1}장 보기 수`); for (const y of c.c || []) g(x.id, y); }); }
  return E;
}
export const LINES = () => T().lines || {};
export const LIST = () => [...ISS().map((x) => x.id), ...US().map((x) => x.id)];
export function demo(s, id, k = 0, a = 0) { const n = { a: names(s).a || "가게 장부", r: names(s).r || "미용실" }; if (id === "ask" || !id) { const L = draw(s); return L ? askScene(s, L) : null; } const x = find(id); if (x) return boomScene(s, x, n); const u = US().find((y) => y.id === id); if (!u) return null; ((s.vibe.us ||= {})[id] = { n: k + 1, t: s.t, a, nm: n }); return userScene(s, u, k, a, n); }  
F4.useVibe({ on, give });  
