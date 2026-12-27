 
 
 
 
import * as SYN from "./syn.js";
import { addMoney, mod, won, log, jo } from "./core.js";
import { csx, rpgLv, rpgLive, deskStage } from "./cs.js";

export const KS = ["essay", "interview", "total", "move"];
export const DEF = {
  essay: { n: "자소서", st: ["write"], sn: "글쓰기", t: ["자소서 첫 줄부터", "숫자로 쓰는 자소서", "끝까지 읽히는 자소서"], film: "같은 문단을 네 번 읽었다. 네 번째가 제일 나았다.", up: "작년 예시 문장을 걷어 내고 올해 문항으로 다시 찍었다." },
  interview: { n: "면접", st: ["talk"], sn: "말빨", t: ["면접 전날 밤 강의", "꼬리질문 세 개까지", "면접관이 고개 끄덕인 답"], film: "혼자 면접관도 하고 지원자도 했다. 이웃이 벽을 두드렸다.", up: "AI 면접 부분을 새로 찍어 끼웠다. 옛 화면 속 내가 좀 젊었다." },
  total: { n: "취업종합", st: ["career"], sn: "커리어", t: ["취업, 뭐부터 하지", "공고에서 합격까지", "취업 한 판 정리"], film: "공고 고르기부터 첫 출근 전날까지. 물을 두 통 마셨다.", up: "채용 일정과 전형 순서를 올해 것으로 갈아 끼웠다." },
  move: { n: "이직종합", st: ["career", "talk"], sn: "커리어·말빨", t: ["퇴사 말고 이직", "경력기술서 다시 쓰기", "연차값 제대로 받기"], film: "\"퇴사부터 하지 마세요.\" 이 말만 열한 번 했다.", up: "요즘 헤드헌터가 묻는 것들로 뒷부분을 다시 찍었다." },
};
 
 
export const VB = { base: 27, one: 37, all: 140, keep: 9, drop: 0.03, low: 0.4, rev: 150, film: 34, cost: 15, cool: 6, bk: 0.985, ease: 0.85, q: 1.2 };
const cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), num = (x) => (Number.isFinite(x) ? x : 0);

 
export function ens(s) {
  const cs = s.cs; if (!cs) return null; const v = (cs.vod = cs.vod || { prog: 0, n: 0, income: 0 }); if (v.p) return v;
  v.p = {}; v.mk = {}; v.bk = 0; v.ease = 0; v.lm = 0;
  const old = num(v.income), book = s.sx?.cs?.book ? 1 : 0, n = cl(num(v.n) - book, 0, 4);
  if (old > 0 || n) {
    for (const k of KS.slice(0, n)) v.p[k] = { lv: level(s, k).lv, t: s.t - VB.keep - 6, t0: s.t - VB.keep - 6, u: 0 };
    if (book) v.bk = Math.min(old, 25 * SYN.pi(s));
    const now = pay(s).sum, was = Math.min(old * (1 + csx(s, "vod")), VB.all * SYN.pi(s) + v.bk); v.ease = Math.max(0, Math.round(was - now)); v.lm = Math.round(old * (1 + csx(s, "vod")));
  }
  if (num(v.prog) > 0) { const k = KS.find((x) => !v.p[x]); if (k) v.mk[k] = Math.min(99, v.prog); }
  v.prog = 0; v.income = 0; return v;
}
 
export function level(s, k) {
  const cs = s.cs, d = DEF[k], R = rpgLive(s) ? cs.rpg : null, L = R ? Math.max(1, ...Object.keys(R.x || {}).map((f) => rpgLv(R, f))) : cl(1 + Math.floor((cs.passes || 0) / 40), 1, 10);
  const st = d.st.reduce((a, x) => a + num(s.st?.[x]), 0) / d.st.length, f = num(s.fame), c = cl(num(cs.lv) || 1, 1, 5);
  const v = 1 + 3 * (L - 1) / 9 + 3 * cl((st - 60) / 120, 0, 1) + 2 * cl(f / 100, 0, 1) + (c - 1) / 4;
  return { lv: cl(Math.floor(v + 0.25), 1, 10), why: [[R ? "직군 Lv" : "합격 경험", R ? L : cs.passes || 0], [d.sn, Math.round(st)], ["명성", Math.round(f)], ["컨설팅 Lv", c]] };
}
export const fresh = (age) => cl(1 - VB.drop * Math.max(0, age - VB.keep), VB.low, 1);
const known = (s) => 0.4 + 0.6 * Math.min(1, (num(s.cs.reviews) + num(s.cs.ch?.youtube?.subs) / 100) / VB.rev);
const multOf = (s) => (1 + csx(s, "vod")) * mod(s, "vodMult", 1);
const oneOf = (s, p, f, m = multOf(s)) => Math.min(VB.one, VB.base * Math.pow(p.lv / 10, VB.q) * f * known(s) * m) * SYN.pi(s);
 
export function pay(s) {
  const v = s.cs?.vod; if (!v?.p) return { by: {}, sum: 0, capped: false, bk: 0, ease: 0 };
  const m = multOf(s), by = {}; let t = 0; for (const k of KS) if (v.p[k]) t += by[k] = oneOf(s, v.p[k], fresh(s.t - v.p[k].t), m);
  const top = VB.all * SYN.pi(s), x = t > top ? top / t : 1; let sum = 0; for (const k in by) sum += by[k] = Math.round(by[k] * x);
  const bk = Math.round(num(v.bk) * m), ease = Math.round(num(v.ease)); return { by, sum: sum + bk + ease, capped: x < 1, bk, ease };
}
export const upCost = (s) => Math.round(VB.cost * SYN.pi(s));
const titleOf = (k, lv) => DEF[k].t[lv >= 8 ? 2 : lv >= 5 ? 1 : 0];
 
export function pick(s) {
  const v = ens(s); const a = KS.find((k) => !v.p[k] && v.mk[k] > 0) || KS.find((k) => !v.p[k]); if (a) return a;
  const o = KS.slice().sort((x, y) => v.p[x].t - v.p[y].t)[0]; return `up:${o}`;
}
const parse = (s, arg) => { const a = String(arg || pick(s)), up = a.startsWith("up:"), k = up ? a.slice(3) : a; return DEF[k] ? { up, k } : null; };
export function can(s, arg) {
  if (num(s.cs.reviews) < 20) return "후기 20개부터"; const v = ens(s), a = parse(s, arg); if (!a) return "지금은 할 수 없어요"; const p = v.p[a.k], d = DEF[a.k];
  if (!a.up) return p ? `${d.n} VOD는 이미 올렸어요` : null; if (!p) return "아직 올린 VOD가 없어요";
  const w = p.t + VB.cool - s.t; if (w > 0) return `${w}달 뒤에 다시 고칠 수 있어요`; const c = upCost(s); return s.cash < c ? `${jo(won(c), "이", "가")} 있어야 해요` : null;
}
export function act(s, arg, boost = 1) {
  const v = ens(s), a = parse(s, arg); if (!a) return { ok: false, msg: "" }; const { k, up } = a, d = DEF[k]; s.mental = cl(s.mental + mod(s, "vodMental", 0), 0, 100);
  if (up) {
    const p = v.p[k], c = upCost(s), b0 = pay(s).by[k] || 0, l0 = p.lv; s.cash -= c; addMoney(s, "exp", "컨설팅 광고·수수료", c); p.lv = Math.max(p.lv, level(s, k).lv); p.t = s.t; p.u = (p.u || 0) + 1;
    const b1 = pay(s).by[k]; log(s, `${d.n} VOD를 최신 흐름으로 고쳤다`, "work"); return { lines: [`「${titleOf(k, p.lv)}」 월 ${won(b0)} → ${won(b1)}`, ...(p.lv > l0 ? [`수준 ${l0} → ${p.lv}`] : []), `편집비 −${won(c)}`], msg: d.up };
  }
  v.mk[k] = num(v.mk[k]) + VB.film * mod(s, "vodSpeed", 1) * boost;
  if (v.mk[k] < 100) return { lines: [`${d.n} VOD ${Math.round(v.mk[k])}%`], msg: d.film };
  delete v.mk[k]; const lv = level(s, k).lv; v.p[k] = { lv, t: s.t, t0: s.t, u: 0 }; v.n = num(v.n) + 1; log(s, `${d.n} VOD 「${titleOf(k, lv)}」 공개`, "work");
  return { lines: [`「${titleOf(k, lv)}」 공개 · 수준 ${lv}`, `이번 달 약 ${won(pay(s).by[k])}`], msg: "표지에 내 얼굴을 작게 넣었다. 첫 구매자는 어제 상담한 사람이었다." };
}
 
export function month(s) {
  const v = ens(s); const x = pay(s).sum; if (x > 0) { s.cash += x; addMoney(s, "inc", "VOD·전자책", x); } v.lm = x;
  if (v.bk) { v.bk *= VB.bk; if (v.bk < 1) v.bk = 0; } if (v.ease) { v.ease *= VB.ease; if (v.ease < 2) v.ease = 0; }
}
export const book = (s, amt) => { const v = ens(s); v.n = num(v.n) + 1; v.bk = num(v.bk) + amt; };
 
export function stock(s, pct) {
  const v = ens(s), a = pick(s); if (!a.startsWith("up:")) { v.mk[a] = Math.min(99, num(v.mk[a]) + pct); return `${DEF[a].n} VOD 촬영 +${pct}%`; }
  const p = v.p[a.slice(3)], m = Math.max(1, Math.round(pct / 5)), t = Math.min(s.t, p.t + m); if (t === p.t) return null; p.t = t; return `${DEF[a.slice(3)].n} VOD가 조금 새로워졌다`;
}
export const brand = (s) => { const p = ens(s).p; return KS.every((k) => p[k]?.lv >= 7); };  
export const cardOn = (s) => !!s.cs?.open && deskStage(s) >= 4;
export function view(s) {
  const v = ens(s), P = pay(s), L = KS.map((k) => {
    const p = v.p[k], now = level(s, k), d = DEF[k]; if (!p) return { k, n: d.n, now, pg: Math.round(num(v.mk[k])), arg: k, why: can(s, k) };
    const age = s.t - p.t, f = fresh(age); return { k, n: d.n, on: 1, now, title: titleOf(k, p.lv), lv: p.lv, u: p.u || 0, age, yr: Math.floor(((s.year || 0) * 12 + (s.cal || 1) - 1 - (s.t - p.t0)) / 12), fresh: Math.round(f * 100), old: f <= 0.7 ? (f <= VB.low + 0.001 ? 2 : 1) : 0, pay: P.by[k], arg: `up:${k}`, why: can(s, `up:${k}`), to: Math.max(p.lv, now.lv) };
  });
  return { L, n: L.filter((x) => x.on).length, sum: P.sum, lm: Math.round(num(v.lm)), bk: P.bk, ease: P.ease, capped: P.capped, cost: upCost(s), stale: L.filter((x) => x.old && !x.why).length };
}
 
export function botArg(s) {
  if (!cardOn(s) || num(s.cs.reviews) < 20) return null; const a = pick(s); if (!a.startsWith("up:")) return a; const v = s.cs.vod;
  return KS.map((k) => `up:${k}`).filter((x) => !can(s, x) && s.cash > upCost(s) * 4).filter((x) => { const p = v.p[x.slice(3)]; return fresh(s.t - p.t) <= 0.8 || level(s, x.slice(3)).lv >= p.lv + 2; }).sort((x, y) => v.p[x.slice(3)].t - v.p[y.slice(3)].t)[0] || null;
}
