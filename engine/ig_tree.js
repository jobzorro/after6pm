// 12-15 인별 분야 RPG 묶음 5: 전직형 스킬 트리·칭호의 인별 데이터(공통 틀 engine/tree.js 의 첫 손님). 스위치 IG_RPG_ON(12-23 부터 기본 켬)이 켜져 있을 때만 읽힌다.
// 12-22 타로처럼 바꿈(대표 "다른 것도 타로처럼"): 중후반에 갈래 하나를 골라 굳힌다. 기본기 3 → 갈래(정보·감성·협찬·커머스) → 앞 장 세 갈림(둘 중 하나씩) → 직함 오름 → 뒷장 세 갈림. 팬·협업도 둘 중 하나씩 셋.
// 점수·여는 때는 engine/tree.js LATE(insta.js treePts·openTick). 칸 그림은 web/img/igt(칸 id 의 번호가 그림 번호).
// 효과 키는 엔진에서 읽는 곳이 하나씩이다(KEYS 옆 주석). 숫자는 작게: 비율 키는 더해서 (1 + 합)을 곱한다.
import * as RPG from "./ig_rpg.js";

// 효과 키 → 엔진에서 읽는 곳(insta.js)
export const KEYS = {
  reach: "reach() 새 팔로워 배수", viral: "in_post 터질 확률", eng: "month 참여율 목표", cons: "in_post 컨셉대로 글 일관성 더하기",
  pay: "dealPay 협찬 단가", offer: "month 협찬 제안 수", nofit: "in_deal 안 맞는 협찬 일관성 손해 줄이기", walk: "dmAnswer 광고 표시 고집 때 취소 확률",
  revise: "dmAnswer 수정 요청 조율 성공 확률", gong: "gongK 공구 수익", gongGood: "gongAfter 좋은 공구 뒤 팬심", refund: "gongAfter 도매상 불량 환불",
  ctrvUp: "applyIg 논란 오르는 폭", fanHold: "month 팬심이 50 쪽으로 돌아오는 힘(50 위일 때)", ticket: "fanMeet 티켓",
  keep: "moveKeep 이사 때 따라오는 팔로워", ai: "aiDrop AI 계정 홍수 단가 하락", hp: "postHp 게시물 스태미너", apVid: "postAp 릴스·브이로그 품",
  subM: "subMonth 부계정 멘탈", inbox: "resolveInbox 댓글함 팬심·참여율", fixFee: "month 장기 앰배서더 고정 협찬비", brand: "month 내 브랜드 판매",
  era: "eraJackpot 시대의 컨셉 일관성 조건", topicKeep: "setConcept 주제 바꿀 때 떠나는 팔로워", slots: "offCap 협찬함 칸", lecLv: "rpgTick 강의·심사 분야 Lv",
  book: "rpgTick 해마다 책 인세", streak: "month 약속을 조금 못 채운 달 연속 기록", fitCons: "in_deal 맞는 협찬 일관성 −1 없애기",
};
const N = (id, n, d, fx, end) => ({ id, n, d, fx, ...(end ? { end: 1 } : {}) });

export const IG_TREE = {
  id: "insta",
  cost: { base: 1, grp: 2, s1: 2, s2: 3, half: 2 },
  sub: 0, /* 12-22 다른 갈래는 못 찍는다 */
  pairs: 1, /* 12-22 두 칸씩 둘 중 하나 */
  extra: { n: "몸에 밴 업로드", d: "새 팔로워 +1%, 협찬 단가 +1%", fx: { reach: 0.01, pay: 0.01 }, max: 5 }, /* 12-23 다 찍은 뒤 1점씩 다섯 번 */
  base: [
    N("b1", "해시태그 감", "새 팔로워 +2%", { reach: 0.02 }), // 12-16 밸런스: 예전 +3% → 지금 +2%
    N("b2", "꾸준함 근육", "약속을 조금 못 채운 달에도 연속 기록이 절반 남는다", { streak: 1 }),
    N("b3", "오래 쓴 삼각대", "게시물 스태미너 −1", { hp: 1 }), // 12-23 이름만: '첫 게시물의 용기'(트리는 35세 뒤에 열린다)
  ],
  groups: {
    fan: { n: "팬·협업", nodes: [
      N("g1", "댓글 장인", "댓글함에서 얻는 팬심·참여율 +30%", { inbox: 0.3 }),
      N("g2", "팬 모임 체질", "팬 모임 티켓 수입 +40%", { ticket: 0.4 }),
      N("g3", "부캐 운영", "부계정을 키우는 달 멘탈 손해 −1", { subM: 1 }),
      N("g4", "이사 준비성", "플랫폼을 옮길 때 따라오는 팔로워 +5%p", { keep: 0.05 }),
      N("g5", "합방 단골", "참여율 +4%", { eng: 0.04 }),
      N("g6", "팬덤", "주제를 바꿔도 떠나는 팔로워 절반", { topicKeep: 0.5 }, 1),
    ] },
  },
  dirs: {
    info: { n: "정보형", c1: "정보 큐레이터", c2: "분야 교과서", s1: [
      N("i1", "저장 부르는 카드", "참여율 +6%", { eng: 0.06 }),
      N("i2", "출처 달기", "논란이 오르는 폭 −35%", { ctrvUp: -0.35 }),
      N("i3", "시리즈 기획", "새 팔로워 +5%", { reach: 0.05 }),
      N("i5", "질문 댓글 장인", "댓글함에서 얻는 팬심·참여율 +50%", { inbox: 0.5 }),
      N("i4", "검색에 걸리는 제목", "새 팔로워 +5%", { reach: 0.05 }),
      N("i6", "저장각 백과", "참여율 +7%", { eng: 0.07 }, 1),
    ], s2: [
      N("i7", "요약 릴스", "릴스·브이로그 품 −1", { apVid: 1 }),
      N("i8", "라이브 Q&A", "팬심이 높을 때 덜 식는다(50 쪽으로 돌아오는 힘 −40%)", { fanHold: 0.4 }),
      N("i9", "구독 글", "협찬 단가 +8%", { pay: 0.08 }),
      N("i10", "출처가 있는 사람", "AI 계정 홍수의 단가 하락 −45%", { ai: -0.45 }),
      N("i11", "강의 제안", "그 분야 Lv7이면 해마다 강의·심사", { lecLv: 3 }),
      N("i12", "분야 교과서", "그 분야 Lv7이면 해마다 책 인세", { book: 1 }, 1),
    ] },
    mood: { n: "감성형", c1: "피드 장인", c2: "무드 감독", s1: [
      N("e1", "톤 고정", "컨셉대로 올린 글 일관성 +0.3", { cons: 0.3 }),
      N("e2", "9칸 퍼즐", "글이 터질 확률 +8%", { viral: 0.08 }),
      N("e3", "계절 한정 시리즈", "새 팔로워 +5%", { reach: 0.05 }),
      N("e4", "팬 이름 붙이기", "팬심이 높을 때 덜 식는다(50 쪽으로 돌아오는 힘 −50%)", { fanHold: 0.5 }),
      N("e5", "필름 한 장", "참여율 +6%", { eng: 0.06 }),
      N("e6", "시대의 컨셉", "'시대의 컨셉' 일관성 조건 80 → 72", { era: 8 }, 1),
    ], s2: [
      N("e7", "브이로그 감독", "릴스·브이로그 품 −1", { apVid: 1 }),
      N("e8", "무드 라이브", "글이 터질 확률 +8%", { viral: 0.08 }),
      N("e9", "룸인 액자", "컨셉대로 올린 글 일관성 +0.2", { cons: 0.2 }),
      N("e10", "화보 단골", "협찬 단가 +7%", { pay: 0.07 }),
      N("e11", "팬 모임 굿즈", "팬 모임 티켓 수입 +80%", { ticket: 0.8 }),
      N("e12", "감성 브랜드", "내 브랜드 판매 +30%", { brand: 0.3 }, 1),
    ] },
    deal: { n: "협찬형", c1: "브랜드 파트너", c2: "앰배서더", s1: [
      N("d1", "미디어킷", "협찬 제안 +12%", { offer: 0.12 }),
      N("d2", "단가 협상", "협찬 단가 +6%", { pay: 0.06 }),
      N("d3", "광고 표시 모범", "광고 표시를 고집해도 협찬이 덜 취소된다(35% → 16%)", { walk: -0.55 }),
      N("d4", "수정 요청 조율", "무리한 수정 요청 조율 성공 +25%p", { revise: 0.25 }),
      N("d5", "브랜드 결 맞추기", "안 맞는 협찬 일관성 손해 −12 → −7", { nofit: 5 }),
      N("d6", "장기 앰배서더", "글을 올린 달마다 고정 협찬비(협찬 한 건 값의 7%)", { fixFee: 0.07 }, 1),
    ], s2: [
      N("d7", "브랜디드 릴스", "협찬 단가 +5%", { pay: 0.05 }),
      N("d8", "라이브 협찬", "협찬 제안 +10%", { offer: 0.1 }),
      N("d9", "AI와 다른 얼굴", "AI 계정 홍수의 단가 하락 −35%", { ai: -0.35 }),
      N("d10", "에이전시 계약", "협찬함 칸 4 → 6", { slots: 2 }),
      N("d11", "협찬 달력", "맞는 협찬 글의 일관성 −1 없음", { fitCons: 1 }),
      N("d12", "먼저 찾는 얼굴", "협찬 단가 +7%", { pay: 0.07 }, 1),
    ] },
    com: { n: "커머스형", c1: "공구 셀러", c2: "커머스 대표", s1: [
      N("c1", "샘플 감별", "공구 수익 +4%", { gong: 0.04 }),
      N("c2", "공급처 장부", "좋은 공구 뒤 팬심 +5 → +8", { gongGood: 3 }),
      N("c3", "CS 공지 틀", "도매상 불량 환불 40% → 20%", { refund: -0.5 }),
      N("c4", "재구매 알림", "공구 수익 +4%", { gong: 0.04 }),
      N("c5", "라이브 판매 연습", "참여율 +6%", { eng: 0.06 }),
      N("c6", "공구 달력", "공구 수익 +5%", { gong: 0.05 }, 1),
    ], s2: [
      N("c7", "라이브 커머스", "공구 수익 +7%", { gong: 0.07 }),
      N("c8", "자체 기획 상품", "내 브랜드 판매 +20%", { brand: 0.2 }),
      N("c9", "재고 관리", "도매상 불량 환불 −30%", { refund: -0.3 }),
      N("c10", "수수료 방패", "공구 수익 +5%", { gong: 0.05 }),
      N("c11", "팝업 한 번", "팬 모임 티켓 수입 +70%", { ticket: 0.7 }),
      N("c12", "내 브랜드", "내 브랜드 판매 +25%", { brand: 0.25 }, 1),
    ] },
  },
};
export const DIRS = Object.keys(IG_TREE.dirs);
// 1차 전직 장면에서 추천하는 주방향: 공구를 두 번 넘게 열었으면 커머스형, 아니면 컨셉 포맷(정보 카드 → 정보형 · 사진 카드 → 감성형 · 릴스 → 협찬형 · 브이로그 → 커머스형)
const DIR_ENV = typeof process !== "undefined" ? process.env?.IGTREE_DIR : null; // 봇 측정용: 추천 주방향을 고정(info·mood·deal·com)
export const recDir = (I) => (IG_TREE.dirs[DIR_ENV] ? DIR_ENV : null) || ((I?.gongN || 0) >= 2 ? "com" : ({ info: "info", photo: "mood", reels: "deal", vlog: "com" })[I?.cc?.fmt] || "mood");
// 봇의 부방향 순서(주방향마다)
export const SUB_PREF = { info: ["com", "deal", "mood"], mood: ["deal", "com", "info"], deal: ["mood", "info", "com"], com: ["info", "mood", "deal"] };
// 판 변화 1차 길과 같은 쪽 주방향(wave.js 판정 +5): 길 A(얼굴·라이브·공구) = 커머스형 · 길 B(전문 정보 계정) = 정보형
export const WAVE_DIR = { a: "com", b: "info" };

// 전직 장면 글(해설은 플레이어를 부르지 않는다)
export const CLS_TXT = {
  c1: "피드를 맨 아래까지 내려 봤다. 정리 글을 저장해 간 사람, 사진이 좋아서 따라온 사람, 제안 메일을 보낸 브랜드, 공구 날만 기다리는 사람. 다 붙잡고 싶었다. 그런데 요즘은 뭘 올려도 반응이 반반이다.",
  pick: { info: "써 본 것만 정리해서 올린다", mood: "사진 한 장으로 기억되는 피드를 만든다", deal: "브랜드가 먼저 찾는 계정이 된다", com: "직접 골라서 직접 판다" },
  c2: {
    info: "\"궁금하면 여기부터 봐요.\" 모르는 사람이 내 계정을 남에게 소개하고 있었다.",
    mood: "이름을 가려도 내 사진인 줄 안다는 댓글이 달렸다. 워터마크는 넣은 적도 없다.",
    deal: "제안 메일 첫 줄이 바뀌었다. '혹시 가능하실까요'가 '이번에도 부탁드려요'가 됐다.",
    com: "공구 여는 날에 알람을 맞춰 둔다는 사람이 생겼다. 물건보다 내 이름을 보고 산다.",
  },
};

// ───────── 칭호(칭호 띠) ─────────
// 분야 칭호: 그 분야 Lv5 · Lv7 · Lv10. 특별 칭호: 조건을 채운 달에 붙는다. 엔딩·특전·피날레 칭호 이름과 겹치지 않게 지었다(점검 도구가 본다).
export const FIELD_TITLES = {
  daily: ["오늘을 남기는 사람", "퇴근길 기록 장인", "일상 피드의 원조"],
  fit: ["땀 인증러", "믿고 따라 하는 루틴", "운동 피드의 원조"],
  food: ["맛집 지도 그리는 사람", "믿고 가는 맛집러", "맛집 피드의 원조"],
  space: ["방 꾸미는 사람", "집들이 단골 손님", "공간 피드의 원조"],
  career: ["퇴근 후 공부러", "믿고 보는 커리어 노트", "커리어 피드의 원조"],
  travel: ["주말 여행러", "믿고 가는 여행 코스", "여행 피드의 원조"],
  pet: ["산책 기록러", "동네 반려 인싸", "반려 피드의 원조"],
  fashion: ["옷장 문 여는 사람", "믿고 사는 착장", "패션 피드의 원조"],
  kids: ["육아 기록러", "믿고 보는 육아템", "육아 피드의 원조"],
};
export const TITLE_LV = [5, 7, 10];
const lv5N = (R) => Object.keys(RPG.FIELDS).filter((f) => RPG.gLv(R, f) >= 5).length;
const comboN = (R, ng) => RPG.IG_COMBOS.filter((c) => RPG.comboKnown(R, ng, c.id)).length;
// 특별 칭호: [id, 이름, 얻는 법, 조건(s, I, R, T)]
export const SPECIAL_TITLES = [
  ["t_two", "양손잡이 크리에이터", "두 분야 Lv5", (s, I, R) => lv5N(R) >= 2],
  ["t_five", "뭘 올려도 되는 계정", "다섯 분야 Lv5", (s, I, R) => lv5N(R) >= 5],
  ["t_meme", "밈 서퍼", "밈이 뜬 달에 그 밈을 탄 글 3편", (s, I, R) => (R.ms?.a0 || 0) >= 3],
  ["t_late", "철 지난 밈 수집가", "철 지난 밈 댓글 5번", (s, I, R) => (R.ms?.late || 0) >= 5],
  ["t_save", "저장각 장인", "정보 카드 저장 누적 1만", (s, I, R, T) => (T.sv || 0) >= 10000],
  // 12-15 QA: 봇 300판이 모두 받던 둘을 올림. rf < 0·없음 = 거절 기록이 없는 예전 저장(협찬 80건만 본다)
  ["t_label", "광고 표시 모범생", "광고를 한 번도 숨기지 않고 협찬 80건 · 광고 숨겨 달라는 제안 거절 5번", (s, I, R, T) => (I.dealsDone || 0) >= 80 && !T.hid && !(T.rf >= 0 && T.rf < 5)],
  ["t_real", "진짜 사람", "신뢰도 90 이상 24달 연속", (s, I, R, T) => (T.rm || 0) >= 24],
  ["t_move", "이사 세 번의 생존자", "플랫폼 이사 세 번", (s, I) => (I.pf?.n || 0) >= 3],
  ["t_seat", "빈 의자를 채운 사람", "대관 홀 팬 모임 만석", (s, I, R, T) => !!T.full],
  ["t_sub", "부캐 장인", "부계정 팔로워 1만", (s, I) => (I.sub?.f || 0) >= 10000],
  ["t_combo", "조합 도감 절반", "명조합 19개", (s, I, R) => comboN(R, s.ng) >= 19],
  // 12-15 묶음 6: 10년 뒤 칭호(조건이 생긴 뒤에만 붙는다). t_orig 이름은 신분야 이름을 붙여 쓴다(titleName)
  ["t_mix", "분야 섞기의 달인", "섞은 글 30편", (s, I, R) => (R.lt?.mn || 0) >= 30],
  ["t_orig", "새 분야의 원조", "신분야를 처음 연 계정", (s, I, R) => !!R.lt?.nf],
  ["t_ago", "10년 전 오늘", "인별 10년", (s, I, R) => (R.lt?.agN || 0) >= 1],
];
export const titleName = (id, R) => {
  if (id === "t_orig" && R?.lt?.nf?.n) return `${R.lt.nf.n}의 원조`; // 12-15 묶음 6: 신분야 이름
  const m = /^f_(\w+)_(\d)$/.exec(id || ""); if (m) return FIELD_TITLES[m[1]]?.[+m[2]] || "";
  return SPECIAL_TITLES.find((x) => x[0] === id)?.[1] || "";
};
export const titleHow = (id) => {
  const m = /^f_(\w+)_(\d)$/.exec(id || ""); if (m) return `${RPG.fieldN(m[1])} Lv${TITLE_LV[+m[2]]}`;
  return SPECIAL_TITLES.find((x) => x[0] === id)?.[2] || "";
};
// 지금 조건을 채운 칭호 id 목록(아직 안 받은 것만 골라 쓰는 쪽은 엔진)
export function titlesNow(s, I, R, T) {
  const out = [];
  for (const f of Object.keys(FIELD_TITLES)) { const lv = RPG.gLv(R, f); TITLE_LV.forEach((L, i) => { if (lv >= L) out.push(`f_${f}_${i}`); }); }
  for (const [id, , , test] of SPECIAL_TITLES) { try { if (test(s, I, R, T)) out.push(id); } catch (e) { /* 조건 계산 실패는 건너뛴다 */ } }
  return out;
}
export const allTitleNames = () => [...Object.values(FIELD_TITLES).flat(), ...SPECIAL_TITLES.map((x) => x[1])];
