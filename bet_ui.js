 
import { on, live, view, why, go, demo as engDemo } from "./engine/bet.js"; import { cells } from "./engine/mid40.js";
const CSS = `
.btbox{display:flex;align-items:flex-end;gap:10px;margin:4px 0 8px}
.btst{flex:1;display:grid;grid-template-columns:repeat(20,1fr);gap:2px}
.btst i{display:block;aspect-ratio:1/.8;border-radius:2px;background:#c79a55;box-shadow:inset 0 2px 0 #e0bb7e}.btst i.g{background:var(--panel3);box-shadow:none;opacity:.55}
.btn2{flex:none;text-align:right;line-height:1.2}.btn2 b{display:block;font-size:22px;color:var(--gold)}.btn2 span{font-size:12px;color:var(--muted)}
.btkv{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:var(--muted);line-height:1.5}.btkv b{color:var(--text)}
.btgo{display:block;width:100%;min-height:64px;margin-top:8px;padding:10px 12px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg,var(--text));font:inherit;text-align:left;word-break:keep-all}
.btgo b{display:flex;justify-content:space-between;gap:8px;font-size:15px;line-height:1.4}.btgo b i{flex:none;font-style:normal;color:var(--gold);white-space:nowrap}
.btgo span{display:block;margin-top:2px;font-size:13px;line-height:1.45}.btgo .u{color:var(--green)}.btgo .se{padding-left:8px;border-left:2px solid var(--gold)}.btgo .c{font-size:12px;color:var(--muted)}
.btgo.no{opacity:.55;border-color:var(--muted)}
.btez{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin-top:8px;padding:6px 12px;border:1px dashed #8aa0ff;border-radius:12px;background:none;color:var(--text);font:inherit;font-size:13px;text-align:left;word-break:keep-all}
.btez .d{letter-spacing:2px;color:#8aa0ff}.btez.on{border-style:solid;background:rgba(138,160,255,.16)}.btez em{margin-left:auto;font-style:normal;color:#8aa0ff;white-space:nowrap}
.btsf{display:flex;gap:5px;overflow-x:auto;padding:6px 0 2px;scrollbar-width:thin}.btsf div{flex:none;width:32px;height:132px;padding:7px 0;border-radius:3px 3px 0 0;border-bottom:4px solid var(--panel3);writing-mode:vertical-rl;font-size:12px;line-height:32px;color:#fff;overflow:hidden;white-space:nowrap}
.btlt{display:grid;gap:8px;margin:8px 0}.btlt>div{padding:10px 12px;border-radius:4px;background:repeating-linear-gradient(#f6efdc 0 25px,#e2d6b8 25px 26px) 0 12px;color:#3a3226;box-shadow:0 2px 6px rgba(0,0,0,.35)}.btlt>div:nth-child(2){transform:rotate(.5deg)}.btlt p{margin:0;font-size:14px;line-height:26px;word-break:keep-all}.btlt b{display:block;text-align:right;font-size:13px;line-height:26px;color:#7a5a2c}
.ezp{position:absolute;top:4px;right:4px;display:flex;flex-direction:column;gap:1px;font-style:normal}.ezp i.e{display:block;width:5px;height:5px;margin:0;border-radius:50%;background:#8aa0ff}
.os-strip>div.tjx-bo{position:relative}
`;
let put = false, EZ = false; const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }; css();
export const pips = (S) => { const n = cells(S); return n ? `<em class="ezp" aria-label="여유 ${n}칸">${'<i class="e"></i>'.repeat(n)}</em>` : ""; };
export const ezWord = (S) => (cells(S) ? ` · 파란 점은 여유 ${cells(S)}칸` : "");
export const ezBtn = (S, open, isOn) => (open ? `<button type="button" class="btez${isOn ? " on" : ""}" data-ez><span class="d">${"●".repeat(cells(S))}</span><span>여유 한 칸 쓰고 두 배로</span><em>${isOn ? "✓ 씀" : "쓰기"}</em></button>` : "");
 
export function chip(c) { const { S } = c, v = on() && live(S) ? view(S) : null; return v ? { k: "bet", ic: "📦", n: "내 책", line: v.L3[0] ? `상자 ${v.L}개가 남았다. 이번 달은 어디로 갈까` : `상자 ${v.L}개가 남았다`, i: v.i, of: v.of, did: v.did } : null; }
const stack = (v) => { const n = 20, k = Math.ceil(v.L / v.B * n); return `<div class="btst" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? "" : "g"}"></i>`).join("")}</div>`; };
const head = (c, v) => `<div class="btbox">${stack(v)}<div class="btn2"><b>${v.L}</b><span>남은 상자 / ${v.B}</span></div></div><div class="btkv"><span>기한 <b>${v.i}/${v.of}달</b></span><span>건 돈 <b>${c.won(v.st)}</b></span><span>돌아온 돈 <b>${c.won(v.got)}</b></span>${v.hr ? `<span>한 주 <b>+${v.hr}시간</b></span>` : ""}<span>입소문 <b>${"●".repeat(Math.round(v.w / 2)) || "없음"}</b></span></div>`;
const list = (c, v) => v.did ? `<div class="small muted" style="margin-top:8px">이번 달에 다녀온 곳: ${c.esc(v.last)}</div>` : ezBtn(c.S, v.ez, EZ) + v.L3.map((o) => { const w = why(c.S, o.k, EZ && v.ez), m = EZ && v.ez ? 2 : 1, n = o.b.split("~").map((x) => x * m).join("~"); return `<button type="button" class="btgo${w ? " no" : ""}" data-btgo="${o.k}"${w ? ` data-w="${c.esc(w)}"` : ""}><b><span style="display:inline;margin:0;font-size:15px">${o.ic} ${c.esc(o.n)}</span><i>⚡3 · 보통 ${n}상자</i></b><span>${c.esc(o.d)}</span>${o.sea ? `<span class="se">${c.esc(o.sea)}</span>` : ""}${o.u ? `<span class="u">${c.esc(o.u)}</span>` : ""}<span class="c">${c.esc(o.tell)}${o.again ? " · 두 번째라 덜 나가요" : ""}</span></button>`; }).join("");
export function win(c) {
  const { S, openWin } = c, v = view(S); if (!v || v.ph !== "on") return; EZ = false;
  openWin(`<h2>📦 이번 달은 어디로 갈까 <button class="x" data-close>✕</button></h2>${head(c, v)}<div data-btl>${list(c, v)}</div>`, (w) => wire(c, w));
}
function wire(c, w) {
  const { S } = c, redraw = () => { const L = w.querySelector("[data-btl]"); if (L) { L.innerHTML = list(c, view(S)); wire(c, w); } };
  w.querySelectorAll("[data-ez]").forEach((b) => (b.onclick = () => { EZ = !EZ; redraw(); }));
  w.querySelectorAll("[data-btgo]").forEach((b) => (b.onclick = () => {
    if (b.dataset.w) return c.toast([], b.dataset.w); const v = view(S), r = go(S, b.dataset.btgo, EZ && v.ez); EZ = false; if (!r.ok) return c.toast([], r.msg);
    c.save(); if (c.closeWin) c.closeWin(); c.render(); const txt = c.esc(r.msg).replace(/\{지문\}/g, "<br>");
    c.openWin(`<h2>${c.esc(r.title)} <button class="x" data-close>✕</button></h2><div class="beln">${txt}</div><div class="small" style="line-height:1.7">${r.lines.map(c.esc).join(" · ")}</div><button class="btn gold" style="width:100%;margin-top:12px;min-height:44px" data-close>좋아요</button>`);
  }));
}
 
export function card(c) { const { S } = c, v = view(S); return v?.ph === "on" ? `<div class="card trx-stg"><h3>이번 달은 어디로 갈까 <small>내 책 ${v.i}/${v.of}달</small></h3>${head(c, v)}<div data-btcard>${v.did ? list(c, v) : `<button type="button" class="btgo" data-btopen><b><span style="display:inline;margin:0;font-size:15px">📦 상자를 실으러 간다</span><i>⚡3</i></b><span class="c">갈 곳 ${v.L3.length}군데 · 상담은 저녁에 저절로 받아요</span></button>`}</div></div>` : ""; }
export function one(c) {
  const { S, esc } = c, v = view(S); if (!v || v.ph === "on") return ""; const O = v.one, CL = ["#7a4b8f", "#3e6b8a", "#8a5a3c", "#4d7a55", "#93495a", "#5b5b93"];
  const wh = v.ph === "lose" && v.L > 0 ? `<div class="card trx-stg"><h3>책 상자 ${v.L}개 <small>방 하나를 차지하고 있다</small></h3>${v.flaw ? `<div class="tiny muted">집에 갈 때마다 멘탈과 가족이 조금씩 깎여요 · 앞으로 ${v.flaw}달</div>` : ""}</div>` : "";
  if (!O) return wh; return `${wh}<div class="card trx-stg"><h3>이달의 한 사람 <small>${O.sf.length ? `${O.sf.length}명` : "편지로 온 손님"}</small></h3>${O.cur ? `<div class="trx-one">✉️ <b>${esc(O.cur)}</b> · ${O.st === 1 ? "답장을 보냈다. 만날 날을 잡는 중" : "헤어지고 소식을 기다리는 중"}</div>` : `<div class="trx-one">책상이 비었다. 편지함에 봉투가 쌓인다.</div>`}${O.sf.length ? `<div class="btsf">${O.sf.map((q, i) => `<div style="background:${CL[i % CL.length]}" title="${esc(q.nm)}">${esc(q.n)}</div>`).join("")}</div>` : ""}</div>`;
}
export const letters = (sc, esc) => `<div class="btlt">${sc.letters.map((p) => `<div><p>${esc(p.l)}</p><b>${esc(p.nm)}</b></div>`).join("")}</div>`;  
export function bind(c, q) { q("[data-be=\"bet\"]", () => win(c)); q("[data-btopen]", () => win(c)); }
 
export function demo(S, h) { const x = /-bet_([a-z0-9_]+)/.exec(h); if (!x) return false; const sc = engDemo(S, x[1]); S.sceneQ = sc ? [sc] : []; return !!sc; }
