 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { h01 } from "./fun4.js";
export const UP = { wage: 40, tip: 5, hit: 2, miss: 1, first: 14, again: 8, buzz: 1, rate: 0.005, key: 1, gift: 0.3, giftM: 9, err: 0.28, who: "c081", late: 45 };
export const on = () => !!D.UCPRE_ON;
const X = { open: () => null, eff: () => [], pay: () => {}, won: (v) => v, pi: () => 1, stat: () => {}, active: () => false, listing: () => null, quote: () => null, contract: () => ({ ok: false }), room: () => 0, log: () => {} };
export function use(o) { Object.assign(X, o); }
const T = () => GEN.UC_DAWN || {}, ARM = ["clean", "mach", "shelf"], ARN = { clean: "청소부터 한다", mach: "기계부터 본다", shelf: "진열부터 바꾼다" };
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:ucp:${k}`);
export const hpre = (s) => hs(s, "ak");
const fresh = (s) => !!s.uc && !s.uc.stores.length && !(s.uc.moves > 0) && !(s.uc.soldN > 0);
export const live = (s) => on() && !!T().intro && X.active(s) && fresh(s) && !!s.uc.pre?.on;
const mk = (x, ch, k, extra) => ({ kind: "event", tag: "무인카페", title: x.t, text: x.x, bg: "ucafe", ...(["intro", "ask"].includes(k) || extra?.here ? { who: UP.who, whoJob: "무인카페 2곳 사장님" } : { view: "ucafe", dim: k === "dawn" || k === "beat" })  , onChoose: "ucp", ucp: { k, ...extra }, choices: ch.map((c) => ({ t: c.t, text: c.r || "", eff: c.e || {}, ...(c.sub ? { sub: c.sub } : {}) })) });

 
export function start(s) {
  if (!on() || !T().intro || s.over || s.ended || !s.uc) return; const U = s.uc;
  if (U.pre && !U.pre.ec && U.stores.length && s.age >= UP.late && U.pre.fl   && [4, 10].includes(s.cal) && T().echo) { U.pre.ec = s.t; s.sceneQ.push(mk(T().echo, T().echo.c, "echo")); return; }  
  if (!X.active(s) || !fresh(s)) return;
  const P = (U.pre ||= { t0: s.t, n: 0, tr: 0, seen: {} });
  if (!P.on) { if (s.t - P.t0 >= 1 && (P.no == null || s.t - P.no >= 6) && !(P.no2 > 1)) s.sceneQ.push(mk(T().intro, T().intro.c, "intro")); return; }
  const k = ARM[Math.floor(hs(s, "k" + s.t) * 3)], L = T().clue[k], S = (P.seen ||= {}); let i = Math.floor(hs(s, "i" + s.t) * L.length); for (let j = 0; j < L.length && S[k + i] != null; j++) i = (i + 1) % L.length; if (S[k + i] != null) i = L.map((_, j) => [j, S[k + j] ?? -1]).sort((a, b) => a[1] - b[1])[0][0];
  P.q = { t: s.t, k, i };
  const bi = [3, 6, 9, 12].indexOf(P.n); if (bi >= 0 && P.bt !== P.n && T().beat?.[bi]) { P.bt = P.n; s.sceneQ.push(mk(T().beat[bi], T().beat[bi].c, "beat", { here: bi === 1 || bi === 3 })); return; }
  if (P.n >= UP.first && s.t - (P.ot ?? -99) >= UP.again) { const sc = askScene(s, P); if (sc) { P.ot = s.t; s.sceneQ.push(sc); } else if (P.wt == null) { const w = waitScene(s, P); if (w) { P.wt = s.t; s.sceneQ.push(w); } } }
}
 
export function why(s) { if (!live(s)) return "지금은 맡은 새벽이 없어요"; return s.uc.pre.dT === s.t ? "이번 달 당번은 섰어요" : !s.uc.pre.q ? "다음 달부터예요" : null; }
export function go(s) {
  const P = s.uc.pre, q = P.q, x = T().clue[q.k][q.i]; P.dT = s.t; P.seen[q.k + q.i] = s.t; const v = Math.round(UP.wage * X.pi(s)); X.pay(s, v);
  return { lines: [`새벽 당번 수고비 +${X.won(v)}`], msg: "", scene: X.open(s, mk({ t: "새벽 네 시의 매장", x: x.x }, ARM.map((k) => ({ t: ARN[k] })), "dawn")) };
}
 
export function count(s, L, real) { const e = 1 + (hs(s, "c" + L.id) * 2 - 1) * UP.err; L.cnt = Math.max(5, Math.round((real / 30) * e)); const C = T().count || []; return C.length ? C[Math.floor(hs(s, "cl" + L.id) * C.length)].replace("{n}", L.cnt) : ""; }
export function open3(s, st) { if (!st.cnt || st.months !== 3 || !st.last?.cups) return ""; const b = Math.round(st.last.cups / 30), a = st.cnt, L = (T().open3 || []).filter((x) => x.when === "any" || x.when === (b < a * 0.93 ? "less" : b > a * 1.07 ? "more" : "any")); return L.length ? L[Math.floor(hs(s, "o3" + st.id) * L.length)].x.replace("{a}", a).replace("{b}", b) : ""; }
 
function deal(s, P) { const L = P.L && s.uc.listings.find((l) => l.id === P.L) || X.listing(s, UP.key); if (!L) return null; const q = X.quote(s, L), lack = Math.max(0, q.total - s.cash); return { L, q, lack, ok: lack <= X.room(s) }; }
function waitScene(s, P) {  
  const d = deal(s, P); if (!d || d.ok) return null; const all = X.won(d.q.total), gap = X.won(Math.max(10, Math.ceil((d.lack - X.room(s)) / 10) * 10));
  return mk({ t: "영수증 뒤의 숫자", x: `사장님이 영수증 뒤에 숫자를 하나 적어 준다. {지문}'${all}.' "여기 넘길 때 받을 값이에요." 대출을 보태도 ${gap}이 모자란다. "모이면 말해요. 당번은 계속 서고요."` }, [{ t: "영수증을 지갑에 넣는다", r: `앞에는 커피 한 잔 값, 뒤에는 ${all}이 적혀 있다. 지갑이 갑자기 무겁다.`, e: { mental: 2 } }, { t: "통장 숫자를 보여 준다", r: "사장님이 한참 들여다봤다. \"나도 그때 그랬어요.\" 그러고는 걸레를 건네줬다.", e: { mental: 3 } }], "wait", { here: 1 });
}
function askScene(s, P) {
  const A = T().ask, d = deal(s, P); if (!A || !d || !d.ok) return null; if (!s.uc.listings.includes(d.L)) s.uc.listings.push(d.L); P.L = d.L.id;   const n = (P.asked = (P.asked || 0) + 1);
  return mk({ t: A.t, x: n > 1 && A.again ? A.again : A.x }, [{ ...A.c[0], sub: `모두 ${X.won(d.q.total)}(보증금 · 권리금 · 기계와 집기까지)${d.lack ? ` · 모자란 ${X.won(d.lack + 100)}은 사업자대출` : ""}` }, { ...A.c[1], sub: `아홉 달 안에 열면 기계 값 30%를 대 준다(빌리면 ${X.won(Math.round(150 * X.pi(s) * UP.gift))} · 사면 ${X.won(Math.round(2200 * X.pi(s) * UP.gift))})` }, A.c[2]], "ask", { L: d.L.id });
}
export const giftOf = (s, mach) => (on() && s.uc?.pre?.gT != null && !s.uc.stores.length && s.t - s.uc.pre.gT <= UP.giftM ? Math.round(mach * UP.gift) : 0);
export function choose(s, i, sc) {  
  const f = sc?.ucp, P = s.uc?.pre, out = []; if (!f || !P) return out;
  if (f.k === "intro") { if (i === 0) { P.on = 1; P.t1 = s.t; const k = ARM[Math.floor(hs(s, "k" + s.t) * 3)]; P.q = { t: s.t, k, i: 0 }; X.log(s, "선배 매장 한 곳의 새벽 당번을 맡았다", "work"); out.push(`한 달에 한 번 · 수고비 월 ${X.won(Math.round(UP.wage * X.pi(s)))}`); } else { P.no = s.t; P.no2 = (P.no2 || 0) + 1; } return out; }
  if (f.k === "dawn") { const k = ARM[i], g = k === P.q?.k, R = g ? T().hit[k] : T().miss, n = P.n++, rk = g ? k : "miss", sr = ((P.sr ||= {})[rk] ||= []); P.tr += g ? UP.hit : UP.miss; { const F = R.map((_, j) => j).filter((j) => !(g && R[j]?.no?.includes(P.q.i)))  , L = F.filter((j) => !sr.includes(j)), Q = L.length ? L : F.filter((j) => j !== sr[sr.length - 1]), j = Q[Math.floor(hs(s, "r" + s.t) * Q.length)], y = R[j]; if (!L.length) sr.length = 0; sr.push(j); s._sceneText = y?.x ?? y; }   if (g) X.pay(s, Math.round(UP.tip * X.pi(s))); X.stat(s, g ? "hands" : "sense", g ? 0.5 : 0.3); const Y = T().say || []; return [g ? `흔적을 바로 읽었다 · 사장님이 ${X.won(Math.round(UP.tip * X.pi(s)))}을 더 넣었다` : "다른 데가 문제였다", ...(Y.length ? [`사장님: ${Y[(n + Math.floor(hs(s, "y") * Y.length)) % Y.length]}`] : [])]; }
  if (f.k === "ask") { if (!X.active(s)) return out;
    if (i === 0) { const r = X.contract(s, f.L); if (!r.ok) { s._sceneText = "서류를 펴 놓고 계산기를 다시 두드렸다. 이번 달에는 안 되겠다."; return [r.msg]; } const st = r.store; st.pre = 1; P.fl = 1; st.rating = Math.min(4.7, st.rating + P.tr * UP.rate); st.buzz = Math.min(45, (st.buzz || 0) + P.tr * UP.buzz); P.own = st.id; return [r.msg, "오던 손님이 그대로 온다"]; }
    if (i === 1) { P.fl = 1; P.gT = s.t; P.ot = s.t + 4; return ["아홉 달 안에 열면 기계 값 30% 덜 든다"]; }
  }
  return out;
}
 
export function demo(s, k) {
  s.uc.stores = []; s.uc.moves = 0; s.uc.soldN = 0; if (!s.sj.active.includes("ucafe")) s.sj.active.push("ucafe");
  if (k === "ucp") { s.uc.pre = null; return mk(T().intro, T().intro.c, "intro"); } if (k === "echo") return mk(T().echo, T().echo.c, "echo");
  s.uc.pre = { on: 1, t0: s.t - 2, n: k === "ask" ? 10 : 1, tr: 1, seen: {}, bt: 9 }; if (k === "ask") return askScene(s, s.uc.pre); start(s); return null;
}
