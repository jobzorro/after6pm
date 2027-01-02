 
 
 
 
 
import * as D from "./defs.js"; import * as CTX from "./ctx.js";
import * as GEN from "../gen/data.js";
import * as RD from "./round.js";
import { hashStr } from "./rng.js";
export const on = () => !!D.LONE_ON;
export const LN = {
  from: 39, steps: [0, 12, 36], rec: [5, 8, 11], mental: [2, 3, 3], cap: [80, 70, 60], ap: [0, 1, 2], leak: [6, 12, 18], old: [20000, 40000, 70000], gap: 6,  
  date: { wait: 12, rec: 2, mental: 1, cap: 90, aff: 1, gap: 8, old: 20000, leak: 5 }, free: 15,  
  rm: { from: 30, to: 35, pal: 3, palAff: 50, par: 60, meet: 12, need: 2, far: { rec: 2, mental: 2 } },
  dry: { from: 30, steps: [3, 6, 12], mental: [3, 5, 8], cut: [8, 16, 25] },  
  home: { happy: 50, side: 0.12, rec: 4, mental: 2 },  
  hurt: { sick: { cash: 60, hp: -10, ap: -1 }, proxy: { cash: 40, ap: -1, mental: -4 }, table: { mental: -6 }, show: { mental: -5 } },
};
if (typeof process !== "undefined" && process.env?.LNX) { const x = JSON.parse(process.env.LNX); for (const k in x) LN[k] = Array.isArray(LN[k]) || typeof LN[k] !== "object" ? x[k] : { ...LN[k], ...x[k] }; }
const X = { log: () => {}, won: (v) => v + "만", jo: (w, a) => w + a, name: () => "", pi: () => 1, nope: () => false, propose: () => [], coOut: () => false, due: () => false };
export function use(o) { Object.assign(X, o); }
const T = () => GEN.LONE || {}, hn = (x) => hashStr(String(x)) >>> 0;
export const ageAt = (s, t = s.t) => (s.startAge ?? 27) + t / 12;
export const loverOf = (s) => Object.keys(s.rel || {}).find((k) => s.rel[k]?.lover && !s.rel[k]?.spouse) || null;
const kidHome = (s) => (s.fam?.kids || []).some((k) => (s.t - (k.born ?? s.t)) / 12 < 19), mom = (s) => (s.fam?.parents || 0) > 0;  
const open = (s) => on() && RD.loveOpen(s);

 
export function stage(s) {  
  if (!open(s) || s.fam?.spouse || ageAt(s) < LN.from) return 0;
  const id = loverOf(s); if (id) return s.t - (s.rel[id].loverSince ?? s.t) >= LN.date.wait ? 9 : 0;
  const m = s.lone?.m || 0; return kidHome(s) ? 1 : m >= LN.steps[2] ? 3 : m >= LN.steps[1] ? 2 : 1;
}
export const far = (s) => (open(s) && s.rm?.far ? 1 : 0);
export function recOf(s) { const g = stage(s); return (g === 9 ? LN.date.rec : g ? LN.rec[g - 1] : 0) + (far(s) ? LN.rm.far.rec : 0) - (s.rm?.d?.love != null && on() ? 2 : 0) - (homeOn(s) ? LN.home.rec : 0); }
export const LEAK = "헛헛해서 쓴 돈";
export const leakP = (s) => { const g = stage(s); return g === 9 ? LN.date.leak : g && !kidHome(s) ? LN.leak[g - 1] : 0; };
export const dryM = (s) => (!open(s) || s.fam?.spouse || loverOf(s) || kidHome(s) || ageAt(s) < LN.dry.from ? 0 : Math.max(0, s.t - Math.max(s.rm?.mT ?? 0, s.rm?.t0 ?? s.t)));
export const dryG = (s) => { const m = dryM(s); return LN.dry.steps.filter((x) => m >= x).length; };
export const homeOn = (s) => open(s) && !!s.fam?.spouse && (s.fam.happy ?? 0) >= LN.home.happy;
export const dryCut = (s) => { if (homeOn(s)) return LN.home.side; const g = dryG(s); return g ? -LN.dry.cut[g - 1] / 100 : 0; };  
export const leakOf = (s, side) => Math.round(Math.max(0, side || 0) * leakP(s) / 100);
export const oldOf = (s) => { const g = stage(s); return g === 9 ? LN.date.old : g && !kidHome(s) ? LN.old[g - 1] : 0; };  
export const oldShow = (s) => Math.round(oldOf(s) * (s.ng?.hard ? 1.25 : 1));  
const oldT = (s) => (oldOf(s) ? ` · 파이어 목표 +${X.won(oldShow(s))}` : "");
export const mentalOf = (s) => { const g = stage(s); return (g === 9 ? LN.date.mental : g ? LN.mental[g - 1] : 0) + (far(s) ? LN.rm.far.mental : 0) + (dryG(s) ? LN.dry.mental[dryG(s) - 1] : 0) - (homeOn(s) ? LN.home.mental : 0); };
export const capIn = (s) => { const c = capOf(s); if (s.mental > c) s.mental = c; };
export const capOf = (s) => { const g = stage(s); return g === 9 ? LN.date.cap : g ? LN.cap[g - 1] : 100; };
export const apOf = (s) => { const g = stage(s); return (g && g !== 9 ? LN.ap[g - 1] : 0) - (on() && s.rm?.all ? 1 : 0); };  
export function info(s) {  
  const g = stage(s); if (!g) return null; const m = s.lone?.m || 0;
  return g === 9 ? { g, t: "결혼 이야기를 미루는 중", d: `멘탈 ${LN.date.cap}까지 · 회복 −${LN.date.rec} · 달마다 멘탈 −${LN.date.mental} · 번 돈 ${LN.date.leak}%가 샌다${oldT(s)}` }
    : { g, t: kidHome(s) ? "아이와 사는 집" : m < 12 ? "혼자 지내는 중" : `혼자 지낸 지 ${Math.floor(m / 12)}년${m % 12 ? ` ${m % 12}달` : ""}`, d: `멘탈 ${LN.cap[g - 1]}까지 · 회복 −${LN.rec[g - 1]} · 달마다 멘탈 −${LN.mental[g - 1]}${LN.ap[g - 1] ? ` · 행동력 −${LN.ap[g - 1]}` : ""}${leakP(s) ? ` · 번 돈 ${leakP(s)}%가 샌다` : ""}${oldT(s)}` };
}
const line = (s, k) => { const L = T()[k] || []; if (!L.length) return ""; const I = ((s.lone ||= { m: 0 }).i ||= {}); const n = I[k] ?? hn(`${s.seed}|${k}`) % L.length; I[k] = (n + 1) % L.length; return L[n % L.length]; };
const fill = (s, t) => { const id = loverOf(s), nm = id ? X.name(id) : ""; return String(t || "").replace(/\{lover\}(이|을|은|과|으로)?(?=[^가-힣]|$)/g, (_, a) => (a ? X.jo(nm, a) : nm)).split("{lover}").join(nm).replace(/\{j:([^|{}]*)\|([^{}]*)\}/g, (_, a, b) => (id && X.jon?.(s, id) ? a : b)); };  
const scOf = (s, x, o) => ({ kind: "event", bg: "home", view: "home", pace: "keep", onChoose: "lone", title: fill(s, x.t), text: fill(s, x.x), choices: x.c.map((c) => ({ t: fill(s, c.t), text: fill(s, c.r), eff: {} })), ...(x.lb ? { lb: x.lb } : {}), ...o });
 
const NEAR = new Set(["solo_fever", "solo_ricecake", "solo_clam", "solo_leak", "solo_boiler"]); const nextTo = (s) => (s.dr?.O || []).some((o) => o.id === "nextdoor" && (o.A?.[0] === 0 || o.A?.[0] === 1));
 
const bodyNear = (s) => s.t - Math.max(s.pa?.sq ?? -99, s.pa?.st ?? -99, ...(s.dr?.O || []).filter((o) => o.id === "l_heart").map((o) => o.q ?? o.t ?? -99)) < 6;
function soloScene(s) {
  const out = X.coOut(s), L = (T().solo || []).filter((x) => CTX.ok(s, x) && (!x.w || (x.w === "in") === !out) && !(NEAR.has(x.id) && nextTo(s)) && !(x.id === "solo_surgery" && bodyNear(s))); if (!L.length) return null; const seen = ((s.lone ||= {}).seen ||= []);
  const C = L.filter((x) => !seen.includes(x.id)), P = C.length ? C : L.filter((x) => !x.one   && !seen.slice(-8).includes(x.id)), x = P[hn(`${s.seed}|solo|${s.t}`) % P.length]; if (!x) return null; if (seen.includes(x.id)) seen.splice(seen.indexOf(x.id), 1); seen.push(x.id);
  const h = LN.hurt[x.k] || LN.hurt.table, sc = scOf(s, x, { tag: "혼자 사는 일", id: "lone_solo", lone: { k: "solo", w: x.w } });
  const bad = { ...(h.cash ? { cash: -Math.round(h.cash * X.pi(s)), cashAs: x.as || (x.k === "sick" ? "병원비" : "대신해 줄 사람 비용") } : {}), ...(h.hp ? { hp: h.hp } : {}), ...(h.ap ? { ap: h.ap } : {}), ...(h.mental ? { mental: h.mental } : {}) };
  sc.choices[0].eff = { ...bad, ap: (bad.ap || 0) - 1, mental: (bad.mental || 0) + 5, stat: { charm: 0.6 } }; sc.choices[1].eff = { ...bad, mental: (bad.mental || 0) - 5 }; if (h.cash && x.pay) for (const c of sc.choices) c.text += " " + x.pay.replace("{w}", X.won(-bad.cash));   return sc;
}
export function loverScene(s) {
  const L = T().lover || [], n = s.lone?.ln || 0; if (!L.length) return null; s.lone.ln = n + 1;
  const sc = scOf(s, L[(hn(`${s.seed}|lover`) + n) % L.length], { tag: "연인", id: "lone_lover", who: loverOf(s), lone: { k: "lover", id: loverOf(s) } });
  sc.choices[1].eff = { aff: -4, mental: -2 }; sc.choices[2].eff = { aff: -10, mental: -4 }; return sc;
}
export function month(s, notes, scenes) {  
  if (!open(s)) return; if (s.fam?.spouse || loverOf(s) || kidHome(s)) (s.rm ||= { d: {}, mt: 0 }).mT = s.t;   try { rmMonth(s, notes, scenes); } catch (e) { console.warn("[서른다섯 전에]", e); }
  { const g = dryG(s), m = dryM(s); if (g && (LN.dry.steps.includes(m) || m % 3 === 0)) { const t = line(s, "dry"); notes.push(`${t ? t + " " : ""}${m}달째 일만 했다 · 멘탈 −${LN.dry.mental[g - 1]} · 투잡 수입 −${LN.dry.cut[g - 1]}%`); } }
  if (ageAt(s) < LN.from) return; const V = (s.lone ||= { m: 0 }), L = T();
  if (s.fam?.spouse) { if (V.m || V.lm) { notes.push(line(s, "wed") || "집에 불이 켜져 있다"); s.mental = Math.min(100, s.mental + 10); } V.m = 0; V.lm = 0; return; }
  const id = loverOf(s);
  if (id) {
    if (V.m > 0) { s.mental = Math.min(100, s.mental + LN.free); notes.push(`${line(s, "free")} 공허함이 가셨다 · 멘탈 +${LN.free}`.trim()); X.log(s, "마음이 덜 비었다."); } V.m = 0;
    if (stage(s) !== 9) return; V.lm = (V.lm || 0) + 1; s.rel[id].aff = Math.max(0, s.rel[id].aff - LN.date.aff);
    if (V.lm % 3 === 1) { const t = line(s, "noteL"); if (t) notes.push(fill(s, t)); }
    if (!X.due(s) && !X.nope(id) && (V.sT == null || s.t - V.sT >= LN.date.gap)) { const sc = loverScene(s); if (sc) { V.sT = s.t; scenes.push(sc); } }
    return;
  }
  V.lm = 0; if (kidHome(s)) return;   const g0 = stage(s); V.m = (V.m || 0) + 1; const g = stage(s);
  if (!V.st && L.start) { V.st = s.t; V.sT = s.t; const late = ageAt(s) >= LN.from + 1, sc = scOf(s, late && L.start40 ? L.start40 : L.start, { tag: late ? "혼자" : "서른아홉", id: "lone_start", once: "big", lone: { k: "start" }, warn: { head: "집에 혼자다", sub: `멘탈이 ${LN.cap[g - 1]}까지만 찬다 · 회복 −${LN.rec[g - 1]} · 달마다 멘탈 −${LN.mental[g - 1]}${LN.ap[g - 1] ? ` · 행동력 −${LN.ap[g - 1]}` : ""} · 번 돈 ${LN.leak[g - 1]}%가 샌다 · 파이어 목표 +${X.won(oldShow(s))}${g < 3 ? " · 오래 갈수록 깊어진다" : ""}`   } }); sc.choices[0].eff = { ap: -1 }; sc.choices[1].eff = { ap: -1, cash: -Math.round(20 * X.pi(s)), cashAs: "모임 참가비", stat: { charm: 1 } }; sc.choices[2].eff = { mental: -3 }; scenes.push(sc); return; }
  if (g > g0 && g > 1) notes.push(`${line(s, "note" + g)} 공허함이 깊어졌다 · 멘탈 ${LN.cap[g - 1]}까지 · 행동력 −${LN.ap[g - 1]}`);
  else if (V.m % 2 === 0) { const t = line(s, "note" + g); if (t) notes.push(t); }
  if (!X.due(s)   && (V.sT == null || s.t - V.sT >= LN.gap)) { const sc = soloScene(s); if (sc) { V.sT = s.t; scenes.push(sc); } }
}
export function choose(s, i, sc, r) {
  const f = sc?.lone; if (!f) return [];
  if (f.k === "start") { if (i === 2) return []; (s.lone ||= {}).app = s.t; return X.meet ? X.meet(s, r, i === 1 ? "산악회에서 물잔을 채워 준 사람이다. " : "소개를 받았다. ") : []; }
  if (f.k === "lover" && i === 0) return X.propose(s, r, f.id) || [];
  return [];
}
export const stale = (s, sc) => { const f = sc?.lone; if (!f) return false; if (f.k === "rm") return false; if (s.fam?.spouse) return true; if (f.w && (f.w === "in") === X.coOut(s)) return true; const id = loverOf(s); return f.k === "lover" ? id !== f.id : !!id; };

 
export function met(s) { if (!open(s)) return; const V = (s.rm ||= { d: {}, mt: 0 }); if (V.mT !== s.t) { V.mT = s.t; if (ageAt(s) >= LN.rm.from) V.mt = (V.mt || 0) + 1; } }
const pals = (s) => Object.values(s.rel || {}).filter((x) => (x.aff || 0) >= LN.rm.palAff).length;
export function tasks(s) {
  const B = LN.rm, V = s.rm || { d: {} }, d = V.d || {}, P = s.fam?.parents || 0;
  return [["pal", "친한 사람 셋", Math.min(B.pal, pals(s)), B.pal, "호감 50부터", "map"], ["love", "한 사람과 사귀기", loverOf(s) || s.fam?.spouse ? 1 : 0, 1, "연인이 생기면", "people"], ["par", "부모님과 가까이", Math.min(B.par, Math.round(P)), B.par, "본가에 들르기", "parents"], ["meet", "사람 만난 달", Math.min(B.meet, V.mt || 0), B.meet, "한 달에 한 번만 만나도 한 칸", "map"]]
    .map(([k, n, v, need, how, go]) => ({ k, n, v, need, how, go, gone: k === "par" && !(P > 0), done: d[k] != null || (k === "par" && !(P > 0)) }));
}
export const doneN = (s) => tasks(s).filter((x) => x.done).length;
export const rmOn = (s) => open(s) && !!s.rm?.t0 && !s.rm.end;
const GIFT = { pal: (s) => { const V = (s.mk = s.mk || { evT: -99, seen: {}, list: [] }); if (!s.sj?.active?.length) { s.st.charm = (s.st.charm || 0) + 2; return "매력 +2"; } for (const j of s.sj.active) V.list.push({ id: `rm_${j}_${s.t}`, job: j, v: 0.06, until: s.t + 13  , n: "친구들이 보낸 손님" }); return "투잡 수입 +6% · 열두 달"; }, love: (s) => { s.mental = Math.min(100, s.mental + 10); return "멘탈 +10 · 회복 +2가 계속 붙는다"; }, par: (s) => { const v = Math.round(200 * X.pi(s)); X.money(s, v); return `부모님이 적금 봉투를 주셨다 · ${X.won(v)}`; }, meet: (s) => { for (const k of ["charm", "talk"]) s.st[k] = (s.st[k] || 0) + 2; return "매력 +2 · 말빨 +2"; } };
function rmMonth(s, notes, scenes) {
  const B = LN.rm, a = ageAt(s, s.t + 1), L = T(), V = (s.rm ||= { d: {}, mt: 0 }); V.d ||= {}; if (a < B.from) return;
  const push = (k, tag, eff, warn) => { const x = L[k]; if (!x) return; const sc = scOf(s, x, { tag, id: "rm_" + k, ...(k === "m34" ? { noKin: 1 } : {})  , once: "big", lone: { k: "rm" }, ...(warn ? { warn } : {}) }); (eff || []).forEach((e, i) => { if (sc.choices[i]) sc.choices[i].eff = e; }); scenes.push(sc); };
  if (!V.t0) { if (a >= B.to - 1) { V.t0 = s.t; V.end = 1; return; } V.t0 = s.t || 1; if (a >= 31) { if (a >= 32) V.s32 = 1; notes.push("서른다섯 전에 할 일을 적어 두었다. 친한 사람 셋, 연애, 부모님, 사람 만난 달 열둘"); return; }   push(mom(s) ? "m30" : "m30n", "서른", [{ mental: 2 }, { mental: -2 }]); return; }  
  if (!V.end || V.far) for (const x of tasks(s)) if (V.d[x.k] == null && x.v >= x.need) { V.d[x.k] = s.t; const g = GIFT[x.k](s); notes.push(`${(L.step?.[x.k] || [""])[hn(`${s.seed}|${x.k}`) % Math.max(1, (L.step?.[x.k] || []).length)]} ${x.n} · ${g}`.trim()); X.log(s, `${x.n}, 해냈다.`); }
  const n = doneN(s);
  if (!V.end) {
    if (a >= 32 && !V.s32) { V.s32 = 1; if (n < 3 && mom(s)) push("m32", "서른둘", [{ ap: -1, mental: 3 }, { mental: -3 }]); }
    if (a >= 34 && !V.s34) { V.s34 = 1; if (n < 4 && mom(s)) push("m34", "서른넷", [{ ap: -1, mental: 3 }, { mental: -3 }]); }
    if (a >= B.to) { V.end = s.t;
      if (n >= 4) { V.all = 1; push(mom(s) ? "end4" : "end4n", "서른다섯", [{ mental: 10 }]); }
      else if (n >= B.need) push("end2", "서른다섯", [{ mental: 4 }, { mental: 4 }]);
      else { V.far = 1; const two = loverOf(s) || s.fam?.spouse; push(two ? "end1" : "end0", "서른다섯", [{ mental: -8 }, { mental: -8 }], { head: two ? "둘이서만 앉았다" : "부를 사람이 없다", sub: `회복 −${B.far.rec} · 달마다 멘탈 −${B.far.mental} · 서른다섯 전에 못 한 일 둘을 채우면 풀린다` }); } }
    return;
  }
  if (V.far && n >= B.need) { V.far = 0; notes.push(`${(L.back || ["다시 전화가 온다"])[hn(s.seed + "|bk") % Math.max(1, (L.back || [1]).length)]} 멀어졌던 사람들이 돌아왔다`); }
  else if (V.far && (s.t - V.end) % 4 === 0) { const t = line(s, "far"); if (t) notes.push(t); }
}
export const demoScene = (s, k) => (k === "solo" ? soloScene(s) : T()[k] ? scOf(s, T()[k], { tag: "시험", id: "demo_" + k, lone: { k: "rm" }, ...(k === "m34" ? { noKin: 1 } : {}) }) : null);  
