 
 
 
 
 
 
 
import { won, jo, addMoney, log } from "../core.js"; import { atWork } from "../leave.js";
import * as GEN from "../../gen/data.js";
import * as F4 from "../fun4.js";
const ENV = typeof process !== "undefined" ? process.env || {} : {}, hash = () => (typeof location !== "undefined" ? location.hash || "" : "");
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), pi = (s) => s.pi || 1, r2 = (v) => Math.round(v * 100) / 100;
export const GU = {
  cal: [1, 4, 7, 10], cal2: [1, 7], split: 38, back: 12, keep: 0.22,
  us: { gap: [6, 10], gap2: [27, 36]  , mid: [13, 24], late: [46, 64], rest: 3 }, up: { read: 0.6, ret: 0.6, stk: 0.6, rep: 0.6, reg: 1, cash: 0.6, star: 0.6, rev: 1, buzz: 0.6, know: 1, sat: 0.6, cust: 1, gear: 0.6, lead: 1, mem: 1, inq: 1, fame: 1, skill: 1, foll: 1, fan: 0.8, trust: 0.8, morale: 0.8, par: 0.8 },  
  pr: { m0: 2, us0: 5, hit: { star: 0.02, rev: 2, buzz: 2 }, miss: { rev: 1, mental: -1 }, back: { rev: 1, cash: 6 } },
  airbnb: { m0: 1, us0: 99, again: [26, 44], up: { cash: 1.8, star: 1 }, dn: { nb: 0.5, star: 0.5, hp: 0.6 } },    
  webnovel: { m0: 2, us0: 5, hit: { read: 2, ret: 1 }, miss: { read: 1, mental: -1 }, back: { read: 1, ret: 1 } },
  tarot: { m0: 3, us0: 6, hit: { rev: 2, rep: 1, cash: 5 }, miss: { rev: 1, mental: -1 }, back: { reg: 1, cash: 8 } },
  carwash: { m0: 2, us0: 6, hit: { sat: 3, cust: 1, cash: 6 }, miss: { mental: -1 }, back: { cash: 10, sat: 1 } },
   
  refN: 4, smK: 0.6  , lateAge: 43, lmid: [9, 15], llate: [18, 28],
  cs: { m0: 3, us0: 6, hit: { rev: 1, cash: 5 }, miss: { mental: -1 }, back: { rev: 1, cash: 5 }, ref: { lead: 1 } },
  insta: { m0: 3, us0: 6, hit: { fan: 2, foll: 1 }, miss: { mental: -1 }, back: { mental: 1 }, ref: { foll: 2 } }  ,
  petsit: { m0: 2, us0: 6, hit: { trust: 4, star: 0.02 }, miss: { mental: -1 }, back: { trust: 2, cash: 5 }, ref: { inq: 1 } },
  ucafe: { m0: 2, us0: 6, hit: { star: 0.03, buzz: 4 }, miss: { mental: -1 }, back: { buzz: 2, cash: 5 }, ref: { buzz: 8 } },
  club: { m0: 2, us0: 5, hit: { sat: 4 }, miss: { mental: -1 }, back: { sat: 2 }, ref: { mem: 1 } },
  pioneer: { m0: 3, us0: 6, hit: { skill: 1, mental: 2 }, miss: { mental: -1 }, back: { mental: 2 }, ref: { fame: 1 } },
  chicken: { m0: 999, us0: 6 }, tutoring: { m0: 999, us0: 6 },
};
if (ENV.GUV) { const o = JSON.parse(ENV.GUV); for (const k in o) GU[k] = typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...GU[k], ...o[k] } : o[k]; }  
export const on = () => ENV.GUEST !== "0" && !/-guestoff/i.test(hash());
const NAME = { read: "독자", ret: "연독률", stk: "비축분", rep: "평판", reg: "단골", star: "별점", rev: "후기", buzz: "입소문", know: "노하우", nb: "이웃 인심", sat: "거점 평판", cust: "정기 고객", gear: "장비 상태", cash: "돈", mental: "멘탈", hp: "스태미너", lead: "상담 신청", fan: "팬심", real: "진짜 사람 신뢰도", foll: "팔로워", trust: "보호자 신뢰", inq: "문의", mem: "회원", fame: "이름값", skill: "실력", morale: "가게 사기", par: "학부모 신뢰" }, UNIT = { read: "%", ret: "%p", stk: "화", rev: "개", cust: "명", foll: "%", lead: "명", mem: "명", inq: "건" };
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
const ucS = (s) => (s.uc?.stores || []).filter((x) => (x.months || 0) >= 1), ck = (s) => (s.chicken?.stores || []).filter((x) => (x.months || 0) >= 1), all = (L, k, v, a, b, d) => { for (const x of L) x[k] = cl((x[k] ?? d) + v, a, b); };
J.cs = { tag: "컨설팅", key: "자리", ok: (s) => !!s.cs?.open, where: () => "화면 앞", inc: ["컨설팅", "컨설팅 광고·수수료"], give(s, o, out) { const C = s.cs; if (o.rev) { C.reviews = Math.max(0, (C.reviews || 0) + o.rev); out.push(`컨설팅 후기 ${pm(o.rev)}개`); } if (o.lead) { C.refer = Math.max(0, (C.refer || 0) + o.lead); out.push(`상담 신청 ${pm(o.lead)}명`); } } };
J.insta = { tag: "인별", key: "계정", ok: (s) => (s.ins?.f || 0) >= 300, where: () => "내 계정", inc: ["인별 수익", "인별 비용"], give(s, o, out) { const I = s.ins; if (o.real) { I.real = cl(I.real + o.real, 0, 100); out.push(`진짜 사람 신뢰도 ${pm(o.real)}`); } if (o.fan) { I.fan = cl((I.fan ?? 40) + o.fan, 0, 100); out.push(`팬심 ${pm(o.fan)}`); } if (o.foll) { I.f = Math.max(0, Math.round(I.f * (1 + o.foll / 100))); out.push(`팔로워 ${pm(o.foll)}%`); } } };
J.petsit = { tag: "펫시팅", key: "집", ok: (s) => (s.petsit?.homes || []).length > 0, where: (s, k) => { const L = s.petsit.homes; return L.length ? L[Math.floor(hs(s, "wh" + k) * L.length)].n : "단골집"; }, inc: ["펫시팅 수입", "펫시팅 비용"], give(s, o, out) { const C = s.petsit; if (o.trust) { all(C.homes, "trust", o.trust, 0, 100, 50); out.push(`보호자 신뢰 ${pm(o.trust)}`); } if (o.star) { C.rating = cl((C.rating || 4.5) + o.star, 3.2, 5); out.push(`별점 ${pm(o.star, 2)}`); } if (o.inq) { C.inq = Math.max(0, (C.inq || 0) + o.inq); out.push(`문의 ${pm(o.inq)}건`); } } };
J.ucafe = { tag: "무인카페", key: "매장", ok: (s) => ucS(s).length > 0, where: (s, k) => { const L = ucS(s); return L.length ? L[Math.floor(hs(s, "wh" + k) * L.length)].name || "우리 매장" : "우리 매장"; }, inc: ["무인카페 매출", "무인카페 비용"], give(s, o, out) { if (o.star) { all(ucS(s), "rating", o.star, 3, 5, 4); out.push(`별점 ${pm(o.star, 2)}`); } if (o.buzz) { all(ucS(s), "buzz", o.buzz, 0, 100, 0); out.push(`입소문 ${pm(o.buzz)}`); } } };
J.club = { tag: "취미 모임", key: "모임", nm: { sat: "회원 만족" }, ok: (s) => !!s.club?.kind && (s.club.members || 0) >= 3, where: () => "모임", inc: ["모임 회비", "모임 비용"], give(s, o, out) { const C = s.club; if (o.sat) { C.sat = cl((C.sat ?? 60) + o.sat, 0, 100); out.push(`회원 만족 ${pm(o.sat)}`); } if (o.mem) { const n = X.clubCap ? Math.min(o.mem, Math.max(0, X.clubCap(s) - C.members)) : o.mem; if (n > 0) { C.members += n; out.push(`회원 ${pm(n)}명`); } else { C.wait = (C.wait || 0) + o.mem; out.push(`대기 ${pm(o.mem)}명`); } } } };
J.pioneer = { tag: "취미 개척", key: "취미", ok: (s) => !!s.pioneer?.groups?.[0]?.made, where: (s) => X.pnName?.(s) || "이 취미", inc: ["취미 개척 수입", "취미 개척 비용"], give(s, o, out) { const P = s.pioneer; if (o.fame) { P.fame = cl((P.fame || 0) + o.fame, 0, 100); out.push(`이름값 ${pm(o.fame)}`); } if (o.skill) { P.skill = cl((P.skill || 0) + o.skill, 0, 100); out.push(`실력 ${pm(o.skill)}`); } } };
J.chicken = { tag: "치킨집", key: "가게", ok: (s) => ck(s).length > 0, where: () => "가게", inc: ["치킨 매출", "치킨 비용"], give(s, o, out) { if (o.star) { all(ck(s), "rating", o.star, 3, 5, 4.4); out.push(`별점 ${pm(o.star, 2)}`); } if (o.buzz) { all(ck(s), "buzz", o.buzz, 0, 100, 0); out.push(`입소문 ${pm(o.buzz)}`); } if (o.morale) { all(ck(s), "morale", o.morale, 0, 100, 60); out.push(`가게 사기 ${pm(o.morale)}`); } } };
J.tutoring = { tag: "화상과외", key: "반", nm: { sat: "학생 만족" }, ok: (s) => (s.tutoring?.studs || []).length > 0, where: () => "수업", inc: ["화상과외 수업료", "화상과외 비용"], give(s, o, out) { const L = s.tutoring.studs; if (o.sat) { all(L, "sat", o.sat, 0, 100, 60); out.push(`학생 만족 ${pm(o.sat)}`); } if (o.par) { all(L, "par", o.par, 0, 100, 60); out.push(`학부모 신뢰 ${pm(o.par)}`); } } };
var X = X || {}; export function use(o) { X = { ...(X || {}), ...o }; }  
const T = (j) => GEN.GUEST?.[j] || {}, hs = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:gu:${k}`), rng = (s, k, a, b) => a + Math.floor(hs(s, k) * (b - a + 1));
const G = (s, j) => { const g = ((s.gu ||= {})[j] ||= {}); g.t ??= -99; g.h ||= {}; g.b ||= []; return g; }, WK = (s, j) => (j === "webnovel" ? `${s.webnovel?.done || 0}:${s.webnovel?.work?.n || ""}` : 0),   liveW = (s, j) => (j === "pr" ? rooms(s).map((x) => x.name) : j === "airbnb" ? units(s).map((x) => x.name) : j === "carwash" ? bases(s).map((x) => x.n) : null), busy = (L) => L.some((x) => x && (x.kind === "event" || x.kind === "story" || x.kind === "year"));
const pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`, bare = (t) => String(t || "").replace(/\{(나|지문)\}/g, "");
const fill = (t, w) => String(t || "").replace(/\{(방|동네|매장|취미)(?::([^/{}]+)\/([^{}]+))?\}/g, (_, k, a, b) => (a ? jo(w, a, b) : w));
const turn = (s, j, k) => { const L = T(j)[k]; if (!L?.length) return null; const g = G(s, j), i = (g.i ||= {}), n = i[k] || 0; i[k] = n + 1; const o = L.map((_, x) => x).sort((a, b) => hs(s, `${j}${k}${a}`) - hs(s, `${j}${k}${b}`)); return L[o[n % L.length]]; };
 
function norm(s, j, g, p) { const o = {}; for (const [k, v0] of Object.entries(g || {})) { if (!v0) continue; let v = v0; const u = v > 0 ? GU[j].up?.[k] ?? GU.up[k] : GU[j].dn?.[k]; if (u) { const a = Math.abs(v) * u; v = Math.sign(v) * (k === "star" ? Math.max(0.01, r2(a)) : Math.max(1, Math.round(a))); } if (k === "cash") v = Math.round(v * (p || pi(s))); o[k] = v; } if (j === "insta" && o.fan > 0 && (s.ins?.fan ?? 40) >= 90 && s.ins?.real != null) { o.real = 1; delete o.fan; }   if (j === "carwash" && !bases(s).length) { delete o.sat; delete o.cust; } return o; }
const tell = (s, j, g) => Object.entries(norm(s, j, g)).map(([k, v]) => (k === "cash" ? `돈 ${v > 0 ? "+" : "−"}${won(Math.abs(v))}` : `${(k === "mem" && X.clubCap && s.club.members >= X.clubCap(s) ? "대기" : J[j].nm?.[k]) || NAME[k]} ${pm(v, k === "star" ? 2 : 0)}${UNIT[k] || ""}`)).join(" · ");
export function give(s, j, g, out, own, p) { const o = norm(s, j, g, p); if (o.cash) { s.cash += o.cash; addMoney(s, o.cash > 0 ? "inc" : "exp", J[j].inc[o.cash > 0 ? 0 : 1], Math.abs(o.cash)); out.push(`돈 ${o.cash > 0 ? "+" : "−"}${won(Math.abs(o.cash))}`); } J[j].give(s, o, out); if (own && o.mental) { s.mental = cl(s.mental + o.mental, 0, 100); out.push(`멘탈 ${pm(o.mental)}`); } }
const effOf = (g) => ({ ...(g?.mental ? { mental: g.mental } : {}), ...(g?.hp ? { hp: g.hp } : {}) });
 
const CASE = (j) => T(j).case || [], find = (j, id) => CASE(j).find((x) => x.id === id);
function draw(s, j) {  
  const g = G(s, j), n = Object.values(g.h).reduce((a, x) => a + x.n, 0), L = CASE(j).filter((x) => !J[j].skip?.(s, x)); if (!L.length) return null; const fresh = n < 2 && L.some((x) => x.first) ? L.filter((x) => x.first) : L;
  const x = fresh.map((y) => [y, (g.h[y.id]?.n || 0) * 10 + ((g.lid || []).includes(y.id) ? 25 : 0) + hs(s, `${y.id}:${g.h[y.id]?.n || 0}`) * 3]).sort((a, b) => a[1] - b[1])[0][0], h = (g.h[x.id] ||= { n: 0, v: {} });
  const v = [0, 1, 2].map((k) => [k, (x.id === "pg_08" && k === 2 && (s.cal < 4 || s.cal > 9) ? 99 : 0)   + (h.v[k] || 0) * 10 + (g.last === k ? 0.4 : 0) + hs(s, `v${x.id}:${k}`)]).sort((a, b) => a[1] - b[1])[0][0]; h.n++; h.v[v] = (h.v[v] || 0) + 1; g.last = v; g.lid = [x.id, ...(g.lid || [])].slice(0, 4);   return [x, v];
}
function caseScene(s, j, x, v) { const w = J[j].where(s, x.id + s.t), p = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][Math.floor(hs(s, "o" + x.id + s.t) * 6)], lead = turn(s, j, "lead");
  return { kind: "event", tag: J[j].tag, title: x.n, ...bgOf(j), onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "case", id: x.id, v, p }, text: `${lead && hs(s, "ld" + s.t) < 0.4 ? fill(lead, w) + " " : ""}${row(j, fill(x.v[v].x, w))}`,
    choices: p.map((i) => { const e = i === v ? GU[j].hit : GU[j].miss; return { t: fill(x.c[i], w), eff: effOf(e), text: fill(x.v[v].r[i], w) }; }) }; }
const bgOf = (j) => ({ bg: { pr: "partyroom", tarot: "tarot", webnovel: "home", cs: "consult", insta: "home", ucafe: "ucafe", club: "cafe", pioneer: "studio", tutoring: "home", chicken: "ch_area1" }[j] || "apt" });
const row = (j, t) => (J[j].lines ? String(t).replace(/ (\{지문\}["“])/g, "\n$1").replace(/(\{지문\}["“][^"”]*["”]) /g, "$1\n") : t);  
export function month(s, j, notes, scenes, m) {  
  if (!on() || !(T(j).case || T(j).guest || T(j).user) || !J[j].ok(s)) return; const g = G(s, j), n0 = notes.length, say = (t, o) => notes.push(`${J[j].tag}: ${bare(t)}${o?.length ? ` (${o.join(" · ")})` : ""}`);
  g.b = g.b.filter((x) => s.t - x.t <= 24 && (x.wk == null || x.wk === WK(s, j) || !PLOT.has(`${x.id}.${x.v || 0}`)));   const b = g.b.find((x) => s.t - x.t >= GU.back); if (b) { g.b = g.b.filter((x) => x !== b); const x = find(j, b.id), o = []; if (x && (x.back || x.v?.[b.v || 0]?.back)) { give(s, j, GU[j].back, o, 1); say(fill(x.v?.[b.v || 0]?.back || (Array.isArray(x.back) ? x.back[b.v || 0] : x.back), b.w), o); } }
  if (g.rf != null && s.t > g.rf) { g.rf = null; const o = [], l = turn(s, j, "ref"); if (l) { give(s, j, GU[j].ref, o); say(fill(l, J[j].where(s, "rf" + s.t)), o); } }  
  if (busy(scenes)) return; const late = s.age >= GU.split, C = late ? GU.cal2 : GU.cal, d = s.t - g.t;
  if (m >= GU[j].m0 && s.cal !== 12 && d >= 3 && (C.includes(s.cal) || (g.t > 0 && d >= (late ? 7 : 4)))) { if (j === "airbnb") { const sc = trioScene(s, trio(s)); if (sc) { g.t = s.t; scenes.push(sc); return; } } const y = j === "airbnb" ? null : draw(s, j); if (y) { g.t = s.t; scenes.push(caseScene(s, j, ...y)); return; } }
  if (j === "airbnb" ? again(s, scenes) : users(s, j, scenes, m)) return; if (small(s, j, scenes, m)) return;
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
  scenes.push({ kind: "event", tag: `에어씨앤씨 · ${x.n}`, title: "다시 온 문의", bg: "airbnb", onChoose: "guest", _nofold: true, noKin: 1, noLead: true, gu: { j: "airbnb", k: "again", id: x.id }, text: fill(x.back, w), choices: [{ t: fill(x.again?.[0]?.t || "그 방을 비워 둔다", w), sub: tell(s, "airbnb", ag), eff: effOf(ag), text: fill(x.again?.[0]?.r || "달력에 이름을 먼저 적었다. 적고 나서 값을 정했다.", w) }, { t: fill(x.again?.[1]?.t || "제값을 받고 재운다", w), sub: tell(s, "airbnb", pay), eff: {}, text: fill(x.again?.[1]?.r || "값을 다 받았다. 다음에도 저 값이면 온단다.", w) }] }); { const c = scenes.at(-1); if (sw) c.choices.reverse(); Object.assign(c.gu, { g: sw ? [pay, ag] : [ag, pay], p: pi(s) }); } return true; }
 
const US = (j) => T(j).user || [];
 
const CLU = (s) => (T("club").user || []).filter((y) => T("club").pn?.[y.id]?.length === 2 && s.gu?.pioneer?.us?.[y.id]?.cl).map((y) => ({ ...y, ch: [y.ch[0], ...T("club").pn[y.id].map((c, k) => (s.pioneer?.fromCl?.hd ? { ...c, a: T("club").handed?.[`${y.id}.${k}.a`] || c.a, b: T("club").handed?.[`${y.id}.${k}.b`] || c.b }   : c))] })), USS = (s, j) => (j === "pioneer" ? [...US(j), ...CLU(s)] : US(j));
export function carry(s) { if (!on() || !T("club").pn) return; const c = s.gu?.club?.us || {}, us = (G(s, "pioneer").us ||= {}); for (const id of Object.keys(c)) if (c[id].n >= 1 && c[id].n < 3 && T("club").pn[id] && !us[id]) { us[id] = { ...c[id], cl: 1, t: Math.max(c[id].t, s.t - 9) }; c[id].n = 3;   } }
function users(s, j, scenes, m) { const g = G(s, j), U = (g.us ||= {}), c = GU.us; if (s.cal === 12 || m < GU[j].us0 || s.t - (g.usL ?? -99) < c.rest) return false;
  let x = USS(s, j).filter((y) => U[y.id] && U[y.id].n < 3 && !(j === "club" && s.gu?.pioneer?.us?.[y.id]?.cl) && s.t - U[y.id].t >= (U[y.id].n === 1 ? rng(s, "u2" + y.id, ...(y.late ? GU.lmid : c.mid)) : rng(s, "u3" + y.id, ...(y.late ? GU.llate : c.late)))).sort((a, b) => U[a.id].t - U[b.id].t)[0];
  if (!x) { if (s.t < (g.usT ?? 0)) return false; x = US(j).filter((y) => !U[y.id] && !(j === "club" && y.id === "lu_04" && ["run", "photo", "travel"].includes(s.club?.kind))   && (!y.late || s.age >= GU.lateAge) && !(s.age > 45.5 && !y.late && T(j).user.some((z) => z.late))  ).sort((a, b) => (s.age >= GU.lateAge ? (b.late || 0) - (a.late || 0) : 0) || hs(s, a.id) - hs(s, b.id))[0]; if (!x) return false; g.usT = s.t + rng(s, "ug" + s.t, ...(Object.keys(U).length < 2 ? c.gap : x.late ? c.gap : c.gap2)); if (US(j).some((y) => y.late) && s.age < GU.lateAge && s.age + (g.usT - s.t) / 12 > GU.lateAge) g.usT = Math.max(s.t + c.rest, s.t + Math.ceil((GU.lateAge - s.age) * 12)); }
  const u = (U[x.id] ||= { n: 0, a: -1, w: J[j].where(s, x.id) }), LW = liveW(s, j); if (u.cl) u.w = J[j].where(s, x.id); if (LW?.length && !LW.includes(u.w)) u.w = J[j].where(s, x.id);   u.n++; u.t = s.t; g.usL = s.t; scenes.push(userScene(s, j, x, u.n - 1, u.a, u.w)); return true; }
const userScene = (s, j, x, k, a, w) => { const c = x.ch[k]; return { kind: "event", tag: `${J[j].tag} · ${x.nm}`, title: c.t, ...bgOf(j), onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "user", id: x.id, ch: k }, text: fill(k ? (a === 0 ? c.a : c.b) : c.x, w), choices: c.c.map((y) => ({ t: fill(y.t, w), sub: tell(s, j, y.g), eff: effOf(y.g), text: fill(y.r, w) })) }; };
const FAR = /전화|화상|화면|스피커폰|수화기/, PLOT = new Set(["wg_03.0", "wg_05.2", "wg_06.2", "wg_07.2", "wg_08.2", "wg_09.0", "wg_11.0", "wg_11.1", "wg_15.2", "wg_16.1"]);  
 
const smOk = (s, j, x) => (!x.w || x.w === (s.pioneer?.wy?.k || "teach")) && (!x.op || (s.club?.opN || 1) >= x.op) && !(x.in && ["run", "photo", "travel"].includes(s.club?.kind)) && !(x.no && x.no.includes(s.pioneer?.groups?.[0]?.hb)) && (!x.sp || (s.petsit?.homes || []).some((h) => X.psSp?.(h) === x.sp)) && (!x.stf || (s.petsit?.staff || 0) > 0) && (!x.co || atWork(s)) && (!x.cal || x.cal.includes((s.cal % 12) + 1))   && !(x.id === "pn_s10" && !((s.pioneer?.g || 0) >= 2))  ;
function small(s, j, scenes, m) { const L = T(j).small, g = G(s, j); if (!L?.length || s.cal === 12 || m < 2 || s.t < (g.smT || 0)) return false; const y = m / 12, H = (g.sm ||= {}), P = L.filter((x) => H[x.id] == null && y >= x.y[0] && y < x.y[1] && (!x.w || x.w === (s.pioneer?.wy?.k || "teach")) && (!x.op || (s.club?.opN || 1) >= x.op)), C = P.filter((x) => smOk(s, j, x)); if (!C.length) return false;
  const x = C.sort((a, b) => (b.cal ? 1 : 0) - (a.cal ? 1 : 0) || a.y[1] - b.y[1] || hs(s, a.id) - hs(s, b.id))[0], left = Math.max(1, (Math.min(x.y[1], y + Math.max(1, 50 - s.age)) - y) * 12); H[x.id] = s.t; g.smT = s.t + cl(Math.floor((left / Math.max(1, P.filter((z) => z.y[1] === x.y[1]).length)) * GU.smK), 2, 16); scenes.push(smallScene(s, j, x)); return true; }
const smallScene = (s, j, x) => { const w = J[j].where(s, x.id); return { kind: "event", tag: J[j].tag, title: fill(x.t, w), ...bgOf(j), onChoose: "guest", _nofold: true, noKin: 1, gu: { j, k: "small", id: x.id }, text: fill(x.x, w), choices: x.c.map((y) => ({ t: fill(y.t, w), sub: tell(s, j, y.g), eff: effOf(y.g), text: fill(y.r, w) })) }; };
 
export function choose(s, i, sc) { const f = sc?.gu, out = []; if (!f || !J[f.j]) return out; const g = G(s, f.j);
  if (f.k === "case") { const hit = f.p[i] === f.v; give(s, f.j, hit ? GU[f.j].hit : GU[f.j].miss, out); if (!(hit && f.j === "tarot" && (g.ok || 0) % 3 === 2 && FAR.test(find(f.j, f.id)?.v[f.v].x || "")))   g[hit ? "ok" : "no"] = (g[hit ? "ok" : "no"] || 0) + 1; if (hit) keepUp(s, f.j, out, f.id); if (hit && f.j === "petsit" && s.petsit && T("petsit").noteOk) { const l = noteAdd(s, f.id, f.v); if (l) out.push(`수첩에 한 줄: "${l}"`); } if (hit) g.b.push({ id: f.id, v: f.v, t: s.t, w: J[f.j].where(s, f.id + s.t), ...(f.j === "webnovel" ? { wk: WK(s, f.j) } : {}) }); return out; }
  if (f.k === "trio") { const x = who(f.p[i]); if (x) { give(s, f.j, x.g, out); const h = (g.h[x.id] ||= { n: 1 }), re = h.v === 1; Object.assign(h, { v: 1, t: s.t }); if (!re)   (g.ag ||= []).push({ id: x.id, t: s.t + rng(s, "ag" + x.id, ...GU.airbnb.again), w: f.w }); g.ok = (g.ok || 0) + 1; keepUp(s, f.j, out); } return out; }
  if (f.k === "again") { give(s, f.j, f.g?.[i] || (i === 0 ? { nb: 2 } : { cash: 12 }), out, false, f.p  ); return out; }
  if (f.k === "small") { give(s, f.j, (T(f.j).small || []).find((y) => y.id === f.id)?.c[i]?.g, out); return out; }
  const x = USS(s, f.j).find((y) => y.id === f.id); if (x) give(s, f.j, x.ch[f.ch].c[i]?.g, out); const u = g.us?.[f.id]; if (u && f.ch === 0) u.a = i; return out; }
 
export const PNT = { max: 3, tr: 8, star: 0.02, bad: { tr: -3, mental: -1, hp: -1 } };
const noteT = (n) => bare(find("petsit", n.i)?.c?.[n.v] || "");
function noteAdd(s, i, v) { const C = s.petsit, t = noteT({ i, v }); if (!t || (C.nt || []).some((n) => noteT(n) === t)) return ""; C.nt = [...(C.nt || []), { i, v }].slice(-PNT.max); return t; }
export const notes = (s) => (on() ? (s.petsit?.nt || []).map(noteT).filter(Boolean) : []), noteTips = (s) => (on() ? (s.petsit?.nt || []).map((n) => TIPN[tipK(n)]) : []);
 
export const TIPN = { wait: "기다린다", look: "살핀다", tell: "묻고 알린다", move: "치우고 막는다", near: "곁에 있는다" };
const TIPK = "move near near|tell near wait|move wait near|near wait tell|wait look tell|near move look|near tell look|move wait move|tell tell tell|near move tell|move wait look|move look tell|near tell near|move near near|move wait near|move tell move|look wait near|move near wait|wait tell move|move near look".split("|").map((x) => x.split(" "));  
export const tipK = (n) => TIPK[+String(n?.i).slice(3) - 1]?.[n?.v] || "look";
const evK = (s) => (s._psEv?.id === "sp" ? s._psEv.ev : s._psEv?.id), noteOk = (s) => T("petsit").noteOk || {}, okFor = (s) => Object.keys(noteOk(s)).filter((k) => k.split(".")[0] === evK(s)).map((k) => k.split(".")[1]);
export const noteFit = (s, i) => okFor(s).includes(tipK(s.petsit?.nt?.[i]));  
export function withNote(s, sc) { if (!on() || !sc || !s.petsit?.nt?.length || !s._psEv?.h || !okFor(s).length) return sc; s._psEv.nt = sc.choices.length; const back = { ...sc, choices: sc.choices.map((c) => ({ ...c })) }; sc.choices = [...sc.choices, { t: "📒 수첩을 편다", sub: `손님 일로 적어 둔 ${s.petsit.nt.length}줄`, eff: {}, text: "가방 옆주머니에서 수첩을 꺼냈다." }]; sc.psBack = back; return sc; }
export function openNote(s, sc) { const L = s.petsit?.nt || [], b = sc?.psBack; if (!L.length || !b) return; s.sceneQ.unshift({ kind: "event", tag: "펫시팅", title: "수첩에 적어 둔 것", ...(b.bg ? { bg: b.bg } : {}), onChoose: "ps_note", _nofold: true, noKin: 1, psBack: b, text: `${b.text.replace(/ \(업의 이해도[^)]*\)/, "")}\n\n이 일에 맞는 줄이 있을까?`,
  choices: [...L.map((n) => ({ t: `"${noteT(n)}"`, sub: `요령: ${TIPN[tipK(n)]}`, eff: {}, text: "" })), { t: "수첩을 덮는다", eff: {}, text: "수첩을 도로 넣었다. 이번에는 다른 수를 찾는다." }] }); }
export function useNote(s, i, sc) { const C = s.petsit, n = C.nt?.[i]; if (!n) { if (sc?.psBack) s.sceneQ.unshift(sc.psBack); return null; } const k = tipK(n), fit = noteFit(s, i), x = fit ? noteOk(s)[`${evK(s)}.${k}`] : turn(s, "petsit", `ng_${k}`) || ""; C.nt = C.nt.filter((_, j) => j !== i); if (!C.nt.length) delete C.nt; if (!fit && sc?.psBack) s.sceneQ.unshift(sc.psBack);   s._sceneText = String(x).replace(/\{한줄\}/g, noteT(n)); return fit; }
export const hitOf = (sc) => (sc?.gu?.k === "case" ? sc.gu.p.indexOf(sc.gu.v) : -1);  
export const MONEY = { cs: { inc: ["컨설팅"], exp: ["컨설팅 광고·수수료"] }, insta: { inc: ["인별 수익"], exp: ["인별 비용"] }, tarot: { inc: ["타로 상담료"], exp: ["타로 비용"] }, pr: { inc: ["파티룸 매출"], exp: ["파티룸 비용"] }, airbnb: { inc: ["에어씨앤씨 매출"], exp: ["에어씨앤씨 비용"] } };  
 
const KS = (j) => T(j).keepsake || [], ksN = (s, j) => Math.min(KS(j).length, Math.floor((s.gu?.[j]?.ok || 0) / (j === "airbnb" ? 4 : 3))), ksL = (s, j) => KS(j).map((x, i) => [x, hs0(s, "ks" + j + i)]).sort((a, b) => a[1] - b[1]).slice(0, ksN(s, j)).map((x) => x[0]);
const hs0 = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:gu:${k}`);
function keepUp(s, j, out, id) { if (T(j).case?.[0]?.ks) { const g = G(s, j), x = find(j, id); g.kl ||= []; if (x?.ks && !g.kl.includes(id)) { g.kl.push(id); out.push(`선반에 하나 늘었다: ${x.ks.n}`); log(s, `${J[j].tag}: ${KSN[j]} · ${x.ks.n}`, "work"); } if ((g.ok || 0) % GU.refN === 0 && T(j).ref?.length) g.rf = s.t; return; }   const n = ksN(s, j), g = G(s, j); if (n > (g.ks || 0)) { g.ks = n; const x = ksL(s, j).at(-1); if (x) { out.push(`선반에 하나 늘었다: ${x.n}`); log(s, `${J[j].tag}: ${KSN[j]} · ${x.n}`, "work"); } } }
const KSN = { pr: "손님이 두고 간 것", carwash: "차에서 나온 것", airbnb: "냉장고에 남은 것", tarot: "손님이 준 것", webnovel: "독자가 만든 것", cs: "멘티가 남긴 것", insta: "모아 둔 DM", petsit: "보호자가 준 것", ucafe: "매장에 남은 것", club: "회원이 두고 간 것", pioneer: "사람들이 들고 온 것" };
export const shelf = (s, j) => (on() && T(j).case?.[0]?.ks ? { t: KSN[j], n: (s.gu?.[j]?.kl || []).length, max: CASE(j).length, L: (s.gu?.[j]?.kl || []).map((id) => find(j, id)?.ks).filter(Boolean).reverse() } : on() && KS(j).length ? { t: KSN[j], n: ksN(s, j), max: KS(j).length, L: ksL(s, j).reverse() } : null);  
export const count = (s, j) => (on() ? s.gu?.[j]?.ok || 0 : 0);  
export const LIST = (j) => [...CASE(j).map((x) => x.id), ...US(j).map((x) => x.id)];
export const night = (j) => ({ tag: J[j].tag, ok: (s) => on() && J[j].ok(s), give: (s, g, out) => { const r = { ...g }; delete r.cash; delete r.mental; delete r.hp; give(s, j, r, out); } });
export function check() { const E = [], KEY = { pr: ["star", "rev", "buzz", "know"], carwash: ["sat", "cust", "gear"], tarot: ["rep", "rev", "reg"], webnovel: ["read", "ret", "stk"], cs: ["rev", "lead"], insta: ["fan", "foll"], petsit: ["trust", "star", "inq"], ucafe: ["star", "buzz"], club: ["sat", "mem"], pioneer: ["fame", "skill"], chicken: ["star", "buzz", "morale"], tutoring: ["sat", "par"] };
  for (const j in KEY) { if (!T(j).case && !T(j).user) continue; const ids = {}, K = ["cash", "mental", "hp", ...KEY[j]], key = J[j].key, chk = (id, t) => { for (const m of String(t).matchAll(/\{([^}:]+)/g)) if (!["나", "지문", key].includes(m[1])) E.push(`${id} 모르는 자리 {${m[1]}}`); };
    for (const x of CASE(j)) { if (ids[x.id]) E.push(`${x.id} 겹침`); ids[x.id] = 1; if (x.c?.length !== 3 || x.v?.length !== 3 || !x.n || (x.ks ? !x.ks.n || !x.ks.d || x.v.some((v) => !v.back) : !x.back) || (Array.isArray(x.back) && (x.back.length !== 3 || x.back.some((b) => !b)))) E.push(`${x.id} 꼴`); chk(x.id, [].concat(x.back || x.v.map((v) => v.back)).join("")); for (const v of x.v || []) { if (!v.x || v.r?.length !== 3 || v.r.some((r) => !r)) E.push(`${x.id} 글`); chk(x.id, v.x + v.r.join("")); } }
    for (const x of US(j)) { if (x.ch?.length !== 3) E.push(`${x.id} 장 수`); (x.ch || []).forEach((c, k) => { if (k ? !(c.a && c.b) : !c.x) E.push(`${x.id} ${k + 1}장 글`); chk(x.id, [c.x, c.a, c.b, ...c.c.map((y) => y.r)].join("")); if (c.c?.length !== 2) E.push(`${x.id} 보기 수`); for (const y of c.c || []) { if (!y.t || !y.r || !Object.keys(y.g || {}).length) E.push(`${x.id} ${k + 1}장 보기`); for (const q of Object.keys(y.g || {})) if (!K.includes(q)) E.push(`${x.id} 모르는 효과 ${q}`); } }); }
  }
  for (const x of T("airbnb").guest || []) { if (!KIND.includes(x.k) || !x.n || !x.f || !x.x || !x.r || !x.no || !x.back) E.push(`${x.id} 꼴`); if (x.again && (x.again.length !== 2 || x.again.some((a) => !a.t || !a.r))) E.push(`${x.id} 다시 온 답`); for (const q of Object.keys(x.g || {})) if (!["cash", "star", "nb", "mental", "hp"].includes(q)) E.push(`${x.id} 모르는 효과 ${q}`); }
  return E; }
export function demo(s, j, id, k = 0, a = 0) { if (j === "airbnb") { if (id === "case") return trioScene(s, trio(s)); const g = G(s, j); g.ag = [{ id, t: s.t, w: J[j].where(s, id) }]; const L = []; again(s, L); return L[0] || null; } if (id === "case" || !id) { const y = draw(s, j); return y ? caseScene(s, j, ...y) : null; } const x = find(j, id); if (x) return caseScene(s, j, x, cl(k, 0, 2)); const sm = (T(j).small || []).find((y) => y.id === id); if (sm) return smallScene(s, j, sm); const u = US(j).find((y) => y.id === id); if (!u) return null; const w = J[j].where(s, id); (G(s, j).us ||= {})[id] = { n: k + 1, t: s.t, a, w }; return userScene(s, j, u, k, a, w); }  
F4.useNight({ cs: night("cs"), insta: night("insta"), petsit: night("petsit"), pioneer: night("pioneer"), pr: night("pr"), carwash: night("carwash"), airbnb: night("airbnb"), tarot: night("tarot") });
export const alt = (s, j, k, first) => { if (!on() || !T(j)[k]?.length) return null; const g = G(s, j), n = (g.al ||= {})[k] || 0; g.al[k] = n + 1; return first && n === 0 ? null   : turn(s, j, k); };  
export const slot = (t, m) => (t ? String(t).replace(/\{([가-힣]+\d?)(?::([^/{}]+)\/([^{}]+))?\}/g, (x, k, a, b) => (!(k in m) ? x : a ? jo(m[k], a, b) : m[k])) : null);  
export const pack = (j, k) => (on() ? T(j)[k] || null : null);
export const ready = (j) => !!T(j).case;
