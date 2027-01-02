 
 
 
import { SCENES } from "../gen/data.js";
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
import { hashStr } from "./rng.js";
const BY = new Map(), KN = () => GEN.AGAIN || {};
 
const REQ = new Set(["!quit", "side", "sideOn", "sideBook", "!preg"  , "quit", "side|quit", "house", "!house", "house:jeonse", "worn", "space", "consult", "platform", "movedNew", "!moved", "!movedNew", "!married", "!kids", "!lover"]);
 
const KEEP = new Set(["co_training", "mo_lobby_29", "mo_pantry_30", "lt_pub_03", "lt_office_14", "co_transfer", "life_used_car"]);
function plain(x) {
  if (!x || KEEP.has(x.id) || x.where === "parents" || (/^hl_(burnout_sign|panic|counsel)$/.test(x.id) || x.where === "any" && !/^hl_|^co_(dinner|weekend_kakao|trip|training)$|^life_(card_bill|insurance_friend|used_car)$/.test(x.id)) || /^hobby_/.test(x.where || "") || x.mate || x.pace === "keep") return false;
  const w = x.when || {}; if ((w.req || []).some((r) => !REQ.has(r) && !/^!sj:/.test(r)  ) || ["kidMin", "kidMax", "wedMin", "wedMax", "wedAnniv", "kidLast", "after"].some((k) => w[k] !== undefined)) return false;
  return !(x.choices || []).some((c) => [c.eff, c.ok?.eff, c.ng?.eff].some((e) => e && (/^(met|lt|mt|mx|mxgu|mo|rg)_/.test(e.flag || "") || e.brk || e.boost || e.aff)));
}
GEN.onLate(() => { BY.clear(); for (const x of SCENES) if (x.id) BY.set(x.id, plain(x)); });
const tx = (t) => String(t || "").replace(/[\d,.]+/g, "#").replace(/\s+/g, "");
export const key = (sc) => (hashStr(sc.id + "|" + tx(sc.title) + "|" + tx(sc.text)) >>> 0).toString(36);
export const on = (s) => D.AGAIN_ON && !!s;
const past = (s) => (on(s) && (s.ng?.n || 1) > 1 && s.ng.agn && typeof s.ng.agn === "object" ? s.ng.agn : null);
export const canFold = (id) => BY.get(id) === true;
 
export function note(s, sc, i) {
  if (!on(s) || !sc?.id || !BY.has(sc.id)) return; const N = (s.agN = s.agN && typeof s.agN === "object" ? s.agN : {});
  if (sc.choices?.[i]?.ag) { N["k:" + sc.id] = 1; return; }
  if (KN()[sc.id]) N["s:" + sc.id] = 1; if (canFold(sc.id)) N[key(sc)] = i;
}
 
export function deco(s, sc) {
  const p = past(s), k = sc?.id && KN()[sc.id]; if (!p || !k || !p["s:" + sc.id] || p["k:" + sc.id] || s.agN?.["k:" + sc.id] || !sc.choices?.length || sc.choices.some((c) => c.ag)) return sc;
  return { ...sc, choices: [...sc.choices, { t: k.t, text: k.text, eff: k.eff || { mental: 3 }, sub: k.sub || "지난번에 봤다", ag: 1 }] };
}
 
export function pick(s, sc) {
  const p = past(s); if (!p || !sc?.id || sc._agOpen || sc.onChoose || sc.who || !canFold(sc.id) || sc.choices.some((c) => c.ag)) return -1;
  const i = p[key(sc)], c = Number.isInteger(i) ? sc.choices[i] : null;
  return c && !c.lock && !c.mg && !((c.cost || 0) > 0 && s.cash < c.cost) ? i : -1;
}
 
export const older = (s, sc) => !!past(s)?.["k:" + sc.id];
 
export function endRec(s, old) { if (!on(s) || !s.agN || !Object.keys(s.agN).length) return null; return { ...(old && typeof old === "object" ? old : {}), ...s.agN }; }
