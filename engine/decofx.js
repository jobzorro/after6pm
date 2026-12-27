 
 
 
 
import { addMoney, gainStat, won } from "./core.js";
import * as SYN from "./syn.js";

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
 
 
export const DECO = { pivot: 52, autoMin: 52, autoMax: 64, occ: 0.07, star: 0.12, price: 0.03, photo: 0.25, abStar: 0.2, fee: 0.025 };
export const BUDGET = { pr10: 950, pr: 1500, pr24: 2000, pr35: 2800, pr50: 3800, ab1: 650, ab2: 1000, ab3: 1400 };  
 
export const prSpace = (size) => { const z = size > 0 ? size : 17; return z <= 13 ? "pr10" : z <= 20 ? "pr" : z <= 29 ? "pr24" : z <= 42 ? "pr35" : "pr50"; };
export const spaceOf = (kind, x) => (kind === "pr" ? prSpace(x?.size) : x?.ty === "detached" ? "ab3" : ["tworoom", "hanok"].includes(x?.ty) ? "ab2" : "ab1");
 
const oldSpace = (kind, x) => (kind === "pr" ? "pr" : ["tworoom", "hanok", "detached"].includes(x?.ty) ? "ab2" : "ab1");
export const savedSpace = (kind, x) => (x?.deco ? x.deco.s || oldSpace(kind, x) : spaceOf(kind, x));
 
export const REAL_BEDS = ["bed1", "bed2", "bedK"];
export function bedCount(x) { const it = x?.deco?.it; if (!it) return 0; return it.filter((o) => REAL_BEDS.includes(String(o[0]).split("_")[0])).length; }
export function autoScore(s) { return clamp(Math.round(DECO.autoMin + ((s.st.hands || 0) + (s.st.sense || 0)) * 0.06), DECO.autoMin, DECO.autoMax); }
export const score = (s, x) => (x && x.decoS != null ? x.decoS : DECO.pivot);  
export const lift = (s, x) => clamp((score(s, x) - DECO.pivot) / 100, -0.25, 0.4);
export const fee = (s, sp) => Math.round(BUDGET[sp] * DECO.fee * SYN.pi(s) / 5) * 5;
 
export function effect(s, x, kind, sc) {
  const l = clamp(((sc ?? score(s, x)) - DECO.pivot) / 100, -0.25, 0.4);
  return kind === "pr"
    ? { occ: Math.round(l * DECO.occ * 1000) / 10, star: Math.round(l * DECO.star * 100) / 100, price: Math.round(l * DECO.price * 1000) / 10 }
    : { occ: Math.round(l * DECO.photo / 0.8 * 1000) / 10, star: Math.round(l * DECO.abStar * 100) / 100, price: 0 };
}
export function effectTxt(s, x, kind, sc) {
  const e = effect(s, x, kind, sc), sg = (v) => (v > 0 ? "+" : v < 0 ? "−" : "±") + Math.abs(v);
  return kind === "pr" ? `예약 ${sg(e.occ)}% · 별점 ${sg(e.star.toFixed(2))} · 가격 여유 ${sg(e.price)}%` : `사진 클릭 ${sg(e.occ)}% · 별점 ${sg(e.star.toFixed(2))}`;
}
 
export function pack(lay) { return { s: lay.space, f: lay.floor, w: lay.wall, c: lay.cash, b: lay.budget, it: (lay.items || []).map((o) => [o.t, o.i, o.j, o.r || 0]) }; }
export function unpack(p, space) { if (!p) return null; return { v: 1, space: space || p.s || "pr", floor: p.f || "base", wall: p.w || "base", cash: p.c, budget: p.b, items: (p.it || []).map(([t, i, j, r]) => ({ t, i, j, r })) }; }
 
export function apply(s, x, kind, lay, res, auto) {
  const sp = spaceOf(kind, x), before = score(s, x), firstHand = !x.decoHand;
  const sc = clamp(Math.round(auto ? Math.min(res.score, autoScore(s)) : res.score), 0, 100);
  x.deco = pack(lay); x.decoS = sc; x.decoAuto = !!auto; x.decoT = s.t; x.decoBeds = bedCount(x);
  const lines = [`감성 점수 ${before} → ${sc}`];
  if (auto) { const c = fee(s, sp); s.cash -= c; addMoney(s, "exp", kind === "pr" ? "파티룸 꾸미기" : "에어씨앤씨 꾸미기", c); lines.push(`스타일링 업체 −${won(c)}`); }
  else if (firstHand) { x.decoHand = 1; gainStat(s, "sense", 0.6); gainStat(s, "hands", 0.4); lines.push("감각·손재주 +"); }
  lines.push(effectTxt(s, x, kind));
  return { lines, score: sc };
}
