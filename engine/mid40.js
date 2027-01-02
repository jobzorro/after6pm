 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { hashStr } from "./rng.js";
export const on = () => !!D.MID40_ON;
export const M4 = { from: 35, over: 80  , per: 30, gap: 12, max: 3, pty: 36  , out: 6, outAt: [1, 3, 5], red: { mo: 12, grace: 20, gap: 14, fix: 12, fixMo: 14, ap: 2 } };
if (typeof process !== "undefined" && process.env?.M4X) Object.assign(M4, JSON.parse(process.env.M4X));
const X = { lone: () => 0, log: () => {}, stop: () => ({ ok: false }), busy: () => false, jobs: () => [] };
export function use(o) { Object.assign(X, o); }
const TXT = () => GEN.MID40 || {};
const hn = (x) => hashStr(String(x)) >>> 0;
export const ageAt = (s) => (s.startAge ?? 27) + s.t / 12;
export const late = (s) => on() && ageAt(s) >= M4.from;

 
export function gain(s, v) {  
  if (!(v > 0) || !late(s) || (s.ease?.n || 0) >= M4.max || X.lone(s)) return;  
  const o = s.mental + v - Math.max(M4.over, s.mental); if (o > 0) { const E = (s.ease ||= { n: 0, p: 0 }); E.n ||= 0; E.p = (E.p || 0) + o; }
}
export const cells = (s) => (on() ? s?.ease?.n || 0 : 0);
export function spend(s) { if (cells(s) <= 0) return false; s.ease.n--; s.ease.u = (s.ease.u || 0) + 1; return true; }
function easeMonth(s, notes) {
  const E = s.ease; if (!E || E.n >= M4.max || E.p < M4.per || (E.t != null && s.t - E.t < M4.gap)) return;
  const first = E.t == null; E.n++; E.p = 0; E.t = s.t; const L = TXT().ease || [];  
  notes.push(first ? "여유가 한 칸 생겼다. 마음이 넉넉한 달이 이어졌다. 큰일이 있는 달에 한 칸을 쓰면 두 배로 움직인다" : `여유가 한 칸 더 생겼다(${E.n}칸)${L.length ? ". " + L[hn(`${s.seed}|ease|${E.t}`) % L.length] : ""}`);
}

 
export const outWait = (s) => (on() && s.co?.retired && (s.co.quit || s.co.fired) ? Math.max(0, M4.out - (s.co.exitT != null ? s.t - s.co.exitT : 0)) : 0);
function outMonth(s, scenes) {
  if (!s.co?.retired || s.co.exitT == null) return; const L = TXT().out || []; if (!L.length) return;
  const O = ((s.m4 ||= {}).o ||= { x: s.co.exitT, n: 0 }); if (O.x !== s.co.exitT) { O.x = s.co.exitT; O.n = 0; }
  const at = M4.outAt[O.n]; if (at == null || s.t + 1 - s.co.exitT < at || s.t + 1 - s.co.exitT > M4.out) return;
  const V = L[O.n] || [], x = V[hn(`${s.seed}|out|${O.x}`) % Math.max(1, V.length)]; O.n++; if (!x) return;
  scenes.push({ kind: "event", tag: "회사 밖 반년", title: x.title, text: x.text, bg: x.bg || "home", view: x.bg || "home", id: `m4_out${O.n}`, onChoose: "m4", m4: { k: "out", x: O.x }, choices: x.c.map((c) => ({ t: c.t, text: c.r, eff: c.e || {} })) });
}

 
export function pxOf(s, M, h) {  
  const o = { ...(h.px || {}) }, d = (a, b) => Math.round((M.inc[a] || 0) - (M.exp[b] || 0)), A = s.sj?.active || [];
  if (A.includes("pr")) o.pr = h.pr; if (A.includes("cs")) o.cs = h.cs; if (A.includes("insta")) o.insta = h.ig;
  if (A.includes("airbnb")) o.airbnb = d("에어씨앤씨 매출", "에어씨앤씨 비용"); if (A.includes("ucafe")) o.ucafe = d("무인카페 매출", "무인카페 비용");
  return o;
}
export function books(s, M, h, scenes) {
  if (!on()) return; const P = ((s.m4 ||= {}).p ||= {}), px = pxOf(s, M, h), A = s.sj?.active || [];
  for (const k of Object.keys(P)) if (!A.includes(k)) { delete P[k]; if (s.m4.a) delete s.m4.a[k]; if (s.m4.r) delete s.m4.r[k];   }
  for (const k of A) { (s.m4.a ||= {})[k] ??= s.t; const L = (P[k] ||= []); L.push(px[k] || 0); if (L.length > M4.red.mo) L.shift(); }
  if (s.era?.pandemic || !(TXT().red || []).length) return;  
  for (const k of A) {
    const L = P[k]; if (L.length < M4.red.mo || L.reduce((a, b) => a + b, 0) >= -M4.red.mo  ) continue;
    if (s.t - (s.m4.a?.[k] ?? s.t) < M4.red.grace) continue;
    const R = s.m4.r?.[k]; if (R && s.t - R.t < M4.red.gap * (R.n > 1 ? 2.5 : 1)  ) continue; if (X.busy(s, k)) continue;
    const sc = redScene(s, k); if (sc) { (s.m4.r ||= {})[k] = { t: s.t, n: (R?.n || 0) + 1 }; scenes.push(sc); return; }
  }
}
export function redScene(s, k) {
  const L = TXT().red || [], M = [...(TXT().redMore || []), ...(GEN.L45?.res?._redMore || [])], n = s.m4?.r?.[k]?.n || 0, x = n > 1 && M.length ? M[Math.min(n - 2, M.length - 1)] : L[n === 0 ? hn(`${s.seed}|red|${k}`) % Math.max(1, L.length - 1) : L.length - 1]; if (!x) return null;  
  const nm = D.SIDEJOBS[k]?.n || "투잡", sum = Math.abs((s.m4?.p?.[k] || []).reduce((a, b) => a + b, 0)), W = X.won ? X.won(sum) : sum + "만", f = (t) => X.jo ? t.replace(/\{일:([^/{}]+)\/([^{}]+)\}/g, (_, a, b) => X.jo(nm, a, b)).split("{일}").join(nm).split("{돈}").join(W) : t;
  return { kind: "event", tag: nm, title: f(x.title), text: f(x.text), bg: "home", id: "m4_red", pace: "keep", onChoose: "m4", m4: { k: "red", j: k }, choices: x.c.map((c, i) => ({ t: f(c.t), text: f(c.r), eff: i === 1 ? { ap: -M4.red.ap, ...(c.e || {}) } : c.e || {} })) };
}
export function choose(s, i, sc) {
  const f = sc?.m4; if (!f || f.k !== "red") return []; const nm = D.SIDEJOBS[f.j]?.n || "투잡";
  if (i === 0) { const r = X.stop(s, f.j); return r.ok ? [r.msg] : [r.msg || "이번 달 안에 정리해요"]; }
  const V = (s.mk = s.mk || { evT: -99, seen: {}, list: [] }); V.list.push({ id: `m4fix_${f.j}_${s.t}`, job: f.j, v: M4.red.fix / 100  , until: s.t + M4.red.fixMo, n: "뜯어고친 자리" });
  if (s.m4?.p) s.m4.p[f.j] = []; X.log(s, `${nm} 장부를 처음부터 다시 봤다.`); return [`${nm} 수입 +${M4.red.fix}% · ${M4.red.fixMo}달`];
}
 
export const stale = (s, sc) => { const f = sc?.m4; if (!f) return false; if (f.k === "out") return !s.co?.retired || s.co.exitT !== f.x; return !s.sj?.active?.includes(f.j); };
export function month(s, notes, scenes) { if (!on()) return; easeMonth(s, notes); outMonth(s, scenes); }
