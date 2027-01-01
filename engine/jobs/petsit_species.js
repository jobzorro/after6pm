 
 
 
 
 
import * as D from "../defs.js";
import { jo, log } from "../core.js";
import { PS_SP, SPECIES, SP_STG, SP_ORDER, PET_N, SP_TXT, SP_TIP } from "./petsit_data.js";
export { PS_SP, SPECIES, SP_STG, SP_ORDER, SP_TXT, SP_TIP };

export const ON = D.PS_SPECIES_ON;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const DOG_RE = /견|강아지|말티즈|푸들|시바|닥스훈트/;
export const spOfName = (n) => (DOG_RE.test(String(n || "").replace("토끼와 고양이", "")) ? "dog" : "cat");  
export const spOf = (h) => (h && SPECIES[h.sp] ? h.sp : spOfName(h?.n));
export const isBase = (h) => !!SPECIES[spOf(h)].base;
export const stgOf = (x) => { let g = 0; for (let i = 1; i < PS_SP.th.length; i++) if ((x || 0) >= PS_SP.th[i]) g = i; return g; };
const startPt = (s, k) => Math.max(SPECIES[k].base ? PS_SP.base : 0, Math.floor((s.ng?.psSp?.[k] || 0) * PS_SP.carry));
 
export function noteOf(s, k, make) {
  const C = s.petsit; if (!C || !SPECIES[k]) return null;
  if (!C.sp) { if (!make) return null; C.sp = {}; }
  if (!C.sp[k] && make) { const x = startPt(s, k), ng = Math.floor((s.ng?.psSp?.[k] || 0) * PS_SP.carry); C.sp[k] = { x, up: stgOf(x), ...(ng > 0 ? { ng } : {}) }; }
  const N = C.sp[k] || null; if (N && !Array.isArray(N.tp)) N.tp = tipSeed(N, k);  
  return N;
}
 
const TIPS = (k) => SP_TIP[k] || [];
function tipSeed(N, k) { const lr = N.lr || []; return TIPS(k).map((t, i) => ((t.a != null && t.a <= (N.x || 0)) || (t.ev && lr.includes(t.ev)) ? i : -1)).filter((i) => i >= 0); }
export const tipsOf = (s, k) => { const N = noteOf(s, k); return N ? N.tp.map((i) => TIPS(k)[i]).filter(Boolean) : []; };
export const tipTotal = (k) => TIPS(k).length;
function tipPut(s, k, i, lines) { const N = noteOf(s, k, true), T = TIPS(k)[i]; if (!N || !T || N.tp.includes(i)) return false; N.tp.push(i); const t = SP_TXT.tip(SPECIES[k].n, T.t); if (lines) lines.push(t); log(s, t, "work"); return true; }
function tipByPt(s, k, lines) { const N = noteOf(s, k, true); TIPS(k).forEach((t, i) => { if (t.a != null && t.a <= N.x) tipPut(s, k, i, lines); }); }
 
export function tipStudy(s, k, lines) { if (!k || !SPECIES[k]) return false; const N = noteOf(s, k, true); let b = -1; TIPS(k).forEach((t, i) => { if (t.a != null && !N.tp.includes(i) && (b < 0 || t.a < TIPS(k)[b].a)) b = i; }); return b >= 0 ? tipPut(s, k, b, lines) : false; }
 
export const tipBase = (s) => ["cat", "dog"].filter((k) => s.petsit?.sp?.[k]).sort((a, b) => noteOf(s, a).tp.length - noteOf(s, b).tp.length)[0] || null;
export const ptOf = (s, k) => noteOf(s, k)?.x ?? startPt(s, k);
export const stage = (s, k) => stgOf(ptOf(s, k));
export const stgName = (k, g) => (g >= 3 ? `${SPECIES[k].n} 전문` : SP_STG[g]);
export const met = (s) => SP_ORDER.filter((k) => s.petsit?.sp?.[k]);
export const premOf = (s, k) => { const p = PS_SP.prem[k] || 0, g = stage(s, k); return p * PS_SP.premK * (g >= 3 ? 1 : g >= 2 ? 0.5 : 0); };
 
export function addPt(s, k, v, lines) {
  const N = noteOf(s, k, true); if (!N || !v) return 0; N.x = Math.round((N.x + v) * 10) / 10;
  const g = stgOf(N.x);
  if (g > (N.up ?? 0)) { N.up = g; const t = SPECIES[k].up?.[g - 1]; if (t) { if (lines) lines.push(t); log(s, t, "work"); } if (g >= 3 && !SPECIES[k].base && !s.petsit.spMs) s.petsit.spMs = s.t;   }
  tipByPt(s, k, lines);
  return v;
}
export const fill = (t, h) => { const nm = h?.pet || "아이"; return String(t || "").replaceAll("{집}", h?.n || "단골 집").replaceAll("{이름은}", jo(nm, "은", "는")).replaceAll("{이름이}", jo(nm, "이", "가")).replaceAll("{이름을}", jo(nm, "을", "를")).replaceAll("{이름의}", nm + "의").replaceAll("{이름}", nm); };

 
export function openSp(s, g, gate) { return SP_ORDER.filter((k) => { const o = SPECIES[k].open; return o != null && (o === "gate" ? gate : g >= o); }); }
const petUsed = (s, n) => [...(s.petsit.homes || []).map((h) => `${h.pet || ""} ${h.n || ""}`), ...(s.petsit.iq || []).map((q) => q.pet || "")].some((t) => t.includes(n));  
function mkCard(s, r, k, areas, names, ref) {
  const C = s.petsit, S = SPECIES[k], c = { id: "K" + (C.iqSeq = (C.iqSeq || 0) + 1), sp: k, area: r.pick(areas) };
  if (S.base) { const L = names.filter((n) => spOfName(n) === k); c.hn = r.pick(L.length ? L : names); }
  else { c.an = r.pick(S.an); const L = S.pets || PET_N, F = L.filter((n) => !petUsed(s, n)); c.pet = r.pick(F.length ? F : L); }
  if (ref) c.ref = 1;
  return c;
}
 
export function mkCards(s, r, g, gate, areas, names) {
  const C = s.petsit, n = g >= 1 && C.inq >= 1 ? Math.min(PS_SP.cards, Math.floor(C.inq) + 1) : 0,   open = openSp(s, g, gate), out = [];
  for (let i = 0; i < n; i++) { const nw = i > 0 && open.length && r.chance(PS_SP.newP); out.push(mkCard(s, r, nw ? r.pick(open) : r.pick(["cat", "dog"]), areas, names)); }
  for (const k of open) if (stage(s, k) >= 3 && r.chance(PS_SP.refP)) out.push(mkCard(s, r, k, areas, names, true));  
  C.iq = out;
}
export const cards = (s) => (s.petsit?.iq || []);
 
export function parseArg(s, arg) {
  const P = String(arg || "").split("|"), get = (p) => (P.find((x) => x.startsWith(p)) || "").slice(p.length), L = cards(s);
  let card = L.find((c) => c.id === get("k=")) || null;
  if (!card) card = (s.petsit.inq >= 1 ? L.find((c) => !c.ref) : null) || L.find((c) => c.ref) || null;  
  const qs = get("q=").split("").map(Number).filter((x) => x >= 0 && x <= 2);
  return { hard: P.includes("hard"), card, qs: qs.length ? [...new Set(qs)] : null };
}
export const askN = (s, k) => (SPECIES[k].base || stage(s, k) >= 2 ? 3 : 2);  
 
export function dress(s, r, h, card, pre, qs, hard, areas, hardNames) {
  const C = s.petsit; let k = card?.sp;
  if (card) {
    if (SPECIES[k].base) { const L = hard ? hardNames.filter((n) => spOfName(n) === k) : []; h.n = `${card.area} · ${L.length ? r.pick(L) : card.hn}`; }
    else { h.an = card.an; h.pet = card.pet; h.n = `${card.area} · ${hard ? "나이 든 " : ""}${card.an} '${card.pet}'`; }
    if (card.ref) { h.ref = 1; h.trust = clamp(h.trust + PS_SP.refTrust, 0, 100); }
    C.iq = (C.iq || []).filter((c) => c !== card);
  } else k = spOfName(h.n);
  h.sp = k; const n = askN(s, k);
  h.ck = !pre ? [] : n >= 3 ? [0, 1, 2] : (qs && qs.length ? qs : [0, 1]).slice(0, n);
  const N = noteOf(s, k, true);
  if (!SPECIES[k].base && N.cr === undefined) { N.cr = h.id; N.crT = s.t + PS_SP.crisis.mo; }  
  return h;
}

 
export const hasEv = (h) => !!SPECIES[spOf(h)].ev;
const kitCovers = (N, S, q) => !!N?.kit && (S.kit?.kq || []).includes(q);
 
export function spEvent(s, r, h, o = {}) {
  const k = spOf(h), S = SPECIES[k], N = noteOf(s, k, true), L = S.ev;
  const e = (o.q != null && L.find((x) => x.q === o.q)) || r.pick(L);
  const asked = (h.ck || []).includes(e.q), kit = kitCovers(N, S, e.q), knew = (N.lr || []).includes(e.id), dc = (stgOf(N.x) >= 1 ? PS_SP.evDc : 0) + (o.ud || 0);
  const map = [], ch = [];
  e.c.forEach((c, i) => {
    if (c.sure && !(asked || kit || knew)) return;
    map.push(i);
    if (c.check) ch.push({ t: c.t, check: { stat: c.check.stat, dc: c.check.dc - dc }, ok: { text: fill(c.ok.x, h), eff: {} }, ng: { text: fill(c.ng.x, h), eff: {} } });
    else { const byKit = !!c.sure && !asked && !knew && kit, why = !c.sure ? "" : asked ? " (사전 만남에서 물어 둠)" : knew ? " (지난번에 배움)" : " (준비물 덕분)"; ch.push({ t: (byKit && c.kt ? c.kt : c.t) + why, eff: {}, text: fill(byKit && c.kx ? c.kx : c.x, h) }); }
  });
  for (const i of N.tp || []) { const H = TIPS(k)[i]?.h; if (H && H[0] === e.id) { const j = map.indexOf(H[1]); if (j >= 0 && !/📒/.test(ch[j].t)) ch[j].t += " 📒노트"; } }  
  s._psEv = { id: "sp", h: h.id, sp: k, ev: e.id, map, first: o.first ? 1 : 0 };
  return { kind: "event", tag: "펫시팅", title: e.t, text: fill(e.x, h), onChoose: "ps_ev", best: [], choices: ch };
}
 
export function spChoose(s, i, ok, h) {
  const E = s._psEv || {}, k = E.sp, S = SPECIES[k], e = S?.ev.find((x) => x.id === E.ev), out = []; if (!e) return out;
  const c = e.c[E.map?.[i] ?? i]; if (!c) return out;
  const R = c.check ? (ok ? c.ok : c.ng) : c, good = c.check ? !!ok : !c.bad, N = noteOf(s, k, true);
  if (h && R.tr) { h.trust = clamp(h.trust + R.tr, 0, 100); out.push(`그 집 신뢰 ${R.tr > 0 ? "+" : ""}${R.tr}`); }
  return learn(s, h, good, out);
}
export function learn(s, h, good, out) {  
  const E = s._psEv || {}, k = E.sp, S = SPECIES[k], e = S?.ev.find((x) => x.id === E.ev); if (!e) return out; const N = noteOf(s, k, true);
  const pt = good ? PS_SP.pts.good : PS_SP.pts.bad; out.push(`${S.n} 노트 +${pt}`); addPt(s, k, pt, out);
  if (!(N.lr || []).includes(e.id)) { N.lr = [...(N.lr || []), e.id]; out.push(`배운 것: "${e.learn}"`); }
  TIPS(k).forEach((t, j) => { if (t.ev === e.id) tipPut(s, k, j, out); });  
  if (N.cr && N.cr === E.h) N.cr = 0;
  if (good && !s.petsit.spWin) s.petsit.spWin = s.t;
  return out;
}
 
export function crisisDue(s, r, homes) {
  const C = s.petsit;
  for (const k of SP_ORDER) { const N = C.sp?.[k]; if (!N || !N.cr) continue;
    const h = homes.find((x) => x.id === N.cr); if (!h) { N.cr = 0; continue; }
    if (h.since === s.t) continue;  
    if (s.t < N.crT && !r.chance(PS_SP.crisis.p)) continue;
    const miss = [0, 1, 2].filter((q) => !(h.ck || []).includes(q)); N.cr = 0;
    return { h, q: miss.length ? r.pick(miss) : null };
  }
  return null;
}
export const fits = (y, h) => !ON || !y.sp || !h || y.sp.includes(spOf(h));  

 
export function visitFx(s, h, g) {
  const k = spOf(h), S = SPECIES[k], N = noteOf(s, k, true), st = stgOf(N.x);
  return { k, st, tk: !S.base && st < 1 ? PS_SP.newTrust : 1, ta: N.kit ? PS_SP.kitTrust : 0, prem: premOf(s, k), g: PS_SP.coDirect ? Math.min(2, g) : g };
}
export const steady = (s, h) => !isBase(h) && stage(s, spOf(h)) >= 3;  

 
export const taught = (s, k) => !!SPECIES[k].base || !!s.petsit?.sp?.[k]?.tch;
export const teachable = (s) => SP_ORDER.filter((k) => { const T = SPECIES[k].teach, N = s.petsit?.sp?.[k]; return T && N && !N.tch && stgOf(N.x) >= T.need; });
export const dgCap = (C) => (C.staff || 0) * PS_SP.dg.per + (C.dgX || 0);
export const dgN = (C) => C.homes.filter((h) => h.dg).length;
export function dgWhy(s, h) {
  const C = s.petsit, k = spOf(h);
  if (!C.g?.staff || !C.staff) return "직원이 있어야 맡길 수 있어요";
  if (!SPECIES[k].teach && !SPECIES[k].base) return `${SPECIES[k].n}은 내가 직접 가야 해요`;
  if (!taught(s, k)) return `${jo(SPECIES[k].n, "을", "를")} 직원에게 먼저 가르쳐야 해요(사람 챙기기)`;
  if (dgN(C) >= dgCap(C)) return `직원 ${C.staff}명이 ${dgCap(C)}집까지 맡아요`;
  return null;
}
export function dgTrim(C) { let n = dgCap(C); for (const h of C.homes) if (h.dg && --n < 0) delete h.dg; }  

 
export function followSet(s) { const C = s.petsit, n = SP_ORDER.filter((k) => C.sp?.[k] && stgOf(C.sp[k].x) >= 3).length; C.spFol = Math.min(PS_SP.follow.max, n * PS_SP.follow.each); return n; }
export const followNow = (C, t) => (C.spFol && C.proT != null && t - C.proT < PS_SP.follow.mo ? C.spFol : 0);
export function endRec(s) { const C = s.petsit, o = {}; for (const k of SP_ORDER) { const x = C?.sp?.[k]?.x; if (x > 0 && !(SPECIES[k].base && x <= PS_SP.base)) o[k] = Math.min(PS_SP.th[3], Math.round(x));   } return Object.keys(o).length ? o : null; }  

 
export function migrate(s) {
  const C = s.petsit; if (!C) return;
  for (const h of C.homes || []) { if (!h.sp) h.sp = spOfName(h.n); if (!h.ck) h.ck = h.pre ? [0, 1, 2] : []; noteOf(s, h.sp, true); }
  if (!Array.isArray(C.iq)) C.iq = [];
}
