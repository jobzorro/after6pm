 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import * as M4 from "./mid40.js";
import { hashStr } from "./rng.js"; import * as L45 from "./life45.js";
export const on = () => !!D.BET_ON;
export const BT = { reads: 2, from: [39, 40.6], to: 43.5, nw: 0.04, lo: 900, hi: 9000, small: 0.25, sSz: 0.4  , B: 80, Bs: 20, dur: [6, 9], durS: 4, ap: 3, back: 1.35, near: 0.13, nearS: 0.18, wMax: 6, nat: [0.6, 0.45], met: 1.3, k: 0.34  , auto: 0.5, flaw: 12, unit: { win: 1.15, near: 1.07, small: 1.07 }, rep: { win: 14, near: 8, small: 8 }, lead: { on: 0.9, win: 1.08, lose: 0.88, no: 0.9 }, loseUnit: 0.92, hrs: { on: 6, onS: 3, win: 0.65 }  , rest: 2  , oneGap: [2, 4], oneTo: 49.3 };
if (typeof process !== "undefined" && process.env?.BTX) Object.assign(BT, JSON.parse(process.env.BTX));
 
export const PL = {
  bread: { g: "tu_05", ic: "🥖", b: 7, e: { hp: -9, mental: -1 }, w: 1 },
  senior: { g: "tu_02", ic: "🎴", b: 6, e: { hp: -4, tr_rep: 1 }, w: 1 },
  school: { g: "tu_01", ic: "🏫", b: 9, e: { hp: -8, tr_rep: -3 }, w: 0 },
  moms: { g: "tu_03", ic: "🧸", b: 6, e: { mental: -6 }, w: 2 },
  site: { g: "tu_04", ic: "🏗️", b: 8, e: { hp: -4, eye: 7 }, out: { hp: -9 }, w: 0 },
  pet: { g: "tu_06", ic: "🐢", b: 9, e: { hp: -4 }, c: 0.05, w: 1 },
  live: { ic: "📱", b: 5, e: { mental: -8 }, w: 2 },
  phone: { ic: "☎️", b: 5, e: { tr_reg: -4 }, w: 0 },
  shelf: { ic: "📚", b: 3, e: {}, c: 0.09, w: 1, sh: 3 },
};
 
export const SEA = { hi: 1.55, lo: 0.4, m: {
  bread: [[1, 2, 12], [7, 8]], senior: [[4, 5, 10], [1, 8]], school: [[3, 4, 9, 11], [1, 2, 7, 8]], moms: [[3, 6, 10], [1, 2, 8, 9]], site: [[4, 5, 9, 11], [1, 7, 12]],
  pet: [[5, 6, 9, 10], [1, 2, 12]], live: [[1, 2, 7, 8, 12], [4, 5, 10]], phone: [[1, 6, 12], [5, 9]], shelf: [[7, 8, 9, 11], [3, 4]] } };
export const sea = (s, k) => { const c = s.cal || 1, [H, L] = SEA.m[k] || [[], []]; return H.includes(c) ? "hi" : L.includes(c) ? "lo" : ""; };
const GP = Object.keys(PL).filter((k) => PL[k].g), CP = Object.keys(PL).filter((k) => !PL[k].g);
 
const FX = {
  leak: [{ box: 2, e: { hp: -14, mental: -3 } }, { sold: 6, half: 1, e: { tr_rep: -3 }, w: 1 }, { chk: { stat: "talk", dc: 55 }, ok: { box: 7, c: 0.12, e: { mental: 2 } }, ng: { box: 7, e: { mental: -7 } } }],
  name: [{ e: { hp: -12, tr_reg: 1 } }, { c: -0.2, e: { tr_rep: 6 }, w: 1 }, { e: { tr_rep: -9, tr_reg: -3, mental: -4 } }],
  page: [{ w: 2, e: { tr_rep: -2 } }, { c: -0.1, e: { tr_rep: 4 } }, { box: 5, back: 1, e: { mental: 1 }, w: -1 }],
  rival: [{ sold: 7, w: 1, e: { tr_reg: -4 } }, { k: 0.75, w: 2, e: {} }, { w: -1, e: { mental: 3 } }],
};
export const TR = ["leak", "name", "page"];
const X = { eyeM: () => 1, leave: () => false, eff: () => [], won: (v) => v + "만", nw: () => 0, log: () => {}, jo: (n, a) => n + a, money: () => {} };
export function use(o) { Object.assign(X, o); }
export const TXT = (j) => GEN.BET?.[j] || null;
const hn = (x) => hashStr(String(x)) >>> 0, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), pi = (s) => s.pi || 1;
const rng = (s, k, a, b) => a + (hn(`${s.seed}|bet|${k}`) % (b - a + 1)), pick = (s, k, L) => (L?.length ? L[hn(`${s.seed}|bet|${k}`) % L.length] : null), u01 = (s, k) => (hn(`${s.seed}|bet|${k}`) % 10001) / 10000;
const ageAt = (s, d = 0) => (s.startAge ?? 27) + (s.t + d) / 12, doing = (s) => !!s.sj?.active?.includes("tarot") && !!s.tarot;
const G = (s) => s?.bet?.tarot || null, out = (s) => !!(s.co?.quit || s.co?.fired) || X.leave(s);
export const live = (s, j = "tarot") => on() && j === "tarot" && G(s)?.ph === "on";
export const won = (s) => on() && ["win", "near"].includes(G(s)?.ph);  
const flawed = (s, g) => (g.ph === "lose" && !g.fr) || g.ph === "no" ? s.t - g.te < BT.flaw : false;
const tier = (g) => (g.how === "small" ? "small" : g.ph);

 
export function m(s, key) { if (key !== "trLead" || !on()) return undefined; const g = G(s); if (!g) return undefined; return g.ph === "on" ? BT.lead.on : won(s) ? BT.lead.win : flawed(s, g) ? BT.lead[g.ph] : undefined; }
export const unitK = (s) => { const g = on() && G(s); return !g ? 1 : won(s) ? BT.unit[tier(g)] : g.ph === "lose" && flawed(s, g) ? BT.loseUnit : 1; };
export const repT = (s) => (won(s) ? BT.rep[tier(G(s))] : 0);
export const readFull = (s) => { const r = won(s) && G(s).rd; return !!r && r.t === s.t && r.n >= BT.reads; };  
export const read = (s) => { const g = won(s) && G(s); if (g) g.rd = { t: s.t, n: (g.rd?.t === s.t ? g.rd.n : 0) + 1 }; };
export const hours = (s, k) => { const g = k === "tarot" && on() && G(s); return !g ? null : g.ph === "on" ? { add: g.how === "small" ? BT.hrs.onS : BT.hrs.on, mul: 1 } : won(s) ? { add: 0, mul: BT.hrs.win } : null; };  
export const due = (s) => {  
  if (!on() || !s?.sj) return false; const g = G(s); if (!g) return !!TXT("tarot") && openOk(s) && !(s.bet?.dw != null && s.t > s.bet.dw)  ; if (g.ph !== "on" || s.t === g.t0) return false;
  return s.t - g.t0 >= g.dur || g.L <= 0.5 || (g.tr != null && s.t + 1 >= g.tr) || (g.rv != null && s.t + 1 >= g.rv);
};
 
export function offset(s, M) { const g = G(s), l = "타로 책 인세"; if (!on() || !g || !g.st) return 0; const v = (M?.inc?.[l] || 0) - (M?.exp?.[l] || 0); if (v < 0 && g.ph === "on") { g.tc = (g.tc || 0) - v; return -v; } const u = Math.min(g.tc || 0, Math.max(0, v)); g.tc = (g.tc || 0) - u; return -u; }
export const autoP = (s) => (live(s) ? BT.auto : 0);

 
export const openAt = (s) => Math.round((BT.from[0] - (s.startAge ?? 27)) * 12) + rng(s, "at", 0, Math.round((BT.from[1] - BT.from[0]) * 12));
export const stakeOf = (s, how) => { const a = clamp(X.nw(s) * BT.nw, BT.lo, BT.hi) * (how === "small" ? BT.small : 1); return Math.round(a / 50) * 50; };
const canPay = (s, v) => s.cash + (s.invest || 0) >= v * 1.2;
const s2 = (s) => s.s2g?.tarot;
function openOk(s) {
  if (!doing(s) || s.tarot.lv < 5 || s2(s)?.in == null || G(s) || (s.yb?.y && s.yb.y.ph !== "no")   || s.t < openAt(s) || ageAt(s) > BT.to || s.cal === 11 || s.cal === 12 || s.era?.pandemic || (s.lone?.st != null && s.t - s.lone.st < BT.rest)) return false;
  return canPay(s, stakeOf(s, "small"));
}
const f = (s, g, t) => String(t || "").split("{돈}").join(X.won(g.st || 0)).split("{상자}").join(String(g.B ?? "")).split("{남은}").join(String(Math.max(0, Math.round(g.L ?? 0)))).split("{권}").join(Math.round((g.B || 0) * 50).toLocaleString("ko-KR")).split("{달}").join(String(g.dur || "")).split("{돌아온}").join(X.won(Math.round(g.got || 0)));
const bookNm = (s) => { const F = s2(s)?.f || {}; return F.loud ? "'운명을 바꾸는 타로'" : F.quiet ? "'카드를 덮고 나서 하는 이야기'" : "'상담 노트'"; };
const ft = (s, g, t) => f(s, g, t).split("{제목}").join(bookNm(s));
const sc = (s, g, x, k, extra = {}) => ({ kind: "event", tag: "타로 책", title: ft(s, g, x.title), text: ft(s, g, x.text), bg: x.bg || "tarot", view: x.view || x.bg || "tarot", noLead: true, _nofold: true, stem: "sj", id: `bet_${k}`, onChoose: "bet", bet: { j: "tarot", k, ...(extra.o || {}) }, ...(extra.sc || {}), choices: x.c.map((c, i) => ({ t: ft(s, g, c.t), text: ft(s, g, c.r), eff: {}, ...(extra.ch ? extra.ch(i, c) : {}) })) });
const wk = (t, n) => (D.TIMEB_ON ? t.replace(/\)$/, ` · 주 ${n}시간)`) : t);  
const lose$ = (v) => (v < 0 ? "−" : "+");
export function openSc(s) {
  const T = TXT("tarot"); if (!T) return null; const S2 = s2(s), v = !S2 || S2.fin == null ? "new" : S2.low ? "low" : "again", pb = S2?.f?.indep ? "indep" : "pub", x = T.open[v], a = stakeOf(s, "big"), b = stakeOf(s, "small");
  const st = [a, b], g0 = { st: a, B: BT.B }; const text = pb === "indep" && x.indep ? x.indep : x.text;
  return sc(s, g0, { ...x, text, c: T.open.c }, "open", { o: { v, pb, st }, sc: { pace: "keep" }, ch: (i, c) => (i > 1 ? {} : { t: wk(ft(s, { st: st[i], B: [BT.B, BT.Bs][i] }, c.t), [BT.hrs.on, BT.hrs.onS][i]), text: ft(s, { st: st[i], B: [BT.B, BT.Bs][i] }, c.r), ...(canPay(s, st[i]) ? {} : { cost: st[i] }) }) });
}
function pay(s, v, L, why) {  
  const keep = 200, need = v - Math.max(0, s.cash - keep); if (need > 0 && s.invest > 0) { const q = Math.min(s.invest, Math.ceil(need)); s.invest -= q; s.cash += q; s.invHold = 0;   L.push(`투자금에서 ${X.won(q)}을 뺐다`); }
  L.push(...X.eff(s, { cash: -Math.round(v), cashAs: why || "타로 책 인세" }));
}
function begin(s, o, i, L) {
  const how = i === 0 ? "big" : "small", g = ((s.bet ||= {}).tarot = { ph: "on", t0: s.t, how, pb: o.pb, v: o.v, B: how === "big" ? BT.B : BT.Bs, L: how === "big" ? BT.B : BT.Bs, st: o.st[i], dur: how === "big" ? rng(s, "dur", BT.dur[0], BT.dur[1]) : BT.durS, w: 1, us: {}, sm: 0, got: 0, k: 1 });
  if (how === "big") { g.tr = s.t + rng(s, "tr", 2, 3); g.trk = pick(s, "trk", TR); if (g.dur >= 7) g.rv = g.tr + rng(s, "rv", 1, 2); } else if (u01(s, "sm") < 0.6) { g.tr = s.t + 2; g.trk = pick(s, "trk", TR); }
  const S2 = s2(s); if (S2) { if (S2.fin == null) { S2.fin = s.t; S2.low = 0; for (const [k, v] of [["ms", 12], ["ok", 3], ["pub", 1]]) S2.c[k] = Math.max(v, S2.c[k] || 0); } (S2.af ||= {}).reprint ??= s.t; }  
  pay(s, g.st, L); L.push(`상자 ${g.B}개 · ${g.dur}달 안에 판다`); X.log(s, `책 ${(g.B * 50).toLocaleString("ko-KR")}권을 찍었다.`);
}

 
export const met = (s, k) => !!PL[k].g && (s.gu?.tarot?.us?.[PL[k].g]?.n || 0) >= 1;
export function offers(s) {  
  const g = G(s); if (!g) return []; const ok = (k) => (g.us[k] || 0) < 2 && g.pl !== k, o = (L, t) => L.map((k) => [k, (g.us[k] || 0) * 1e10 + hn(`${s.seed}|bet|of${t}|${k}|${s.t}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  const A = o(GP.filter((k) => ok(k) && met(s, k)), 1), B = o(GP.filter((k) => ok(k) && !met(s, k)), 2), C = o(CP.filter(ok), 3), L = [A[0], B[0] || A[1], C[0]].filter(Boolean);
  for (const k of [...A.slice(1), ...B.slice(1), ...C.slice(1)]) if (L.length < 3 && !L.includes(k)) L.push(k); return L.slice(0, 3);
}
const sz = (g) => (g.how === "small" ? BT.sSz : 1);
const base = (s, k) => (k === "live" ? clamp(3 + (s.tarot.follow || 0) / 2500, 3, 9) : k === "phone" ? clamp(2 + (s.tarot.regulars || 0) * 0.3, 2, 10) : PL[k].b);
export const boxes = (s, k, ez) => { const g = G(s); return BT.k * base(s, k) * (met(s, k) ? BT.met : 1) * (1 + 0.08 * g.w) * (0.75 + s.tarot.rep / 280) * (g.us[k] ? 0.55 : 1) * (SEA[sea(s, k)] || 1) * (ez ? 2 : 1) * sz(g); };
const effOf = (s, k) => { const p = PL[k]; return { ...(p.out && out(s) ? p.out : p.e) }; };
const NM = { hp: "스태미너", mental: "멘탈", eye: "회사 눈치", tr_rep: "타로 평판", tr_reg: "단골" };
export function tell(s, k) { const g = G(s), p = PL[k], L = Object.entries(effOf(s, k)).filter(([q]) => q !== "eye" || !out(s)).map(([q, v]) => q === "mental" ? `멘탈 ${((m) => (m ? (m > 0 ? "+" : "−") + Math.abs(m) : "그대로"))(L45.gainM(s, v))}`   : `${NM[q]} ${lose$(v)}${Math.round(Math.abs(q === "eye" && v > 0 ? v * X.eyeM(s) : v))}`); if (p.c) L.push(`돈 −${X.won(Math.round(g.st * p.c))}`); return L.join(" · "); }
export function why(s, k, ez) { const g = G(s); if (!live(s)) return "지금은 할 수 없어요"; if (g.did === s.t) return "이번 달엔 이미 다녀왔어요"; if (s.pending) return "장면을 먼저 끝내세요"; if (s.ap < BT.ap) return `행동력이 모자라요(${BT.ap} 필요)`; if (s.hp <= 8) return "스태미너가 바닥났어요. 쉬거나 다음 달로"; if (ez && (g.ez || M4.cells(s) <= 0)) return "여유는 승부 하나에 한 칸만 써요"; if (k && !offers(s).includes(k)) return "이번 달엔 갈 수 없는 곳이에요"; return null; }
function sell(s, g, n, half) { n = Math.min(g.L, n); g.L = Math.round((g.L - n) * 10) / 10; g.sm += half ? n / 2 : n; return n; }
export function go(s, k, ez = false) {
  const w = why(s, k, ez); if (w) return { ok: false, msg: w }; const g = G(s), p = PL[k], T = TXT("tarot").go[k], n0 = g.us[k] || 0, mt = met(s, k), L = [];
  const n = Math.max(1, Math.round(boxes(s, k, ez) * (0.85 + 0.3 * u01(s, `s${k}${s.t}`)))); s.ap -= BT.ap; if (ez) { M4.spend(s); g.ez = 1; L.push("여유 한 칸"); }
  const sold = Math.round(sell(s, g, n)); L.push(`상자 ${sold}개를 비웠다`, ...X.eff(s, { ...effOf(s, k), ...(p.c ? { cash: -Math.round(g.st * p.c), cashAs: "타로 책 인세" } : {}) }));
  g.w = clamp(g.w + p.w + (mt ? 1 : 0), 0, BT.wMax); if (p.sh) g.sh = p.sh; g.us[k] = n0 + 1; g.did = s.t; g.pl = k; if (s.stat) s.stat.actions++;
  const a = s.gu?.tarot?.us?.[p.g]?.a || 0, msg = n0 ? T.r2 : mt ? T.g[Math.min(a, T.g.length - 1)] : pick(s, "r" + k, T.r); g.pls = T.n;
  return { ok: true, title: T.n, msg: ft(s, g, msg), lines: L };
}
export function view(s) {  
  const g = G(s), T = TXT("tarot"); if (!on() || !g || !T || !doing(s)) return null;
  if (g.ph === "on") return { ph: "on", hr: D.TIMEB_ON ? hours(s, "tarot").add : 0, B: g.B, L: Math.ceil(g.L), i: Math.min(g.dur, s.t - g.t0), of: g.dur, w: g.w, st: g.st, got: Math.round(g.got), did: g.did === s.t, last: g.pls || "", ez: !g.ez && M4.cells(s) > 0, L3: offers(s).map((k) => ({ k, ic: PL[k].ic, n: T.go[k].n, d: ft(s, g, T.go[k].d), u: met(s, k) ? T.go[k].u : "", b: (([a, b]) => (a === b ? `${a}` : `${a}~${b}`))([0.85, 1.15].map((q) => Math.max(1, Math.round(boxes(s, k, false) / (SEA[sea(s, k)] || 1) * q))))  , sea: sea(s, k) ? T.go[k][sea(s, k)] || "" : "", tell: tell(s, k), again: !!g.us[k] })) };
  const O = g.one; return { ph: g.ph, flaw: flawed(s, g) ? BT.flaw - (s.t - g.te) : 0, L: Math.ceil(g.L || 0), one: O ? { cur: O.cur ? person(O.cur.id)?.nm : null, st: O.cur?.st || 0, sf: O.sf.map((q) => ({ nm: person(q.id)?.nm, n: person(q.id)?.g.c[q.c]?.sf || "" })) } : null };
}

 
const HARD = (x) => !!(x && (["year", "perk", "wedding"].includes(x.kind) || x.g45 || x.unl || x.mergeCine || x.once === "big" || x.pace === "keep" || x.trRpg === "dir" || x.trRpg === "cls2" || /^(saga|g45)/.test(x.onChoose || "")));
export function month(s, notes, scenes) {
  if (!on() || !s?.sj || s.over || s.ended) return; const T = TXT("tarot"); if (!T) return; let g = G(s);
  const free = !scenes.some(HARD);
  if (!g) { if (openOk(s) && !(s.bet?.op != null && s.t - s.bet.op < 4)) { if (!free) { (s.bet ||= {}).dw ??= s.t; return; } const x = openSc(s); if (x) { (s.bet ||= {}).op = s.t; s.bet.dw = s.t; scenes.push(x); } } return; }
  if (g.ph === "on") return step(s, g, T, notes, scenes);
  if (g.ph === "lose" && flawed(s, g)) { X.eff(s, { mental: -2, family: -1 }); if ((s.t - g.te) % 3 === 1) { const n = pick(s, "wh" + s.t, T.wh); if (n) notes.push(ft(s, g, n)); } }
  if (g.ph === "lose" && g.L > 0 && g.h && s.t - g.te >= BT.flaw) { notes.push(ft(s, g, T.gone || "남은 상자 {남은}개를 헌책방 트럭에 실었다. 옷장 문이 양쪽 다 열린다.")); g.L = 0; }
  if (!free) return;
  if (g.ph === "lose" && !g.h && s.t - g.te >= 5) { g.h = s.t; scenes.push(sc(s, g, T.half, "half")); return; }
  if (g.y == null && ageAt(s, 1) >= 45.3 + u01(s, "y") * 1.4 && s.t - g.te >= 18) { g.y = s.t; const x = T.y45[g.ph]; if (x) { scenes.push(sc(s, g, x, "y45")); return; } }
  if (doing(s)) oneMonth(s, g, T, notes, scenes);
}
function step(s, g, T, notes, scenes) {
  if (!doing(s)) { Object.assign(g, { ph: "lose", te: s.t, fr: 1, h: 1 }); return; }  
  if (s.t === g.t0) return;  
  if (g.did !== s.t) { g.w = Math.max(0, g.w - 1); notes.push(pick(s, "idle" + s.t, T.idle)); }
  sell(s, g, (BT.nat[0] + BT.nat[1] * g.w) * sz(g)); if (g.sh > 0) { g.sh--; sell(s, g, 2.5 * sz(g)); }
  const v = Math.round(g.sm * (g.st * BT.back / g.B) * g.k); g.sm = 0; if (v > 0) { g.got += v; s.cash += v; X.money(s, v); notes.push(`책값 정산 +${X.won(v)} · 남은 상자 ${Math.ceil(g.L)}개`); }
  const n = s.t - g.t0;
  if (g.L <= 0.5 || n >= g.dur) { finish(s, g, T, scenes, n); return; }
  if (scenes.some((x) => x.kind === "year" || x.kind === "wedding")) return;
  if (g.tr != null && s.t + 1 >= g.tr) { const x = T.trouble[g.trk]; delete g.tr; if (x) scenes.push(fxSc(s, g, x, g.trk)); return; }
  if (g.rv != null && s.t + 1 >= g.rv) { delete g.rv; scenes.push(fxSc(s, g, T.rival, "rival")); }
}
const fxSc = (s, g, x, id) => { const r = sc(s, g, x, "fx", { o: { id }, sc: { now: 1 } }); r.choices = x.c.map((c, i) => { const q = FX[id][i], t = ft(s, g, c.t).split("{값}").join(X.won(Math.abs(Math.round(g.st * (q.c || q.ok?.c || 0))))); return q.chk ? { t, check: q.chk, ok: { text: ft(s, g, c.r), eff: {} }, ng: { text: ft(s, g, c.ng), eff: {} } } : { t, text: ft(s, g, c.r), eff: {}, ...(q.c < 0 && !canPay(s, -q.c * g.st) ? { cost: Math.round(-q.c * g.st) } : {}) }; }); return r; };
function finish(s, g, T, scenes, n) {
  const all = g.L <= 0.5; if (all) g.L = 0; g.ph = all ? "win" : g.L / g.B <= (g.how === "small" ? BT.nearS : BT.near) ? "near" : "lose"; g.te = s.t; g.n = n;
  const x = T.end[g.ph === "win" && g.how === "small" ? "small" : g.ph]; scenes.push(sc(s, g, x, "end", { sc: { pace: "keep", now: 1 } }));
}

 
const inTxt = (s, g, O, T) => { const L = T.oneIn.map((x, i) => i).filter((i) => i !== O.li && !(i === 2 && O.seen.length <= 2) && !(i === 5 && (g.L || 0) > 0)); O.li = L[hn(`${s.seed}|bet|li${s.t}`) % L.length]; return T.oneIn[O.li]; };
const person = (id) => (TXT("tarot")?.one || []).find((x) => x.id === id);
function oneMonth(s, g, T, notes, scenes) {
  if (!won(s) && !(g.ph === "lose" && s.t - g.te >= BT.flaw)) return;
  const O = (g.one ||= { nx: Math.max(g.te + (won(s) ? 2 : BT.flaw), s.t), seen: [], sf: [] });
  if (O.no && s.t >= O.no.t) { const p = person(O.no.id); if (p?.no) notes.push(p.no); delete O.no; }
  const C = O.cur;
  if (C) { if (s.t < C.t) return; if (C.st === 2 && C.c == null) C.st = 1;   const p = person(C.id); if (!p) { delete O.cur; return; }
    if (C.st === 1) { C.st = 2; scenes.push(sc(s, g, { title: p.g.t, text: p.g.x, bg: p.bg, c: p.g.c }, "mid", { o: { id: p.id } })); }
    else { scenes.push(sc(s, g, { title: p.nm, text: p.g.c[C.c].e, bg: p.bg, c: [{ t: p.g.c[C.c].b || T.oneEnd, r: "" }] }, "fin", { o: { id: p.id, c: C.c } })); C.t = s.t + 99; }
    return; }
  if (s.t < O.nx || ageAt(s) > BT.oneTo || s.cal === 12) return;
  const L = (T.one || []).filter((p) => !O.seen.includes(p.id)).sort((a, b) => hn(`${s.seed}|one|${a.id}`) - hn(`${s.seed}|one|${b.id}`)); if (L.length < 2) return;
  const [a, b] = L; O.seen.push(a.id, b.id); O.nx = s.t + 3;
  scenes.push(sc(s, g, { title: "편지 두 통", text: inTxt(s, g, O, T), bg: "tarot", c: [...[a, b].map((p) => ({ t: `${p.nm}에게 답장한다`, r: p.p })), ...(M4.cells(s) ? [{ t: "둘 다 답장한다 (여유 한 칸)", r: `${a.nm}에게 먼저 답장했다. ${a.p}\n\n${b.nm}에게도 답장했다. ${b.p}` }] : [])] }, "let", { o: { ids: [a.id, b.id] }, sc: { view: null, letters: [a, b].map((p) => ({ nm: p.nm, l: p.l })) } }));
}

 
export function choose(s, i, sc0, okv) {
  const o = sc0?.bet, T = TXT("tarot"), L = []; if (!o || !T) return L; let g = G(s);
  if (o.k === "open") { if (i < 2) begin(s, o, i, L); else { (s.bet ||= {}).tarot = { ph: "no", t0: s.t, te: s.t, pb: o.pb, v: o.v }; const n = Math.round((s.tarot?.regulars || 0) * 0.25); L.push(...X.eff(s, { tr_reg: -n, tr_rep: -3 })); X.log(s, "책은 그 자리에서 접었다."); } return L; }
  if (!g) return L;
  if (o.k === "fx") { const q0 = FX[o.id]?.[i]; if (!q0) return L; const q = q0.chk ? (okv ? q0.ok : q0.ng) : q0;
    if (q.box) { const b = Math.min(g.L, Math.round(q.box * sz(g) + 0.4)); g.L -= b; if (q.back) { g.L += b * 2; L.push(`돌아온 상자 ${b}개`); g.L = Math.min(g.B, g.L); } else L.push(`못 쓰게 된 상자 ${b}개`); }
    if (q.sold) { const n = Math.round(sell(s, g, q.sold * sz(g), q.half)); L.push(`상자 ${n}개를 비웠다`); } if (q.k) { g.k *= q.k; L.push("책값을 내렸다"); }
    if (q.w) g.w = clamp(g.w + q.w, 0, BT.wMax); const c = q.c ? Math.round(q.c * g.st) : 0; if (c < 0) pay(s, -c, L); L.push(...X.eff(s, { ...(q.e || {}), ...(c > 0 ? { cash: c, cashAs: "타로 책 인세" } : {}) })); return L; }
  if (o.k === "end") { const E = { win: { tr_rep: 10, mental: 10, tr_reg: 4 }, near: { tr_rep: 5, mental: 5, tr_reg: 2 }, lose: { tr_rep: -12, mental: -12, tr_reg: -Math.round((s.tarot?.regulars || 0) * 0.2) } }[g.ph]; L.push(...X.eff(s, E)); L.push(`건 돈 ${X.won(g.st)} · 돌아온 돈 ${X.won(Math.round(g.got))}`); if (D.TIMEB_ON && g.ph !== "lose") L.push(`타로에 드는 시간 −${Math.round((1 - BT.hrs.win) * 100)}%`); const c = T.end[g.ph === "win" && g.how === "small" ? "small" : g.ph].c[i]; if (c?.e) L.push(...X.eff(s, c.e)); X.log(s, g.ph === "win" ? "찍은 책을 다 팔았다." : g.ph === "near" ? `상자 ${Math.ceil(g.L)}개를 남기고 책이 나갔다.` : `책 상자 ${Math.ceil(g.L)}개가 방에 남았다.`); return L; }
  if (o.k === "half") { if (i === 0) { g.fr = 1; L.push(...X.eff(s, { mental: -6, cash: Math.round(30 * pi(s)), cashAs: "타로 책 인세" })); g.L = 0; } else if (i === 1) { g.fr = 1; L.push(...X.eff(s, { hp: -8, cash: -Math.round(60 * pi(s)), cashAs: "타로 책 인세", tr_rep: 6 })); g.L = 0; } else { const v = Math.round(g.L * 0.4 * (g.st * BT.back / g.B) * 0.6); s.cash += v; X.money(s, v); g.got += v; g.L = Math.round(g.L * 0.6); L.push(`떨이로 판 돈 +${X.won(v)}`, ...X.eff(s, { hp: -6, tr_rep: -2 })); } return L; }
  if (o.k === "y45") { const c = T.y45[g.ph]?.c?.[i]; return c?.e ? X.eff(s, c.e) : L; }
  const O = g.one; if (!O) return L;
  if (o.k === "let") { const [a, b] = o.ids, two = i === 2 && M4.spend(s); O.cur = { id: i === 1 ? b : a, st: 1, t: s.t + 1 }; if (two) { O.two = b; L.push("여유 한 칸"); } else O.no = { id: i === 1 ? a : b, t: s.t + 2 }; L.push(...X.eff(s, { hp: -3, ap: -1 })); }
  if (o.k === "mid" && O.cur) { const c = person(o.id)?.g.c[i]; O.cur.c = i; O.cur.t = s.t + 1 + (hn(`${s.seed}|oc|${o.id}`) % 2); if (c?.g) { const { cash, ...r } = c.g; L.push(...X.eff(s, { ...r, ...(cash ? { cash: Math.round(cash * pi(s)), cashAs: "타로 책 인세" } : {}) })); } }
  if (o.k === "fin") { O.sf.push({ id: o.id, c: o.c }); delete O.cur; O.nx = s.t + rng(s, "on" + s.t, BT.oneGap[0], BT.oneGap[1]); if (O.two) { O.cur = { id: O.two, st: 1, t: s.t + 1 }; delete O.two; }   L.push(...X.eff(s, { mental: 4, tr_rep: 1 })); }
  return L;
}
export const stale = (s, x) => { const o = x?.bet; if (!o) return false; const g = G(s); if (o.k === "open") return !!g || !doing(s); return !g || (o.k !== "y45" && o.k !== "half" && !doing(s)); };

 
export function botGo(s) {  
  if (!live(s) || why(s)) return false; const g = G(s), L = offers(s).filter((k) => !(PL[k].e.hp && s.hp < 20) && !(PL[k].e.mental && s.mental < 25)); if (!L.length) return false;
  const lazy = typeof process !== "undefined" && process.env?.BETBOT === "lazy", k = lazy ? L[hn(`${s.seed}|bb|${s.t}`) % L.length] : L.sort((a, b) => boxes(s, b) + PL[b].w * 2 - boxes(s, a) - PL[a].w * 2)[0]; return go(s, k, !lazy && !g.ez && M4.cells(s) > 0 && s.t - g.t0 >= 3).ok;
}
export function botPick(s, x) {
  const o = x.bet, n = x.choices.length, h = hn(`${s.seed}|betbot|${x.id}|${o.id || ""}|${s.t}`), P = typeof process !== "undefined" ? process.env?.BETPICK : null;
  if (o.k === "open") { if (P) return +P; const can = (i) => !(x.choices[i].cost > 0), q = h % 100; return q < 65 && can(0) ? 0 : q < 85 && can(1) ? 1 : 2; }
  const L = x.choices.map((c, i) => i).filter((i) => !(x.choices[i].cost > s.cash)); return L.length ? L[h % L.length] : h % n;
}
 
export function demo(s, step) {
  const T = TXT("tarot"); if (!T || !s.tarot) return null; s.tarot.lv = 5; s.tarot.rep = Math.max(s.tarot.rep, 66); s.tarot.regulars = Math.max(s.tarot.regulars, 14); s.cash = Math.max(s.cash, 4000); s.invest = Math.max(s.invest || 0, 60000);
  if (s.bet) delete s.bet.tarot; const g2 = (s.s2g ||= {}); g2.tarot ||= { t0: s.t - 40, nx: s.t + 5, w: 0, in: s.t - 38, c: {}, d: {}, f: { quiet: 1 }, ev: {}, af: {} };
  let q = /^open(again|low)?(indep)?/.exec(step); if (q) { if (q[1]) { g2.tarot.fin = s.t - 6; g2.tarot.low = q[1] === "low" ? 1 : 0; } if (q[2]) g2.tarot.f.indep = 1; return openSc(s); }
  ((s.gu ||= {}).tarot ||= {}).us ||= { tu_05: { n: 3, t: s.t - 20, a: 0 }, tu_02: { n: 1, t: s.t - 9, a: 1 }, tu_06: { n: 2, t: s.t - 14, a: 0 } };
  begin(s, { v: "new", pb: "pub", st: [stakeOf(s, "big"), stakeOf(s, "small")] }, /small/.test(step) ? 1 : 0, []); const g = G(s); g.t0 = s.t - 3; g.L = Math.round(g.B * 0.55); g.got = Math.round(g.st * 0.5); s.ease ||= { n: 1, p: 0, t: s.t - 3 };
  if ((q = /^on(\d)?/.exec(step))) { g.t0 = s.t - (+q[1] || 3); return null; } if ((q = /^fx_([a-z]+)/.exec(step))) return fxSc(s, g, q[1] === "rival" ? T.rival : T.trouble[q[1]], q[1]);
  const set = (ph, L) => { g.ph = ph; g.L = L; g.te = s.t - 1; }; if ((q = /^(win|near|small|lose)$/.exec(step))) { const ph = q[1] === "small" ? "win" : q[1]; set(ph, { win: 0, near: Math.round(g.B * 0.12), lose: Math.round(g.B * 0.5) }[ph]); return sc(s, g, T.end[q[1]], "end"); }
  if (step === "half") { set("lose", Math.round(g.B * 0.5)); return sc(s, g, T.half, "half"); } if ((q = /^y45(win|near|lose|no)/.exec(step))) { set(q[1], q[1] === "lose" ? 40 : 0); return sc(s, g, T.y45[q[1]], "y45"); }
  set("win", 0); g.one = { nx: s.t, seen: [], sf: T.one.slice(3, 8).map((p, i) => ({ id: p.id, c: i % p.g.c.length })) }; if (step === "board") { g.one.cur = { id: T.one[0].id, st: 1, t: s.t + 1 }; return null; } const L = []; if ((q = /^(mid|fin)(\d+)?/.exec(step))) g.one.cur = { id: T.one[+(q[2] || 0)].id, st: q[1] === "mid" ? 1 : 2, c: 0, t: s.t }; s.cal = 3; oneMonth(s, g, T, [], L); return L[0] || null;
}
export function check() {  
  const T = TXT("tarot"), E = []; if (!T) return ["글이 없다"]; const need = (x, n, w) => { if (!x?.title || !x?.text) E.push(w + " 글"); if ((x?.c || []).length !== n) E.push(w + " 보기 " + (x?.c || []).length); (x?.c || []).forEach((c, i) => { if (!c.t || !c.r) E.push(`${w} 보기 ${i}`); }); };
  for (const v of ["new", "again", "low"]) need({ ...T.open?.[v], c: T.open?.c }, 3, "open." + v); for (const k of TR) { need(T.trouble?.[k], 3, k); FX[k].forEach((q, i) => { if (q.chk && !T.trouble?.[k]?.c?.[i]?.ng) E.push(k + " 판정 진 글"); }); } need(T.rival, 3, "rival"); for (const k of ["win", "near", "small", "lose"]) need(T.end?.[k], T.end?.[k]?.c?.length || 2, "end." + k); need(T.half, 3, "half"); for (const k of ["win", "near", "lose", "no"]) need(T.y45?.[k], 2, "y45." + k);
  for (const k of Object.keys(PL)) { const g = T.go?.[k]; if (!g?.n || !g.d || !(g.r?.length >= 1) || !g.r2) E.push("go." + k); if (PL[k].g && (g?.g?.length !== 2 || !g.u)) E.push("go." + k + " 단골"); if (!g?.hi || !g.lo) E.push("go." + k + " 철"); }
  const ids = new Set(); for (const p of T.one || []) { if (ids.has(p.id)) E.push("겹친 id " + p.id); ids.add(p.id); if (!p.nm || !p.l || !p.p || !p.no || !p.g?.t || !p.g?.x || p.g.c?.length !== 3) E.push("one." + p.id); (p.g?.c || []).forEach((c, i) => { if (!c.t || !c.r || !c.e || !c.sf || !c.g) E.push(`one.${p.id}.${i}`); }); } if ((T.one || []).length < 24) E.push("한 사람 " + (T.one || []).length + "명"); for (const k of ["idle", "wh", "oneIn"]) if (!(T[k]?.length >= 3)) E.push(k); if (!T.oneEnd) E.push("oneEnd"); return E;
}
