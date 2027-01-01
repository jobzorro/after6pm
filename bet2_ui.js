 
import { on, live, view, why, go, demo as engDemo, TXT } from "./engine/bet2.js"; import { ezBtn } from "./bet_ui.js";
const CSS = `
.y2top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:2px 0 8px;line-height:1.2}.y2top b{font-size:26px;color:var(--gold);font-variant-numeric:tabular-nums}.y2top span{font-size:13px;color:var(--muted)}
.y2cell{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 12px;margin:4px 0 8px}.y2cell.one{grid-template-columns:1fr}.y2cell .n{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:3px}.y2cell .n b{color:var(--text)}
.y2cell .d{display:flex;flex-wrap:wrap;gap:3px}.y2cell .d i{display:block;width:13px;height:13px;border-radius:3px;background:var(--panel3);opacity:.6}.y2cell .d i.o{background:var(--gold);opacity:1}.y2cell .d.t i{width:7px;height:9px;border-radius:2px}
.y2bar{margin:7px 0}.y2bar .n{display:flex;justify-content:space-between;gap:8px;font-size:13px;line-height:1.4}.y2bar .n b{font-variant-numeric:tabular-nums}.y2bar .n b.k{color:var(--green)}
.y2bar .m{position:relative;height:9px;margin-top:3px;border-radius:5px;background:var(--panel3)}.y2bar .m i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--gold)}.y2bar .m i.k{background:var(--green)}.y2bar .m u{position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--text);opacity:.7}
.y2tug .e{display:flex;justify-content:space-between;font-size:13px}.y2tug .m{position:relative;height:18px;margin:5px 0 8px;border-radius:9px;background:#5d6b86;overflow:hidden}.y2tug .m i{position:absolute;left:0;top:0;bottom:0;background:var(--gold)}.y2tug .m u{position:absolute;top:0;bottom:0;width:2px;background:#fff}
.y2goal{margin:6px 0 0;font-size:12px;line-height:1.5;color:var(--muted);word-break:keep-all}.y2wx{margin-top:8px;padding:8px 10px;border-radius:10px;background:var(--panel3);font-size:13px;line-height:1.45;word-break:keep-all}
`;
let put = false, EZ = false; const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
export function chip(c) { const { S } = c, v = on() && live(S) ? view(S) : null; return v ? { k: "yb", ic: v.ic, n: v.n, line: line(v), i: v.i, of: v.of, did: v.did } : null; }
const line = (v) => { const V = v.V; if (V.tug) return `${V.tug.n} ${V.tug.x} / ${V.tug.win}`; if (V.big != null) return `${V.big}${/^\//.test(V.of) ? " " : ""}${V.of} · ${V.sub}`; return V.bars.map((b) => `${b.n} ${b.v}`).join(" · "); };
const gauge = (c, V) => {
  const e = c.esc; let h = V.big != null ? `<div class="y2top"><span><b>${V.big}</b> ${e(V.of)}</span><span>${e(V.sub || "")}</span></div>` : V.sub ? `<div class="btkv"><span>${e(V.sub)}</span></div>` : "";
  if (V.cells) h += `<div class="y2cell${V.cells.length < 2 ? " one" : ""}">${V.cells.map((x) => { const t = x.tiny, n = t ? 25 : x.of, k = t ? Math.round(x.v / x.of * n) : x.v; return `<div><div class="n"><span>${e(x.n)}</span><b>${x.v}/${x.of}</b></div><div class="d${t ? " t" : ""}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? "o" : ""}"></i>`).join("")}</div></div>`; }).join("")}</div>`;
  if (V.bars) h += V.bars.map((x) => `<div class="y2bar"><div class="n"><span>${e(x.n)}</span><b class="${x.ok ? "k" : ""}">${x.t || x.v}${x.need ? ` / ${x.need}` : ""}${x.ok ? " ✓" : ""}</b></div><div class="m"><i class="${x.ok ? "k" : ""}" style="width:${Math.min(100, x.v)}%"></i>${x.need ? `<u style="left:${x.need}%"></u>` : ""}</div></div>`).join("");
  if (V.tug) h += `<div class="y2tug"><div class="e"><b>${e(V.tug.me)} ${V.tug.x}</b><span>${e(V.tug.you)} ${100 - V.tug.x}</span></div><div class="m"><i style="width:${V.tug.x}%"></i><u style="left:${V.tug.win}%"></u></div></div>`;
  return h;
};
const head = (c, v) => `${gauge(c, v.V)}<div class="btkv"><span>기한 <b>${v.i}/${v.of}달</b></span><span>건 돈 <b>${c.won(v.st)}</b></span><span>돌아온 돈 <b>${c.won(v.got)}</b></span>${v.hr ? `<span>한 주 <b>+${v.hr}시간</b></span>` : ""}</div><div class="y2goal">${c.esc(v.goal)}</div>`;
const row = (c, o, w, ap, m) => `<button type="button" class="btgo${w ? " no" : ""}" data-ybgo="${o.k}"${w ? ` data-w="${c.esc(w)}"` : ""}><b><span style="display:inline;margin:0;font-size:15px">${o.ic} ${c.esc(o.n)}</span><i>⚡${ap}${m > 1 ? " · 두 배" : ""}</i></b><span>${c.esc(o.d)}</span>${o.sea ? `<span class="se">${c.esc(o.sea)}</span>` : ""}${o.u ? `<span class="u">${c.esc(o.u)}</span>` : ""}<span class="c">${c.esc([o.b, o.tell].filter(Boolean).join(" · "))}</span></button>`;
const list = (c, v) => v.did ? `<div class="small muted" style="margin-top:8px">이번 달에 한 일: ${c.esc(v.last)}</div>` : (v.wx ? `<div class="y2wx">${c.esc(v.wx)}</div>` : "") + ezBtn(c.S, v.ez, EZ) + v.L3.map((o) => row(c, o, why(c.S, o.k, EZ && v.ez), v.ap, EZ && v.ez ? 2 : 1)).join("") + (v.start ? row(c, { k: "start", ic: "📖", n: v.start.n, d: v.start.d, tell: "열고 나면 쌓아 둔 화로 버틴다" }, why(c.S, "start"), 1, 1) : "");
export function win(c) { const v = view(c.S); if (!v || v.ph !== "on") return; css(); EZ = false; c.openWin(`<h2>${v.ic} ${c.esc(v.n)} <button class="x" data-close>✕</button></h2>${head(c, v)}<div data-ybl>${list(c, v)}</div>`, (w) => wire(c, w)); }
function wire(c, w) {
  const { S } = c, redraw = () => { const L = w.querySelector("[data-ybl]"); if (L) { L.innerHTML = list(c, view(S)); wire(c, w); } };
  w.querySelectorAll("[data-ez]").forEach((b) => (b.onclick = () => { EZ = !EZ; redraw(); }));
  w.querySelectorAll("[data-ybgo]").forEach((b) => (b.onclick = () => {
    if (b.dataset.w) return c.toast([], b.dataset.w); const v = view(S), r = go(S, b.dataset.ybgo, EZ && v.ez && b.dataset.ybgo !== "start"); EZ = false; if (!r.ok) return c.toast([], r.msg);
    c.save(); if (c.closeWin) c.closeWin(); c.render(); const txt = c.esc(r.msg).replace(/\{지문\}/g, "<br>");
    c.openWin(`<h2>${c.esc(r.title)} <button class="x" data-close>✕</button></h2><div class="beln">${txt}</div><div class="small" style="line-height:1.7">${r.lines.map(c.esc).join(" · ")}</div><button class="btn gold" style="width:100%;margin-top:12px;min-height:44px" data-close>좋아요</button>`);
  }));
}
export function card(c, job) {  
  if (!on()) return ""; const v = view(c.S, job); if (!v) return ""; css(); const e = c.esc;
  if (v.ph === "on") return `<div class="card"><h3>${v.ic} ${e(v.n)} <small>${v.i}/${v.of}달</small></h3>${head(c, v)}${v.did ? list(c, v) : `<button type="button" class="btgo" data-ybopen><b><span style="display:inline;margin:0;font-size:15px">이번 달에 할 일을 고른다</span><i>⚡${v.ap}</i></b><span class="c">${v.L3.length}가지 가운데 하나</span></button>`}</div>`;
  if (v.flaw && v.ph === "lose") return `<div class="card" style="padding:10px 12px"><div class="small"><b>${v.ic} ${e(v.n)}</b> · 뒷정리가 남았다</div><div class="tiny muted">멘탈과 가족이 달마다 조금씩 깎여요 · 앞으로 ${v.flaw}달</div></div>`;
  if (v.aft?.n) return `<div class="card" style="padding:10px 12px"><div class="small"><b>${v.ic} ${e(v.n)}, 그 뒤</b> · 이야기 ${v.aft.n}편</div>${v.aft.cur ? `<div class="tiny muted">'${e(v.aft.cur)}' 소식을 기다리는 중</div>` : ""}</div>`;
  return "";
}
export function bind(c, q) { q("[data-be=\"yb\"]", () => win(c)); q("[data-ybopen]", () => win(c)); }
 
export const ready = () => !!TXT("pr")?.open;
export function demo(S, h) { const x = /-yb_([a-z0-9_]+)/.exec(h), j = (/-ybj_([a-z]+)/.exec(h) || [])[1] || S.sj?.active?.[0]; if (!x || !j) return false; const sc = engDemo(S, x[1], j); S.sceneQ = sc ? [sc] : []; return !!sc; }
