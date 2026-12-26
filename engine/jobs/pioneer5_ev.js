// 취미 개척 5묶음 자료(12-25 취미로 돈 버는 길 넷): 길 이름 · 돈 이름 · 사업 장치 · 화보 · 엔딩 · 시너지. pioneer.js 가 맨 위에서 읽는다.
// 이 파일은 pioneer5.js 를 함수 안에서만 쓴다(순환 import: 어느 파일을 먼저 불러도 안 터지게). 글은 pw/<길>.js
import * as P5 from "./pioneer5.js";
import TEACH from "./pw/teach.js";
import MAKE from "./pw/make.js";
import LOG from "./pw/log.js";
import CARE from "./pw/care.js";
export const TX = { teach: TEACH, make: MAKE, log: LOG, care: CARE };

// 길 넷. job 3단계 이름 · who 사람을 세는 말 · ppl 누적 인원 이름 · act 일 단추 · one 한 번 하는 일
export const WK = {
  teach: { n: "가르친다", ic: "🧑‍🏫", s: "사람을 모아 배우게 한다", job: "강사", ppl: "수강생", f: "사람이 느는 재미가 있다. 매주 모임을 빠지면 흩어진다" },
  make: { n: "만든다", ic: "🧵", s: "물건을 만들어 판다", job: "장인", ppl: "산 사람", reg: "단골", f: "네 길 가운데 돈이 제일 먼저 된다. 손이 느려 주문이 밀린다", act: "만들기", ad: "밤에 앉아 만든다. 만들어 둔 만큼 팔린다", cnt: "만들기" },
  log: { n: "기록한다", ic: "📓", s: "해 본 것을 글과 영상으로 판다", job: "작가", ppl: "읽는 사람", reg: "단골 독자", f: "몇 해는 돈이 안 된다. 쌓이면 쉬는 달에도 들어온다", act: "한 편 남기기", ad: "해 본 것을 글과 영상으로 남긴다. 쌓일수록 읽는 사람이 는다", cnt: "남긴 기록" },
  care: { n: "봐 준다", ic: "🔍", s: "남의 것을 고치고 골라 준다", job: "해결사", ppl: "맡긴 사람", reg: "단골", f: "손님은 적고 한 건 값이 크다. 말 한마디 잘못하면 물어 준다", act: "봐 주러 가기", ad: "들어온 부탁 하나를 들고 가서 봐 준다", cnt: "봐 준 일" },
};
export const KS = ["teach", "make", "log", "care"];
export const TAGS = ["price", "story", "look", "easy", "deep"];

export const MN5 = { make: "취미 개척 작품", sub: "취미 개척 구독", care: "취미 개척 의뢰", map: "취미 개척 지도", ex: "취미 개척 실험비", wage: "취미 개척 일손" };
// 길마다 사업 장치 셋(3단계부터). 값·보증금 꼴은 pioneer.js DEV 와 같다
export const DEV5 = {
  make: { bench: { n: "새벽에도 식지 않는 작업대", d: "한 번에 만드는 수 +35%", cost: 300 }, hand: { n: "포장의 달인이 된 이웃", d: "달마다 몇 개를 대신 만들어요", cost: 150, wage: 22 }, room: { n: "전용 작업실", d: "재료값 −20% · 값 +10%", cost: 300, dep: 1000, rent: 35 } },
  log: { cam: { n: "손떨림을 잡아먹는 촬영 책상", d: "한 편이 더 알차져요 +30%", cost: 250 }, page: { n: "이름이 금박으로 박힌 구독 페이지", d: "구독료 +18%", cost: 300 }, vault: { n: "백 년 가는 기록 창고", d: "떠나는 독자 −30%", cost: 400 } },
  care: { bag: { n: "없는 게 없는 왕진 가방", d: "잘못되는 일 −45%", cost: 250 }, note: { n: "예약이 알아서 줄 서는 수첩", d: "들어오는 부탁 +20%", cost: 200 }, car: { n: "어디든 가는 작은 차", d: "한 번 나가서 두 집을 볼 때가 있어요", cost: 700 } },
};


// ───────── 화보 · 엔딩 · 시너지(pioneer.js 가 등록한다) ─────────
const g0 = (s) => s?.pioneer?.groups?.[0], isW = (s, k) => !!s?.pioneer?.wy && P5.wk(s) === k && !!g0(s)?.made;
export const MILES5 = ["make", "log", "care"].flatMap((k) => [2, 3, 4].map((n) => ({ key: `pn_${k}${n}`, title: { 2: "동네 고수", 3: `${WK[k].job}${k === "make" ? "이" : k === "log" ? "가" : "가"} 된 날`, 4: "그 분야 전문가" }[n], test: (s) => isW(s, k) && (s.pioneer.g || 0) >= n, lines: (s) => (TX[k].stage?.[n]?.m || []).map((x) => P5.fmt(s, x)) })));
export const ENDS5 = ["make", "log", "care"].map((k) => ({ key: `pnend_${k}`, end: true, kind: "good", get title() { return TX[k].end?.title || WK[k].job; }, get epi() { return String(TX[k].end?.epi || "").replace(/\{nm\}/g, "내가 이름 붙인 일").replace(/\{hob\}/g, "그 취미"); }, test: (s) => isW(s, k) && (s.pioneer.g || 0) >= 5, lines: (s) => (TX[k].end?.lines || []).map((x) => P5.fmt(s, x)) }));
const act2 = (s, k) => !!s?.sj?.active?.includes(k);
export const SYN5 = [
  { id: "pn_by5", kind: "good", n: "구매대행 × 만들어 팔기", need: "구매대행 + 취미 개척(만든다)", desc: "재료를 싸게 들여온다: 만드는 재료값 −15%", test: (s) => act2(s, "pioneer") && act2(s, "buying") && isW(s, "make") },
  { id: "pn_wn5", kind: "good", n: "웹소설 × 기록해 팔기", need: "웹소설 + 취미 개척(기록한다)", desc: "쓰는 손이 풀려 있다: 새로 읽는 사람 +15%", test: (s) => act2(s, "pioneer") && act2(s, "webnovel") && isW(s, "log") },
  { id: "pn_cs5", kind: "good", n: "취업컨설팅 × 봐 주기", need: "취업컨설팅 + 취미 개척(봐 준다)", desc: "듣는 귀가 같다: 들어오는 부탁 +15%", test: (s) => act2(s, "pioneer") && act2(s, "cs") && isW(s, "care") },
];
