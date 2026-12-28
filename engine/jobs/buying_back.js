 
 
 
 
 
 
import { won, jo, addMoney } from "../core.js";
import * as GEN from "../../gen/data.js";
import * as F4 from "../fun4.js";
import { atWork } from "../leave.js";  
const ENV = typeof process !== "undefined" ? process.env || {} : {}, hash = () => (typeof location !== "undefined" ? location.hash || "" : "");
export const BB = { wait: 3, cal: [1, 4, 7, 10], split: 35, gap: [6, 12], echo: 3, k: { cash: 0.6, star: 0.5, spec: 0.6 }  , small: { first: 2, gap: [[3, 4, 6], [8, 7, 9], [13, 14, 19], [99, 13, 19]] }  , early: { from: 30, to: 35, first: [0, 5], gap: [7, 10] }, th: { comp: [0.5, 0.4], ret: [0.085, 0.085], cert: [0.06, 0.19], short: [7, 4] } };
if (ENV.BYBB) Object.assign(BB, JSON.parse(ENV.BYBB));  
export const on = () => ENV.BYBACK !== "0" && !/-bybackoff/i.test(hash());
export const closeOn = () => ENV.BYCLOSE !== "0" && !/-bycloseoff/i.test(hash());
const T = () => GEN.BYBACK || {}, cl = (v, a, b) => Math.max(a, Math.min(b, v)), pct = (v) => Math.round(v * 100), pi = (s) => s.pi || 1;
const hs = (s, k) => F4.h01(`${s.seed}:${s.ng?.n || 1}:bb:${k}`), bb = (B) => (B.bb ||= { h: {}, q: [] });
const busy = (scenes) => scenes.some((x) => x && (x.kind === "event" || x.kind === "story" || x.kind === "year"));

 
export function kindOf(it) { const H = BB.th, L = [["comp", (it.comp - H.comp[0]) / H.comp[1]], ["ret", (it.ret - H.ret[0]) / H.ret[1]], ["cert", (it.cert - H.cert[0]) / H.cert[1]], ["short", (H.short[0] - it.life) / H.short[1]]].sort((a, b) => b[1] - a[1]); return L[0][1] > 0 ? L[0][0] : "calm"; }  
const rg = (a, f) => { const x = f(a[0]), y = f(a[1]); return x === y ? `${x}` : `${x}~${y}`; };
export function mark(s, it, see, z = 0) {  
  if (!on()) return; const k = kindOf(it), S = { comp: () => `경쟁 ${rg(see.comp, pct)}%`, ret: () => `반품률 ${rg(see.ret, pct)}%`, cert: () => `인증 위험 ${rg(see.cert, pct)}%`, short: () => `유행 수명 ${rg(see.life, Math.round)}달`, calm: () => `반품률 ${rg(see.ret, pct)}%` };
  it.pk = { k, s: S[k](), t: s.t, ...(z ? { z } : {}) };  
}
const fill = (s, it, t, v) => String(t || "").replace(/\{물건(?::([^/{}]+)\/([^{}]+))?\}/g, (_, a, b) => (a ? jo(it?.n || "물건", a, b) : it?.n || "물건")).split("{돈}").join(won(Math.abs(Math.round((v || 0) * pi(s)))));
const kc = (v) => (v > 0 ? Math.max(1, Math.round(v * BB.k.cash)) : v || 0), ks = (v) => (v > 0 ? Math.max(0.01, Math.round(v * BB.k.star * 100) / 100) : v), kp = (v) => (v > 0 ? Math.max(1, Math.round(v * BB.k.spec)) : v);
const effOf = (s, c) => { const e = { ...(c?.e || {}) }; if (c?.cash) { e.cash = Math.round(kc(c.cash) * pi(s)); e.cashAs = c.cash > 0 ? "구매대행 수입" : "구매대행 비용"; } return e; };
const costOf = (c) => (c.cash < 0 ? -c.cash : c.ck ? Math.max(0, -(c.ok?.cash || 0), -(c.ng?.cash || 0)) : 0);  
function mk(s, x, it, tag) {
  return { kind: "event", tag, title: x.t, bg: x.bg || (x.wh ? "store" : "online"), onChoose: "by_back", bb: { id: x.id, it: it?.id, nm: it?.n, cat: it?.cat }, _nofold: true, ...(x.nk ? { noKin: 1 } : {}), ...(x.wh || x.bg ? { view: x.bg || "store" } : {})  , text: fill(s, it, x.x),
    choices: x.c.map((c) => { const v = costOf(c), top = { t: fill(s, it, c.t, v || c.cash), ...(v ? { cost: Math.round(v * pi(s)) } : {}) };
      return c.ck ? { ...top, check: c.ck, ok: { text: fill(s, it, c.ok.r, c.ok.cash), eff: effOf(s, c.ok) }, ng: { text: fill(s, it, c.ng.r, c.ng.cash), eff: effOf(s, c.ng) } } : { ...top, text: fill(s, it, c.r, c.cash), eff: effOf(s, c) }; }) };
}
const ALL = () => [...(T().back || []), ...(T().early || []), ...(T().small || [])];
const find = (id) => ALL().find((x) => x.id === id);
const hasWh = (B) => !!(B.up?.wh || B.g?.wh);
const fits = (s, B, it, x, n) => (!x.late || s.age >= BB.split) && (!x.st || B.staff > 0) && (B.months || 0) >= (x.yr || 0) * 12 && (x.k !== "comp" || n >= (x.ms || 1)) && (!x.own || !it.pk.z) && (!x.mr || (it.rc?.r || 0) >= x.mr) && (!x.mn || (it.rc?.n || 0) >= x.mn);  
const textFor = (s, B, it, n, k = it.pk.k) => { const H = bb(B).h, L = (T().back || []).filter((x) => x.k === k && fits(s, B, it, x, n) && H[x.id] == null && (x.k !== "short" || it.life - it.age <= 3)   && (!x.nm || x.nm.includes(it.n)) && (!x.wh || (hasWh(B) && it.stock > 0))); if (!L.length) return k === "calm" ? null : textFor(s, B, it, n, "calm");   const own = L.filter((x) => x.nm); return (own.length ? own : L).slice().sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]; };  
export const held = (s, it) => it?.bk > 1 && s.t - it.bk < 6;
export const quiet = (it) => !!it?.bk;  
export const retNear = (s) => { const t = s.buying?.bb?.rt; return t != null && s.t - t < 12; };  
const tagOf = (it, x) => (x.k === "calm" ? `구매대행 · ${it.n}` : `구매대행 · 고를 때 ${it.pk.s}`);  
function lineOf(s, B, it, sell) {  
  const c = it.rc || { n: 0, p: 0, r: 0 }, q = `구매대행: ${it.n}. 고를 때 ${it.pk.s}`, mo = s.t - it.pk.t;
  if (it.pk.k === "comp") return sell > 0 ? `${q}, 지금 같은 걸 파는 곳은 ${sell}곳이에요.` : `${q}였는데, ${vary(s, "none") || "따라 파는 곳은 아직 없어요"}.`;
  if (it.pk.k === "ret") return c.n > 0 ? `${q}, 지금까지 ${c.n}건을 보내 ${c.r}건이 돌아왔어요.${c.n >= 20 && c.r / c.n < it.ret / 3 && vary(s, "few") ? ` ${vary(s, "few")}.` : ""}` : "";
  if (it.pk.k === "cert") return `${q}, 아직 서류를 묻는 연락은 없어요.`;
  if (it.pk.k === "short") { const l = Math.round(it.life - it.age); return `${q}, 고른 지 ${mo}달이 지났고 ${l > 0 ? `찾는 사람은 ${l}달쯤 더 있을 것 같아요.` : "이제 거의 안 찾아요."}`; }
  return c.n > 0 && Math.round(c.p) >= 1 ? `${q}, ${mo}달 동안 ${c.n}건이 나가 ${won(Math.round(c.p))}을 남겼어요.` : "";
}
export function month(s, notes, scenes, sellers) {  
  const B = s.buying; if (!on() || !B || (B.mode || 1) < 2) return; const P = bb(B);
  if (P.q?.length) { for (const e of P.q.filter((x) => s.t >= x.t)) { const c = branch(e); if (c?.n && !(find(e.id)?.need === "emp" && !(needOk(s, "emp") && atWork(s)))) { const L = [];   give(s, e, c.ng, c.nc, L); notes.push(`구매대행 「${find(e.id).t}」 그 뒤: ${fill(s, { n: e.nm }, c.n, c.nc)}${L.length ? ` (${L.join(" · ")})` : ""}`); } } P.q = P.q.filter((x) => s.t < x.t); }
  if (B.haltT > s.t) return;
  const slow = s.age >= BB.split && s.cal !== 12 && P.t != null && s.t - P.t >= BB.gap[1] + 3;   if (!BB.cal.includes(s.cal) && !slow) return early(s, B, P, scenes);
  const L = B.items.filter((it) => it.pk && !it.bk && s.t - it.pk.t >= BB.wait); if (!L.length) return;
  if (s.t - (P.t ?? -99) >= BB.gap[s.age < BB.split ? 0 : 1] && !busy(scenes)) {
    const C = L.map((it) => [it, textFor(s, B, it, sellers(it))]).filter((x) => x[1]).sort((a, b) => (a[0].pk.k === "calm") - (b[0].pk.k === "calm") || hs(s, a[0].id + s.t) - hs(s, b[0].id + s.t));
    if (C.length) { const [it, x] = C[0]; P.t = s.t; P.h[x.id] = s.t; it.bk = s.t; if (x.k === "ret") P.rt = s.t; scenes.push(mk(s, x, it, tagOf(it, x))); return; }
  }
  if (!BB.cal.includes(s.cal)) return; const it = L.filter((x) => !x.bn).sort((a, b) => a.pk.t - b.pk.t)[0]; if (!it) return; it.bn = 1; const l = lineOf(s, B, it, sellers(it)); if (l) notes.push(l);
}
const turn = (s, L, k, n) => (L?.length ? L[(Math.floor(hs(s, k) * L.length) + n) % L.length] : null);  
export const pickMsg = (s, it) => { const l = on() && it.pk ? turn(s, T().pick?.[it.pk.k], "pick" + it.pk.k, s.buying.pickN || 0) : null; return l ? fill(s, it, l) : null; };
const closeMsg = (s) => { const L = (T().close || []).filter((x) => typeof x === "string" || s.buying.staff > 0); const l = turn(s, L, "close", s.t); return l ? (typeof l === "string" ? l : l.t) : null; };
const vary = (s, k) => String(turn(s, T().lines?.[k], k, s.t) || "").replace(/\.$/, "");
const AD = { up: ["{물건} 신상 광고가 끝났는데도 찾는 사람이 이어져요", "광고를 껐는데 {물건} 문의는 안 꺼졌어요", "{물건:은/는} 광고 없이도 제 발로 팔려요", "광고비는 멈췄는데 {물건} 문의는 계속 와요", "{물건} 광고를 본 사람들이 친구를 데려왔어요"], dn: ["{물건} 신상 광고가 끝나자 문의도 같이 줄었어요", "{물건} 문의가 광고를 따라 집에 갔어요", "광고를 끄니 {물건} 문의함이 조용해요", "{물건:은/는} 여태 광고가 다 팔았나 봐요. 문의가 줄었어요", "{물건} 광고를 내린 날부터 문의가 뜸해요"] };
export const adLine = (s, up, names, pctUp) => `구매대행: ${fill(s, { n: names.join(", ") }, turn(s, AD[up ? "up" : "dn"], up ? "adu" : "add", s.t))}${up ? `(문의 +${pctUp}%)` : ""}.`;  
export const helpLine = (s, it) => { const l = on() ? turn(s, T().lines?.help, "help", s.buying.helpN = (s.buying.helpN || 0) + 1) : null; return l ? `구매대행: ${fill(s, it, l).split("{분야}").join(it.cat).replace(/\.$/, "")}.` : null; };
 
export function small(s, scenes) {
  const B = s.buying; if (!on() || !B || s.cal === 12 || B.haltT > s.t || (B.months || 0) < BB.small.first || busy(scenes)) return; const P = bb(B), y = B.months / 12; if (P.m > s.t) return;
  const L = (T().small || []).filter((x) => P.h[x.id] == null && y >= x.yr[0] && y < x.yr[1] && s.age >= (x.from || 0) && (x.m1 ? B.mode < 2 && !(B.done > 0)   : B.mode >= 2 && (B.done || 0) + (B.sold || 0) > 0) && (!x.st || B.staff > 0) && (!x.wh || hasWh(B)) && needOk(s, x.need) && (x.need !== "emp" || atWork(s))); if (!L.length) return;
  const x = L.sort((a, b) => (b.f || 0) - (a.f || 0)   || hs(s, a.id) - hs(s, b.id))[0], G = BB.small.gap.find((g) => y < g[0]); P.h[x.id] = s.t; P.m = s.t + G[1] + Math.floor(hs(s, "m" + s.t) * (G[2] - G[1] + 1)); scenes.push(mk(s, x, null, "구매대행"));
}
 
function early(s, B, P, scenes) {
  const E = BB.early; if (s.age < E.from || s.age >= E.to || s.cal === 12) return; if (P.e == null) P.e = s.t + E.first[0] + Math.floor(hs(s, "e0") * (E.first[1] - E.first[0] + 1));
  if (s.t < P.e || busy(scenes)) return; const L = (T().early || []).filter((x) => P.h[x.id] == null && needOk(s, x.need) && (x.need !== "emp" || atWork(s))); if (!L.length) return;
  const x = L.sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]; P.h[x.id] = s.t; P.e = s.t + E.gap[0] + Math.floor(hs(s, "e" + s.t) * (E.gap[1] - E.gap[0] + 1)); scenes.push(mk(s, x, null, "구매대행"));
}
const needOk = (s, n) => !n || (n === "emp" ? !(s.co?.quit || s.co?.fired) : n === "par" ? F4.has(s, "parents") : false);
 
const branch = (e) => { const c = find(e.id)?.c?.[e.i]; return c?.ck ? (e.ok ? c.ok : c.ng) : c; };
function give(s, e, g, cash, out) {  
  const B = s.buying, it = e.it ? B.items.find((x) => x.id === e.it) : B.items.find((x) => !(x.stock > 0)) || B.items[0]  , cat = e.cat || it?.cat, pm = (v, d = 0) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`;
  if (cash) { const v = Math.round(kc(cash) * pi(s)); s.cash += v; addMoney(s, v > 0 ? "inc" : "exp", v > 0 ? "구매대행 수입" : "구매대행 비용", Math.abs(v)); if (v > 0) B.mRev = (B.mRev || 0) + v; else B.mCost = (B.mCost || 0) - v; out.push(`${v > 0 ? "+" : "−"}${won(Math.abs(v))}`); }
  if (!g) return;
  if (g.star) { const v = ks(g.star); B.rating = cl((B.rating || 4.4) + v, 3, 5); out.push(`별점 ${pm(v, 2)}`); }
  if (g.post) { B.posts = Math.max(0, (B.posts || 0) + g.post); out.push(`비교 글 ${pm(g.post)}`); }
  if (g.spec && cat) { const v = kp(g.spec); B.spec[cat] = cl((B.spec[cat] || 0) + v, 0, 100); out.push(`${cat} 규격 설명 ${pm(v)}`); }
  if (!it) return;  
  if (g.cp) { it.cp = Math.max(0, (it.cp || 0) + g.cp); out.push(`따라 파는 곳 ${pm(g.cp)}`); }
  if (g.ret) { it.ret = cl(it.ret * g.ret, 0.005, 0.25); out.push(g.ret < 1 ? "이 물건 반품이 줄어요" : "이 물건 반품이 늘어요"); }
  if (g.inq && !(it.stock > 0)) { it.inq = Math.max(0, (it.inq || 0) + g.inq); out.push(`문의 ${pm(g.inq)}`); } else if (g.inq) { it.life += 1; out.push("찾는 사람이 조금 더 이어져요"); }  
  if (g.life) { it.life = g.life > 0 ? it.life + g.life : Math.max(Math.min(it.life, it.age), it.life + g.life); out.push(g.life > 0 ? `유행이 ${g.life}달 더 가요` : "유행이 조금 빨리 식어요"); }
}
export function choose(s, i, ok, sc) { const f = sc?.bb, out = [], B = s.buying; if (!f || !B) return out; const e = { id: f.id, i, ok: ok ? 1 : 0, it: f.it, nm: f.nm, cat: f.cat }, c = branch(e); if (!c) return out; give(s, e, c.g, 0, out); if (c.n) bb(B).q.push({ ...e, t: s.t + BB.echo }); return out; }
export const stop = (B) => { if (B.bb) B.bb.q = []; for (const it of B.items || []) delete it.pk; };  

 
export const AF = [0, 100, 300, 500];
export function closePlan(s, Q) {  
  const B = s.buying, L = [["by_cs", "문의 답하기", Q.cs], ["by_care", "사람 챙기기", Q.care], ["by_book", "정산 대조", Q.book]].filter((x) => x[2] > 0), ap = L.reduce((a, x) => a + x[2], 0);
  const P = pi(s), af = (B.af || 0) * P - (B.afT === s.t ? B.afV || 0 : 0), fund = B.af ? Math.floor(Math.min(af, Q.wc, s.cash - 100 * P)) : 0;
  return { L, ap, fund: fund >= 10 ? fund : 0 };
}
export const planText = (p) => [...p.L.map((x) => `${x[1]} ${x[2]}`), ...(p.fund ? [`운전자금 채움 ${won(p.fund)}`] : [])].join(" · ");
export function close(s, act, plan) {  
  const p = plan(s), res = { ok: true, msg: "", lines: [] }, did = {}, up = {}, hp0 = s.hp, m0 = s.mental; let why = "";
  out: for (const [id, n, k] of p.L) for (let i = 0; i < k; i++) { const x = act(s, id); if (!x.ok) { why = x.msg; break out; } did[n] = (did[n] || 0) + 1; if (x.msg) res.msg = x.msg; for (const [a, v] of Object.entries(x.statUp || {})) up[a] = Math.round(((up[a] || 0) + v) * 10) / 10; if (x.scene || s.pending) { res.scene = x.scene; break out; } }
  const q = plan(s); if (q.fund > 0 && !s.pending) { const x = act(s, "by_fund", `w+${q.fund}`); if (x.ok) { const B = s.buying; B.afV = (B.afT === s.t ? B.afV || 0 : 0) + q.fund; B.afT = s.t; did["운전자금 채움"] = won(q.fund); } }
  if (Object.keys(did).length) res.lines.push(Object.entries(did).map(([k, v]) => `${k} ${v}`).join(" · ")); else return { ok: false, msg: why || "이번 달 마감은 끝났어요" };
  const l = plan(s).L; if (!l.length) res.msg = closeMsg(s) || res.msg; res.lines.push(l.length ? `남은 일: ${planText({ L: l })}${why ? ` (${why})` : ""}` : "이번 달 마감을 끝냈어요");
  if (s.hp < hp0) res.lines.push(`스태미너 −${Math.round(hp0 - s.hp)}`); if (s.mental < m0) res.lines.push(`멘탈 −${Math.round(m0 - s.mental)}`);
  if (Object.keys(up).length) res.statUp = up; return res;
}
export function check() {  
  const E = [], ids = {}; for (const x of ALL()) { if (ids[x.id]) E.push(`${x.id} 겹침`); ids[x.id] = 1; if (x.c?.length !== (x.yr?.length ? 2 : 3)) E.push(`${x.id} 선택지 ${x.c?.length}`); for (const c of x.c || []) { if (c.ck ? !(c.ok?.r && c.ng?.r) : !c.r) E.push(`${x.id} 결과 글 없음: ${c.t}`); if (x.k && (c.ck ? !(c.ok?.n && c.ng?.n) : !c.n)) E.push(`${x.id} 소식 없음: ${c.t}`); } }
  for (const k of ["comp", "ret", "cert", "short", "calm"]) { const n = (T().back || []).filter((x) => x.k === k && !x.nm && !x.wh).length; if (n < 3) E.push(`${k} 아무 물건에나 맞는 글 ${n}편`); } return E;
}
export const LIST = () => ALL().map((x) => x.id);
export function demo(s, id) { const B = s.buying, x = find(id); if (!x) return null; const it = x.k ? B.items[0] : null; if (it) { if (x.nm) it.n = x.nm[0]; it.pk = { k: x.k, s: { comp: "경쟁 62%", ret: "반품률 17%", cert: "인증 위험 15%", short: "유행 수명 5달", calm: "반품률 3%" }[x.k], t: s.t - 3 }; it.bk = 1; } return mk(s, x, it, it ? tagOf(it, x) : "구매대행"); }  
