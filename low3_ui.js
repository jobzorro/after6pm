 
const R = ["햇살방", "구름방"]; let put = false;
const CSS = `
.l3k{display:flex;align-items:center;gap:10px;padding:8px 10px;margin:0 0 6px;border:1px solid var(--line);border-radius:12px;background:var(--panel);word-break:keep-all}
.l3k>div{flex:1;min-width:0}.l3k b{font-size:14px}.l3k u{text-decoration:none;font-size:12px;color:var(--muted);margin-left:6px}
.l3k p{margin:2px 0 0;font-size:13px;line-height:1.45}.l3k p.h{color:var(--muted);font-size:12px}
.l3k span{display:flex;gap:4px;flex:none}
.choices .l3k span button{display:flex;align-items:center;justify-content:center;width:46px;min-width:46px;min-height:48px;margin:0;padding:2px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--fg);font:inherit;font-size:12px;text-align:center}
.choices .l3k span button[aria-pressed=true]{background:var(--gold);border-color:var(--gold);color:#1b1408;font-weight:800}
.l3r{display:flex;gap:8px;margin:8px 0}.l3r div{flex:1;min-width:0;min-height:52px;padding:8px 10px;border:1px dashed var(--gold);border-radius:12px;font-size:13px;line-height:1.45;word-break:keep-all}.l3r small{display:block;color:var(--gold);font-weight:800;font-size:12px}
.scwin .scene .choices:has(.l3){position:static;box-shadow:none} /* 키 작은 휴대폰에서 단추 칸이 글을 덮던 것 */
.l3b{position:sticky;bottom:-1px;padding:6px 0 2px;background:var(--panel)}
.choices .l3go{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;text-align:center;background:var(--gold);border-color:var(--gold);color:#1b1408;font-weight:800}.choices .l3go[disabled]{opacity:1;background:transparent;border-color:var(--line);color:var(--muted);font-weight:400}`;
const css = () => { if (put) return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
export const html = (sc, esc) => { css(); const n = sc.rooms.kids.length, a = Math.floor(n / 2); return `<div class="l3">${sc.rooms.kids.map((k) => `<div class="l3k"><div><b>${esc(k.n)}</b><u>${esc(k.k)}</u><p>${esc(k.on || "")}</p></div><span>${R.map((r, i) => `<button type="button" data-l3="${esc(k.id)}:${i}" aria-pressed="false" aria-label="${esc(k.n)} ${r}에 넣기">${r.slice(0, 2)}</button>`).join("")}</span></div>`).join("")}
  <div class="l3b"><div class="l3r">${R.map((r, i) => `<div data-l3r="${i}"><small>${r}</small><span></span></div>`).join("")}</div><button data-ch="0" class="l3go" disabled><span>${n % 2 ? `한 방에 ${a}마리, 다른 방에 ${n - a}마리` : `한 방에 ${a}마리씩`}</span></button></div></div>`; };
export function bind(root, sc) {
  const box = root.querySelector(".l3"); if (!box || box._on) return; box._on = 1; const at = {}, K = sc.rooms.kids, go = box.querySelector(".l3go"), need = go.textContent, a = Math.floor(K.length / 2);
  const draw = () => {
    for (const b of box.querySelectorAll("[data-l3]")) { const [k, i] = b.dataset.l3.split(":"); b.setAttribute("aria-pressed", String(at[k] === +i)); }
    const L = [0, 1].map((i) => K.filter((k) => at[k.id] === i)); box.querySelectorAll("[data-l3r] span").forEach((x, i) => { x.textContent = L[i].map((k) => k.n).join(" · ") || "비어 있다"; });
    const ids = L.map((l) => l.map((k) => k.id)), key = (q) => q.slice().sort().join(), ix = L[0].length + L[1].length === K.length ? sc.rooms.cb.findIndex((q) => key(q) === key(ids[0]) || key(q) === key(ids[1])) : -1;
    go.disabled = ix < 0; if (ix >= 0) go.dataset.ch = ix; go.querySelector("span").textContent = ix >= 0 ? "이대로 낮잠 시간" : need;
  };
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-l3]"); if (!b) return; const [k, i] = b.dataset.l3.split(":"); at[k] = at[k] === +i ? undefined : +i;
    const n = [0, 1].map((j) => K.filter((q) => at[q.id] === j).length); if (n[+i] === K.length - a && at[k] === +i) for (const q of K) if (at[q.id] == null) at[q.id] = 1 - i;   draw(); });
  draw();
}
