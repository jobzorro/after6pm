 
import * as D from "./defs.js";
export const on = (s, id) => { const x = D.SYNERGY.find((y) => y.id === id); try { return !!x && !!x.test(s); } catch (e) { return false; } };
export const list = (s) => D.SYNERGY.map((x) => ({ ...x, on: on(s, x.id) }));
 
export const pi = (s) => s.pi || 1;
