 
import * as PR from "./engine/pr.js";
import { LT } from "./engine/prlite.js";
const LEARN = ["평일 손님 찾기", "사진과 인원", "두 시간 안에 치우기", "토요일 문의 넘기기", "월세 다시 계산하기"];
const css = () => { if (document.getElementById("a6lt-css")) return; const e = document.createElement("style"); e.id = "a6lt-css"; e.textContent = `
.a6lt .wk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0}
.a6lt .wk span{padding:7px 0;border-radius:8px;text-align:center;font-size:13px;font-weight:700;background:#1f4a35;color:#a9f0c9}
.a6lt .wk span.no{background:var(--panel2);color:var(--muted,#9aa3b2);font-weight:400}
.a6lt .ln{display:flex;justify-content:space-between;font-size:13px;padding:3px 0}
.a6lt .ln.sum{border-top:1px solid var(--line);margin-top:3px;padding-top:6px;font-weight:700}
.a6lt .st{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px}`; document.head.appendChild(e); };
 
export function card(c, rm) {
  css(); const { S, esc, won, r1 } = c, L = rm.last, need = PR.needAp(S, rm), x = rm.lite, k = x.k + 1, other = L ? L.cost - rm.rent : 0, left = L ? L.rev - L.cost : 0;
  return `<div class="card a6lt"><div class="row"><h3 class="grow">${esc(rm.name)} <small>${rm.months ? `${rm.months}달째` : "첫 달"}</small></h3><span class="tag green">평일만</span></div>
    <div class="wk" aria-label="쓰는 요일">${["일", "월", "화", "수", "목", "금", "토"].map((d, i) => `<span class="${i > 4 ? "no" : ""}">${d}</span>`).join("")}</div>
    <div class="tiny muted">금요일과 토요일은 석주원 사장님이 써요. 월세는 4분의 1만 내요.</div>
    ${L ? `<div style="margin:8px 0"><div class="ln"><span>지난달 손님 ${L.bookings}팀</span><b>${won(L.rev)}</b></div><div class="ln"><span>월세(온전히 내면 ${won(x.rent)})</span><span>−${won(rm.rent)}</span></div><div class="ln"><span>청소 · 전기 · 광고</span><span>−${won(other)}</span></div><div class="ln sum"><span>남은 돈</span><span class="${left >= 0 ? "good" : "bad"}">${left < 0 ? "−" : ""}${won(Math.abs(left))}</span></div></div>` : `<div class="small muted" style="margin:8px 0">다음 정산부터 손님과 남은 돈이 나와요.</div>`}
    <div class="small">배운 것 <b>${k}</b>/${LEARN.length} <span class="muted">· 노하우 ${Math.round(S.pr.know || 0)}</span></div>
    ${k ? `<div class="st">${LEARN.slice(0, k).map((t) => `<span class="tag">${t}</span>`).join("")}</div>` : ""}
    <div class="row wrap"><span class="small">예약 1건</span><div class="stepper"><button data-price="${rm.id}:-1">−</button><b>${rm.price}만</b><button data-price="${rm.id}:1">+</button></div><span class="tiny muted">평일은 이 값의 ${Math.round(LT.price * 100)}%를 받아요</span></div>
    <div class="row" style="margin-top:8px"><span class="small">이번 달 관리 <b class="${rm.ap < need ? "bad" : "good"}">${r1(rm.ap)}/${r1(need)}</b></span><span class="grow"></span><button class="btn sm" data-act="pr_manage" data-arg="${rm.id}">관리 ⚡${Math.max(1, Math.ceil(need - rm.ap))}</button><button class="btn sm" data-act="pr_promo" data-arg="${rm.id}">사진 다시 찍기 ⚡1</button></div>
    ${c.pageRow(rm)}
    <div class="row" style="margin-top:8px"><span class="tiny muted grow">그만두면 보증금 ${won(rm.dep)}을 그대로 돌려받아요</span><button class="btn sm" data-ltback>평일방 돌려주기</button></div></div>`;
}
export function again(c) {
  const { S, won } = c; if (!PR.liteAgain(S)) return ""; const n = PR.liteNow(S);
  return `<div class="card"><div class="row"><div class="grow"><b>석주원 사장님의 평일방</b><div class="small muted">일요일부터 목요일까지만 · 월세 4분의 1 · 처음에 ${won(n)}</div></div><button class="btn sm gold" data-ltgo ${S.cash < n ? "disabled" : ""}>빌린다</button></div></div>`;
}
export function bind(c) {
  const { S, won, openWin, closeWin, toast, save, render } = c;
  document.querySelectorAll("[data-ltgo]").forEach((e) => e.addEventListener("click", () => { const r = PR.liteStart(S); toast([], r.msg || ""); if (r.ok) c.sel(r.room.id); save(); render(); if (r.ok) c.next(); }));
  document.querySelectorAll("[data-ltback]").forEach((e) => e.addEventListener("click", () => { const rm = S.pr.rooms.find((x) => x.lite); if (!rm) return;
    openWin(`<h2>평일방 돌려주기 <button class="x" data-close>✕</button></h2><div class="small">열쇠를 돌려주고 보증금 <b>${won(rm.dep)}</b>을 받아요. 배운 노하우는 남아요. 이 방을 다시 빌릴 수는 없어요.</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>계속 쓴다</button><button class="btn gold grow" data-ltok>돌려준다</button></div>`);
    document.querySelector("[data-ltok]").addEventListener("click", () => { const L = PR.liteBack(S, rm, "back"); closeWin(); toast([], L[0]); save(); render(); }); }));
}
