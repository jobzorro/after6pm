 
 
import * as TX from "./engine/taxpro.js";
import { NOTE_FOOT } from "./engine/taxpro_data.js";

export const CINE_TAG = { tx_rule: "노무", tx_excel: "세무", tx_corp: "세무", tx_audit: "세무", tx_clean: "세무" };
const SHARES = [0.2, 0.4, 0.6];

export function noteCard(S, esc, won) {
  if (!TX.ON || !S) return "";
  const L = TX.cards(S); if (!L.length) return "";
  const C = TX.corpOf(S);
  const corp = C ? `<div class="tiny" style="margin:2px 0 8px">법인 몫 <b class="gold">${esc(won(C.acct || 0))}</b>(현금·투자 안) · 파이어 계산엔 90%만 · 생활비로 꺼내는 몫 <b>${Math.round(C.share * 100)}%</b>(꺼낼 때 15.4%) <button class="btn sm" data-txshare>몫 바꾸기</button></div>` : "";
   
  const nums = (t) => `<table class="sc-tbl"><thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>${t.note ? `<div class="tiny muted">${esc(t.note)}</div>` : ""}`;
  const one = (c) => `<div class="a6tx-c" style="border-top:1px solid rgba(255,255,255,.08);padding:8px 0 4px"><div><span class="chip">${esc(c.g)}</span> <b>${esc(c.t)}</b></div>
    <table class="sc-tbl" aria-label="지금 내 상황" style="margin:6px 0 2px"><tbody>${TX.sitRows(S, c.id).map(([k, v]) => `<tr><td style="padding:4px 6px;font-weight:400;color:var(--muted)">${esc(k)}</td><td class="gold" style="padding:4px 6px;text-align:right;font-weight:700">${esc(v)}</td></tr>`).join("")}</tbody></table>${c.id === "l_side" && S.tx?.la === "hrs" ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${TX.HRS.map(([t], i) => `<button class="btn sm" data-txhrs="${i}" aria-pressed="${TX.hrsOf(S) === i}">${TX.hrsOf(S) === i ? "✓ " : ""}${esc(t)}</button>`).join("")}</div>` : ""}
    <details><summary class="tiny muted" style="cursor:pointer;min-height:32px;line-height:32px">자세히 ▾</summary>
    <div class="tiny" style="line-height:1.6">${c.sum.map((l) => `· ${esc(l)}`).join("<br>")}</div>${(c.tbl || []).map(nums).join("")}
    ${c.body.length ? `<div class="tiny muted" style="margin-top:6px;line-height:1.6">${c.body.map((p) => esc(p)).join("<br><br>")}</div>` : ""}</details></div>`;
  return `<div class="card"><h3>투잡 상식 노트 <small>${L.length}장</small></h3>${corp}${L.map(one).join("")}<div class="tiny muted" style="margin-top:8px">${esc(NOTE_FOOT)}</div></div>`;
}
 
export function cycleShare(S) { const C = TX.corpOf(S); if (!C) return null; const i = SHARES.findIndex((v) => Math.abs(v - C.share) < 0.01), v = SHARES[(i + 1) % SHARES.length]; TX.setShare(S, v); return v; }
 
export function demo(ctx, h) {
  const m = h.match(/-txdemo_([a-z0-9]+)/); if (!m || !TX.ON) return false;
  const { E, showScene, render, go, ui, closeWin } = ctx;
   
  setTimeout(() => { const S = ctx.getS ? ctx.getS() : ctx.S; if (!S) return; document.querySelector(".cine")?.remove(); try { closeWin && closeWin(); } catch (e) {} S.storyQ = []; S.sceneQ = []; S.pending = null; if (S.sj) S.sj.tipNew = [];
    const sc = TX.demo(S, m[1]); if (m[1] === "note") { ui.meTab = "money"; go("me"); render(); return; } if (sc) { E.openScene(S, sc); render(); showScene(); } }, 900);
  return true;
}
