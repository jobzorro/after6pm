 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 

export const newState = () => ({ c1: null, c2: null, got: {}, sp: 0 });

 
const IDX = new WeakMap();  
export function find(def, id) {
  if (id === "@x") return def.extra ? { node: { id: "@x", ...def.extra }, tier: "x", line: [], i: 0 } : null;  
  let M = IDX.get(def); if (!M) { M = {}; for (const x of all(def)) M[x.node.id] = find0(def, x.node.id); IDX.set(def, M); }
  return M[id] || null;
}
function find0(def, id) {
  const one = (L, tier, extra) => { const i = (L || []).findIndex((x) => x.id === id); return i >= 0 ? { node: L[i], tier, line: L, i, ...extra } : null; };
  let h = one(def.base, "base"); if (h) return h;
  for (const [k, g] of Object.entries(def.groups || {})) { h = one(g.nodes, "grp", { grp: k }); if (h) return h; }
  for (const [k, d] of Object.entries(def.dirs || {})) { h = one(d.s1, "s1", { dir: k }) || one(d.s2, "s2", { dir: k }); if (h) return h; }
  return null;
}
 
export function all(def) {
  const out = [];
  (def.base || []).forEach((node, i) => out.push({ node, tier: "base", i }));
  for (const [k, g] of Object.entries(def.groups || {})) g.nodes.forEach((node, i) => out.push({ node, tier: "grp", grp: k, i }));
  for (const [k, d] of Object.entries(def.dirs || {})) { d.s1.forEach((node, i) => out.push({ node, tier: "s1", dir: k, i })); (d.s2 || []).forEach((node, i) => out.push({ node, tier: "s2", dir: k, i })); }
  return out;
}
export const has = (st, id) => st?.got?.[id] === 1;
export const half = (st, id) => st?.got?.[id] === 0.5;
 
export const subUsed = (def, st) => Object.entries(def.dirs || {}).reduce((n, [k, d]) => n + (k === st?.c1?.d ? 0 : d.s1.filter((x) => has(st, x.id)).length), 0);

export function costOf(def, st, id) {
  const h = find(def, id); if (!h) return 99;
  if (h.tier === "x") return 1;
  if (half(st, id)) return def.cost.half;
  return def.cost[h.tier] ?? 1;
}
 
export function can(def, st, id, free) {
  const h = find(def, id); if (!h || !st) return { ok: false, why: "none" };
  if (h.tier === "x") return !lateFull(def, st) ? { ok: false, why: "order" } : (st.x || 0) >= (def.extra.max || 5) ? { ok: false, why: "got" } : free < 1 ? { ok: false, why: "pt" } : { ok: true };
  if (has(st, id)) return { ok: false, why: "got" };
   
  if (def.pairs && h.tier !== "base") {
    if (has(st, h.line[h.i ^ 1]?.id)) return { ok: false, why: "fork" };
    const b = h.i - (h.i % 2); if (b > 0 && !has(st, h.line[b - 2].id) && !has(st, h.line[b - 1].id)) return { ok: false, why: "order" };
  } else if (h.i > 0 && !has(st, h.line[h.i - 1].id)) return { ok: false, why: "order" };  
  if (h.tier === "grp") { const nd = def.groups[h.grp]?.need; if (nd && !st[nd]) return { ok: false, why: nd }; }  
  if (h.tier === "s1") {
    if (!st.c1) return { ok: false, why: "c1" };
    if (h.dir !== st.c1.d && subUsed(def, st) >= (def.sub || 0)) return { ok: false, why: "sub" };
  }
  if (h.tier === "s2") {
    if (!st.c2) return { ok: false, why: "c2" };
    if (h.dir !== st.c1?.d && !half(st, id)) return { ok: false, why: "sub" };  
  }
  if (costOf(def, st, id) > free) return { ok: false, why: "pt" };
  return { ok: true };
}
export function take(def, st, id, free) {
  const c = can(def, st, id, free); if (!c.ok) return c;
  if (id === "@x") { st.x = (st.x || 0) + 1; st.sp = (st.sp || 0) + 1; return { ok: true, cost: 1 }; }
  const cost = costOf(def, st, id); st.got[id] = 1; st.sp = (st.sp || 0) + cost;
  const h = find(def, id); if (h.tier === "s1" && st.c2) { const y = def.dirs[h.dir].s2?.[h.i]; if (y && !st.got[y.id]) st.got[y.id] = 0.5; }  
  return { ok: true, cost };
}
 
export function classUp1(def, st, d, t) { if (st.c1 || !def.dirs?.[d]) return false; st.c1 = { d, t }; return true; }
 
 
 
export function setDir(def, st, d) {
  if (!st?.c1 || st.c2 || !def.dirs?.[d] || st.c1.d === d) return null;
  const o = def.dirs[st.c1.d]; st.c1.d = d;
  const mine = o.s1.filter((x) => has(st, x.id)).length; let room = Math.max(0, (def.sub || 0) - (subUsed(def, st) - mine)); const back = [];
  for (const x of o.s1) if (has(st, x.id)) { if (room > 0) room--; else { delete st.got[x.id]; back.push(x.id); } }
  const refund = back.length * (def.cost.s1 ?? 1); st.sp = Math.max(0, (st.sp || 0) - refund);
  return { back, refund };
}
 
export function classUp2(def, st, t) {
  if (st.c2 || !st.c1) return []; st.c2 = { t }; const out = [];
  for (const d of Object.values(def.dirs || {})) d.s1.forEach((x, i) => { const y = d.s2?.[i]; if (y && has(st, x.id) && !st.got[y.id]) { st.got[y.id] = 0.5; out.push(y.id); } });
  return out;
}
 
export function fx(def, st, key) {
  if (!st?.got) return 0; let v = 0;
  for (const id in st.got) { if (st.got[id] !== 1) continue; const h = find(def, id); const x = h?.node.fx?.[key]; if (typeof x === "number") v += x; }
  if (st.x && typeof def.extra?.fx?.[key] === "number") v += st.x * def.extra.fx[key];
  return v;
}
 
export const open = (def, st, free) => all(def).filter((x) => can(def, st, x.node.id, free).ok).map((x) => x.node.id).concat(def.extra && can(def, st, "@x", free).ok ? ["@x"] : []);
 
export function botPick(def, st, free, subPref = []) {
  const ok = (id) => can(def, st, id, free).ok, D = def.dirs || {}, m = st.c1 ? D[st.c1.d] : null;
  const seq = [...(def.base || []), ...(m ? m.s1 : [])].map((x) => x.id);
  for (const id of seq) if (ok(id)) return id;
  for (const id of Object.keys(st.got || {})) if (half(st, id) && ok(id)) return id;
  for (const x of m?.s2 || []) if (ok(x.id)) return x.id;
  for (const g of Object.values(def.groups || {})) for (const x of g.nodes) if (ok(x.id)) return x.id;  
  for (const k of subPref) if (D[k] && k !== st.c1?.d) for (const x of D[k].s1) if (ok(x.id)) return x.id;
  if (def.extra && ok("@x")) return "@x";
  return null;
}
 
export function check(def, keys) {
  const P = [], ids = new Set(), K = keys ? new Set(keys) : null;
  for (const { node, tier } of all(def)) {
    if (!node.id || ids.has(node.id)) P.push(`칸 id 겹침·빈 값: ${node.id}`); ids.add(node.id);
    if (!node.n || !node.d) P.push(`이름·설명 없음: ${node.id}`);
    for (const k of Object.keys(node.fx || {})) { if (K && !K.has(k)) P.push(`엔진이 안 읽는 효과 키: ${node.id}.${k}`); if (typeof node.fx[k] !== "number") P.push(`효과 값이 숫자가 아님: ${node.id}.${k}`); }
    if (tier === "s2" && !node.fx) P.push(`2차판 칸 효과 없음: ${node.id}`);
  }
  for (const [k, d] of Object.entries(def.dirs || {})) {
    if (!d.n || !d.c1 || !d.c2) P.push(`방향 이름·직함 없음: ${k}`);
    if (d.s2 && d.s2.length !== d.s1.length) P.push(`1차판·2차판 칸 수가 다름: ${k}`);
    for (const L of [d.s1, d.s2 || []]) if (L.length && !L[L.length - 1].end) P.push(`끝칸 표시 없음: ${k}`);
    for (const L of [d.s1, d.s2 || []]) if (L.slice(0, -1).some((x) => x.end)) P.push(`끝칸이 줄 끝이 아님: ${k}`);
  }
  for (const [k, g] of Object.entries(def.groups || {})) if (g.need !== undefined && g.need !== "c1" && g.need !== "c2") P.push(`묶음 need 는 c1·c2 만: ${k}`);
  for (const k of ["base", "grp", "s1", "s2", "half"]) if (typeof def.cost?.[k] !== "number") P.push(`칸 값 없음: ${k}`);
  return P;
}
 
 
export const LATE = { age: 35, gap: 24, max: 40, ptMon: 12, start: 3 };
export const lateDue = (s, endT) => s.age >= LATE.max || (s.age >= LATE.age && endT !== undefined && s.t - endT >= LATE.gap);
 
export const latePts = (st, pt) => (st?.c1 ? LATE.start + (st.xp || 0)   + (st.c2 ? 1 : 0) + (pt || 0) + Math.floor((st.am || 0) / LATE.ptMon) : 0);
 
export const lateFull = (def, st) => !!(st?.c1 && st.c2) && !all(def).some((h) => (!h.dir || h.dir === st.c1.d) && !has(st, h.node.id) && can(def, st, h.node.id, 99).why !== "fork");
 
export const lateUp = (def, st) => !!st?.c1 && !st.c2 && def.dirs[st.c1.d].s1.slice(-2).some((x) => has(st, x.id));
