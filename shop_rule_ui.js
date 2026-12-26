// 12-25 우리 가게 규칙: 장면의 한 줄과 투잡 화면 맨 아래 카드(규칙 engine/shop_rule.js)
import * as RULE from "./engine/shop_rule.js";
const CSS = `.a6rl-h{margin:10px 0 2px;padding:9px 12px;border-radius:10px;border:1px dashed var(--gold);font-size:13px;line-height:1.55;word-break:keep-all}
.a6rl h3{margin:0 0 6px;font-size:15px}.a6rl .r{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.a6rl .r div{flex:1;min-width:0;word-break:keep-all}.a6rl .r small{display:block;color:var(--muted);font-size:12px}.a6rl .r b{font-size:14px;font-weight:700}.a6rl .r .btn{min-height:44px;white-space:nowrap}`;
let put = false;
const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
export function hint(S, sc, esc) { let t = ""; try { t = RULE.hint(S, sc); } catch (e) { console.warn(e); } if (!t) return ""; css(); return `<div class="a6rl-h">${esc(t)}</div>`; }
export function card(S, job, esc) {
  const L = RULE.list(S, job); if (!L.length) return ""; css();
  return `<div class="card a6rl"><h3>${RULE.word(job)}</h3>${L.map((x) => `<div class="r"><div><small>${esc(x.n)}${x.c ? ` · ${x.c}번 이대로` : ""}</small><b>${esc(x.l)}</b></div><button class="btn sm" data-rldrop="${esc(x.k)}">다시 정하기</button></div>`).join("")}</div>`;
}
export function bind(S, { save, render, toast }) {
  document.querySelectorAll("#app [data-rldrop]").forEach((b) => (b.onclick = () => { if (!RULE.drop(S, b.dataset.rldrop)) return; save(); render(); toast([], "규칙을 풀었어요. 다음에 그 일이 오면 새로 골라요"); }));
}
