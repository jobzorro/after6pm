 
 
 
 
export const IG_RPG_ON = !((typeof process !== "undefined" && process.env?.IG_RPG === "0") || (typeof location !== "undefined" && /-igrpgoff/.test(location.hash || "")));  

 
export const IG_MID = { f: 30000, min: 2 };  
export const IG_OPEN0 = typeof process !== "undefined" && process.env?.IG_OPEN0 === "1";  

 
 
 
export const FIELDS = {
  daily: { n: "일상", ic: "☀", tags: { commute: "퇴근길", diary: "다이어리", solo: "자취", chat: "아무 말", season: "계절 기록" } },
  fit: { n: "운동", ic: "💪", tags: { gym: "헬스", run: "러닝", homet: "홈트", bodyp: "바디프로필", climb: "클라이밍" } },
  food: { n: "맛집", ic: "🍜", tags: { old: "노포", dessert: "디저트", mukbang: "먹방", lunch: "혼밥·점심", fine: "파인다이닝", recipe: "레시피" } },
  space: { n: "공간", ic: "🛋", tags: { housew: "집들이", diy: "셀프 인테리어", vintage: "빈티지", exhibit: "전시", plant: "식물" } },
  career: { n: "커리어·재테크", ic: "💼", tags: { move: "이직", money: "재테크", desk: "데스크", estate: "부동산", study: "공부 기록" } },
  travel: { n: "여행", ic: "✈", tags: { day: "국내 당일치기", abroad: "해외", hotel: "호텔", camp: "캠핑", solo: "혼자 여행" } },
  pet: { n: "반려동물", ic: "🐾", tags: { walk: "산책", cat: "고양이", oops: "사고뭉치", treat: "건강·간식", adopt: "입양" } },
  fashion: { n: "패션·뷰티", ic: "👗", tags: { ootd: "데일리룩", makeup: "메이크업", skin: "스킨케어", vlook: "빈티지 룩", tpo: "TPO룩" } },
  kids: { n: "육아", ic: "🧸", tags: { kday: "육아 일상", kitem: "육아템", outing: "나들이", baby: "이유식", dad: "부모 육아" } },
};
 
export const TAGS = {}; for (const [f, F] of Object.entries(FIELDS)) for (const [k, n] of Object.entries(F.tags)) TAGS[`${f}.${k}`] = { f, n };
export const TAG_N = Object.keys(TAGS).length;  
 
export const TOPIC_RENAME = { career: "커리어·재테크", fashion: "패션·뷰티" };

 
 
 
 
 
export const IG_SPOTS = [
  { id: "home", n: "우리 집", spot: "home", cost: 0, tags: ["space.housew", "space.diy", "food.recipe", "daily.solo", "space.plant", "fit.homet", "pet.cat", "pet.oops", "fashion.skin"], kid: ["kids.kday", "kids.baby"], rare: { t: "daily.solo", n: "새벽 네 시의 부엌 불빛" },
    L: ["거실 창으로 오후 빛이 들어오는 시간을 기다렸다.", "빨래 건조대를 화면 밖으로 밀어 두고 찍었다.", "같은 방인데 각도만 바꾸니 다른 집 같다."] },
  { id: "cafe", n: "동네 카페", spot: "cafe", cost: 1, tags: ["food.dessert", "daily.diary", "daily.chat", "daily.commute"], rare: { t: "food.dessert", n: "사장님이 먼저 내준 시즌 메뉴" },
    L: ["창가 자리에서 잔을 세 번 옮겨 가며 찍었다.", "케이크가 무너지기 전에 열두 장.", "사장님이 이제 내 자리를 안다."] },
  { id: "alley", n: "점심 골목", spot: "alley", cost: 1, tags: ["food.lunch", "food.old", "career.move"], rare: { t: "food.old", n: "간판 없는 집의 점심 한 상" },
    L: ["점심시간 40분 안에 줄 서고, 먹고, 찍었다.", "옆자리 직장인들 이직 얘기가 그대로 캡션감이다.", "골목 끝 집은 오늘도 줄이 길다."] },
  { id: "pub", n: "동네 포차", spot: "pub", cost: 2, tags: ["food.old", "food.mukbang", "daily.commute", "daily.chat"], rare: { t: "food.mukbang", n: "마감 직전 사장님 서비스 한 접시" },
    L: ["김이 올라오는 순간을 잡느라 국물이 식었다.", "퇴근길 포장마차 불빛은 어떻게 찍어도 그림이다.", "주인 아주머니가 이번엔 잘 나왔냐고 물었다."] },
  { id: "gym", n: "헬스장", spot: "gym", cost: 0, tags: ["fit.gym", "fit.bodyp", "fit.homet", "fit.climb"], rare: { t: "fit.bodyp", n: "거울 앞 석 달째 같은 자세" },
    L: ["세트 사이 쉬는 시간에 한 장씩.", "거울 앞 자리는 늘 붐빈다. 평일 밤 열 시가 비었다.", "땀 때문에 화면이 자꾸 미끄러졌다."] },
  { id: "library", n: "스터디카페", spot: "library", cost: 1, tags: ["career.study", "career.money", "daily.diary"], rare: { t: "career.study", n: "다 쓴 형광펜 열두 자루" },
    L: ["소리 안 나는 셔터로 책상 위만 찍었다.", "타이머 화면과 노트 한 장이면 충분하다.", "옆자리 수험생의 책 탑이 부러웠다."] },
  { id: "cowork", n: "공유오피스", spot: "cowork", cost: 2, tags: ["career.desk", "career.move"], rare: { t: "career.desk", n: "퇴근한 사무실의 빈 책상 줄" },
    L: ["모니터 두 대와 머그잔 하나로 '일하는 사람' 사진.", "라운지 창가는 오후 다섯 시가 제일 예쁘다.", "옆 팀 사람들이 무슨 계정이냐고 물었다."] },
  { id: "center", n: "커리어센터 강의장", spot: "center", cost: 0, tags: ["career.move", "career.study"], rare: { t: "career.move", n: "강의 끝나고 남은 질문 포스트잇" },
    L: ["빈 강의실 맨 뒷줄에서 칠판을 찍었다.", "취업 게시판 공고문이 생각보다 사진이 된다.", "복도 끝 자판기 앞이 의외의 명당이다."] },
  { id: "realty", n: "부동산", spot: "realty", cost: 0, tags: ["career.estate", "career.money", "space.diy"], rare: { t: "career.estate", n: "중개사님이 꺼낸 십 년 전 시세표" },
    L: ["매물 전단지 앞에서 한참 숫자를 받아 적었다.", "중개사님이 사진은 괜찮다고, 주소만 빼 달라고 했다.", "같은 동네 같은 평수, 숫자가 다 다르다."] },
  { id: "popup", n: "팝업 거리", spot: "popup", cost: 5, hot: "popup", tags: ["fashion.ootd", "fashion.makeup", "food.dessert", "fashion.skin"], rare: { t: "fashion.ootd", n: "오픈 첫날 맨 앞줄 한 장" },
    L: ["줄 서는 동안 전신 거울 앞에서 미리 찍었다.", "포토존보다 옆 골목 벽이 더 예뻤다.", "한정 굿즈는 못 샀다. 사진은 건졌다."] },
  { id: "rooftop", n: "루프탑 바", spot: "rooftop", cost: 6, hot: "roof", tags: ["food.fine", "fashion.tpo", "daily.season"], rare: { t: "food.fine", n: "해 지기 3분 전 건배" },
    L: ["해 지는 시간에 맞춰 잔을 들었다.", "옷을 두 번 갈아입었다. 루프탑은 바람이 세다.", "야경 사진은 늘 생각보다 어둡다."] },
  { id: "gallery", n: "전시관", spot: "gallery", cost: 4, hot: "gallery", tags: ["space.exhibit", "space.vintage", "daily.season"], rare: { t: "space.exhibit", n: "관람객이 빠진 마지막 30분" },
    L: ["작품보다 작품 보는 사람 뒷모습을 더 찍었다.", "플래시 금지. 손이 떨렸다.", "전시장 벽 색이 내 피드 톤이랑 맞았다."] },
  { id: "river", n: "노을 스팟", spot: null, cost: 2, hot: "river", tags: ["fit.run", "pet.walk", "pet.treat", "daily.season", "travel.day"], rare: { t: "daily.season", n: "일 년에 며칠 없는 보랏빛 하늘" },
    L: ["강가 벤치에 앉아 해가 넘어갈 때까지 기다렸다.", "러닝하는 사람들 틈에서 삼각대를 폈다.", "노을은 3분이면 끝난다. 그 3분을 찍었다."] },
  { id: "apt", n: "아파트 단지", spot: "apt", cost: 0, tags: ["pet.walk", "pet.adopt", "space.plant"], kid: ["kids.outing", "kids.dad"], rare: { t: "pet.walk", n: "놀이터 옆 벚꽃 한 그루" },
    L: ["단지 산책로 한 바퀴. 계절이 제일 먼저 보이는 곳이다.", "놀이터 소리가 배경 음악이 됐다.", "관리사무소 앞 화단이 생각보다 공들인 곳이었다."] },
  { id: "kids", n: "키즈카페", spot: "kids", cost: 3, kidOnly: 1, tags: [], kid: ["kids.kitem", "kids.outing", "kids.kday", "kids.dad"], rare: { t: "kids.kitem", n: "처음 혼자 올라간 미끄럼틀" },
    L: ["아이 얼굴은 빼고 손과 발만 찍었다.", "커피는 식었고 사진은 백 장이 넘었다.", "옆 테이블 엄마가 무슨 계정이냐고 물었다."] },
  { id: "parents", n: "본가", spot: "parents", cost: 0, tags: ["daily.season", "food.recipe", "daily.diary"], kid: ["kids.kday"], rare: { t: "food.recipe", n: "엄마가 처음 알려 준 양념 비율" },
    L: ["엄마 손이 화면에 나오는 건 싫다고 하셨다. 손만 나왔다.", "어릴 때 방이 그대로다. 그게 사진이 된다.", "아버지가 사진 찍는 법을 가르쳐 주려 하셨다."] },
  { id: "market", n: "크멍·숨꼬", spot: "market", cost: 1, tags: ["space.vintage", "fashion.vlook", "career.money"], rare: { t: "fashion.vlook", n: "중고 거래로 온 삼십 년 된 재킷" },
    L: ["중고 거래 물건 받으러 갔다가 그 자리에서 찍었다.", "포장 뜯는 순간을 영상으로 남겼다.", "가격표 붙은 채로 찍으니 더 사람 냄새가 난다."] },
  { id: "trip", n: "여행", spot: null, cost: 30, ap: 3, hp: 4, tags: ["travel.abroad", "travel.hotel", "travel.camp", "travel.solo", "travel.day"], rare: { t: "travel.abroad", n: "현지 사람만 아는 아침 시장" },
    L: ["주말을 붙여 떠났다. 카메라 배터리를 두 개 챙겼다.", "숙소 창밖 한 장을 위해 알람을 다섯 시에 맞췄다.", "길을 잘못 들었다. 그 골목이 제일 잘 나왔다."] },
];
export const SPOT = Object.fromEntries(IG_SPOTS.map((x) => [x.id, x]));
export const HOT_SPOT = Object.fromEntries(IG_SPOTS.filter((x) => x.hot).map((x) => [x.hot, x.id]));  

 
export const IG_RPG = {
  shoot: { perMonth: 2, hp: 2, sub2: 0.4, rareFrom: 2, rareP: 0.35, rareP2: 0.12, fitW: 3, gxp: 2, realCap: 80 },  
  gate: 3,  
  noteMax: 6,
  star: { p3: [0.06, 0.24], p2: [0.34, 0.22] },  
  card: { per: 0.03, gxp: 1 },  
  dryW: { empty: 2.4, some: 0.8, full: 0.4 },  
  adopt: { note: 3 },  
  bot: { fit: 0.75 },
};
if (typeof process !== "undefined" && process.env?.IGRPG_K) { try { const o = JSON.parse(process.env.IGRPG_K); for (const [k, v] of Object.entries(o)) if (IG_RPG[k] && typeof v === "object") Object.assign(IG_RPG[k], v); else IG_RPG[k] = v; } catch (e) { console.warn("IGRPG_K 읽기 실패", e.message); } }  

 
 
 
 
 
export const trInit = () => ({ c1: null, c2: null, got: {}, sp: 0, uh: 0, q1: -1, q2: -1, tt: {}, ts: null, tm: 0, rm: 0, sv: 0, hid: 0, full: 0, bY: 0, rf: 0 });
export function rpgInit() {
  return { v: 6, n: 0, open: null, p1: null, note: [], seq: 0, spot: {}, rare: {}, gxp: {}, scT: -1, scN: 0, used: 0, lost: 0,
    wl: {}, bk: { t: -1, n: 0 }, vd: { t: -1, n: 0 }, mt: -1, pc: {}, dl: {}, cp: {}, hb: {}, pt: 0, wf: 0, jY: 0, mg: -1,
    im: [], mm: null, mmNx: -1, mmH: null, ms: { n: 0, ride: 0, g: 0, late: 0, tw: 0 }, trK: "", trT: -1,
    cb: {}, cbc: {}, cbH: {}, cbL: {}, cs: { n3: 0, n2: 0, mm: 0 }, tr: trInit(), lt: ltInit() };
   
   
   
   
   
   
   
}
export const STAR = (n) => "★".repeat(n) + "☆".repeat(Math.max(0, 3 - n));
export const tagName = (k) => TAGS[k]?.n || k;
export const fieldOf = (k) => TAGS[k]?.f || null;
export const gateLeft = (R) => (R ? Math.max(0, IG_RPG.gate - (R.n || 0)) : 0);
export const gateDone = (R) => !!R && (R.n || 0) >= IG_RPG.gate;
export const shootLeft = (R, t) => (!R ? 0 : IG_RPG.shoot.perMonth - (R.scT === t ? R.scN : 0));
const SEASON = ["겨울", "겨울", "봄", "봄", "봄", "여름", "여름", "여름", "가을", "가을", "가을", "겨울"];
export const seasonOf = (cal) => SEASON[(((cal || 1) - 1) % 12 + 12) % 12];
 
export function cardName(c) { const T = TAGS[c.k]; if (!T) return c.k; const nm = c.k === "daily.season" && c.ss ? `${c.ss} 기록` : T.n; return c.rn ? c.rn : nm; }
 
export function starOf(u, st, add = 0) { const q = Math.max(0, Math.min(1, ((st?.sense || 0) * 0.6 + (st?.mkt || 0) * 0.4) / 100)), S = IG_RPG.star, p3 = S.p3[0] + S.p3[1] * q + add, p2 = S.p2[0] + S.p2[1] * q; return u < p3 ? 3 : u < p3 + p2 ? 2 : 1; }
 
export function spotTags(P, kid) { return [...(P.tags || []), ...(kid ? P.kid || [] : [])]; }

 
 
export const IG_G = {
  lvXp: [0, 30, 80, 150, 300, 520, 820, 1250, 1800, 2500],  
  lvN: ["입문", "재미 붙임", "기록러", "단골", "인기", "노련", "믿고 보는", "장인", "대가", "원조"],
  wallAt: [3, 6, 9],  
   
  xp: { on: 2, drift: 1, viral: 10, spon: 2, gong: 8, inbox: 1, collab: 10, meet: 10, book: 8, video: 2, wall: 40, mg: 10, hobby: 30 },  
  per: { book: 2, video: 2 },  
  cons: 0.1, star3: 0.03, upTo: 3,  
  lv7: { fit: 0.05, pay: 1.03 },  
  lecture: 50,  
  wall: { dc: [50, 38], tier: 10, re: 3, rare: 3, rareMax: 2 },  
  posts2: 60, deals3: 30,  
  mate: { per: 0.05, mental: 2 },  
  bot: { video: 2, book: 1 },  
};
if (typeof process !== "undefined" && process.env?.IGG) { try { const o = JSON.parse(process.env.IGG); for (const k of Object.keys(o)) IG_G[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...IG_G[k], ...o[k] } : o[k]; } catch (e) { console.warn("IGG 읽기 실패", e.message); } }  
 
export const IG_WALL = {
  daily: { n: "평범함의 벽", rel: "오랜 친구", ex: ["cafe"], exN: "동네 카페", bk: "에세이",
    x: "오늘도 커피, 오늘도 하늘. 댓글이 하나씩 줄었다. \"요즘 올라오는 게 다 비슷함.\"",
    ok: "오랜 친구가 내 피드를 처음부터 넘겨 보다 한 장에서 멈췄다. \"이건 너 같다.\" 그 한 장처럼 찍기로 했다. 같은 커피, 같은 하늘인데 댓글이 다시 길어졌다." },
  fit: { n: "전후 사진의 벽", rel: "PT 선생님·러닝크루", ex: ["gym"], exN: "헬스장", bk: "운동 해부학 책",
    x: "몇 년째 같은 거울, 같은 각도. 몸도 그대로다. \"언제 바뀌어요?\"",
    ok: "PT 선생님이 거울 말고 기록을 찍어 보라고 했다. 운동 일지 한 페이지를 같이 올렸다. \"기록 보니까 저도 하고 싶어요\" 오래 눈팅만 하던 사람이 댓글을 달았다." },
  food: { n: "맛 표현의 벽", rel: "포차 사장님·셰프", ex: ["alley", "pub"], exN: "점심 골목·동네 포차", bk: "음식 다큐",
    x: "지난 캡션을 쭉 내려 봤다. 전부 '존맛'이다. 몇 년째 같은 말이다. \"그래서 무슨 맛인데요?\"",
    ok: "포차 사장님에게 국물을 어떻게 내냐고 물었다. 그 대답을 캡션 첫 줄에 옮겼다. 저장이 두 배가 됐다." },
  space: { n: "생활감의 벽", rel: "집들이 손님", ex: ["home", "apt"], exN: "우리 집·아파트 단지", bk: "인테리어 잡지",
    x: "사진 속 집이 모델하우스 같다. \"여기 사람 살아요?\"",
    ok: "집들이 손님이 두고 간 머그잔을 치우지 않고 찍었다. \"사람 사는 집 같아서 좋아요.\" 그 사진이 제일 많이 저장됐다." },
  career: { n: "신뢰의 벽", rel: "회사 동기·선배", ex: ["center", "realty"], exN: "커리어센터 강의장·부동산", bk: "경제 신문·재테크 책",
    x: "\"그래서 님은 얼마 버는데요?\" 그 댓글 하나에 정보 카드 열 장이 가벼워졌다.",
    ok: "선배에게 들은 실패담을 숫자와 함께 그대로 적었다. 자랑 대신 틀렸던 판단을 올렸다. \"이 계정은 믿고 봐요\" 댓글이 맨 위에 고정됐다." },
  travel: { n: "어디서 본 사진의 벽", rel: "여행 크리에이터", ex: ["trip", "river"], exN: "여행·노을 스팟", bk: "여행 다큐",
    x: "같은 바다, 같은 구도. \"이 사진 백 번 봄.\"",
    ok: "여행 크리에이터가 유명한 데 말고 숙소 앞 골목을 찍어 보라고 했다. 아무도 안 찍은 아침 골목 한 장. \"여기 어디예요?\" 댓글이 쏟아졌다." },
  pet: { n: "귀여움 인플레의 벽", rel: "동네 반려인", ex: ["apt", "river"], exN: "아파트 단지·노을 스팟 산책", bk: "반려동물 행동 책",
    x: "귀여운 사진이 더는 저장되지 않는다. 피드마다 다 귀엽다.",
    ok: "동네 반려인들과 걷다가 우리 아이가 처음 겁먹은 순간을 그대로 올렸다. 귀여운 사진보다 그 글이 더 많이 공유됐다." },
  fashion: { n: "착장 반복의 벽", rel: "화보 사진가", ex: ["popup"], exN: "팝업 거리·꾸미기", bk: "컬렉션 영상",
    x: "\"저번이랑 같은 옷 아님?\" 옷장은 그대로인데 피드는 매주 새로워야 한다.",
    ok: "사진가가 옷보다 입은 사람이 보이게 찍어 보자고 했다. 같은 재킷을 세 계절 다르게 입었다. 반복이 시리즈가 됐다." },
  kids: { n: "남의 집 아이의 벽", rel: "키즈카페에서 만난 부모", ex: ["kids"], exN: "키즈카페", bk: "육아서",
    x: "아이 얼굴이 나온 글에 낯선 계정이 저장을 누른다. 어디까지 보여 줄까.",
    ok: "키즈카페에서 만난 부모와 한참 이야기를 나눴다. 아이 얼굴 대신 작은 손과 신발만 올리기로 했다. \"이 선이 좋아요\" 댓글이 이어졌다." },
};
 
export const IG_WALL2 = [
  null,
  { n: "정체기의 벽", x: "{F} 게시물이 몇 편인지 세다가 그만뒀다. 대신 어제 하트를 누른 사람들을 세어 봤다. 그저께 누른 그 사람들이다. 새 사람이 들어올 문이 안 보인다.",
    ok: "처음 계정을 만든 날 찍은 사진을 다시 꺼냈다. 그때의 서툰 진심을 지금의 솜씨로 다시 찍었다. 탐색 탭에서 처음 보는 아이디들이 들어왔다." },
  { n: "원조의 벽", x: "{F} 계정이 비슷한 계정 수십 개에 둘러싸였다. 내가 만든 구도가 이제 모두의 구도다. 이 분야를 오래 해 온 선배가 한마디 했다. \"이제 너만 찍을 수 있는 걸 찍어.\"",
    ok: "남들이 따라 한 것을 다 지우고 처음 이 분야를 좋아하게 된 장면으로 돌아갔다. 그 장면을 다시 찍었다. 다음 날부터 사람들이 그 구도를 내 아이디로 불렀다." },
];
export const fieldN = (f) => FIELDS[f]?.n || "";
export const gLvRaw = (x) => { const L = IG_G.lvXp; let n = 0; for (let i = 0; i < L.length; i++) if ((x || 0) >= L[i]) n = i + 1; return n; };
export const wallN = (R, f) => R?.wl?.[f]?.n || 0;
export const capLv = (n) => (n >= 3 ? 10 : IG_G.wallAt[n]);  
export const gxpCap = (n) => (n >= 3 ? Infinity : IG_G.lvXp[IG_G.wallAt[n]]);  
export const gLv = (R, f) => Math.max(1, Math.min(gLvRaw(R?.gxp?.[f] || 0), capLv(wallN(R, f))));
export const atWall = (R, f) => { const n = wallN(R, f); return n < 3 && (R?.gxp?.[f] || 0) >= gxpCap(n); };
export const wallName = (f, n) => (n === 0 ? IG_WALL[f]?.n : IG_WALL2[n]?.n) || "벽";
 
export const toNext = (R, f) => { const lv = gLv(R, f); if (lv >= 10) return 0; const need = IG_G.lvXp[lv], x = R?.gxp?.[f] || 0; return Math.max(0, need - x); };
 
export const lowLv = (R, f) => Math.max(0, Math.min(gLv(R, f), IG_G.upTo) - 1);
 
export const rareN = (R, f) => Object.keys(R?.rare || {}).filter((id) => SPOT[id]?.rare && fieldOf(SPOT[id].rare.t) === f).length;

 
 
export const IG_G3 = {
   
  meme: { gap: [2, 3], life: [1, 3], mk: [1.6, 1.5, 1.3], cp: [1.15, 1.6, 2.0], late: { cons: -3, ctrv: 2 }, fMin: 500, scGap: 10 },  
  rumor: { lv: 5, acc: [0.7, 0.85], step: 0.05, dc: 10 },  
   
  trend: { mk: 1.2, from: 4, k: 0.12, cap: 1.44 },
   
  img: { n: 12, mid: 8, hard: 11, far: 1.5, rb: [15, 25, 35] },
};
if (typeof process !== "undefined" && process.env?.IGG3) { try { const o = JSON.parse(process.env.IGG3); for (const k of Object.keys(o)) IG_G3[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...IG_G3[k], ...o[k] } : o[k]; } catch (e) { console.warn("IGG3 읽기 실패", e.message); } }  
 
export const IG_MEME = [
  { id: "clap", n: "세 박자 손뼉 챌린지", fmt: "reels", f: ["fit", "daily", "kids"], tags: [], tw: "sense" },
  { id: "bite", n: "한 입만 먹방", fmt: null, f: ["food"], tags: ["food.mukbang", "food.old"], tw: "sense" },
  { id: "ootd3", n: "오늘의 착장 3초 변신", fmt: "reels", f: ["fashion"], tags: ["fashion.ootd"], tw: "sense" },
  { id: "payday", n: "월급날 가계부 공개", fmt: "info", f: ["career"], tags: ["career.money"], tw: "write" },
  { id: "pupface", n: "우리 집 강아지 표정 모음", fmt: null, f: ["pet"], tags: ["pet.oops", "pet.walk"], tw: "sense" },
  { id: "room", n: "원룸 전후 비교", fmt: null, f: ["space"], tags: ["space.diy", "space.housew"], tw: "sense" },
  { id: "sunset", n: "퇴근길 노을 한 장", fmt: "photo", f: ["daily", "travel"], tags: ["daily.commute", "travel.day"], tw: "sense" },
  { id: "window", n: "창가 자리 한 장", fmt: null, f: ["travel"], tags: ["travel.abroad", "travel.hotel"], tw: "write" },
];
export const MEME = Object.fromEntries(IG_MEME.map((m) => [m.id, m]));
 
export const NEAR = {
  daily: ["fit", "food", "space", "career", "travel", "pet", "fashion", "kids"],
  fit: ["food", "travel", "daily"], food: ["travel", "daily", "kids"], space: ["daily", "fashion"], career: ["daily"],
  travel: ["food", "fit", "pet", "daily"], pet: ["daily", "travel"], fashion: ["space", "travel", "daily"], kids: ["daily", "food", "travel"],
};
export const isNear = (a, b) => a === b || b === "daily" || !!NEAR[a]?.includes(b);
 
export const memeShare = (age) => { const M = IG_G3.meme, i = Math.max(0, Math.min(M.mk.length - 1, age)); return M.mk[i] / Math.sqrt(M.cp[i]); };
 
export const memeHit = (m, fk, topic, card) => !!m && (!!(card && m.tags.includes(card.k)) || (!!m.fmt && m.fmt === fk && m.f.includes(topic)));
 
export const trendShare = (a) => { const T = IG_G3.trend, cp = Math.min(T.cap, 1 + T.k * Math.max(0, a - T.from + 2)); return T.mk / Math.sqrt(cp); };
 
export function imgOf(R) { const L = (R?.im || []).slice(-IG_G3.img.n), c = {}; let f = null, n = 0; for (const x of L) if (x && x !== "x") { c[x] = (c[x] || 0) + 1; if (c[x] > n) { n = c[x]; f = x; } } return { f, n, st: n >= IG_G3.img.hard ? 2 : n >= IG_G3.img.mid ? 1 : 0 }; }
export const IMG_N = ["아직 여러 색", "굳는 중", "굳음"];

 
 
 
export const IG_G4 = {
  c3: 1.10, c2: 1.04,  
  find: 6,  
  noise: 0.5,  
  hintLv: 4,  
  botCb: 0,  
  meme: 1.2,  
};
if (typeof process !== "undefined" && process.env?.IGG4) { try { Object.assign(IG_G4, JSON.parse(process.env.IGG4)); } catch (e) { console.warn("IGG4 읽기 실패", e.message); } }  
export const IG_COMBOS = [
  ["c01", "노포 탐방기", "food.old", "vlog", "film"], ["c02", "한 입 리액션", "food.mukbang", "reels", "bmov"], ["c03", "오늘의 디저트", "food.dessert", "photo", "pastel"],
  ["c04", "직장인 점심 지도", "food.lunch", "info", "black"], ["c05", "오마카세 일기", "food.fine", "photo", "lux"], ["c06", "3분 레시피", "food.recipe", "reels", "pastel"],
  ["c07", "바디프로필 100일", "fit.bodyp", "photo", "black"], ["c08", "새벽 러닝 기록", "fit.run", "vlog", "film"], ["c09", "헬스장 빌런", "fit.gym", "reels", "bmov"], ["c10", "1분 홈트", "fit.homet", "info", "pastel"],
  ["c11", "퇴근 후 여행", "travel.day", "vlog", "film"], ["c12", "공항 꿀팁 카드", "travel.abroad", "info", "black"], ["c13", "호캉스 리뷰", "travel.hotel", "photo", "lux"], ["c14", "캠핑 망한 날", "travel.camp", "reels", "bmov"],
  ["c15", "랜선 집들이", "space.housew", "vlog", "pastel"], ["c16", "원룸 변신", "space.diy", "reels", "black"], ["c17", "빈티지 오브제", "space.vintage", "photo", "film"], ["c18", "전시 한 장 요약", "space.exhibit", "info", "black"],
  ["c19", "연봉 공개 썰", "career.move", "reels", "bmov"], ["c20", "사회초년생 가계부", "career.money", "info", "pastel"], ["c21", "데스크테리어", "career.desk", "photo", "black"], ["c22", "임장 브이로그", "career.estate", "vlog", "film"], ["c23", "스터디윗미", "career.study", "vlog", "pastel"],
  ["c24", "산책 일기", "pet.walk", "photo", "film"], ["c25", "사고뭉치 하이라이트", "pet.oops", "reels", "bmov"], ["c26", "반려 꿀팁 카드", "pet.treat", "info", "pastel"], ["c27", "고양이와 미니멀 라이프", "pet.cat", "vlog", "black"],
  ["c28", "오늘의 착장", "fashion.ootd", "photo", "black"], ["c29", "겟레디윗미", "fashion.makeup", "reels", "pastel"], ["c30", "성분 카드", "fashion.skin", "info", "lux"], ["c31", "빈티지 룩북", "fashion.vlook", "photo", "film"], ["c32", "하객룩 고민", "fashion.tpo", "reels", "lux"],
  ["c33", "퇴근길 브이로그", "daily.commute", "vlog", "film"], ["c34", "아무 말 대잔치", "daily.chat", "reels", "bmov"], ["c35", "기록하는 하루", "daily.diary", "photo", "pastel"],
  ["c36", "아이와 첫 여행", "kids.outing", "vlog", "film"], ["c37", "육아템 솔직 리뷰", "kids.kitem", "info", "pastel"], ["c38", "육퇴 1분", "kids.kday", "reels", "bmov"],
].map(([id, n, k, fmt, tone]) => ({ id, n, k, f: k.split(".")[0], fmt, tone }));
export const COMBO = Object.fromEntries(IG_COMBOS.map((c) => [c.id, c]));
 
export function comboOf(k, fmt, tone) { if (!k) return null; let best = null; for (const c of IG_COMBOS) { if (c.k !== k) continue; const n = 1 + (c.fmt === fmt) + (c.tone === tone); if (n >= 2 && (!best || n > best.n)) best = { c, n }; } return best; }
 
export function comboStars(topic, fmt, tone) { let b = 0; for (const c of IG_COMBOS) if (c.f === topic) b = Math.max(b, (c.fmt === fmt) + (c.tone === tone)); return b; }
export const STARS2 = (n) => "★".repeat(n) + "☆".repeat(2 - n);
export const comboKnown = (R, ng, id) => R?.cb?.[id] !== undefined || !!ng?.igCb?.includes?.(id);  

 
 
 
 
 
 
 
 
 
export const IG_LATE = {
  age: 120, lv: 7,  
  vol: 1.6, flop: { z: -1.28, cons: 20, fan: 5, gap: 3, wob: 4 },  
  start: { fp: 4, cons: 12, age: 5 },  
  born: { posts: 30 },  
  mk: { from: 0.4, grow: 36 }, cp: { at: [4, 8], k: 0.08, cap: 2 }, mul: { base: 0.8, k: 0.5 }, pay: 0.1, nmax: 16,  
  ago: { every: 5, fp: 2, fcap: 3000, fan: 5, real: 5, ap: 1, ctrv: 8, side: { fp: 1, fan: 3, cons: 3 }, mental: 5 },  
  bot: 1,  
};
if (typeof process !== "undefined" && process.env?.IGLATE) { try { const o = JSON.parse(process.env.IGLATE); for (const k of Object.keys(o)) IG_LATE[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...IG_LATE[k], ...o[k] } : o[k]; } catch (e) { console.warn("IGLATE 읽기 실패", e.message); } }  
 
 
export const ltInit = () => ({ t0: -1, f0: null, seen: 0, mx: null, mxN: 0, mn: 0, fl: -99, nq: 0, nf: null, ag: 0, agN: 0 });
 
export const nfNames = (ka, kb) => [`${tagName(ka)} ${tagName(kb)}`, `${tagName(kb)} ${tagName(ka)}`];
 
export const nfMarket = (a) => IG_LATE.mk.from + (1 - IG_LATE.mk.from) * Math.min(1, Math.max(0, a) / IG_LATE.mk.grow);
 
export const nfCopy = (nf, t) => (!nf || t < nf.cp ? 1 : Math.min(IG_LATE.cp.cap, 1 + IG_LATE.cp.k * (t - nf.cp + 1)));
 
export const nfMul = (nf, t) => (!nf ? 1 : IG_LATE.mul.base + IG_LATE.mul.k * nfMarket(t - nf.t) / Math.sqrt(nfCopy(nf, t)));
