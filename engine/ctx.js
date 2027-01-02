 
 
 
 
import * as D from "./defs.js";
import * as LVE from "./leave.js";
export const on = () => !!D.CTX_ON;
export const emp = (s) => !(s.co?.quit || s.co?.fired || s.co?.retired) && !LVE.on(s);
export const remote = (s) => emp(s) && (s.co?.remote || 0) > 0;
export const exec = (s) => emp(s) && !!D.RANKS[s.co?.rank || 0]?.exec;
export const leaving = (s) => emp(s) && !!s.co?.move;
export const closed = (s) => { const c = s.hy?.cut; return !!c && c.p >= 1 && s.t <= c.to; };  
const SHOP = ["chicken", "pr", "ucafe", "airbnb"], kid = (s, a, b) => (s.fam?.kids || []).some((k) => s.t - k.born >= a && s.t - k.born < b);
const BAD = {
  hq: (s) => remote(s),  
  home: (s) => remote(s),  
  sub: (s) => exec(s),  
  stay: (s) => leaving(s),  
  emp: (s) => !emp(s),
  cust: (s) => closed(s),
  shop: (s) => !(s.sj?.active || []).some((j) => SHOP.includes(j)),
  tot: (s) => !kid(s, 20, 96), kid: (s) => !kid(s, 72, 168),
};
export const bad = (s, L, skip) => (on() && Array.isArray(L) ? L.find((k) => k !== skip && BAD[k]?.(s)) || null : null);
export const ok = (s, x, skip) => !x || !bad(s, x.lb, skip);
 
export const officeOk = (s, x) => !on() || !(x.where === "office" && exec(s) && /팀장(이|은|에게|한테|님)/.test(x.text || ""));
