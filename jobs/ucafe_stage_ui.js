 
 
 
 
import * as UC from "../engine/ucafe.js";

const CSS = `
.uc-new{font-size:12px;font-weight:800;padding:1px 7px;border-radius:999px;background:var(--gold);color:#1a1208;margin-left:6px;vertical-align:middle;white-space:nowrap}
.uc-one{font-size:12px;color:var(--muted);margin-top:4px;line-height:1.5;word-break:keep-all}
.uc-h{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}
.uc-h > span{flex:1;min-width:0}
.uc-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px;align-items:baseline;font-size:12.5px;padding:5px 8px;border-radius:8px;background:var(--panel2);margin-top:4px}
.uc-row > span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uc-items{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12.5px;margin-top:6px}
.uc-items b.ok{color:var(--green)}
.uc-steps{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
.uc-step{font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.uc-step.on{border-color:var(--gold);color:var(--text);font-weight:700}
.uc-pl{font-size:12px;line-height:1.6;margin-top:2px;word-break:keep-all;overflow-wrap:anywhere}
`;
function css() { if (typeof document === "undefined" || document.getElementById("uc-css")) return; const st = document.createElement("style"); st.id = "uc-css"; st.textContent = CSS; document.head.appendChild(st); }
const w10 = (v) => (v < 0 ? "−" : "") + (Math.round(Math.abs(v) * 1000) * 10).toLocaleString("ko-KR") + "원";  
const ymOf = (S, t) => { const k = S.year * 12 + (S.cal - 1) - (S.t - t); return `${Math.floor(k / 12)}년 ${(((k % 12) + 12) % 12) + 1}월`; };  

 
export function gate(S) {
  if (!UC.stgOn()) return { on: false, g: 9, ops: true, bean: true, book: true, agent: true, deck: false };
  css(); const o = (k) => UC.stgOpen(S, k);
  return { on: true, g: UC.stageOf(S), ops: o("ops"), bean: o("bean"), book: o("book"), agent: o("agent"), deck: o("deck") };
}
 
export const nw = (S, k) => (UC.stgOn() && S.uc?.stg?.nw?.[k] ? `<span class="uc-new" data-ucnew="${k}">새로</span>` : "");
 
export function priceLine(c, st) {
  const { S } = c, I = UC.priceInfo(S, st); if (!I.on) return ""; css();
  const G = gate(S), cls = I.lab === "둔감" ? "good" : I.lab === "보통" ? "" : "bad";
  const book = G.book ? `<br><span class="muted">한 잔 장부${nw(S, "book")}</span> 원가 ${w10(I.unit)} · 남는 돈 <b class="${I.left < 0 ? "bad" : ""}">${w10(I.left)}</b> · 100원 올리면 잔 수 약 −${Math.max(1, Math.round(I.up100 * 100))}%` : "";
  return `<div class="uc-pl"><span class="muted">이 자리 손님 값 민감도</span> <b class="${cls}">${I.lab}</b> <span class="muted">· 손님이 떠올리는 한 잔 값 ${w10(I.ref)}</span>${book}</div>`;
}
 
export function areaLine(c, ak) {
  const { S } = c, P = UC.UC_PRICE; if (!P.on || P.el[ak] == null) return "";
  return `<div class="tiny muted">손님 값 민감도 <b>${UC.elLabel(P.el[ak])}</b> · 이 동네 가게들은 한 잔 ${w10(UC.startPrice(S, ak))}쯤</div>`;
}
 
export function deckCard(c) {
  const { S, esc, won } = c, U = S.uc; if (!U.stores.length) return ""; css();
  const rows = U.stores.map((st) => { const L = st.last, p = L ? L.rev - L.cost : null; return `<div class="uc-row"><span>${esc(String(st.name || ""))}</span><span class="muted">${L ? `${L.cups.toLocaleString("ko-KR")}잔 · ★${(st.rating || 0).toFixed(2)}` : "준비 중"}</span><b class="${p == null ? "muted" : p >= 0 ? "good" : "bad"}">${p == null ? "-" : won(p)}</b></div>`; }).join("");
  const sum = U.stores.reduce((a, st) => a + (st.last ? st.last.rev - st.last.cost : 0), 0);
  const SS = U.stores.map((st) => UC.storeStats(st, S.t)), cum = SS.reduce((a, x) => a + (x.cum || 0), 0), cups = SS.reduce((a, x) => a + (x.cups || 0), 0);
  return `<div class="card"><div class="uc-h"><span><b>매장 성적표</b>${nw(S, "deck")}</span><span class="tiny muted" style="flex:0 1 auto">지난달 합계 <b class="${sum >= 0 ? "good" : "bad"}">${won(sum)}</b></span></div>${rows}
    <div class="uc-items"><span>지금 매장들이 번 돈 <b class="${cum < 0 ? "bad" : ""}">${won(Math.round(cum))}</b></span><span>누적 <b>${Math.round(cups).toLocaleString("ko-KR")}잔</b></span>${U.moves ? `<span>넘긴 매장 <b>${U.moves}곳</b></span>` : ""}${(U.keySum || 0) > 0 ? `<span>받은 권리금 <b>${won(U.keySum)}</b></span>` : ""}</div>
    <div class="uc-one">지난달 잔 수 · 별점 · 순익. 매장 그림을 누르면 매장마다 개점한 달과 최고·최저 매출이 나와요.</div></div>`;
}
 
export function stageCard(c) {
  const { S, esc } = c; if (!UC.stgOn() || !S.uc.stores.length) return ""; const I = UC.stageInfo(S); if (!I) return ""; css();
  const steps = []; for (let k = 1; k <= I.g; k++) { if (k > 1 && k < I.g && I.h[k] == null) continue;   steps.push(`<span class="uc-step${k === I.g ? " on" : ""}">${esc(UC.STG_N[k])}${I.h[k] != null ? ` · ${ymOf(S, I.h[k])}` : ""}</span>`); }
  const months = S.uc.stores.reduce((m, st) => Math.max(m, st.months || 0), 0);
  return `<div class="card"><div class="uc-h"><span><b>가게 이력</b></span><span class="tiny muted" style="flex:0 1 auto">지금 ${I.g}단계 · ${esc(I.name)}</span></div>
    <div class="uc-steps">${steps.join("")}</div>
    <div class="uc-items"><span>지도 리뷰 <b>${I.reviews.toLocaleString("ko-KR")}개</b></span><span>가장 오래된 매장 <b>${Math.floor(months / 12) ? `${Math.floor(months / 12)}년 ` : ""}${months % 12}달</b></span></div></div>`;
}
export function bind(c) {
  if (typeof document === "undefined" || !UC.stgOn()) return;
  document.querySelectorAll("#app [data-ucnew]").forEach((b) => { const el = (b.dataset.ucnew === "tabs" && document.querySelector("#app .prtabs")) || b.closest("details, .card, .acts, .row") || b; el.addEventListener("pointerdown", () => { UC.stageSeen(c.S, b.dataset.ucnew); b.remove(); c.save(); }, { once: true }); });
}
 
export function demo(S, g, unlock, mk) {  
  const U = S.uc, X = S.sx?.ucafe; if (!UC.stgOn() || !U || !X) return null;
  const need = g >= 5 ? 3 : g >= 4 ? 2 : 1; for (let i = U.stores.length; i < need; i++) mk?.();
  if (!U.stores.length || U.stores.length < need) return null;
  if (g <= 3) { U.stores = U.stores.slice(0, 1); U.agent = false; }
  U.stores.forEach((st, i) => { if (!st.last) st.last = { cups: 2300 + i * 260, theft: 60, rev: 455 + i * 40, cost: 300 + i * 25, q: 1 }; if (!st.hist.length) st.hist = [150, 160, 155 + i * 10]; st.months = Math.max(st.months || 0, 8 + i * 5); if (st.cum == null || !st.cum) st.cum = 1200 + i * 400; if (!st.cupsT) st.cupsT = 21000 + i * 3000; });  
  if (!U.hist.length) U.hist = [U.stores.reduce((a, st) => a + st.last.rev - st.last.cost, 0)];
  X.reviews = Math.max(X.reviews || 0, g >= 2 ? 34 : 11); X.f2 = g >= 2; X.f3 = g >= 3; X.f4 = g >= 4; X.f5 = g >= 5;
  if (g === 1) for (const st of U.stores) { st.bean = 0; delete st.night; }  
  if (g === 1) { U.stock = "mid"; delete U.hoursAsk; }
  return UC.stageTest(S, g, unlock);
}
