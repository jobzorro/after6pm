// 12-22 스킬 트리 공통 화면(타로에서 만든 것을 투잡마다 끼워 쓰게 넓힘, 대표 "다른 것도 타로처럼 스킬 트리").
// 보드의 '스킬 트리' 카드를 누르면 꽉 차게 열린다. 규칙(찍을 수 있나·값)은 모두 engine/tree.js 에 묻는다. 여기는 그리기와 누르기만.
// 칸 모습: got 찍음 · can 지금 찍을 수 있음 · few 점수 모자람 · dark 아직(어두운 그림만, 이름·조건은 안 쓴다. 대표 결정 12-22) · shut 접어 둔 쪽
// 투잡 파일(tarot_tree_ui.js 등)은 make(cfg) 에 자료만 넘긴다:
//   def 트리 자료(기본 3 · 묶음 하나 6 · 갈래 3~4 × 앞 6·뒤 6) · img 그림 폴더(<갈래>.webp 4x4: 1~12 스킬 · 13 문장, bg.webp 배경) · ic 뿌리·기본·묶음 칸이 쓸 그림 { root, base:[], grp:[] }
//   glow 갈래 빛깔 · root 뿌리 이름 · title 머리 작은 글 · pick 갈래마다 고르는 말 · ask 갈래 고르기 단추·머리 글 · gone 고른 뒤 안내 · done 뒷장이 열린 뜻
//   ix(칸 id, 차례) 그림 번호(없으면 차례 그대로)
//   st(S) 트리 상태 · free(S) 남은 점수 · full(S) 다 찍었나 · take(S,id) 찍기
// 클래스는 trt- 로 시작. 저장 항목은 새로 만들지 않는다.
import * as TREE from "../engine/tree.js";

const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion:reduce)").matches;

export function css() {
  if (typeof document === "undefined" || document.getElementById("trt-css")) return;
  const st = document.createElement("style"); st.id = "trt-css";
  st.textContent = `
.trt-card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:linear-gradient(100deg,#1a1220,#120d16);border:1px solid #6d5636;color:#efe6d8}
.trt-card .em{flex:none;width:52px;height:52px;border-radius:50%;border:2px solid #f3cf86;background-size:400% 400%;box-shadow:0 0 14px var(--g)}.trt-card h3{margin:0}.trt-card .grow{min-width:0}
.trt-orb{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:900 19px/1 "Noto Serif KR",var(--sans);color:#fff;background:radial-gradient(circle at 36% 28%,#ffb7a2,#b3261c 42%,#3d0608 78%);border:2px solid #d9a860;box-shadow:0 0 14px #d2382a99,inset 0 -6px 12px #0008}
.trt-orb.zero{background:radial-gradient(circle at 36% 28%,#776d72,#2d272b 55%,#141115);box-shadow:none;color:#c9c0c3}
.trt-ov{position:fixed;inset:0;z-index:55;background:#07050a;color:#efe6d8;animation:trtIn .25s ease;--g:#e2b566}@keyframes trtIn{from{opacity:0}}
.trt-in{position:relative;height:100%;max-width:520px;margin:0 auto;overflow:hidden;background:#0b080e var(--bg) center/100% 100%}
.trt-hd{position:absolute;inset:0 0 auto;z-index:5;display:flex;gap:12px;align-items:center;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 26px;background:linear-gradient(#0b080e 64%,#0b080e00);pointer-events:none}
.trt-hd>div:first-child{flex:1;min-width:0}.trt-hd b{display:block;font:900 20px/1.25 "Noto Serif KR",var(--sans)}.trt-hd small{color:#b3a695;font-size:13px}.trt-hd .trt-orb{width:52px;height:52px;font-size:23px}
.trt-x{pointer-events:auto;width:44px;height:44px;border-radius:50%;border:1px solid #6d5636;background:#17111acc;font-size:18px}
.trt-sc{position:absolute;inset:0;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none}.trt-sc::-webkit-scrollbar{display:none}
.trt-map{position:relative}.trt-map svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.trt-e{fill:none;stroke-linecap:round}.trt-e0{stroke:#050306;stroke-width:9}.trt-e1{stroke:#4b4148;stroke-width:3}.trt-eb{stroke:#3a3035;stroke-width:3;stroke-dasharray:3 13}
.trt-l1,.trt-l2,.trt-l3{stroke:var(--c);stroke-dasharray:1;stroke-dashoffset:0}.trt-l1{stroke-width:17;opacity:.13}.trt-l2{stroke-width:9;opacity:.34}.trt-l3{stroke:#fff1cf;stroke-width:3.2}
.trt-new{animation:trtDraw .6s ease-out both}@keyframes trtDraw{from{stroke-dashoffset:1}}
.trt-cap{position:absolute;transform:translate(-50%,-50%);font-size:14px;color:#b3a695;white-space:nowrap}
.trt-n{position:absolute;transform:translate(-50%,-50%);padding:0;width:var(--s);height:var(--s);--c:var(--g);border-radius:12px;color:#efe6d8}
.trt-n i{position:absolute;inset:0;display:block;border-radius:inherit;background-size:400% 400%;border:3px solid #6e6066;box-shadow:0 0 0 2px #050306,0 6px 14px #000c,inset 0 0 14px #000}
.trt-n.o{border-radius:50%;--c:#e2b566}.trt-n.em{border-radius:50%}
.trt-n span{position:absolute;top:calc(100% + 7px);left:50%;transform:translateX(-50%);width:max-content;max-width:118px;font-size:14px;line-height:1.25;font-weight:700;text-shadow:0 1px 4px #000,0 0 8px #000}
.trt-n.o span{font-size:13px;max-width:92px}.trt-n.em:not(.gate) span,html.big .trt-n.em:not(.gate) span{font-size:15px;max-width:92px}.trt-n.gate span{font:900 19px/1.25 "Noto Serif KR",var(--sans);max-width:240px}
.trt-n.got i{border-color:#f3cf86;box-shadow:0 0 0 2px #120b08,0 0 0 4px var(--c),0 0 26px 3px var(--c),inset 0 0 8px #0006}.trt-n.got span{color:#ffe9bd}
.trt-n.can i{border-color:#e2b566;filter:saturate(.85) brightness(.9)}
.trt-n.can::before{content:"";position:absolute;inset:-9px;border-radius:inherit;border:2px solid var(--c);box-shadow:0 0 16px var(--c),inset 0 0 12px var(--c);animation:trtPu 1.8s ease-in-out infinite}@keyframes trtPu{50%{opacity:.28;transform:scale(1.06)}}
.trt-n.few i{filter:saturate(.4) brightness(.62)}.trt-n.few span{color:#c9bdb0}
.trt-n.dark i{filter:grayscale(1) brightness(.3);border-color:#37303a}
.trt-n.shut i{filter:grayscale(1) brightness(.38);border-color:#2c262b}.trt-n.shut span{color:#948a87;font-weight:500}
.trt-n.shut::after{content:"";position:absolute;inset:4px;background:#0b080e;clip-path:polygon(46% 0,56% 22%,45% 40%,60% 62%,48% 80%,55% 100%,51% 100%,43% 80%,55% 62%,40% 40%,51% 22%,42% 0)}
.trt-n.half i{box-shadow:0 0 0 2px #050306,0 0 16px var(--c)}.trt-n.sel i{outline:2px solid #fff;outline-offset:5px}
.trt-n em{position:absolute;right:-9px;top:-9px;min-width:27px;height:27px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:700;background:#8f1d17;border:2px solid #d9a860;color:#fff;z-index:2}.trt-n.few em{background:#2d272b;border-color:#6e6066;color:#cfc5c0}
.trt-n u{position:absolute;left:50%;top:-26px;transform:translateX(-50%);text-decoration:none;font-size:12px;font-weight:700;color:#14152b;background:#f5c04e;border-radius:99px;padding:1px 8px;white-space:nowrap}
.trt-n.pop{animation:trtPop .55s .35s ease-out}@keyframes trtPop{30%{transform:translate(-50%,-50%) scale(1.28);filter:brightness(2.1)}}
.trt-sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#ffe9bd;box-shadow:0 0 10px 3px var(--g);pointer-events:none}
.trt-sh{position:absolute;inset:auto 10px calc(10px + env(safe-area-inset-bottom,0px));z-index:6;background:#120d13f5;border:1px solid #7d6238;border-radius:12px;padding:12px;display:grid;grid-template-columns:62px minmax(0,1fr);gap:4px 12px;box-shadow:0 -10px 40px #000}
.trt-sh[hidden]{display:none}.trt-sh .ic{width:62px;height:62px;border-radius:8px;border:2px solid #e2b566;background-size:400% 400%;grid-row:1/3}
.trt-sh b{font:900 18px/1.3 "Noto Serif KR",var(--sans);padding-right:34px}.trt-sh div{font-size:15px;line-height:1.45}.trt-sh small{grid-column:1/-1;font-size:14px;color:#e2a596;margin-top:4px}
.trt-sh .go{grid-column:1/-1;min-height:48px;margin-top:6px;border-radius:6px;border:1px solid #f0c67a;background:linear-gradient(#a52a1d,#6a120d);font-weight:700;font-size:17px;color:#fff4dc}
.trt-sh .x{position:absolute;right:2px;top:2px;width:44px;height:44px;font-size:18px;color:#b3a695}
.trt-ban{position:absolute;inset:32% 0 auto;z-index:8;text-align:center;padding:26px 10px;pointer-events:none;background:linear-gradient(90deg,#0000,#0b080eee 22%,#0b080eee 78%,#0000);opacity:0;font-size:15px}.trt-ban b{display:block;font:900 30px/1.3 "Noto Serif KR",var(--sans);color:#ffe3a6;text-shadow:0 0 22px var(--g)}
.trt-ov button:focus-visible,.trt-card:focus-visible{outline:3px solid #fff;outline-offset:3px}
html.big .trt-n span{font-size:16px;max-width:128px}html.big .trt-n.o span{font-size:14.5px;max-width:98px}html.big .trt-sh div{font-size:17px}html.big .trt-sh small,html.big .trt-hd small{font-size:15.5px}
@media(prefers-reduced-motion:reduce){.trt-ov,.trt-ov *{animation:none!important}}`;
  document.head.appendChild(st);
}

let OPEN = null; // 열려 있는 트리 { back() }. 한 번에 하나만
export const isOpen = () => !!OPEN;
export const back = () => { if (!OPEN) return false; OPEN.back(); return true; };

export function make(cfg) {
const DEF = cfg.def, D = DEF.dirs, DK = Object.keys(D), GRP = Object.values(DEF.groups)[0], GN = GRP.nodes, GLOW = cfg.glow, IC = { root: cfg.ic.root };
for (const k of DK) { [...D[k].s1, ...D[k].s2].forEach((x, i) => { IC[x.id] = [k, cfg.ix ? cfg.ix(x.id, i) : i]; }); IC["@" + k] = [k, 12]; }
DEF.base.forEach((x, i) => { IC[x.id] = cfg.ic.base[i]; }); GN.forEach((x, i) => { IC[x.id] = cfg.ic.grp[i]; });
const DX = DK.length === 2 ? [0.27, 0.73] : DK.length === 3 ? [0.18, 0.5, 0.82] : [0.13, 0.375, 0.625, 0.87];
const iconCss = (id) => { const [k, i] = IC[id] || IC.root; return `background-image:url(${cfg.img}/${k}.webp);background-position:${((i % 4) * 100) / 3}% ${(Math.floor(i / 4) * 100) / 3}%`; };
const hasIcon = (id) => !!IC[id];

// 보드 카드: 누르면 트리가 열린다
function card(c, V) {
  const W = V.tree; if (!W) return ""; const { esc } = c, X = W.st, m = D[X.c1.d], now = W.open.length > 0;
  return `<button class="card trt-card" data-trtopen="${cfg.key}" style="--g:${GLOW[X.c1.d]}"><span class="em" style="${iconCss("@" + X.c1.d)}"></span><span class="grow"><h3>스킬 트리</h3><span class="small muted">${esc(X.c2 ? m.c2 : m.c1)}${(X.c2 ? m.c2 : m.c1).includes(m.n) ? "" : `(${esc(m.n)})`}${now ? ` · <b class="gold">지금 찍을 수 있다</b>` : ""}</span></span>${cfg.full(c.S) ? "" : `<span class="trt-orb${W.free ? "" : " zero"}" aria-label="남은 포인트 ${W.free}">${W.free}</span>`}</button>`;
}

// opt.sc = 갈래 고르기 장면(고르는 중) · opt.lit = "cls2" 새 간판 불 켜기부터 · opt.done = 닫은 뒤 이어 갈 일 · opt.reread = 갈래를 안 고르고 돌아갈 때
function open(c, opt = {}) {
  if (typeof document === "undefined" || OPEN) return false; css();
  const { S, esc } = c, X = cfg.st(S); if (!X || (!X.c1 && !opt.sc)) return false;
  let sel = null, fresh = null, sc = opt.sc || null, timers = [], gone = false; const prev = document.activeElement;
  const later = (f, ms) => { timers.push(setTimeout(() => { if (!gone) f(); }, calm() ? 0 : ms)); };
  const ov = document.createElement("div"); ov.className = "trt-ov"; ov.tabIndex = -1; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "스킬 트리"); ov.style.setProperty("--bg", `url(${new URL(cfg.img + "/bg.webp", document.baseURI)})`);
  ov.innerHTML = `<div class="trt-in"><div class="trt-hd"><div><b></b><small></small></div><div class="trt-orb"></div><button class="trt-x" aria-label="닫기">✕</button></div><div class="trt-sc"><div class="trt-map"></div></div><div class="trt-ban" aria-live="polite"><b></b><span></span></div><div class="trt-sh" aria-live="polite" hidden></div></div>`;
  const $ = (q) => ov.querySelector(q), map = $(".trt-map"), box = $(".trt-sc"), dir = () => X.c1?.d || null, free = () => (X.c1 ? cfg.free(S) : 0);
  const nodes = () => { const d = dir(), L = [{ id: "root", t: "root", x: 0.5, y: 128, s: 78, n: cfg.root }];
    DEF.base.forEach((x, i) => L.push({ ...x, t: "base", x: 0.14, y: 238 + i * 116, s: 56 }));
    GN.forEach((x, i) => L.push({ ...x, t: "grp", i, x: i % 2 ? 0.862 : 0.625, y: 238 + (i >> 1) * 116, s: 56 }));
    DK.forEach((k, i) => L.push({ id: "@" + k, k, t: "dir", x: DX[i], y: d === k ? 664 : 656, s: d === k ? 84 : 66, n: d === k ? D[k].c1 : D[k].n }));
    if (d) { D[d].s1.forEach((x, i) => L.push({ ...x, t: "s1", i, x: i % 2 ? 0.73 : 0.27, y: 828 + (i >> 1) * 134, s: 72 }));
      L.push({ id: "gate", t: "gate", x: 0.5, y: 1240, s: 104, n: X.c2 ? D[d].c2 : "" });
      D[d].s2.forEach((x, i) => L.push({ ...x, t: "s2", i, x: i % 2 ? 0.73 : 0.27, y: 1404 + (i >> 1) * 134, s: 72 }));
      if (DEF.extra && cfg.full(S)) L.push({ id: "@x", t: "x", x: 0.5, y: 1838, s: 84, d: DEF.extra.d, n: `${DEF.extra.n} ${X.x || 0}/${DEF.extra.max || 5}` }); } // 12-23 다 찍은 뒤 남는 점수
    return L; };
  const pairOf = (n) => { const h = TREE.find(DEF, n.id); return h && h.tier !== "base" ? h.line[h.i ^ 1] : null; };
  const state = (n) => { if (n.t === "root") return "got"; if (n.t === "dir") return !dir() ? "can" : n.k === dir() ? "got" : "shut"; if (n.t === "gate") return X.c2 ? "got" : "dark"; if (n.t === "x") return (X.x || 0) >= (DEF.extra.max || 5) ? "got" : free() > 0 ? "can" : "few";
    if (TREE.has(X, n.id)) return "got"; const r = TREE.can(DEF, X, n.id, 99); if (!r.ok) return r.why === "fork" ? "shut" : "dark"; return dir() && TREE.costOf(DEF, X, n.id) <= free() ? "can" : "few"; };
  const draw = () => {
    const W = map.clientWidth || 390, L = nodes(), M = Object.fromEntries(L.map((n) => [n.id, n])), E = [], d = dir(), col = (n) => (n.t === "base" || n.t === "grp" ? "#e2b566" : "var(--g)");
    const add = (a, b, q) => { const A = M[a], B = M[b], sa = state(A), sb = state(B), m = (A.y + B.y) / 2;
      E.push([q || `M${A.x * W} ${A.y}C${A.x * W} ${m} ${B.x * W} ${m} ${B.x * W} ${B.y}`, sa === "got" && sb === "got" ? 1 : sa === "shut" || sb === "shut" ? -1 : 0, B, fresh && fresh === b]); };
    const fork = (from, N) => { for (let i = 0; i < N.length; i += 2) for (const j of [0, 1]) { if (!i) add(from, N[j].id); else for (const p of [2, 1]) add(N[i - p].id, N[i + j].id); } };
    add("root", DEF.base[0].id); DEF.base.slice(1).forEach((x, i) => add(DEF.base[i].id, x.id)); fork("root", GN);
    for (const k of DK) { const n = M["@" + k], x = n.x * W, v = 0.385 * W; add("root", "@" + k, `M${0.5 * W} 128C${v} 190 ${v} 210 ${v} 290L${v} 500C${v} 585 ${x} 560 ${x} ${n.y}`); }
    if (d) { const e = D[d].s1; fork("@" + d, e); add(e[4].id, "gate"); add(e[5].id, "gate"); fork("gate", D[d].s2); if (M["@x"]) { add(D[d].s2[4].id, "@x"); add(D[d].s2[5].id, "@x"); } }
    E.sort((a, b) => a[1] - b[1]);
    const svg = E.map(([p, s, B, nw]) => (s < 0 ? `<path class="trt-e trt-eb" d="${p}"/>` : `<path class="trt-e trt-e0" d="${p}"/><path class="trt-e trt-e1" d="${p}"/>${s ? `<g style="--c:${col(B)}">${[1, 2, 3].map((i) => `<path pathLength="1" class="trt-e trt-l${i}${nw ? " trt-new" : ""}" d="${p}"/>`).join("")}</g>` : ""}`)).join("");
    map.style.height = (d ? 2000 : 1040) + "px"; ov.style.setProperty("--g", GLOW[d] || "#e2b566");
    const foc = map.contains(document.activeElement) ? document.activeElement.dataset.id : null;
    map.innerHTML = `<svg aria-hidden="true">${svg}</svg><div class="trt-cap" style="left:14%;top:192px">기본기</div><div class="trt-cap" style="left:74%;top:192px">${esc(GRP.n)}</div>${L.map((n) => { const s = state(n), nm = s === "dark" ? "" : n.n, ty = n.t === "root" || n.t === "base" || n.t === "grp" ? " o" : n.t === "dir" ? " em" : n.t === "gate" ? " em gate" : "";
      return `<button class="trt-n ${s}${ty}${TREE.half(X, n.id) ? " half" : ""}${sel === n.id ? " sel" : ""}${fresh === n.id ? " pop" : ""}" style="left:${n.x * 100}%;top:${n.y}px;--s:${n.s}px" data-id="${n.id}" aria-label="${esc(nm || "어두운 칸")}${s === "got" ? " · 찍음" : s === "shut" ? " · 접어 둔 쪽" : (s === "can" || s === "few") && n.t !== "dir" ? ` · ${TREE.costOf(DEF, X, n.id)}점${s === "can" ? " · 찍을 수 있음" : ""}` : ""}${sc && n.t === "dir" && sc.best?.includes(sc.dirs.indexOf(n.k)) ? " · 추천" : ""}"><i style="${iconCss(n.t === "gate" || n.t === "x" ? "@" + d : n.id)}"></i>${sc && n.t === "dir" && sc.best?.includes(sc.dirs.indexOf(n.k)) ? "<u>추천</u>" : ""}${(s === "can" || s === "few") && n.t !== "dir" ? `<em>${TREE.costOf(DEF, X, n.id)}</em>` : ""}${nm ? `<span>${esc(nm)}</span>` : ""}</button>`; }).join("")}`;
    if (foc) map.querySelector(`[data-id="${foc}"]`)?.focus({ preventScroll: true });
    const all = !!d && cfg.full(S), full = all && !(DEF.extra && (X.x || 0) < (DEF.extra.max || 5)), f = free();
    $(".trt-hd b").textContent = d ? (X.c2 ? D[d].c2 : D[d].c1) : cfg.ask; $(".trt-hd small").textContent = !d ? cfg.title : full ? `${D[d].n} · 끝까지 이은 길` : `${D[d].n} · 남은 포인트`;
    const o = $(".trt-orb"); o.style.display = full || !d ? "none" : ""; o.textContent = f; o.className = "trt-orb" + (f ? "" : " zero");
    sheet(M[sel]); };
  const sheet = (n) => {
    const o = $(".trt-sh"); if (!n || n.t === "root") { o.hidden = true; return; }
    const s = state(n), dk = s === "dark"; let t = n.d || "", w = "", b = "";
    if (n.t === "dir") { if (!dir()) { t = `"${cfg.pick[n.k]}" · ${D[n.k].c1}`; w = `고르면 나머지 ${["", "", "한", "두", "세"][DK.length]} 길은 꺼진다. 한번 고르면 바꾸지 않는다.`; b = "이 길로 간다"; } else t = n.k === dir() ? "지금 걷는 길" : "가지 않은 길"; }
    else if (n.t === "gate") t = cfg.gate;
    else if (s === "can") { const p = pairOf(n); if (p) w = `찍으면 「${p.n}」 쪽은 꺼진다.`; b = `${TREE.costOf(DEF, X, n.id)}점 찍기`; }
    else if (s === "few") w = dir() ? `${TREE.costOf(DEF, X, n.id)}점짜리 · 지금 ${free()}점` : ""; else if (s === "shut") w = "접어 둔 쪽";
    if (TREE.half(X, n.id) && !dk) t += " · 손에 익어 1점 싸다";
    o.innerHTML = `<div class="ic" style="${iconCss(n.t === "gate" || n.t === "x" ? "@" + dir() : n.id)}${dk || s === "shut" ? ";filter:grayscale(1) brightness(.4)" : ""}"></div><b>${dk ? "아직 어두운 칸" : `${s === "got" && n.t !== "dir" && n.t !== "gate" ? "✓ " : ""}${esc(n.n)}`}</b><div>${dk ? "" : esc(t)}</div>${w ? `<small>${esc(w)}</small>` : ""}${b ? `<button class="go">${b}</button>` : ""}<button class="x" aria-label="설명 닫기">✕</button>`; o.hidden = false; };
  const sparks = (id) => { if (calm()) return; const el = map.querySelector(`[data-id="${id}"]`); if (!el?.animate) return;
    for (let i = 0; i < 16; i++) { const p = document.createElement("u"); p.className = "trt-sp"; p.style.left = el.offsetLeft + "px"; p.style.top = el.offsetTop + "px"; map.append(p); const a = (i / 16) * 6.283, r = 54 + (i % 4) * 16;
      p.animate([{ transform: "translate(-3px,-3px)", opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(.2)`, opacity: 0 }], { duration: 760, delay: 400, easing: "ease-out", fill: "both" }).onfinish = () => p.remove(); } };
  const banner = (a, b) => { const o = $(".trt-ban"); o.children[0].textContent = a; o.children[1].textContent = b; o.animate?.([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 2400, delay: calm() ? 0 : 500 }); };
  const go = (y, slow = 1) => box.scrollTo({ top: Math.max(0, y - box.clientHeight * 0.42), behavior: slow && !calm() ? "smooth" : "auto" });
  // 고른 칸이 설명 창에 가리면 위로 올린다
  const see = () => { const n = sel && nodes().find((x) => x.id === sel), h = $(".trt-sh"); if (!n || h.hidden) return; const over = n.y + n.s / 2 + 44 - box.scrollTop - h.offsetTop; if (over > 0) box.scrollTo({ top: box.scrollTop + over, behavior: calm() ? "auto" : "smooth" }); };
  // 처음 보여 줄 자리: 지금 찍을 수 있는 칸(갈래 쪽 먼저) → 점수 모자란 칸 → 맨 위
  const front = () => { if (!dir()) return 700; const L = nodes(), s = (k) => L.filter((n) => state(n) === k && n.t !== "dir"), a = s("can"), b = s("few"), h = a.find((n) => n.t[0] === "s") || a[0] || b.find((n) => n.t[0] === "s") || b[0]; return h ? h.y + (h.t === "base" || h.t === "grp" ? 150 : 20) : X.c2 ? 1404 : 1000; };
  const light = (id, a, b) => { fresh = id; draw(); sparks(id); if (a) banner(a, b); };
  const pick = (n) => {
    if (n.t === "dir") { if (!sc || dir()) return; const i = sc.dirs.indexOf(n.k), r = c.E.choose(S, i); sc = null; sel = null; c.save(); c.FX.play("win"); if (!X.c1) return close(); light(n.id, D[n.k].c1, (r.lines || []).filter((x) => /포인트/.test(x)).join(" · ")); later(() => go(850), 1000); ov.focus({ preventScroll: true }); return; }
    const r = cfg.take(S, n.id); if (!r.ok) { c.toast([], r.msg); return; }
    c.save(); c.FX.play("ok"); sel = null; light(n.id); ov.focus({ preventScroll: true });
    if (n.t === "x") { later(() => go(1838), 300); return; }
    if (cfg.full(S)) banner("끝까지 이은 길", `${D[dir()].c2}의 스킬을 다 찍었다`); else if (n.t[0] === "s" && n.i < 4) later(() => go(n.y + 110), 700); };
  const close = (keep) => { if (gone) return; gone = true; OPEN = null; timers.forEach(clearTimeout); removeEventListener("resize", onSize); document.removeEventListener("keydown", onKey, true); ov.remove(); try { prev?.focus?.({ preventScroll: true }); } catch (e) {} if (keep) return opt.reread?.(); c.render(); opt.done?.(); };
  const leave = () => { if (sel) { sel = null; fresh = null; draw(); } else close(!!sc); }; // 갈래를 아직 안 골랐으면 장면 글로 돌아간다
  const onSize = () => { fresh = null; draw(); };
  const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); leave(); } else if (e.key === "Tab") { const F = [...ov.querySelectorAll("button")].filter((b) => b.offsetParent), a = F[0], z = F[F.length - 1]; if (!ov.contains(document.activeElement)) { e.preventDefault(); a?.focus(); } else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } };
  map.onclick = (e) => { const b = e.target.closest(".trt-n"); fresh = null; sel = b && b.dataset.id !== sel ? b.dataset.id : null; draw(); see(); };
  $(".trt-sh").onclick = (e) => { if (e.target.closest(".x")) { sel = null; fresh = null; draw(); } else if (e.target.closest(".go")) { const n = nodes().find((x) => x.id === sel); if (n) pick(n); } };
  $(".trt-x").onclick = () => close(!!sc);
  document.addEventListener("keydown", onKey, true); addEventListener("resize", onSize);
  OPEN = { back: leave }; document.body.appendChild(ov); draw(); ov.focus({ preventScroll: true });
  if (opt.lit === "cls2" && X.c2) { go(1240, 0); light("gate", D[dir()].c2, `${cfg.gateBan} · 스킬 포인트 +1`); later(() => go(1330), 2300); } else go(front(), 0);
  return true;
}

// 갈래 고르기 장면(엔진 clsScene 1): 글을 읽고 → 트리 위에서 고른다. 고르면 장면이 끝난 것이라 닫은 뒤 이어서 간다
function dirScene(c, sc, done) {
  const { esc } = c, pf = c.ui.preFx; c.ui.preFx = null; if (pf && (pf.msg || pf.lines?.length)) c.toast(pf.lines, pf.msg, pf.pic);
  const show = () => c.openWin(`<div class="scene"><h2>${esc(sc.title)} <span class="tag gold">${esc(sc.tag)}</span></h2><div class="txt">${esc(sc.text)}</div><div class="choices"><button data-trtgo>${esc(cfg.ask1)}</button></div></div>`, (el) => { el.querySelector("[data-trtgo]").onclick = () => { if (c.S.pending !== sc) { c.closeWin(); return done(); } c.closeWin(); open(c, { sc, done, reread: show }); }; }, true, true);
  css(); show(); return true;
}

return { css, card, open, dirScene, iconCss, hasIcon };
}
