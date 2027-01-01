 
 
import * as CL from "../engine/jobs/club.js";
import * as CMR from "../engine/jobs/club_more.js";  
import * as CPN from "../engine/jobs/club_pn.js";  
import { s2Card } from "../goal_ui.js";  

const DOW = ["월", "화", "수", "목", "금", "토", "일"];
const UTAG = '<span class="tag gold" style="font-size:12px">업의 이해도 덕분</span>';  
if (typeof location !== "undefined" && /^#auto\d+.*club/.test(location.hash || "")) CPN.CP.ask = 0;  
let UL = null;  
function css() {
  if (typeof document === "undefined" || document.getElementById("a6cl-stg-css")) return;
  const st = document.createElement("style"); st.id = "a6cl-stg-css";
  st.textContent = `.a6cl-new{font-size:12px;font-weight:800;padding:1px 7px;border-radius:999px;background:var(--gold);color:#1a1208;vertical-align:middle}
.a6cl-iv{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}.a6cl-iv button{display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-height:46px;padding:7px 10px;border-radius:11px;border:1px solid var(--line);background:var(--panel2);color:var(--fg);font:inherit;text-align:left}.a6cl-iv button b{font-size:14px}.a6cl-iv button span{font-size:12px;color:var(--muted)}.a6cl-iv button:disabled{opacity:.45}
.a6cl-lock{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px dashed var(--line);color:var(--muted);margin:4px 4px 0 0;white-space:nowrap}
.a6cl-items{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:6px;font-size:12.5px;color:var(--muted)}.a6cl-items b.ok{color:var(--green)}
.a6cl-bars{display:flex;align-items:flex-end;gap:3px;height:44px;margin-top:8px}.a6cl-bars i{flex:1;min-width:0;border-radius:3px 3px 0 0;background:var(--green)}.a6cl-bars i.neg{background:var(--red)}
.a6cl-wall{margin-top:8px}.a6cl-wall .h{display:flex;justify-content:space-between;gap:8px;font-size:13px}.a6cl-wall .b{height:10px;border-radius:999px;background:var(--panel2);overflow:hidden;margin-top:3px}.a6cl-wall .b i{display:block;height:100%;border-radius:999px;background:var(--gold)}.a6cl-wall .b i.full{background:var(--red)}`;
  document.head.appendChild(st);
}
function demoBase(S) {  
  S.hb.cnt.wine = Math.max(S.hb.cnt.wine || 0, 9); S.hb.cnt.book = Math.max(S.hb.cnt.book || 0, 7);
  Object.assign(S.club, { kind: "wine", members: 14, sat: 72, run: 2, months: 9, peak: 14, lv: 1, last: { members: 14, joined: 3, left: 1, rev: 112, cost: 75, profit: 37, hosted: 4, rent: 48, sat: 72, cap: 16 } });
}
 
function demoStage(S, g) {
  const C = S.club; if (!CL.STG_ON || !C.kind) return;
  if (g === 0) { Object.assign(C, { kind: null, members: 0, lv: 0, last: null }); return; }  
  const m = [0, 5, 13, 22, 24][g] || C.members;
  Object.assign(C, { members: m, lv: g - 1, fullRun: g >= 4 ? 26 : g === 3 ? 3 : 0, peak: Math.max(C.peak || 0, m), months: [0, 2, 9, 16, 30][g], cum: [0, 20, 310, 980, 2650][g], run: g === 1 ? 1 : 2, sub: false });
  if (g >= 3) { C.kind = "board"; C.members = m; C.wait = g >= 4 ? 4 : 0; }  
  if (g >= 4) C.hist = [60, 72, 81, 64, 90, 95, 88, 102, 97, 110, 104, 118];
  C.last = { members: C.members, joined: g === 1 ? 2 : 3, left: 1, rev: Math.round(C.members * CL.feeOf(S)), cost: 40, profit: Math.round(C.members * CL.feeOf(S)) - 40, hosted: 4, rent: 48, sat: Math.round(C.sat), cap: CL.capOf(S) };
}
export default {
  key: "club", ic: "users", bg: "cafe", sjBg: "cafe", fullBg: "cafe",
  icons: { cl_open: "users", cl_host: "msg", cl_promo: "cam", cl_after: "glass", cl_fee: "coin", cl_sub: "brief", cl_partner: "door", cl_close: "door" },
  tile: (S) => (S.club.kind ? `${CL.KINDS[S.club.kind].n} · ${S.club.members}명` : "모임 만들기 전"),
  side: (S) => `취미 모임 ${S.club.members}명`,
  quick: (S) => (!S.club.kind ? "cl_open" : S.club.run < CL.CL_BAL.weeks - (S.club.sub ? 2 : 0) ? "cl_host" : "cl_promo"),
  cine: { cl_first: ["cafe", "취미 모임"], cl_full: ["cafe", "취미 모임"], cl_end_wait: ["cafe", "취미 모임 엔딩"], cl_end_empty: ["home", "취미 모임 엔딩"] },
  auto: (c) => demoBase(c.S),
  page(c) {
     
    if (typeof location !== "undefined" && /^#auto\d+.*club/.test(location.hash || "") && c.S.club && !c.S.club.demoOff) { c.S.club.demoOff = 1; demoBase(c.S); const sm = CL.STG_ON && /-clst(\d)/.exec(location.hash || ""); if (sm) { demoStage(c.S, +sm[1]); UL = CL.stageTest(c.S, +sm[1], /-clul\b/.test(location.hash)); } if (/-clpn\b/.test(location.hash) && CPN.on()) { const P0 = c.S.pioneer; if (!P0?.groups?.[0]?.hb) UL = CPN.scene(c.S); }   }
    const { S, esc, won, boardHead, actRow } = c, C = S.club, B = CL.CL_BAL;
    if (CL.STG_ON) { css(); CL.stageOf(S); }
    if (!C.kind) {
      const ks = CL.openKinds(S), first = ks.length > CL.myKinds(S).length;
      const pick = ks.length ? ks.map((k) => { const K = CL.KINDS[k]; return `<button class="btn" style="display:block;width:100%;text-align:left;margin-top:6px" data-act="cl_open" data-arg="${k}"><b>${esc(K.n)}</b> <span class="tiny gold">⚡1</span><div class="tiny muted">월 회비 ${won(CL.kindFee(S, k))} · 정원 ${K.cap}명 · ${esc(K.d)}${first && !S.hb.cnt[k] ? "" : ` · 다닌 횟수 ${S.hb.cnt[k] || 0}번`}</div></button>`; }).join("") : `<div class="small muted">모이는 취미(와인·독서·보드게임·러닝·밴드·사진·여행·축구 관람)를 ${B.need}번 넘게 다니면 열 수 있어요.</div>`;
      return `${boardHead("club")}<div class="card"><h3>취미 모임 <small>모임 만들기 전</small></h3><div class="small">${first ? "종목을 골라요. 다녀 본 취미면 같이 다니던 사람들이 첫 회원이 돼요." : "다녀 본 취미 중에서 종목을 골라요. 같이 다니던 사람들이 첫 회원이 돼요."}</div>${pick}</div>${SJ_PARTNER(c)}`;
    }
    const K = CL.KINDS[C.kind], L = C.last, cap = CL.capOf(S), on = S.era?.pandemic > 0, fee = Math.round(CL.feeOf(S) * (on ? 0.7 : 1) * 10) / 10, v = CL.venueOf(S), need = B.weeks - (C.sub ? 2 : 0);
     
    const day = 3, weeks = [0, 1, 2, 3].map((w) => `<div class="a6cl-wk">${DOW.map((d, i) => { const meet = i === day, done = meet && (w < C.run || (C.sub && w >= 2)); return `<i class="${meet ? (done ? "on" : "meet") : ""}">${meet ? (done ? "✓" : w + 1) : ""}</i>`; }).join("")}</div>`).join("");
    const cal = `<div class="a6cl-cal"><div class="a6cl-wk hd">${DOW.map((d, i) => `<i class="${i === day ? "meet" : ""}">${d}</i>`).join("")}</div>${weeks}</div>`;
     
    const full = typeof CL.fullOf === "function" ? CL.fullOf(S) : B.full;  
    const shown = Math.max(cap, 24), dots = Array.from({ length: shown }, (_, i) => `<i class="${i < C.members ? (L && i >= C.members - L.joined ? "new" : "in") : i < cap ? "" : "x"}${i === B.thin - 1 || i === full - 1 ? " tick" : ""}"></i>`).join("");
    const stage = C.members < B.thin ? `썰렁해요 · ${B.thin}명이 되면 입소문이 나요` : C.members < full ? `정기 모임 · ${full}명이 되면 대기 명단이 생겨요` : C.wait > 0 ? `대기 ${C.wait}명 · 회비를 올릴 수 있어요` : "꽉 찬 모임";
    const satCol = C.sat < 45 ? "var(--red)" : C.sat < 65 ? "var(--gold)" : "var(--green)";
     
    const U = CL.undFx(S), O = U.open ? CL.outlook(S) : null;
    const omen = O ? `<div class="tiny" style="margin-top:6px;padding:6px 8px;border-radius:8px;background:var(--panel2)">${UTAG} <b class="${O.lv === 2 ? "bad" : O.lv === 1 ? "gold" : "good"}">탈퇴 조짐: 이대로면 다음 달 약 ${O.n}명</b><span class="muted"> · ${O.why.length ? esc(O.why.join(" · ")) : "평소 수준이에요"}</span></div>` : "";
    const calCard = (sub) => `<div class="card"><h3>${esc(C.nm || K.n)} <small>${C.nm ? `${esc(K.n)} · ` : ""}${sub}</small></h3>
      <div class="row" style="gap:10px;align-items:flex-start">${cal}<div class="grow"><div class="tiny muted">이번 달 진행</div><div style="font-size:22px;font-weight:900">${Math.min(B.weeks, C.run + (C.sub ? 2 : 0))  }<span class="small muted">/${B.weeks}</span></div><div class="tiny muted" style="margin-top:6px">회원 만족</div><div style="font-size:18px;font-weight:900;color:${satCol}">${Math.round(C.sat)}</div>${C.sub ? '<div class="tiny blue" style="margin-top:4px">부운영진이 절반 진행</div>' : ""}</div></div>
      <div class="tiny muted" style="margin-top:8px">${C.run < need ? `이번 달 ${need - C.run}번 더 진행해야 해요. 빠지면 회원 만족이 내려가요.` : "이번 달 모임은 다 진행했어요."}</div>`;
    const feeRow = `<div class="row" style="margin-top:8px;gap:6px"><span class="small grow">회비 단계 <b>×${B.fees[C.fi ?? 1]}</b></span><button class="btn sm" data-act="cl_fee" data-arg="down">내리기</button><button class="btn sm" data-act="cl_fee" data-arg="up">올리기</button></div>`;
    const kv = `<div class="kv"><div><div class="k">월 회비</div><div class="v">${won(fee)}</div></div><div><div class="k">대관료</div><div class="v ${v === "rent" ? "bad" : "good"}">${v === "mine" ? "내 지점" : v === "none" ? "없음" : L ? won(L.rent) : won(Math.round(B.rentPer * B.weeks * c.SYN.pi(S)))}</div></div><div><div class="k">지난달 남은 돈</div><div class="v ${L && L.profit < 0 ? "bad" : "good"}">${L ? won(L.profit) : "-"}</div></div></div>`;
    const desc = `<div class="tiny muted" style="margin-top:4px">${esc(K.d)}${v === "rent" ? ". 파티룸 지점이 있으면 대관료가 0이 돼요" : ""}</div>`;
    if (CL.STG_ON) return staged(c, { K, L, cap, fee, v, dots, stage, omen, U, calCard, feeRow, kv, desc });
    return `${boardHead("club")}
    ${calCard(esc(CL.LV[C.lv].n))}
    </div>${wallCard(c)}
    <div class="card"><div class="row"><b>회원 ${C.members}명</b><span class="grow"></span><span class="tiny muted">정원 ${cap}명${v === "mine" ? " · 내 파티룸" : ""}${U.open ? ` ${UTAG}` : ""}</span></div>
      <div class="a6cl-mem">${dots}</div><div class="tiny muted">${stage}${L ? ` · 지난달 +${L.joined} −${L.left}` : ""}</div>${omen}</div>
    <div class="card">${kv}
      ${feeRow}
      ${desc}</div>
    ${actRow("cl_host")}${actRow("cl_promo")}${actRow("cl_after")}${actRow("cl_sub", undefined, C.sub ? "부운영진 해제" : "부운영진 세우기")}${SJ_PARTNER(c)}
    <div class="row" style="margin-top:8px"><span class="grow"></span><button class="btn sm danger" data-act="cl_close">모임 접기</button></div>`;
  },
   
  ask(c, id) {
    const C = c.S.club; if (id !== "cl_close" || !C?.kind) return null;
    return { title: "모임을 접을까요?", desc: "회원들에게 마지막 공지를 올리고 모임을 닫아요.", lose: `회원 ${C.members}명 · 모임 등급 · 정기 구독과 운영 설정`, note: "다시 열면 회원 0명부터 시작해요.", irreversible: true, danger: true, yes: "접는다" };
  },
  bind(c) {
    if (typeof document !== "undefined") document.querySelectorAll("[data-clinv]").forEach((b) => (b.onclick = () => { const r = CMR.invite(c.S, b.dataset.clinv); c.toast(r.ok ? r.lines : [], r.msg); if (r.ok) { c.save(); c.render(); } }));  
    if (!CL.STG_ON || typeof document === "undefined") return;
    document.querySelectorAll("[data-clnew]").forEach((el) => el.addEventListener("pointerdown", () => { CL.stageSeen(c.S, el.dataset.clnew); el.querySelector(".a6cl-new")?.remove(); c.save(); }, { once: true }));  
    if (UL && c.E.openScene) { const sc = UL; UL = null; c.E.openScene(c.S, sc); setTimeout(() => c.render(), 0); }  
  },
};
 
function wallCard(c) {
  const W = CPN.walls(c.S); if (!W) return "";
  const { won } = c, B = CL.CL_BAL;
  const row = (n, a, b, tx) => { const full = a >= b; return `<div class="a6cl-wall"><div class="h"><span><b>${n}</b></span><span>${tx}${full ? ' <b class="bad">· 꽉 참</b>' : ""}</span></div><div class="b"><i class="${full ? "full" : ""}" style="width:${Math.max(0, Math.min(100, (a / (b || 1)) * 100))}%"></i></div></div>`; };
  return `<div class="card"><b>이 모임이 클 수 있는 만큼</b>${row("자리", W.cap[0], W.cap[1], `${W.cap[0]}/${W.cap[1]}명`)}${row("회비", W.fee[0], W.fee[1], `지금 ${won(W.fee[0])} · 끝 ${won(W.fee[1])}`)}${row("내 저녁", W.eve[0], W.eve[1], `이번 달 ${W.eve[0]}/${B.weeks}번`)}
    <div class="small" style="margin-top:10px">다 채워도 한 달에 걷는 돈 <b class="gold">${won(W.best)}</b></div>${W.rv ? '<div class="small bad" style="margin-top:4px">옆 건물에 비슷한 모임이 있다</div>' : ""}${W.sp ? '<div class="small bad" style="margin-top:4px">부운영진이 자기 모임을 차렸다</div>' : ""}</div>`;
}
 
function staged(c, P) {
  const { S, esc, won, boardHead, actRow, meter } = c, C = S.club, B = CL.CL_BAL, N = CL.stageNext(S), g = N.g, NX = N.next, L = P.L;
  const nw = (k) => (N.nw[k] ? ` <span class="a6cl-new">새로</span>` : ""), at = (k) => (N.nw[k] ? ` data-clnew="${k}"` : "");
  const one = `<div class="tiny muted" style="margin-top:4px">회원 <b>${C.members}</b>/${P.cap}명 · 월 회비 ${won(P.fee)}${S.era?.pandemic > 0 ? "(화상)" : ""} · 지난달 남은 돈 <b class="${L && L.profit < 0 ? "bad" : ""}">${L ? won(L.profit) : "-"}</b></div>`;
  const main = `${P.calCard(`${Math.max(1, g)}단계 · ${esc(CL.STG_N[Math.max(1, g)])}`)}${g < 2 ? one : ""}</div>`;
   
  const band = g >= 2 ? `<div class="card"${at("band")}><div class="row"><b>회원 ${C.members}명${nw("band")}</b><span class="grow"></span><span class="tiny muted">정원 ${P.cap}명${P.v === "mine" ? " · 내 파티룸" : ""}${P.U.open ? ` ${UTAG}` : ""}</span></div>
      <div class="a6cl-mem">${P.dots}</div><div class="tiny muted">${P.stage}${L ? ` · 지난달 +${L.joined} −${L.left}` : ""}</div>${P.omen}</div>` : C.members < B.thin && L ? `<div class="tiny muted" style="margin:6px 2px 0">${B.thin}명이 안 되면 입소문이 안 나고 나가는 사람이 많아요. 모집으로 채워요.</div>` : "";
  const feeOn = g >= 3 || (C.fi ?? 1) !== 1;
  const book = g >= 2 || feeOn ? `<div class="card"${at("book")}>${N.nw.book ? `<div class="small" style="margin-bottom:6px"><b>모임 장부</b>${nw("book")}</div>` : ""}${P.kv}${feeOn ? `<div${at("fee")}>${P.feeRow.replace("회비 단계 <b>", `회비 단계${nw("fee")} <b>`)}</div>` : ""}${P.desc}</div>` : "";
  const subOn = g >= 3 || C.sub;
  const sub = subOn ? `<div${at("sub")}>${N.nw.sub ? `<div class="small" style="margin:8px 2px 0"><b>부운영진</b>${nw("sub")}</div>` : ""}${actRow("cl_sub", undefined, C.sub ? "부운영진 해제" : "부운영진 세우기")}</div>` : "";
   
  const h = (C.hist || []).slice(-12), hm = Math.max(1, ...h.map((x) => Math.abs(x)));
  const hist = g >= 4 ? `<div class="card"${at("hist")}><h3>모임 연혁${nw("hist")}</h3><div class="kv"><div><div class="k">운영</div><div class="v">${C.months}달</div></div><div><div class="k">최고 회원</div><div class="v">${C.peak}명</div></div><div><div class="k">지금까지 남긴 돈</div><div class="v ${C.cum < 0 ? "bad" : "good"}">${won(Math.round(C.cum))}</div></div></div>
      <div class="a6cl-bars">${h.map((x) => `<i class="${x < 0 ? "neg" : ""}" style="height:${Math.max(4, Math.round(Math.abs(x) / hm * 100))}%"></i>`).join("")}</div><div class="tiny muted" style="margin-top:4px">최근 ${h.length}달 남은 돈</div></div>` : "";
   
  const Y = C.y1 || {}, ivs = CMR.ivOpen(S) ? CMR.ivList(S) : [], dn = [[(Y.in || 0) >= CMR.Y1.need, "아는 사람 셋"], [Y.sp, "동네 가게 찬조"], [Y.jt, "공동 행사"]].filter((x) => x[0]);
  const first = !CMR.on() || C.months > 13 ? "" : CMR.ivOpen(S) || dn.length ? `<div class="card a6cl-y1"><h3>모임 첫해</h3>${dn.length ? `<div class="chips">${dn.map((x) => `<span class="chip">✓ ${x[1]}</span>`).join("")}</div>` : ""}${CMR.ivOpen(S) ? `<div class="small" style="margin-top:4px"><b>"모임 한번 나와요"</b> · 온 사람 ${Y.in || 0}/${CMR.Y1.need}명</div><div class="tiny muted">그 취미를 좋아하는 사람이 잘 와요. 한 달에 두 명까지, 행동력은 안 들어요.</div>${ivs.length ? `<div class="a6cl-iv">${ivs.map(({ id, i }) => `<button data-clinv="${id}" ${i.left > 0 ? "" : "disabled"}><b>${esc(c.E.CHAR[id].name)}</b><span>${i.like ? "좋아할 듯" : i.p >= 0.5 ? "친해서 올 듯" : "글쎄"}</span></button>`).join("")}</div>` : `<div class="tiny muted" style="margin-top:4px">부를 만큼 친한 사람이 없어요. 지도에서 먼저 말을 걸어 봐요.</div>`}` : ""}</div>` : "";
  const g2c = C.g2 ? `<div class="card"><div class="row"><b>2기</b><span class="grow"></span><span class="tiny muted">반장 수고비 매달 ${won(CMR.g2Pay(S))}</span></div><div class="tiny muted">${esc(CMR.LEAD[C.g2.l].n)} · ${esc(CMR.LEAD[C.g2.l].d)}</div></div>` : "";
  const nextS = NX ? `<div class="card"><h3>다음 단계: ${esc(NX.name)} <small>지금 ${Math.max(1, g)}단계</small></h3>${meter(N.pct, 100, "var(--gold)")}<div class="a6cl-items">${NX.items.map((x) => `<span>${esc(x.n)} <b class="${x.ok ? "ok" : ""}">${x.now}/${x.need}</b></span>`).join("")}</div></div>` : "";
  return `${boardHead("club")}${main}${wallCard(c)}${first}${band}${g2c}${book}${actRow("cl_host")}${actRow("cl_promo")}${actRow("cl_after")}${sub}${hist}${SJ_PARTNER(c)}${nextS || s2Card(S, "club", esc)}
    <div class="row" style="margin-top:8px"><span class="grow"></span><button class="btn sm danger" data-act="cl_close">모임 접기</button></div>`;
}
 
function SJ_PARTNER(c) {
  const { S, actRow } = c, n = (S.pr?.rooms || []).filter((x) => x.status === "open").length;
  if (!S.sj?.active?.includes("pr") || !n) return "";
  return `<div class="card"><div class="row"><b>내 파티룸에 유치한 모임</b><span class="grow"></span><b>${S.pr.partners || 0}/${n * CL.CL_BAL.partnerMax}</b></div><div class="tiny muted">대기업 파티룸 체인에 뺏긴 예약이 모임 하나마다, 내 모임 회원 10명마다 4분의 1씩 돌아와요(지금 ${Math.round(CL.prFill(S) * 100)}% 회복)</div></div>${actRow("cl_partner")}`;
}
