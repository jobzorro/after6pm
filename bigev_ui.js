 
import { on, view, go, can, open, month, EV, openSc } from "./engine/bigev.js"; import { demo as famDemo } from "./engine/famev.js"; import { chip, ezBtn } from "./bet_ui.js"; import { chip as chip2 } from "./bet2_ui.js"; import { ezOk } from "./engine/bigev.js";  
const CSS = `
.behm{display:flex;gap:6px;margin:0}
.behm>button{display:flex;align-items:center;gap:8px;min-height:44px;margin:0;padding:4px 10px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;font-size:12px;line-height:1.35;text-align:left;word-break:keep-all;flex:1;min-width:0}
.behm b{flex:none;color:var(--gold);font-size:12px;line-height:1.25}.behm b small{display:block;font-size:11px;font-weight:700;color:var(--muted)}
.behm .tx{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.behm em{flex:none;font-style:normal;color:var(--muted);white-space:nowrap}
.behm.two .tx{display:none}.behm.two b{flex:1}
.bedot{letter-spacing:3px;color:var(--gold)}
.beln{font-size:15px;line-height:1.6;margin:4px 0 8px;word-break:keep-all}
.beud{font-size:13px;line-height:1.55;margin-bottom:4px;word-break:keep-all}.beud .up{display:block;color:var(--green)}.beud .dn{display:block;color:var(--red)}
.bebt{display:block;width:100%;min-height:52px;margin-top:8px;padding:10px 12px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;text-align:left;word-break:keep-all}
.bebt b{display:flex;justify-content:space-between;gap:8px;font-size:15px;line-height:1.4}.bebt b i{font-style:normal;color:var(--gold);white-space:nowrap}.bebt span{display:block;margin-top:2px;font-size:12px;color:var(--muted);line-height:1.45}
.bebt.no{opacity:.55;border-color:var(--muted)}
`;
let put = false; const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
if (on()) css();
const dots = (v) => `<span class="bedot" aria-label="${v.of}달 가운데 ${v.i}달째">${Array.from({ length: v.of }, (_, i) => (i < v.i ? "●" : "○")).join("")}</span>`;
export function home(c) {
  const { S, esc } = c, B = chip(c) || chip2(c), L = [...(on() ? view(S) : []), ...(B ? [B] : [])]; if (!L.length) return ""; css();
  return `<div class="behm${L.length > 1 ? " two" : ""}">${L.map((v) => `<button type="button" data-be="${v.k}"><b>${v.ic} ${esc(v.n)}<small>${v.i}/${v.of}달${L.length > 1 ? (v.did ? " · 다녀옴" : " · 저녁 쓰기") : ""}</small></b><span class="tx">${esc(v.line)}</span><em>${v.did ? "✓" : "›"}</em></button>`).join("")}</div>`;
}
export function win(c, k, ez = false) {
  if (k === "bet" || k === "yb") return;
  const { S, esc, openWin, closeWin, toast, save, render, show, ui } = c, v = view(S).find((x) => x.k === k); if (!v) return;
  const bt = (how, o) => { const w = can(S, k, how); return `<button type="button" class="bebt${w ? " no" : ""}" data-bego="${how}"${w ? ` data-w="${esc(w)}"` : ""}><b>${esc(o.t)}${ez && how === "go" ? " · 두 배" : ""}<i>⚡${o.ap}</i></b><span>${esc(o.tell)}${o.hp ? ` · 스태미너 −${o.hp}` : ""}</span></button>`; };
  openWin(`<h2>${v.ic} ${esc(v.n)} ${dots(v)} <button class="x" data-close>✕</button></h2><div class="beln">${esc(v.line)}</div><div class="beud"><span class="up">▲ ${esc(v.up)}</span>${v.dn ? `<span class="dn">▼ ${esc(v.dn)}</span>` : ""}</div>${v.did ? `<div class="small muted" style="margin-top:8px">이번 달에 한 일: ${esc(v.last)}</div>` : ezBtn(S, ezOk(S, k), ez) + bt("go", v.go) + bt("light", v.light)}`,
    (w) => { w.querySelectorAll("[data-ez]").forEach((b) => (b.onclick = () => win(c, k, !ez))); w.querySelectorAll("[data-bego]").forEach((b) => (b.onclick = () => {
      if (b.dataset.w) return toast([], b.dataset.w); const r = go(S, k, b.dataset.bego, ez && b.dataset.bego === "go"); if (!r.ok) return toast([], r.msg);
      save(); closeWin(); render(); openWin(`<h2>${esc(r.title)} <button class="x" data-close>✕</button></h2><div class="beln">${esc(r.msg)}</div><div class="small" style="line-height:1.7">${r.lines.map(esc).join(" · ")}</div><button class="btn gold" style="width:100%;margin-top:12px;min-height:44px" data-close>좋아요</button>`);
    })); });
}
export function bind(c, q) { q("[data-be]", (el) => win(c, el.dataset.be)); }
 
export function demo(S, h) { const x = /-be_([a-z]+)(?:_(\d))?/.exec(h); if (!x || !EV[x[1]]) return; S.be = {}; if (/-beopen/.test(h)) { const sc = openSc(S, x[1]); if (sc) S.sceneQ = [sc]; return; } const b = open(S, x[1], { now: 1, city: "여수" }); if (!b) return; b.t0 = S.t - ((+x[2] || 1) - 1); if (/-beend/.test(h)) { b.care = /-beend0/.test(h) ? 0 : 3; const sc = []; month(S, [], sc); if (sc[0]) S.sceneQ = [sc[0]]; } }
export function demoFam(S, h) { const x = /-pgood_(p_[a-z0-9]+)/.exec(h), sc = x && famDemo(S, x[1]); if (sc) S.sceneQ = [sc]; }  
