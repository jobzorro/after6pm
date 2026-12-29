 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { h01 } from "./fun4.js";
export const LJ = { from: 45, gap: 8, own: 48, echo: 14 };
export const on = () => !!D.LATEJ_ON;
const X = { names: (j) => j, now: () => [] };
export function use(o) { Object.assign(X, o); }
const T = () => GEN.LATEJOB || {}, cl = (v, a, b) => Math.max(a, Math.min(b, v)), pl = (v) => `+${Math.round(v * 100) / 100}`;
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:lj:${k}`);
const stars = (L, g) => { for (const x of L) x.rating = cl((x.rating || 4.3) + g * 0.02, 3, Math.max(x.rating || 0, 4.95)); return L.length ? `별점 ${pl(g * 0.02)}` : ""; };
const REP = {  
  vibe: (s, g) => { s.vibe.rep = cl((s.vibe.rep || 0) + g, 0, 100); return `개발 평판 +${g}`; }, insta: (s, g) => { s.ins.fan = cl((s.ins.fan ?? 40) + g, 0, 100); return `팬심 +${g}`; },
  buying: (s, g) => stars([s.buying], g), petsit: (s, g) => { const L = s.petsit?.homes || []; for (const h of L) h.trust = cl((h.trust || 0) + g, 0, 100); return L.length ? `신뢰 +${g}` : ""; },
  airbnb: (s, g) => stars(s.ab?.units || [], g), pr: (s, g) => stars((s.pr?.rooms || []).filter((r) => r.status === "open"), g), carwash: (s, g) => stars(s.carwash?.rating != null ? [s.carwash] : [], g), ucafe: (s, g) => stars(s.uc?.stores || [], g),
    cs: (s, g) => { s.cs.reviews = (s.cs.reviews || 0) + g; return `컨설팅 후기 +${g}개`; }, club: (s, g) => { s.club.sat = cl((s.club.sat ?? 60) + g, 0, 100); return `회원 만족 +${g}`; }, pioneer: (s, g) => { const P = s.pioneer; P.fame = cl((P.fame || 0) + g, 0, 100); return `이름값 +${g}`; }, chicken: (s, g) => stars(s.chicken?.stores || [], g), tutoring: (s, g) => { const L = s.tutoring?.studs || []; for (const x of L) x.sat = cl((x.sat ?? 60) + g, 0, 100); return L.length ? `학생 만족 +${g}` : ""; },
};
const HAVE = { airbnb: (s) => s.ab?.units?.length, pr: (s) => s.pr?.rooms?.some((r) => r.status === "open"), ucafe: (s) => s.uc?.stores?.length, petsit: (s) => s.petsit?.homes?.length, cs: (s) => s.cs?.open, club: (s) => s.club?.kind && s.club.members >= 3, pioneer: (s) => s.pioneer?.groups?.[0]?.made, chicken: (s) => s.chicken?.stores?.length, tutoring: (s) => s.tutoring?.studs?.length };
const mk = (j, x) => ({ kind: "event", tag: X.names(j), ...(/본가|우리 (엄마|아빠|어머니|아버지)/.test(x.x) ? {} : { noKin: 1 })  , title: x.t, text: x.x, onChoose: "lj", lj: { j, id: x.id }, choices: x.c.map((c) => ({ t: c.t, text: c.r, eff: c.e || {} })) });
export function start(s) {  
  if (!on() || s.over || s.ended || !s.sj) return; const A = s.sj.active || [], P = (s.lj ||= { h: {}, st: {}, ec: [] });
  for (const j of A) if (T()[j]) P.st[j] ??= Math.min(s.t, s.sj.onT?.[j] ?? s.t); for (const j of Object.keys(P.st)) if (!A.includes(j)) delete P.st[j];  
  if (s.age < LJ.from || s.t - (P.t ?? -99) < LJ.gap || (s.sceneQ || []).length > 1) return;
  const L = A.filter((j) => T()[j]?.length && s.t - P.st[j] >= LJ.own && (!HAVE[j] || HAVE[j](s))).flatMap((j) => T()[j].filter((x) => P.h[x.id] == null && !x.n).map((x) => [j, x])); if (!L.length) return;
  L.sort((a, b) => hs(s, a[1].id) - hs(s, b[1].id)); const [j, x] = L[0]; P.t = s.t; P.h[x.id] = s.t;
  s.sceneQ.push(mk(j, x));
}
export function again(s, j, n) { if (!on()) return null; const P = (s.lj ||= { h: {}, st: {}, ec: [] }), x = (T()[j] || []).filter((y) => y.n === n && P.h[y.id] == null).sort((a, b) => hs(s, a.id) - hs(s, b.id))[0]; if (!x) return null; P.h[x.id] = s.t; return mk(j, x); }  
export function choose(s, i, sc) { const f = sc?.lj, x = f && T()[f.j]?.find((y) => y.id === f.id), out = []; if (!x) return out; if (x.echo) (s.lj.ec ||= []).push({ t: s.t + LJ.echo, job: f.j, id: x.id }); const g = x.c[i]?.g, n = typeof g === "number" ? g : g?.rep; if (n && s.sj.active.includes(f.j)) { const l = REP[f.j]?.(s, n); if (l) out.push(l); } return out; }
export function month(s, notes) { const E = s.lj?.ec; if (!on() || !E?.length) return; const D0 = E.filter((e) => s.t >= e.t); if (!D0.length) return; s.lj.ec = E.filter((e) => s.t < e.t); for (const e of D0) { const x = T()[e.job]?.find((y) => y.id === e.id); if (x?.echo && s.sj?.active?.includes(e.job)) notes.push(`${X.names(e.job)}: ${x.echo}`); } }
export function demo(s, id) { const j = Object.keys(T()).find((k) => T()[k].some((x) => x.id === id)); if (!j) return null; s.lj = { h: {}, st: { [j]: 0 }, ec: [] }; return mk(j, T()[j].find((x) => x.id === id)); }  
