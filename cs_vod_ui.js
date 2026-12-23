// 12-23 VOD 컬렉션 화면(대표 "컬렉션은 따로 창 열어서 관리하는 느낌으로"): 보드 카드 하나(vodCard) → 꽉 차는 창(vodWin). 셈은 engine/cs_vod.js.
// 창은 ui.js openWin 을 그대로 쓴다(잠그지 않는다): ✕ · 휴대폰 뒤로 가기 · 바깥 누르기가 저절로 된다. 표지는 CSS 와 짧은 SVG 선으로만 그린다.
import * as E from "./engine/core.js";
import * as CS from "./engine/cs.js";
import { plain as tagOff } from "./engine/extras.js";
const esc = (t) => tagOff(String(t ?? "")).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const w0 = (v) => `${Math.round(v || 0).toLocaleString("ko-KR")}만`;
// 부문별 색(바탕 두 색 · 선 색)과 그림
const LOOK = {
  essay: { a: "#c8483c", b: "#5e1720", l: "#ffd9c2", svg: `<path d="M26 22h48v62H26z" class="f"/><path d="M34 36h32M34 46h32M34 56h22"/><path d="M58 70l22-26 7 6-22 26-9 3z" class="p"/>` },
  interview: { a: "#2f6fc4", b: "#122653", l: "#cfe4ff", svg: `<path d="M22 28h38v24H40l-9 9v-9h-9z" class="f"/><path d="M50 60h30v20h-7v8l-9-8H50z" class="p"/><path d="M30 37h22M30 44h14"/>` },
  total: { a: "#c08a1e", b: "#4a2c08", l: "#ffedb8", svg: `<path d="M22 84h14V66h14V48h14V30h16" /><path d="M80 30V14l14 6-14 6" class="p"/><circle cx="29" cy="56" r="5" class="f"/>` },
  move: { a: "#7a4fc0", b: "#2a164f", l: "#e8d8ff", svg: `<path d="M24 82V28h26v54z" class="f"/><path d="M58 82V42h22v40z" class="f"/><path d="M34 60h34M60 52l9 8-9 8" class="p"/>` },
};
const CSS = `
#modal .win[data-a6vod]{height:100vh;height:100dvh;max-height:none;border-radius:0;border-width:0 1px;padding:0;background:radial-gradient(120% 42% at 50% 0%,#2b2550 0%,#12142a 60%,#0e1020 100%);animation:none}
.a6v{min-height:100%;padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(26px + env(safe-area-inset-bottom,0px))}
.a6v-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;justify-content:space-between;margin:0 -14px;padding:8px 14px;background:linear-gradient(#262146f2 70%,#26214600)}
.a6v-top b{font-size:18px;letter-spacing:-.02em}.a6v-top small{color:var(--muted);font-size:12px;margin-left:6px;font-weight:400}
.a6v-sum{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:4px 2px 12px}
.a6v-sum .k{font-size:12px;color:var(--muted)}.a6v-sum .v{font-size:30px;font-weight:800;line-height:1.15;color:var(--gold2);letter-spacing:-.02em}
.a6v-sum .d{text-align:right;font-size:12px;color:var(--muted);line-height:1.6}.a6v-sum .d b{font-size:14px}
.a6v-up{color:var(--green)}.a6v-dn{color:var(--orange)}
.a6v-g{display:grid;grid-template-columns:1fr 1fr;gap:12px 12px}
.a6v-c{min-width:0;display:flex;flex-direction:column}
.a6v-cv{position:relative;width:100%;aspect-ratio:4/5;border-radius:6px 12px 12px 6px;overflow:hidden;background:linear-gradient(150deg,var(--a),var(--b));box-shadow:0 10px 22px #0009,inset 0 0 0 1px #ffffff22;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:10px 10px 10px 16px;text-align:left}
.a6v-cv::before{content:"";position:absolute;left:0;top:0;bottom:0;width:7px;background:linear-gradient(90deg,#0006,#ffffff2b 60%,#0003)}
.a6v-cv svg{position:absolute;right:2px;top:20%;width:78%;height:56%;fill:none;stroke:var(--l);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:.5}
.a6v-cv svg .f{fill:#ffffff1f}.a6v-cv svg .p{fill:var(--l);stroke:none;opacity:.85}
.a6v-cv .h{position:relative;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:var(--l)}
.a6v-cv .lv{font-size:11px;font-weight:800;padding:2px 7px;border-radius:999px;background:#0007;color:#fff;white-space:nowrap}
.a6v-cv .t{position:relative;font-size:16.5px;font-weight:800;line-height:1.28;letter-spacing:-.03em;text-shadow:0 2px 8px #000a;word-break:keep-all}
.a6v-cv .y{display:block;font-size:10.5px;font-weight:500;color:var(--l);opacity:.9;margin-top:4px;letter-spacing:0}
.a6v-cv.q2{box-shadow:0 10px 22px #0009,inset 0 0 0 2px #dfe6ff99}.a6v-cv.q2 .lv{background:#e6ebff;color:#1b2142}
.a6v-cv.q3{box-shadow:0 10px 26px #000a,inset 0 0 0 2px #ffd76a}.a6v-cv.q3 .lv{background:linear-gradient(#ffe59a,#f0aa2a);color:#2a1a00}
.a6v-cv.q3::after{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 44%,#fff5 50%,transparent 56%);transform:translateX(-60%);animation:a6vS 5s ease-in-out infinite}
.a6v-cv.o1{filter:saturate(.62) brightness(.88)}.a6v-cv.o2{filter:saturate(.25) brightness(.74)}
.a6v-cv.no{background:repeating-linear-gradient(135deg,#ffffff07 0 8px,#ffffff02 8px 16px);box-shadow:inset 0 0 0 1.5px #ffffff2e;border-radius:8px;color:var(--muted)}
.a6v-cv.no::before{display:none}.a6v-cv.no{padding-left:12px}.a6v-cv.no .h{color:var(--c,#cbd0ea)}.a6v-cv.no svg{opacity:.2;stroke:#cbd0ea}.a6v-cv.no svg .p{fill:#cbd0ea}.a6v-cv.no .t{color:#c4c8e2;font-size:14px;font-weight:700;text-shadow:none}
.a6v-cv.pop{animation:a6vP .5s cubic-bezier(.2,1.5,.4,1)}
.a6v-pg{position:relative;height:5px;border-radius:4px;background:#ffffff1c;margin-top:7px;overflow:hidden}.a6v-pg i{display:block;height:100%;background:var(--gold)}
.a6v-m{display:flex;justify-content:space-between;align-items:baseline;margin-top:9px;font-size:12px;color:var(--muted)}.a6v-m b{font-size:16px;color:var(--fg)}
.a6v-b{height:6px;border-radius:4px;background:#ffffff18;overflow:hidden;margin:3px 0 8px}.a6v-b i{display:block;height:100%;border-radius:4px;background:var(--green)}.a6v-b.o1 i{background:#f0c04e}.a6v-b.o2 i{background:var(--orange)}
.a6v-c .btn{width:100%;min-height:44px;margin-top:auto;font-size:13px;padding:6px 8px;flex-direction:column;gap:0;line-height:1.3}
.a6v-c .btn small{font-size:11px;font-weight:600;opacity:.85}
.a6v-w{font-size:11.5px;color:var(--muted);margin-top:5px;line-height:1.4;min-height:14px;text-align:center}
.a6v-n{margin-top:18px;padding:11px 12px;border-radius:12px;background:#ffffff0b;font-size:12.5px;color:#c9cce3;line-height:1.6}
.a6v-lv{margin-top:8px;display:grid;gap:5px}.a6v-lv div{display:grid;grid-template-columns:62px 44px 1fr;gap:6px;align-items:baseline;font-size:12px}.a6v-lv b{color:var(--gold2)}.a6v-lv span:last-child{color:var(--muted);font-size:11.5px;display:flex;flex-wrap:wrap;gap:0 9px}.a6v-lv i{font-style:normal;white-space:nowrap}
.a6v-open{display:block;width:100%;text-align:left;padding:0}
.a6v-row{display:flex;gap:7px;margin:8px 0 6px}.a6v-s{flex:1;min-width:0;aspect-ratio:4/5;border-radius:3px 7px 7px 3px;background:linear-gradient(150deg,var(--a),var(--b));box-shadow:inset 3px 0 0 #0004,inset 0 0 0 1px #ffffff22;display:flex;flex-direction:column;justify-content:space-between;padding:6px 6px 6px 9px;font-size:11px;font-weight:700;color:var(--l)}
.a6v-s.o1{filter:saturate(.62) brightness(.88)}.a6v-s.o2{filter:saturate(.25) brightness(.74)}.a6v-s.no{background:none;box-shadow:inset 0 0 0 1.5px var(--line);color:var(--muted)}.a6v-s em{font-style:normal;font-size:10.5px;color:#fff}.a6v-s.no em{color:var(--muted)}
.a6v-go{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}.a6v-go b{color:var(--gold)}
@keyframes a6vS{0%,60%{transform:translateX(-60%)}100%{transform:translateX(60%)}}
@keyframes a6vP{0%{transform:scale(.86) rotate(-2deg)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.a6v-cv.q3::after,.a6v-cv.pop{animation:none}}
`;
function css() { if (typeof document === "undefined" || document.getElementById("a6vod-css")) return; const st = document.createElement("style"); st.id = "a6vod-css"; st.textContent = CSS; document.head.appendChild(st); }
const tone = (k) => { const L = LOOK[k]; return `--a:${L.a};--b:${L.b};--l:${L.l}`; };
const diff = (a, b) => { const d = Math.round(a - b); return !d ? `<b>지난달과 같음</b>` : `<b class="${d > 0 ? "a6v-up" : "a6v-dn"}">지난달보다 ${d > 0 ? "+" : "−"}${w0(Math.abs(d))}</b>`; };
export const vodOn = (S) => !!CS.VOD && !!S.cs?.open && (CS.VOD.cardOn(S) || Object.keys(S.cs.vod?.p || {}).length > 0 || S.cs.vod?.income > 0);

// 보드 카드: 작은 표지 넷 + 이번 달 돈. 통째로 누르면 창이 열린다
export function vodCard(S, card) {
  if (!vodOn(S)) return ""; css(); const V = CS.VOD.view(S);
  return card("vod", "VOD 컬렉션", `${V.n}/4편`, `<button class="a6v-open" data-vodopen aria-label="VOD 컬렉션 열기"><div class="a6v-row">${V.L.map((x) => `<span class="a6v-s ${x.on ? `o${x.old}` : "no"}" style="${tone(x.k)}"><span>${esc(x.n)}</span><em>${x.on ? `수준 ${x.lv}` : x.pg ? `촬영 ${x.pg}%` : "빈 자리"}</em></span>`).join("")}</div>
    <div class="a6v-go"><span>${V.sum > 0 ? `이번 달 <b>${w0(V.sum)}</b>` : V.n ? "이번 달 0만" : "아직 올린 영상이 없어요"}${V.stale ? ` · <span class="a6v-dn">손볼 편 ${V.stale}</span>` : ""}</span><span class="btn sm">열기</span></div></button>`);
}
function html(S, hot) {
  const V = CS.VOD.view(S), ap = E.apCost(S, "cs_vod");
  const cell = (x) => {
    const why = E.canAct(S, "cs_vod", x.arg), L = LOOK[x.k], svg = `<svg viewBox="0 0 100 100" aria-hidden="true">${L.svg}</svg>`;
    if (!x.on) return `<div class="a6v-c"><div class="a6v-cv no" style="${tone(x.k)};--c:${L.l}">${svg}<div class="h"><span>${esc(x.n)}</span></div><div class="t">${x.pg ? `촬영 ${x.pg}%<div class="a6v-pg"><i style="width:${Math.min(100, x.pg)}%"></i></div>` : "빈 표지"}</div></div>
      <div class="a6v-m"><span>지금 찍으면</span><b>수준 ${x.now.lv}</b></div><div style="height:8px"></div>
      <button class="btn ${why ? "" : "gold"}" data-vodact="${x.arg}" ${why ? "disabled" : ""}>${x.pg ? "이어서 촬영하기" : "촬영하기"}<small>⚡${ap}</small></button><div class="a6v-w">${why ? esc(why) : ""}</div></div>`;
    const q = x.lv >= 8 ? 3 : x.lv >= 5 ? 2 : 1;
    return `<div class="a6v-c"><div class="a6v-cv q${q} o${x.old}${hot === x.k ? " pop" : ""}" style="${tone(x.k)}">${svg}<div class="h"><span>${esc(x.n)}</span><span class="lv">수준 ${x.lv}</span></div><div class="t">${esc(x.title)}<span class="y">${x.yr}년 공개${x.u ? ` · ${x.u}번 고침` : ""}</span></div></div>
      <div class="a6v-m"><span>이번 달</span><b>${w0(x.pay)}</b></div><div class="a6v-m" style="margin-top:3px"><span>신선함</span><span>${x.fresh}%</span></div><div class="a6v-b o${x.old}"><i style="width:${x.fresh}%"></i></div>
      <button class="btn ${why ? "" : "gold"}" data-vodact="${x.arg}" ${why ? "disabled" : ""}>업데이트하기<small>⚡${ap} · ${w0(V.cost)}</small></button><div class="a6v-w">${why ? esc(why) : x.to > x.lv ? `고치면 수준 ${x.lv} → ${x.to}` : ""}</div></div>`;
  };
  return `<div class="a6v"><div class="a6v-top"><span><b>VOD 컬렉션</b><small>${V.n}/4편</small></span><button class="x" data-close aria-label="닫기">✕</button></div>
    <div class="a6v-sum"><div><div class="k">이번 달 들어올 돈</div><div class="v">${w0(V.sum)}</div></div><div class="d">${V.sum || V.lm ? diff(V.sum, V.lm) : ""}${V.bk ? `<br>책 인세 ${w0(V.bk)} 포함` : ""}${V.ease ? `<br>예전 판매분 ${w0(V.ease)} 포함` : ""}</div></div>
    <div class="a6v-g">${V.L.map(cell).join("")}</div>
    <div class="a6v-n">올리고 아홉 달은 잘 팔리고, 그 뒤로 달마다 조금씩 덜 팔려요. 업데이트하면 다시 새것이 되고 수준도 지금 내 수준으로 올라가요.${V.capped ? " 네 편 합친 수입은 지금이 끝이에요." : ""}
      <div class="a6v-lv">${V.L.map((x) => `<div><span>${esc(x.n)}</span><b>수준 ${x.now.lv}</b><span>${x.now.why.map(([n, v]) => `<i>${esc(n)} ${v}</i>`).join(" ")}</span></div>`).join("")}</div></div></div>`;
}
export function vodWin(S, api) {
  if (!vodOn(S)) return; css();
  const bind = (w) => {
    w.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => api.closeWin());
    w.querySelectorAll("[data-vodact]").forEach((b) => b.onclick = () => { const a = b.dataset.vodact; if (E.canAct(S, "cs_vod", a)) return; api.doAct("cs_vod", a); draw(a.replace("up:", "")); });
  };
  const draw = (hot) => {
    const old = document.querySelector("#modal .win[data-a6vod]"); if (hot) { if (!old) return; const top = old.scrollTop; old.innerHTML = html(S, hot); bind(old); old.scrollTop = top; return; } // 행동 뒤 장면이 떴으면 창은 이미 바뀌었다
    api.openWin(html(S), (m) => { const w = m.querySelector(".win"); w.setAttribute("data-a6vod", "1"); bind(w); });
  };
  draw();
}
