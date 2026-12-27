 
 
import { mgKeys } from "./mg.js";
import { playIn } from "./tax_mg_ui.js";
export function offer(S, sc, i, o) {
  const key = sc?.onChoose === "tst" ? sc.choices?.[i]?.mg : null; if (!key || !mgKeys(key).includes(key)) return false;
  return playIn(S, key, { skill: Math.round(S.st?.[o.stat] || 0), plays: 0, ctx: {} }, o, (r) => { if (r) S._tstMg = { score: +r.score }; else delete S._tstMg; });
}
