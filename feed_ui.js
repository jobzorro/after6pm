 
import * as F from "./engine/feed.js"; import { CHAR } from "./engine/core.js"; import * as GEN from "./gen/data.js";
const CSS = `
.fdst{display:flex;gap:10px;overflow-x:auto;margin:0 0 8px;padding:2px 2px 4px;scrollbar-width:none}.fdst::-webkit-scrollbar{display:none}
.fdst button{flex:none;width:60px;min-height:44px;padding:0;border:0;background:none;color:var(--fg);font:inherit;font-size:12px;line-height:1.2;text-align:center}
.fdst i{display:block;width:54px;height:54px;margin:0 auto 4px;padding:2px;border:2px solid var(--gold);border-radius:50%;overflow:hidden}
.fdst i img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%}
.fdst button.sn i{border-color:var(--line,var(--muted))}
.fdst span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fdp{margin:0 0 18px}
.fdp .hd{display:flex;align-items:center;gap:8px;margin-bottom:8px}.fdp .hd i{flex:none;width:36px;height:36px;border-radius:50%;overflow:hidden}.fdp .hd i img{width:100%;height:100%;object-fit:cover;object-position:50% 10%}
.fdp .hd b{font-size:14px}.fdp .hd small{display:block;color:var(--muted);font-size:12px}
.fdp .ph{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:var(--panel)}
.fdp .bt{display:flex;gap:8px;margin:8px 0 6px}.fdp .bt button{min-height:44px;padding:0 14px;border:1px solid var(--line,var(--muted));border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;font-size:13px}.fdp .bt button.on{color:#ff6b8a;border-color:#ff6b8a}
.fdp .tx{font-size:15px;line-height:1.6;word-break:keep-all}.fdp .tg{color:var(--blue);font-size:12px;margin-top:2px}.fdp .cm{font-size:13px;line-height:1.55;color:var(--muted);margin-top:4px;word-break:keep-all}.fdp .cm b{color:var(--fg)}
`;
let put = false; const css = () => { if (put) return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
let C = null; const seen = new Set();
const num = (S, id, pid) => { let h = 7; for (const ch of S.seed + pid + id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const crew = /^s\d+_/.test(pid); return crew ? 900 + (h % 9000) : 8 + (h % 90); };
const nick = (S, pid, k) => { const N = GEN.IG_POSTS?.nick || [], h = num(S, "nk", pid); return N.length ? N[(h * 7 + k * 13) % N.length] : ""; };  
const ago = (i) => ["방금", "어제", "사흘 전", "닷새 전", "일주일 전", "보름 전"][i] || "이번 달";
export function strip(c) {
  const L = F.list(c.S); if (!L.length) return ""; C = c; css();
  return `<div class="fdst" aria-label="이번 달 소식">${L.map(([id, p], i) => `<button type="button" class="${seen.has(c.S.seed + p + c.S.t) ? "sn" : ""}" data-fd="${i}" aria-label="${c.esc(CHAR[id].name)}의 소식"><i><img src="img/ig/${c.esc(F.find(p).p)}.webp" alt="" loading="lazy" decoding="async"></i><span>${c.esc(CHAR[id].name)}</span></button>`).join("")}</div>`;
}
function card(i) {
  const { S, esc, face } = C, [id, pid] = F.list(S)[i], p = F.find(pid), on = F.liked(S, i), mine = S.pf?.cm === i && S.pf?.cmT === S.t, can = F.canCm(S);
  return `<div class="fdp" data-fdp="${i}"><div class="hd"><i>${face(id)}</i><div><b>${esc(CHAR[id].name)}</b><small>${ago(i)}</small></div></div><img class="ph" src="img/ig/${esc(p.p)}.webp" alt="" loading="lazy" decoding="async">
    <div class="bt"><button type="button" class="${on ? "on" : ""}" data-fdh="${i}" aria-pressed="${on}">${on ? "♥" : "♡"} ${(num(S, id, pid) + (on ? 1 : 0)).toLocaleString()}</button>${can ? `<button type="button" data-fdc="${i}">댓글 달기</button>` : ""}</div>
    <div class="tx">${esc(p.tx)}</div>${p.t?.length ? `<div class="tg">${p.t.map((t) => "#" + esc(t)).join(" ")}</div>` : ""}${(p.cm || []).map((t, k) => `<div class="cm"><b>${esc(nick(S, pid, k))}</b> ${esc(typeof t === "string" ? t : t.t || "")}</div>`).join("")}${mine ? `<div class="cm"><b>나</b> ${esc(S.pf.my || "")}</div><div class="cm"><b>${esc(CHAR[id].name)}</b> ${esc(S.pf.re || "")}</div>` : ""}</div>`;
}
function open(i) {
  const { S, openWin } = C, L = F.list(S); if (!L[i]) return; L.forEach((q) => seen.add(S.seed + q[1] + S.t));
  openWin(`<h2>이번 달 소식 <button class="x" data-close>✕</button></h2>${L.map((_, k) => card(k)).join("")}`, (w) => { bind(w); if (i) w.querySelector(`[data-fdp="${i}"]`)?.scrollIntoView({ block: "start" }); });
}
function bind(w) {
  w.querySelectorAll("[data-fdh]").forEach((b) => (b.onclick = () => { const i = +b.dataset.fdh; F.heart(C.S, i); C.save(); swap(w, i); }));
  w.querySelectorAll("[data-fdc]").forEach((b) => (b.onclick = () => { const i = +b.dataset.fdc, r = F.comment(C.S, i); if (!r) return; C.save(); w.querySelectorAll("[data-fdc]").forEach((x) => x.remove()); swap(w, i); if (r.g) C.toast([`${CHAR[r.id].name} 호감 +${Math.max(1, Math.round(r.g))}`], ""); }));
}
function swap(w, i) { const o = w.querySelector(`[data-fdp="${i}"]`); if (!o) return; const t = document.createElement("div"); t.innerHTML = card(i); o.replaceWith(t.firstElementChild); bind(w); }
if (typeof document !== "undefined") document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-fd]"); if (b && C) open(+b.dataset.fd); });
