// 12-26 분기 규칙 화면(규칙 engine/qrule.js)
// strip(c): 홈 · 투잡 화면 맨 위 띠. c = { S, QR, esc }. 누르는 일은 본담당이 [data-qrw] 에 open 을 건다
// open(c): 자세히 창. c = { S, QR, esc, openWin, closeWin } → Promise(닫으면 resolve). S.qr.sw · S.qr.sn 을 적는다(저장은 부른 쪽)
// due(S): 처음 보는 규칙의 달이라 저절로 띄울 때면 true
// chip(c, id): 행동 칸의 배수 표시. c = { S, QR, side(id) }
const CSS = `
.a6qr-s{display:block;width:100%;min-height:52px;margin:0 0 10px;padding:7px 10px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;font-size:12px;line-height:1.4;text-align:left;word-break:keep-all;letter-spacing:-.01em}
.a6qr-s span{display:block}
.a6qr-s .h{display:flex;align-items:center;gap:6px;margin-bottom:1px}.a6qr-s .h small{font-size:12px;color:var(--muted)}.a6qr-s .h b{font-size:14px;color:var(--gold)}.a6qr-s .h i{margin-left:auto;font-style:normal;color:var(--muted)}
.a6qr-s .up,.a6qr-w .up{color:var(--green)}.a6qr-s .dn,.a6qr-w .dn{color:var(--red)}
.a6qr-s .x{color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.a6qr-w{text-align:center}.a6qr-w .ic{font-size:44px;line-height:1.2}.a6qr-w small{display:block;font-size:12px;color:var(--muted)}.a6qr-w h2{display:block;margin:2px 0 10px;color:var(--gold)}
.a6qr-w .t{margin:0 0 12px;font-size:15px;line-height:1.7}
.a6qr-w .r{display:flex;gap:8px;text-align:left;padding:10px 12px;margin-top:8px;border-radius:10px;background:var(--panel2);font-size:14px;line-height:1.55}
.a6qr-w .e{margin:12px 0 0;font-size:12px;color:var(--muted)}
.a6qr-w .btn{width:100%;min-height:48px;margin-top:10px}
em.a6qr-c{display:inline-block;margin-left:4px;padding:0 5px;border-radius:6px;border:1px solid currentColor;font-style:normal;font-size:12px;font-weight:800;line-height:1.35;white-space:nowrap}
.os-grid button{position:relative}.os-grid em.a6qr-c{position:absolute;left:1px;top:2px;margin:0;padding:0 2px;border:0;background:var(--panel2);letter-spacing:-.05em;line-height:1.3}
.a6qr-s.hm{margin:0}@media (max-height:740px){.a6qr-s.hm{min-height:44px;padding:4px 10px}.a6qr-s.hm .up,.a6qr-s.hm .dn,.a6qr-s.hm .x{display:none}.a6qr-s.hm .h{margin:0;min-height:34px}} /* 홈은 한 화면: 낮은 화면이면 이름 한 줄만(누르면 자세히) */
em.a6qr-c.up{color:var(--green)}em.a6qr-c.dn{color:var(--red)}
`;
let put = false;
const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };

export function strip(c, home) {
  const { S, QR, esc } = c, v = QR.view(S); if (!v) return ""; css();
  return `<button type="button" class="a6qr-s${home ? " hm" : ""}" data-qrw="1" aria-label="${esc(`이번 달 규칙 ${v.n}. 좋아지는 것: ${v.up}. 나빠지는 것: ${v.dn}. 자세히 보기`)}"><span class="h"><span aria-hidden="true">${v.ic}</span><small>이번 달 규칙</small><b>${esc(v.n)}</b><i aria-hidden="true">›</i></span><span class="up">▲ ${esc(v.up)}</span><span class="dn">▼ ${esc(v.dn)}</span>${v.x ? `<span class="x">${esc(v.x)}</span>` : ""}</button>`;
}
export function due(S) { const q = S?.qr; return !!(q?.id && q.t === S.t && q.sw !== S.t && !q.sn?.[q.id]); }
export function open(c) {
  const { S, QR, esc, openWin, closeWin } = c, v = QR.view(S); if (!v) return Promise.resolve(); css();
  S.qr.sw = S.t; (S.qr.sn ||= {})[v.id] = 1;
  return new Promise((done) => {
    openWin(`<div class="a6qr-w"><div class="ic" aria-hidden="true">${v.ic}</div><small>이번 달 규칙</small><h2>${esc(v.n)}</h2><p class="t">${esc(v.t)}</p>
    <div class="r up"><span aria-hidden="true">▲</span><span>${esc(v.up)}</span></div><div class="r dn"><span aria-hidden="true">▼</span><span>${esc(v.dn)}</span></div>${v.x ? `<div class="r"><span>${esc(v.x)}</span></div>` : ""}
    <p class="e">다음 달이면 원래대로 돌아와요</p><button type="button" class="btn gold" data-ok>알겠어요</button></div>`, (el) => { el.querySelector(".a6qr-w [data-ok]").onclick = () => { closeWin(); done(); }; }, true, true);
  });
}
export function chip(c, id) {
  const { S, QR, side } = c, l = QR.look(S, id, !!side?.(id)); if (!l) return ""; css();
  return `<em class="a6qr-c ${l.up ? "up" : "dn"}" aria-label="이번 달 효과 ${l.t}">${l.t}</em>`;
}
