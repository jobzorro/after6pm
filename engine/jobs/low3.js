 
 
 
 
 
 
 
import * as D from "../defs.js"; import * as GEN from "../../gen/data.js"; import * as JF from "../jobfun.js";
import { jo, addMoney, won } from "../core.js";
export const L3 = { hire: [3, 10], hireFrom: 156, mine: [2, 5, 10], mineFrom: 84, room: [2, 5, 8, 12], roomOld: [4, 8, 12], busy: [5, 10], old: 156, grow: 60  , see: 4,
  win: [{ m: 24, e: { hp: -8 } }, { m: 10, e: { rev: 5, mental: -3 } }, { m: 13, e: { lead: 4 } }],  
  lose: [{ back: 0.5, e: { hp: -10 } }, { back: 0.25, e: { cash: -25, rev: 4 } }, { back: 0.75, e: { mental: -8 } }]  ,
  fit: [{ trust: 4, star: 0.03, hp: -3 }, { trust: -1, mental: -1 }, { trust: -3, mental: -3 }, { trust: -4, mental: -4 }]   };
if (typeof process !== "undefined" && process.env?.L3X) Object.assign(L3, JSON.parse(process.env.L3X));
export const on = (job) => JF.on() && (D.LOW3_JOBS || []).includes(job) && (D.JF_JOBS || []).includes(job);
const T = (k) => GEN.LOW3?.[k] || {}, pi = (s) => s.pi || 1, O = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
const busy = (s) => s.age >= 39 && s.age < 43, deep = (x, f) => (typeof x === "string" ? f(x) : Array.isArray(x) ? x.map((y) => deep(y, f)) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v, f)])) : x);
const put = (x, W) => deep(x, (t) => t.replace(/\{(물건|별명|선반|처음|아이)(?::([^/{}]+)\/([^{}]+))?\}/g, (m, k, a, b) => (W[k] == null ? m : a ? jo(W[k], a, b) : W[k])));
const fresh = (s, L, seen, key) => L.filter((x) => seen[x.id] == null).sort((a, b) => JF.hs(s, key + a.id) - JF.hs(s, key + b.id))[0] || null;
const withSub = (sub, tx) => [sub, tx].filter(Boolean).join(" · ");

 
const hi = (J) => { const h = (J.hi = O(J.hi)); h.n ||= 0; h.g ||= 0; h.s = O(h.s); h.b = O(h.b); h.due = Array.isArray(h.due) ? h.due : []; return h; };
const TW = (w) => T("cs_thaw")[w ? "win" : "lose"] || [];
function thawX(s, f) { const w = f.w, x = TW(w)[f.n % 3]; if (!x) return null; return { ...x, c: x.c.map((c, i) => { const v = L3[w ? "win" : "lose"][i]; return { ...c, sub: withSub(c.sub, w ? `한 해 동안 달마다 ${won(Math.round(v.m * pi(s)))}` : ""), e: v.e }; }) }; }
export function thaw(s, hurt, note) {  
  if (!on("cs")) return null; const J = JF.box(s, "cs"), f = { k: "x_thaw", id: "thaw" + (J.thN || 0), w: hurt ? 0 : 1, n: J.thN || 0 }, x = thawX(s, f); if (!x) return null; J.thN = f.n + 1; return { ...JF.mk(s, "cs", x, { ...f, note: note.filter(Boolean) }), pace: "keep" };
}
const cs = {
  big(s, J) {
    if (JF.mon(s, "cs") < L3.hireFrom || !L3.hire.includes(s.cal)) return null; const h = hi(J); if (h.t === s.t) return null;
    const B = (T("cs_hire").big || []).find((b) => h.n >= b.at && !h.b[b.at]); if (B) { h.b[B.at] = 1; h.t = s.t; return [B, { k: "x_hbig", id: "hb" + B.at, at: B.at }]; }
    const L = T("cs_hire").one || [], x = h.n === 0 && !Object.keys(h.s).length ? L[0] : fresh(s, L, h.s, "hi"); if (!x) return null; h.s[x.id] = s.t; h.t = s.t; return [x, { k: "x_hire", id: x.id }];
  },
  month(s, J, notes, scenes, n0) {
    const t = J.th; if (t?.w && s.t > t.t && s.t <= t.t + 12) { const v = Math.round(L3.win[t.i].m * pi(s)); s.cash += v; addMoney(s, "inc", "컨설팅", v); s.luckY = (s.luckY || 0) + v; notes.push(`컨설팅: 학교 특강 +${won(v)}${s.t === t.t + 12 ? "(이번 달로 계약이 끝났어요)" : ""}`); }
    if (scenes.length > n0) return null;
    if (t && !t.d && s.t - t.t >= 5) { t.d = 1; const x = TW(t.w)[t.n % 3]?.c[t.i]?.l; if (x && s.t - t.t < 14) return [x, { k: "x_thl", id: "thl" + t.n, w: t.w, n: t.n, i: t.i }]; }
    const h = J.hi; if (h?.due?.length && s.t - h.due[0].t >= 5) { const q = h.due.shift(), x = (T("cs_hire").one || []).find((y) => y.id === q.id)?.c[q.i]; if (x?.l) return [x.l, { k: "x_hl", id: q.id, i: q.i }]; }
    return null;
  },
  src(s, f) {
    if (f.k === "x_thaw") return thawX(s, f); if (f.k === "x_thl") return TW(f.w)[f.n % 3]?.c[f.i]?.l; if (f.k === "x_hbig") return T("cs_hire").big.find((b) => b.at === f.at);
    const x = T("cs_hire").one.find((y) => y.id === f.id); return f.k === "x_hl" ? x?.c[f.i]?.l : x;
  },
  pick(s, i, f, J, out) {
    if (f.k === "x_thaw") { const v = L3[f.w ? "win" : "lose"][i]; J.th = { t: s.t, i, w: f.w, n: f.n }; if (f.w) out.push(`학교 특강 한 해 · 달마다 ${won(Math.round(v.m * pi(s)))}`); else { const cd = s.cs?.cold; if (cd) cd.pp = (cd.pp || 0) + Math.max(3, (cd.base || 0) * 0.5) * v.back; out.push(v.back >= 0.7 ? "끊긴 문의가 금방 돌아온다" : v.back >= 0.4 ? "끊긴 문의가 조금씩 돌아온다" : "끊긴 문의가 천천히 돌아온다"); } out.push(...(f.note || [])); }
    if (f.k === "x_hire") { const h = hi(J), c = this.src(s, f).c[i]; h.n++; if (c.k === 2) h.g++; h.due.push({ id: f.id, i, t: s.t }); out.push(`내가 보낸 사람 ${h.n}명`); }
  },
  rows: (s, J) => { const h = J.hi, t = J.th, o = []; if (t?.w && s.t <= t.t + 12) o.push(["학교 특강", `${Math.min(12, t.t + 13 - s.t)}달 남음`]); if (h?.n) o.push(["거꾸로 상담", `내가 보낸 사람 ${h.n}명${h.due?.length ? " · 마지막 사람의 소식을 기다린다" : ""}`]); return o; },
};
 
const my = (J) => { const m = (J.my = O(J.my)); m.it = O(m.it); m.s = O(m.s); m.o = Array.isArray(m.o) ? m.o : []; m.k ||= 0; return m; };
const ITEMS = () => T("myitem").items || [], itOf = (id) => ITEMS().find((x) => x.id === id);
const bestIt = (s, m) => m.o.slice().sort((a, b) => (m.it[b]?.v || 0) - (m.it[a]?.v || 0) || m.o.indexOf(a) - m.o.indexOf(b))[0];
const words = (s, m, id) => { const b = itOf(id ?? bestIt(s, m)), a = m.it[b?.id], f = itOf(m.o[0]); return { 물건: b?.n || "도마", 별명: a?.nm?.[a.nm.length - 1] || "", 선반: m.sh || "선반", 처음: f?.n || "도마" }; };
export const itemName = (s, J) => { const m = J.my; return m?.o?.length ? itOf(bestIt(s, m))?.n || null : null; };
const stage = (x, a) => (!a ? { ...x.m, ver: 1 } : { ...x.v[a.v - 1], x: `${a.n || ""}\n\n${x.v[a.v - 1].x}`.trim(), ver: a.v + 1 });
const buying = {
  big(s, J) {
    if ((s.buying?.mode || 0) < 2 || JF.mon(s, "buying") < L3.mineFrom || !(busy(s) ? L3.busy : L3.mine).includes(s.cal)) return null; const m = my(J); if (m.t === s.t) return null;
    const M = T("myitem"), old = JF.mon(s, "buying") >= L3.old, go = (x, f) => { m.t = s.t; m.k++; return [x, f]; };
    if (old && !m.sh && m.o.length >= 2 && M.shelf) return go(M.shelf, { k: "x_shelf", id: "shelf" });
    const S = old && m.sh ? fresh(s, M.s || [], m.s, "sh") : null, open = m.o.filter((id) => (m.it[id]?.v || 0) < 4), nx = m.o.length ? ITEMS().filter((x) => !m.it[x.id]).sort((a, b) => JF.hs(s, "it" + a.id) - JF.hs(s, "it" + b.id))[0] : ITEMS()[0];
    if (S && (m.k % 2 || (!open.length && !nx))) { m.s[S.id] = s.t; return go(put(S, words(s, m)), { k: "x_story", id: S.id, w0: words(s, m) }); }
    const fresh1 = nx && (!open.length || (open.length < 2 && m.it[m.o[0]].v >= 2)), id = fresh1 ? nx.id : open.sort((a, b) => m.it[a].t - m.it[b].t)[0]; if (!id) return null;
    const x = itOf(id), a = m.it[id], st = stage(x, a); return go(st, { k: "x_item", id, v: a?.v || 0, ver: st.ver });
  },
  src(s, f, J) { const M = T("myitem"); if (f.k === "x_shelf") return M.shelf; if (f.k === "x_story") return put(M.s.find((y) => y.id === f.id), f.w0 || {}); const x = itOf(f.id); return f.v ? x?.v[f.v - 1] : x?.m; },
  pick(s, i, f, J, out) {
    const m = my(J), c = this.src(s, f, J)?.c?.[i]; if (!c) return;
    if (f.k === "x_shelf") { m.sh = c.nm; out.push(`선반 이름: ${c.nm}`); }
    if (f.k === "x_item") { const a = (m.it[f.id] ||= { v: 0, nm: [] }); if (!m.o.includes(f.id)) m.o.push(f.id); a.v = f.v + 1; a.nm.push(c.nm); a.n = c.n; a.t = s.t; out.push(`${itOf(f.id).n} ${a.v}호: ${c.nm}`); }
  },
  deco(sc, x, f) { if (f.k === "x_item") { sc.title = `${itOf(f.id).n} ${f.ver}호`; if (x.L) { sc.letters = x.L.map((l) => ({ l: l.x, nm: l.f })); delete sc.view;   } } return sc; },
  rows: (s, J) => { const m = J.my; const z = (m?.o || []).map((id) => m.it[id]).filter((a) => a.v >= 4 && a.n && s.t > a.t).sort((a, b) => b.t - a.t)[0];   return m?.o?.length ? [[m.sh || "내 물건", z?.n || "", m.o.map((id) => { const a = m.it[id]; return [`${itOf(id)?.n || ""} ${a.v}호`, a.nm[a.nm.length - 1]]; })]] : []; },
};
 
export const splits = (k) => { const n = k.length, m = Math.floor(n / 2), out = []; const go = (i, a) => { if (a.length === m) { if (n % 2 || a.includes(0)) out.push(a.slice()); return; } for (let j = i; j < n; j++) go(j + 1, [...a, j]); }; go(0, []); return out.map((a) => [a.map((i) => k[i]), k.filter((_, i) => !a.includes(i))]); };
const rmB = (J) => { const r = (J.rm = O(J.rm)); r.n ||= 0; r.g ||= 0; r.s = O(r.s); r.c = O(r.c); return r; };
const kid = (id) => T("petroom").cast?.[id] || { n: id }, nurs = (s) => !!(s.petsit?.g?.reg && s.petsit?.g?.place && s.petsit?.g?.staff && (s.petsit?.staff || 0) > 0 || (s.petsit?.mem || 0) > 0);
export const room = (id) => [...(T("petroom").y || []), ...(T("petroom").o || [])].find((x) => x.id === id);
const clash = (p, [A]) => p.bad.filter((b) => A.includes(b[0]) === A.includes(b[1]));
function roomX(p, hint) {
  const nm = (L) => L.map((k) => kid(k).n).join(" · ");
  return { t: p.t, x: p.x + (hint ? `\n\n눈에 걸리는 둘: ${jo(kid(p.bad[0][0]).n, "과", "와")} ${kid(p.bad[0][1]).n}.` : ""), c: splits(p.kids).map((q) => { const b = clash(p, q); return { t: `${nm(q[0])} / ${nm(q[1])}`, r: b.length ? b.slice(0, 2).map((z) => z[2]).join("\n\n") : p.best, e: L3.fit[Math.min(3, b.length)], n: b.length }; }) };
}
const petsit = {
  month(s, J) { if (nurs(s)) rmB(J).t0 ??= s.t; return null; },
  big(s, J) {
    if (!nurs(s)) return null; const r0 = rmB(J); r0.t0 ??= s.t; const old = JF.mon(s, "petsit") >= L3.old && s.t - r0.t0 >= L3.grow; if (!(busy(s) ? L3.busy : old ? L3.roomOld : L3.room).includes(s.cal)) return null; const r = rmB(J), P = T("petroom"); if (r.t === s.t) return null;
    if (old && !r.nm && r.n >= 3 && P.turn) { r.t = s.t; return [P.turn, { k: "x_turn", id: "turn" }]; }
    const late = old && r.nm, lead = (L, n) => L.slice(0, n).find((x) => r.s[x.id] == null);  
    const p = late ? ((L) => lead(L, 1) || (s.age >= 48 && r.s[L[L.length - 1]?.id] == null ? L[L.length - 1] : null) || fresh(s, L.slice(0, -1), r.s, "ro"))(P.o || []) : ((L) => { const a = lead(L, 4); if (a) return a; const q = L.filter((x) => x.kids.length === 4 && r.s[x.id] == null); return r.n < 8 && q.length ? fresh(s, q, r.s, "ry") : fresh(s, L, r.s, "ry"); })(P.y || []); if (!p) return null;
    r.s[p.id] = s.t; r.t = s.t; return [roomX(p, r.g >= L3.see), { k: "x_room", id: p.id, old: late ? 1 : 0 }];
  },
  src(s, f) { const P = T("petroom"); if (f.k === "x_turn") return P.turn; if (f.k === "x_call") return put(P.call.find((y) => y.id === f.id), { 아이: kid(f.a).n }); return roomX(room(f.id)); },
  pick(s, i, f, J, out) {
    const r = rmB(J);
    if (f.k === "x_turn") { const c = T("petroom").turn.c[i]; r.nm = c.nm; out.push(`새 반 이름: ${c.nm}`); }
    if (f.k === "x_room") { const p = room(f.id), q = splits(p.kids)[i], b = clash(p, q); r.n++; if (!b.length) { r.g++; out.push(`두 방이 조용했다 (${r.g}번째)`); if (r.g === L3.see) out.push("이제 부딪칠 둘이 먼저 보인다"); } else out.push(`${b.length === 1 ? "한" : b.length === 2 ? "두" : "세"} 쌍이 부딪쳤다`);
      if (b.length > 1) { const a = b[0][0], L = (T("petroom").call || []).filter((y) => !(f.old && a === "ibul" && (y.id === "k03" || y.id === "k04")))  , c = fresh(s, L, r.c, "ca")  ; if (c) { r.c[c.id] = s.t; const g = { k: "x_call", id: c.id, a }; s.sceneQ.unshift(JF.mk(s, "petsit", this.src(s, g), g)); } } }
  },
  deco(sc, x, f) { if (f.k === "x_room") { const p = room(f.id); delete sc.view;   sc.rooms = { kids: p.kids.map((k) => ({ id: k, n: kid(k).n, k: kid(k).k, on: p.on[k] || (f.old ? kid(k).od : kid(k).yg) })), cb: splits(p.kids).map((q) => q[0]) }; } return sc; },
  rows: (s, J) => { const r = J.rm; return r?.n ? [[r.nm || "방 나누기", `${r.n}번 가운데 ${r.g}번 조용했다`]] : []; },
  stale: (s, f) => (f.k === "x_room" || f.k === "x_turn") && !nurs(s),
};
const P = { cs, buying, petsit };
 
export function big(s, job, J) { if (!on(job)) return null; const q = P[job]?.big(s, J); return q ? mk(s, job, q) : null; }
export function month(s, job, J, notes, scenes, n0) { if (!on(job)) return false; const q = P[job]?.month?.(s, J, notes, scenes, n0); if (!q) return false; scenes.push(mk(s, job, q)); return true; }
function mk(s, job, [x, f]) { const sc = JF.mk(s, job, x, f); return P[job].deco?.(sc, x, f) || sc; }
export const src = (s, f) => P[f.j]?.src(s, f, JF.box(s, f.j)) || null;
export const pick = (s, i, f, J, out) => P[f.j]?.pick(s, i, f, J, out);
export const rows = (s, job) => { const J = s.jf?.[job]; try { return on(job) && J && s.sj?.active?.includes(job) ? P[job]?.rows(s, J) || [] : []; } catch (e) { return []; } };
export const stale = (s, f) => !!f?.k?.startsWith?.("x_") && (!on(f.j) || !!P[f.j]?.stale?.(s, f));
 
export function demo(s, job, k, id) {
  const J = JF.box(s, job), m = my(J), go = (x, f) => mk(s, job, [x, f]);
  if (k === "hire") { const x = T("cs_hire").one.find((y) => y.id === id) || T("cs_hire").one[0]; return go(x, { k: "x_hire", id: x.id }); }
  if (k === "hl") { const x = T("cs_hire").one.find((y) => y.id === id) || T("cs_hire").one[0]; return go(x.c[0].l, { k: "x_hl", id: x.id, i: 0 }); }
  if (k === "thaw" || k === "thawlose") return thaw(s, k === "thawlose", []);
  if (k === "item" || k === "item2") { const x = itOf(id) || ITEMS()[0]; if (k === "item2") { m.o = [x.id]; m.it[x.id] = { v: 1, nm: [x.m.c[0].nm], n: x.m.c[0].n, t: s.t - 4 }; } const st = stage(x, m.it[x.id]); return go(st, { k: "x_item", id: x.id, v: m.it[x.id]?.v || 0, ver: st.ver }); }
  if (k === "shelf" || k === "story") { ITEMS().slice(0, 4).forEach((x, i) => { if (!m.o.includes(x.id)) m.o.push(x.id); m.it[x.id] = { v: 4 - i, nm: [x.m.c[i % 3].nm, ...x.v.slice(0, 3 - i).map((v) => v.c[i % 3].nm)], n: "", t: s.t }; }); if (k === "shelf") return go(T("myitem").shelf, { k: "x_shelf", id: "shelf" }); m.sh = T("myitem").shelf.c[0].nm; const S = T("myitem").s.find((y) => y.id === id) || T("myitem").s[0], w0 = words(s, m); return go(put(S, w0), { k: "x_story", id: S.id, w0 }); }
  const PR = T("petroom"), r = rmB(J);
  if (k === "room" || k === "roomold") { const p = room(id) || PR[k === "room" ? "y" : "o"][0], old = PR.o.includes(p) ? 1 : 0; return go(roomX(p), { k: "x_room", id: p.id, old }); }
  if (k === "turn") return go(PR.turn, { k: "x_turn", id: "turn" }); if (k === "call") { const c = PR.call.find((y) => y.id === id) || PR.call[0], f = { k: "x_call", id: c.id, a: Object.keys(PR.cast)[0] }; r.n ||= 1; return go(petsit.src(s, { ...f }), f); }
  return null;
}
