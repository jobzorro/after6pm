 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { h01 } from "./fun4.js";
export const PM = { from: 35, to: 49, ap: 3, off: 3, last: 10, p0: 0.45, pn: 0.03, back: 36, backM: 6 };
export const on = () => !!D.PROM_ON;
const X = { has: () => true, apply: () => [], open: () => null, log: () => {}, away: () => false };
export function use(o) { Object.assign(X, o); }
const L0 = () => (Array.isArray(GEN.PROMISE) ? GEN.PROMISE : []);
export const list = L0;
const get = (id) => L0().find((x) => x.id === id);
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:pm:${s.t}:${k}`);
 
const who = (s, need) => (need === "partner" ? String(s.fam.spouse ?? Object.keys(s.rel || {}).find((k) => s.rel[k]?.lover) ?? "") : /^kid/.test(need || "") ? ((k) => (k ? `${k.born}:${k.name}` : ""))((s.fam.kids || []).filter((k) => k.name && s.t - k.born >= 72 && s.t - k.born < 138).sort((a, b) => a.born - b.born)[0]) : need ? (X.has(s, need) ? "1" : "") : "1");
 
const babyNow = (s, x) => (x?.id === "pm_waltz" || x?.id === "pm_noodle") && !!s.fam?.spouse && ((s.fam.pregnant != null && s.fam.pregnant - s.t <= 4) || (s.fam.kids || []).some((k) => s.t - k.born >= 0 && s.t - k.born < 4));
const fits = (s, x) => !!who(s, x.need) && !X.away(s, x.need) && !babyNow(s, x) && !(x.id === "pm_band" && (s.be?.h?.band != null || s.be?.l6o?.band != null));  
export function stale(s, sc) {  
  const f = sc?.onChoose === "pm" ? sc.pm : null; if (!f || !s.pm) return false; if (f.k === "offer") return f.L.some((id) => !get(id) || !fits(s, get(id)));
  const x = get(f.id), w = f.k === "back" ? s.pm.h?.[f.id]?.w : s.pm.y?.w; return !x || (f.k !== "back" && s.pm.y?.id !== f.id) || !still(s, x, w) || X.away(s, x.need) || babyNow(s, x);
}
const still = (s, x, w) => (/^kid/.test(x.need || "") ? (s.fam.kids || []).some((k) => `${k.born}:${k.name}` === w) : x.need === "partner" ? who(s, x.need) === w : !!who(s, x.need));
const mk = (title, text, choices, pm, extra) => ({ kind: "event", tag: "올해의 약속", ...(pm.id && get(pm.id)?.nk ? { noKin: 1 } : {}), title, text, onChoose: "pm", pm, choices: choices.map((c) => ({ eff: {}, text: "", ...c })), ...extra });
const cho = (c) => ({ t: c.t, text: c.r, eff: c.e || {} });

 
export function start(s) {
  if (!on() || s.over || s.ended || !L0().length || (!s.pm && s.age < PM.from)) return;
  const P = (s.pm ||= {}); P.h ||= {}; let y = P.y;
  if (y && (!get(y.id) || !still(s, get(y.id), y.w) || s.t - y.t0 >= PM.last)) { delete P.y; y = null; }  
  if (y) {
    const x = get(y.id), bb = babyNow(s, x), far = bb || X.away(s, x.need), sick = far || s.hp < 15 || s.ap < PM.ap + 2;
    if (sick) y.m = { t: s.t, sick: 1, ...(bb ? { bb: 1 } : far ? { far: 1 } : {}) }; else { s.ap -= PM.ap; y.n++; y.m = { t: s.t, l: (y.n + Math.floor(hs({ ...s, t: y.t0 }, "l") * x.line.length)) % x.line.length }; X.apply(s, x.m || {}); }
    if (s.cal === 7 && !far) s.sceneQ.push(mk(x.mid.t, x.mid.x, x.mid.c.map(cho), { k: "mid", id: x.id }));
    if (s.cal === 12 && !far) s.sceneQ.push(endScene(s, x, y));
  } else if (s.cal === 3 && s.age >= PM.from && s.age <= PM.to) { const o = offer(s); if (o) s.sceneQ.push(o); }
  if (s.cal === PM.backM && s.t - (P.eT ?? -99) >= 12) { const q = Object.entries(P.h).filter(([id, h]) => h.end && !h.bk && s.t - h.t >= PM.back && get(id)?.echo && still(s, get(id), h.w) && !X.away(s, get(id).need)).sort((a, b) => a[1].t - b[1].t)[0]; if (q) { const e = get(q[0]).echo; q[1].bk = 1; P.eT = s.t; s.sceneQ.push(mk(e.t, e.x, e.c.map(cho), { k: "back", id: q[0] })); } }
}
const ASK = [  
  "3월이다. 달력에 저녁 한 칸을 정해 두면 올해가 덜 샌다. 하나만 고른다. 12월까지 간다.",
  "3월 첫 주, 새 달력을 이제야 벽에 걸었다. 1월과 2월은 뜯어서 이면지로 쓴다. 남은 열 장에 저녁 하나를 적어 둔다.",
  "문구점에서 형광펜을 하나 샀다. 노란색이다. 12월까지 한 달에 한 번, 이 색으로 칠할 저녁을 고른다.",
  "작년 달력을 넘겨 보니 저녁 칸에 '배달'만 서른한 번이다. 올해는 다른 글자를 하나 먼저 써 둔다. 12월까지 간다.",
  "냉장고에 붙여 둔 달력이 자석 하나로 버티고 있다. 3월 칸이 비었다. 치킨집 전화번호 옆에 저녁 약속 하나를 적기로 한다.",
  "약국에서 준 달력을 받아 왔다. 칸마다 작은 글씨로 '물 여덟 잔'이 적혀 있다. 물 말고 저녁 하나를 그 위에 적는다.",
  "지하철에서 옆 사람 수첩을 봤다. 매주 화요일에 동그라미가 있다. 무슨 날인지는 모른다. 나도 동그라미 칠 날을 하나 정한다.",
  "봄옷을 꺼내다가 작년 영화표가 나왔다. 반만 찢겨 있다. 올해도 반쯤 찢긴 표가 몇 장은 나와야 한다. 저녁 하나를 비운다.",
  "퇴근길 현수막에 '봄 학기 접수'라고 적혀 있다. 학기가 없어진 지 오래됐다. 내 학기를 내가 정한다. 3월부터 12월, 한 달에 하루.",
  "책상 서랍에서 다 쓴 볼펜 열 자루를 버렸다. 전부 회사 일에 썼다. 새 볼펜 첫 줄은 내 저녁에 쓴다.",
  "3월 첫 토요일. 오후 네 시에 일어나 오늘 한 일을 적어 봤다. '일어남'. 한 달에 한 번은 두 줄이 되게 한다.",
  "통신사 문자가 왔다. 작년에 제일 많이 건 번호는 회사 대표 번호란다. 올해는 2등이라도 바꿔 본다.",
  "휴대폰 달력에 '반복 일정'을 누르니 언제까지냐고 묻는다. 12월이라고 눌렀다. 무엇을 할지는 이제 고른다.",
];
function offer(s) {
  const P = s.pm, O = (P.of ||= {}), all = L0().filter((x) => !P.h[x.id] && fits(s, x) && s.age >= (x.ageMin || 0) && s.age <= (x.ageMax || 99)); if (all.length < 2) return null;
  const R = all.map((x) => [x, (O[x.id] ?? -60) + hs(s, x.id) * 14 - (x.need ? 6 : 0)]).sort((a, b) => a[1] - b[1]).map((a) => a[0]), L = [];  
  for (const x of R) if (L.length < 3 && !(x.need && L.some((y) => y.need === x.need))) L.push(x); if (L.length < 2) return null;
  for (const x of L) O[x.id] = s.t;
  return mk("올해의 저녁 약속", ASK[(Math.floor(s.t / 12) + Math.floor(h01(`${s.seed}:${s.ng?.n || 1}:pmask`) * ASK.length)) % ASK.length]  , [...L.map((x) => ({ t: x.t, sub: x.h, text: `달력에 '${x.s}'${(String(x.s).charCodeAt(String(x.s).length - 1) - 0xac00) % 28 > 0 ? "이라고" : "라고"} 적었다. 12월까지 칸이 열 개다.` })), { t: "올해는 비워 둔다", text: "빈칸은 빈칸대로 쓸 데가 있다." }], { k: "offer", L: L.map((x) => x.id) });
}
function endScene(s, x, y) {
  const E = x.end, a = E.c[0], v = s.st[a.stat] ?? 30, p = Math.min(0.75, PM.p0 + PM.pn * y.n);  
  return mk(E.t, E.x, [{ t: a.t, check: { stat: a.stat, dc: v - (p - 0.5) * 40 }, ok: { text: a.ok, eff: a.okE || {} }, ng: { text: a.ng, eff: a.ngE || {} } }, cho(E.c[1])], { k: "end", id: x.id });
}
export function choose(s, i, sc, okv) {  
  const f = sc?.pm, P = s.pm; if (!f || !P) return [];
  if (f.k === "offer") { const id = f.L[i], x = id && get(id); if (!x) return []; P.y = { id, w: who(s, x.need), t0: s.t, n: 1, miss: 0, m: { t: s.t, l: 0 } }; s.ap = Math.max(0, s.ap - PM.ap); X.log(s, `올해의 저녁 약속: ${x.t}`, "life"); return [`행동력 −${PM.ap}(12월까지 매달)`]; }
  if (f.k === "end") { P.h[f.id] = { t: s.t, w: P.y?.w, end: okv === true ? 2 : 1 }; delete P.y; X.log(s, `올해의 약속을 끝까지 지켰다: ${get(f.id)?.t || ""}`, "life"); }
  return [];
}
 
export function view(s) { const y = on() && s.pm?.y, x = y && get(y.id); if (!x) return null; const m = y.m?.t === s.t ? y.m : {}; return { id: x.id, t: x.t, s: x.s, h: x.h, n: y.n, of: PM.last, miss: y.miss, sick: !!m.sick, off: !!m.off, line: m.off ? "이번 달은 빠졌다" : m.bb ? "이번 달은 아기가 먼저다" : m.far ? (x.need === "parents" ? "이번 달은 병원이 먼저다" : "떨어져 지내는 달이라 쉰다") : m.sick ? "이번 달은 몸이 먼저다" : x.line[m.l ?? 0], can: !m.off && !m.sick && y.t0 !== s.t && s.cal !== 7 && s.cal !== 12, ap: PM.ap }; }
export function skip(s) {
  const v = view(s); if (!v?.can) return { ok: false, msg: "이번 달 약속은 이미 다녀왔어요" }; if (s.pending) return { ok: false, msg: "장면을 먼저 끝내세요" };
  const y = s.pm.y, x = get(y.id), back = Object.fromEntries(Object.entries(x.m || {}).map(([k, n]) => [k, -n])); y.m = { t: s.t, off: 1 }; y.n--; y.miss++; s.ap += PM.ap; X.apply(s, back);
  if (y.miss < PM.off) return { ok: true, msg: `이번 달은 빠졌다 · 행동력 +${PM.ap}` };
  delete s.pm.y; s.pm.h[x.id] = { t: s.t }; return { ok: true, msg: "", scene: X.open(s, mk(`${x.s} 약속`, x.quit.x, [{ t: "달력에서 지운다", text: "지운 자리가 생각보다 넓었다." }], { k: "quit", id: x.id })) };
}
