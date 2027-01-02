 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { h01 } from "./fun4.js";
import * as CTX from "./ctx.js";
const OFF = new Set(typeof process !== "undefined" && process.env?.L45X ? process.env.L45X.split(",") : []);
export const on = (k) => !!D.LIFE45_ON && !OFF.has(k);
const TX = () => GEN.L45 || {};
const X = { pi: () => 1, dateOk: null, lover: () => [], ch: () => null, jon: () => true, mate: () => false, boss: () => null, okP: () => true, emp: () => true, sj: () => [], jn: (k) => k, sp: (s) => s.fam?.spouse != null, half: (s) => s.g45?.k === "half", pa: () => true, int: () => {}, open: () => true, shop: () => true, inc: () => 0, pay: () => 0, won: (v) => String(v), log: () => {}, aff: () => [], wish: () => null, debt: () => 0, endT: () => 276, spend: () => {}, gain: () => {}, alone: () => false, work: () => 0, kid8: () => false, obT: () => 7, temper: () => null, rank: () => "", spEmp: () => true };
export function use(o) { Object.assign(X, o); }
const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:l45:${k}`);
const nth = (s) => s.ng?.n || 1;

 
const jong = (w) => { const c = String(w).replace(/[)"'”’\]]+$/, "").slice(-1).charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? c % 28 : 0; };
const JO = { 이: "이가", 가: "이가", 은: "은는", 는: "은는", 을: "을를", 를: "을를", 과: "과와", 와: "과와" };
const put = (w, j) => (!j ? w : JO[j] ? w + (jong(w) ? JO[j][0] : JO[j][1]) : j === "으로" ? w + (jong(w) && jong(w) !== 8 ? "으로" : "로") : w + j);
const myJon = (s, id) => X.ch(id)?.rank === "junior" ? false : X.jon(s, id) || (!(s.rel?.[id]?.lover || s.rel?.[id]?.spouse) && (X.ch(id)?.age ?? 27) - 27 >= 5);    
export function fill(s, t, c = {}) {  
  if (!t) return ""; const A = c.A || [], V = (L, i) => L[Math.max(0, Math.min(L.length - 1, i ?? 0))], nm = c.id != null ? X.ch(c.id)?.name || "그 사람" : "";
  const nmF = (q) => q.replace(/\{(n|a|b|c)([가-힣]{0,3})\}/g, (m, k, j) => { const w = k === "n" ? nm : c.N?.[k]; return w ? put(w, j) : m; });  
  const one = (q) => q.replace(/\{([a-z]{1,2})(\d?):([^{}]*)\}/g, (m, k, n, body) => { const L = body.split("|");
    if (k === "p") return V(L, A[n ? n - 1 : A.length - 1]); if (k === "j") return X.jon(s, c.id) ? L[0] : L[1] ?? L[0]; if (k === "m") return myJon(s, c.id) ? L[0] : L[1] ?? L[0];
    if (k === "co") return X.emp(s) ? L[0] : L[1] ?? ""; if (k === "sj") return X.sj(s).length ? L[0] : L[1] ?? ""; if (k === "sp") return X.sp(s) ? L[0] : L[1] ?? ""; if (k === "hf") return X.half(s) ? L[0] : L[1] ?? "";   if (k === "pa") return X.pa(s) ? L[0] : L[1] ?? ""; if (k === "kd") return (s.fam?.kids || []).length ? L[0] : L[1] ?? ""; if (k === "wi") return [11, 12, 1, 2, 3].includes(s.cal) ? L[0] : L[1] ?? ""; if (k === "w") return V(L, c.W?.w ?? 1); return m; });
  let o = nmF(String(t)); for (let i = 0; i < 3; i++) { const q = one(o); if (q === o) break; o = q; } return o.replace(/\{(says|inc|pay)\}/g, (m, k) => c.W?.[k] ?? "");
}
const CO_E = ["perf", "boss", "eye"];
function eff(s, e) { const r = { ...(e || {}) }; if (!X.emp(s)) for (const k of CO_E) delete r[k]; delete r.sal; return r; }
 
const QRE = /(\{[^{}]+\})?(?:"(\u0001|\u0002)?([^"]*)"|'([^'\n]+)')/g;
export function say(s, raw, c, nq) {
  if (c.id == null && !nq) return fill(s, raw, c); const t = fill(s, String(raw || "").replace(/"(?=\{j:)/g, '"\u0001').replace(/"(?=\{m:)/g, '"\u0002'), c);
  return t.replace(QRE, (m, tag, w, a, b) => tag && !/^\{[nabc]/.test(tag) ? m.replace(/[\u0001\u0002]/g, "") : b !== undefined ? (/[.?!…]$/.test(b) ? `{지문}'${b}'` : m) : w === "\u0001" && c.id != null ? `{${c.id}}"${a}"` : w === "\u0002" ? `{나}"${a}"` : `{지문}"${a}"`).replace(/[\u0001\u0002]/g, "");
}
const sals = (x) => (x?.c?.some((q) => q.e?.sal) ? { sal: x.c.map((q) => q.e?.sal || 0) } : null);  
function mk(s, x, c, l4, o = {}) {  
  return { kind: "event", tag: o.tag || "생활", title: fill(s, x.t, c), text: say(s, x.x, c, x.nq), ...(x.nq ? { noLead: 1 } : {}), ...(c.id != null ? { who: c.id } : {}), ...(o.bg || x.bg ? { bg: o.bg || x.bg, view: o.bg || x.bg } : {}), onChoose: "l45", l4: sals(x) ? { ...l4, ...sals(x) } : l4, pace: "keep", best: [], ...(o.now ? { now: 1 } : {}), ...(x.lb ? { lb: x.lb } : {}),
    choices: x.c.map((q) => { const w = q.win?.r ? (o.win ? q.win : q.lose) : q; return { t: fill(s, q.t, c), text: say(s, w.r, c, x.nq), eff: eff(s, w.e), ...(q.sub ? { sub: q.sub } : {}) }; }) };
}
const queued = (s, f, scenes) => [...(scenes || []), ...(s.sceneQ || []), ...(s.sceneLater || []), s.pending].some((x) => x?.onChoose === "l45" && f(x.l4 || {}));

 
export const PA = { t0: [3, 5, 7], gap: [12, 12, 36, 36, 48, 36, 48, 36], late: 2, solo: 39, soloGap: 48, show: 0.92 };  
const arcs = () => TX().pals?.arcs || {};
const slotCo = (i) => (i === 0 ? 1 : 0);
export const palIds = (s) => (on("pals") ? (s.pa?.L || []).filter(Boolean).map((o) => o.id) : []);
export const isPal = (s, id) => palIds(s).includes(id);
const AW = { lend: 5, late: 5, rivalry: 5, plant: 5 };  
export const away = (s, id) => on("pals") && (s.pa?.L || []).some((o) => o && o.id === id && o.A.length === AW[o.a]);
function palPick(s, i) {  
  const used = new Set(palIds(s)), co = slotCo(i), L = Object.keys(s.rel || {}).filter((id) => !used.has(id) && X.ch(id) && X.okP(s, id) && (co ? X.mate(s, id) && X.boss(s) !== id : !X.ch(id).team && !X.ch(id).co && !X.mate(s, id)));
  const v = (q) => (s.rel[q].aff || 0) + hs(s, "pk" + q) * 6 + (X.ch(q).gender === s.me.gender ? 40 : 0); return L.sort((a, b) => v(b) - v(a))[0] ?? null;  
}
function arcPick(s, i) { const P = s.pa, all = Object.keys(arcs()).filter((k) => !!arcs()[k].co === !!slotCo(i)).sort(), L = all.filter((k) => !P.u.includes(k)); if (!L.length) return null; if (P.o == null) { const o0 = s.ng?.agn?.l45o; P.o = Number.isInteger(o0) ? o0 + 1 : Math.floor(hs(s, "o") * 15); (s.agN ||= {}).l45o = P.o; }   const from = i === 2 ? P.o * 2 + 1 : i === 1 ? P.o * 2 : P.o; for (let k = 0; k < all.length; k++) { const a = all[(from + k) % all.length]; if (L.includes(a)) return a; } return L[0]; }
const slotOk = (s, i, o) => !!X.ch(o.id) && !!s.rel?.[o.id] && X.okP(s, o.id) && !!arcs()[o.a] && !(slotCo(i) && o.A.length < 3 && !(X.emp(s) && X.mate(s, o.id)));
function palMonth(s, scenes) {
  if (!Object.keys(arcs()).length) return; const P = (s.pa ||= { L: [], u: [] }); let put1 = 0;
  for (let i = 0; i < 3; i++) {
    let o = P.L[i]; if (o && !slotOk(s, i, o)) { P.L[i] = o = null; }  
    if (!o) { if (s.t < PA.t0[i] || put1 || X.endT(s) - s.t < 14 && nth(s) > 1) continue; if (slotCo(i) && !X.emp(s)) continue; const id = palPick(s, i), a = id != null && arcPick(s, i); if (!a) continue; P.L[i] = o = { id, a, A: [], t: s.t }; P.u.push(a); }
    const k = o.A.length, S = arcs()[o.a].steps; if (k >= S.length || put1) continue;
    if (o.q != null) { if (s.t - o.q < 5 || queued(s, (f) => f.k === "pal" && f.i === i, scenes)) continue; o.q = null; }
    if (k && s.t - o.t < PA.gap[k - 1]) continue; if (!CTX.ok(s, S[k])) continue;
    scenes.push(mk(s, S[k], { id: o.id, A: o.A }, { k: "pal", i, id: o.id, a: o.a, n: k }, { tag: arcs()[o.a].n })); o.q = s.t; put1 = 1;
  }
   
  const SO = TX().pals?.solo || [], so = (P.so ||= []), age = (s.startAge ?? 27) + s.t / 12;
  if (!put1 && SO[so.length] && age >= PA.solo && age < 49 && X.alone(s) && (P.st == null || s.t - P.st >= PA.soloGap) && !(P.sq != null && s.t - P.sq < 5) && s.t - (s.seen?.rg_hosp_02 ?? -99) >= 6  ) {
    if (so.length && !(s.rel?.[P.sw] && X.okP(s, P.sw))) { P.so = []; P.sw = null; P.st = s.t; return; }
    const id = P.sw ?? palIds(s).filter((q) => s.rel[q] && !away(s, q)).sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0] ?? Object.keys(s.rel || {}).filter((q) => X.ch(q) && X.okP(s, q) && !away(s, q)).sort((a, b) => s.rel[b].aff - s.rel[a].aff)[0]; if (id == null) return;
    P.sw = id; P.sq = s.t; scenes.push(mk(s, SO[so.length], { id, A: so }, { k: "solo", n: so.length }, { tag: "혼자 사는 집", bg: "home" }));
  }
}

 
export const MP = { y1: 7  , m1: 2, wed: 3, solo: 6, lover: 4 };  
export function newMax(s) {  
  if (!on("map")) return 99; const R = Object.values(s.rel || {}), y = R.filter((r) => r.met != null && r.met > 0 && s.t - r.met < 12).length;
  if (s.t < 36) return Math.max(0, Math.min(2, MP.y1 - R.filter((r) => r.met > 0).length)); return Math.max(0, Math.min(2, (X.sp(s) ? MP.wed : X.alone(s) ? MP.solo : MP.lover) - y));
}
export function metLine(s, k) { const L = on("map") && (k.startsWith("kn") ? W4().known?.[k.slice(2)] : TX().pals?.meet?.[k]); return L?.length ? L[(Math.floor(hs(s, "mt" + k) * L.length) + (s.stat?.met || 0)) % L.length] : null; }

 
const K5 = (s) => { const j = X.sj(s)[0]; return ((s.hist || []).slice(-3).some((h) => h.side > 0) && TX().way5?.kinds?.[j]) || 0; }, W5 = (k) => (k && TX().way5?.by?.[k]) || null;    
export const WY = { try: 2  , own: 5, clash: 6, back: 6, co: 33, side: 34, ppl: 35, win: 0.5, tryInt: 35 };
const wayOn = (s) => on("way") && nth(s) === 1 && !!s.ob;
const wj = () => TX().way?.jobs || {};
const ONE = (s, L, k) => L[Math.floor(hs(s, k) * L.length)];
const BOARD = { t: "동네 게시판 맨 아래", x: ["지난달 토요일 하루가 남의 일로 갔다. 그런데 이번 주 토요일이 되니 또 손이 근질근질하다. 지하철에서 동네 게시판을 맨 아래까지 내렸다. 하루 도와줄 사람을 찾는 데가 셋이다. 토요일은 하나다.", "토요일이 또 온다. 누워만 있으면 오후 세 시에 일어날 것을 안다. 동네 게시판을 맨 아래까지 내렸더니 하루 손이 빈 데가 셋이다. 셋 다 답이 빠르다. 갈 수 있는 데는 하나다."] };
const ENV = { t: "봉투 속 30만 원", x: ["비상금 봉투에서 30만 원을 뺐다. 남의 일은 해 봤으니 이번엔 내 이름을 걸어 본다. 잃어도 되는 돈이라고 봉투에 적었다가, 세 번 읽고 줄을 그었다. 메모장에 남은 이름이 셋이다.", "현금 30만 원을 책상에 펴 놓았다. 만 원짜리 서른 장이다. 이 돈으로 딱 한 번, 내 손님을 받아 본다. 메모장에 이름이 셋 남았다. 돈은 한 봉투다."] };
function wayJobs(s, n, skip = []) { const I = s.sj?.int || {}; return Object.keys(wj()).filter((k) => X.open(s, k) && !skip.includes(k)).sort((a, b) => (I[b] || 0) - (I[a] || 0) + (hs(s, "wj" + b) - hs(s, "wj" + a)) * 40).slice(0, n); }
const board = (s, x, L, k, lab, out) => ({ kind: "event", tag: "토요일", title: x.t, text: ONE(s, x.x, k), onChoose: "l45", l4: { k, L }, pace: "keep", best: [], now: 1, choices: [...L.map((j) => ({ t: lab(j), text: "", eff: {} })), { t: out[0], text: out[1], eff: out[2] }] });
function wayMonth(s, scenes) {
  const W = (s.wy ||= {}), t = s.t, T = TX().way || {}, J = wj(); if (!Object.keys(J).length) return;
  if (t === 1 || t === 2) for (let i = scenes.length - 1; i >= 0; i--) { const x = scenes[i]; if (x && !x.kind && !x.now) scenes.splice(i, 1); }  
  const act = X.sj(s), busy = act.length > 0;
  if (t === WY.try && !busy && W.tj === undefined) { const L = wayJobs(s, 3, s.tst?.j ? [s.tst.j] : []); if (L.length > 1) scenes.push(board(s, s.tst?.j ? BOARD : { ...BOARD, x: BOARD.x.slice(1) }  , L, "board", (j) => J[j].b, ["토요일은 잔다", "오후 세 시에 일어났다. 게시판 글 셋이 다 '구했습니다'로 바뀌어 있다.", { hp: 8, mental: -2 }])); }
  if (t === WY.own && !busy && W.oj === undefined) { const pre = [s.tst?.j, W.tj].filter((k) => J[k]), L = [...pre, ...wayJobs(s, 3, pre)].slice(0, 3); if (L.length > 1) scenes.push(board(s, ENV, L, "env", (j) => `${X.jn(j)}에 쓴다`, ["봉투를 도로 넣는다", "봉투가 얇아지지 않았다. 대신 서랍을 열 때마다 봉투가 나를 본다.", { mental: -3 }])); }
  if (t === WY.clash && !busy && T.clash?.length && W.cl === undefined) scenes.push(mk(s, ONE(s, T.clash, "cl"), {}, { k: "clash" }, { tag: "토요일", now: 1 }));
  if (busy && W.j0 == null && W.oj && act.includes(W.oj)) W.j0 = t;
  if (W.j0 != null && W.bk === undefined && t - W.j0 >= WY.back && t - W.j0 < WY.back + 6 && act.includes(W.oj) && !queued(s, (f) => f.k === "back", scenes) && W.bq == null) { W.bq = t; scenes.push(mk(s, J[W.oj].back, { A: [W.ow] }, { k: "back" }, { tag: X.jn(W.oj) })); }
  if (t === WY.co && X.emp(s) && T.co) { W.g5 = K5(s); scenes.push(mk(s, W5(W.g5)?.co || T.co, {}, { k: "co" }, { tag: "회사", now: 1 })); }
  if (t === 10 && act.includes("chicken") && !(s.chicken?.stores || []).length && TX().way5?.ch10?.length && !W.c10) { W.c10 = 1; const L = TX().way5.ch10; scenes.push(mk(s, L[Math.floor(hs(s, "c10") * L.length)], {}, { k: "none" }, { tag: X.jn("chicken"), now: 1 })); }
  if (t === WY.side && busy && T.side) { W.s5 = K5(s); const inc = X.inc(s), pay = X.pay(s); scenes.push(mk(s, W5(W.s5)?.side || T.side, { W: { inc: X.won(Math.max(0, Math.round(inc.sum))), pay: X.won(Math.round(pay)), w: inc.sum <= 0 ? 2 : inc.max > pay ? 0 : 1 } }, { k: "side" }, { tag: "장부", now: 1, bg: "home" })); }
  if (t === WY.ppl && T.ppl) { const p = pplScene(s, T.ppl); if (p) scenes.push(p); }
}
function pplScene(s, x) {  
  const L = (s.pa?.L || []).filter(Boolean), says = []; const ids = []; for (const o of L) { ids.push(o.id); const a = arcs()[o.a]; if (o.A.length >= 3 && a?.sum) says.push(fill(s, a.sum[o.A[2]], { id: o.id, A: o.A })); }
  for (const id of Object.keys(s.rel || {}).filter((q) => X.ch(q) && X.okP(s, q) && X.boss(s) !== q && !ids.includes(q)).sort((a, b) => s.rel[b].aff - s.rel[a].aff)) if (ids.length < 3) ids.push(id);
  if (ids.length < 3 || !says.length) return null; const N = { a: X.ch(ids[0]).name, b: X.ch(ids[1]).name, c: X.ch(ids[2]).name }, sc = mk(s, x, { N, W: { says: says.join("\n\n") } }, { k: "ppl", ids }, { tag: "생일", now: 1 });
  sc.choices = sc.choices.map((c) => ({ ...c, eff: { ...c.eff, aff: undefined } })); return sc;
}
export const SEEN = (s, k) => { const W = s?.wy; return on("way") && W?.oj === k && W.ow != null ? wj()[k]?.seen?.[W.ow === 1 ? (W.won ? 1 : 2) : W.ow === 2 ? 3 : 0] || null : null; };
export function letter(s) { const W = s?.wy, L = TX().way?.letter; if (!on("way") || !W || !L) return ""; const o = ["co", "side", "ppl"].filter((k) => W[k] != null && L[k]).map((k) => W5(k === "side" ? W.s5 : k === "co" ? W.g5 : 0)?.letter?.[k]?.[W[k]] || L[k][W[k]]); return o.length ? "\n\n" + o.join("\n\n") : ""; }

 
export function recap(s) {
  const o = [], W = s.wy || {}, R = Object.entries(s.rel || {}).filter(([id, q]) => X.ch(id) && q.gone == null).sort((a, b) => (b[1].aff || 0) - (a[1].aff || 0)), P = (s.pa?.L || []).filter(Boolean).find((q) => q.id && X.ch(q.id)); if (!on("way")) return o;
  const me = W.pplId && R.some(([id]) => id === W.pplId) ? W.pplId   : P && R.find(([id]) => id === P.id) ? P.id : R[0]?.[0]; if (me) { const q = s.rel[me], m = Math.max(1, s.t - (q.met ?? 0)), nm = X.ch(me).name; o.push({ k: "남은 사람", t: `${nm}. ${q.met ? `안 지 ${m}달째다.` : "첫해부터 옆에 있었다."}${P?.id === me && P.A.length >= 3 && W2().tie?.[P.a]?.[P.A[2]] ? " " + W2().tie[P.a][P.A[2]] : ""}` }); }
  const C = [["볼펜을 잡고 내 이름을 적었다.", "여섯 시 반 약속. 기다리던 사람은 여덟 시에 돌아갔다."], ["다른 회사 면접장에 앉았다.", "승진 한 자리. 종이에는 동기 이름이 적혔다."], ["저녁 여섯 시를 지켰다.", "승진도 이직도. 둘 다 그날 저녁에 닫혔다."]], S3 = [["광고 자리에 200만 원을 걸었다.", "국밥 한 그릇. 친구가 넉 달을 기다렸다."], ["더 벌 수 있는 자리를 그냥 보냈다.", "반값이던 광고 자리. 나보다 늦게 시작한 사람이 걸렸다."], ["값을 두 배로 고쳐 적었다.", "처음부터 오던 손님. 축하한다고 쓰고 안 온다."]];
  const a = W5(W.g5)?.recap?.co?.[W.co] || C[W.co], b = W5(W.s5)?.recap?.side?.[W.side] || S3[W.side]; if (a || b) { o.push({ k: "고른 것", t: [a?.[0], b?.[0]].filter(Boolean).join(" ") }); const cl = W.cl != null && (TX().way?.clash?.length || 0) && W2().lost?.cl?.[Math.floor(hs(s, "cl") * TX().way.clash.length)]?.[W.cl], Q = [a?.[1], b?.[1], cl].filter(Boolean); o.push({ k: "놓친 것", t: Q[Math.floor(hs(s, "ls") * Q.length)] }); }
  const w = X.wish(s), EN = TX().way3?.end, wl = EN?.wish?.[s.f3?.w]?.[w ? 0 : 1]; if (w != null) o.push({ k: "첫 달 편지", t: (wl || (w ? "바라던 대로 됐다." : "바라던 대로는 안 됐다. 그래도 편지는 받았다.")) + (X.sj(s).length ? " 밑줄 친 한 줄, 퇴근하고 하는 내 일은 생겼다." : " 밑줄 친 한 줄은 아직 빈칸이다.") });
  if (EN?.money) { const d = X.debt(s), I = X.inc(s), pay = X.pay(s), c0 = (s.hist || [])[0]?.cash ?? 0, k = d >= 5000 ? "debtbig" : I.max > pay && pay > 0 ? "beat" : d > 0 ? "debt" : I.sum > pay * 2 ? "side" : s.cash + (s.invest || 0) - c0 > 1200 ? "save" : "flat", m = EN.money[k]; if (m) o.push({ k: "지갑", t: String(m).split("{debt}").join(X.won(Math.round(d))).split("{cash}").join(X.won(Math.round(s.cash))).split("{best}").join(X.won(Math.round(I.max))) }); }
  if (EN?.miss && !o.some((x) => x.k === "놓친 것")) { const k = W.tj === null ? "sleep" : "none"; if (EN.miss[k]) o.push({ k: "놓친 것", t: EN.miss[k] }); }
  return o;
}

 
export const WR = { hi: [[86, 0.15], [76, 0.32], [64, 0.55]], lo: [[74, 1.6], [60, 1.3]], loT: 36, base: 50, k: 0.2, job: 0.6, kid: 0.8 };
if (typeof process !== "undefined" && process.env?.L45WR) Object.assign(WR, JSON.parse(process.env.L45WR));  
export function gainM(s, v) { if (!on("wear") || !v) return v; if (v < 0) { if (v > -3 || s.t < WR.loT) return v; for (const [m, k] of WR.lo) if (s.mental >= m) return Math.round(v * k); return v; }   for (const [m, k] of WR.hi) if (s.mental >= m) return Math.max(v >= 4 ? 1 : 0, Math.round(v * k)); return v; }  
export function wearM(s) { if (!on("wear") || s.mental <= WR.base) return 0; return (s.mental - WR.base) * WR.k + WR.job * X.sj(s).length + ((s.fam?.kids || []).some((q) => s.t - q.born >= 0 && s.t - q.born < 84) ? WR.kid : 0); }

 
export const RP = { from: 27   };
export const noAgain = (s) => on("rep") && (s.startAge ?? 27) + s.t / 12 >= RP.from;  
const keyOf = (sc) => { if (sc.f4?.a) return null;   const R = TX().rep || {}, T = String(sc.title || "").replace(/^다시 · /, ""); if (sc.id && sc.id !== "jf_inv" && R[sc.id]) return sc.id; for (const q of [T, T.replace(/^.+? · /, "")]) { const k = (sc.onChoose || "") + ":" + q; if (q && R[k]) return k; } return null; };  
function fitV(s, v, sc) { if (v.lb && !/^kd_/.test(sc?.onChoose || "") && !CTX.ok(s, v)) return false; if (v.lb && /^kd_/.test(sc?.onChoose || "") && CTX.bad(s, v.lb.filter((q) => q !== "tot" && q !== "kid"))) return false;   if (v.sib) { const K = s.fam?.kids || [], me = sc?.kid != null ? K.find((q) => q.id === sc.kid) : null; if (!sc || !K.some((q) => q !== me && s.t - q.born >= 32 && (!me || me.born - q.born >= 12)) || /입학/.test(sc.title || "") && me && K.some((q) => Math.abs(me.born - q.born) > 29 && Math.abs(me.born - q.born) < 43)  ) return false; }   const a = Math.floor((s.startAge ?? 27) + s.t / 12), rk = s.co?.rank || 0, kids = s.fam?.kids || [], F = v.fam;
  if (v.age && !(a >= v.age[0] && a < v.age[1])) return false; if (v.rk && !(X.emp(s) && rk >= v.rk[0] && rk <= v.rk[1])) return false; if (v.co && !v.co.includes(s.co?.type)) return false; if (v.rich && (s.cash < 0 || (s.lastSide ?? 0) < 0)) return false;
  if (v.alone && Object.values(s.rel || {}).some((x) => x.lover)) return false; if (F === "solo" && X.sp(s)) return false; if (F === "wed" && !X.sp(s)) return false; if (F === "kid" && !kids.some((q) => s.t - q.born >= 36 && s.t - q.born < 144)) return false; if (F === "teen" && !kids.some((q) => s.t - q.born >= 144)) return false; return true; }
const tail = (a, b) => { const m = /\s*(\([^()]*\))\s*$/.exec(a || ""); return m && !/\([^()]*\)\s*$/.test(b) ? `${b} ${m[1]}` : b; };  
function repSc(s, sc) {
  const k = keyOf(sc); if (!k || sc._rp) return sc; const L = TX().rep[k], U = ((s.rp ||= {})[k] ||= []), n0 = sc.rpN || (k.startsWith("pm:") ? 6 : 1);  
  const V = L.filter((v) => fitV(s, v, sc) && (!v.af || U.includes(v.af)) && !(k === "lv_gate:부모님 첫인사" && v.af && !/^다시 · /.test(sc.title || ""))  ), orig = U.filter((u) => u === "0").length, fresh = V.filter((v) => !U.includes(v.id)).sort((a, b) => (b.age ? 1 : 0) + (b.fam ? 1 : 0) + hs(s, k + b.id) - (a.age ? 1 : 0) - (a.fam ? 1 : 0) - hs(s, k + a.id));
  let v = null; if (orig < n0 && (U.length || (nth(s) + Math.floor(hs(s, k) * 2)) % 2 === 1 || !fresh.length)) v = null; else if (fresh.length) v = fresh[0]; else { const old = [...V.map((q) => q.id), "0"].sort((a, b) => U.lastIndexOf(a) - U.lastIndexOf(b))[0]; v = V.find((q) => q.id === old) || null; }
  U.push(v ? v.id : "0"); if (U.length > 40) U.shift(); if (!v) return { ...sc, _rp: 1 };
  const F = (t) => { let o = String(t); for (const [a, b] of Object.entries(sc.rpF || {})) o = o.split(`{${a}}`).join(String(b)); return o; };
  if (/\{(co|hint|car|carul|km|age|y)\}/.test(F(v.title) + F(v.text) + (v.choices || []).map((w) => F(`${w.t || ""}${w.text || ""}${w.ok || ""}${w.ng || ""}`)).join(""))) return { ...sc, _rp: 1 };  
  const nq = !X.emp(s) ? (t) => t.replace(/한 달은 투잡을 쉰다/g, "한 달은 일을 줄인다") : (t) => t, pre = /^(.+? · )/.exec(sc.title || "")?.[1] || "", nt = F(v.title);  
  return { ...sc, _rp: 1, title: pre && !nt.includes(" · ") && k.endsWith(":" + sc.title.slice(pre.length)) ? pre + nt : nt, text: (sc.rpH || "") + F(v.text) + (sc.rpT || ""), choices: (sc.choices || []).map((c, i) => { const w = c.key && v.choices?.some((q) => q.key) ? v.choices.find((q) => q.key === c.key) : v.choices?.[i];  
    if (!w) return c; const r = { ...c }; if (w.t) r.t = nq(tail(c.t, F(w.t))); if (w.ng && c.textBad) r.textBad = F(w.ng); if (w.text) r.text = F(w.text) + (c.rpT || ""); if (w.ok && c.ok) r.ok = { ...c.ok, text: F(w.ok) }; if (w.ng && c.ng) r.ng = { ...c.ng, text: F(w.ng) }; if (w.outs) r.rpO = w.outs; return r; }) };
}
 
export function oldest(s, k, L) { if (!L?.length) return null; const U = ((s.rp ||= {})[k] ||= []), h = (x) => Math.floor(h01(x) * 1e6), q = [...L].sort((a, b) => U.lastIndexOf(h(a)) - U.lastIndexOf(h(b)) || hs(s, k + s.t + a) - hs(s, k + s.t + b))[0]; U.push(h(q)); if (U.length > 60) U.shift(); return q; }
export const lines = (k) => (on("rep") ? TX()[k] || [] : []);
export const repN = (s, k, base) => { const L = TX().rep?.[k]; return on("rep") && L?.length ? 1 + L.filter((v) => !v.af && fitV(s, v)).length : base; };  
 
const OLD_LN = { y12: [4, 11], y18: [1, 4, 6] };  
function longSc(s, sc) {
  const id = sc.who, q = s.rel?.[id], T = TX().long, c = X.ch(id); if (!T || !q || !c || q.met == null) return sc; if (X.far?.(s, id) || (q.aff || 0) < 30  ) return { ...sc, _ln: 1 };   const y = (s.t - q.met) / 12, k = y >= 18 ? "y18" : y >= 12 ? "y12" : y >= 7 ? "y7" : y >= 3 ? "y3" : y >= 1 ? "y1" : null; if (!k || !T[k]?.length) return { ...sc, _ln: 1 };
  const V = ((s.say ||= {}).ln ||= { u: [], t: {} }); if (V.t[id] != null && s.t - V.t[id] < 12) return { ...sc, _ln: 1 }; const L = T[k].map((_, i) => i).filter((i) => !V.u.includes(k + i) && !(q.lover && /언제 밥 한번/.test(T[k][i]))   && !(OLD_LN[k]?.includes(i) && (c.age ?? 27) + s.t / 12 < 42)); if (!L.length) return { ...sc, _ln: 1 };
  const i = L[Math.floor(hs(s, "ln" + id + s.t) * L.length)]; V.u.push(k + i); V.t[id] = s.t; return { ...sc, _ln: 1, text: `${fill(s, T[k][i], { id })} ${sc.text}` };
}
 
export function deco(s, sc) {
  if (!sc) return sc; if (on("rep")) sc = repSc(s, sc);
  if (sc.onChoose === "sj_pick" && sc.pk?.ks && on("way")) sc = pickSc(s, sc);
  if (sc.onChoose === "talk_pick" && !sc._ln && on("rep")) sc = longSc(s, sc);
  return sc;
}

 
export const LS = { start: 12, mid: [9, 5] };
function lastMonth(s, scenes) {
  const T = TX().last, E = X.endT(s), left = E - s.t; if (!T || E < 200 || s.over) return; const Y = s.ly;
  if (left === LS.start && !Y) { scenes.push(mk(s, T.start, {}, { k: "start" }, { tag: "마흔아홉", bg: "home", now: 1 })); return; }
  if (Y?.c != null && LS.mid.includes(left)) { const n = LS.mid.indexOf(left), x = T.mid[Y.c]?.[n]; if (x && !(n && !Y.m.length)) scenes.push(mk(s, x, { A: Y.m }, { k: "mid", n }, { tag: "마흔아홉", now: 1 })); }
  if (left === 0) { const k = X.sp(s) ? (X.kid8(s) ? "kid" : "wed") : "solo"; scenes.push(mk(s, T.eve[k], { A: Y?.m || [] }, { k: "eve" }, { tag: "쉰 전날", bg: "home", now: 1 })); scenes.push(mk(s, T.day, { W: { says: says(s, T.says || {}) } }, { k: "day" }, { tag: "쉰 생일", bg: "home", now: 1 })); }
}
function says(s, S) {
  const L = [], one = (k, c) => { const q = S[k]; if (q?.length) L.push(fill(s, q[Math.floor(hs(s, "sy" + k) * q.length)], c)); }, w = X.wish(s);
  if (w != null && S.letter) L.push(fill(s, S.letter[w ? 0 : 1])); for (const k of ["co", "side"]) if (s.wy?.[k] != null && S["way_" + k]) L.push(fill(s, S["way_" + k][s.wy[k]]));
  for (const o of (s.pa?.L || []).filter(Boolean)) { const a = arcs()[o.a]; if (o.A.length >= 9 && a?.last) L.push(fill(s, a.last[o.A[8]], { id: o.id, A: o.A })); }
  const pv = s.pv, pl = pv?.A?.length >= 10 && TX().par?.arcs?.[pv.a]?.last?.[pv.A[9]]; if (pl && X.pa(s)) L.push(fill(s, pl, { A: pv.A })); else one(X.pa(s) ? "parents" : "parentsGone"); if (X.sp(s)) one("spouse"); if (X.kid8(s)) one("kid"); if (!X.sp(s) && !X.kid8(s)) one("alone"); return L.join("\n\n");
}

 
export const DT = { first: 2, n: 2, n2: 1, co: 1, plc: 4, end: 1 };  
const heavy = (s) => (s.sceneQ || []).filter((x) => x?.choices?.length > 1 && (x.onChoose === "l45" || x.onChoose === "f3" || x.tag)).length;  
export const bangN = (s, n) => { if (!on("diet")) return n; const q = heavy(s), m = s.t < 1 ? DT.first : s.t < 3 ? 1   : s.t < 8 ? DT.n : s.t < 14 ? (s.t % 2 ? DT.n : DT.n2) : s.t % 3 ? DT.n2 : DT.n; if (s.t >= 36 && !q) return Math.min(n, 1); if (s.t >= 36) return Math.min(n, q >= 2 ? 0 : 1);   return Math.min(n, Math.max(s.t < 1 ? DT.first : q >= 3 ? 0 : 1, m - (q >= 3 ? 2 : q ? 1 : 0))); };
 
export const BX = { k: +(typeof process !== "undefined" && process.env?.BX || 2), keys: ["mental", "hp", "eye", "aff", "boss", "family", "fame", "cs_rep"] };
const bxE = (e) => { if (!e) return e; const o = { ...e }; for (const k of BX.keys) if (o[k] > 0) o[k] = Math.round(o[k] * BX.k); if (o.stat) o.stat = Object.fromEntries(Object.entries(o.stat).map(([k, v]) => [k, v > 0 ? Math.round(v * BX.k * 10) / 10 : v])); return o; };
export function bangX(s, sc) { if (!on("diet") || s.t < 36 || !sc?.choices || sc._light) return sc; return { ...sc, choices: sc.choices.map((c) => ({ ...c, ...(c.eff ? { eff: bxE(c.eff) } : {}), ...(c.ok ? { ok: { ...c.ok, eff: bxE(c.ok.eff) } } : {}), ...(c.ng ? { ng: { ...c.ng, eff: bxE(c.ng.eff) } } : {}) })) }; }
export const peK = () => (on("diet") ? 0.5 : 1);  
export const bangCo = (n) => (on("diet") ? Math.min(n, DT.co) : n);
export const plcWait = (s, last) => on("diet") && last != null && s.t - last < DT.plc;
 
function quietCo(s, x) { const n = x.choices?.length; if (!n) return; const av = (f) => x.choices.reduce((a, c) => a + Math.max(0, f(c.eff || {}) || 0), 0) / n;  
  if (X.emp(s)) for (const k of ["perf", "boss"]) { const v = av((e) => e[k]); if (v) s.co[k] = Math.max(0, Math.min(100, (s.co[k] || 0) + v)); }
  for (const k of Object.keys(s.st || {})) { const v = av((e) => e.stat?.[k]); if (v) X.stat(s, k, v); } }
export function thin(s, scenes) {  
  if (!on("diet")) return; const light = (x) => x && !x.kind && !x.tag && !x.now && x.pace !== "keep" && x.choices, big = scenes.filter((x) => x && !light(x) && x.choices?.length > 1).length; let left = Math.max(0, DT.end - big);
  for (let i = scenes.length - 1; i >= 0; i--) if (light(scenes[i])) { if (left > 0) left--; else { quietCo(s, scenes[i]); scenes.splice(i, 1); } }
}

 
const SOFT = new Set(["guest", "cs_ev", "jf", "lv_chat"]);
export function level(s, scenes) {
  if (!on("diet")) return; if (scenes.filter(Boolean).length > 3) for (const x of scenes) if (x && SOFT.has(x.onChoose) && !x.pace && !x.now && !x.warn && !x.unl) x.pace = "soft";
  if (s.ended && nth(s) === 1 && s.ob) for (let i = scenes.length - 1; i >= 0; i--) { const x = scenes[i]; if (!x || x.unl || x.now || x.pace === "keep" || x.kind === "year" || x.onChoose === "full_ev" || x.onChoose === "f3" || x.onChoose === "l45" || /서른/.test(x.title || "")) continue; if (x.title === "투자가 열렸다") delete s.flags.invOpen; scenes.splice(i, 1); }  
}

 
export const PG = { gap: [0, 7, 9, 14, 18, 24, 26, 30, 30, 30], plain: 14 };  
export function parScene(s) {  
  const A = TX().par?.arcs; if (!on("par") || !A || !Object.keys(A).length) return null; const P = (s.pv ||= { A: [] }); const ks = Object.keys(A).sort();
  if (!A[P.a]) { const o = s.agN?.parO; P.a = ks[((Number.isInteger(o) ? o + 1 : Math.floor(hs(s, "par") * ks.length))) % ks.length]; (s.agN ||= {}).parO = ks.indexOf(P.a); }
  if (s.dr?.O?.some((o) => o.id === "opday" && s.t - o.t < 8)) return 0;   const S = A[P.a].steps, k = P.A.length; if (k < S.length && X.pa(s) && (P.t == null || s.t - P.t >= PG.gap[k])) return mk(s, S[k], { A: P.A }, { k: "par", n: k }, { tag: "본가", bg: "parents", now: 1 });
  if (P.pt != null && s.t - P.pt < PG.plain) return 0; if (P.t != null && s.t - P.t < 4) return 0; P.pt = s.t; return null;
}

 
export const DA = { from: 30, near: 7, aff: 12, gap: 20, gapM: 1, miss: [43, 48.5] };
function dateMonth(s, scenes) {
  const T = TX().date; if (!T?.sets?.length || !X.dateOk) return; const V = (s.d3 ||= { u: [], ms: [] }), age = (s.startAge ?? 27) + s.t / 12, al = X.alone(s);
  let o = V.o; if (o && (!al || !X.okP(s, o.id) || !X.dateOk(s, o.id))) o = V.o = null;
  if (!o) {
    if (al && age >= DA.from && age < 48 && nth(s) > 1 && (V.t == null || s.t - V.t >= DA.gap)) { const L = Object.keys(s.rel || {}).filter((id) => { const q = s.rel[id]; return q.met != null && q.met > 0 && s.t - q.met <= DA.near && (q.aff || 0) >= DA.aff && X.okP(s, id) && X.dateOk(s, id) && !isPal(s, id); }).sort((a, b) => s.rel[b].aff - s.rel[a].aff);
      if (L.length) { const all = T.sets.filter((x) => !x.need || needOk(s, [].concat(x.need))  ), S = all.filter((x) => !V.u.includes(x.id)), P = S.length ? S : all, x = P[Math.floor(hs(s, "d3" + V.u.length) * P.length)]; V.o = { id: L[0], k: x.id, A: [], t: s.t - 1 }; V.u.push(x.id); V.t = s.t; o = V.o; } }
    if (!o) { const m = V.ms.find((q) => !q.d && X.okP(s, q.id) && s.t - q.t >= 48 && age >= DA.miss[0]); if (m && al && T.miss?.length && !(V.mT != null && s.t - V.mT < 40)) { const n = V.mN || 0; if (T.miss[n]) { m.d = 1; V.mN = n + 1; V.mT = s.t; scenes.push(mk(s, T.miss[n], { id: m.id, A: [m.a] }, { k: "miss", id: m.id }, { tag: "몇 해 만에" })); } } return; }
  }
  if (o.q != null) { if (s.t - o.q < 4) return; o.q = null; } const S = T.sets.find((x) => x.id === o.k)?.steps; if (!S?.[o.A.length]) { V.o = null; return; }
  if (s.t - o.t < DA.gapM) return; o.q = s.t; scenes.push(mk(s, S[o.A.length], { id: o.id, A: o.A }, { k: "date", id: o.id, n: o.A.length }, { tag: T.sets.find((x) => x.id === o.k).n, now: 1 }));
}

 
export const AF = { at: { reloc: [1, 5, 15], crash: [1, 5], out: [0, 2, 4], miss_promo: [0, 3] }, cool: { reloc: 48, crash: 60, out: 30, miss_promo: 60 }, loss: [0.12, 2000] };
function afterMonth(s, scenes) {
  const T = TX().after; if (!T) return; const V = (s.af ||= { L: {}, u: {} }), co = s.co || {}, out = !!(co.fired || co.quit || co.retired), H = s.hist || [], iv = H.slice(-3).reduce((a, h) => a + (h.inv || 0), 0);
  const start = { reloc: co.remote > 0 && X.emp(s), crash: iv < 0 && -iv >= AF.loss[1] * X.pi(s) && -iv >= ((s.invest || 0) - iv) * AF.loss[0], out, miss_promo: V.mp === s.t - 1 || V.mp === s.t };
  const live = { reloc: () => co.remote > 0, crash: () => true, out: () => out, miss_promo: () => X.emp(s) };
  for (const k of Object.keys(AF.at)) { const L = T[k]; if (!L?.length) continue; let o = V.L[k];
    if (!o && start[k] && !(V.u[k] && s.t - V.u[k].t < AF.cool[k])) { const n = V.u[k]?.n || 0; if (n < L.length) { o = V.L[k] = { v: ((U2) => U2[(Math.floor(hs(s, "af" + k) * U2.length) + n) % U2.length])(L.map((q, i) => i).filter((i) => !L[i][0].max || s.t - (co.exitT ?? s.t) <= L[i][0].max))  , t: s.t, A: [], w: X.won(Math.round(-iv)) }; V.u[k] = { n: n + 1, t: s.t }; } }
    if (!o) continue; const S = L[o.v], n = o.A.length; if (!live[k]() || n >= S.length) { delete V.L[k]; continue; } if (o.q != null && s.t - o.q < 4) continue;
    if (k === "reloc" && n === 2 ? !(co.remote <= 2) : s.t - o.t < AF.at[k][n]) continue; o.q = s.t; scenes.push(mk(s, { ...S[n], t: S[n].t, x: S[n].x.split("{w0}").join(o.w) }, { A: o.A }, { k: "after", a: k, n }, { tag: { reloc: "지방 근무", crash: "계좌", out: "회사 밖", miss_promo: "승진 명단" }[k], now: 1 })); return; }
}
export const noteMiss = (s) => { if (on("after")) (s.af ||= { L: {}, u: {} }).mp = s.t; };

 
function pickSc(s, sc) { const J = TX().job || {}; return { ...sc, choices: sc.choices.map((c, i) => { const k = sc.pk.ks[i], j = J[k]; if (!k) return c; const met = SEEN(s, k); return j ? { ...c, sub: [met, `처음 드는 돈: ${j.cost}`, `첫 수입: ${j.first}`, `겁나는 점: ${j.fear}`, j.who && `맞는 사람: ${j.who}`].filter(Boolean).join("\n"), lines: 1 } : met ? { ...c, sub: met } : c; }) }; }

 
 
export const DR = { from: 31, to: 49, gap: on("big9") ? 11 : 16  , late: 44, gapL: 7  , s2: 4, s3: 20, low: 42, lowN: 3, lowGap: 24, low2: 2 };
const TD = () => { const a = TX().dare || {}, b = [...(TX().dare2?.dares || []), ...(on("big9") ? TX().dare3 || [] : []), ...(TX().way4?.last || [])]; if (!b?.length) return a; if (TDc.a !== a) { TDc.a = a; TDc.v = { ...a, dares: [...(a.dares || []), ...b] }; } return TDc.v; };  
const TDc = {};
const isLL = (id) => (TX().way4?.last || []).some((x) => x.id === id);  
const wealth = (s) => Math.max(0, s.cash || 0) + Math.max(0, s.invest || 0);
export const PK = { k: +(typeof process !== "undefined" && process.env?.L45PAY || 0.5), aff: +(typeof process !== "undefined" && process.env?.L45AFF || 8) };  
const payOf = (s, p) => (p ? Math.max(10, Math.round(Math.max(p.min * X.pi(s), Math.min((p.max || 1e9) * X.pi(s), p.r * wealth(s))) * PK.k / 10) * 10) : 0);
const needOk = (s, N = []) => N.every((k) => (k === "emp" ? X.emp(s) : k === "sj" ? X.sj(s).length > 0 : k === "cust" ? X.sj(s).some((q) => !["webnovel", "insta", "vibe"].includes(q)) : k === "shop" ? X.sj(s).some((q) => ["chicken", "pr"].includes(q) && X.shop(s, q))   : k === "shopu" ? X.sj(s).some((q) => ["chicken", "pr", "ucafe"].includes(q) && X.shop(s, q)) : k === "desk" ? X.sj(s).some((q) => ["cs", "webnovel", "vibe", "insta", "tutoring"].includes(q)) : k === "one" ? X.sj(s).some((q) => ["tarot", "cs", "tutoring", "carwash", "petsit"].includes(q))   : k === "sp" ? X.sp(s) : k === "startup" ? s.co?.type === "startup" : k === "rent" ? s.house?.type !== "own" : k === "solo" ? X.alone(s) : k === "kid8" ? X.kid8(s) : k === "pa" ? X.pa(s) : k === "short" ? !X.rich(s) : k === "rich" ? X.rich(s) : k === "spemp" ? X.spEmp(s) : k === "nosp" ? !X.sp(s) : k === "nopreg" ? !(s.me?.gender === "F" && s.fam?.pregnant != null)   : k === "hid" ? !s.flags?.sideRep : k === "hands" ? X.sj(s).some((q) => q !== "webnovel") : true));
const ageOf = (s) => (s.startAge ?? 27) + s.t / 12;
const fillP = (t, o) => String(t || "").split("{pay}").join(o.pay || "").split("{got}").join(o.got || "");
function dareSc(s, x, o, l4, tag) { const P = x.c.map((q) => payOf(s, q.pay)), sc = mk(s, { ...x, t: fillP(x.t, o), x: fillP(x.x, o), c: x.c.map((q, i) => { const w = P[i] ? { ...o, pay: X.won(P[i]) } : o; return { ...q, t: fillP(q.t, w), r: fillP(q.r, w) }; }) }, { A: o.A || [], ...(o.id != null ? { id: o.id } : {}) }, l4, { tag, now: 1 }); sc.l4.P = P; return sc; }
 
const startOk = (s, id) => /^m_/.test(id) ? (s.co?.rank || 0) < 5 && !(s.co?.remote > 0) && !s.co?.move && !(s.co?.newT != null && s.t - s.co.newT < 12) && !(s.dr?.O || []).some((o) => /^m_/.test(o.id) && o.A.length < 2)   : id === "l_house" ? !(s.be?.h?.house != null || s.be?.l6o?.house != null || s.be?.fam?.id === "house") : id === "follow" ? !(s.co?.newT != null && s.t - s.co.newT < 24)   : id === "opday" ? (s.co?.yrsRank ?? 1) >= 1   : id === "l_apart" ? s.be?.fam?.id !== "check" : id === "study" ? X.spEmp(s) && s.fam?.pregnant == null && !(s.fam?.kids || []).some((q) => s.t - q.born < 24) : id === "l_desk" || id === "l_rumor" ? !(s.co?.newT != null && s.t - s.co.newT < 12) && !s.co?.move : true;
function dareMonth(s, scenes) {
  const T = TD(), V = (s.dr ||= { u: [], O: [] }), age = ageOf(s); if (!T.dares?.length) return;
  if (V.ap > 0) { V.ap--; s.apNext = (s.apNext || 0) - 1; } for (const d of V.dn || []) if (d.n > 0) { d.n--; if (d.v < 0) X.gain(s, -d.v, d.k); else X.spend(s, Math.round(d.raw ? d.v : d.v * X.pi(s)), d.k); }   if (V.dn) V.dn = V.dn.filter((d) => d.n > 0);
  const hot = scenes.filter((x) => x?.onChoose === "l45" && x.now).length + (s.sceneQ || []).filter((x) => x?.onChoose === "l45").length; let put1 = 0;
  for (const o of V.O) { const D0 = T.dares.find((x) => x.id === o.id), n = o.A.length; if (!D0 || n > 2) { o.end = 1; continue; } if (o.q != null) { if (s.t - o.q < 5) continue; o.q = null; if (!n) { o.end = 1; continue; }   } if (put1 || (isLL(o.id) && n === 2 ? X.endT(s) - s.t > 3 : s.t - o.t < (n === 1 ? DR.s2 : DR.s3))) continue;
    if (n === 1 && o.w != null && !o.g) { o.g = Math.round(o.p * (o.w ? o.x : o.y) / 10) * 10; }
    if (o.id === "l_spdream" && !needOk(s, ["sp"])) { if (n === 1 && o.g > 0 && !o.gd) { X.gain(s, o.g, D0.n); X.log(s, `${D0.n}: 둘이 걸었던 돈이 정리돼 ${X.won(o.g)}이 돌아왔다.`); } o.end = 1; continue; }  
    if (!needOk(s, n === 1 && o.w != null ? [] : (D0.need || []).filter((k) => (k !== "emp" || n === 1) && !(isLL(o.id) && (k === "short" || k === "rich"))))) { o.end = 1; continue; }  
    if (CO_DR.test(o.id) && o.cid && X.emp(s) && o.cid !== (s.co?.cid || "first")) { o.end = 1; continue; }  
    const S = n === 1 ? (o.w === 1 && D0.s2w) || (o.w === 0 && D0.s2l) || D0.s2 : D0.s3r && X.rich(s) ? D0.s3r : D0.s3; if (!S) { o.end = 1; continue; } if (!CTX.ok(s, S, "sub")   && !isLL(o.id)) { if (s.t - o.t <= (n === 1 ? DR.s2 : DR.s3) + 3) continue; if (!(n === 1 && o.w != null)) { o.end = 1; continue; }   } o.q = s.t; put1 = 1; scenes.push(dareSc(s, S, { A: o.A, pay: X.won(o.p || 0), got: X.won(o.g || 0) }, { k: "dare", id: o.id, n }, D0.n)); }
  V.O = V.O.filter((o) => !o.end);
  if (!put1 && !hot && age >= DR.from && age < DR.to && (V.T == null || s.t - V.T >= (age >= DR.late ? DR.gapL : DR.gap)) && !V.O.some((o) => !o.A.length)) {
    const L = T.dares.filter((x) => !isLL(x.id) && startOk(s, x.id) && CTX.ok(s, x.s1) && !V.u.includes(x.id) && (!["opday", "h_near"].includes(x.id) || !s.be?.fam)   && age >= x.age[0] && age < x.age[1] && needOk(s, x.need) && x.s1.c.every((q) => !q.pay || wealth(s) >= q.pay.min * X.pi(s) * 1.6)).sort((a, b) => a.age[1] - b.age[1] + (hs(s, "dr" + a.id) - hs(s, "dr" + b.id)) * 10);
    if (L.length) { const x = L[0]; V.u.push(x.id); V.T = s.t; V.O.push({ id: x.id, A: [], t: s.t, q: s.t, ...(CO_DR.test(x.id) ? { cid: s.co?.cid || "first" } : {}) }); scenes.push(dareSc(s, x.s1, {}, { k: "dare", id: x.id, n: 0 }, x.n)); put1 = 1; }
  }
  const left = X.endT(s) - s.t; if (!put1 && X.endT(s) > 200 && left <= 12 && left >= 9 && !V.u.some(isLL)) { const x = T.dares.find((q) => isLL(q.id) && needOk(s, q.need)); if (x) { V.u.push(x.id); V.T = s.t; V.O.push({ id: x.id, A: [], t: s.t, q: s.t }); scenes.push(dareSc(s, x.s1, {}, { k: "dare", id: x.id, n: 0 }, x.n)); put1 = 1; } }
  if (burstMonth(s, V, scenes, put1)) put1 = 1;
  const W = (V.lo ||= { n: 0 }); W.n = s.mental <= DR.low ? W.n + 1 : Math.max(0, W.n - 1);  
  if (W.o) { const q = (T.low || []).find((x) => x.id === W.o.id); if (!q) W.o = null; else if (W.o.A.length && scenes.some((z) => z.l4?.k === "burst")) {   } else if (W.o.A.length && s.t - W.o.t >= DR.low2 && !(q.id === "mom" && s.be?.fam) && CTX.ok(s, q.s2)) { scenes.push(mk(s, q.s2, { A: W.o.A }, { k: "low", n: 1 }, { tag: "몸과 마음", now: 1 })); W.o.t = s.t + 99; } else if (s.t - W.o.t > 6 && W.o.t < s.t) W.o = null; }
  else if (!put1 && W.n >= DR.lowN && (W.T == null || s.t - W.T >= DR.lowGap)) { const U = (W.u ||= []), all = (T.low || []).filter((x) => needOk(s, x.need) && CTX.ok(s, x.s1) && !(x.id === "mom" && s.be?.fam)  ), L = all.filter((x) => !U.includes(x.id)), q = L[0]  ; if (q) { const c = [...L].sort((a, b) => hs(s, "lo" + a.id) - hs(s, "lo" + b.id))[0]; U.push(c.id); W.T = s.t; W.o = { id: c.id, A: [], t: s.t }; scenes.push(mk(s, c.s1, {}, { k: "low", n: 0 }, { tag: "몸과 마음", now: 1 })); } }
}
 
 
export const BU = { at: 28, n: 2, gap: 14, back: 3 };
const CO_DR = /^m_|^(abroad|l_desk|l_rumor|number|follow|oneof)$/;  
function burstMonth(s, V, scenes, put1) {
  const L = TX().burst; if (!D.BURST_ON || !L?.length) return false; const B = (V.bu ||= { n: 0, u: [] }); B.n = s.mental <= BU.at ? B.n + 1 : 0;
  if (B.o) { const x = L.find((q) => q.id === B.o.id), k = B.o.A.length; if (!x || (k ? k > 1 || !needOk(s, x.need) : s.t - B.o.t > 4)) { B.o = null; return false; } if (!k || put1 || s.t - B.o.t < BU.back || B.o.q != null || !CTX.ok(s, x.b)) { if ((B.o.q != null && s.t - B.o.q > 4) || (k && B.o.q == null && s.t - B.o.t > BU.back + 3)) B.o = null;   return false; }
    B.o.q = s.t; scenes.push(mk(s, x.b, { A: B.o.A }, { k: "burst", id: x.id, n: 1 }, { tag: "몸과 마음", now: 1 })); return true; }
  if (put1 || B.n < BU.n || (B.T != null && s.t - B.T < BU.gap)) return false;
  const x = L.filter((q) => !B.u.includes(q.id) && needOk(s, q.need) && CTX.ok(s, q.a)).sort((a, b) => hs(s, "bu" + a.id) - hs(s, "bu" + b.id))[0]; if (!x) return false;
  B.u.push(x.id); B.T = s.t; B.n = 0; (V.lo ||= { n: 0 }).T = s.t; V.lo.n = 0; B.o = { id: x.id, A: [], t: s.t }; scenes.push(mk(s, x.a, {}, { k: "burst", id: x.id, n: 0 }, { tag: "몸과 마음", now: 1 })); return true;
}
export function betScene(s, win) { const L = TD().bet?.[win ? "y" : "n"]; if (!on("dare") || !L?.length) return null; const n = s.stat?.l45b || 0; (s.stat ||= {}).l45b = n + 1; return mk(s, L[(n + Math.floor(hs(s, "bt") * L.length)) % L.length], {}, { k: "none" }, { tag: "승진 심사", now: 1 }); }
 
const W2 = () => TX().way2 || {};
export function memo(s) { const x = W2().memo; if (!wayOn(s) || !x) return null; const f = (t) => String(t).split("{cash}").join(X.won(Math.round(s.cash))).split("{left}").join(String(Math.max(1, 36 - s.t))).split("{goal}").join("30억"); return mk(s, { t: x.t, x: f(x.x), c: x.c.map((q) => ({ ...q, t: f(q.t), r: f(q.r) })) }, {}, { k: "memo" }, { tag: "첫 달 밤", bg: "home", now: 1 }); }
const OPB = [null, { pct: 0.12, months: 4 }, { pct: 0.2, months: 4 }];  
export function openNight(s, j) { const x = W2().open?.[j]; if (!wayOn(s) || !x || s.wy?.op != null) return null; const sc = mk(s, x, {}, { k: "open", j }, { tag: `${X.jn(j)} · 고른 날 밤`, bg: "home", now: 1 }); sc.choices = sc.choices.map((c, i) => { const e = { ...c.eff }; delete e.sj_int; return { ...c, eff: OPB[i] ? { ...e, boost: { ...OPB[i], mine: 1 } } : e }; }); return sc; }
export const MID = [25, 28, 31];
function midMonth(s, scenes) { const all = W2().mid || [], k0 = s.wy?.mid?.k, L = k0 ? all : all.filter((q) => needOk(s, q.need)); if (!L.length || s.t < MID[0] || s.t > 34) return; const M = ((s.wy ||= {}).mid ||= { k: L[Math.floor(hs(s, "mid") * L.length)].id, A: [] }), x = L.find((q) => q.id === M.k), n = M.A.length; if (!x?.steps[n] || !needOk(s, x.need) || s.t < MID[n] + (M.sh || 0) || M.q === n || !CTX.ok(s, x.steps[n])) return; M.q = n; scenes.push(mk(s, x.steps[n], { A: M.A }, { k: "mid29", n }, { tag: x.n, now: 1 })); }

 
const W4 = () => TX().way4 || {};
function babyMonth(s, scenes) {
  const T = W4().baby || []; if (!T.length || !X.sp(s)) return; const k = (s.fam?.kids || []).filter((q) => s.t - q.born >= 1 && s.t - q.born <= 6).slice(-1)[0], V = (s.bb ||= { u: [] }); if (!k) return;
  if (V.b !== k.born) { if (s.t - k.born > 3) return; const L = T.filter((x) => !V.u.includes(x.id) && needOk(s, x.need) && CTX.ok(s, x.steps[0])  ).sort((a, b) => b.need.length - a.need.length); if (!L.length) return; V.b = k.born; V.k = L[0].id; V.A = []; V.q = null; V.u.push(V.k); }
  const x = T.find((q) => q.id === V.k), n = V.A?.length ?? 9; if (!x?.steps[n] || V.q === n || s.t - k.born < n + 1 || !CTX.ok(s, x.steps[n])) return; if (!needOk(s, x.need)) { V.A = Array(9).fill(0); return; } V.q = n; scenes.push(mk(s, x.steps[n], { A: V.A }, { k: "baby", n, b: V.b }, { tag: x.n, now: 1, bg: "home" }));
}
function co2Month(s, scenes) { const W = s.wy, L = (W5(W?.g5)?.co2 || W4().co2)?.[W?.co]; if (!L?.length || W.c2 || !X.emp(s) || s.t < WY.ppl || s.t > WY.ppl || W.rk0 == null || !CTX.ok(s, L[0])) return; W.c2 = 1; scenes.push(mk(s, L.length > 1 ? L[(s.co?.rank || 0) > W.rk0 ? 0 : 1] : L[0], { A: [W.co] }, { k: "none" }, { tag: "회사", now: 1 })); }

 
const W3 = () => TX().way3 || {};
export const FR = { from: 9, gap: 4, to: 27, met: 2, slept: 6, low: 19 };
function frMonth(s, scenes) {
  const T = W3(), W = (s.wy ||= {}), t = s.t; if (!T.fr?.length) return;
  if (t === FR.slept && W.tj === null && !W.sl && T.slept?.length) { W.sl = 1; scenes.push(mk(s, T.slept[Math.floor(hs(s, "sl") * T.slept.length)], {}, { k: "none" }, { tag: "토요일", now: 1 })); }
  if (t >= FR.low && t <= FR.low + 3 && X.sj(s).length && (s.hist || []).filter((h) => h.side).length >= 8 && !W.lw && T.low?.length && !scenes.some((x) => x?.onChoose === "l45" && x.now)) { W.lw = 1; const L = T.low.filter((q) => needOk(s, q.need)); scenes.push(mk(s, L[Math.floor(hs(s, "lw") * L.length)], {}, { k: "none" }, { tag: "그만둘까", now: 1, bg: "home" })); }
  let o = W.fr; if (o && !o.end && !(X.ch(o.id) && s.rel?.[o.id] && X.okP(s, o.id))) o.end = 1;
  if (!o && t >= FR.from && t <= 14) { const L = Object.keys(s.rel || {}).filter((id) => { const q = s.rel[id], c = X.ch(id); return c && q.met > 0 && t - q.met >= FR.met && !c.co && !c.team && !X.mate(s, id) && X.okP(s, id) && !isPal(s, id); }).sort((a, b) => s.rel[b].aff - s.rel[a].aff); if (L.length) { const k = T.fr[Math.floor(hs(s, "fr") * T.fr.length)].id; o = W.fr = { id: L[0], k, A: [], t: t - FR.gap }; } }
  if (!o || o.end || t > FR.to) return; const a = T.fr.find((x) => x.id === o.k), n = o.A.length; if (!a?.steps[n]) { o.end = 1; return; } if (o.q != null && t - o.q < 4) return; if (t - o.t < FR.gap || !CTX.ok(s, a.steps[n])) return;
  o.q = t; scenes.push(mk(s, a.steps[n], { id: o.id, A: o.A }, { k: "fr", id: o.id, n }, { tag: a.n, now: 1 }));
}

 
const MAXM = 4;  
const LIGHT = new Set(["", "x_pe", "lv_chat", "x_cross", "x_nick", "x_burn", "co_ev", "mk_equip", "cs_ev"]);
const ONCE = new Set(["guest", "lone", "inv_ev", "al_rum", "car_ch", "kd_x", "css_ev"]);  
const moreV = (s, sc) => { const k = keyOf(sc); if (!k) return false; const U = s.rp?.[k] || []; return (TX().rep[k] || []).some((v) => fitV(s, v, sc) && !U.includes(v.id) && (!v.af || U.includes(v.af))); };
const sig = (s, sc) => { let t = String(sc.text || "").slice(0, 160); const nm = sc.who != null && X.ch(sc.who)?.name; if (nm) t = t.split(nm).join("").split(nm.slice(1)).join(""); t = t.replace(/[\d,.\s]+/g, ""); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const MED = /수술|내시경|링거|재검|쓸개|응급실|입원|검진|초음파|보호자 칸/, MEDG = 10;  
const medOk = (s, sc) => { if (s.t < 96 || !sc.choices?.length || !MED.test(`${sc.title} ${sc.text}`)) return true; const k = sc.onChoose || "", must = k === "l45" || k === "be" || sc.now || sc.unl || sc.kind || (k && !LIGHT.has(k) && k !== "lone" && k !== "c40"); if (!must && s.md != null && s.t - s.md < MEDG) return false; s.md = s.t; return true; };
const inCellar = (s) => (s.dr?.O || []).some((o) => o.id === "l_desk" && o.A[0] === 1 && (o.A.length === 1 || (o.A.length === 2 && s.t - o.t < 8)));  
export function pass(s, sc, act) {  
  if (!sc || !on("rep") || s.ended || s.over) return true; if (sc.ev === "rpg_wall" || (sc.onChoose === "mk_equip" && (sc.choices?.length || 0) < 3)) return true;   const M = (s.mc ||= {}); if (M.t !== s.t) { M.t = s.t; M.n = 0; M.l = 0; } if (!sc.onChoose && !sc.kind && sc.where === "office" && inCellar(s)) return false; if (!medOk(s, sc)) return false;
  const k = sc.onChoose || "", lt = LIGHT.has(k) && sc.choices?.length && sc.kind !== "year" && sc.kind !== "story" && sc.kind !== "meet" && !sc.now && sc.pace !== "keep" && !sc.unl && !sc.cine; if (!lt) { if (ONCE.has(k) && sc.choices?.length && !sc.now && !sc.unl && !sc.pre   && s.t >= 24 && !moreV(s, sc)) { const h = sig(s, sc), S = (s.l45s ||= []); if (S.includes(h)) return false; S.push(h); if (S.length > 900) S.shift(); } M.n++; return true; } if (s.t >= 36 && M.n >= MAXM) return false;  
  const S = (s.l45s ||= [])  , h = sig(s, sc); if (S.includes(h)) return false; if (act && k === "" && s.t < 8 && (M.l || 0) >= (nth(s) === 1 && (s.t === 1 || s.t === 2) ? 1 : 2)) return false;     if (M.n >= (act ? 5 : 6) && (k === "x_pe" || k === "lv_chat" || k.startsWith("x_"))) return false;
  S.push(h); if (S.length > 900) S.shift(); M.n++; if (k === "") M.l = (M.l || 0) + 1; return true;
}
export function noteBang(s, sc) { const M = (s.mc ||= {}); if (M.t !== s.t) { M.t = s.t; M.n = 0; M.l = 0; } M.n++; M.l = (M.l || 0) + 1; if (sc?.text && on("rep")) (s.l45s ||= []).push(sig(s, sc)); }

 
 
 
export const G3 = { at: [11, 17, 25], to: 29, len: 3, more: [1.2, 12], calm: [4, 48, 74], save: [1.1, 90] };
const G3T = () => TX().g3 || {}, TALK = ["tarot", "cs", "tutoring"];
const g3K = (s) => { const j = X.sj(s)[0]; return [TX().way5?.kinds?.[j] || (TALK.includes(j) ? "talk" : 0), j]; };
const jobT = (x, j) => { const i = Math.max(0, TALK.indexOf(j)), f = (v) => (typeof v === "string" ? v.replace(/\{job:([^{}]*)\}/g, (m, b) => b.split("|")[i] ?? b.split("|")[0]) : Array.isArray(v) ? v.map(f) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, q]) => [k, f(q)])) : v); return f(x); };
const last3 = (s, k) => { const L = (s.hist || []).slice(-3); return L.length ? L.reduce((a, h) => a + (h[k] || 0), 0) / L.length : 0; }, liq = (s) => Math.round((s.cash || 0) + (s.invest || 0));
export function g3Now(s) { const o = s?.g3?.o; if (!o) return null; const L = (s.hist || []).filter((h) => h.t >= o.t), a = L.length ? Math.round(L.reduce((q, h) => q + (h.side || 0), 0) / L.length) : 0; return { i: o.i, j: o.j, left: o.t + G3.len - s.t, tg: [o.a, o.m, o.b][o.i], now: [a, Math.round(s.mental), liq(s) - o.l0][o.i], n: [`이익 평균 ${o.a}만`, `멘탈 ${o.m}`, `통장 +${o.b}만`][o.i] }; }
const g3Big = (s, o, v) => {  
  if (o.i !== 2 || o.b - v.now < 300) return null; const H = (s.hist || []).slice(-4), D3 = H.slice(1).map((h, i) => [Math.round((h.cash || 0) - (H[i].cash || 0)), h.t]).sort((a, b) => a[0] - b[0]); if (!D3.length || D3[0][0] >= 0 || -D3[0][0] > (o.b - v.now) * 1.6  ) return null; const m = ((((s.cal || 1) - 1 - (s.t - D3[0][1])) % 12) + 12) % 12 + 1, w = Math.abs(D3[0][0]);
  return w >= (o.b - v.now) * 0.5 ? { t: "큰 영수증 한 장", x: `석 달 목표는 +{b}만이었는데 {now}만에서 끝났다. 까닭은 한 달에 다 있다. ${m}월에만 ${w}만이 빠졌다. 영수증을 크기대로 늘어놓으니 맨 윗장이 나머지를 다 덮는다.`, e: { mental: -2 } } : { t: "새는 데를 못 찾았다", x: `석 달 목표는 +{b}만이었는데 {now}만에서 끝났다. 큰 영수증은 없다. 작은 것만 수북하다. 제일 많이 빠진 달이 ${m}월이고 ${w}만이다. 무엇을 샀는지 한참 기억이 안 났다.`, e: { mental: -2 } };
};
function g3Month(s, scenes) {
  const T = G3T(); if (!Object.keys(T).length) return; const G = (s.g3 ||= { n: 0 }), t = s.t, o = G.o;
  if (o) { if (t - o.t < G3.len) return; const v = g3Now(s), c = jobT(T[o.k]?.[o.n]?.c?.[o.i], o.j); G.o = null; G.t = t; if (!c || !X.sj(s).includes(o.j)) return; const ok = v.now >= v.tg, x = ok ? c.win : g3Big(s, o, v) || c.lose, f = (q) => String(q).replace(/\{a\}/g, o.a).replace(/\{m\}/g, o.m).replace(/\{b\}/g, o.b).replace(/\{now\}/g, v.now);
    (G.h ||= []).push([o.i, ok ? 1 : 0]); scenes.push({ kind: "event", tag: ok ? "석 달 내기 · 해냈다" : "석 달 내기 · 못 했다", title: f(x.t), text: f(x.x), onChoose: "l45", l4: { k: "none" }, pace: "keep", best: [], now: 1, choices: [{ t: ok ? "달력에 동그라미를 친다" : "달력을 넘긴다", text: "", eff: eff(s, x.e) }] }); X.log(s, `석 달 내기(${v.n}): ${ok ? "해냈다" : `못 했다. ${v.now}${o.i === 1 ? "" : "만"}에서 끝났다`}`); return; }
  const at = G3.at[G.n]; if (at == null || t < at || t > G3.to || (G.t != null && t - G.t < 2)) return; const [k, j] = g3K(s), side = last3(s, "side"); if (!k || !T[k]?.[G.n] || !(s.hist || []).slice(-3).some((h) => h.side) || (s.hist || []).filter((h) => h.side).length < [2, 6, 12][G.n]) return; if (scenes.some((x) => x?.onChoose === "l45" && x.now) && t < at + 2) return;
  const r5 = (v) => Math.round(v / 5) * 5, hh = (s.hist || []).slice(-4), gain = hh.length > 1 ? Math.max(0, (hh[hh.length - 1].cash - hh[0].cash) / (hh.length - 1)) : 0, a = Math.max([10, 20, 35][G.n]  , r5(Math.max(side * G3.more[0], side + G3.more[1]))), m = Math.max(G3.calm[1], Math.min(G3.calm[2], Math.round(s.mental) + G3.calm[0])), b = Math.min([300, 450, 600][G.n]  , Math.max(G3.save[1], r5(gain * 3 * G3.save[0])));
  const x = jobT(T[k][G.n], j), sc = mk(s, x, {}, { k: "g3", kk: k, j, n: G.n, a, m, b }, { tag: "석 달 내기", now: 1, bg: "home" }); [`석 달 이익 평균 ${a}만`, `석 달 뒤 멘탈 ${m}`, `석 달 동안 통장 +${b}만`].forEach((q, i) => { if (sc.choices[i]) sc.choices[i].sub = q; }); scenes.push(sc); G.n++;
}

 
 
export const FV = { need: 3, gap: 7, back: 4, max: 14 };
const FVT = () => TX().favor || [];
export function favorTalk(s, id, q) {  
  if (!on("favor") || q !== 2 || !FVT().length || s.t < 3 || !X.okP(s, id) || isPal(s, id) || X.boss(s) === id) return null; const F = (s.fv ||= { c: {}, u: [], L: [] }); F.c[id] = (F.c[id] || 0) + 1;
  if (F.c[id] < FV.need || (F.t != null && s.t - F.t < FV.gap) || F.L.length || F.u.length >= FV.max || (s.wy?.fr && !s.wy.fr.end && s.wy.fr.id === id)) return null; const c = X.ch(id), w = X.mate(s, id) ? "co" : c.co || c.team ? "any" : "town";
  if (X.far?.(s, id)) return null; const P = FVT().filter((x) => !F.u.includes(x.id) && CTX.ok(s, x.a) && !(s.ng?.agn?.fv || []).includes(x.id)), L = P.filter((x) => x.who === w), A = L.length ? L : P.filter((x) => x.who === "any"); if (!A.length) return null; const x = A[Math.floor(hs(s, "fv" + F.u.length) * A.length)];
  F.c[id] = 0; F.u.push(x.id); F.t = s.t; return mk(s, x.a, { id, A: [] }, { k: "fv", id, a: x.id, n: 0 }, { tag: "부탁", now: 1 });
}
function favorMonth(s, scenes) { const F = s.fv; if (!F?.L?.length) return; for (const o of [...F.L]) { const x = FVT().find((q) => q.id === o.a); if (!x || !X.okP(s, o.id) || (x.who === "co" && !(X.emp(s) && X.mate(s, o.id))) || s.t - o.t > FV.back + 4) { F.L = F.L.filter((q) => q !== o); continue; } if (s.t - o.t < FV.back || o.q || !CTX.ok(s, x.b)) continue; o.q = 1; scenes.push(mk(s, x.b, { id: o.id, A: o.A }, { k: "fv", id: o.id, a: o.a, n: 1 }, { tag: x.n })); } }

 
 
export const A2 = { gap: 8, wed: 4, back: 3, at: [1, 5, 9], late: 2, lateS: 8  , busy: 2 };  
const A2S = new Set(["chicken", "ucafe", "pr", "airbnb"]);
const A2D = () => TX().duo || [], A2J = () => TX().job1 || [], a2Of = (id) => A2D().find((x) => x.id === id) || A2J().find((x) => x.id === id);
const a2Ok = (s, o) => { const x = a2Of(o.a); return !!x && (o.j ? X.sj(s).includes(o.j) : s.fam?.spouse === o.d && needOk(s, x.need)); };
const a2Ph = (s) => { const a = ageOf(s), P = ["any"]; if (s.fam.marriedT != null && s.t - s.fam.marriedT < 24) P.push("new"); if ((s.fam.kids || []).some((k) => s.t - k.born >= 72 && s.t - k.born < 156)) P.push("kid"); if (a >= 40 && a < 47) P.push("mid"); if (a >= 47 && a < 49.5) P.push("late"); return P; };
function arc2Month(s, scenes) {
  if (!A2D().length && !A2J().length) return; const V = (s.arc2 ||= { u: [], O: [] }), old = s.ng?.agn?.a2 || [], big = scenes.filter((x) => x?.choices?.length > 1 && (x.tag || x.now || x.kind)).length;
  V.O = V.O.filter((o) => a2Ok(s, o) && s.t - o.t <= A2.back + 5);
  const ap = apartNow(s);   for (const o of V.O) if (!(ap && o.d != null) && o.A.length === 1 && !o.q && s.t - o.t >= A2.back && (big < A2.busy || s.t - o.t >= A2.back + 2)) { const x = a2Of(o.a); if (!CTX.ok(s, x.b)) continue; o.q = s.t; scenes.push(mk(s, o.j ? { ...x.b, nq: 1 } : x.b, { id: o.d, A: o.A }, { k: "a2", a: o.a, d: o.d, j: o.j, n: 1 }, { tag: x.n })); return; }
  if (big >= A2.busy || V.O.some((o) => !o.A.length)) return; if (s.t > X.endT(s) - 5) return;
  for (const j of X.sj(s)) { const t0 = s.sj?.onT?.[j]; if (t0 == null || V.O.some((o) => o.j === j)) continue; const m = s.t - t0, x = A2J().find((q) => q.job === j && !V.u.includes(q.id) && !old.includes(q.id) && m >= A2.at[q.s - 1] && m <= A2.at[q.s - 1] + (A2S.has(j) ? A2.lateS : A2.late) && (q.s < 2 || !A2S.has(j) || X.shop(s, j)) && needOk(s, q.need)   && CTX.ok(s, q.a)); if (x) { V.u.push(x.id); V.O.push({ a: x.id, j, A: [], t: s.t }); scenes.push(mk(s, { ...x.a, nq: 1 }, { A: [] }, { k: "a2", a: x.id, j, n: 0 }, { tag: X.jn(j) })); return; } }
  const d = s.fam?.spouse; if (d == null || ap || !X.sp(s) || V.O.some((o) => o.d != null) || s.t - (s.fam.marriedT ?? s.t) < A2.wed || (V.T != null && s.t - V.T < A2.gap)) return;
  const P = a2Ph(s), F = A2D().filter((x) => P.includes(x.ph) && !V.u.includes(x.id) && needOk(s, x.need) && CTX.ok(s, x.a)), N = F.filter((x) => !old.includes(x.id)), G = N.length ? N : F, now = G.filter((x) => x.ph !== "any"), L = now.length && hs(s, "a2p" + V.u.length) < 0.7 ? now : G; if (!L.length) return;
  const x = [...L].sort((p, q) => hs(s, "a2" + p.id) - hs(s, "a2" + q.id))[0]; V.u.push(x.id); V.T = s.t; V.O.push({ a: x.id, d, A: [], t: s.t }); scenes.push(mk(s, x.a, { id: d, A: [] }, { k: "a2", a: x.id, d, n: 0 }, { tag: "둘의 일" }));
}

 
export const BD = { back: 5, late: 4 };
const B9 = () => TX().big || {}, bdAll = () => [...Object.values(B9().promo || {}).flat(), ...["kid1", "kid2", "wed", "photo"].flatMap((k) => B9()[k] || [])];
function bigMonth(s, scenes) {
  if (!on("big9") || !TX().big) return; const now = { rk: s.co?.rank || 0, kn: (s.fam?.kids || []).length, mt: s.fam?.marriedT ?? null, cid: s.co?.cid || "first" }, V = (s.bd ||= { ...now, O: [], u: [] }), old = { rk: V.rk, kn: V.kn, mt: V.mt, cid: V.cid };
  Object.assign(V, now); const isP = (id) => Object.values(B9().promo || {}).flat().some((x) => x.id === id), sc9 = (x, id, c) => [isP(id) ? { ...x, nq: 1 } : x, { ...c, ...(isP(id) || !X.sp(s) ? {} : { id: s.fam.spouse }) }], kd = s.fam?.kids || [], fit = (x) => (x.id === "bd_k2_boots" ? kd[0] && s.t - kd[0].born >= 24 : x.id === "bd_k1_glass" ? kd.length === 1 : true); const add = (L0) => { const L = (L0 || []).filter((x) => fit(x) && CTX.ok(s, x.a))  , A = L.filter((x) => !V.u.includes(x.id)), P = A.length ? A : L; if (!P.length || V.O.some((o) => !o.A.length)) return; const x = P[Math.floor(hs(s, "bd" + V.u.length) * P.length)]; V.u.push(x.id); V.O.push({ a: x.id, A: [], t: s.t, q: s.t, cid: now.cid, sp: s.fam?.spouse ?? null }); scenes.push(mk(s, ...sc9(x.a, x.id, { A: [] }), { k: "bd", a: x.id, n: 0 }, { tag: x.n, now: 1 })); };
  V.O = V.O.filter((o) => s.t - o.t <= BD.back + BD.late && bdAll().some((x) => x.id === o.a) && (isP(o.a) ? X.emp(s) && o.cid === now.cid : o.sp == null || (X.sp(s) && s.fam.spouse === o.sp)));
  for (const o of V.O) if (o.A.length === 1 && o.q == null && s.t - o.t >= BD.back) { const x = bdAll().find((q) => q.id === o.a); if (!CTX.ok(s, x.b)) continue; o.q = s.t; scenes.push(mk(s, ...sc9(x.b, o.a, { A: o.A }), { k: "bd", a: o.a, n: 1 }, { tag: x.n, now: 1 })); break; }
  if (now.rk > old.rk && now.cid === old.cid && X.emp(s)) { const k = now.rk >= 5 ? (s.be?.co?.id === "exec" || scenes.some((q) => q?.be?.id === "exec") ? null : "임원") : X.rank(now.rk); if (k && B9().promo?.[k] && !V.pk?.includes(k)) { if (!B9().promo[k].some((x) => CTX.ok(s, x.a))) V.wk = { k, t: s.t, cid: now.cid, rk: now.rk };   else { (V.pk ||= []).push(k); add(B9().promo[k]); return; } } }
  if (V.wk) { const w = V.wk; if (s.t - w.t > 6 || !X.emp(s) || now.cid !== w.cid || now.rk !== w.rk || V.pk?.includes(w.k)) delete V.wk; else if (s.t > w.t && !V.O.some((o) => !o.A.length) && B9().promo[w.k].some((x) => CTX.ok(s, x.a))) { delete V.wk; (V.pk ||= []).push(w.k); add(B9().promo[w.k]); return; } }
  if (now.kn > old.kn && now.kn <= 2) { add(B9()[now.kn === 1 ? "kid1" : "kid2"]); return; }
  if (now.mt != null && now.mt !== old.mt && s.t - now.mt <= 2) add(B9()[s.fam?.nocer ? "photo" : "wed"]);
}
 
export const apartNow = (s) => { const o = s.dr?.O?.find((q) => q.id === "l_apart"); return !!o && o.A.length === 1 && o.A[0] < 2 && s.t - o.t <= 4; };
function apartMonth(s, scenes) { const L = B9().apart, o = s.dr?.O?.find((q) => q.id === "l_apart"); if (!on("big9") || !L?.length || !o || o.A.length !== 1 || !X.sp(s)) return; const n = (o.B || []).length, m = s.t - o.t; if (!L[n] || m !== n + 1) return; scenes.push(mk(s, L[n], { id: s.fam.spouse, A: [o.A[0], ...(o.B || [])] }, { k: "apart", n }, { tag: "석 달 따로", now: 1 })); }

 
 
export const TN = { broke: { cash: 200, run: 3, gap: 26, from: 30 }, full: { gap: 5, gapL: 10, many: 4, rest: 4 }, night: { gap: 17, from: 10, max: 5 }, back: 3, late: 4, whole: [2, 6, 10] };
const TA = () => TX().ten || [];
const wholeOf = (s) => (s.dr?.O || []).find((o) => o.id === "h_whole" && o.A[0] === 0 && o.t0 != null && s.t - o.t0 <= 12);  
export const on10 = () => on("ten");
export const soldOut = (s) => on("ten") && !!wholeOf(s);
const tenStale = (s, f) => f.n === 9 ? !wholeOf(s) : !s.tn?.O.some((o) => o.a === f.a && o.A.length === f.n);
function tenMonth(s, scenes) {
  const all = TA(); if (!on("ten") || !all.length) return; const V = (s.tn ||= { u: [], O: [], T: {}, br: 0 }), P = TN, put = (x, S, A, n) => scenes.push(dareSc(s, { ...S, nq: 1 }, { A }, { k: "ten", a: x.id, n }, n === 9 ? "저녁을 판 한 해" : x.n));
  V.br = (s.cash || 0) < P.broke.cash ? (V.br || 0) + 1 : 0; const out = !X.emp(s) && (s.co?.quit || s.co?.fired); V.q = out ? V.q ?? s.t : null;
  V.O = V.O.filter((o) => { const x = all.find((q) => q.id === o.a); return x?.b && s.t - o.t <= P.back + P.late && needOk(s, x.need) && (x.k !== "night" || (X.emp(s) && o.cid === (s.co?.cid || "first"))) && (x.k !== "full" || out); });
  const W = wholeOf(s); if (W) { const L = all.filter((x) => x.k === "whole"), n = W.w || 0; if (L[n] && s.t - W.t0 >= P.whole[n]) { W.w = n + 1; put(L[n], L[n].a, [], 9); return; } }
  for (const o of V.O) if (o.A.length === 1 && o.q == null && s.t - o.t >= P.back) { const x = all.find((q) => q.id === o.a); if (!CTX.ok(s, x.b, "cust")) continue; o.q = s.t; put(x, x.b, o.A, 1); return; }
  if (V.O.some((o) => !o.A.length) || hyOn(s) || scenes.filter((x) => x?.onChoose === "l45" && x.now).length || s.ended) return;
  const go = (k) => { const L = all.filter((x) => x.k === k && !V.u.includes(x.id) && needOk(s, x.need) && CTX.ok(s, x.a) && !(x.id === "fl_09" && s.co?.fired)   && (!x.age || (ageOf(s) >= x.age[0] && ageOf(s) < x.age[1]))).sort((a, b) => (b.need || []).length - (a.need || []).length + (hs(s, "tn" + a.id) - hs(s, "tn" + b.id)) * 3), x = L[0]; if (!x) return false; V.u.push(x.id); V.T[k] = s.t; V.O.push({ a: x.id, A: [], t: s.t, q: s.t, cid: s.co?.cid || "first" }); put(x, x.a, [], 0); return true; }, far = (k, g) => V.T[k] == null || s.t - V.T[k] >= g;
  if (s.t >= P.broke.from && V.br >= P.broke.run && far("broke", P.broke.gap) && go("broke")) return;
  if (out && X.sj(s).length && s.t - V.q >= P.full.rest && far("full", V.u.filter((id) => all.find((x) => x.id === id)?.k === "full").length < P.full.many ? P.full.gap : P.full.gapL) && go("full")) return;
  if (X.emp(s) && !(wayOn(s) && G3.at.some((a) => s.t >= a && s.t <= a + 1))   && !s.co?.move && (s.co?.rank || 0) < 5   && s.t >= P.night.from && far("night", P.night.gap) && V.u.filter((id) => all.find((x) => x.id === id)?.k === "night").length < P.night.max) go("night");
}
function tenPick(s, i, sc, f) {
  if (f.n === 9) return []; const V = s.tn, o = V?.O.find((q) => q.a === f.a), x = TA().find((q) => q.id === f.a), c = (f.n ? x?.b : x?.a)?.c?.[i], out = []; if (!o || !x) return []; o.A.push(i); o.t = s.t; o.q = null; if (f.n) V.O = V.O.filter((q) => q !== o);
  out.push(...sideFx(s, x, c, f.P?.[i])); if (!f.n) X.log(s, `${x.n}: ${sc.choices[i]?.t || ""}`); return out;
}
function sideFx(s, x, c, p) {  
  const out = []; if (p) { X.spend(s, p, x.n); out.push(`돈 −${X.won(p)}`); } if (c?.cut) { const J = X.sj(s); (s.hy ||= { u: [] }).cut = { p: Math.min(1, c.cut.p), to: s.t + c.cut.n, n: x.n }; if (!J.length) { (s.dr ||= { u: [], O: [] }).ap = (s.dr.ap || 0) + c.cut.n; out.push(`${c.cut.n}달 동안 행동력 −1`); } else out.push(c.cut.p >= 1 ? `투잡 수입 끊김 · ${c.cut.n}달` : `투잡 수입 −${Math.round(c.cut.p * 100)}% · ${c.cut.n}달`); } if (c?.apn) { (s.dr ||= { u: [], O: [] }).ap = (s.dr.ap || 0) + c.apn; out.push(`${c.apn}달 동안 행동력 −1`); } if (c?.drain) { ((s.dr ||= { u: [], O: [] }).dn ||= []).push({ ...c.drain, raw: 1, k: x.n }); out.push(`${c.drain.n}달 동안 달마다 ${c.drain.v > 0 ? "−" : "+"}${X.won(Math.abs(c.drain.v))}`); }  return out;
}
 
 
export const HY = { at: [0, 1, 3, 6], first: [19, 21], late: [188, 228], shop: 0.5   };
const hyKeep = (s, x, o) => (x.need || []).every((k) => (k === "sj" || k === "startup" || k === "rent" ? true   : k === "emp" ? X.emp(s) && (s.co?.cid || "") === o.co : k === "solo" && x.id !== "hn_01" ? !X.sp(s) : needOk(s, [k])));
const hyAll = () => TX().half || [], hyOn = (s) => !!s.hy?.o;
function halfMonth(s, scenes) {
  const all = hyAll(); if (!on("half") || !all.length || s.ended) return; const V = (s.hy ||= { u: [] }), w = wayOn(s), sc = (x, n) => scenes.push(dareSc(s, { ...x.steps[n], nq: 1 }, { A: V.o.A, ...((x.need || []).includes("sp") ? { id: s.fam?.spouse } : {}) }, { k: "hy", a: x.id, n }, x.n));
  if (V.o) { const o = V.o, x = all.find((q) => q.id === o.a), n = o.A.length; if (!x?.steps[n] || !hyKeep(s, x, o) || s.t - o.t0 > 12) { V.o = null; return; } if (o.q !== n && s.t - o.t0 >= HY.at[n] && CTX.ok(s, x.steps[n], "cust")) { o.q = n; sc(x, n); } return; }
  if (V.u.length) return; const [a, b] = w ? HY.first : HY.late; if (s.t < a + (w ? 0 : Math.floor(hs(s, "hy") * 16)) || s.t > b || apartNow(s) || (s.dr?.O || []).some((o) => o.A.length === 1) || scenes.some((x) => x?.onChoose === "l45" && x.now)) return;
  const L = all.filter((x) => !!x.first === w && needOk(s, x.need) && CTX.ok(s, x.steps[0]) && !(s.ng?.agn?.hy || []).includes(x.id)), x = (L.length ? L : all.filter((q) => !!q.first === w && needOk(s, q.need))).sort((p, q) => hs(s, "hy" + p.id) - hs(s, "hy" + q.id))[0]; if (!x) return;
  V.u.push(x.id); V.o = { a: x.id, A: [], t0: s.t, q: 0, co: s.co?.cid || "" }; (s.agN ||= {}).hy = [...new Set([...(s.ng?.agn?.hy || []), x.id])].slice(-8); sc(x, 0);
}
function halfPick(s, i, sc, f) {
  const V = s.hy, o = V?.o, x = hyAll().find((q) => q.id === f.a), c = x?.steps[f.n]?.c?.[i]; if (!o || !x) return []; o.A.push(i); if (!f.n) X.log(s, `${x.n}: ${sc.choices[i]?.t || ""}`); if (o.A.length >= x.steps.length) V.o = null; return sideFx(s, x, c, f.P?.[i]);
}
 
const JOBEV = new Set(["guest", "jf", "cs_ev", "css_ev", "prs_ev", "pr_mk", "cw_ev", "ps_ev", "tr_ev", "tu_ev"]);
function ease10(s, scenes) {
  if (!on("ten") || s.ended) return; if (soldOut(s) || CTX.on() && CTX.closed(s)  ) for (let i = scenes.length - 1; i >= 0; i--) if (JOBEV.has(scenes[i]?.onChoose) && !scenes[i].unl && !scenes[i].now && scenes[i].pace !== "keep") scenes.splice(i, 1);
  const L = scenes.filter((x) => x && x.choices?.length > 1); let over = L.length - 3; if (s.t < 2 || over <= 0) return;
  for (const x of [...L].reverse()) { if (over <= 0) break; if (x.now || x.unl || x.warn || x.cine || x.kind === "year" || x.pace) continue; const k = x.onChoose || ""; if (["al_ev", "lone", "prs_ev", "yc_ev", "car_ch", "pl_g", "x_pe", "inv_ev", "co_ev"].includes(k)) { x.pace = "soft"; over--; } }
}

 
export const PT9 = { gap: 2, age: 45, home: 6 };
const KINDS = ["warm", "straight", "fun"];
export function kindOf(s, id) { const t = X.temper(id) || {}, w = { warm: (t.patience === "low" ? 1 : 0) + (t.jealous === "fast" ? 1 : 0), straight: (t.patience === "high" ? 1 : 0) + (t.forgive === "grudge" ? 1 : 0), fun: (t.bore === "easy" ? 1.4 : 0) + (t.forgive === "quick" ? 0.5 : 0) }; return [...KINDS].sort((a, b) => w[b] + h01("k9" + id + b) * 0.9 - w[a] - h01("k9" + id + a) * 0.9); }  
export function pairTalk(s, id) {
  const r = s.rel?.[id], L = TX().pair || []; if (!on("big9") || !L.length || !(r?.lover || r?.spouse)) return null; const V = (r.pt9 ||= { u: [], t: -99 }); const lm = r.lover ? s.t - (r.loverSince ?? s.t) : 99; if (s.t - V.t < PT9.gap || lm < 2 || apartNow(s)) return null;
  const late = (s.startAge ?? 27) + s.t / 12 >= PT9.age, kid = (s.fam?.kids || []).some((q) => s.t - q.born >= 36 && s.t - q.born < 156)  , ph = r.lover ? (late ? ["late", "lover"] : ["lover"]) : [late && "late", kid && "kid", "wed"].filter(Boolean), old = s.ng?.agn?.pt || [];
  const F = L.filter((x) => ph.includes(x.ph) && !V.u.includes(x.id) && lm >= (x.m || 0) && (!x.sp || r.spouse)), N = F.filter((x) => !old.includes(x.id)), x = (N.length ? N : F).sort((a, b) => ph.indexOf(a.ph) - ph.indexOf(b.ph) || hs(s, a.id) - hs(s, b.id))[0]; if (!x) return null;
  V.u.push(x.id); V.t = s.t; (s.agN ||= {}).pt = [...new Set([...(s.agN.pt || []), ...(s.ng?.agn?.pt || []).slice(-24), x.id])]; const K = kindOf(s, id), c = { id };
  return { o: say(s, `"${x.o}"`, c), c: x.c.map((w) => { const q = 2 - K.indexOf(w.k); return { t: `"${fill(s, w.t, c)}"`, re: say(s, q ? w.y : w.n, c), q }; }) };
}
 
function homeTalk(s, scenes) { const id = s.fam?.spouse, r = id && s.rel?.[id]; if (!on("big9") || !r || !X.pairSc || apartNow(s) || s.ended || s.over || s.t - (s.fam.marriedT ?? s.t) < 3 || s.t - (r.pt9?.t ?? -99) < PT9.home || scenes.filter(Boolean).length > 3 || scenes.some((q) => q?.who === id)) return; const q = X.pairSc(s, id); if (q) scenes.push(q); }
 
export const PT6 = { gap: 3 };
export function palTalk(s, id) {
  const o = (s.pa?.L || []).find((q) => q?.id === id), L = o && TX().palk?.[o.a]; if (!on("pals") || !L?.length || (o.tt != null && s.t - o.tt < PT6.gap) || (o.A.length === 5 && s.t - o.t < 8)   || X.far?.(s, id)  ) return null;
  const U = (o.tk ||= []), i = L.findIndex((q, k) => !U.includes(k) && o.A.length >= q.n && (q.n >= 4 || o.A.length - q.n < 3)); if (i < 0) return null; U.push(i); o.tt = s.t;
  const q = L[i], c = { id, A: o.A.slice(0, q.n) }, j = X.jon(s, id), m = myJon(s, id), f = (a, b, y) => fill(s, y || !b ? a : b, c); return { o: f(q.o, q.ob, j), c: q.c.map((w, k) => ({ t: f(w.t, w.tb, m), re: f(w.re, w.reb, j), q: 2 - k })) };
}
 
const th = (t) => { const q = String(t || "").replace(/\{c\d+\}/g, "").replace(/[\d,.\s"…!?~]+/g, ""); let h = 5381; for (let i = 0; i < q.length; i++) h = ((h << 5) + h + q.charCodeAt(i)) | 0; return (h >>> 0) % 9999991; };
const bits = (sc) => [String(sc.text || "").replace(/(?:뭐라고 답할까|무슨 (?:얘기|말)을? ?(?:를 )?할까).*$/s, ""), ...(sc.choices || []).filter((_, i) => (sc.tq?.[i] ?? -1) >= 0).flatMap((c) => [c.t, String(c.text || "").split(/(?<=[.!?]"?) /)[0]])].filter((t) => t.replace(/\s/g, "").length > 7).map(th);
export const heard = (s, sc) => { const U = s.say?.tz || []; return bits(sc).filter((h) => U.includes(h)).length; };
export const hear = (s, sc) => { const S = (s.say ||= {}); S.tz = [...(S.tz || []), ...bits(sc)].slice(-1400); };

export function resLine(s, k, base) { const L = TX().res?.["_" + k]; if (!on("rep") || !L?.length) return base; const S = ((s.rp ||= {})["rs_" + k] ||= []), A = [base, ...L], n = S.length ? S[S.length - 1] + 1 : 0; if (S[1] !== s.t || !S.length) { S[0] = n; S[1] = s.t; S[2] = n; } return A[S[2] % A.length]; }  
export function resIdx(s, k) { const S = ((s.rp ||= {})["rs_" + k] ||= []); if (S[1] !== s.t) { S[2] = S.length ? S[2] + 1 : 0; S[1] = s.t; S[0] = S[2]; } return S[2]; }  
export const firstPick = (id) => (on("rep") ? TX().fp?.[id] || null : null);  
export const ready = () => !!TX().pals && !!TX().par;
export function demo(s, h) {
  const m = /-l45_([a-z]+\d?)(?:\.([a-z0-9_]+))?(?:\.(\d+))?/.exec(h); if (!m) return null; const T = TX(), a = m[2], n = +(m[3] || 0), A = Array(12).fill(1), id = Object.keys(s.rel || {}).find((q) => X.ch(q) && X.okP(s, q)), kA = { crash: "crash", reloc: "reloc", out: "out", mp: "miss_promo" }[m[1]];
  if (m[1] === "par") { const k = Object.keys(T.par.arcs).sort()[+a || 0]; return mk(s, T.par.arcs[k].steps[n], { A }, { k: "demo" }, { tag: "본가", bg: "parents" }); }
  if (m[1] === "date") { const q = T.date.sets[+a || 0]; return mk(s, q.steps[n], { id, A }, { k: "demo" }, { tag: q.n }); } if (m[1] === "miss") return mk(s, T.date.miss[+a || 0], { id, A }, { k: "demo" }, { tag: "몇 해 만에" });
  if (kA) { const q = T.after[kA][+a || 0][n]; return mk(s, { ...q, x: q.x.split("{w0}").join("3,200만") }, { A }, { k: "demo" }, { tag: "계좌" }); }
  if (m[1] === "pal") return mk(s, arcs()[a].steps[n], { id, A }, { k: "demo" }, { tag: arcs()[a].n }); if (m[1] === "pick") return pickSc(s, { kind: "event", tag: "8개월 차 · 퇴근길", title: "골라 볼까?", text: "퇴근길. 메모장을 다시 열었다. 몇 달 동안 보고, 가 보고, 물어본 것들.", onChoose: "l45", l4: { k: "demo" }, pk: { ks: ["carwash", "tarot"] }, choices: [{ t: "출장 세차 · 이해도 100% · 궁합 B", text: "", eff: {} }, { t: "타로 · 이해도 100% · 궁합 C", text: "", eff: {} }, { t: "아직은 안 한다", text: "", eff: {} }] });
  const DK = { k: "demo" }, td = TD(), w2 = W2(), pk = (L, k) => (/^\d+$/.test(k) ? L?.[+k] : L?.find((q) => q.id === k));  
  { const w3 = W3(); if (m[1] === "fr") { const o = pk(w3.fr, a); return o && mk(s, o.steps[n], { id, A }, DK, { tag: o.n }); } if (m[1] === "slept") return mk(s, w3.slept[+a || 0], {}, DK, { tag: "토요일" }); if (m[1] === "wlow") return mk(s, w3.low[+a || 0], {}, DK, { tag: "그만둘까" }); }
  { const w4 = W4(); if (m[1] === "baby") { const o = pk(w4.baby, a); return o && mk(s, o.steps[n], { A }, DK, { tag: o.n, bg: "home" }); } if (m[1] === "co2") { const o = w4.co2?.[+a || 0]?.[n]; return o && mk(s, o, { A }, DK, { tag: "회사" }); } }
  if (m[1] === "g3") { const o = jobT(G3T()[a]?.[n], X.sj(s)[0] || "tarot"); if (!o) return null; const j = X.sj(s)[0] || "tarot", q = mk(s, o, {}, { k: "g3", kk: a, j, n, a: 25, m: 70, b: 250 }, { tag: "석 달 내기", bg: "home" }); s.g3 = { n: n + 1 }; ["석 달 이익 평균 25만", "석 달 뒤 멘탈 70", "석 달 동안 통장 +250만"].forEach((z, i) => { if (q.choices[i]) q.choices[i].sub = z; }); return q; }
  if (m[1] === "fv") { const o = FVT().find((q) => q.id === "fv_" + a); return o && mk(s, n ? o.b : o.a, { id, A }, DK, { tag: o.n }); }
  if (m[1] === "bd") { const o = pk(bdAll(), a), P = Object.values(B9().promo || {}).flat().includes(o); return o && mk(s, { ...(n ? o.b : o.a), nq: P ? 1 : 0 }, P ? { A } : { id: s.fam?.spouse ?? id, A }, DK, { tag: o.n }); }
  if (m[1] === "apart") { const o = B9().apart?.[n]; return o && mk(s, o, { id: s.fam?.spouse ?? id, A: [0, 0] }, DK, { tag: "석 달 따로" }); }
  if (m[1] === "duo" || m[1] === "job1") { const L = m[1] === "duo" ? A2D() : A2J(), o = pk(L, a); return o && mk(s, { ...(n ? o.b : o.a), nq: o.job ? 1 : 0 }, o.job ? { A } : { id: s.fam?.spouse ?? id, A }, DK, { tag: o.job ? X.jn(o.job) : "둘의 일" }); }
  if (m[1] === "memo") return memo(s); if (m[1] === "open") { const o = w2.open?.[a]; return o && mk(s, o, {}, DK, { tag: `${X.jn(a)} · 고른 날 밤`, bg: "home" }); }
  if (m[1] === "mid") { const o = pk(w2.mid, a); return o && mk(s, o.steps[n], { A }, DK, { tag: o.n }); } if (m[1] === "bet") { const o = td.bet?.[a]?.[n]; return o && mk(s, o, {}, DK, { tag: "승진 심사" }); }
  if (m[1] === "low") { const o = pk(td.low, a); return o && mk(s, n ? o.s2 : o.s1, { A }, DK, { tag: "바닥" }); }
  if (m[1] === "half") { const o = pk(hyAll(), a); return o && dareSc(s, { ...o.steps[n], nq: 1 }, { A, ...((o.need || []).includes("sp") ? { id: s.fam?.spouse ?? id } : {}) }, DK, o.n); }
  if (m[1] === "ten") { const o = pk(TA(), a); return o && dareSc(s, { ...(n ? o.b : o.a), nq: 1 }, { A }, DK, o.n); }
  if (m[1] === "dare") { const o = pk(td.dares, a); return o && dareSc(s, [o.s1, o.s2w || o.s2, o.s2l || o.s2, o.s3, o.s3r || o.s3][n], { A, pay: "1,200만", got: "2,880만" }, DK, o.n); }
  return null;
}

 
export function month(s, scenes) {  
  if (!D.LIFE45_ON || s.over) return; level(s, scenes); if (on("last")) lastMonth(s, scenes); if (on("way") && wayOn(s) && s.t <= 48) wayMonth(s, scenes); if (s.ended) return; if (on("after")) afterMonth(s, scenes); if (on("date")) dateMonth(s, scenes); bigMonth(s, scenes); halfMonth(s, scenes); tenMonth(s, scenes); if (on("dare")) { dareMonth(s, scenes); apartMonth(s, scenes); if (wayOn(s)) midMonth(s, scenes); } if (on("baby")) babyMonth(s, scenes); if (wayOn(s)) { co2Month(s, scenes); frMonth(s, scenes); if (on("g3")) g3Month(s, scenes); } if (on("favor")) favorMonth(s, scenes); if (on("arc2")) arc2Month(s, scenes); if (on("pals")) palMonth(s, scenes); thin(s, scenes); ease10(s, scenes); homeTalk(s, scenes);
}
export const stale = (s, sc) => { const f = sc?.onChoose === "l45" && sc.l4; if (!f) return false; if (f.k === "pal") { const o = s.pa?.L?.[f.i]; return !o || o.id !== f.id || o.a !== f.a || o.A.length !== f.n || !X.okP(s, f.id); } if (f.k === "solo") return !X.alone(s) || (s.pa?.so?.length || 0) !== f.n; if (f.k === "fr") { const o = s.wy?.fr; return !o || o.end || o.id !== f.id || o.A.length !== f.n || !X.okP(s, f.id); } if (f.k === "baby") return s.bb?.b !== f.b || s.bb.A.length !== f.n; if (f.k === "burst") { const o = s.dr?.bu?.o; return !o || o.id !== f.id || o.A.length !== f.n; } if (f.k === "back") return !X.sj(s).includes(s.wy?.oj); if (f.k === "g3") return !!s.g3?.o || !X.sj(s).includes(f.j); if (f.k === "fv") return !X.okP(s, f.id) || (f.n ? !s.fv?.L?.some((q) => q.id === f.id && q.a === f.a) : false); if (f.k === "a2") { const o = s.arc2?.O?.find((q) => q.a === f.a); return !o || o.A.length !== f.n || !a2Ok(s, o); } if (f.k === "apart") return !X.sp(s) || !apartNow(s) && s.dr?.O?.find((q) => q.id === "l_apart")?.A.length !== 1; if (f.k === "hy") { const o = s.hy?.o; return !o || o.a !== f.a || o.A.length !== f.n; } if (f.k === "ten") return tenStale(s, f); if (f.k === "bd") return !s.bd?.O?.some((q) => q.a === f.a && q.A.length === f.n); if (f.k === "co") return !X.emp(s); if (f.k === "date") { const o = s.d3?.o; return !o || o.id !== f.id || o.A.length !== f.n || !X.alone(s) || !X.okP(s, f.id); } if (f.k === "after") { const o = s.af?.L?.[f.a]; return !o || o.A.length !== f.n || (f.a === "out" && !(s.co?.fired || s.co?.quit || s.co?.retired)) || (f.a === "reloc" && !(s.co?.remote > 0)); } if (f.k === "dare") { const o = s.dr?.O?.find((q) => q.id === f.id); return !o || o.A.length !== f.n || (!f.n && !needOk(s, TD().dares?.find((q) => q.id === f.id)?.need)); } return false; };
export function choose(s, i, sc) { const v = X.emp(s) ? sc.l4?.sal?.[i] || 0 : 0, out = choose0(s, i, sc) || []; if (!v) return out; s.co.payBoost = (s.co.payBoost || 1) * (1 + v / 100); return [...out, `연봉 ${v > 0 ? "+" : "−"}${Math.abs(v)}% · 다음 달부터 쭉`]; }
function choose0(s, i, sc) {
  const f = sc.l4 || {}, W = (s.wy ||= {}), nx = (x) => (s.sceneQ ||= []).unshift(x), J = wj();
  if (f.k === "pal") { const o = s.pa?.L?.[f.i]; if (o && o.id === f.id && o.A.length === f.n) { o.A.push(i); o.t = s.t; o.q = null; if (f.n === 0) X.log(s, `${put(X.ch(f.id).name, "과")} 얽힌 일이 하나 생겼다: ${arcs()[o.a].n}`); if (f.n === 8) X.log(s, `${X.ch(f.id).name}, 「${arcs()[o.a].n}」 이야기가 제자리로 돌아왔다`); } }
  else if (f.k === "fr") { const o = W.fr; if (o && o.A.length === f.n) { o.A.push(i); o.t = s.t; o.q = null; if (f.n === 2) X.log(s, `${put(X.ch(f.id)?.name || "그 사람", "과")} 겪은 일: ${W3().fr?.find((x) => x.id === o.k)?.n || ""}`); } }
  else if (f.k === "g3") { s.g3.o = { k: f.kk, j: f.j, n: f.n, i, t: s.t, a: f.a, m: f.m, b: f.b, l0: liq(s) }; X.log(s, `석 달 내기를 걸었다: ${sc.choices[i]?.sub || ""}`); return [`석 달 내기: ${sc.choices[i]?.sub || ""}`]; }
  else if (f.k === "fv") { const F = s.fv; if (!F) return []; if (!f.n) { F.L.push({ id: f.id, a: f.a, A: [i], t: s.t }); (s.agN ||= {}).fv = [...new Set([...(s.agN.fv || []), ...(s.ng?.agn?.fv || []).slice(-8), f.a])]; } else F.L = F.L.filter((q) => !(q.id === f.id && q.a === f.a)); }
  else if (f.k === "bd") { const o = s.bd?.O?.find((q) => q.a === f.a); if (!o) return []; o.A.push(i); o.t = s.t; o.q = null; if (f.n) s.bd.O = s.bd.O.filter((q) => q !== o); return []; }
  else if (f.k === "ten") return tenPick(s, i, sc, f); else if (f.k === "hy") return halfPick(s, i, sc, f);
  else if (f.k === "apart") { const o = s.dr?.O?.find((q) => q.id === "l_apart"); if (o) (o.B ||= []).push(i); return []; }
  else if (f.k === "a2") { const V = s.arc2, o = V?.O?.find((q) => q.a === f.a); if (!o) return []; if (f.n) { V.O = V.O.filter((q) => q !== o); return []; } o.A.push(i); o.t = s.t; (s.agN ||= {}).a2 = [...new Set([...(s.agN.a2 || []), ...(s.ng?.agn?.a2 || []).slice(-30), f.a])]; }
  else if (f.k === "solo") { s.pa.so.push(i); s.pa.st = s.t; s.pa.sq = null; }
  else if (f.k === "board") { const j = f.L[i]; W.tj = j || null; if (j) nx(mk(s, J[j].try, {}, { k: "try", j }, { tag: "토요일", now: 1 })); }
  else if (f.k === "try") { X.int(s, f.j, WY.tryInt); return [`${X.jn(f.j)} 이해도가 올랐다`]; }
  else if (f.k === "env") { const j = f.L[i]; W.oj = j || null; if (j) { W.won = hs(s, "win" + j) < WY.win ? 1 : 0; nx(mk(s, J[j].own, {}, { k: "own", j }, { tag: "토요일", now: 1, win: W.won })); } }
  else if (f.k === "own") { W.ow = i; X.int(s, f.j, 200); X.log(s, `30만 원으로 처음 내 손님을 받아 봤다: ${X.jn(f.j)}`); return [`${X.jn(f.j)}, 이제 좀 안다`]; }
  else if (f.k === "clash") W.cl = i; else if (f.k === "back") W.bk = i; else if (f.k === "co" || f.k === "side") { W[f.k] = i; if (f.k === "co") W.rk0 = s.co?.rank || 0; }
  else if (f.k === "ppl") { W.ppl = i; W.pplId = f.ids?.[i]; const out = []; f.ids.forEach((id, k) => { out.push(...X.aff(s, id, k === i ? 12 : -4)); }); return out; }
  else if (f.k === "start") { s.ly = { c: i, m: [], t: s.t }; X.log(s, `쉰까지 열두 달: ${sc.choices[i]?.t || ""}`); }
  else if (f.k === "par") { const P = s.pv; P.A.push(i); P.t = s.t; if (s.fam && s.fam.parents != null) s.fam.parents = Math.min(100, s.fam.parents + 2); if (f.n === 9) X.log(s, "본가 이야기 하나가 끝까지 왔다."); }
  else if (f.k === "after") { const o = s.af?.L?.[f.a]; if (o) { o.A.push(i); o.q = null; } }
  else if (f.k === "miss") X.log(s, `${put(X.ch(f.id)?.name || "그 사람", "을")} 몇 해 만에 마주쳤다.`);
  else if (f.k === "date") { const o = s.d3?.o; if (!o || o.id !== f.id) return []; o.A.push(i); o.t = s.t; o.q = null; if (f.n < 2) return X.aff(s, f.id, [10, 8, 6][i] || 6); s.d3.o = null; if (i === 0) return X.lover(s, f.id) || []; s.d3.ms.push({ id: f.id, a: i - 1, t: s.t }); X.log(s, i === 1 ? `${put(X.ch(f.id).name, "과")} 석 달을 만났고, 답을 미뤘다.` : `${put(X.ch(f.id).name, "과")} 친구로 남기로 했다.`); }
  else if (f.k === "dare") { const o = s.dr?.O?.find((q) => q.id === f.id), D0 = TD().dares?.find((q) => q.id === f.id), c = !f.n && D0?.s1.c[i], out = []; if (!o || !D0) return []; o.A.push(i); if (!f.n) o.t0 = s.t; o.t = s.t; o.q = null;
    if (c) { const p = f.P?.[i] || 0; if (p) { X.spend(s, p, D0.n); o.p = p; out.push(`돈 −${X.won(p)}`); if (c.win) { o.w = hs(s, "dw" + f.id) < c.win.p ? 1 : 0; o.x = c.win.x; o.y = c.win.y; } } if (c.apn) { s.dr.ap = (s.dr.ap || 0) + c.apn; out.push(`${c.apn}달 동안 행동력 −1`); } if (c.drain) { (s.dr.dn ||= []).push({ ...c.drain, k: D0.n }); out.push(`${c.drain.n}달 동안 달마다 −${X.won(Math.round(c.drain.v * X.pi(s)))}`); } X.log(s, `${D0.n}: ${sc.choices[i]?.t || ""}`); }
    if (f.n === 1 && o.g > 0 && !o.gd) { o.gd = 1; X.gain(s, o.g, D0.n); out.push(`돈 +${X.won(o.g)}`); } return out; }
  else if (f.k === "baby") { if (s.bb?.A.length === f.n) s.bb.A.push(i); }
  else if (f.k === "low") { const W3 = s.dr?.lo; if (W3?.o) { if (f.n) W3.o = null; else { W3.o.A.push(i); W3.o.t = s.t; } W3.n = 0; } }
  else if (f.k === "burst") { const B = s.dr?.bu, o = B?.o, x = TX().burst?.find((q) => q.id === f.id); if (!o || !x) return []; if (f.n) { const hard = o.A[0] === 2; B.o = null; if (hard) { s.hp = Math.max(1, (s.hp || 0) - 4); s.mental = Math.max(0, (s.mental || 0) - 4); return ["버틴 값: 스태미너 −4 · 멘탈 −4"]; } return []; }
    o.A.push(i); o.t = s.t; X.log(s, `몸이 먼저 멈췄다: ${x.n}`); const c = x.a.c[i]; if (c?.apn) { s.dr.ap = (s.dr.ap || 0) + c.apn; return [`${c.apn}달 동안 행동력 −1`]; } return []; }
  else if (f.k === "open") W.op = i; else if (f.k === "memo") W.me = i; else if (f.k === "mid29") W.mid?.A.push(i);
  else if (f.k === "mid") s.ly?.m.push(i); else if (f.k === "day") X.log(s, `쉰 생일: ${sc.choices[i]?.t || ""}`);
  return [];
}
