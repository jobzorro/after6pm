// 미니게임(tax1) "영수증 고르기": 5월 종합소득세를 직접 정리하는 해에만 나온다(12-23 묶음 4, 대표 "네 가지 다 만들기"). 창은 tax_mg_ui.js, 규칙은 engine/taxpro.js(tx_may)
// 영수증 열 장이 한 장씩 나온다. 투잡에 쓴 돈이면 '경비로 넣는다', 내가 쓴 돈이면 '내 지갑'. 하고 있는 투잡에 맞춰 나온다(opts.ctx.jobs).
// 점수: 맞힌 장수 ÷ 10(낮아도 0.3). 개인 영수증을 두 장 넘게 경비로 넣으면 0.2 = 할인 없음 + 다음 해 확인 요청 편지(엔진이 0.25 아래로 읽는다).
// 조작: 누르기만. 한 장에 7초(처음 두 판은 더 길게), 늦으면 내 지갑으로 둔다. 자동 조작 window.__mgdbg.tax1 = "good" | "bad"
// mg.js 와 서로 불러 쓰므로, 맨 위에서는 불러온 것을 바로 쓰지 않는다(함수 안에서만).
import { frame, timer, SFX, vib, rnd, shuffle, clamp } from "../mg.js";

export const N = 10, SEC = 7, BADMAX = 2;
// [이름, 만원 단위가 아닌 원, 까닭]
export const BIZ = {
  pr: [["락스와 고무장갑", 18400, "방 청소에 쓴 돈"], ["파티 풍선 두 봉", 23000, "방 꾸밈에 쓴 돈"], ["블루투스 마이크 수리", 45000, "손님이 쓰는 물건"], ["도어락 건전지", 6800, "방에 다는 물건"], ["보드게임 세 상자", 87000, "방에 두는 물건"]],
  cs: [["첨삭용 빨간 펜 한 다스", 9600, "첨삭에 쓴 돈"], ["화상 회의 프로그램 구독", 19800, "상담에 쓰는 프로그램"], ["면접 질문집", 22000, "상담 자료"], ["스터디룸 두 시간", 16000, "멘티를 만난 자리"], ["크멍 광고비", 55000, "손님을 모은 돈"]],
  insta: [["촬영용 조명", 68000, "촬영에 쓴 돈"], ["편집 앱 구독", 12900, "편집에 쓰는 앱"], ["제품 촬영 소품", 31000, "촬영에 쓴 돈"], ["삼각대", 42000, "촬영에 쓴 돈"], ["공구 샘플 택배비", 8500, "공구에 쓴 돈"]],
  airbnb: [["수건 스무 장", 96000, "손님이 쓰는 물건"], ["침구 세탁비", 48000, "숙소에 쓴 돈"], ["어메니티 한 상자", 37000, "손님이 쓰는 물건"], ["숙소 전구", 14000, "숙소에 다는 물건"], ["웰컴 간식", 21000, "손님에게 준 것"]],
  ucafe: [["원두 5kg", 98000, "커피에 쓴 돈"], ["얼음 컵 천 개", 64000, "매장 재료"], ["커피 기계 점검비", 90000, "매장 기계"], ["매장 와이파이 요금", 27500, "매장 통신비"], ["우유 두 상자", 41000, "커피에 쓴 돈"]],
  chicken: [["튀김기름 두 통", 118000, "매장 재료"], ["치킨 무 백 개", 45000, "매장 재료"], ["배달 앱 광고비", 88000, "주문을 받은 돈"], ["포장 상자", 73000, "매장 재료"], ["주방 후드 청소", 150000, "매장에 쓴 돈"]],
  tutoring: [["태블릿 펜촉", 15900, "수업에 쓴 돈"], ["기출 문제집 네 권", 52000, "수업 자료"], ["화상 수업 프로그램", 19800, "수업에 쓰는 프로그램"], ["웹캠", 59000, "수업에 쓴 돈"], ["전단지 인쇄", 30000, "학생을 모은 돈"]],
  webnovel: [["맞춤법 검사기 구독", 9900, "원고에 쓴 돈"], ["표지 그림값", 200000, "작품에 쓴 돈"], ["취재로 산 역사책", 26000, "취재 자료"], ["키보드", 89000, "원고에 쓰는 물건"], ["작업실 하루 이용권", 12000, "원고 쓴 자리"]],
  tarot: [["타로 카드 덱", 42000, "상담에 쓰는 카드"], ["상담 탁자 천", 18000, "상담 자리에 쓴 돈"], ["양초 여섯 개", 15000, "상담 자리에 쓴 돈"], ["플리마켓 자릿세", 50000, "손님을 만난 자리"], ["타로 해설서", 24000, "상담 공부"]],
  carwash: [["극세사 타월 열 장", 28000, "세차에 쓴 돈"], ["휠 세정제", 19000, "세차에 쓴 돈"], ["고압 호스", 74000, "세차 장비"], ["작업 차 기름값", 60000, "손님 차로 가는 길"], ["영업 배상 보험료", 43000, "일하다 다칠 때의 보험"]],
  buying: [["국제 배송비", 134000, "물건을 들여온 돈"], ["에어캡 큰 두루마리", 22000, "포장에 쓴 돈"], ["구매대행 프로그램", 33000, "주문에 쓰는 프로그램"], ["샘플 텀블러", 27000, "팔기 전에 확인한 물건"], ["택배 송장 용지", 11000, "포장에 쓴 돈"]],
  petsit: [["배변 봉투 한 상자", 13000, "돌봄에 쓴 돈"], ["예비 목줄", 17000, "돌봄에 쓴 물건"], ["간식용 북어", 14500, "맡은 강아지 간식"], ["펫시터 보험료", 38000, "돌보다 다칠 때의 보험"], ["방문용 덧신", 9000, "돌봄에 쓴 물건"]],
  club: [["이름표 마흔 장", 8000, "모임에 쓴 돈"], ["모임 공간 대관료", 60000, "모임 연 자리"], ["다과 한 상자", 35000, "회원에게 나눈 것"], ["단체 사진 인화", 12000, "모임에 쓴 돈"], ["모임 앱 구독", 9900, "회원 관리에 쓰는 앱"]],
  vibe: [["서버 이용료", 48000, "앱을 돌리는 돈"], ["도메인 1년", 16500, "앱 주소"], ["코딩 도우미 구독", 29000, "앱을 만든 돈"], ["앱 장터 등록비", 135000, "앱을 올린 돈"], ["테스트용 중고 폰", 90000, "앱을 확인한 물건"]],
  pioneer: [["클래스 재료 열두 벌", 84000, "수업 재료"], ["안내 책자 인쇄", 40000, "클래스에 쓴 돈"], ["공방 하루 대여", 70000, "클래스 연 자리"], ["클래스 배너", 26000, "사람을 모은 돈"], ["안전 장갑", 15000, "수업에 쓴 물건"]],
};
export const BIZ_ANY = [["투잡 명함 이백 장", 25000, "투잡 이름으로 만든 것"], ["거래처에 보낸 택배", 5500, "투잡 일로 보낸 것"], ["투잡 통장 이체 수수료", 1000, "투잡 통장에서 나간 돈"], ["세금 계산서 프로그램", 11000, "장부에 쓰는 프로그램"]];
export const ME = [["심야 치킨 한 마리", 23000, "혼자 먹은 야식"], ["헬스장 석 달", 180000, "내 몸에 쓴 돈"], ["친구 결혼 축의금", 100000, "친구에게 낸 돈"], ["넷플렉스 한 달", 17000, "집에서 본 것"], ["출근용 구두", 129000, "회사 갈 때 신는 것"], ["엄마 생신 케이크", 38000, "가족에게 쓴 돈"], ["집 앞 이발소", 18000, "내 머리"], ["주말 영화 두 장", 30000, "내가 본 영화"], ["우리 집 전기 요금", 47000, "사는 집에 쓴 돈"], ["해장국 두 그릇", 22000, "친구와 먹은 밥"], ["소화제와 파스", 12500, "내 몸에 쓴 돈"], ["집들이 휴지", 19800, "친구에게 준 선물"], ["이사 청소", 250000, "사는 집에 쓴 돈"], ["여름휴가 항공권", 310000, "놀러 간 비행기"]];

export function deal(jobs) {
  const own = shuffle((jobs || []).flatMap((j) => (BIZ[j] || []).map((x) => ({ x, j })))), any = shuffle(BIZ_ANY.map((x) => ({ x })));
  const nb = 5 + (rnd() < 0.5 ? 1 : 0), biz = [...own.slice(0, nb - 1), ...any].slice(0, nb), me = shuffle(ME.map((x) => ({ x, me: 1 }))).slice(0, N - biz.length); // 12-23 QA: 투잡을 다 접은 해에는 경비가 네 장뿐이라 내 영수증으로 채운다
  while (biz.length + me.length < N) me.push({ x: ME[me.length % ME.length], me: 1 });
  return shuffle([...biz, ...me]).map(({ x, me: m }) => ({ n: x[0], w: x[1], why: x[2], biz: !m }));
}
export const scoreOf = (good, bad) => (bad >= BADMAX ? 0.2 : clamp(good / N, 0.3, 1));

const CSS = `
.a6tx{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(#3b2d24,#1d1611);overflow:auto}
.a6tx-top{width:100%;display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:#f0dfca}
.a6tx-r{position:relative;width:min(290px,94%);margin-top:clamp(4px,5vh,46px);background:#fdfbf4;color:#23201b;padding:16px 16px 20px;box-shadow:0 8px 18px #0009;font-variant-numeric:tabular-nums;animation:a6txin .22s ease-out both;clip-path:polygon(0 0,100% 0,100% calc(100% - 7px),95% 100%,90% calc(100% - 7px),85% 100%,80% calc(100% - 7px),75% 100%,70% calc(100% - 7px),65% 100%,60% calc(100% - 7px),55% 100%,50% calc(100% - 7px),45% 100%,40% calc(100% - 7px),35% 100%,30% calc(100% - 7px),25% 100%,20% calc(100% - 7px),15% 100%,10% calc(100% - 7px),5% 100%,0 calc(100% - 7px))}
@keyframes a6txin{from{transform:translateY(-16px) rotate(1.2deg);opacity:0}}
.a6tx-r small{display:block;text-align:center;font-size:12px;font-weight:700;color:#7a7264;border-bottom:1px dashed #b9b09f;padding-bottom:8px}
.a6tx-r b{display:block;margin:24px 0 20px;font-size:22px;font-weight:900;line-height:1.35;word-break:keep-all}
.a6tx-r span{display:flex;justify-content:space-between;font-size:17px;font-weight:800;border-top:1px dashed #b9b09f;padding-top:8px}
.a6tx-r.ok{outline:4px solid #37a86a}.a6tx-r.ng{outline:4px solid #d9483b}
.a6tx-s{min-height:44px;text-align:center;font-size:14px;font-weight:800;line-height:1.5;color:#e9d9c5;word-break:keep-all}
.a6tx-s.ok{color:#8ff0b8}.a6tx-s.ng{color:#ffb0a6}
.a6tx-d{display:flex;gap:5px}.a6tx-d i{width:17px;height:7px;border-radius:3px;background:#5a4a3c}.a6tx-d i.ok{background:#46c27f}.a6tx-d i.ng{background:#e0604f}
.mg-tax1 .mg-foot{display:flex;gap:8px}.mg-tax1 .mg-foot .mg-btn{flex:1;min-height:54px;font-size:16px}
`;

export const GAME = {
  key: "tax1", base: "tax", n: "영수증 고르기", desc: "서랍 속 영수증 열 장에서 투잡에 쓴 돈만 골라 세금을 줄여요",
  how: ["1년 치 영수증이 <b>한 장씩</b> 나와요. 모두 열 장이에요.", "투잡에 쓴 돈이면 <b>경비로 넣는다</b>, 내가 먹고 입고 논 돈이면 <b>내 지갑</b>을 눌러요.", "한 장 맞힐 때마다 세금이 <b>1%</b>씩 줄어 최대 <b>10%</b>. 내 영수증을 <b>두 장</b> 경비로 넣으면 할인이 없어요!"],
  steps: () => [["🧾", "영수증 보기"], ["👆", "경비? 내 지갑?"], ["💸", "세금 −10%"]],
  css: CSS,
  run(host, ez, finish, skill, opts) {
    const dbg = typeof window !== "undefined" && window.__mgdbg ? window.__mgdbg : null, auto = dbg && dbg.tax1, slow = opts?.slow || 1;
    const L = deal(opts?.ctx?.jobs), per = SEC * slow * (1 + (Math.max(1, ez || 1) - 1) * 0.5);
    let i = -1, good = 0, bad = 0, lock = true, over = false, tm = null, ct = 0;
    const F = frame(host, "tax1", "영수증 고르기", "", "", `<button class="mg-btn" data-a="0" disabled>내 지갑</button><button class="mg-btn gold" data-a="1" disabled>경비로 넣는다</button>`);
    F.stage.insertAdjacentHTML("beforeend", `<div class="a6tx"><div class="a6tx-top"><span data-k="n"></span><span data-k="t"></span></div><div class="a6tx-d">${L.map(() => "<i></i>").join("")}</div><div class="a6tx-r"><small>영수증</small><b></b><span><em style="font-style:normal">합계</em><em style="font-style:normal" data-k="w"></em></span></div><div class="a6tx-s"></div></div>`);
    const $ = (q) => F.stage.querySelector(q), card = $(".a6tx-r"), say = $(".a6tx-s"), dots = [...F.stage.querySelectorAll(".a6tx-d i")], bs = [...F.foot.querySelectorAll("[data-a]")];
    const later = (fn, ms) => setTimeout(() => { if (!over && host.isConnected) fn(); }, ms), cut = () => (bad >= BADMAX ? 0 : good);
    const top = () => { $("[data-k=n]").textContent = `${Math.min(N, i + 1)}/${N}장`; $("[data-k=t]").textContent = bad >= BADMAX ? "할인 없음" : `세금 −${good}%`; F.sc.textContent = `${good}장`; };
    const next = () => {
      if (++i >= N) return end(); const c = L[i]; lock = false; bs.forEach((b) => (b.disabled = false));
      card.className = "a6tx-r"; card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
      card.querySelector("b").textContent = c.n; $("[data-k=w]").textContent = c.w.toLocaleString("ko-KR") + "원"; say.className = "a6tx-s"; say.textContent = "투잡에 쓴 돈일까요?"; top(); SFX.pop();
      const my = ++ct; if (tm) tm.stop(); tm = timer(per, F.bar, () => { if (ct === my && !lock) go(false, true); });
      if (auto) later(() => { if (ct === my && !lock) go(auto === "good" ? c.biz : !c.biz); }, 260);
    };
    const go = (v, late) => {
      if (lock) return; lock = true; ct++; if (tm) tm.stop(); bs.forEach((b) => (b.disabled = true));
      const c = L[i], ok = v === c.biz; if (ok) good++; else if (v) bad++;
      dots[i].className = ok ? "ok" : "ng"; card.classList.add(ok ? "ok" : "ng"); say.className = "a6tx-s " + (ok ? "ok" : "ng");
      say.textContent = `${late ? "늦어서 내 지갑으로. " : ""}${ok ? "맞아요. " : "아니에요. "}${c.why}${!ok && v && bad === 1 ? ". 한 장 더 섞이면 할인이 없어요" : ""}`;
      if (ok) { SFX.stamp(); vib(8); } else F.miss(card); top(); later(next, auto ? 200 : ok ? 850 : 1500);
    };
    bs.forEach((b) => (b.onclick = () => go(b.dataset.a === "1")));
    const end = () => {
      if (tm) tm.stop(); ct++; SFX.end(); const sc = scoreOf(good, bad);
      setTimeout(() => { over = true; if (!host.isConnected) return; finish(sc, bad >= BADMAX ? `내 영수증이 <b>${bad}장</b> 섞여 이번 5월은 할인이 없어요` : `영수증 <b>${good}장</b>을 맞혀 세금 <b>−${Math.round(sc * 10)}%</b>`, `<div>${bad >= BADMAX ? "내년에 확인 편지가 한 통 올 것 같아요" : "맡기지 않고 직접 줄인 돈이에요"}</div>`, [["맞힌 영수증", good / N], ["섞이지 않음", clamp(1 - bad / BADMAX, 0, 1)]]); }, 500);
    };
    later(next, 500); top();
  },
};
