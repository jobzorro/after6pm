// 취미 개척 5묶음 화면 '돈 버는 길 넷'(12-25): 길 고르기 · 혼자 하는 길 이름 짓기 · 이번 달 실험 · 개척 지도 · 혼자 하는 길 보드(만든다·기록한다·봐 준다).
// 규칙은 engine/jobs/pioneer5.js. 여기서는 그리기만 한다. 클래스 이름은 a6pn5- 로 시작한다. pioneer_ui.js 가 불러 쓴다
import * as PN from "../engine/jobs/pioneer.js";
import * as P5 from "../engine/jobs/pioneer5.js";
import * as P4U from "./pioneer4_ui.js";
import { runAll } from "./petsit_ui.js";

export function css() {
  if (typeof document === "undefined" || document.getElementById("a6pn5-css")) return;
  const st = document.createElement("style"); st.id = "a6pn5-css";
  st.textContent = `.a6pn5-way{display:flex;gap:10px;align-items:flex-start;width:100%;min-height:64px;text-align:left;margin-top:8px;padding:11px 12px;border-radius:14px;border:1px solid var(--line);background:var(--panel2);color:inherit;word-break:keep-all}
.a6pn5-way .ic{font-size:30px;line-height:1.1;flex:none}.a6pn5-way b{display:block;font-size:16px}.a6pn5-way span{display:block;font-size:13px;margin-top:2px}.a6pn5-way i{display:block;font-style:normal;font-size:12px;color:var(--muted);margin-top:3px}
.a6pn5-say{position:relative;margin-top:8px;padding:9px 12px;border-radius:12px;background:var(--panel3);font-size:13px;word-break:keep-all}.a6pn5-say:after{content:"";position:absolute;left:18px;bottom:-6px;border:6px solid transparent;border-top-color:var(--panel3);border-bottom:0}
.a6pn5-op{display:flex;gap:8px;align-items:center;width:100%;min-height:48px;text-align:left;margin-top:8px;padding:8px 11px;border-radius:12px;border:1px solid var(--gold);background:var(--panel2);color:inherit;font-size:13px;word-break:keep-all}.a6pn5-op span{flex:1;min-width:0}.a6pn5-op em{flex:none;font-style:normal;font-size:12px;color:var(--muted);text-align:right}
.a6pn5-map{max-width:360px;margin:8px auto 0}.a6pn5-row{display:flex;gap:4px;justify-content:flex-start}.a6pn5-row+.a6pn5-row{margin-top:-5.4%}.a6pn5-row.odd>:first-child{margin-left:calc((100% - 8px)/7 + 2px)}
.a6pn5-hex{flex:none;width:calc((100% - 8px)/3.5);aspect-ratio:1/1.1;padding:2px;box-sizing:border-box;background:var(--line);clip-path:polygon(50% 0,100% 22%,100% 78%,50% 100%,0 78%,0 22%)}
.a6pn5-hex>div{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:var(--panel2);clip-path:polygon(50% 0,100% 22%,100% 78%,50% 100%,0 78%,0 22%);font-size:12px;line-height:1.15;word-break:keep-all;overflow:hidden;padding:0 1px;box-sizing:border-box}
.a6pn5-hex.q>div{background:var(--panel);color:var(--muted);font-size:20px;font-weight:900}
.a6pn5-hex.x>div{background:var(--panel);color:var(--muted)}.a6pn5-hex.x b{font-size:15px;color:var(--red)}
.a6pn5-hex.v1{background:#3f8f6a}.a6pn5-hex.v1>div{background:#1f3540}
.a6pn5-hex.v2{background:var(--green);padding:3px}.a6pn5-hex.v2>div{background:#20493f}
.a6pn5-hex.v3{background:var(--gold);padding:4px}.a6pn5-hex.v3>div{background:#4a3f22}
.a6pn5-hex small{font-size:12px;line-height:1;letter-spacing:-1px}.a6pn5-hex strong{font-size:12px;color:var(--gold)}
.a6pn5-s .a6pn-cells{font-size:12px}.a6pn5-s .tag{font-size:12px}
.a6pn5-btn{min-height:40px;min-width:64px;padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit;font:inherit;font-size:13px;font-weight:700}`;
  document.head.appendChild(st);
}
// 만원 → 글. 10만 밑은 소수 한 자리까지, 1만 밑은 원으로
const money = (c, v) => (v > 0 && v < 1 ? `${Math.round(v * 10000).toLocaleString()}원` : v < 10 && v % 1 ? `${Math.round(v * 10) / 10}만` : c.won(v));
const why = (c, id, arg) => { const w = c.E.canAct(c.S, id, arg); return w ? `data-why="${c.esc(w)}" style="opacity:.5"` : ""; };

// 지도 칸은 좁아서 원 단위 대신 '0.3만'으로 적는다
const mapMoney = (c, v) => (v < 10 ? `${Math.max(0.1, Math.round(v * 10) / 10)}만` : c.won(v));

// 보드 맨 위 한 줄: 혼자 하는 길에서는 '클래스·키트·워크숍' 대신 그 길 말로
const HEAD = { make: "만들어 둔 만큼 팔린다 · 손이 느리면 주문이 밀린다", log: "몇 해는 돈이 안 된다 · 쌓이면 쉬는 달에도 들어온다", care: "손님은 적고 한 건 값이 크다" };
export const head5 = (c) => { const h = c.boardHead("pioneer"), inc = c.D.SIDEJOBS.pioneer?.inc, tx = P5.needWay(c.S) ? "처음엔 거의 안 남는다 · 길은 넷" : HEAD[P5.wk(c.S)]; return inc && tx ? h.replace(inc, tx) : h; };
// 혼자 하는 길의 눈금·조건 말
const soloWord = (x) => String(x).replace("가르칠 만함", "보여 줄 만함");

// ───────── 길 고르기 ─────────
export function wayCard(c) {
  css();
  const { S, esc } = c, g = PN.grp(S), H = PN.hobOf(g);
  return `<div class="card"><h3>${H.ic} ${esc(H.n)} <small>돈 버는 길</small></h3><div class="small">좋아하는 건 정했다. 이걸로 어떻게 벌까.</div>
    ${P5.KS.map((k) => { const W = P5.WK[k]; return `<button class="a6pn5-way" data-act="pn_way" data-arg="${k}"><div class="ic">${W.ic}</div><div><b>${esc(W.n)}</b><span>${esc(P5.TX[k]?.hob?.[g.hb]?.n || W.s)}</span><i>${esc(W.f)}</i></div></button>`; }).join("")}
    <div class="tiny muted" style="margin-top:10px">한 번 고르면 못 바꿔요</div></div>`;
}
// 혼자 하는 길의 이름 자리표시
const PH = {
  make: { vibe: "한 줄 명령 상점", scent: "향 한 방울 상점", boulder: "손바닥 공방", bgmake: "식탁 카드 공방", zine: "모퉁이 인쇄소", brew: "부엌 누룩 상점", impro: "난처한 카드집", plant: "새끼 화분집" },
  log: { vibe: "퇴근 코딩 일지", scent: "향 기록장", boulder: "담벼락 일지", bgmake: "망한 규칙 일지", zine: "동네 한 장 일지", brew: "부엌 술 일기", impro: "회의실 밖 기록", plant: "잎 한 장 일지" },
  care: { vibe: "명령문 진료소", scent: "향 골라 주는 집", boulder: "손 봐 주는 집", bgmake: "규칙 수리점", zine: "전단 고치는 집", brew: "술독 왕진", impro: "말문 수리점", plant: "화분 왕진" },
};
// 이름 짓기(혼자 하는 길). MK 는 pioneer_ui 가 들고 있는 고른 것
export function makeCard(c, MK) {
  css();
  const { S, esc } = c, g = PN.grp(S), H = PN.hobOf(g), k = P5.wk(S), W = P5.WK[k];
  return `<div class="card a6pn5-s"><h3>${H.ic} ${esc(P5.jobName(S))} <small>이름 짓기</small></h3><div class="row wrap" style="gap:4px"><span class="tag">${esc(H.n)}</span><span class="tag gold">${W.ic} ${esc(W.n)}</span></div>
    <div class="small" style="margin-top:6px">아직 세상에 이름이 없는 일이다. 이름은 내가 짓는다.</div>
    <div class="row" style="margin-top:10px;gap:8px;align-items:center"><input class="a6pn-name grow" data-pnname maxlength="12" placeholder="${esc(PH[k]?.[g.hb] || H.n)}" value="${esc(MK.nm)}"><span class="tiny muted" data-pnlen>${PN.cleanName(MK.nm).length}/12</span></div>
    <div class="a6pn-grp"><div class="k">${esc(PN.WAYS.p.n === "누구랑" ? "누구에게" : PN.WAYS.p.n)}</div><div class="a6pn-chips">${Object.entries(PN.WAYS.p.L).map(([v, x]) => `<button class="${MK.p === v ? "on" : ""}" style="min-height:40px;font-size:13px" data-pnway="p:${v}">${esc(x.n)}${H.like?.p === v ? " ✨" : ""}<i style="font-size:12px">${esc(P5.sx(S, x.d))}</i></button>`).join("")}</div></div>
    <button class="btn gold" style="width:100%;margin-top:12px;min-height:44px" data-pnmake>이 이름으로 시작 <span class="tiny">⚡1</span></button></div>`;
}

// ───────── 이번 달 실험 ─────────
export function expCard(c) {
  const { S, esc } = c, y = S.pioneer.wy; if (!P5.on() || !y) return "";
  const L = P5.opts(S); if (!L.length) return "";
  const say = y.rx ? `<div class="a6pn5-say">${esc(y.rx)}</div>` : "";
  let body;
  const d = y.o?.t === S.t ? y.o.d : null;
  if (d) {
    const o = y.o.L.find((x) => x.id === d), e = P5.expOf(S, d), v = y.c[d]?.v || 0, ok = y.o.ok ?? (o?.m === "grow" ? null : v > 0);
    const res = ok == null ? `<b class="gold">해 봤다</b> · '${esc(e.n)}' 칸에서 달마다 +${money(c, P5.cellV(S, d))}` : ok ? `<b class="good">✓ 먹혔다</b> · '${esc(e.n)}' 칸에서 달마다 +${money(c, P5.cellV(S, d))}` : `<b class="bad">✕ 안 됐다</b> · '${esc(e.n)}'`;
    body = `<div class="small" style="margin-top:10px">${esc(o ? P5.optT(S, o) : e.t)}</div><div class="small" style="margin-top:4px">${res}</div>`;
  } else {
    const cost = P5.exCost(S);
    body = L.map((o) => `<button class="a6pn5-op" data-act="pn_try" data-arg="${o.id}" ${why(c, "pn_try", o.id)}><span>${esc(P5.optT(S, o))}</span><em>⚡1${cost ? `<br>${money(c, cost)}` : ""}</em></button>`).join("");
  }
  return `<div class="card"><div class="row"><b>이번 달 실험</b><span class="grow"></span><span class="tiny ${d ? "good" : "muted"}">${d ? "이번 달 ✓" : "셋 중 하나"}</span></div>${say}${body}</div>`;
}

// ───────── 개척 지도 ─────────
function hex(c, e) {
  const { S, esc } = c, x = S.pioneer.wy.c[e.id];
  if (!x) return `<div class="a6pn5-hex q"><div>?</div></div>`;
  if (!x.v) return `<div class="a6pn5-hex x"><div><b>✕</b>${esc(e.n)}</div></div>`;
  return `<div class="a6pn5-hex v${Math.min(3, x.v)}"><div><small>${"●".repeat(Math.min(3, x.v))}</small><span>${esc(e.n)}</span><strong>+${mapMoney(c, P5.cellV(S, e.id))}</strong></div></div>`;
}
function grid(c, L) {
  const rows = []; for (let i = 0; i < L.length; i += 3) rows.push(L.slice(i, i + 3));
  return `<div class="a6pn5-map">${rows.map((r, i) => `<div class="a6pn5-row ${i % 2 ? "odd" : ""}">${r.map((e) => hex(c, e)).join("")}</div>`).join("")}</div>`;
}
export function mapCard(c) {
  const { S, esc } = c, y = S.pioneer.wy; if (!P5.on() || !y) return "";
  const all = P5.expList(S), hit = all.filter((e) => y.c[e.id]?.v > 0).length, ks = [y.k, y.k2].filter(Boolean);
  return `<div class="card"><div class="row"><b>개척 지도</b><span class="grow"></span><span class="small">달마다 <b class="gold">+${money(c, P5.mapV(S))}</b> · 먹힌 칸 ${hit}</span></div>
    ${ks.map((k) => `${ks.length > 1 ? `<div class="small" style="margin-top:10px"><b>${P5.WK[k].ic} ${esc(P5.WK[k].n)}</b></div>` : ""}${grid(c, P5.TX[k].exp)}`).join("")}
    <div class="tiny muted" style="margin-top:8px">● 가 많을수록 큰 칸 · ✕ 는 망한 칸</div></div>`;
}

// ───────── 혼자 하는 길 보드 ─────────
const workLeft = (c) => { const S = c.S, T = S.pioneer, n = Math.max(0, P5.worksOf(S) - (T.meetM || 0)); return P5.wk(S) === "care" ? Math.min(n, Math.floor(T.Q)) : n; };
export function workAll(c) {
  const S = c.S, T = S.pioneer, W = P5.W5(S);
  runAll(c, "pn_work", () => (workLeft(c) > 0 ? { a: undefined } : null), () => T.meetM || 0, (n) => `${W.cnt} ${n}번을 한 번에 했어요`);
}
export function bind(c) { c.q("[data-pnwall]", () => workAll(c)); }
const badWord = (p) => (p <= 0.05 ? "드물게 난다" : p <= 0.11 ? "가끔 난다" : p <= 0.18 ? "심심찮게 난다" : "자주 난다");
export function board(c, bar) {
  css();
  const { S, esc, won, actRow, meter } = c, T = S.pioneer, g = PN.grp(S), H = PN.hobOf(g), y = T.wy, k = P5.wk(S), W = P5.WK[k], N = PN.stageNext(S), G = Math.max(1, N.g), L = T.last;
  const nw = (key) => (N.nw[key] ? ` <span class="a6pn-new">새로</span>` : ""), at = (key) => (N.nw[key] ? ` data-pnnew="${key}"` : "");
  const unl = (key) => { for (let n = 2; n <= 5; n++) { const x = P5.stgU(S, n)?.L.find((z) => z[2] === key); if (x) return x; } return null; };
  const note = (key, extra = "") => { const x = unl(key); return x ? `<div class="card"${at(key)}><b>${esc(x[0])}${nw(key)}</b><div class="tiny muted">${esc(x[1])}</div>${extra}</div>` : ""; };
  const kv = (rows) => `<div class="kv">${rows.map(([a, b, cls]) => `<div><div class="k">${a}</div><div class="v ${cls || ""}">${b}</div></div>`).join("")}</div>`;
  const head = `<div class="card"><h3>「${esc(g.nm)}」 <small>${G}단계 · ${esc(P5.GR5(S, G))}</small></h3>
    <div class="row wrap" style="gap:4px;margin-top:2px"><span class="tag">${H.ic} ${esc(H.n)}</span><span class="tag gold">${W.ic} ${esc(W.n)}</span><span class="tag">${esc(PN.WAYS.p.L[g.way.p].n)}</span></div>
    <div class="small" style="margin-top:10px"><b>실력</b></div>${bar(T.skill, PN.SKILL_CELLS.map(([a, n]) => [a, soloWord(n)]), "var(--green)")}
    <div class="small" style="margin-top:8px"><b>이름값</b></div>${bar(T.fame, PN.FAME_CELLS, "var(--gold)")}</div>`;
  // 일 카드
  const max = P5.worksOf(S), done = T.meetM || 0, left = workLeft(c);
  const nums = k === "make" ? kv([["만들어 둔 것", `${Math.floor(y.st)}개`], ["지난달 찾은 사람", L?.want != null ? `${L.want}명` : "-"], ["지난달 판 것", L?.sold != null ? `${L.sold}개` : "-"], ...(G >= 3 ? [["밀린 주문", `${Math.floor(y.ord)}개`, y.ord ? "bad" : ""]] : [])])
    : k === "log" ? kv([["구독자", `${Math.round(y.sub)}명`], ["쌓인 기록", `${y.n}편`], ["지난달 늘고", L ? `+${L.inN}` : "-", "good"], ["지난달 줄고", L ? `−${L.outN}` : "-", "bad"]])
    : kv([["들어온 부탁", `${Math.floor(T.Q)}건`], ["잘못되는 일", badWord(P5.badP(S))], ["봐 준 것", `${y.n}건`], [W.reg, `${Math.round(g.fans)}명`]]);
  const hint = k === "make" ? `한 번에 ${P5.makeN(S)}개 · 이번 달 찾을 사람 ${Math.round(P5.demand(S))}명쯤` : k === "log" ? `${W.reg} ${g.fans}명` : "";
  const work = `<div class="card"${at("ord")}><div class="row"><b>이번 달 ${esc(W.cnt)}${nw("ord")}</b><span class="grow"></span><span class="tiny muted">${done}/${max}번</span></div>
    <div class="a6pn-wk" style="flex-wrap:wrap">${Array.from({ length: max }, (_, i) => `<i class="${i < done ? "on" : ""}">${i < done ? "✓" : i + 1}</i>`).join("")}</div>
    <div style="margin-top:8px">${nums}</div>${hint ? `<div class="tiny muted" style="margin-top:6px">${esc(hint)}</div>` : ""}</div>
    ${actRow("pn_work", undefined, W.act, W.ad)}
    ${left >= 2 && !c.E.canAct(S, "pn_work") ? `<div class="row" style="justify-content:flex-end"><button class="a6pn5-btn" style="border-color:var(--gold)" data-pnwall>남은 ${left}번 한 번에 ⚡${left}</button></div>` : ""}`;
  const grow = `<div class="sec" style="margin:10px 2px 0">실력 키우기</div>${actRow("pn_practice")}${actRow("pn_study")}${k === "log" ? "" : actRow("pn_log")}`;
  // 장부
  const px = P5.pxOf(S), pxN = k === "make" ? "하나 값" : k === "log" ? (G === 2 ? "후원(한 명)" : "한 달 구독료") : "한 건 값";
  const rows = [...(k === "log" && G < 2 ? [] : [[pxN, money(c, px)]]), ...(k === "make" ? [["재료값(하나)", money(c, P5.mat5(S)), "bad"]] : []), ["지난달 남은 돈", L ? won(L.profit) : "-", L && L.profit < 0 ? "bad" : "good"]];
  const feeRow = G >= 2 ? `<div class="row" style="margin-top:8px;gap:6px"${at("fee")}><span class="small grow">값 단계${nw("fee")} <b>${(g.fi || 0) + 1}/3</b></span><button class="a6pn5-btn" data-act="pn_fee" data-arg="down">내리기</button><button class="a6pn5-btn" data-act="pn_fee" data-arg="up">올리기</button></div>` : "";
  const ledger = `<div class="card"${at("tip")}${N.nw.tip ? "" : at("sub")}><b>장부${nw("tip")}${nw("sub")}</b><div style="margin-top:6px">${kv(rows)}</div>${feeRow}</div>`;
  // 단계별 칸
  const DEV = P5.devOf(S), pi = c.SYN.pi(S);
  const dev = G >= 3 ? `<div class="card"${at("dev")}><b>사업 장치${nw("dev")}</b><div class="a6pn-dev">${Object.entries(DEV).map(([key, x]) => T.dev[key] ? `<button class="on" style="min-height:40px" disabled>✓ ${esc(x.n)}</button>` : `<button data-act="pn_invest" data-arg="${key}" style="min-height:40px" ${why(c, "pn_invest", key)}>${esc(x.n)} <span class="tiny muted">${won(Math.round((x.cost + (x.dep || 0)) * pi))}${x.rent || x.wage ? ` · 월 ${won(Math.round((x.rent || x.wage) * pi))}` : ""}</span><br><span class="tiny muted">${esc(x.d)}</span></button>`).join("")}</div></div>` : "";
  const bizRow = () => { const x = unl("biz"); return `<div${at("biz")}>${N.nw.biz ? `<div class="small" style="margin:8px 2px 0"><b>${esc(P5.bizN(S))}</b>${nw("biz")}</div>` : ""}${actRow("pn_biz", undefined, P5.bizN(S), `${x?.[1] || ""} · 한 번에 ${won(P5.wsFee5(S))} · 문의 ${Math.floor(T.wsQ)}건`)}</div>`; };
  const s3 = G >= 3 && k === "care" ? note("hard") : "";
  const s4 = G < 4 ? "" : k === "make" ? `${note("kit")}${bizRow()}`
    : k === "log" ? `${note("book", `<div class="small" style="margin-top:4px">${T.bookOut ? "첫 책이 나왔다 · 인세가 달마다" : `원고 ${Math.min(P5.PW_BAL.log.book, Math.floor(T.bookP))}/${P5.PW_BAL.log.book}`}</div>`)}${T.bookOut ? "" : actRow("pn_media")}${bizRow()}`
    : `${note("ret", `<div class="small" style="margin-top:4px">지금 ${y.ret || 0}집</div>`)}${bizRow()}`;
  const s5 = G < 5 ? "" : note(k === "log" ? "media" : "adv");
  const h = (T.hist || []).slice(-12), hm = Math.max(1, ...h.map((x) => Math.abs(x)));
  const hist = T.months >= 6 ? `<div class="card"><b>최근 ${h.length}달 남은 돈</b><div class="a6pn-bars">${h.map((x) => `<i class="${x < 0 ? "neg" : ""}" style="height:${Math.max(4, Math.round(Math.abs(x) / hm * 100))}%"></i>`).join("")}</div></div>` : "";
  const NX = N.next, nextS = NX ? `<div class="card"><h3>다음 등급: ${esc(NX.name)} <small>지금 ${esc(P5.GR5(S, G))}</small></h3>${meter(NX.pct, 100, "var(--gold)")}<div class="a6pn-items">${NX.items.map((x) => `<span>${esc(soloWord(x.n))} <b class="${x.ok ? "ok" : ""}">${x.ok ? "✓" : x.now || "…"}</b></span>`).join("")}</div></div>` : "";
  return `${head5(c)}<div class="a6pn5-s" style="display:contents">${head}${P4U.mixCard(c)}${work}${expCard(c)}${mapCard(c)}${grow}${ledger}${s3}${dev}${s4}${s5}${hist}${nextS}</div>`;
}
