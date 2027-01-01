 
 
 
 
 

 
export const TAGS = {
   
  fill: "구멍 메우기", err: "틀린 이유 찾기", care: "실수 잡기", speed: "속도 훈련", drill: "문제 양", writeout: "풀이 쓰기", speak: "말로 설명",
  intuit: "이해 중심", active: "학생이 주도", level: "수준 맞춤", auto: "스스로 정하기", why: "배우는 이유", calm: "실전 긴장 줄이기", proc: "풀이 과정 보기",
  habit: "공부 습관", nohw: "숙제 부담 없음", fun: "흥미", ahead: "선행 진도", score: "점수 숫자", record: "수업 기록", process: "과정 보고",
  talkp: "학부모와 대화", kidside: "아이 편", quiet: "연락 최소",
   
  lower: "대놓고 아래 학년", review: "복습에 시간", spot: "앞에 세우기", push: "몰아붙이기", vol: "숙제 양 늘리기", lecture: "듣기만 하는 수업", slow: "느린 진도", call: "잦은 연락", watch: "지켜보기",
};
export const RISK = ["lower", "review", "spot", "push", "vol", "lecture", "slow", "call", "watch"];  

 
export const EV_KIND = ["written", "essay", "oral", "proctor", "project", "interview", "none"];
export const EV_KIND_MORE = ["essay", "oral", "proctor"];
export const evKind = (n) => (n < EV_KIND.length ? EV_KIND[n] : EV_KIND_MORE[(n - EV_KIND.length) % EV_KIND_MORE.length]);

 
export const SLOTS = [
  { id: "dx", n: "진단", tip: "깊이 볼수록 가려진 칸이 열리지만 수업 시간을 써요" },
  { id: "cp", n: "개념", tip: "막힌 곳과 성향을 같이 봐야 해요" },
  { id: "pr", n: "연습", tip: "지금 평가 방식과 맞아야 점수로 이어져요" },
  { id: "hw", n: "숙제", tip: "숙제를 안 하는 아이에게 양을 늘리면 그만둬요" },
  { id: "cm", n: "소통", tip: "학부모 유형과 맞춰야 재등록해요" },
];

 
 
export const BLOCKS = [
  { id: "gap", n: "개념에 구멍(두 학년 전)", need: ["fill", "err"], bad: [], memo: "앞 학년 단원이 비어 있어요. 지금 단원만 반복하면 제자리예요" },
  { id: "slip", n: "아는데 실수", need: ["care", "err"], bad: [], memo: "풀 줄은 알아요. 부호와 옮겨 적기에서 새요" },
  { id: "slow", n: "시간이 모자람", need: ["speed", "drill"], bad: [], memo: "끝까지 가면 맞히는데 뒤 세 문제를 못 봐요" },
  { id: "essay", n: "서술형을 못 씀", need: ["writeout", "speak"], bad: [], memo: "답은 맞는데 풀이를 못 적어 감점돼요" },
  { id: "noread", n: "문제를 안 읽음", need: ["care", "proc"], bad: [], memo: "조건 하나를 빼고 풀어요. 풀이 과정을 봐야 보여요" },
  { id: "rote", n: "암기만 함", need: ["speak", "intuit"], bad: [], memo: "공식은 외웠는데 숫자가 바뀌면 멈춰요" },
  { id: "ahead", n: "선행만 하고 현행이 빔", need: ["fill", "level"], bad: ["ahead"], memo: "두 학기 앞을 배웠는데 지금 학기 시험이 무너져요" },
  { id: "nohw", n: "숙제를 안 함", need: ["habit", "nohw"], bad: ["vol"], memo: "숙제를 늘릴수록 더 안 해요" },
  { id: "anx", n: "시험 불안", need: ["calm", "kidside"], bad: ["push"], hard: true, sd: 1.8, memo: "평소엔 푸는데 시험지 앞에서 손이 굳어요" },
  { id: "mute", n: "말로 설명을 못 함", need: ["speak", "active"], bad: [], memo: "머릿속엔 있는데 입으로 안 나와요" },
  { id: "top", n: "상위권 정체", need: ["level", "auto"], bad: ["lower"], hard: true, memo: "90점에서 석 달째 멈췄어요. 쉬운 문제는 시간 낭비예요" },
  { id: "nowhy", n: "공부할 이유가 없음", need: ["why", "kidside"], bad: ["vol"], hard: true, memo: "못하는 게 아니라 안 해요" },
];
export const SYMPTOM = "성적이 안 올라요";

 
 
export const TRAITS = [
  { id: "quiet", n: "말이 없는 아이", bad: ["spot"], good: ["intuit", "record"], q: 0, hint: "시키면 더 조용해져요", shut: "\"자, 이번엔 네가 설명해 볼래?\" 화면 속 아이가 고개를 숙였다. 30초, 1분. 다음 수업에는 카메라가 꺼져 있었다." },
  { id: "asker", n: "질문 폭탄", bad: ["lecture"], good: ["active", "speak"], q: 6, hint: "듣기만 하는 걸 못 견뎌요", shut: "질문하려던 손이 세 번 올라갔다 내려갔다. \"일단 끝까지 듣고.\" 그 뒤로 채팅창이 조용해졌다. 조용한 게 아니라 닫힌 것이었다." },
  { id: "pride", n: "자존심이 센 아이", bad: ["lower"], good: ["level", "auto"], q: 2, hint: "쉬운 걸 시키면 상처받아요", shut: "화면에 아래 학년 교재 표지가 뜬 순간 카메라가 꺼졌다. \"저 이거 다 아는데요.\" 그날 숙제는 한 장도 돌아오지 않았다." },
  { id: "quit", n: "쉽게 포기", bad: ["push"], good: ["habit", "fun"], q: 1, hint: "쫓기면 손을 놔요", shut: "타이머가 3분을 남겼을 때 아이가 펜을 내려놓았다. \"어차피 못 풀어요.\" 다음 주에는 아프다는 문자가 왔다." },
  { id: "rival", n: "경쟁을 즐김", bad: ["slow"], good: ["speed", "score"], q: 3, hint: "천천히 가면 지루해해요", shut: "\"쌤, 저 친구는 벌써 다음 단원 나갔대요.\" 같은 단원 셋째 주, 아이는 수업 중에 다른 문제집을 풀고 있었다." },
  { id: "drift", n: "딴짓 장인", bad: ["auto"], good: ["habit", "fun"], q: 2, hint: "알아서 하라고 하면 안 해요", shut: "\"목표는 네가 정해 봐.\" 아이는 신나게 정했고, 하나도 하지 않았다. 화면 아래에서 엄지가 바쁘게 움직였다." },
];

 
export const PARENTS = [
  { id: "score", n: "점수만 보는 부모", want: ["score", "drill"], hate: "slow", wantN: "다음 시험 점수 · 숫자 리포트", hateN: "\"길게 봐야 해요\"", perk: "ref", perkN: "재등록 · 동생 소개", angry: "\"선생님, 기초가 중요한 건 알겠는데요. 시험은 다음 달이에요.\"" },
  { id: "proc", n: "과정 중시 부모", want: ["habit", "process"], hate: "drill", wantN: "습관 · 태도 변화", hateN: "문제만 뽑아 주기", perk: "stay", perkN: "오래 다닌다(이탈 낮음)", angry: "\"문제지만 쌓이네요. 아이가 뭘 배우는지는 안 보여요.\"" },
  { id: "ahead", n: "선행 압박 부모", want: ["ahead", "score"], hate: "review", wantN: "진도 · 두 학기 앞", hateN: "복습에 시간 쓰기", perk: "fee", perkN: "수업료 인상 수용", angry: "\"옆집 애는 벌써 다음 학년 한다는데, 우리 애는 왜 작년 걸 하죠?\"" },
  { id: "busy", n: "바빠서 맡기는 부모", want: ["quiet", "habit"], hate: "call", wantN: "알아서 · 연락 최소", hateN: "잦은 상담 요청", perk: "norefund", perkN: "환불 요구 낮음", angry: "\"회의 중이라서요. 꼭 통화해야 하나요?\"" },
  { id: "watch", n: "매 수업 지켜보는 부모", want: ["record", "talkp"], hate: "quiet", wantN: "수업 기록 · 즉답", hateN: "기록 없는 수업", perk: "review", perkN: "학부모 후기", angry: "\"석 달 동안 뭘 했는지 한 장으로 받으니 불안해요.\"" },
  { id: "kid", n: "아이 편인 부모", want: ["kidside", "fun"], hate: "push", wantN: "아이가 좋아하는 선생", hateN: "아이를 몰아붙이기", perk: "ref", perkN: "소개 +", angry: "\"애가 수업 가기 싫다고 울었어요. 그렇게까지 해야 하나요?\"" },
];

 
 
 
export const CARDS = [
   
  { id: "d_paper", slot: "dx", n: "지난 시험지 분석", t: 1, rev: 1, tags: ["err"], kind: "skill", start: true },
  { id: "d_oral", slot: "dx", n: "구두 테스트", t: 1, rev: 1, tags: ["speak", "spot"], kind: "skill", lp: 1 },
  { id: "d_unit", slot: "dx", n: "단원별 진단지", t: 2, rev: 2, tags: ["err", "level"], kind: "tool", cost: 30 },
  { id: "d_rec", slot: "dx", n: "풀이 과정 녹화 보기", t: 3, rev: 3, tags: ["proc", "err", "watch"], kind: "tool", cost: 80, memo: "필기 태블릿이 필요해요" },
   
  { id: "c_board", slot: "cp", n: "판서 강의", t: 2, tags: ["lecture"], kind: "skill", start: true },
  { id: "c_pic", slot: "cp", n: "그림과 예시", t: 2, tags: ["intuit", "fun"], kind: "skill", start: true },
  { id: "c_down", slot: "cp", n: "아래 학년으로 내려가기", t: 3, tags: ["fill", "lower", "review", "slow"], kind: "skill", start: true, memo: "빠르게 메우지만 대놓고 내려가요" },
  { id: "c_embed", slot: "cp", n: "현행 문제 속에서 메우기", t: 3, tags: ["fill", "slow"], kind: "skill", lp: 3, memo: "티 안 나게 메워요. 느려요" },
  { id: "c_flip", slot: "cp", n: "거꾸로 설명(학생이 선생)", t: 2, tags: ["speak", "active", "spot"], kind: "skill", lp: 2 },
  { id: "c_ahead", slot: "cp", n: "선행 한 단원 끼우기", t: 2, tags: ["ahead"], kind: "skill", lp: 1 },
  { id: "c_why", slot: "cp", n: "쓰임새부터 보여 주기", t: 2, tags: ["why", "fun"], kind: "skill", lp: 2 },
   
  { id: "r_type", slot: "pr", n: "유형 반복", t: 2, tags: ["drill"], kind: "skill", start: true, good: ["written"], bad: ["oral", "project", "interview", "none"] },
  { id: "r_wrong", slot: "pr", n: "오답 노트", t: 2, tags: ["care", "err"], kind: "skill", start: true, good: ["written", "essay", "proctor"], bad: ["none"] },
  { id: "r_timer", slot: "pr", n: "시간 재고 풀기", t: 2, tags: ["speed", "push"], kind: "skill", lp: 1, good: ["written", "proctor"], bad: ["project", "none"] },
  { id: "r_mock", slot: "pr", n: "실전처럼 모의시험", t: 3, tags: ["calm", "proc"], kind: "skill", lp: 2, good: ["written", "proctor", "oral"], bad: ["project", "none"] },
  { id: "r_essay", slot: "pr", n: "서술형 첨삭", t: 3, tags: ["writeout"], kind: "skill", lp: 2, good: ["essay", "project", "interview"], bad: [] },
  { id: "r_bank", slot: "pr", n: "문제은행 맞춤 출제", t: 1, tags: ["drill", "level"], kind: "tool", cost: 60, good: ["written", "essay"], bad: ["oral", "interview", "none"] },
  { id: "r_oral", slot: "pr", n: "구술 문답 훈련", t: 3, tags: ["speak", "spot"], kind: "skill", lp: 2, ev: 2, good: ["oral", "interview", "proctor"], bad: [] },
  { id: "r_ai", slot: "pr", n: "감독 AI 모의 평가", t: 2, tags: ["proc", "calm", "watch"], kind: "tool", cost: 150, ev: 3, good: ["proctor"], bad: ["project", "none"] },
  { id: "r_proj", slot: "pr", n: "프로젝트 지도", t: 3, tags: ["why", "writeout", "active"], kind: "skill", lp: 3, ev: 4, good: ["project", "interview", "none"], bad: ["written"] },
   
  { id: "h_vol", slot: "hw", n: "양으로", t: 0, tags: ["drill", "vol"], kind: "skill", start: true },
  { id: "h_daily", slot: "hw", n: "매일 10분", t: 1, tags: ["habit"], kind: "skill", start: true },
  { id: "h_none", slot: "hw", n: "없음(수업 안에서 끝)", t: 2, tags: ["nohw"], kind: "skill", start: true, memo: "숙제 몫을 수업 시간에 해요" },
  { id: "h_photo", slot: "hw", n: "인증 사진", t: 1, tags: ["habit", "record", "watch"], kind: "skill", lp: 1 },
  { id: "h_ai", slot: "hw", n: "AI 조교 숙제 확인", t: 0, tags: ["habit", "record"], kind: "tool", cost: 120 },
   
  { id: "m_num", slot: "cm", n: "숫자 리포트", t: 1, tags: ["score", "record"], kind: "skill", start: true },
  { id: "m_call", slot: "cm", n: "월 1회 통화", t: 1, tags: ["talkp", "call"], kind: "skill", start: true },
  { id: "m_min", slot: "cm", n: "분기 한 장 요약", t: 0, tags: ["quiet"], kind: "skill", start: true },
  { id: "m_clip", slot: "cm", n: "수업 영상 요약", t: 1, tags: ["record", "process"], kind: "tool", cost: 40 },
  { id: "m_goal", slot: "cm", n: "아이와 목표 정하기", t: 2, tags: ["kidside", "auto", "process"], kind: "skill", lp: 2 },
];

 
export const BASE_NOTES = ["단원 요약 판서", "기출 유형 풀이", "시험 전 정리 프린트", "오답 유형 모음", "첫 달 수업 순서"];


 
export const TU2_BAL = {
  from: 3,  
  cheapLv: 2,  
  cap: [5, 5, 4], capFull: [9, 8, 7], capAgent: 1,  
  time: 8, timeAi: 1,  
  hid: { tr: 0.35, b2: 0.7, hate: 0.5 },  
  w: { s: 0.5, e: 0.3, p: 0.2 }, b2w: 0.35, goodAdd: 0.1, noteAdd: 0.08,  
  noPlan: 0.3, adapt: 0.6, slump: 0.75,  
  pg: [0.6, 0.6], par: 25, parMid: 0.6, churn: 0.06, churnMid: 0.6,  
  shut: { sat: -25, pg: 0.2, churn: 0.4, heal: 0.5 },  
  hate: { par: -12, churn: 0.1, refund: 0.25 },  
  solve: 3, noteD: 5, noteM: 0.6,  
  hardUp: 0.08, upMax: 0.24, feeParent: 0.05,  
  slumpP: 0.035, slumpM: 4,  
   
   
   
   
  und: { soft: 600, note: 16, hard: 1.6, again: 4, up: 2.4, upLight: 0.4, solve: 10, month: 0.16, stale: 0.5, baseStale: 1.6, topK: 380, s3: 600, baseHid: 120 },
   
  gate: { plan: { u: 2.4, st: ["talk", 30] }, grp: { u: 104, per: 24, st: ["talk", 60] }, mat: { u: 120, per: 24, st: ["write", 40] }, agent: { u: 240, st: ["career", 60] } },
  s3: { parMid: 0.06, slump: 1.6, refund: 0.35 },  
  studyFix: 0.13, noteTrial: 0.05, noteStay: 0.8,  
  perk: { ref: 1.5, stay: 0.7, review: 0.12 },
   
  px: { min: 0.5, max: 2.5,  
    seas: 0.2, seasMax: 0.06,  
    refUp: 0.05, refM: 12,  
    cmp: 0.08, cmpStep: 0.02,  
    pw: { base: 0, und: 0.1, undK: 600, ups: 0.04, upsN: 30, rev: 0.03, revN: 60, exam: 0.1, wait: 0.08, feeUp: 0.1, night: 0.15 },  
    auto: { k: 0.98, pw: 0.8, lag: 0.5 },  
    inq: { lo: 0.8, loMax: 1.35, hi: 3, cut: 1.9 },  
    conv: { lo: 0.3, hi: 1.4, min: 0.1 },  
    exp: { par: 50, cheapPar: 8, churn: 0.3, exam: 40, refund: 0.6 },  
    notice: { cool: 6, free: 0.04, min: 0.02, k: 1.5, over: 0.8, par: 40 } },  
   
  full: { lv: 4, und: 600, notes: 20, rev: 120, fill: 0.9, pay: 0.55, chk: 0.5, chN: 3 },  
   
  fullX: { open: 20, pw: 0.12, grp: 5, agentLv: 4, day: { max: 3, size: 6, u: 600 }, ta: { max: 2, share: 0.7 }, mat: 1.0 },
  cheapCut: 0.93,  
  chan: { up: 34, cool: 8, live: 30, lam: 0.4, from: 4,  
    list: [{ id: "fair", n: "학부모 설명회", tip: "분기마다 온라인 설명회를 연다", st: ["talk", 90], u: 320 },
      { id: "cafe", n: "맘카페 평판", tip: "지역 학부모 카페에 후기와 답글이 쌓인다", rev: 30 },
      { id: "tube", n: "자료집·영상 채널", tip: "자료집 독자가 영상으로, 영상이 문의로 이어진다", mats: 2 },
      { id: "acad", n: "학원 제휴", tip: "동네 학원이 넘치는 학생을 넘겨준다", st: ["career", 80], lv: 5 }] },
  wave: { a: ["habit", "process", "record"], b: ["writeout", "speak"], add: 0.08, hitCut: 0.5 },  
};
if (typeof process !== "undefined" && process.env?.TU2P) Object.assign(TU2_BAL, JSON.parse(process.env.TU2P));
if (typeof process !== "undefined" && process.env?.TU2PX) { const o = JSON.parse(process.env.TU2PX); for (const k of Object.keys(o)) { if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) Object.assign(TU2_BAL.px[k], o[k]); else TU2_BAL.px[k] = o[k]; } }  

 
 
export const NAMES = ["지우", "서준", "하윤", "도윤", "예린", "민재", "수아", "태오", "유나", "시우", "채원", "준호", "다인", "건우",
  "단아", "예준", "재이", "다윤", "연서", "소은", "수호", "예서", "서연", "시윤", "채은", "민준", "태윤", "유찬", "지유", "승우", "민서", "지민", "규리", "시현", "주아", "서율", "소민", "가윤", "보민", "예나",
  "하람", "은호", "로운", "아린", "지안", "도하", "서하", "이안", "윤슬", "해솔", "다온", "라온", "시아", "우진", "하준", "주원", "은우", "선우", "연우", "서우",
  "나윤", "채아", "리안", "도현", "현우", "지호", "예담", "가온", "새봄", "한결", "지율", "온유", "다현", "수빈", "세아", "하늘", "서윤", "건희", "보람", "여름", "해인", "재윤", "민아", "태린"];
 
export const STORIES = [
  { b: "gap", x: "앞 학년 것부터 비어 있대요. 학원은 진도가 빨라서 못 따라가요." },
  { b: "gap", s: "수학", x: "분수에서 멈췄어요. 그 뒤로는 전부 외워서 풀어요." },
  { b: "slip", x: "아는 문제를 틀려 와요. 시험지를 보면 속이 터져요." },
  { b: "slip", x: "집에서는 다 맞히는데 시험만 보면 두세 개씩 새요." },
  { b: "slow", x: "끝까지 풀면 맞히는데 늘 뒤쪽 문제를 못 봐요." },
  { b: "slow", x: "시간만 넉넉하면 잘해요. 시험은 기다려 주질 않네요." },
  { b: "essay", x: "답은 맞는데 풀이를 못 적어서 감점이래요." },
  { b: "essay", x: "서술형만 나오면 빈칸으로 내요." },
  { b: "noread", x: "문제를 끝까지 안 읽어요. 조건 하나를 꼭 빼먹어요." },
  { b: "noread", x: "'아닌 것'을 고르라는데 '맞는 것'을 골라 와요." },
  { b: "rote", x: "공식은 다 외웠는데 숫자만 바뀌면 멈춰요." },
  { b: "rote", x: "외우는 건 잘해요. 왜 그런지 물으면 대답을 못 해요." },
  { b: "ahead", x: "두 학기 앞을 배우는데 이번 학기 시험이 무너졌어요." },
  { b: "ahead", x: "선행은 다 돌렸는데 지금 배우는 단원에서 틀려요." },
  { b: "nohw", x: "숙제를 안 해요. 늘리면 더 안 해요." },
  { b: "nohw", x: "숙제가 밀려서 학원을 그만뒀어요. 숙제 얘기만 나오면 방문을 닫아요." },
  { b: "anx", x: "평소엔 잘 푸는데 시험지만 받으면 손이 굳는대요." },
  { b: "anx", x: "시험 전날이면 배가 아프대요. 꾀병은 아닌 것 같아요." },
  { b: "mute", x: "아는 것 같은데 설명해 보라고 하면 말을 못 해요." },
  { b: "mute", x: "머릿속엔 있대요. 입으로는 안 나온대요." },
  { b: "top", x: "90점에서 석 달째 그대로예요. 학원 문제는 시시하대요." },
  { b: "top", x: "늘 한두 문제 차이로 맨 윗줄을 놓쳐요." },
  { b: "nowhy", x: "못하는 게 아니라 안 해요. 왜 해야 하느냐고 물어요." },
  { b: "nowhy", x: "책상에는 앉아요. 펜은 안 들어요." },
  { adult: true, x: "회의에서 한마디도 못 했어요. 퇴근하고 한 시간만 봐 주세요." },
  { adult: true, x: "이직을 준비해요. 기초부터 다시 잡고 싶어요." },
  { adult: true, x: "혼자 하면 사흘을 못 넘겨요. 숙제를 내 주세요." },
   
  { b: "gap", x: "중학교 1학년 것을 다시 해야 한대요. 본인은 창피해서 말을 안 해요." },
  { b: "gap", s: "영어", x: "단어는 외우는데 문장을 못 읽어요. 문법을 처음부터 안 배운 것 같아요." },
  { b: "gap", x: "전학 오면서 한 학기가 통째로 비었어요." },
  { b: "slip", x: "검산을 하라고 하면 했다고 해요. 시험지를 보면 안 했어요." },
  { b: "slip", s: "수학", x: "부호 하나 때문에 큰 문제를 통째로 날려요. 매번 그래요." },
  { b: "slip", x: "OMR 카드를 한 칸씩 밀려 적은 적이 있어요. 그 뒤로 더 긴장해요." },
  { b: "slow", x: "한 문제를 오래 붙잡고 있어요. 넘어가라고 해도 못 넘어가요." },
  { b: "slow", x: "꼼꼼한 건 좋은데 지문을 세 번씩 읽어요." },
  { b: "slow", s: "국어", x: "비문학 한 지문에 15분이 걸려요." },
  { b: "essay", x: "말로 하면 다 설명하는데 쓰라고 하면 두 줄에서 멈춰요." },
  { b: "essay", x: "수행평가 보고서만 내면 점수가 깎여요." },
  { b: "noread", x: "선생님 말씀을 끝까지 안 듣고 손부터 들어요. 문제도 그렇게 풀어요." },
  { b: "noread", x: "단위를 꼭 빼먹어요. 답은 맞는데 단위가 없어요." },
  { b: "noread", s: "영어", x: "지문은 읽는데 질문을 안 읽어요." },
  { b: "rote", x: "문제집을 세 번 풀었대요. 답을 외워 버렸어요." },
  { b: "rote", x: "예제랑 똑같으면 풀어요. 한 줄만 바뀌어도 손을 놔요." },
  { b: "rote", s: "과학", x: "용어는 다 아는데 실험 문제만 나오면 틀려요." },
  { b: "ahead", x: "학원에서 고등 수학을 하는데 지금 중학교 시험이 70점이에요." },
  { b: "ahead", x: "선행 학원 레벨 테스트는 붙는데 내신이 안 나와요." },
  { b: "nohw", x: "숙제를 내 주면 그 시간에 너튜브를 봐요. 혼내면 더 안 해요." },
  { b: "nohw", x: "학원 숙제만 네 군데예요. 과외 숙제까지는 무리래요." },
  { b: "nohw", x: "숙제는 해 오는데 답지를 보고 해요. 저도 알고 아이도 알아요." },
  { b: "anx", x: "모의고사만 보면 첫 문제에서 머리가 하얘진대요." },
  { b: "anx", x: "지난 시험을 망친 뒤로 시험 얘기만 나오면 울어요." },
  { b: "anx", x: "잘하는 아이인데 실수할까 봐 손을 못 대요." },
  { b: "mute", x: "수업 시간에 질문을 한 번도 안 한대요. 모르는 것도 모른다고 안 해요." },
  { b: "mute", x: "발표 수행평가 날이면 학교를 안 가겠대요." },
  { b: "top", x: "1등급 컷에서 늘 한 문제가 모자라요. 본인이 더 속상해해요." },
  { b: "top", x: "학원 최상위반인데 거기서도 혼자 지루해해요." },
  { b: "nowhy", x: "꿈이 없대요. 그래서 공부할 이유도 없대요." },
  { b: "nowhy", x: "게임은 밤새 하는데 문제집은 10분을 못 봐요." },
  { b: "nowhy", x: "형이 공부를 너무 잘해서 비교당하는 게 싫대요." },
  { adult: true, x: "승진 시험이 석 달 남았어요. 혼자서는 책을 못 펴겠어요." },
  { adult: true, x: "아이 숙제를 봐 주고 싶은데 제가 먼저 다시 배워야겠어요." },
  { adult: true, x: "해외 출장에서 말을 못 해서 망신을 당했어요. 이번엔 제대로 하고 싶어요." },
  { adult: true, x: "자격증 시험에서 두 번 떨어졌어요. 세 번째는 붙고 싶어요." },
  { adult: true, x: "퇴근이 늦어서 밤 10시밖에 시간이 없어요. 그래도 될까요?" },
];
 
export const BOOK_OUT = { grad: "수능을 보고 졸업", hagwon: "학원으로", move: "이사·전학", home: "귀국", par: "만족하지 못하고 그만둠", shut: "수업을 거부해 그만둠", hate: "학부모 항의 끝에 그만둠",
  line: "선을 긋자 그만둠", price: "수업료 인상 뒤 그만둠", drop: "성적이 떨어져 학원으로", me: "내가 수업을 마무리", promoM: "중학교에 올라가며 학원으로", promoH: "고등학교에 올라가며 학원으로" };
 
 
 
export const ARC = {
  sl: { kid: ["{N이} 요즘 카메라를 자꾸 끈다. {D} 동안 한 번도 안 그러던 아이다. 숙제는 반만 해 오고 대답이 짧다.", "{N}의 노트 글씨가 작아졌다. 틀린 문제에 빨간 줄을 긋는 대신 지우개로 지운다. {D}째 수업이다.", "수업 시작 5분 전이면 늘 먼저 들어와 있던 {N이} 오늘은 10분 늦었다. \"쌤, 저 그냥 학원 갈까요.\"",
      "{N}의 오답 노트가 3주째 같은 쪽에 멈춰 있다. 물어보면 \"했어요\"라고 한다. {D}을 같이 오면서 처음 듣는 거짓말이다.",
      "{N이} 화면 너머로 하품을 세 번 했다. 요즘 새벽 2시에 잔다고 한다. 이유는 말하지 않는다.",
      "어머니 문자가 먼저 왔다. \"요즘 {N이} 수업 듣기 싫다는데, 무슨 일 있었나요?\" {D} 동안 한 번도 없던 일이다.",
        "{N이} 답을 다 맞혔는데 표정이 없다. \"맞아도 별로 안 기뻐요.\" {D}을 가르치며 처음 듣는 말이다.", "{N}의 화면에 천장만 나온다. 카메라를 일부러 위로 돌려놨다. 목소리는 이불 속에서 나온다.",
      "{N이} 숙제를 다 해 왔다. 그런데 글씨가 다르다. 물어보니 짝꿍 글씨라고 순순히 말한다.", "\"쌤, 이거 왜 배워요?\" {N이} 진지하게 물었다. {D} 동안 한 번도 안 묻던 말이다. 농담이 아닌 것 같다.",
      "{N}의 단어 시험이 3주째 반타작이다. 틀린 단어가 지난달에 다 맞힌 단어다.", "수업 중에 {N이} 문득 조용해졌다. 화면 너머로 게임 효과음이 아주 작게 들린다."],
    adult: ["{N} 님이 3주째 숙제를 못 해 왔다. \"요즘 회사가 좀…\" 말끝이 흐려진다. 수업한 지 {D}째다.", "{N} 님 화면 뒤로 서류 더미가 보인다. 오늘은 단어 시험을 미루자고 한다. {D} 동안 처음이다.",
      "{N} 님이 수업 10분 전에 문자를 보냈다. \"오늘은 카메라 끄고 들어도 될까요.\" {D}째 수업이다."],
    c: [{ t: "진도를 멈추고 30분 이야기만 듣는다", text: "수업 대신 이야기를 들었다. 끝날 즈음 카메라 너머 표정이 조금 풀렸다." },
      { t: "쉬운 단원으로 돌아가 다시 맞히게 한다", text: "일부러 쉬운 문제를 냈다. 다섯 개를 연달아 맞히고 나서야 펜을 다시 쥐었다." },
      { t: "집에 솔직하게 알린다", text: "\"요즘 많이 지쳐 보여요.\" 문자를 보냈다. 답장이 금방 왔다. \"알려 주셔서 고마워요.\"" }] },
  dj: { kid: ["{N이} 화면 앞에 노트 세 권을 쌓아 보였다. \"쌤, 이거 다 쌤이랑 한 거예요.\" 가르친 지 {D}이다. {SA}.", "첫 수업 날 {N이} 쓴 자기소개를 아직 갖고 있다. '공부 싫음'. {D}이 지났다. {SA}."],
    adult: ["{N} 님과 수업한 지 {D}이 됐다. 오늘은 수업 끝에 {N} 님이 먼저 말했다. \"처음엔 석 달만 하려고 했는데요.\""],
    c: [{ t: "첫 노트를 꺼내 같이 넘겨 본다", eff: { mental: 2 }, text: "첫 장의 글씨가 지금보다 컸다. 둘 다 한참 웃었다." },
      { t: "다음 목표를 같이 정한다", text: "화면 공유로 표를 하나 만들었다. 칸 이름은 학생이 정했다." },
      { t: "\"계속 지금처럼만\" 하고 짧게 넘긴다", text: "평소처럼 수업을 이어 갔다. 그게 이 아이에게는 더 편해 보였다." }] },
  gr: { x: ["{N이} 대학 원서까지 다 넣었단다. {D}을 같이 왔다. {SA}. 마지막 수업 날짜를 정해야 한다.", "수능을 보고 잠만 잤다는 {N}에게서 메시지가 왔다. \"쌤, 저 이제 일어났어요.\" {D}. {SA}. 마지막 수업이 한 번 남았다."],
    c: [{ t: "마지막 수업은 문제 말고 이야기로 한다", k: "talk", eff: { mental: 3 }, text: "한 시간 내내 문제를 안 풀었다. 대학 가서 하고 싶은 것 이야기를 들었다." },
      { t: "{D} 치 노트를 묶어 보내 준다", k: "note", eff: { mental: 2 }, text: "노트를 스캔해 한 파일로 묶었다. 파일 이름은 '{N} 완주'." },
      { t: "\"대학 가서도 연락해\" 하고 웃으며 끝낸다", k: "call", eff: { mental: 1 }, text: "마지막 화면에서 손을 오래 흔들었다. 저녁 8시 타임이 비었다." }] },
  ct: { talk: ["{N}에게서 연락이 왔다. \"쌤, 저 마지막 수업 때 얘기했던 거 진짜 하고 있어요.\" 사진이 한 장 붙어 있다.", "모르는 번호의 문자. \"쌤, {N이에요}. 그때 수업 대신 이야기 들어 주신 날 기억나세요?\""],
    note: ["{N}에게서 사진이 왔다. 그때 묶어 보낸 노트 파일이 휴대폰 첫 화면에 있다. \"쌤, 저 과외 시작했어요. 제 학생한테도 노트 쓰라고 했어요.\"", "\"쌤 노트 아직 있어요.\" {N}의 메시지에 제본한 책 사진이 붙어 있다. \"동생이 이제 이걸로 공부해요.\""],
    call: ["{N}에게서 정말 연락이 왔다. \"쌤, 대학 가서도 연락하라면서요. 저 과 대표 됐어요. 애들이 제 말을 안 들어요.\"", "저녁을 먹는데 {N}의 문자가 왔다. \"쌤 잘 지내세요? 저 알바 첫 월급 받았어요. 쌤 커피부터 사려고요.\""],
    c: [{ t: "밥 한번 사겠다고 한다", eff: { mental: 4, cash: -5 }, text: ["\"제가 살게요. 이제 저도 돈 벌어요.\" 결국 반반 냈다.", "고깃집에서 만났다. {N이} 고기를 다 구웠다. 나는 젓가락만 들고 있으란다. 계산은 내가 먼저 했다.", "국밥을 먹었다. {N이} 깍두기를 세 번 더 시켰다. 서로 카드를 내밀다가 내 것이 먼저 긁혔다.", "만나기로 한 데서 한참 서로 못 알아봤다. 화면에서는 둘 다 앉아 있어서 키를 몰랐다. 밥은 작은 쪽이 사기로 했다. 내가 샀다.", "{N이} 할 말이 있다며 옛날 버릇대로 손을 들었다. 종업원이 왔다. 밥은 내가 사고 커피는 {N이} 샀다."] },
      { t: "길게 답장을 쓴다", eff: { mental: 3 }, text: "썼다 지웠다 하다가 \"잘 컸다. 고맙다.\"만 보냈다." },
      { t: "이모티콘 하나로 답하고 수업에 들어간다", eff: { mental: 1 }, text: "8시 수업에 들어갔다. 화면 속 학생이 오늘따라 어려 보였다." }] },
};
export const GRAD_LINES = [
  { long: true, x: "처음 화면에 뜬 얼굴은 훨씬 어렸다." },
  { long: true, x: "마지막 수업에서 물었다. \"쌤, 대학 가서도 연락해도 돼요?\"" },
  { long: true, x: "노트가 세 권째였다. 첫 권 첫 장의 글씨는 지금보다 컸다." },
  { warm: true, x: "수능 날 아침에 문자가 왔다. \"쌤, 다녀올게요.\"" },
  { warm: true, x: "수험표 사진이 왔다. 가채점은 묻지 않았다." },
  { x: "마지막 화면에서 손을 오래 흔들었다." },
  { x: "저녁 8시 타임이 비었다." },
  { x: "\"그동안 감사했습니다.\" 문자는 짧았고 마침표가 찍혀 있었다." },
];
