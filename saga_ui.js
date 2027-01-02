 
 
import { plain as tagOff } from "./engine/extras.js";
import * as SG from "./engine/saga.js";
import { thumbStyle } from "./people_dex.js";
import * as CG from "./engine/jobs/club_guest.js";

const esc = (t) => tagOff(String(t ?? "")).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const face = (id, n) => { const st = id ? thumbStyle(id, 22) : ""; return st ? `<i class="sg-f" style="${st}"></i>` : `<i class="sg-f" style="display:inline-flex;align-items:center;justify-content:center;font:700 11px/1 inherit;font-family:inherit;color:#cfd6ff">${esc(String(n || "?").slice(0, 1))}</i>`; };  

export function sagaBox(S, k) {
   
  let I = null; try { I = SG.info((k === "club" && CG.view(S)) || S);   } catch (e) { console.warn("[인연 기록]", e); }
  if (!I || I.job !== k || !I.past.length) return "";
  const who = (s0) => (s0 === "R" ? I.R : s0 === "M" ? I.M : null);
  const rows = ["R", "M"].map((s0) => { const x = who(s0), L = I.past.filter((p) => p.s === s0); if (!L.length) return ""; const nm = x?.n || (s0 === "M" ? "스승 없이" : ""); if (!nm) return ""; return `<div class="sg-row">${face(x?.id, nm)}<b>${esc(nm)}</b><span class="tiny muted">${s0 === "R" ? "라이벌" : "스승"}</span></div><div class="tiny muted sg-past">${L.slice(-4).map((p) => `${p.age}세 ${esc(p.t)}`).join(" · ")}</div>`; }).join("");
  const xs = I.past.filter((p) => p.s !== "R" && p.s !== "M");
  const xr = xs.length ? `<div class="tiny muted sg-past">✦ ${xs.slice(-2).map((p) => `${p.age}세 ${esc(p.t)}`).join(" · ")}</div>` : "";
  if (!rows && !xr) return "";
  return `<div class="card sgbox"><div class="row" style="gap:6px"><b class="tiny">지나온 사람들</b>${I.e45 && I.e45 !== "none" ? `<span class="tag gold sg-br">${I.e45 === "R" ? "마지막 승부" : "이어받는 5년"}</span>` : ""}</div>${rows}${xr}</div>`;
}
export function endCard(S) {
  let L = []; try { L = SG.endLines(S); } catch (e) { console.warn("[줄기 엔딩]", e); }
  if (!L.length) return "";
  return `<div class="card"><h3>맞수와 스승</h3><div class="small" style="line-height:1.8">${L.map((x) => `${x.s === "R" ? "⚔" : x.s === "M" ? "🎓" : "✦"} ${esc(x.t)}`).join("<br>")}</div></div>`;
}
