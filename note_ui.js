 
import * as MS from "./engine/mshape.js"; import * as MGP from "./engine/mg_phase.js"; import * as CL from "./engine/jobs/club.js"; import * as RLU from "./shop_rule_ui.js";
let cssOn = 0;
function css() {
  if (cssOn || typeof document === "undefined") return; cssOn = 1; const st = document.createElement("style");
  st.textContent = `.a6nt h2{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 2px}.a6nt h2 .tag{flex:none}
.a6nt-n{border-top:1px solid var(--line,#2f3456);padding:13px 0 14px}.a6nt-n:first-child{border-top:0}
.a6nt-h{display:flex;align-items:center;gap:9px;margin-bottom:5px}.a6nt-h img{width:34px;height:34px;border-radius:50%;object-fit:cover;object-position:50% 15%;flex:none}.a6nt-h b{font-size:15.5px;line-height:1.35}.a6nt-h small{display:block;font-size:12.5px;color:var(--muted,#9aa0c0);line-height:1.35}
.a6nt-t{font-size:14.5px;line-height:1.65;white-space:pre-line;word-break:keep-all;overflow-wrap:anywhere}.a6nt-t.cut{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.a6nt-more{background:none;border:0;padding:6px 0;min-height:32px;color:var(--muted,#9aa0c0);font-size:13px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.a6nt .a6nt-p{display:block;width:100%;height:92px;object-fit:cover;object-position:50% 40%;border-radius:10px;margin:2px 0 7px}
.a6nt .a6nt-c{display:grid;gap:7px;margin-top:9px}.a6nt .a6nt-c button{min-height:44px;padding:9px 12px;font-size:14px;line-height:1.4;text-align:left}
.a6nt-n.done,.a6nt-n.gone{color:var(--muted,#9aa0c0)}.a6nt-n.done .a6nt-h img{opacity:.55}.a6nt-pick{font-size:13px;margin-bottom:3px}.a6nt-pick::before{content:"↳ "}
.a6nt .effs{margin-top:7px}.a6nt-end{position:sticky;bottom:0;background:linear-gradient(transparent,var(--card,#171a2e) 22%);padding:18px 0 2px;margin-top:2px}
.a6nt-home{display:flex;width:100%;align-items:center;justify-content:space-between;gap:10px;min-height:44px;margin:0 0 8px;padding:8px 14px;border-radius:12px;border:1px solid var(--line,#39406a);background:var(--card,#20243d);color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}.a6nt-home b{font-weight:700}.a6nt-home span{color:var(--muted,#9aa0c0);font-size:13px}`;
  document.head.append(st);
}
export const due = (S) => MS.due(S);
export const btnText = (S) => { const q = S.sceneQ || [], n = q.filter((x) => x._note).length, b = q.length - n; return n ? [b ? `사건 ${b}` : "", `쪽지 ${n}`].filter(Boolean).join(" · ") : `사건 ${b}`; };
 
export function open(c) {
  css(); const { S } = c; MS.take(S); const b = MS.box(S); if (!b) { c.save(); return false; } MS.recheck(S);  
  b.L.forEach((n, i) => { if (n.st === "open" && n.sc.choices.length < 2 && !win(c, n)) { n.auto = 1; MS.pick(S, i, 0); } });  
  b.L = b.L.filter((n) => n.st !== "gone" && !(n.st === "done" && n.auto && !n.sc.text && !n.res?.lines?.length));
  if (!b.L.length) { delete S.inbox; c.save(); return false; }
  c.save(); if (S.pending || S.sceneQ?.length && !S.sceneQ[0]._note) return c.cont(), true;
  c.openWin(`<div class="a6nt"><h2>이달의 쪽지 <span class="tag gold" data-ntn></span></h2><div data-ntl></div><div class="a6nt-end"><button class="btn gold" style="width:100%;padding:12px;min-height:48px" data-ntx></button></div></div>`, (el) => paint(c, el), true); return true;
}
const mini = (S, sc) => { try { return sc.choices.some((_, i) => MGP.hookOf(S, sc, i) || CL.bigMeet(S, sc, i)); } catch (e) { return true; } };
const win = (c, n) => MS.boxy(n.sc) || c.needWin(n.sc) || mini(c.S, n.sc);
function head(c, n) { const { S, esc, XR } = c, sc = n.sc; let who = null; try { const g = XR.dialog(S, sc, sc.text); who = XR.leadOf(S, sc, g) || sc.who; } catch (e) { who = sc.who; } const p = who && XR.who(who), t = [p?.name, sc.tag].filter((x, i, a) => x && a.indexOf(x) === i && !String(sc.title).includes(x)).join(" · "); return `<div class="a6nt-h">${p ? c.img(c.face(who)) : ""}<div><b>${esc(XR.plain(sc.title))}</b>${t ? `<small>${esc(t)}</small>` : ""}</div></div>`; }
function chips(c, n) { let L = n.res?.lines || []; if (n.sc.who && L.length) try { L = c.fuzz(L, n.sc.who); } catch (e) {} return L.length ? `<div class="effs">${L.map((l) => `<span>${c.esc(l)}</span>`).join("")}</div>` : ""; }
function one(c, n, i) {
  const { S, esc, XR } = c, sc = n.sc, tx = XR.plain(sc.text || ""), long = tx.length > 150;
  if (n.st === "gone") return `<div class="a6nt-n gone">${head(c, n)}<div class="a6nt-t">그새 지나간 일이 됐다.</div></div>`;
  if (n.st === "win") return `<div class="a6nt-n done">${head(c, n)}<div class="a6nt-t">열어 봤다.</div></div>`;
  if (n.st === "done" && !n.auto) return `<div class="a6nt-n done">${head(c, n)}<div class="a6nt-pick">${esc(XR.plain(sc.choices[n.i]?.t || ""))}</div>${n.res?.check ? `<div class="a6nt-pick ${n.res.ok ? "ok" : "ng"}">${esc(n.res.check)}</div>` : ""}<div class="a6nt-t">${esc(XR.plain(n.res?.text || ""))}</div>${chips(c, n)}</div>`;
  const body = `${sc.pic ? `<img class="a6nt-p" src="img/ig/${esc(sc.pic)}.webp" alt="">` : ""}<div class="a6nt-t${long && !n.full ? " cut" : ""}">${esc(tx)}</div>${long && !n.full ? `<button class="a6nt-more" data-ntm="${i}">더 보기</button>` : ""}`;
  const rule = RLU.hint(S, sc, esc);  
  if (n.auto) return `<div class="a6nt-n">${head(c, n)}${body}${n.res?.text ? `<div class="a6nt-t">${esc(XR.plain(n.res.text))}</div>` : ""}${chips(c, n)}</div>`;
  if (win(c, n)) return `<div class="a6nt-n">${head(c, n)}<div class="a6nt-t cut">${esc(tx)}</div><div class="a6nt-c choices"><button data-ntw="${i}">열어 보기 ›</button></div></div>`;
  const H = c.hints(sc), short = (x) => x.cost > 0 && S.cash < x.cost, cheap = sc.choices.every(short) ? sc.choices.reduce((a, x, j) => (x.cost < sc.choices[a].cost ? j : a), 0) : -1;
  return `<div class="a6nt-n">${head(c, n)}${body}${rule}<div class="a6nt-c choices">${sc.choices.map((ch, k) => { const lock = !!ch.lock && sc.choices.some((x, j) => j !== k && !x.lock && !short(x)), poor = (short(ch) && k !== cheap) || lock;
    return `<button data-ntc="${i}:${k}"${poor ? " disabled" : ""} class="${H[k] && !poor ? "a6rec" : ""}"><span>${H[k] && !poor ? `<i class="a6rec-t">${H[k]}</i>` : ""}${esc(XR.plain(ch.t))}${ch.sub ? `<small class="f4sub">${esc(ch.sub)}</small>` : ""}${lock ? `<br><small class="muted">${typeof ch.lock === "string" ? esc(ch.lock) : "지금은 고를 수 없어요"}</small>` : poor ? `<br><small class="bad">현금이 모자라요 · 지금 ${c.won(Math.max(0, Math.floor(S.cash)))}</small>` : k === cheap ? `<br><small class="muted">돈이 모자라요. 투자금에서 빼거나 마이너스로 남아요</small>` : ""}</span>${ch.pct != null ? `<span class="pct">${c.stat(ch.check.stat)} ${ch.pct}%</span>` : ""}</button>`; }).join("")}</div></div>`;
}
function paint(c, el) {
  const { S } = c, b = MS.box(S); if (!b) return void (c.closeWin(), c.cont());
  const w = el.querySelector(".win") || el, y = w.scrollTop, left = MS.left(S).length, must = MS.must(S).length;
  el.querySelector("[data-ntn]").textContent = left ? `${left}장 남음` : "다 읽었어요"; const L = el.querySelector("[data-ntl]"); L.innerHTML = b.L.map((n, i) => one(c, n, i)).join("");
  const x = el.querySelector("[data-ntx]"); x.disabled = must > 0; x.textContent = must ? `이달에 정할 것 ${must}장` : left ? "나머지는 두고 이달 시작" : "이달 시작"; w.scrollTop = y;
  L.querySelectorAll("[data-ntm]").forEach((q) => q.onclick = () => { b.L[+q.dataset.ntm].full = 1; paint(c, el); });
  L.querySelectorAll("[data-ntw]").forEach((q) => q.onclick = () => { if (MS.toWin(S, +q.dataset.ntw)) { c.save(); c.closeWin(); c.toWindow(); } });
  L.querySelectorAll("[data-ntc]").forEach((q) => q.onclick = () => { const [i, k] = q.dataset.ntc.split(":").map(Number), r = MS.pick(S, i, k); if (!r) return paint(c, el); c.save(); c.FX.play(r.ok === false ? "bad" : "ok");
    if (S.pending || (S.sceneQ?.length && !S.sceneQ[0]._note) || S.over || S.car?.shop) { c.closeWin(); return c.cont(); }  
    paint(c, el); if (b.L[i]?.cut) c.cut(b.L[i].cut, b.L[i].sc.who); });
  x.onclick = () => { if (x.disabled || !MS.shut(S)) return; c.save(); c.closeWin(); c.cont(); };
}
 
export function home(S) { if (MS.box(S)?.shut) MS.recheck(S); const n = MS.box(S)?.shut ? MS.left(S).length : 0; if (!n) return ""; css(); return `<button class="a6nt-home" data-nthome><b>아직 안 고른 쪽지 ${n}장</b><span>열기 ›</span></button>`; }
export const reopen = (S) => MS.reopen(S);
