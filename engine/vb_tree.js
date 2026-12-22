// 12-15 바이브코딩 분야 RPG 묶음 5: 전직형 스킬 트리·칭호의 바이브 데이터(공통 틀 engine/tree.js 의 두 번째 손님). 스위치 VB_RPG_ON 을 켤 때만 읽힌다.
// 12-22 타로처럼 바꿈(대표 "다른 것도 타로처럼"): 중후반에 갈래 하나를 골라 굳힌다. 기본기 3 → 갈래(외주·제품·자동화·게임) → 앞 장 세 갈림(둘 중 하나씩) → 직함 오름 → 뒷장 세 갈림. 사람·관계도 둘 중 하나씩 셋.
// 점수·여는 때는 engine/tree.js LATE(vibe.js treePts·openTick). 칸 그림은 web/img/vbt(칸 id 의 번호가 그림 번호).
// 효과 키는 엔진에서 읽는 곳이 하나씩이다(KEYS 옆 주석). 숫자는 작게.
import * as VR from "./vb_rpg.js";

// 효과 키 → 엔진에서 읽는 곳(vibe.js). 끈 판·트리 없는 판은 tx() 가 0 이라 식이 그대로다
export const KEYS = {
  spd: "speed() 만들기 속도 배율", win: "rpgWinCut 견적 따낼 확률(winP 위)", creep: "month 수정 요청 확률 배율", redo: "deliver 재작업 확률 배율",
  late: "month 마감 지난 달 평판 손해 줄이기", onTime: "deliver 제때 납품 평판", ret: "deliver 유지보수가 붙을 확률", retMax: "maxRets 유지보수 최대 건수",
  retQuit: "month 유지보수 해지 확률 줄이기", retFee: "deliver 새 유지보수 월 단가", agentCut: "month 하청 비용 비율 줄이기", lead: "month 달 마감 문의 수",
  compYr: "winP 해마다 세지는 견적 경쟁 줄이기", plan: "planScore 앱 기획 점수", gPlan: "planScore 게임 앱 기획 점수", trend: "planScore 유행 탄 앱 점수",
  appNeed: "planScore 앱 만들기 칸", piv: "pivNeed 방향 틀기 칸", rej: "deliver 앱 장터 심사 거절 확률", churn: "month 앱 해지율 줄이기",
  gChurn: "month 게임 앱 해지율 줄이기", priceMax: "appPriceMax 구독료 상한", sellK: "offerK 인수 제안 배수", cLose: "month 유지보수 가격 경쟁에서 잃을 확률 줄이기",
  hiQuit: "month 이해도 높은 도메인 계약 해지 확률 줄이기", meetU: "vb_meet 업계 모임 도메인 이해도", meetXp: "rpgMeet 개발자 모임 경험치", flopRep: "vb_launch 쪽박 출시기 평판",
  rev: "month 쪽박 앱 역주행 확률", gXp: "gxpAdd 게임 분야 경험치",
};
const N = (id, n, d, fx, end) => ({ id, n, d, fx, ...(end ? { end: 1 } : {}) });

export const VB_TREE = {
  id: "vibe",
  cost: { base: 1, grp: 2, s1: 2, s2: 3, half: 2 },
  sub: 0, /* 12-22 다른 갈래는 못 찍는다 */
  pairs: 1, /* 12-22 두 칸씩 둘 중 하나 */
  base: [
    N("b1", "프롬프트 감", "만들기 속도 +5%", { spd: 0.05 }),
    N("b2", "커밋 습관", "납품 재작업 확률 −10%", { redo: -0.1 }),
    N("b3", "첫 견적서의 용기", "외주 견적을 따낼 확률 +3%p", { win: 0.03 }),
  ],
  groups: {
    ppl: { n: "사람·관계", nodes: [
      N("g1", "개발자 모임 단골", "개발자 모임 경험치 +6", { meetXp: 6 }),
      N("g2", "사장님 말 알아듣기", "수정 요청 확률 −12%", { creep: -0.12 }),
      N("g3", "새벽 알림 끄기", "내 앱 해지율 −0.5%p", { churn: 0.005 }),
      N("g4", "동네 소개", "새 문의 +8%", { lead: 0.08 }),
      N("g5", "업계 사람 사귀기", "업계 모임에서 오르는 도메인 이해도 +35%", { meetU: 0.35 }),
      N("g6", "동료 개발자", "유지보수 계약 해지 확률 −0.4%p", { retQuit: 0.004 }, 1),
    ] },
  },
  dirs: {
    out: { n: "외주 장인", c1: "외주 장인", c2: "개발 스튜디오", s1: [
      N("o1", "견적서 템플릿", "외주 견적을 따낼 확률 +8%p", { win: 0.08 }),
      N("o2", "범위 문서 장인", "수정 요청 확률 −25%", { creep: -0.25 }),
      N("o3", "검수 체크리스트", "납품 재작업 확률 −25%", { redo: -0.25 }),
      N("o4", "납기 버퍼", "마감을 넘긴 달 평판 손해 −2 → −1", { late: 1 }),
      N("o5", "후기 부탁", "제때 납품하면 평판 +1 더", { onTime: 1 }),
      N("o6", "믿고 맡기는 외주", "납품 뒤 유지보수가 붙을 확률 +15%p", { ret: 0.15 }, 1),
    ], s2: [
      N("o7", "하청 관리", "하청 비용(유지보수·구독·한 번 판매 수입의 30%)이 25%로", { agentCut: 0.05 }),
      N("o8", "견적 경쟁 방패", "해마다 세지는 견적 경쟁 +6%p → +3%p", { compYr: 0.03 }),
      N("o9", "수주 파이프라인", "새 문의 +15%", { lead: 0.15 }),
      N("o10", "단골 고객사", "새 유지보수 계약 월 단가 +15%", { retFee: 0.15 }),
      N("o11", "코드 리뷰 금요일", "납품 재작업 확률 −20%", { redo: -0.2 }),
      N("o12", "스튜디오 간판", "외주 견적을 따낼 확률 +10%p", { win: 0.1 }, 1),
    ] },
    prod: { n: "제품 메이커", c1: "제품 메이커", c2: "서비스 운영자", s1: [
      N("p1", "사용자 인터뷰", "앱 기획 점수 +4", { plan: 4 }),
      N("p2", "작게 내기", "내 앱 만들기 칸 −1(가장 적게 6칸)", { appNeed: 1 }),
      N("p3", "출시 체크리스트", "앱 장터 심사 거절 확률 −15%p(0 아래로는 안 내려감)", { rej: -0.15 }),
      N("p4", "빠른 방향 틀기", "방향 틀기 만들기 3칸 → 2칸", { piv: 1 }),
      N("p5", "베타 테스터 모임", "내 앱 해지율 −0.8%p", { churn: 0.008 }),
      N("p6", "대박 감", "앱 기획 점수 +6", { plan: 6 }, 1),
    ], s2: [
      N("p7", "해지 방어", "내 앱 해지율 −1%p", { churn: 0.01 }),
      N("p8", "가격 실험", "구독료 상한 +1만", { priceMax: 1 }),
      N("p9", "사용자 커뮤니티", "앱 기획 점수 +4", { plan: 4 }),
      N("p10", "업데이트 루틴", "내 앱 해지율 −0.7%p", { churn: 0.007 }),
      N("p11", "공개 매출 보고서", "새 문의 +15%", { lead: 0.15 }),
      N("p12", "팔리는 서비스", "인수 제안 금액 월 순이익 ×5 더", { sellK: 5 }, 1),
    ] },
    auto: { n: "자동화 컨설턴트", c1: "자동화 컨설턴트", c2: "자동화 파트너사", s1: [
      N("a1", "현업 말 통역", "수정 요청 확률 −25%", { creep: -0.25 }),
      N("a2", "예외 처리 습관", "납품 재작업 확률 −25%", { redo: -0.25 }),
      N("a3", "유지보수 묶음 상품", "새 유지보수 계약 월 단가 +15%", { retFee: 0.15 }),
      N("a4", "답장 빠른 사람", "유지보수 계약 해지 확률 −0.5%p", { retQuit: 0.005 }),
      N("a5", "재계약 협상", "유지보수 가격 경쟁에서 잃을 확률 40% → 20%", { cLose: 0.2 }),
      N("a6", "야근을 지우는 사람", "유지보수 계약 최대 +1건", { retMax: 1 }, 1),
    ], s2: [
      N("a7", "업계 모임 단골손님", "업계 모임에서 오르는 도메인 이해도 +50%", { meetU: 0.5 }),
      N("a8", "유지보수 묶음 2호", "새 유지보수 계약 월 단가 +12%", { retFee: 0.12 }),
      N("a9", "장애 대응 매뉴얼", "유지보수 계약 해지 확률 −0.5%p", { retQuit: 0.005 }),
      N("a10", "소개가 도는 업계", "납품 뒤 유지보수가 붙을 확률 +10%p", { ret: 0.1 }),
      N("a11", "업계 이름값", "새 문의 +15%", { lead: 0.15 }),
      N("a12", "자동화 파트너", "이해도 80 넘는 도메인 계약 해지 확률 −0.5%p 더", { hiQuit: 0.005 }, 1),
    ] },
    game: { n: "인디 게임", c1: "인디 게임 개발자", c2: "인디 게임 스튜디오", s1: [
      N("m1", "놀이 테스트", "게임 앱(퀴즈·미니게임) 기획 점수 +6", { gPlan: 6 }),
      N("m2", "유행 감각", "유행 탄 앱 기획 점수 +6", { trend: 6 }),
      N("m3", "쪽박도 글감", "쪽박 출시기를 올리면 평판 +3 더", { flopRep: 3 }),
      N("m4", "역주행 낚시", "쪽박 앱 역주행 확률 달마다 1.5% → 3%", { rev: 0.015 }),
      N("m5", "한 판 1분", "내 앱 만들기 칸 −1(가장 적게 6칸)", { appNeed: 1 }),
      N("m6", "게임 잼", "게임 분야 경험치 +40%", { gXp: 0.4 }, 1),
    ], s2: [
      N("m7", "팬 커뮤니티", "게임 앱 해지율 −1.5%p", { gChurn: 0.015 }),
      N("m8", "시즌 업데이트", "게임 앱 기획 점수 +5", { gPlan: 5 }),
      N("m9", "랭킹판", "게임 앱 해지율 −1%p", { gChurn: 0.01 }),
      N("m10", "광고 줄이기", "구독료 상한 +1만", { priceMax: 1 }),
      N("m11", "플레이 기록 읽기", "게임 앱 기획 점수 +5", { gPlan: 5 }),
      N("m12", "스튜디오 첫 히트", "인수 제안 금액 월 순이익 ×4 더", { sellK: 4 }, 1),
    ] },
  },
};
export const DIRS = Object.keys(VB_TREE.dirs);
// 1차 전직 장면에서 추천하는 주방향: 간판 분야(웹·커머스 → 외주 장인 · 앱·AI → 제품 메이커 · 자동화·데이터 → 자동화 컨설턴트 · 게임 → 인디 게임)
const DIR_ENV = typeof process !== "undefined" ? process.env?.VBTREE_DIR : null; // 봇 측정용: 추천 주방향을 고정(out·prod·auto·game)
export const FIELD_DIR = { web: "out", shop: "out", app: "prod", ai: "prod", auto: "auto", data: "auto", game: "game" };
export const recDir = (R) => (VB_TREE.dirs[DIR_ENV] ? DIR_ENV : null) || FIELD_DIR[R?.focus || VR.topField(R || {}) || "web"] || "out";
// 봇의 부방향 순서(주방향마다)
export const SUB_PREF = { out: ["auto", "prod", "game"], prod: ["game", "out", "auto"], auto: ["out", "prod", "game"], game: ["prod", "out", "auto"] };

// 전직 장면 글(해설은 플레이어를 부르지 않는다 · 숫자를 쓰지 않는다)
export const CLS_TXT = {
  c1: "폴더를 정리하다 손이 멈췄다. 가게 예약 페이지, 내 앱, 회사 보고서 자동화, 퇴근길에 만든 미니게임. 되는 대로 다 만들었다. 그런데 \"그래서 뭐 만드는 분이에요?\"라는 질문에는 매번 대답이 길어진다.",
  pick: { out: "남의 가게 일을 제때, 깔끔하게 끝내는 사람", prod: "내 앱을 계속 내놓는 사람", auto: "회사 일이 저절로 돌아가게 만드는 사람", game: "사람들이 한 판 더 하게 만드는 사람" },
  c2: {
    out: "납품 목록이 한 화면에 다 안 들어온다. 견적 문의마다 \"그분한테 맡기면 된대요\"가 붙어 온다. 부탁받아 만들던 사람이 일을 골라 받는 사람이 됐다.",
    prod: "처음 보는 사람들이 내 앱 이름을 먼저 꺼냈다. 만들고 끝이 아니라, 돌아가게 지켜야 하는 서비스가 생겼다.",
    auto: "매달 돌봐 주는 회사가 여럿이 됐다. 고칠 때만 부르는 사람이 아니라, 맡겨 두는 파트너가 됐다.",
    game: "내가 만든 게임 기록을 모르는 사람들이 서로 자랑한다. 취미로 만든 한 판이 작은 스튜디오의 첫 작품이 됐다.",
  },
};

// ───────── 칭호(칭호 띠) ─────────
// 분야 칭호: 그 분야 Lv5 · Lv7 · Lv10. 특별 칭호: 조건을 채운 달에 붙는다. 엔딩('퇴근 후 1인 개발사'·'솔로프리너 독립'·'엑싯의 맛')·특전·피날레·인별 칭호 이름과 겹치지 않게 지었다(점검 도구가 본다).
export const FIELD_TITLES = {
  web: ["웹사이트 새내기", "믿고 맡기는 웹 장인", "웹사이트의 장인"],
  auto: ["자동화 새내기", "믿고 맡기는 자동화 장인", "자동화의 장인"],
  app: ["앱 만드는 새내기", "믿고 쓰는 앱 장인", "앱의 장인"],
  shop: ["결제 버튼 새내기", "믿고 맡기는 커머스 장인", "커머스의 장인"],
  data: ["대시보드 새내기", "숫자를 그리는 장인", "데이터의 장인"],
  ai: ["AI 도구 새내기", "믿고 쓰는 AI 도구 장인", "AI 도구의 장인"],
  game: ["게임 만드는 새내기", "한 판 더 장인", "게임의 장인"],
};
export const TITLE_LV = [5, 7, 10];
const lvN = (R, L) => Object.keys(VR.FIELDS).filter((f) => VR.gLv(R, f) >= L).length, lv5N = (R) => lvN(R, 5);
const comboN = (R, ng) => VR.VB_COMBOS.filter((c) => VR.comboKnown(R, ng, c.id)).length;
// 쪽박 n개 뒤 대박: 낸 순서대로 세서, 대박 전에 쪽박이 n개 이상 쌓인 적이 있나
const flopsBeforeHit = (V, n) => { let f = 0; for (const x of [...(V.appLog || [])].sort((a, b) => (a.t0 ?? 0) - (b.t0 ?? 0))) { if (x.vd === "flop") f++; else if (x.vd === "hit") { if (f >= n) return true; f = 0; } } return false; };
// 특별 칭호: [id, 이름, 얻는 법, 조건(s, V, R, T)]
export const SPECIAL_TITLES = [
  ["t_two", "양손잡이 메이커", "두 분야 Lv7", (s, V, R) => lvN(R, 7) >= 2], // 두 분야 Lv5 는 봇 전원(600판 100%)이 받아 Lv7 로 올림
  ["t_five", "뭐든 만드는 사람", "다섯 분야 Lv5", (s, V, R) => lv5N(R) >= 5],
  ["t_surf", "붐 서퍼", "붐을 탄 납품·출시 10번", (s, V, R) => (R.bt || 0) >= 10],
  ["t_scope", "범위 지킴이", "꼼꼼한 계약서로 추가 견적 20번", (s, V, R, T) => (T.sc || 0) >= 20],
  ["t_store", "심사 통과 장인", "심사 거절 뒤 다시 내서 출시 5번", (s, V, R, T) => (T.rs || 0) >= 5],
  ["t_flop7", "쪽박 일곱 개 뒤의 대박", "쪽박 7개 뒤 대박 하나", (s, V) => flopsBeforeHit(V, 7)],
  ["t_rev", "역주행의 주인공", "역주행한 앱 하나", (s, V, R, T) => (T.rv || 0) >= 1],
  ["t_srv", "서버를 세 번 늘린 사람", "서버 증설 3번", (s, V, R, T) => (T.sv || 0) >= 3],
  ["t_combo", "명조합 수집가", "명조합 19개", (s, V, R) => comboN(R, s.ng) >= 19],
  // 12-15 묶음 6: 10년 뒤(조건이 맞은 뒤에만 생기는 일이라 칭호도 그 뒤에만)
  ["t_mix", "섞어 만드는 사람", "섞은 앱·패키지 10번", (s, V, R) => (R.lt?.mn || 0) + (R.lt?.pk || 0) >= 10],
  ["t_nf", "신분야의 원조", "신분야 개척", (s, V, R) => !!R.lt?.nf], // 이름은 신분야 이름을 붙여 보인다(titleName 에 R)
  ["t_ten", "첫 코드의 10년", "기념 칭호 · 첫 외주 가게와 10년", (s, V, R) => (R.lt?.agN || 0) >= 1], // 바이브를 10년 이어 온 판은 모두 받는 기념 칭호(봇 100%)
];
export const titleName = (id, R) => {
  const m = /^f_(\w+)_(\d)$/.exec(id || ""); if (m) return FIELD_TITLES[m[1]]?.[+m[2]] || "";
  if (id === "t_nf" && R?.lt?.nf?.n) return `${R.lt.nf.n}의 원조`; // 신분야 이름(지은 이름, 2~16자)
  return SPECIAL_TITLES.find((x) => x[0] === id)?.[1] || "";
};
export const titleHow = (id) => {
  const m = /^f_(\w+)_(\d)$/.exec(id || ""); if (m) return `${VR.fieldN(m[1])} Lv${TITLE_LV[+m[2]]}`;
  return SPECIAL_TITLES.find((x) => x[0] === id)?.[2] || "";
};
// 지금 조건을 채운 칭호 id 목록(아직 안 받은 것만 골라 쓰는 쪽은 엔진)
export function titlesNow(s, V, R, T) {
  const out = [];
  for (const f of Object.keys(FIELD_TITLES)) { const lv = VR.gLv(R, f); TITLE_LV.forEach((L, i) => { if (lv >= L) out.push(`f_${f}_${i}`); }); }
  for (const [id, , , test] of SPECIAL_TITLES) { try { if (test(s, V, R, T)) out.push(id); } catch (e) { /* 조건 계산 실패는 건너뛴다 */ } }
  return out;
}
export const allTitleNames = () => [...Object.values(FIELD_TITLES).flat(), ...SPECIAL_TITLES.map((x) => x[1])];
