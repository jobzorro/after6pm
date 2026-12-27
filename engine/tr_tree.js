 
 
 
 
 
 
 
 

export const KEYS = {
  hitB: "month 적중 확률", drain: "drainPer 리딩 멘탈 소모", deckCost: "buyDeck 덱 값", spP: "setMix 쓰리 카드 아닌 스프레드 건당 값",  
  dexN: "cbCount 조합 도감 손님 수", peerXp: "rpgStudy 합평 경험치", peakDr: "drainPer 11~1월 멘탈 소모", churn: "month 단골 이탈", callV: "capPerRead 통화 읽는 양",
  callDr: "drainPer 통화 멘탈 소모", bnd: "makeLeads 범위 안내문 문의 손해", anxDr: "setMix 불안형 멘탈 소모", re: "makeLeads 단골 재문의", bigP: "setMix 큰손형 건당 값",
  cls: "month 주말 클래스 수입(만)", reg: "doRead 단골 전환", mindLead: "rpgLeadPost 마음·관계 문의", hvMax: "month 매일 오는 손님 멘탈 상한", repT: "month 평판이 자리 잡는 높이",
  eHit: "month 사건 카드 적중", sBuzz: "month 단정 말투 입소문", sMiss: "month 단정 말투 빗나감 감점", share: "month 결과가 돌아오는 몫", miss: "month 빗나감 감점",
  buzzMax: "month 입소문 상한", fest: "tr_booth 10월 축제 부스 손님", live: "month 적중 두 번인 달 팔로워", pkUnit: "unitPrice 대목 패키지 건당 값", hitFol: "month 적중 팔로워",
  ai: "makeLeads AI 타로 앱 문의 손해", cardDec: "tr_card 같은 달 반복 감소", follow: "tr_card 오늘의 카드 팔로워", serLead: "rpgLeadPost 간판 주제 문의", folCap: "tr_card 팔로워 포화",
  feb: "makeLeads 2월 문의", subCap: "month 구독 상한", vid: "watchVideo 영상 횟수·경험치", cap: "capPerRead 한 번에 읽는 양", insta: "makeLeads 인별 시너지 문의",
  kitAge: "month 키트 판매가 식는 속도", brandP: "unitPrice 브랜드 건당 값", bReg: "tr_booth 부스 단골 전환", bSlot: "tr_booth 부스 손님", bCut: "tr_booth 장소 몫(몫이 없는 자리면 그만큼 더 받는다)",
  bTwice: "can tr_booth 달 두 번", bKit: "tr_booth 부스 날 키트", cafe: "month 카페 구석 자리 리딩(만)", agentCut: "month 위탁 몫", rent: "month 상담실 월세",
  kitCap: "can tr_kit 키트 상한", shopW: "tr_booth 워크숍 손님", ownDeck: "lateTick 내 손 덱 조건", goods: "month 키트·굿즈 값", wsP: "tr_booth 부스·워크숍 한 사람 값",
};
const N = (id, n, d, fx, end) => ({ id, n, d, fx, ...(end ? { end: 1 } : {}) });

export const TR_TREE = {
  id: "tarot",
  cost: { base: 1, grp: 2, s1: 2, s2: 3, half: 2 },
  sub: 0,  
  pairs: 1,  
  extra: { n: "손때 묻은 덱", d: "단골 전환 +1%, 적중 +0.5%p", fx: { reg: 0.01, hitB: 0.005 }, max: 5 },  
  base: [
    N("b1", "다시 펼친 78장", "적중 +1%p", { hitB: 0.01 }),  
    N("b2", "첫 후기 다시 읽기", "단골 전환 +2%", { reg: 0.02 }),  
    N("b3", "리딩 전 심호흡", "리딩 멘탈 소모 −5%", { drain: -0.05 }),
  ],
  groups: {
    ppl: { n: "손님·동료", nodes: [
      N("g1", "덱 수집가", "새 덱 값 −30%", { deckCost: -0.3 }),
      N("g2", "스프레드 감", "쓰리 카드 말고 다른 스프레드로 읽으면 건당 값 +6%", { spP: 0.06 }),  
      N("g3", "명조합 메모", "조합 도감에 적히는 손님 10명 → 7명", { dexN: -3 }),
      N("g4", "동료 리더 합평", "합평 경험치 +50%", { peerXp: 0.5 }),
      N("g5", "대목 체력", "11~1월 리딩 멘탈 소모 −10%", { peakDr: -0.1 }),
      N("g6", "단골 손님 모임", "해마다 12월 단골 모임 · 단골 이탈 절반", { churn: -0.5 }, 1),
    ] },
  },
  dirs: {
    couns: { n: "상담형", c1: "마음 상담가", c2: "깊은 상담 선생님",
      s1: [
        N("c1a", "질문 다시 묻기", "통화 한 번에 읽는 양 ×0.75 → ×0.8", { callV: 0.05 }),
        N("c1b", "침묵 견디기", "통화 상담 멘탈 소모 −8%", { callDr: -0.08 }),  
        N("c1c", "상담 기록지", "단골 이탈 −15%", { churn: -0.15 }),
        N("c1d", "범위 안내 다듬기", "상담 범위 안내문 문의 −8% → −4%", { bnd: 0.04 }),
        N("c1e", "불안형 다독이기", "불안형 손님 멘탈 소모 ×1.3 → ×1.1", { anxDr: -0.2 }),
        N("c1f", "다시 찾는 집", "단골 재문의 0.7 → 0.8건", { re: 0.1 }, 1),
      ],
      s2: [
        N("c2a", "한 시간 상담", "큰손형 손님 건당 값 +20%", { bigP: 0.2 }),  
        N("c2b", "주말 클래스", "달마다 주말 클래스 수입 6만", { cls: 6 }),
        N("c2c", "상담심리 공부", "단골 전환 +5%", { reg: 0.05 }),  
        N("c2d", "회사 복지 너머", "마음·인간관계 문의 +8%", { mindLead: 0.08 }),  
        N("c2e", "단골 장부", "매일 찾아오는 손님 멘탈 상한 −8 → −6", { hvMax: -2 }),
        N("c2f", "선생님의 자리", "타로 평판이 자리 잡는 높이 +5", { repT: 5 }, 1),  
      ] },
    proph: { n: "예언형", c1: "적중 리더", c2: "소문난 예언가",
      s1: [
        N("p1a", "날짜 짚기", "36장 사건 카드로 읽은 손님 적중 +3%p", { eHit: 0.03 }),
        N("p1b", "단정의 배짱", "단정 말투 입소문 ×1.7 → ×1.9", { sBuzz: 0.2 }),
        N("p1c", "빗나감 복기", "단정 말투 빗나감 감점 ×1.8 → ×1.5", { sMiss: -0.3 }),
        N("p1d", "결과 받기", "적중 결과가 돌아오는 몫 15 → 20%", { share: 0.05 }),
        N("p1e", "캡처 관리", "빗나감 평판 감점 −15%", { miss: -0.15 }),  
        N("p1f", "소름 후기", "적중 입소문 상한 25 → 35", { buzzMax: 10 }, 1),
      ],
      s2: [
        N("p2a", "방송 섭외", "10월 축제 부스 손님 두 배", { fest: 1 }),
        N("p2b", "예언 라이브", "적중 두 번 이상인 달 팔로워 +300", { live: 300 }),
        N("p2c", "신년 대예언", "대목 패키지 건당 값 ×1.2 → ×1.3", { pkUnit: 0.1 }),
        N("p2d", "화제 점괘", "적중 팔로워 +30%", { hitFol: 0.3 }),  
        N("p2e", "AI와 다른 한마디", "AI 타로 앱이 나온 뒤 문의 +4%p", { ai: 0.04 }),  
        N("p2f", "이름이 점괘", "단골 이탈 −10%", { churn: -0.1 }, 1),
      ] },
    cont: { n: "콘텐츠형", c1: "오늘의 카드 작가", c2: "운세 채널 진행자",
      s1: [
        N("k1a", "매일 7시", "오늘의 카드 같은 달 반복 감소 0.6 → 0.45", { cardDec: -0.15 }),
        N("k1b", "카드 한 장 문장", "오늘의 카드 팔로워 +15%", { follow: 0.15 }),
        N("k1c", "주제 시리즈", "간판 주제 문의 +5%", { serLead: 0.05 }),
        N("k1d", "저장 부르는 해석", "팔로워 포화 1.6만 → 2만", { folCap: 4000 }),
        N("k1e", "2월 시리즈", "2월 문의 0.65 → 0.75", { feb: 0.1 }),
        N("k1f", "구독 리포트", "월 구독 상한 +3", { subCap: 3 }, 1),
      ],
      s2: [
        N("k2a", "주간 운세 영상", "상담 영상 달 +1번", { vid: 1 }),  
        N("k2b", "라이브 리딩", "리딩 한 번에 읽는 양 +1", { cap: 1 }),
        N("k2c", "영상 범람 방패", "오늘의 카드 팔로워 +10%", { follow: 0.1 }),  
        N("k2d", "인별 합방", "문의 +3%, 인별을 같이 하면 +6%", { insta: 0.06 }),  
        N("k2e", "키트 연재", "리딩 키트 판매가 덜 식는다(달 −3 → −2%)", { kitAge: -0.01 }),
        N("k2f", "채널 브랜드", "브랜드 건당 값 ×1.25 → ×1.3", { brandP: 0.05 }, 1),  
      ] },
    shop: { n: "가게형", c1: "부스 사장", c2: "타로 하우스 대표",
      s1: [
        N("h1a", "부스 단골 카드", "부스 단골 전환 12 → 16%", { bReg: 0.04 }),
        N("h1b", "동행자 무료", "부스 손님 +10%", { bSlot: 0.1 }),
        N("h1c", "장소 협상", "부스 장소 몫 −5%p, 몫이 없는 자리면 매출 +5%", { bCut: -0.05 }),  
        N("h1d", "한 달 두 번 부스", "부스 달 1 → 2번", { bTwice: 1 }),
        N("h1e", "키트 진열", "부스 날 키트 5개 더 팔림", { bKit: 5 }),
        N("h1f", "단골 카페", "달마다 카페 구석 자리 리딩 수입 4만", { cafe: 4 }, 1),  
      ],
      s2: [
        N("h2a", "후배 리더 둘", "위탁 몫 40 → 30%", { agentCut: -0.1 }),
        N("h2b", "상담실 예약표", "상담실 월세 −15%", { rent: -0.15 }),  
        N("h2c", "굿즈 라인", "리딩 키트 상한 +2", { kitCap: 2 }),
        N("h2d", "워크숍 정례화", "'타로의 밤' 워크숍 손님 ×1.3 → ×1.5", { shopW: 0.2 }),
        N("h2e", "내 덱 준비", "키트·굿즈 매출 +10%, 직접 그리는 덱에 필요한 감각 70 → 60", { goods: 0.1, ownDeck: 1 }),  
        N("h2f", "타로 하우스", "부스·워크숍 한 사람 값 +10%", { wsP: 0.1 }, 1),  
      ] },
  },
};
export const DIRS = Object.keys(TR_TREE.dirs);
 
const DIR_ENV = typeof process !== "undefined" ? process.env?.TRTREE_DIR : null;
export const recDir = (T) => (TR_TREE.dirs[DIR_ENV] ? DIR_ENV : T?.style === 2 ? "proph" : "couns");
export const SUB_PREF = { couns: ["shop", "cont", "proph"], proph: ["cont", "couns", "shop"], cont: ["proph", "shop", "couns"], shop: ["couns", "cont", "proph"] };
export const CLS_TXT = {
  c1: "예약 장부를 넘겨 본다. 속 얘기를 하러 온 손님, 맞았다는 소문을 듣고 온 손님, 영상을 보고 온 손님, 부스 앞을 지나다 앉은 손님. 다 잘해 주고 싶었다. 그런데 하루는 짧고 목소리는 하나다. 다 할 수는 없다.",
  pick: { couns: "오래 들어 주는 사람이 된다", proph: "맞히는 사람이 된다", cont: "매일 올리는 사람이 된다", shop: "가게를 키우는 사람이 된다" },
  c2: { couns: "통화가 끝나면 손님이 고맙다는 말 대신 다음 예약을 잡는다.", proph: "'그 리더가 그날 짚었다'는 캡처가 남의 계정에서 먼저 돈다.", cont: "오늘의 카드 영상 아래 '이 채널 보고 하루 시작해요' 댓글이 쌓였다.", shop: "부스 앞 줄이 가게 앞 줄이 됐다. 간판을 달 자리를 알아본다." },
};
