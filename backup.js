 
 
const en = (t) => { const b = new TextEncoder().encode(t); let o = ""; for (let i = 0; i < b.length; i += 8192) o += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(o); };
const de = (t) => new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)));
export const HEAD = "A62.";
export const pack = (save, meta) => HEAD + en(JSON.stringify({ v: 2, s: save || null, m: Array.isArray(meta?.fins) ? { ...meta, fins: meta.fins.map((x) => (typeof x?.cred === "string" ? { ...x, cred: credParse(x.cred) } : x)) } : meta || {} }));
 
export function credParse(h) {
  const un = (t) => String(t || "").replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, "&").trim();
  const one = (re) => un((re.exec(h) || [])[1]), subs = [...h.matchAll(/<div class="sub"[^>]*>([\s\S]*?)<\/div>/g)].map((x) => un(x[1])), secs = [];
  for (const p of h.split("<h3>").slice(1)) { const i = p.indexOf("</h3>"); secs.push([un(p.slice(0, i)), [...p.matchAll(/<div class="row"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/div>/g)].map((x) => [un(x[1]), un(x[2])])]); }
  return secs.length ? { k: subs[0] || "", who: one(/<div class="who">([\s\S]*?)<\/div>/), sub: subs[1] || "", ttl: subs[2] || "", secs, last: one(/<div class="last">([\s\S]*?)<\/div>/) } : null;
}
export function unpack(code) {  
  const t = String(code || "").replace(/\s+/g, "");
  try {
    if (!t.startsWith(HEAD)) { const s = de(t); return JSON.parse(s) ? { s, m: null } : null; }
    const o = JSON.parse(de(t.slice(HEAD.length))); if (!o || typeof o !== "object") return null;
    return { s: typeof o.s === "string" ? o.s : null, m: o.m && typeof o.m === "object" && !Array.isArray(o.m) ? clean(o.m) : null };
  } catch (e) { return null; }
}
 
const IMG = /^(?!\/\/)[\w가-힣.\/%\-?=&]*$/;
function clean(x, k, d = 0) {
  if (d > 12) return null;
  if (typeof x === "string") return k === "img" || k === "src" ? (IMG.test(x) ? x : "") : x.replace(/[<>`]/g, "");
  if (Array.isArray(x)) return x.map((y) => clean(y, k, d + 1));
  if (x && typeof x === "object") { const o = {}; for (const [q, v] of Object.entries(x)) if (q.length <= 120 && !/[<>`"]/.test(q) && q !== "__proto__" && q !== "constructor" && q !== "prototype") o[q] = clean(v, q, d + 1); return o; }
  return x;
}
 
export function mergeMeta(a, b) {
  a = a || {}; b = b || {};
  const rk = (x) => JSON.stringify(clean(x)), mine = new Set((a.runs || []).map(rk)), same = mine.size > 0 && (b.runs || []).every((x) => mine.has(rk(x)));  
  const rid = new Set((a.fins || []).map((x) => x?.rid).filter((x) => x != null)), m = merge(a, Array.isArray(b.fins) ? { ...b, fins: b.fins.filter((x) => !rid.has(x?.rid)) } : b);  
  if (a.agn && b.agn && typeof a.agn === "object" && typeof b.agn === "object") m.agn = { ...b.agn, ...a.agn };  
   
  for (const k of ["r5", "f3b"]) { const v = same ? a[k] : a[k] ?? b[k]; if (v === undefined) delete m[k]; else m[k] = v; }
  if (same) { if (a.ngPts === undefined) delete m.ngPts; else m.ngPts = a.ngPts; }
   
  if (Array.isArray(m.album)) m.album = m.album.slice(0, 300); if (Array.isArray(m.fins)) m.fins = m.fins.slice(0, 5);
  if (Array.isArray(m.hall)) m.hall = m.hall.slice().sort((x, y) => (y?.nw || 0) - (x?.nw || 0)).slice(0, 10);
  if (Array.isArray(m.hallFire)) { const f = (x) => x?.fireM ?? (x?.fireAt || 99) * 12; m.hallFire = m.hallFire.slice().sort((x, y) => f(x) - f(y) || (y?.nw || 0) - (x?.nw || 0)).slice(0, 10); }
  if (Array.isArray(m.runs)) m.runs = m.runs.slice().sort((x, y) => (x?.t || 0) - (y?.t || 0));
  return m;
}
export function merge(a, b) {
  if (b === undefined || b === null) return a; if (a === undefined || a === null) return b;
  if (Array.isArray(a) && Array.isArray(b)) { const seen = new Set(), o = []; for (const x of [...a, ...b]) { const k = JSON.stringify(x); if (!seen.has(k)) { seen.add(k); o.push(x); } } return o; }
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) { const o = { ...a }; for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]); return o; }
  return a;
}
