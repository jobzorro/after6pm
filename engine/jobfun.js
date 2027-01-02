 
 
 
 
 
 
 
 
 
 
 
 
 
import * as L45 from "./life45.js";  
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { h01 } from "./fun4.js";
import * as L3 from "./jobs/low3.js";  

export const TEN = { from: 84, cal: [1, 6]  , busy: [6], old: [156, [6]]  , see: 4, wide: 9, up: 1.6  , fall: [96, 40]  , cut: 0.35, gain: 0.15, year: 12 };
export const JF = { rest: 14  , cap: 6  , backGap: 5  , late: 108, invLate: 30, backLate: 9   };
if (typeof process !== "undefined" && process.env?.JFX) Object.assign(JF, JSON.parse(process.env.JFX));  
export const on = () => !!D.JF_ON;
var AD; const ad = () => (AD ||= {});  
export function use(job, a) { ad()[job] = a; }
export const ear = (job, k, ...a) => { try { ad()[job]?.[k]?.(...a); } catch (e) { console.warn("[투잡 재미]", e); } };  
export const txt = (job) => GEN.JOBFUN?.[job] || {};
export const tagOf = (job) => ad()[job]?.tag || "";
export const jobs = (s) => (on() ? Object.keys(ad()).filter((j) => s.sj?.active?.includes(j)) : []);
export const box = (s, job) => { const O = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {}); const a = (s.jf = O(s.jf)), J = (a[job] = O(a[job])); for (const k of ["h", "n", "a", "f", "p", "b", "bk"]) J[k] = O(J[k]); return J; };
const peek = (s, job) => s?.jf?.[job] || null;
export const hs = (s, k) => h01(`${s.seed}:${s.ng?.n || 1}:jf:${k}`);
const rows = (job, k) => (Array.isArray(txt(job)[k]) ? txt(job)[k] : []);
const nextCal = (s) => (s.cal % 12) + 1;  

 
export const cur = (s, job) => { const c = peek(s, job)?.c; return on() && c && c.t === s.t ? rows(job, "situ").find((d) => d.id === c.id) || null : null; };
const sig = (d) => `${d.up[0]}|${d.dn || ""}`;
export function start(s) {  
  for (const job of jobs(s)) {
    const A = ad()[job], J = box(s, job); if (J.c?.t === s.t) continue;
    J.a = {}; J.sc0 = s.stat?.scenes || 0; const last = J.c?.t === s.t - 1 ? J.c.sg : "", b4 = J.pv; J.pv = last;
    if (!A.ready(s)) { J.c = null; continue; }
    const fst = A.firstIn(s, J), L = rows(job, "situ").filter((d) => (!d.cal || d.cal.includes(s.cal)) && !(fst && d.dn && d.dn === A.first) && A.ok(s, d)), gap = (d) => (d.id in J.h ? s.t - J.h[d.id] : 999), nw = (d) => sig(d) !== last && sig(d) !== b4;
    const P = [(d) => gap(d) >= JF.rest && nw(d), (d) => gap(d) >= 6 && nw(d), (d) => gap(d) >= 6].map((f) => L.filter(f)).find((x) => x.length); if (!P) { J.c = null; continue; }  
    const v = (d) => (J.n[d.id] || 0) * 100 - (d.cal ? 40 : 0) + hs(s, `${d.id}:${J.n[d.id] || 0}`) * 60;  
    const d = P.sort((a, b) => v(a) - v(b))[0], n = J.n[d.id] || 0;
    J.n[d.id] = n + 1; J.h[d.id] = s.t; J.c = { id: d.id, v: (Math.floor(hs(s, "v" + d.id) * d.t.length) + n) % d.t.length, t: s.t, sg: sig(d) };
  }
}
 
export function view(s, job) {
  const d = ad()[job] && cur(s, job); if (!d) return null; const J = peek(s, job), c = J.c;
  return { id: d.id, job, tag: ad()[job].tag, t: ad()[job].fill(s, d.t[c.v % d.t.length]), first: (J.n?.[d.id] || 0) <= 1, up: d.u || A_up(s, job, d), dn: d.dn ? d.d || "" : "", done: !!c.d };
}
const A_up = (s, job, d) => ad()[job].upTx?.(s, d) || "";
export const damp = (s, job, id) => { const d = ad()[job] && cur(s, job); return !!d && d.dn === id; };  
export const rule = (s, job) => { const d = ad()[job] && cur(s, job); return d ? { up: d.up[0], dn: d.dn || null, done: !!peek(s, job).c.d } : null; };  
 
export function after(s, id, arg, res) {
  for (const job of jobs(s)) {
    const A = ad()[job]; if (!A.acts.test(id)) continue; const J = box(s, job), n = (J.a[id] = (J.a[id] || 0) + 1), d = cur(s, job);
    if (d && d.up[0] === id && !J.c.d) { J.c.d = 1; const L = A.give(s, d.up[1] || {}, A.which?.(s, id, arg) ?? arg); (res.lines ||= []).push(`이달의 사정: ${L.join(" · ")}`); }
    else if (d && d.dn === id && n === 1) (res.lines ||= []).push(`이달의 사정: ${d.d}`);
    if ((A.first.test ? A.first.test(id) && J.fd !== s.t : id === A.first && n === 1) && !res.scene && !s.pending && !s.over) { J.fd = s.t; const sc = firstScene(s, job, arg); if (sc) res.scene = sc; }
  }
}

export const odd = (s, job) => { const d = ad()[job] && cur(s, job); return d?.act && !peek(s, job).c.d ? { id: d.up[0], n: d.act.n } : null; };  
export const oddMsg = (s, job) => { const d = cur(s, job), L = d?.act?.r || []; return L.length ? ad()[job].fill(s, L[(peek(s, job).c.v || 0) % L.length]) : ""; };  

 
export const mon = (s, job) => ad()[job]?.mon?.(s) || 0;
export const mk = (s, job, x, f) => {  
  const A = ad()[job], F = (t) => A.fill(s, t, f);
  return { kind: "event", tag: A.tag, title: F(x.t), text: F(x.x), bg: x.bg || A.bg, view: x.bg || A.bg, id: `jf_${f.id}`, onChoose: "jf", stem: "sj", pace: "keep", _nofold: true, noKin: 1, noLead: true, jf: { j: job, ...f }, ...(f.who ? { who: f.who, noKin: 0 } : {}), choices: x.c.map((c) => ({ t: F(c.t), ...(c.sub ? { sub: F(c.sub) } : {}), eff: A.eff(c.e || {}), text: F(c.r) })) };
};
const ten = (job) => D.TEN_ON && (D.TEN_JOBS || []).includes(job), busy = (s) => s.age >= 39 && s.age < 43;
 
export function playScene(s, job, arg) {
  const A = ad()[job], J = box(s, job); if (!ten(job) || !A.mon || A.mon(s) < TEN.from || !(busy(s) ? TEN.busy : A.mon(s) >= TEN.old[0] ? TEN.old[1] : TEN.cal).includes(s.cal) || J.pl?.t === s.t || (s.stat?.scenes || 0) - (J.sc0 ?? 0) >= (A.cap?.(s) ?? JF.cap)) return null;
  const P = (J.pl ||= { n: 0, g: 0, t: -1, s: {} }), L = rows(job, "play").filter((x) => P.s[x.id] == null && A.ok(s, x)); if (!L.length) return null;
  const big = (r) => (r.ok === "y13" ? 0 : 1), x = L.sort((a, b) => big(a) - big(b) || hs(s, a.id) - hs(s, b.id))[0]; P.s[x.id] = s.t; P.t = s.t; return playMk(s, job, x, arg, P.g);
}
const playMk = (s, job, x, arg, g) => { const sc = mk(s, job, x, { k: "play", id: x.id, ...ad()[job].pin(s, arg, x) }); const P = peek(s, job)?.pl, tip = txt(job).playT?.tip; if (g < TEN.see && tip && !(P && P.n - P.g >= 1)) sc.text += `\n\n${tip}`;   else if ((g >= TEN.see || tip) && x.h) sc.text += `\n\n눈에 걸리는 말: ${ad()[job].fill(s, x.h, sc.jf).replace(/([가-힣])$/, "$1.")}`; return sc; };
export const playOf = (s, job) => { const P = peek(s, job)?.pl; return ten(job) && P?.n ? { ...P, name: txt(job).playT?.n || "" } : null; };
 
const fallOf = (s, job) => { const L = rows(job, "fall"), id = peek(s, job)?.fl?.id; return L.length < 2 ? L[0] : L.find((x) => x.id === id) || L.find((x) => ad()[job].ok(s, x)) || (id ? L[0] : null);   };  
export const fallNow = (s, job) => { const f = peek(s, job)?.fl, x = f && fallOf(s, job); if (!x || !ten(job) || !f.st  ) return null; return s.t <= f.t + f.m ? { bad: 1, t: ad()[job].fill(s, x.flaw, { it: f.it }), left: Math.min(f.m, f.t + f.m - s.t + 1) } : f.st === 3 && s.t < (f.u ?? -1) ? { bad: 0, t: ad()[job].fill(s, x.up, { it: f.it }), left: f.u - s.t } : null; };
export const fallX = (s, job, c = TEN.cut) => { const f = fallNow(s, job); return !f ? 1 : f.bad ? 1 - c : 1 + TEN.gain; };  
function fallMonth(s, job, notes, scenes, n0) {
  const x = fallOf(s, job), A = ad()[job]; if (!ten(job) || !x || !A.mon) return false; const J = box(s, job), f = J.fl;
  if (!f) { const m = A.mon(s); if (m < TEN.fall[0] + Math.floor(hs(s, "fall") * TEN.fall[1]) || m > 200 || busy(s) || (s.age === 38 && s.cal > 4) || s.age > 47 || scenes.length > n0 || (A.fallIf && !A.fallIf(s, J))) return false; J.fl = { t: s.t, i: 0, m: 6, st: 0, id: x.id, ...(A.fallIt ? { it: A.fallIt(s, J) } : {}) }; scenes.push(mk(s, job, x, { k: "fall", id: x.id, ...A.pin(s, null, x) })); return true; }
  if (!f.st) { if (s.t - f.t > 12) J.fl = null;   return false; }
  const w = fallNow(s, job); if (w && f.t < s.t && A.fallCash !== 0) A.fallCash?.(s, w.bad ? -TEN.cut : TEN.gain, w, x, notes);
  if (f.st < 2 && s.t - f.t >= 3 && scenes.length <= n0) { f.st = 2; scenes.push(mk(s, job, x.mid, { k: "fmid", id: x.id, ...A.pin(s, null, x) })); return true; }
  if (f.st < 3 && s.t - f.t >= Math.max(f.m + 1, 10)  ) { f.st = 3; f.u = s.t + 1 + TEN.year; const b = x.back; scenes.push(mk(s, job, { ...b, x: b.xv?.[f.i] || b.x }, { k: "fback", id: x.id, ...A.pin(s, null, x) })); return true; }
  return false;
}
export function firstScene(s, job, arg) {
  const pl = playScene(s, job, arg); if (pl) return pl;
  const A = ad()[job], J = box(s, job); if ((s.stat?.scenes || 0) - (J.sc0 ?? 0) < (A.cap?.(s) ?? JF.cap)) { const q = L3.big(s, job, J); if (q) return q; }
  if (!A.firstIn(s, J) || (s.stat?.scenes || 0) - (J.sc0 ?? 0) >= (A.cap?.(s) ?? JF.cap)) return null;
  const L = rows(job, "first").filter((x) => J.f[x.id] == null && (!x.cal || x.cal.includes(s.cal)) && A.ok(s, x)); if (!L.length) return null;
  const x = L.sort((a, b) => (b.cal ? 1 : 0) - (a.cal ? 1 : 0) || hs(s, a.id) - hs(s, b.id))[0]; J.f[x.id] = s.t; const p = A.pin(s, arg, x); if (A.keepW && p.w) (J.fw ||= {})[x.id] = p.w;  
  return mk(s, job, x, { k: "first", id: x.id, ...p });
}

 
const wOf = (J, of) => (J.fw?.[of] ? { w: J.fw[of] } : {});
export function month(s, job, notes, scenes, n0 = 0) {  
  if (!on() || !ad()[job] || !s.sj?.active?.includes(job)) return; const A = ad()[job], J = box(s, job), fl = fallMonth(s, job, notes, scenes, n0)  ; const l3 = L3.month(s, job, J, notes, scenes, n0);
  if (J.iv && s.t - J.iv.t >= (invT(job).ans ? 0 : 1)  ) { const x = rows(job, "inv").find((y) => y.of === J.iv.of), of = J.iv.of, a = J.iv.t; J.iv = null; const fx = first(job, of); if (x && fx && A.fits(s, fx)) { J.b["iv_" + of] = s.t; J.bt = s.t; const y = J.p[of] === x.g ? x.got : x.miss, sc = mk(s, job, { ...y, c: y.cs }, { k: "visit", id: "iv_" + of, of, iv: 1, ...A.pin(s, null, fx), ...wOf(J, of) }), h = invT(job).ans; sc.now = 1;   if (h) sc.text = `${h} ${sc.text}`; scenes.push(sc); return; } }  
  if (l3 || fl) return;
  if (scenes.length > n0 || !A.backIn(s, J, nextCal(s)) || s.t - (J.bt ?? -99) < Math.max(A.backGap?.(s) ?? JF.backGap, s.t >= JF.late ? JF.backLate : 0)) return;
  const C = [...A.backs(s, J), ...guests(s, job, J)]; if (!C.length) return;
  const v = (c) => (J.bk[c.k] ?? -50) + hs(s, "bk" + c.id) * 5 - (c.til ? 6 : 0)  ;  
  const c = C.sort((a, b) => v(a) - v(b))[0]; J.b[c.id] = s.t; J.bk[c.k] = s.t; J.bt = s.t;
  scenes.push(mk(s, job, c.x, { k: "back", id: c.id, ...c.f }));
}
function guests(s, job, J) { const fx = (x) => rows(job, "first").find((y) => y.id === x.of);    
  return rows(job, "back").filter((x) => J.p[x.of] != null && J.b["b_" + x.of] == null && s.t - (J.f[x.of] ?? s.t) >= (x.after || 18) && s.t - (J.f[x.of] ?? s.t) <= (x.til || 999)   && ad()[job].ok(s, x) && ad()[job].fits(s, fx(x))).map((x) => { const y = J.p[x.of] === x.g ? x.got : x.miss; return y ? { k: "guest", id: "b_" + x.of, x: { t: x.t, bg: x.bg, ...y }, til: x.til, f: { of: x.of, ...ad()[job].pin(s, null, fx(x)), ...wOf(J, x.of) } } : null; }).filter(Boolean);
}
 
const first = (job, id) => rows(job, "first").find((y) => y.id === id);
export function invL(s, job, any) {  
  const A = ad()[job]; if (!on() || !A?.invIn || !s.sj?.active?.includes(job)) return []; const J = box(s, job); if (!any && (J.iv || s.t - (J.it ?? -99) < (s.t >= JF.late ? JF.invLate : 5) || !A.invIn(s))) return [];
  const L = rows(job, "inv").filter((x) => J.f[x.of] != null && s.t - J.f[x.of] >= 18 && s.t - J.f[x.of] <= (x.til || 999) && J.b["iv_" + x.of] == null && first(job, x.of) && A.ok(s, x) && A.fits(s, first(job, x.of)));
  return L.length < 3 ? []   : L.sort((a, b) => hs(s, `iv${s.year}${a.of}`) - hs(s, `iv${s.year}${b.of}`)).slice(0, 3);
}
 
const jobAct = (id) => { const m = /^([a-z]+_)(odd|inv)$/.exec(id); if (!m) return null; const j = Object.keys(ad()).find((k) => ad()[k].pre === m[1]); return j ? [j, m[2]] : null; };
export const isAct = (id) => /^[a-z]+_(odd|inv)$/.test(id);  
export const canDo = (s, id) => { const x = jobAct(id); return !x || !on() ? "지금은 할 수 없는 일이에요" : x[1] === "odd" ? (odd(s, x[0]) ? null : "이번 달에는 없는 일이에요") : invL(s, x[0]).length ? null : "지금은 부를 때가 아니에요"; };
export const doAct = (s, id) => { const [j, k] = jobAct(id); return k === "odd" ? { lines: [], msg: oddMsg(s, j) } : { lines: [], msg: invT(j).msg, scene: invScene(s, j) }; };
export const invId = (job) => ad()[job]?.pre + "inv";
export const invT = (job) => ({ title: "초대장 한 통", card: "옛 손님", line: "빈방 이틀을 비워 두고 한 사람을 부른다.", btn: "초대장 한 통 쓰기", msg: "편지지를 꺼냈다.", sent: "우체통이 한 번 삼키고 조용하다.", out: "초대장을 부쳤다", ...(txt(job).invT || {}) });
const INV = ["서랍에서 지난 방명록이 나왔다. 이름마다 그날 밤이 하나씩 붙어 있다. 편지지는 한 장 남았다.", "우체국에서 우표를 한 장만 팔았다. 누구한테 쓸지 줄을 서는 동안 세 사람이 떠올랐다.", "빈방 이틀을 비워 뒀다. 이번에는 문의를 기다리지 않고 내가 부른다. 부를 사람은 하나다.", "수건을 개다가 옛날 손님 생각이 났다. 하나가 떠오르니 둘이 따라왔다. 봉투는 하나다."];
const leadOf = (s, job, n) => { const L = invT(job).lead || INV; return L[(n + (L.length > 4 ? Math.floor(hs(s, "il" + job) * L.length) : 0)) % L.length]; };  
export function invScene(s, job, any) {
  const A = ad()[job], J = box(s, job), L = invL(s, job, any); if (!L.length) return null; const n = Object.keys(J.b).filter((k) => k.startsWith("iv_")).length;
  return { kind: "event", tag: A.tag, title: invT(job).title, text: A.fill(s, leadOf(s, job, n)), bg: A.bg, view: A.bg, id: "jf_inv", rpN: (invT(job).lead || INV).length  , onChoose: "jf", stem: "sj", pace: "keep", _nofold: true, noKin: 1, noLead: true, jf: { j: job, k: "inv", id: "inv_" + L.map((x) => x.of).join("_"), L: L.map((x) => x.of) },
    choices: L.map((x) => ({ t: A.fill(s, (J.p[x.of] === x.g ? x.got : x.miss).c), sub: x.nm, eff: {}, text: `${invT(job).to?.includes("{이름}") ? invT(job).to.replace("{이름}", x.nm) : `${x.nm}에게 ${invT(job).to || "부쳤다."}`} ${x.sent   || invT(job).sentV?.[n % invT(job).sentV.length] || invT(job).sent}` })) };
}
 
export function choose(s, i, sc) {
  const f = sc?.jf, A = ad()[f?.j]; if (!A || !on()) return []; const J = box(s, f.j), X = src(s, f), out = [];
  if (f.k === "inv") { const of = f.L?.[i]; if (of) { J.iv = { of, t: s.t }; J.it = s.t; } const o = invT(f.j).out; return [Array.isArray(o) ? L45.oldest(s, "io_" + f.j, [...o, ...(f.j === "webnovel" ? GEN.L45?.res?._note || [] : f.j === "pr" ? GEN.L45?.res?._notepr || [] : [])]) : o]; }
  if (f.k === "first") J.p[f.id] = i;
  if (f.k === "fall" && J.fl) { J.fl.i = i; J.fl.m = X?.c?.[i]?.m || 6; J.fl.st = 1; if (s.t - J.fl.t > 1) J.fl.t = s.t - 1;   out.push(`${X.flaw} · ${J.fl.m}달`); }
  if (f.k === "fback") out.push(`${X?.up || "좋은 소문"} · 한 해 동안`);
  if (f.k === "play") { const P = (J.pl ||= { n: 0, g: 0, t: s.t, s: {} }), T = txt(f.j).playT || {}, c = X?.c?.[i], k = c?.k ?? 1, e = { ...(c?.e || {}) }; P.n++; if (k === 2) { if (P.g >= TEN.wide) for (const q of Object.keys(e)) if (typeof e[q] === "number" && e[q] > 0) e[q] = q === "star" ? Math.round(e[q] * TEN.up * 100) / 100 : Math.round(e[q] * TEN.up); P.g++; }
    out.push(k === 2 ? `${T.got || "맞혔다"} (${P.g}번째)` : k === 1 ? T.so || "그럭저럭" : T.no || "어긋났다"); if (k === 2 && P.g === TEN.see) out.push(T.lv1 || "이제 실마리가 보인다"); if (k === 2 && P.g === TEN.wide) out.push(T.lv2 || "눈이 더 트였다"); out.push(...A.give(s, e, f.u, f, true)); return money(out); }
  if (f.k.startsWith("x_")) { const g = A.give(s, X?.c?.[i]?.e || {}, f.u, f, true); L3.pick(s, i, f, J, out); return money([...out, ...g]); }  
  out.push(...A.give(s, X?.c?.[i]?.e || {}, f.u, f, true)); return money(out);  
}
const money = (out) => out.map((x) => (typeof x === "string" ? x.replace(/^돈 −/, "이번 일로 돈 −") : x));
function src(s, f) {  
  if (f.k.startsWith("x_")) return L3.src(s, f);
  if (f.k === "play") return rows(f.j, "play").find((x) => x.id === f.id); if (f.k === "fall") return fallOf(s, f.j); if (f.k === "fmid") return fallOf(s, f.j)?.mid; if (f.k === "fback") return { ...fallOf(s, f.j)?.back, up: fallOf(s, f.j)?.up };
  if (f.k === "first") return rows(f.j, "first").find((x) => x.id === f.id);
  if (f.iv) { const x = rows(f.j, "inv").find((y) => y.of === f.of); return x ? { c: (box(s, f.j).p[f.of] === x.g ? x.got : x.miss).cs } : null; }
  if (f.of) { const x = rows(f.j, "back").find((y) => y.of === f.of); return x && (box(s, f.j).p[f.of] === x.g ? x.got : x.miss); }
  return ad()[f.j].back?.(s, f) || null;
}
 
export const stale = (s, sc) => { const f = sc?.jf; return !!f && (!on() || !s.sj?.active?.includes(f.j) || (!(f.iv && invT(f.j).ans)   && !!ad()[f.j]?.stale?.(s, f)) || L3.stale(s, f)); };
 
export function demo(s, job, k, id, miss) {
  const A = ad()[job], J = box(s, job);
  if (k === "play") { const x = rows(job, "play").find((y) => y.id === id) || rows(job, "play")[0]; if (!x) return null; J.pl = { n: 6, g: miss ? 2 : 5, t: s.t, s: {} }; return playMk(s, job, x, null, J.pl.g); }
  if (/^f(all|mid|back)$/.test(k)) { const x = fallOf(s, job); if (!x) return null; const i = +id || 0; J.fl = { id: x.id, ...(A.fallIt ? { it: A.fallIt(s, J) } : {}), t: s.t - (k === "fall" ? 0 : k === "fmid" ? 3 : 10), i, m: x.c[i].m, st: k === "fall" ? 0 : k === "fmid" ? 2 : 3, u: k === "fback" ? s.t + 13 : undefined }; return mk(s, job, k === "fall" ? x : k === "fmid" ? x.mid : { ...x.back, x: x.back.xv[i] }, { k, id: x.id, ...A.pin(s, null, x) }); }
  if (k === "first") { const x = rows(job, "first").find((y) => y.id === id) || rows(job, "first")[0]; return x ? mk(s, job, x, { k, id: x.id, ...A.pin(s, null) }) : null; }
  if (k === "back") { const x = rows(job, "back").find((y) => y.of === id) || rows(job, "back")[0]; if (!x) return null; J.p[x.of] = miss ? (x.g + 1) % 3 : x.g; J.f[x.of] = s.t - 24; return mk(s, job, { t: x.t, bg: x.bg, ...(miss ? x.miss : x.got) }, { k, id: "b_" + x.of, of: x.of, ...A.pin(s, null) }); }
  if (k === "inv" || k === "visit") { const I = rows(job, "inv"); if (!I.length) return null; const x = I.find((y) => y.of === id) || I[0]; for (const y of k === "inv" ? [x, ...I.filter((z) => z !== x).slice(0, 2)] : [x]) { J.f[y.of] = s.t - 40; J.p[y.of] = miss ? (y.g + 1) % 3 : y.g; }
    if (k === "inv") { return invScene(s, job, true); } const q = miss ? x.miss : x.got; return mk(s, job, { ...q, c: q.cs }, { k: "visit", id: "iv_" + x.of, of: x.of, iv: 1, ...A.pin(s, null, first(job, x.of)) }); }
  const c = A.demo?.(s, J, k, id); return c ? mk(s, job, c.x, { k: "back", id: c.id, ...c.f }) : null;
}
