// 12-26 파티룸 홍보 화면(규칙 engine/prmkt.js). 홍보 카드(손님이 온 길 · 광고비 · 인별), 우주공간 페이지 창, 인별 글 창
// c = { S, PR, MKT, D, esc, won, openWin, closeWin, act(id, arg), save, render, toast }
const CSS = `
.a6mk .fn{display:grid;gap:5px;margin:2px 0 10px;font-size:13px}
.a6mk .fn div{display:flex;justify-content:space-between;gap:8px;margin-inline:auto;padding:7px 11px;border:1px solid var(--line);border-radius:9px;background:var(--panel2)}
.a6mk .fn div:nth-child(1){width:100%}.a6mk .fn div:nth-child(2){width:90%}.a6mk .fn div:nth-child(3){width:80%;border-color:var(--gold)}
.a6mk .src{display:flex;height:10px;border-radius:5px;overflow:hidden;gap:2px;margin:0 0 5px}.a6mk .src i{display:block;min-width:2px}
.a6mk .lg{display:flex;flex-wrap:wrap;gap:3px 12px;font-size:12px;color:var(--muted);margin-bottom:10px}.a6mk .lg i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px}
.a6mk .tip{font-size:13px;line-height:1.55;margin:0 0 10px;word-break:keep-all}
.a6mk .ad{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.a6mk .ad small{grid-column:1/-1;font-size:12px;color:var(--muted)}.a6mk .ad .bs{display:flex;gap:5px}.a6mk .ad button{min-width:48px;min-height:40px;padding:4px 7px}
.a6mk .hd{display:flex;align-items:center;gap:8px;margin:0 0 6px}.a6mk .hd b{font-size:15px}.a6mk .hd .btn{margin-left:auto;min-height:40px}
.a6mk .ig{border-top:1px solid var(--line);margin-top:8px;padding-top:10px}
.a6pg-pk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.a6pg button.o{display:block;width:100%;font:inherit;text-align:left;color:var(--fg);background:var(--panel2);border:1px solid var(--line);border-radius:11px;padding:10px 12px;margin-top:7px;min-height:46px;cursor:pointer;word-break:keep-all}
.a6pg button.o small{display:block;font-size:12px;line-height:1.45;color:var(--muted)}.a6pg button.o.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}.a6pg button.o b{font-size:14px}
.a6pg-pk button.o{margin:0;padding:0;overflow:hidden}.a6pg-pk span{display:block;padding:7px 9px 9px}.a6pg-im{display:block;aspect-ratio:3/2;background-size:cover;background-position:center}
.a6pg-im.glow{background-size:78%;background-position:50% 60%;filter:saturate(1.7) brightness(1.25) contrast(1.1)}
.a6pg .lb{font-size:13px;color:var(--gold);font-weight:700;margin:14px 0 6px}.a6pg .say{background:var(--panel2);border-radius:11px;padding:10px 12px;margin:10px 0 4px;font-size:14px}.a6pg .say small{display:block;color:var(--gold);font-size:12px}
.a6pg-row{display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:9px;align-items:center;margin:8px 0;font-size:13px}.a6pg-row .a6pg-im{aspect-ratio:1;border-radius:9px}.a6pg-row .btn{min-height:40px}
`;
let put = false;
const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
const PIC = { room: "room", table: "table", beam: "beam", glow: "room" }, n0 = (x) => Math.round(x).toLocaleString("ko-KR");
const im = (k, old) => `<span class="a6pg-im ${k === "glow" ? "glow" : ""}" style="background-image:url(img/prmk/${PIC[k] || "room"}.webp)${old ? ";filter:grayscale(.8)" : ""}" aria-hidden="true"></span>`;
const SRC = [["app", "앱에서 그냥", "#8a93b8"], ["se", "검색 광고", "#e0a93f"], ["ig", "인별", "#e0719c"], ["ex", "체험단", "#5fb58a"]];

// 지점 카드 안 한 줄: 지금 걸린 사진·제목·안내
export function pageRow(c, rm) {
  const { MKT, esc } = c; if (!MKT.on() || !rm.pg) return ""; css(); const g = rm.pg, old = MKT.photoOld(rm);
  return `<div class="a6pg-row">${im(g.ph, old)}<div><b>${esc(MKT.titleOf(g.ti, rm))}</b><div class="tiny ${old ? "bad" : "muted"}">${old ? "사진이 옛날 방이에요" : esc(MKT.PHOTO[g.ph]?.n || "")}</div><div class="tiny ${g.gu === "ask" ? "bad" : "muted"}">${esc(MKT.GUIDE[g.gu]?.n || "")}</div></div><button class="btn sm" data-mkpg="${esc(rm.id)}">페이지</button></div>`;
}
// 홍보 카드
export function card(c, rm) {
  const { S, MKT, esc, won } = c; if (!MKT.on() || !S.pr.mk) return ""; css();
  const m = S.pr.mk, g = m.ig, a = MKT.adNow(S), two = MKT.stg(S) >= 2, fee = MKT.feeOf(S, a), nR = S.pr.rooms.filter((x) => x.status === "open" && !(x.banned > 0)).length, F = rm?.last?.fn, T = rm ? MKT.tip(S, rm) : null, K = MKT.K, dec = S.cal === 12;
  const adRow = (k, n, d, opts) => `<div class="ad"><b>${n}</b><div class="bs">${opts.map((v, i) => `<button class="btn sm ${a[k] === i ? "gold" : ""}" data-mkad="${k}:${i}" aria-pressed="${a[k] === i}">${v ? won(v) : "0"}</button>`).join("")}</div><small>${d}</small></div>`;
  const pi = S.pi || 1, w = (v, x = 1) => Math.round(v * pi * x);
  const posted = g.nT === S.t ? g.n : 0, why = MKT.canPost(S);
  return `<div class="card a6mk" data-aim="pr-mk"><h3>홍보${c.nw || ""} <small>광고비 ${won(fee * nR)}${nR > 1 ? ` · 지점마다 ${won(fee)}` : ""}</small></h3>
  ${F ? `<div class="fn"><div><span>앱에서 본 사람</span><b>${n0(F.see)}명</b></div><div><span>눌러 본 사람</span><b>${n0(F.c)}명</b></div><div><span>예약</span><b>${n0(F.b)}건</b></div></div>
  ${two ? `<div class="src" aria-hidden="true">${SRC.map(([k, , col]) => (F.src[k] > 0.005 ? `<i style="flex:${F.src[k].toFixed(3)};background:${col}"></i>` : "")).join("")}</div><div class="lg">${SRC.filter(([k]) => F.src[k] > 0.005).map(([k, n, col]) => `<span><i style="background:${col}"></i>${n} ${Math.round(F.src[k] * 100)}%</span>`).join("")}</div>` : ""}` : `<div class="tiny muted" style="margin-bottom:8px">첫 달 장사가 끝나면 손님이 온 길이 여기 보여요.</div>`}
  ${T ? `<p class="tip"><b class="${T.k ? "gold" : "good"}">${T.k ? "새는 곳" : "좋아요"}</b> ${esc(T.t)}</p>` : ""}
  <div class="hd"><b>이번 달 광고비</b>${two ? `<button class="btn sm ${m.auto ? "gold" : ""}" data-mkauto="${m.auto ? 0 : 1}" aria-pressed="${!!m.auto}">알아서 나눠 쓰기</button>` : ""}</div>
  ${adRow("se", "검색 광고", dec ? "다들 광고를 거는 달이라 값이 두 배예요" : "켜면 바로 오고 끄면 바로 끊겨요", (two ? K.seFee : K.seFee.slice(0, 2)).map((v) => w(v, dec ? 2 : 1)))}
  ${two ? adRow("ig", "인별 광고", g.on ? "팔로워가 남아요" : "인별 계정이 있어야 효과가 나요", K.igFee.map((v) => w(v))) + adRow("ex", "체험단", "다음 달에 오고 후기가 남아요", K.exFee.map((v) => w(v))) : ""}
  ${g.on ? `<div class="ig"><div class="hd"><b>파티룸 인별</b><span class="small muted">팔로워 <b>${n0(g.f)}</b></span><button class="btn sm ${posted ? "" : "gold"}" data-act="pr_post" ${why ? "disabled" : ""}>글 올리기 ⚡1</button></div><div class="tiny muted">${posted ? `이번 달 글 ${posted}개` : "이번 달은 아직 조용해요"} · 글이 퍼지는 힘 ${g.pull >= 0.7 ? "좋음" : g.pull >= 0.35 ? "보통" : "약함"}${posted ? "" : " · 쉬면 퍼지는 힘만 줄고 팔로워는 남아요"}</div>${S.pr.sys.manager ? `<button class="btn sm ${g.mgr ? "gold" : ""}" style="margin-top:8px" data-mkmgr="${g.mgr ? 0 : 1}" aria-pressed="${!!g.mgr}">${g.mgr ? "매니저가 올리는 중" : "매니저에게 글 맡기기"}</button>` : ""}</div>`
    : m.ask ? `<div class="ig"><div class="hd"><b>파티룸 인별</b><button class="btn sm gold" data-mkig>계정 만들기</button></div><div class="tiny muted">손님이 태그할 데가 없대요</div></div>` : ""}</div>`;
}
// 우주공간 페이지 창: 제목·안내는 바로 바뀌고, 사진은 다시 찍는다(⚡1)
export function pageWin(c, id, shot) {
  const { S, MKT, D, esc, openWin, closeWin } = c, rm = S.pr.rooms.find((x) => x.id === id); if (!rm) return; css(); if (!rm.pg) MKT.setPage(rm, {}, S.t); const g = rm.pg, od = S.ord?.pr, again = od?.on && od.t === S.t; // 특별 주문을 받은 달에는 같은 사진도 다시 찍는다
  openWin(`<div class="a6pg"><h2>${shot ? "대표 사진 다시 찍기" : "우주공간 페이지"} <button class="x" data-close>✕</button></h2><div class="small muted">${esc(rm.name)} · 올 손님은 ${(D.CONCEPTS[rm.concept].seg || []).slice(0, 2).map(esc).join(", ")}</div>
  <div class="lb">대표 사진 <span class="tiny muted">다시 찍기 ⚡1</span></div><div class="a6pg-pk">${Object.entries(MKT.PHOTO).map(([k, P]) => `<button class="o ${g.ph === k ? "on" : ""}" data-ph="${k}">${im(k)}<span><b>${P.n}</b><small>${P.d}</small></span></button>`).join("")}</div>
  ${shot ? "" : `<div class="lb">제목</div>${Object.entries(MKT.TITLE).map(([k, x]) => `<button class="o ${g.ti === k ? "on" : ""}" data-ti="${k}"><b>${esc(MKT.titleOf(k, rm))}</b><small>${x.d}</small></button>`).join("")}
  <div class="lb">안내</div>${Object.entries(MKT.GUIDE).map(([k, x]) => `<button class="o ${g.gu === k ? "on" : ""}" data-gu="${k}"><b>${x.n}</b><small>${x.d}</small></button>`).join("")}`}
  <button class="btn" style="width:100%;margin-top:12px;min-height:46px" data-close>닫기</button></div>`, (w) => {
    w.querySelectorAll("[data-ph]").forEach((b) => b.onclick = () => { const k = b.dataset.ph; if (k === g.ph && !again && !MKT.photoOld(rm)) return c.toast([], "지금 걸려 있는 사진이에요"); closeWin(); c.act("pr_promo", JSON.stringify({ id: rm.id, ph: k })); });
    const set = (o) => { MKT.setPage(rm, o, S.t); c.save(); c.render(); const y = w.querySelector(".win")?.scrollTop || 0; pageWin(c, id); const n = w.querySelector(".win"); if (n) n.scrollTop = y; };
    w.querySelectorAll("[data-ti]").forEach((b) => b.onclick = () => set({ ti: b.dataset.ti })); w.querySelectorAll("[data-gu]").forEach((b) => b.onclick = () => set({ gu: b.dataset.gu }));
  });
}
// 인별 글 창: 글 고르기 → act → 댓글 하나에 답하기
export function postWin(c) {
  const { S, MKT, openWin, closeWin } = c; css(); const wk = MKT.allWork(S), pc = { party: wk ? "room" : "table", date: "room", reel: wk ? "room" : "party" };
  openWin(`<div class="a6pg"><h2>오늘은 뭘 올릴까 <button class="x" data-close>✕</button></h2><div class="small muted">파티룸 인별 · 팔로워 ${n0(S.pr.mk.ig.f)}명${S.pr.mk.ig.nT === S.t && S.pr.mk.ig.n ? " · 같은 달에 여러 번 올리면 덜 퍼져요" : ""}</div>${Object.entries(MKT.POST).map(([k, P0]) => [k, MKT.postOf(S, k)]).map(([k, P]) => `<button class="o" data-po="${k}" style="display:grid;grid-template-columns:64px minmax(0,1fr);gap:10px;align-items:center"><span class="a6pg-im" style="aspect-ratio:1;border-radius:8px;background-image:url(img/prmk/${pc[k]}.webp)"></span><span><b>${P.n}</b><small>${P.d}</small></span></button>`).join("")}</div>`,
    (w) => w.querySelectorAll("[data-po]").forEach((b) => b.onclick = () => { closeWin(); c.act("pr_post", b.dataset.po); }));
}
export function askWin(c) {
  const { S, MKT, esc, openWin, closeWin } = c, A = MKT.askNow(S); if (!A) return false; css();
  openWin(`<div class="a6pg"><h2>새 댓글</h2><div class="say"><small>방금 올린 글에</small>${esc(A.w)}</div>${A.a.map((x, i) => `<button class="o" data-ch="${i}"><b>${esc(x[0])}</b></button>`).join("")}</div>`, (w) => w.querySelectorAll("[data-ch]").forEach((b) => b.onclick = () => {
    const R = MKT.reply(S, +b.dataset.ch); c.save(); if (!R.ok) return closeWin();
    openWin(`<div class="a6pg"><h2>${R.v === 2 ? "잘 통했다" : R.v === 1 ? "그럭저럭" : "놓쳤다"}</h2><p class="small" style="line-height:1.7;margin:4px 0 10px">${esc(R.tx)}</p>${R.add ? `<div class="tag green">팔로워 +${R.add}</div>` : ""}<button class="btn gold" style="width:100%;margin-top:14px;min-height:46px" data-ok>확인</button></div>`, (v) => { v.querySelector("[data-ok]").onclick = () => { closeWin(); c.render(); }; }, true);
  }), true);
  return true;
}
export function bind(c, q) {
  const { S, MKT } = c, go = () => { c.save(); c.render(); };
  q("[data-mkad]", (el) => { const [k, v] = el.dataset.mkad.split(":"); MKT.setAd(S, k, +v); go(); });
  q("[data-mkauto]", (el) => { MKT.setAd(S, "auto", +el.dataset.mkauto); go(); });
  q("[data-mkmgr]", (el) => { MKT.setMgr(S, +el.dataset.mkmgr); go(); });
  q("[data-mkig]", () => { c.toast(MKT.openIg(S, S.ins?.f || 0), "계정 이름을 정하는 데 40분이 걸렸다."); go(); });
  q("[data-mkpg]", (el) => pageWin(c, el.dataset.mkpg));
}
