 
 
 
 
 
 
 
import { won, jo, addMoney, log } from "../core.js";
import * as GEN from "../../gen/data.js";
import * as F4 from "../fun4.js";
const ENV = typeof process !== "undefined" ? process.env || {} : {}, hash = () => (typeof location !== "undefined" ? location.hash || "" : "");
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), pi = (s) => s.pi || 1, r2 = (v) => Math.round(v * 100) / 100;
export const GU = {
  cal: [1, 4, 7, 10], cal2: [1, 7], split: 38, back: 12, keep: 0.22,
  us: { gap: [6, 10], gap2: [27, 36]  , mid: [13, 24], late: [46, 64], rest: 3 }, up: { read: 0.6, ret: 0.6, stk: 0.6, rep: 0.6, reg: 1, cash: 0.6, star: 0.6, rev: 1, buzz: 0.6, know: 1, sat: 0.6, cust: 1, gear: 0.6 },  
  pr: { m0: 2, us0: 5, hit: { star: 0.02, rev: 2, buzz: 2 }, miss: { rev: 1, mental: -1 }, back: { rev: 1, cash: 6 } },
  airbnb: { m0: 1, us0: 99, again: [26, 44], up: { cash: 1.8, star: 1 }, dn: { nb: 0.5, star: 0.5, hp: 0.6 } },    
  webnovel: { m0: 2, us0: 5, hit: { read: 2, ret: 1 }, miss: { read: 1, mental: -1 }, back: { read: 1, ret: 1 } },
  tarot: { m0: 3, us0: 6, hit: { rev: 2, rep: 1, cash: 5 }, miss: { rev: 1, mental: -1 }, back: { reg: 1, cash: 8 } },
  carwash: { m0: 2, us0: 6, hit: { sat: 3, cust: 1, cash: 6 }, miss: { mental: -1 }, back: { cash: 10, sat: 1 } },
};
if (ENV.GUV) { const o = JSON.parse(ENV.GUV); for (const k in o) GU[k] = typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...GU[k], ...o[k] } : o[k]; }  
export const on = () => ENV.GUEST !== "0" && !/-guestoff/i.test(hash());
const NAME = { read: "독자", ret: "연독률", stk: "비축분", rep: "평판", reg: "단골", star: "별점", rev: "후기", buzz: "입소문", know: "노하우", nb: "이웃 인심", sat: "거점 평판", cust: "정기 고객", gear: "장비 상태", cash: "돈", mental: "멘탈", hp: "스태미너" }, UNIT = { read: "%", ret: "%p", stk: "화", rev: "개", cust: "명" };
const units = (s) => (s.ab?.units || []).filter((u) => (u.months || 0) >= 1), rooms = (s) => (s.pr?.rooms || []).filter((x) => x.status === "open"), bases = (s) => (s.carwash?.bases || []).filter((b) => !b.hold);
const J = {
  pr: { tag: "파티룸", key: "방", ok: (s) => rooms(s).some((x) => x.months >= 1), where: (s, k) => { const L = rooms(s); return L.length ? L[Math.floor(hs(s, "wh" + k) * L.length)].name : "우리 방"; }, inc: ["파티룸 매출", "파티룸 비용"],
    give(s, o, out) { const L = rooms(s);
      if (o.star) { for (const x of L) x.rating = cl((x.rating || 4) + o.star, 3, 5); out.push(`별점 ${pm(o.star, 2)}`); } if (o.rev) { for (const x of L.slice(0, 1)) x.reviews = Math.max(0, (x.reviews || 0) + o.rev); out.push(`후기 ${pm(o.rev)}개`); }
      if (o.buzz) { for (const x of L) x.buzz = cl((x.buzz || 0) + o.buzz, 0, 100); out.push(`입소문 ${pm(o.buzz)}`); } if (o.know) { s.pr.know = cl((s.pr.know || 0) + o.know, 0, 100); out.push(`노하우 ${pm(o.know)}`); } } },
  carwash: { tag: "출장 세차", key: "동네", ok: (s) => !!s.carwash && ((s.carwash.months || 0) >= 1), where: (s, k) => { const L = bases(s); return L.length ? L[Math.floor(hs(s, "wh" + k) * L.length)].n : "아는 사람네 주차장"; }, inc: ["세차 수입", "세차 비용"],
    give(s, o, out) { const C = s.carwash;
      if (o.sat && C.bases.length) { for (const b of C.bases) b.sat = cl(b.sat + o.sat, 0, 100); out.push(`거점 평판 ${pm(o.sat)}`); }
      if (o.cust) { const b = C.bases.filter((x) => !x.hold && x.cust < x.cap).sort((a, y) => y.cust - a.cust)[0]; if (b) { const n = Math.min(o.cust, b.cap - b.cust); b.cust += n; out.push(`정기 고객 ${pm(n)}명`); } }
      if (o.gear) { C.gear = cl(C.gear + o.gear, 0, 100); out.push(`장비 상태 ${pm(o.gear)}`); } } },
};
J.airbnb = { tag: "에어씨앤씨", key: "방", ok: (s) => units(s).length > 0, where: (s, k) => { const L = units(s); return L.length ? L[Math.floor(hs(s, "wh" + k) * L.length)].name : "우리 방"; }, inc: ["에어씨앤씨 매출", "에어씨앤씨 비용"],
  give(s, o, out) { if (o.star) { for (const u of units(s)) u.rating = cl((u.rating || 4.4) + o.star, 3.4, 4.99); out.push(`별점 ${pm(o.star, 2)}`); } if (o.nb) { X.nbAdd?.(s, o.nb); out.push(`이웃 인심 ${pm(o.nb)}`); } } };
J.webnovel = { tag: "웹소설", lines: 1, skip: (s, x) => x.id === "wg_09" && !["hyun", "murim", "fan", "regress", "hunter", "game"].includes(s.webnovel?.work?.g),   key: "작품", ok: (s) => (s.webnovel?.work?.ep || 0) >= 3 && !s.webnovel.work.fin, where: () => "작품", inc: ["웹소설 연재 수익", "웹소설 비용"],
  give(s, o, out) { const W = s.webnovel, w = W.work; if (!w) return; if (o.read) { w.fans = Math.max(0, (w.fans || 0) * (1 + o.read / 100)); out.push(`독자 ${pm(o.read, 1)}%`); } if (o.ret) { w.retain = cl(w.retain + o.ret / 100, 0.5, 0.98); out.push(`연독률 ${pm(o.ret, 1)}%p`); } if (o.stk) { W.bank = cl(W.bank + o.stk, 0, 80); out.push(`비축분 ${pm(o.stk)}화`); } } };
J.tarot = { tag: "타로", key: "자리", ok: (s) => !!s.tarot && (s.tarot.months || 0) >= 1, where: () => "카페 구석 자리", inc: ["타로 상담료", "타로 비용"],
  give(s, o, out) { const T = s.tarot; if (o.rep) { T.rep = cl(T.rep + o.rep, 0, 100); out.push(`타로 평판 ${pm(o.rep)}`); } if (o.rev) { T.reviews = Math.max(0, T.reviews + o.rev); out.push(`타로 후기 ${pm(o.rev)}개`); } if (o.reg) { T.regulars = Math.max(0, T.regulars + o.reg); out.push(`단골 ${pm(o.reg)}`); } } };
var X = X || {}; export function use(o) { X = { ...(X || {}), ...o }; }  
const T = (j) => GEN.GUEST?.[j] || {}, hs = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:gu:${k}`), rng = (s, k, a, b) => a + Math.floor(hs(s, k) * (b - a + 1));
const G = (s, j) => { const g = ((s.gu ||= {})[j] ||= {}); g.t ??= -99; g.h ||= {}; g.b ||= []; return g; }, WK = (s, j) => (j === "webnovel" ? `${s.webnovel?.done || 0}:${s.webnovel?.work?.n || ""}` : 0),   liveW = (s, j) => (j === "pr" ? rooms(s).map((x) => x.name) : j === "airbnb" ? units(s).map((x) => x.name) : j === "carwash" ? bases(s).map((x) => x.n) : null), busy = (L) => L.some((x) => x && (x.kind === "event" || x.kind === "story" || x.kind === "year"));
const pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`, bare = (t) => String(t || "").replace(/\{(나|지문)\}/g, "");
const fill = (t, w) => String(t || "").replace(/\{(방|동네)(?::([^/{}]+)\/([^{}]+))?\}/g, (_, k, a, b) => (a ? jo(w, a, b) : w));
const turn = (s, j, k) => { const L = T(j)[k]; if (!L?.length) return null; const g = G(s, j), i = (g.i ||= {}), n = i[k] || 0; i[k] = n + 1; const o = L.map((_, x) => x).sort((a, b) => hs(s, `${j}${k}${a}`) - hs(s, `${j}${k}${b}`)); return L[o[n % L.length]]; };
 
function norm(s, j, g, p) { const o = {}; for (const [k, v0] of Object.entries(g || {})) { if (!v0) continue; let v = v0; const u = v > 0 ? GU[j].up?.[k] ?? GU.up[k] : GU[j].dn?.[k]; if (u) { const a = Math.abs(v) * u; v = Math.sign(v) * (k === "star" ? Math.max(0.01, r2(a)) : Math.max(1, Math.round(a))); } if (k === "cash") v = Math.round(v * (p || pi(s))); o[k] = v; } if (j === "carwash" && !bases(s).length) { delete o.sat; delete o.cust; } return o; }
const tell = (s, j, g) => Object.entries(norm(s, j, g)).map(([k, v]) => (k === "cash" ? `돈 ${v > 0 ? "+" : "−"}${won(Math.abs(v))}` : `${NAME[k]} ${pm(v, k === "star" ? 2 : 0)}${UNIT[k] || ""}`)).join(" · ");
export function give(s, j, g, out, own, p) { const o = norm(s, j, g, p); if (o.cash) { s.cash += o.cash; addMoney(s, o.cash > 0 ? "inc" : "exp", J[j].inc[o.cash > 0 ? 0 : 1], Math.abs(o.cash)); out.push(`돈 ${o.cash > 0 ? "+" : "−"}${won(Math.abs(o.cash))}`); } J[j].give(s, o, out); if (own && o.mental) { s.mental = cl(s.mental + o.mental, 0, 100); out.push(`멘탈 ${pm(o.mental)}`); } }
const effOf = (g) => ({ ...(g?.mental ? { mental: g.mental } : {}), ...(g?.hp ? { hp: g.hp } : {}) });
 
const CASE = (j) => T(j).case || [], find = (j, id) => CASE(j).find((x) => x.id === id);
function draw(s, j) {  
  const g = G(s, j), n = Object.values(g.h).reduce((a, x) => a + x.n, 0), L = CASE(j).filter((x) => !J[j].skip?.(s, x)); if (!L.length) return null; const fresh = n < 2 && L.some((x) => x.first) ? L.filter((x) => x.first) : L;
  const x = fresh.map((y) => [y, (g.h[y.id]?.n || 0) * 10 + ((g.lid || []).includes(y.id) ? 25 : 0) + hs(s, `${y.id}:${g.h[y.id]?.n || 0}`) * 3]).sort((a, b) => a[1] - b[1])[0][0], h = (g.h[x.id] ||= { n: 0, v: {} });
  const v = [0, 1, 2].map((k) => [k, (x.id === "pg_08" && k === 2 && (s.cal < 4 || s.cal > 10) ? 99 : 0)   + (h.v[k] || 0) * 10 + (g.last === k ? 0.4 : 0) + hs(s, `v${x.id}:${k}`)]).sort((a, b) => a[1] - b[1])[0][0]; h.n++; h.v[v] = (h.v[v] || 0) + 1; g.last = v; g.lid = [x.id, ...(g.lid || [])].slice(0, 4);   return [x, v];
}
function caseScene(s, j, x, v) { const w = J[j].where(s, x.id + s.t), p = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][Math.floor(hs(s, "o" + x.id + s.t) * 6)], lead = turn(s, j, "lead");
  return { kind: "event", tag: J[j].tag, title: x.n, ...bgOf(j), onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "case", id: x.id, v, p }, text: `${lead && hs(s, "ld" + s.t) < 0.4 ? fill(lead, w) + " " : ""}${row(j, fill(x.v[v].x, w))}`,
    choices: p.map((i) => { const e = i === v ? GU[j].hit : GU[j].miss; return { t: fill(x.c[i], w), eff: effOf(e), text: fill(x.v[v].r[i], w) }; }) }; }
const bgOf = (j) => ({ bg: { pr: "partyroom", tarot: "tarot", webnovel: "home" }[j] || "apt" });
const row = (j, t) => (J[j].lines ? String(t).replace(/ (\{지문\}["“])/g, "\n$1").replace(/(\{지문\}["“][^"”]*["”]) /g, "$1\n") : t);  
export function month(s, j, notes, scenes, m) {  
  if (!on() || !(T(j).case || T(j).guest) || !J[j].ok(s)) return; const g = G(s, j), n0 = notes.length, say = (t, o) => notes.push(`${J[j].tag}: ${bare(t)}${o?.length ? ` (${o.join(" · ")})` : ""}`);
  g.b = g.b.filter((x) => s.t - x.t <= 24 && (x.wk == null || x.wk === WK(s, j) || !PLOT.has(`${x.id}.${x.v || 0}`)));   const b = g.b.find((x) => s.t - x.t >= GU.back); if (b) { g.b = g.b.filter((x) => x !== b); const x = find(j, b.id), o = []; if (x?.back) { give(s, j, GU[j].back, o, 1); say(fill(Array.isArray(x.back) ? x.back[b.v || 0] : x.back, b.w), o); } }
  if (busy(scenes)) return; const late = s.age >= GU.split, C = late ? GU.cal2 : GU.cal, d = s.t - g.t;
  if (m >= GU[j].m0 && s.cal !== 12 && d >= 3 && (C.includes(s.cal) || (g.t > 0 && d >= (late ? 7 : 4)))) { if (j === "airbnb") { const sc = trioScene(s, trio(s)); if (sc) { g.t = s.t; scenes.push(sc); return; } } const y = j === "airbnb" ? null : draw(s, j); if (y) { g.t = s.t; scenes.push(caseScene(s, j, ...y)); return; } }
  if (j === "airbnb" ? again(s, scenes) : users(s, j, scenes, m)) return;
  if (notes.length === n0 && hs(s, "kp" + j + s.t) < GU.keep) { const l = turn(s, j, "keep"); if (l) say(fill(l, J[j].where(s, "k" + s.t))); }
}
 
const KIND = ["rich", "quiet", "heart", "trap"], who = (id) => (T("airbnb").guest || []).find((x) => x.id === id);
function trio(s) {  
  const g = G(s, "airbnb"), L = T("airbnb").guest || [], n = g.n = (g.n || 0) + 1; if (L.length < 12) return null; const skip = n % 3 === 1 ? "trap" : KIND[Math.floor(hs(s, "sk" + n) * 3)];  
  const seq = (F) => L.filter(F).map((x) => [x, (g.h[x.id]?.n || 0) * 10 + hs(s, `${x.id}:${g.h[x.id]?.n || 0}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]), fresh = (x) => { const h = g.h[x.id]; return h?.v !== 1 && !(h?.n >= 3 && s.t - (h.l ?? -99) < 24); };  
  const P = KIND.filter((k) => k !== skip).map((k) => seq((x) => x.k === k && fresh(x))[0]).filter(Boolean); for (const F of [(x) => fresh(x) && x.k !== "trap", (x) => fresh(x), (x) => s.t - (g.h[x.id]?.t ?? -99) >= 84  ]) for (const x of seq(F)) if (P.length < 3 && !P.includes(x)) P.push(x); if (P.length < 3) return null;
  for (const x of P) { const h = (g.h[x.id] ||= { n: 0 }); h.n++; h.l = s.t; } return P.map((x) => [x, hs(s, "or" + x.id + s.t)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]); }
function trioScene(s, P) { if (!P) return null; const j = "airbnb", w = J[j].where(s, "tr" + s.t), lead = turn(s, j, "lead");
  return { kind: "event", tag: J[j].tag, title: "문의 세 통, 방은 하나", bg: "airbnb", onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "trio", p: P.map((x) => x.id), w }, text: `${lead ? fill(lead, w) + " " : ""}누구에게 줄까?`,
    choices: P.map((x) => ({ t: `${x.n} · ${x.f}`, sub: bare(fill(ask(s, x), w)), eff: effOf(norm(s, j, x.g)), text: `${fill(x.r, w)}${restOf(s, P, x)}` })) }; }
const nth = (s, x) => { const h = s.gu?.airbnb?.h?.[x.id]; return !h || h.v === 1 ? 1 : h.n || 1; }, ask = (s, x) => { const n = nth(s, x); return n < 2 || !x.x2 ? x.x : (n === 2 || (n % 2 === 0 && !["ag_06", "ag_28", "ag_36"].includes(x.id)  )) ? x.x2 : x.x3 || x.x2; };  
const restOf = (s, P, me) => { const L = P.filter((x) => x !== me && x.no), o = L.find((x) => nth(s, x) < 2) || L[0]; return o ? `\n\n돌려보낸 '${o.n}'에게서 답이 왔다. {지문}"${bare(nth(s, o) > 1 && o.no2 ? o.no2 : o.no).replace(/^["“]|["”]$/g, "")}"` : ""; };
const ROOM = new Set("08 09 10 11 17 19 20 22 23 24 26 32 37 38 47 48 51 53 65 66".split(" ").map((x) => "ag_" + x)), ONE = new Set(["ag_11", "ag_23", "ag_36", "ag_42"])  , AGE = [{ nb: 2, mental: 3 }, { star: 0.02, mental: 2 }, { nb: 3, hp: 5 }, { mental: 5 }], payOf = (x) => { const d = ONE.has(x.id) ? 1 : +(String(x.f).match(/(\d+)박/)?.[1] || 3); return Math.min(22, 6 + d * 2); };  
function again(s, scenes) { const g = G(s, "airbnb"), a = g.ag?.[0]; if (!a || s.t < a.t || s.cal === 12 || s.t - (g.agL ?? -99) < 3) return false; g.ag.shift(); g.agL = s.t; const x = who(a.id); if (!x?.back) return false; const w = a.w; if (ROOM.has(a.id) && !units(s).some((u) => u.name === w)) return false;   const ag = AGE[Math.floor(hs(s, "ae" + a.id) * AGE.length)], pay = { cash: payOf(x) }, sw = hs(s, "aw" + a.id) < 0.5 ? 1 : 0;
  scenes.push({ kind: "event", tag: `에어씨앤씨 · ${x.n}`, title: "다시 온 문의", bg: "airbnb", onChoose: "guest", _nofold: true, noKin: 1, gu: { j: "airbnb", k: "again", id: x.id }, text: fill(x.back, w), choices: [{ t: fill(x.again?.[0]?.t || "그 방을 비워 둔다", w), sub: tell(s, "airbnb", ag), eff: effOf(ag), text: fill(x.again?.[0]?.r || "달력에 이름을 먼저 적었다. 적고 나서 값을 정했다.", w) }, { t: fill(x.again?.[1]?.t || "제값을 받고 재운다", w), sub: tell(s, "airbnb", pay), eff: {}, text: fill(x.again?.[1]?.r || "값을 다 받았다. 다음에도 저 값이면 온단다.", w) }] }); { const c = scenes.at(-1); if (sw) c.choices.reverse(); Object.assign(c.gu, { g: sw ? [pay, ag] : [ag, pay], p: pi(s) }); } return true; }
 
const US = (j) => T(j).user || [];
function users(s, j, scenes, m) { const g = G(s, j), U = (g.us ||= {}), c = GU.us; if (s.cal === 12 || m < GU[j].us0 || s.t - (g.usL ?? -99) < c.rest) return false;
  let x = US(j).filter((y) => U[y.id] && U[y.id].n < 3 && s.t - U[y.id].t >= (U[y.id].n === 1 ? rng(s, "u2" + y.id, ...c.mid) : rng(s, "u3" + y.id, ...c.late))).sort((a, b) => U[a.id].t - U[b.id].t)[0];
  if (!x) { if (s.t < (g.usT ?? 0)) return false; x = US(j).filter((y) => !U[y.id]).sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]; if (!x) return false; g.usT = s.t + rng(s, "ug" + s.t, ...(Object.keys(U).length < 2 ? c.gap : c.gap2)); }
  const u = (U[x.id] ||= { n: 0, a: -1, w: J[j].where(s, x.id) }), LW = liveW(s, j); if (LW?.length && !LW.includes(u.w)) u.w = J[j].where(s, x.id);   u.n++; u.t = s.t; g.usL = s.t; scenes.push(userScene(s, j, x, u.n - 1, u.a, u.w)); return true; }
const userScene = (s, j, x, k, a, w) => { const c = x.ch[k]; return { kind: "event", tag: `${J[j].tag} · ${x.nm}`, title: c.t, ...bgOf(j), onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "user", id: x.id, ch: k }, text: fill(k ? (a === 0 ? c.a : c.b) : c.x, w), choices: c.c.map((y) => ({ t: fill(y.t, w), sub: tell(s, j, y.g), eff: effOf(y.g), text: fill(y.r, w) })) }; };
const FAR = /전화|화상|화면|스피커폰|수화기/, PLOT = new Set(["wg_03.0", "wg_05.2", "wg_06.2", "wg_07.2", "wg_08.2", "wg_09.0", "wg_11.0", "wg_11.1", "wg_15.2", "wg_16.1"]);  
 
export function choose(s, i, sc) { const f = sc?.gu, out = []; if (!f || !J[f.j]) return out; const g = G(s, f.j);
  if (f.k === "case") { const hit = f.p[i] === f.v; give(s, f.j, hit ? GU[f.j].hit : GU[f.j].miss, out); if (!(hit && f.j === "tarot" && (g.ok || 0) % 3 === 2 && FAR.test(find(f.j, f.id)?.v[f.v].x || "")))   g[hit ? "ok" : "no"] = (g[hit ? "ok" : "no"] || 0) + 1; if (hit) keepUp(s, f.j, out); if (hit) g.b.push({ id: f.id, v: f.v, t: s.t, w: J[f.j].where(s, f.id + s.t), ...(f.j === "webnovel" ? { wk: WK(s, f.j) } : {}) }); return out; }
  if (f.k === "trio") { const x = who(f.p[i]); if (x) { give(s, f.j, x.g, out); const h = (g.h[x.id] ||= { n: 1 }), re = h.v === 1; Object.assign(h, { v: 1, t: s.t }); if (!re)   (g.ag ||= []).push({ id: x.id, t: s.t + rng(s, "ag" + x.id, ...GU.airbnb.again), w: f.w }); g.ok = (g.ok || 0) + 1; keepUp(s, f.j, out); } return out; }
  if (f.k === "again") { give(s, f.j, f.g?.[i] || (i === 0 ? { nb: 2 } : { cash: 12 }), out, false, f.p  ); return out; }
  const x = US(f.j).find((y) => y.id === f.id); if (x) give(s, f.j, x.ch[f.ch].c[i]?.g, out); const u = g.us?.[f.id]; if (u && f.ch === 0) u.a = i; return out; }
export const hitOf = (sc) => (sc?.gu?.k === "case" ? sc.gu.p.indexOf(sc.gu.v) : -1);  
export const MONEY = { tarot: { inc: ["타로 상담료"], exp: ["타로 비용"] }, pr: { inc: ["파티룸 매출"], exp: ["파티룸 비용"] }, airbnb: { inc: ["에어씨앤씨 매출"], exp: ["에어씨앤씨 비용"] } };  
 
const KS = (j) => T(j).keepsake || [], ksN = (s, j) => Math.min(KS(j).length, Math.floor((s.gu?.[j]?.ok || 0) / (j === "airbnb" ? 4 : 3))), ksL = (s, j) => KS(j).map((x, i) => [x, hs0(s, "ks" + j + i)]).sort((a, b) => a[1] - b[1]).slice(0, ksN(s, j)).map((x) => x[0]);
const hs0 = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:gu:${k}`);
function keepUp(s, j, out) { const n = ksN(s, j), g = G(s, j); if (n > (g.ks || 0)) { g.ks = n; const x = ksL(s, j).at(-1); if (x) { out.push(`선반에 하나 늘었다: ${x.n}`); log(s, `${J[j].tag}: ${KSN[j]} · ${x.n}`, "work"); } } }
const KSN = { pr: "손님이 두고 간 것", carwash: "차에서 나온 것", airbnb: "냉장고에 남은 것", tarot: "손님이 준 것", webnovel: "독자가 만든 것" };
export const shelf = (s, j) => (on() && KS(j).length ? { t: KSN[j], n: ksN(s, j), max: KS(j).length, L: ksL(s, j).reverse() } : null);  
export const count = (s, j) => (on() ? s.gu?.[j]?.ok || 0 : 0);  
export const LIST = (j) => [...CASE(j).map((x) => x.id), ...US(j).map((x) => x.id)];
export const night = (j) => ({ tag: J[j].tag, ok: (s) => on() && J[j].ok(s), give: (s, g, out) => { const r = { ...g }; delete r.cash; delete r.mental; delete r.hp; give(s, j, r, out); } });
export function check() { const E = [], KEY = { pr: ["star", "rev", "buzz", "know"], carwash: ["sat", "cust", "gear"], tarot: ["rep", "rev", "reg"], webnovel: ["read", "ret", "stk"] };
  for (const j in KEY) { if (!T(j).case) continue; const ids = {}, K = ["cash", "mental", "hp", ...KEY[j]], key = J[j].key, chk = (id, t) => { for (const m of String(t).matchAll(/\{([^}:]+)/g)) if (!["나", "지문", key].includes(m[1])) E.push(`${id} 모르는 자리 {${m[1]}}`); };
    for (const x of CASE(j)) { if (ids[x.id]) E.push(`${x.id} 겹침`); ids[x.id] = 1; if (x.c?.length !== 3 || x.v?.length !== 3 || !x.n || !x.back || (Array.isArray(x.back) && (x.back.length !== 3 || x.back.some((b) => !b)))) E.push(`${x.id} 꼴`); chk(x.id, [].concat(x.back).join("")); for (const v of x.v || []) { if (!v.x || v.r?.length !== 3 || v.r.some((r) => !r)) E.push(`${x.id} 글`); chk(x.id, v.x + v.r.join("")); } }
    for (const x of US(j)) { if (x.ch?.length !== 3) E.push(`${x.id} 장 수`); (x.ch || []).forEach((c, k) => { if (k ? !(c.a && c.b) : !c.x) E.push(`${x.id} ${k + 1}장 글`); chk(x.id, [c.x, c.a, c.b, ...c.c.map((y) => y.r)].join("")); if (c.c?.length !== 2) E.push(`${x.id} 보기 수`); for (const y of c.c || []) { if (!y.t || !y.r || !Object.keys(y.g || {}).length) E.push(`${x.id} ${k + 1}장 보기`); for (const q of Object.keys(y.g || {})) if (!K.includes(q)) E.push(`${x.id} 모르는 효과 ${q}`); } }); }
  }
  for (const x of T("airbnb").guest || []) { if (!KIND.includes(x.k) || !x.n || !x.f || !x.x || !x.r || !x.no || !x.back) E.push(`${x.id} 꼴`); if (x.again && (x.again.length !== 2 || x.again.some((a) => !a.t || !a.r))) E.push(`${x.id} 다시 온 답`); for (const q of Object.keys(x.g || {})) if (!["cash", "star", "nb", "mental", "hp"].includes(q)) E.push(`${x.id} 모르는 효과 ${q}`); }
  return E; }
export function demo(s, j, id, k = 0, a = 0) { if (j === "airbnb") { if (id === "case") return trioScene(s, trio(s)); const g = G(s, j); g.ag = [{ id, t: s.t, w: J[j].where(s, id) }]; const L = []; again(s, L); return L[0] || null; } if (id === "case" || !id) { const y = draw(s, j); return y ? caseScene(s, j, ...y) : null; } const x = find(j, id); if (x) return caseScene(s, j, x, cl(k, 0, 2)); const u = US(j).find((y) => y.id === id); if (!u) return null; const w = J[j].where(s, id); (G(s, j).us ||= {})[id] = { n: k + 1, t: s.t, a, w }; return userScene(s, j, u, k, a, w); }  
F4.useNight({ pr: night("pr"), carwash: night("carwash"), airbnb: night("airbnb"), tarot: night("tarot") });
export const ready = (j) => !!T(j).case;
