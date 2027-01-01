 
 
 
 
import { WN_PLACE_L2, WN_PREP, WN_PREP_COACH, WN_WALLX } from "./wn_rpg2.js";  
export { WN_PREP, WN_PREP_COACH, WN_WALLX };
export const WN_PLACES = [
  { id: "office", n: "회사 · 오피스 상권", spot: "alley", g: ["hyun", "romance"], s: ["office", "officelove", "acct", "taxman", "law"], rare: ["chaebol", "startup"],
    L: ["점심 골목 김치찌개집. 옆 테이블 과장 둘이 감사팀 험담을 30분 했다. 받아 적느라 찌개가 식었다.", "엘리베이터에서 들은 한마디. \"그 둘, 사귄대.\" 누군지는 끝까지 안 나왔다. 상상은 공짜다."] },
  { id: "pub", n: "동네 포차", spot: "pub", g: ["murim", "sports"], s: ["revenge", "escort", "coach", "army", "retire"], rare: ["sect", "thug"],
    L: ["포차 아저씨가 소주잔을 내려놓았다. \"무협은 역시 복수지. 멸문당한 집안 막내가 돌아와야 맛이 나.\"", "옆자리 조기축구 감독님이 30년 전 결승전을 세 번째 다시 이야기했다. 세 번 다 결말이 조금씩 달랐다."] },
  { id: "gym", n: "헬스장", spot: "gym", g: ["hunter", "sports"], s: ["status", "tower", "coach", "agency", "genius"], rare: ["dungeon", "survive"],
    L: ["러닝머신 화면에 뜬 숫자를 보다가 상태창이 떠올랐다. 근력 12, 체력 9, 의지 3.", "PT 선생님이 회원들을 등급으로 나눠 부른다. \"이분은 C급, 저분은 아직 F급.\" 귀가 번쩍 뜨였다."] },
  { id: "gallery", n: "전시관", spot: "gallery", g: ["sageuk", "althis", "sf"], s: ["palace", "time", "space", "saint", "knight"], rare: ["mecha", "dragon"],
    L: ["궁중 유물전. 상궁이 쓰던 빗 하나 앞에 20분을 서 있었다. 이 빗의 주인은 누구 편이었을까.", "우주 탐사 특별전. 300년 뒤 함장의 출근길을 상상하다 도슨트 설명을 놓쳤다."] },
  { id: "univ", n: "대학가 · 정문 앞", spot: "gate", g: ["romance", "fan"], s: ["campus", "academy", "genius", "triangle"], rare: ["isekai", "demon"],
    L: ["개강 첫 주 정문 앞. 복학생 하나가 신입생 둘 사이에서 길을 잃었다. 삼각형이 보였다.", "도서관 앞 벤치에서 \"걔 천재래\" 소리를 들었다. 천재는 늘 남의 과에 있다."] },
  { id: "study", n: "스터디카페", spot: "library", g: ["hyun", "regress"], s: ["civil", "loop", "academy", "bookin"], rare: ["npc", "writer"],
    L: ["옆자리 수험생 책상에 '7수' 포스트잇. 같은 하루를 일곱 번 산 사람의 얼굴이다.", "공무원 문제집 사이에 웹소설 표지가 끼어 있었다. 쉬는 시간 10분, 다들 다른 세계로 간다."] },
  { id: "kids", n: "키즈카페 · 아파트 단지", spot: "kids", g: ["heal", "horror"], s: ["baby", "rules", "ghost", "shop"], rare: ["zombie", "healer"],
    L: ["키즈카페 벽에 '이용 수칙 7가지'. 여섯 번째 줄을 읽다가 등골이 서늘해졌다. 괴담이 따로 없다.", "단지 놀이터 벤치. 초보 아빠 둘이 분유 온도로 20분을 토론했다. 진지했다."] },
  { id: "parents", n: "본가", spot: "parents", g: ["sageuk", "regress"], s: ["fortune", "medic", "farm", "loop"], rare: ["time", "butler"],
    L: ["할머니가 옛날 점쟁이 이야기를 꺼냈다. 동네에 용한 사람이 있었는데, 딱 한 번 틀렸다고.", "다락방에서 10년 전 일기를 찾았다. 그때로 돌아가면 뭘 바꿀까. 메모장이 바빠졌다."] },
  { id: "rooftop", n: "루프탑 바", spot: "rooftop", g: ["rofan", "romance"], s: ["chaebol", "contract", "regret", "obsess"], rare: ["duke", "villainess"],
    L: ["옆 테이블 정장 차림이 와인 리스트를 덮었다. \"제일 비싼 걸로.\" 재벌 3세 1화 첫 장면이 그려졌다.", "이별하는 연인 옆자리. 남자가 뒤늦게 붙잡았다. 후회남은 언제나 한 화 늦다."] },
  { id: "popup", n: "팝업 거리 · 성숲길", spot: "popup", g: ["romance", "hyun"], s: ["idol", "actor", "stream", "pd"], rare: ["manager", "star"],
    L: ["팝업 오픈 줄 맨 앞에 새벽부터 선 팬들. 무대 뒤 7년 차의 하루가 궁금해졌다.", "길거리 라이브 방송 진행자가 시청자 수 3을 보고도 웃었다. 하꼬 방송인 1화가 보였다."] },
  { id: "realty", n: "부동산 · 신도시", spot: "realty", g: ["hyun", "apoc"], s: ["landlord", "lotto", "stock", "survive"], rare: ["zombie", "domain"],
    L: ["부동산 사장님이 건물주 이야기를 하다 말고 창밖을 봤다. \"세상 망해도 건물은 남아.\" 정말 그럴까.", "신도시 공터를 걷다가 대피소 표지판을 봤다. 멸망 3일 차에 이 동네는 어떻게 될까."] },
  { id: "chat", n: "온라인 · 오픈채팅", spot: "chat", g: ["game", "horror", "bl"], s: ["vr", "gamer", "rules", "gacha"], rare: ["omega", "npc"],
    L: ["괴담 제보 오픈채팅방에 새 글. \"밤 12시에 엘리베이터 13층을 누르면…\" 읽음 숫자가 빠르게 줄었다.", "게임 길드 단톡방에서 밤새 뽑기 인증이 올라왔다. 다들 SSS급 하나에 인생을 걸었다."] },
  { id: "app", n: "소개팅 앱", spot: "app", g: ["romance", "bl", "gl"], s: ["fake", "divorce", "enemies", "triangle"], rare: ["omega", "salvation"],
    L: ["프로필 소개에 '진지한 만남만'이 세 번 적힌 사람. 그 사람에게도 사연이 있을 것이다.", "앱 후기 게시판. 소개팅 상대가 알고 보니 원수였다는 글에 공감이 800개 달렸다."] },
  { id: "market", n: "크멍·숨꼬", spot: "market", g: ["fan", "game"], s: ["merchant", "domain", "gacha", "smith"], rare: ["tamer", "guild"],
    L: ["재능 마켓 상위 판매자 목록을 한 시간 읽었다. 다들 작은 영지의 영주처럼 장사를 한다.", "수공예 대장장이 판매자 후기. \"망치 소리가 들리는 칼이에요.\" 문장이 좋아서 베껴 적었다."] },
  { id: "cowork", n: "공유오피스", spot: "cowork", g: ["hyun", "sf"], s: ["startup", "mecha", "agent", "manager"], rare: ["space", "genius"],
    L: ["공유오피스 회의실 유리벽 너머, 대표 셋이 같은 화이트보드를 썼다 지웠다. 창업물 회의 장면 그대로다.", "로봇 스타트업 시연회. 팔 하나가 커피를 쏟았다. 다들 박수를 쳤다."] },
  { id: "cafe", n: "동네 카페", spot: "cafe", g: ["heal", "gl"], s: ["cafe", "writer", "chef", "shop"], rare: ["retire", "salvation"],
    L: ["단골 카페 사장님이 마감하며 의자를 올렸다. 사건은 없었다. 그게 이 동네의 사건이다.", "창가 자리 두 사람이 3년째 같은 시간에 온다고 한다. 둘은 아직 말을 안 텄다."] },
  { id: "center", n: "커리어센터 강의장", spot: "center", g: ["regress", "hyun"], s: ["mentor", "office", "genius", "civil"], rare: ["exile", "healer"],
    L: ["취업 특강 질문 시간. \"신입으로 돌아가면 뭘 하시겠어요?\" 강사가 한참 웃다가 진지하게 답했다.", "강의장 맨 뒷줄에서 스승과 제자 이야기를 들었다. 10년 뒤 둘은 경쟁사에 있었다."] },
  { id: "night", n: "밤의 우리 동네", spot: "home", g: ["horror", "thriller"], s: ["detective", "rules", "ghost", "survive"], rare: ["necro", "assassin"],
    L: ["새벽 2시 편의점. 아르바이트생이 인수인계 노트를 덮으며 말했다. \"7번은 꼭 지키세요.\"", "마지막 버스에서 내린 사람이 셋. 골목 끝에서 둘이 되었다. 추리 1화 첫 문장이 정해졌다."] },
];
for (const p of WN_PLACES) p.L.push(...(WN_PLACE_L2[p.id] || []));  
export const PLACE = Object.fromEntries(WN_PLACES.map((p) => [p.id, p]));

 
export const WN_COMBOS = [
  ["c01", "회귀 복수극", "regress", "revenge", "brain"], ["c02", "계약 악녀", "rofan", "contract", "villain"], ["c03", "멸문 재건기", "murim", "sect", "grow"],
  ["c04", "규칙 괴담", "horror", "rules", "normal"], ["c05", "회사 착각물", "hyun", "office", "mis"], ["c06", "재벌집 회귀", "regress", "chaebol", "munch"],
  ["c07", "헌터 사무소 9급", "hunter", "agency", "normal"], ["c08", "변경 영지 경영기", "fan", "domain", "brain"], ["c09", "만렙 뉴비", "game", "vr", "munch"],
  ["c10", "사내 비밀 연애", "romance", "officelove", "normal"], ["c11", "데뷔조의 밤", "bl", "idol", "grow"], ["c12", "궁중 책사", "sageuk", "palace", "brain"],
  ["c13", "안락의자 탐정", "thriller", "detective", "brain"], ["c14", "골목 카페 일지", "heal", "cafe", "normal"], ["c15", "꼴찌 팀 감독", "sports", "coach", "grow"],
  ["c16", "조선 회계 개혁", "althis", "acct", "brain"], ["c17", "멸망한 세상의 건물주", "apoc", "landlord", "mis"], ["c18", "함장은 정시 퇴근", "sf", "space", "normal"],
  ["c19", "여의도 개미 신화", "hyun", "stock", "grow"], ["c20", "로또 1등은 출근한다", "hyun", "lotto", "normal"], ["c21", "북부 대공가 하녀 일지", "rofan", "duke", "extra"],
  ["c22", "성녀는 은퇴하고 싶다", "rofan", "saint", "normal"], ["c23", "천하제일 표국", "murim", "escort", "munch"], ["c24", "마교 삼류 빙의기", "murim", "thug", "villain"],
  ["c25", "추방당한 짐꾼의 귀환", "fan", "exile", "grow"], ["c26", "던전 앞 대장간", "hunter", "smith", "normal"], ["c27", "가짜 애인 착각 소동", "romance", "fake", "mis"],
  ["c28", "재벌 3세 비서실 일지", "romance", "chaebol", "extra"], ["c29", "원수와 한 작업실", "bl", "enemies", "normal"], ["c30", "심야 카페 마감 조", "gl", "cafe", "normal"],
  ["c31", "편집부의 두 사람", "gl", "writer", "grow"], ["c32", "뽑기만 하면 SSS", "game", "gacha", "mis"], ["c33", "한양 제일 점술가", "sageuk", "fortune", "normal"],
  ["c34", "참가자 13번의 기록", "thriller", "survive", "extra"], ["c35", "퇴사하고 귀농 일지", "heal", "farm", "grow"], ["c36", "새벽 편의점 인수인계", "horror", "ghost", "mis"],
  ["c37", "천재 유격수 성장기", "sports", "genius", "grow"], ["c38", "견습 파일럿", "sf", "mecha", "grow"], ["c39", "고려 무역왕", "althis", "merchant", "brain"],
  ["c40", "대피소 총무", "apoc", "survive", "normal"],
].map(([id, n, g, sub, pro]) => ({ id, n, g, sub, pro }));
export const COMBO = Object.fromEntries(WN_COMBOS.map((c) => [c.id, c]));
 
export function comboMatch(g, sub, pro) {
  let best = null;
  for (const c of WN_COMBOS) { const n = (c.g === g) + (c.sub === sub) + (c.pro === pro); if (n >= 2 && (!best || n > best.n)) best = { c, n }; if (best?.n === 3) break; }
  return best;
}

 
export const WN_RPG = {
  need: 14, noteMax: 12,  
  scout: { perMonth: 2, sub2: 0.4, rareFrom: 2, rareP: 0.35, gxp: 6 },  
  star: { p3: [0.06, 0.28], p2: [0.34, 0.24] },  
  starPt: [0, 0, 3, 6],  
  fitHalf: 0.5, combo3: 10, combo2: 4,  
  trial: { flop: 46, sprout: 62, fame: 1, gxp: 20, boost: 10, boostLim: [-3, 5] },  
  fame: { ep: 0.22, fanDiv: 50, fanMax: 2.5, buzz: 0.03, contest: 3, scout: 0.3, max: 100 },  
  tier: [[40, 1], [20, 0.75], [0, 0.5]],  
  sprout: 40, mgmt: { fame: 40, fans: 200, gap: 2 },  
  gate: { pitch: [[40, 1], [20, 0.35], [0, 0]], contest: [[40, 1], [20, 0.6], [0, 0.3]], early: 0.25 },  
  combo20: 20,  
  hint: { lv: 4, meet: 3 },  
};
export const tierOf = (L, v) => (L.find(([t]) => v >= t) || L[L.length - 1])[1];
export const FAME_N = (f) => (f >= 40 ? "이름이 돈다" : f >= 20 ? "아는 사람만 안다" : "무명");
export const STAR = (n) => "★".repeat(Math.max(1, Math.min(3, n || 1))) + "☆".repeat(3 - Math.max(1, Math.min(3, n || 1)));
 
 
 
export const rpgInit = () => ({ v: 5, tr: { c1: null, c2: null, got: {}, sp: 0 }, ttl: {}, ttlOn: null, tc: { bU: 0, bD: 0 }, mn: {}, lt: ltInit(), pz: {}, cbH: {}, cbL: {}, mtN: 0, bm: null, bmN: null, bmL: null, bmC: 0, wl: {}, im: [], rd: { t: -1, n: 0 }, vd: { t: -1, n: 0 }, mt: -1, pt: 0, wf: 0, jY: 0, made: 0, lost: 0, tries: 0, seq: 0, bag: { g: {}, s: {} }, life: {}, note: [], spot: {}, rare: {}, scN: 0, scT: -1, fame: 0, sprout: null, c1: null, gxp: {}, combos: {}, sel: null });

 
 
export const WN_G = {
  lvXp: [0, 30, 80, 150, 300, 520, 820, 1250, 1800, 2500],  
  lvN: ["입문", "습작", "연재", "숙련", "인기", "노련", "장인", "명장", "거장", "대가"],
  wallAt: [3, 6, 9],  
  xp: { ep: 1, fin: 60, lost: 20, read: 8, video: 2, meet: 12, wall: 40 },  
  per: { read: 2, video: 2, meet: 1 },  
  plan: 1, star: 0.03, upTo: 3,  
  rumorLv: 5, rumor: 0.85,  
  lv6: { ret: 0.15 },  
  lv7: { fans: 0.15, flop: 0.10 },  
  lv8: { keep: 0.10 },  
  lv9: { tail: 0.15 },  
  judge: 50,  
  wall: { dc: [50, 38], tier: 10, re: 3 },  
  bot: { place: 0.6, sprout: 1.5, lv: 0.35, img: 0.5 },  
  img: { fans: [0.15, 0.30], other: 0.7, flop: [0.10, 0.25], rest: 24 },  
};
 
if (typeof process !== "undefined" && process.env?.WNG) { const o = JSON.parse(process.env.WNG); for (const k of Object.keys(o)) WN_G[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...WN_G[k], ...o[k] } : o[k]; }
 
export const WN_WALL = {
  hyun: { n: "사이다의 고비", rel: "동기와 술자리", ex: "office", exN: "회사에서 억울한 일", rd: "직장 드라마", x: "주인공이 통쾌하게 이기는 화를 세 번 썼다. 세 번 다 독자 댓글이 같았다. \"사이다가 미지근함.\" 이기는 장면만 쓰고, 왜 이기고 싶은지는 안 썼다.", ok: "억울했던 날을 떠올리며 1화부터 다시 읽었다. 이기는 장면보다 참는 장면을 한 화 더 넣었다. 그다음 화 댓글창이 터졌다." },
  rofan: { n: "감정선의 고비", rel: "썸·연애", ex: "rooftop", exN: "루프탑 바", rd: "로판 베스트 3권", x: "남주가 고백하는 화. 대사는 완벽한데 독자 반응이 없다. \"감정선 어디 감?\" 둘이 왜 서로를 보게 됐는지, 그 사이가 비어 있었다.", ok: "고백을 두 화 미뤘다. 대신 눈이 마주치고 피하는 장면을 넣었다. \"아 미쳤다\" 댓글이 처음 달렸다." },
  murim: { n: "초식의 고비", rel: "포차 아저씨 영웅담", ex: "gym", exN: "헬스장·운동", rd: "무협 고전", x: "결투 장면이 여섯 화째 같은 문장으로 돈다. 검이 번쩍이고 상대가 쓰러진다. \"초식 이름만 바뀌고 다 똑같음.\" 몸이 움직이는 게 안 보인다.", ok: "운동하다 다리가 풀린 순간을 그대로 옮겼다. 검을 쥔 손이 땀에 미끄러지는 한 줄. 결투 화 조회수가 두 배가 됐다." },
  fan: { n: "세계관의 고비", rel: "보드게임 모임", ex: "gallery", exN: "전시관", rd: "신화·역사책", x: "설정 노트가 원고보다 길어졌다. 왕국이 셋, 신이 일곱. 독자는 1화에서 떠난다. \"설정 설명만 3화째.\"", ok: "설정의 절반을 서랍에 넣었다. 주인공이 처음 보는 것만 독자도 처음 보게 했다. 3화 이탈이 반으로 줄었다." },
  regress: { n: "반복의 고비", rel: "동창 모임", ex: "parents", exN: "본가에서 옛 일기", rd: "회빙환 정주행", x: "회귀한 주인공이 하는 일이 전 생과 똑같다. 미래를 아는데 긴장이 없다. \"어차피 다 아는 거 아님?\"", ok: "옛 일기 속 내가 몰랐던 것 하나를 주인공에게도 모르게 했다. 아는 미래가 하나씩 어긋나기 시작했다. 독자가 다시 붙었다." },
  hunter: { n: "등급표의 고비", rel: "게임하는 친구", ex: "gym", exN: "헬스장", rd: "게임 방송", x: "S급, A급, F급. 등급표가 세 장이다. 그런데 누가 왜 센지는 숫자로만 보인다. \"등급 인플레 심함.\"", ok: "등급표를 한 장으로 줄이고, F급이 S급을 이기는 장면 하나에 이유를 붙였다. 랭킹이 처음 올랐다." },
  romance: { n: "남주 직함의 고비", rel: "소개팅", ex: "office", exN: "사내 연애 소문", rd: "로맨틱 코미디", x: "본부장, 대표, 재벌 3세. 직함은 화려한데 남주가 다 같은 사람이다. \"남주 매력이 직함뿐.\"", ok: "직함을 떼고 그 사람의 말버릇 하나를 정했다. 그 말버릇이 나오는 화마다 댓글이 따라붙었다." },
  bl: { n: "취향의 고비", rel: "장르 팬 오픈채팅", ex: "cowork", exN: "작업실 야근", rd: "장르 정주행", x: "독자가 원하는 장면을 안다고 생각했다. 그런데 선작이 빠진다. \"캐해 이상함.\" 이 장르 독자는 한 줄로 안다.", ok: "팬 채팅방에서 한 달 동안 듣기만 했다. 두 사람의 거리를 한 뼘 다시 쟀다. 하차했던 독자가 돌아왔다." },
  gl: { n: "끈끈함의 고비", rel: "오랜 친구", ex: "cafe", exN: "동네 카페 단골", rd: "장르 정주행", x: "둘이 사이좋은 장면이 이어지는데 아무 일도 일어나지 않는다. \"그래서 둘이 뭔데?\" 끈끈함이 아니라 밋밋함이었다.", ok: "오래 알던 친구와 크게 다퉜던 날을 꺼냈다. 둘 사이에 처음으로 말 못 할 것이 생겼다. 댓글이 길어졌다." },
  game: { n: "숫자 밸런스의 고비", rel: "게임 만드는 친구", ex: "chat", exN: "랭킹전 직접", rd: "게임 방송", x: "주인공 공격력이 50화 만에 999만이 됐다. 더 올릴 데가 없다. \"숫자가 무의미함.\"", ok: "랭킹전을 직접 돌며 숫자보다 판단이 이기는 순간을 찾았다. 수치를 반으로 줄이고 수 싸움을 넣었다." },
  sageuk: { n: "고증의 고비", rel: "본가 할머니", ex: "gallery", exN: "전시관", rd: "실록·민속책", x: "\"그 시대에 그런 말 안 씀.\" 고증 댓글이 본문보다 길다. 쓰는 손이 굳었다.", ok: "할머니 옛날이야기와 유물 설명을 한 문장씩 빌렸다. 고증 댓글이 칭찬으로 바뀌었다." },
  thriller: { n: "복선의 고비", rel: "추리 동호회", ex: "night", exN: "밤의 우리 동네", rd: "범죄 다큐", x: "범인을 맞히는 댓글이 12화에 달렸다. 정답이었다. 복선을 너무 친절하게 깔았다.", ok: "동호회 사람들에게 원고를 보여 주고 범인을 못 맞힐 때까지 고쳤다. 반전 화 댓글이 \"소름\"으로 찼다." },
  heal: { n: "사건 없는 사건의 고비", rel: "가족", ex: "cafe", exN: "동네 카페·여행", rd: "에세이", x: "아무 일도 없는 하루를 쓰려고 했는데 정말 아무것도 없다. \"지루해서 하차.\"", ok: "가족과 밥 먹다 생긴 작은 서운함 하나를 넣었다. 큰일은 없는데 마음이 움직였다. 정주행 댓글이 늘었다." },
  horror: { n: "공포 리듬의 고비", rel: "괴담방 사람들", ex: "kids", exN: "아파트 단지 밤 산책", rd: "심야 괴담 방송", x: "무서운 장면을 계속 이어 붙였더니 아무도 안 무서워한다. \"이제 익숙함.\"", ok: "밤 산책길 가로등 하나가 꺼진 순간을 기억했다. 무서운 장면 사이에 아무 일도 없는 세 줄을 넣었다. 댓글이 \"불 켜고 읽음\"이 됐다." },
  sports: { n: "경기 묘사의 고비", rel: "코치·취미 모임", ex: "gym", exN: "직관·러닝", rd: "경기 하이라이트", x: "경기 장면이 결과 보고서처럼 읽힌다. 몇 대 몇, 누가 골. \"경기 장면 스킵함.\"", ok: "러닝 마지막 1km의 숨을 그대로 옮겼다. 골 장면보다 그 앞 3초를 길게 썼다. 결승 화 결제가 터졌다." },
  sf: { n: "과학 고증의 고비", rel: "공대 친구", ex: "cowork", exN: "공유오피스", rd: "과학 채널", x: "\"그 속도면 사람 다 죽음.\" 과학 댓글 하나에 세계가 무너졌다.", ok: "공대 친구가 화이트보드에 계산을 해 줬다. 설정 하나를 버리고 대신 그럴듯한 불편함 하나를 얻었다." },
  althis: { n: "자료 조사의 고비", rel: "사학과 나온 친구", ex: "gallery", exN: "전시관", rd: "역사서 다섯 권", x: "자료 조사가 원고를 잡아먹었다. 한 화에 각주가 열두 개. \"논문 읽는 줄.\"", ok: "조사한 것의 열에 아홉을 버리고, 하나만 장면으로 보여 줬다. 댓글창이 사학과 세미나에서 응원 게시판이 됐다." },
  apoc: { n: "생존 디테일의 고비", rel: "캠핑 동호회", ex: "realty", exN: "신도시 대피소 답사", rd: "재난 다큐", x: "세상이 망했는데 주인공이 너무 편하다. 물도 전기도 있다. \"생존물 맞음?\"", ok: "대피소를 직접 걸어 보고, 물 한 병의 무게를 적었다. 사재기 장면보다 나눠 마시는 장면이 더 팔렸다." },
};
 
export const WN_MEETX = {
  hyun: "합평을 마치고 동기와 술을 마셨다. 두 시간 동안 윗사람 흉을 들었다. 그중 세 줄을 메모장에 옮겼다.",
  rofan: "합평에 썸 타는 작가가 한 명 왔다. 답장 한 줄에 세 시간을 고민했다고 한다. 그 세 시간을 통째로 적어 왔다.",
  murim: "합평을 마치고 들어간 포차에서 옆자리 아저씨가 젊을 때 싸운 이야기를 했다. 말할 때마다 상대가 세 명씩 늘었다. 그대로 받아 적었다.",
  fan: "합평을 하러 갔는데 보드게임 판이 벌어져 있었다. 규칙서 서른 쪽은 아무도 안 읽었다. 다들 첫 판에서 배웠다. 1화도 그래야 한다고 적었다.",
  regress: "합평 날이 동창 모임 날과 겹쳐 둘 다 들렀다. '그때로 돌아가면'으로 시작하는 말이 여섯 번 나왔다. 다 적어 왔다.",
  hunter: "합평을 마치고 게임하는 친구를 만났다. 몬스터 하나 잡으려고 마흔 번을 죽었다고 했다. 마흔 번째 이야기를 메모장에 옮겼다.",
  romance: "합평에서 소개팅 망한 이야기가 한 바퀴 돌았다. 제일 조용하던 사람 것이 제일 셌다. 남주 대사로 한 줄 빌려 왔다.",
  bl: "합평에서 만난 작가가 장르 팬 오픈채팅에 불러 줬다. 읽기만 했는데 알림이 삼백 개였다. 왜 이 둘이어야 하는지를 적어 왔다.",
  gl: "합평을 마치고 오랜 친구를 불러냈다. 스무 살 때 섭섭했던 일을 이제야 들었다. 메모장에 적다가 잠깐 멈췄다.",
  game: "합평에 게임 만드는 사람이 왔다. 공격력 숫자 하나 때문에 이틀을 회의했다고 한다. 숫자보다 그 이틀이 재밌어서 적어 뒀다.",
  sageuk: "합평에서 사극 말투를 지적받았다. 본가 할머니께 전화해 옛날 말을 여쭤봤다. 통화가 한 시간을 넘겼고 메모가 두 쪽이 됐다.",
  thriller: "합평 자리에 추리 동호회 사람들이 섞여 앉았다. 내 원고를 세 쪽 읽고 범인을 맞혔다. 어디서 들켰는지 받아 적었다.",
  heal: "합평에서 돌아와 가족에게 전화를 걸었다. 별일 아닌 걸로 삐쳤다가 별일 아닌 걸로 풀렸다. 그 순서를 그대로 적었다.",
  horror: "합평이 끝나고 괴담방 사람들과 남았다. 다들 작게 말하는데 에어컨 꺼지는 소리가 제일 무서웠다. 조용한 데를 넣으라고 적었다.",
  sports: "합평에 운동 코치가 한 명 왔다. 이긴 경기보다 진 경기 이야기를 오래 했다. 지던 순간의 발 모양까지 받아 적었다.",
  sf: "합평을 마치고 공대 나온 친구에게 설정을 보여 줬다. 왜 안 되는지를 냅킨 세 장에 써 줬다. 한 장은 버리고 두 장은 챙겨 왔다.",
  althis: "합평을 마치고 사학과 나온 친구를 만났다. \"그건 그렇게 안 됐을걸?\" 하더니 왜 안 됐는지 한참 말했다. 들은 대로 메모장에 옮겼다.",
  apoc: "합평에 캠핑 동호회 사람이 왔다. 물 떨어진 캠핑장에서 하룻밤 버틴 이야기를 했다. 내 주인공보다 잘 버텨서 그대로 적었다.",
};
 
export const WN_WALL2 = [
  null,
  { n: "독자 기대의 고비", x: "{G} 신작 공지에 댓글이 먼저 달렸다. \"전작만큼만 해 주세요.\" 그 한 줄이 원고 창을 막는다. 전작을 넘어야 한다는 생각에 1화를 아홉 번 지웠다.", ok: "전작을 닮지 않기로 했다. 독자가 기대하는 것 하나만 남기고 나머지는 새로 짰다. \"이번 거 더 좋은데?\" 첫 댓글이었다." },
  { n: "대가의 고비", x: "{G} 장르로 완결을 세 질 냈다. 정산서는 꾸준한데 댓글은 '믿고 봄' 한 줄씩이다. 요즘 원고는 1화를 쓰기도 전에 마지막 화가 보인다. 기획 회의 끝에 담당 편집자가 물었다. \"작가님, 다음 작품은 누구 보라고 쓰세요?\"", ok: "대답하려고 처음 {G} 소설을 읽던 해에 쓴 습작 파일을 열었다. 서툰데 뜨거웠다. 그 온도로 1화를 다시 썼다. 편집자가 전화를 걸어왔다. \"작가님, 이거 뭐예요.\"" },  
];
export const gLvRaw = (x) => { const L = WN_G.lvXp; let n = 0; for (let i = 0; i < L.length; i++) if ((x || 0) >= L[i]) n = i + 1; return n; };
export const wallN = (R, g) => R?.wl?.[g]?.n || 0;
export const capLv = (n) => (n >= 3 ? 10 : WN_G.wallAt[n]);  
export const gxpCap = (n) => (n >= 3 ? Infinity : WN_G.lvXp[WN_G.wallAt[n]]);  
export const gLv = (R, g) => Math.max(1, Math.min(gLvRaw(R?.gxp?.[g] || 0), capLv(wallN(R, g))));
export const atWall = (R, g) => { const n = wallN(R, g); return n < 3 && (R?.gxp?.[g] || 0) >= gxpCap(n); };
export const maxLv = (R) => Object.keys(R?.gxp || {}).reduce((a, g) => Math.max(a, gLv(R, g)), 1);
export const wallName = (g, n) => (n === 0 ? WN_WALL[g]?.n : WN_WALL2[n]?.n) || "고비";
 
export const comboKnown = (R, ng, id) => R?.combos?.[id] !== undefined || !!ng?.wnCb?.includes?.(id);  
 
export function hintStep(R, ng, g) {
  if (!R) return null; R.cbH = R.cbH || {};
  const L = WN_COMBOS.filter((c) => c.g === g && !comboKnown(R, ng, c.id));
  const a = L.find((c) => R.cbH[c.id] === 1); if (a) { R.cbH[a.id] = 2; return { c: a, n: 2 }; }
  const b = L.find((c) => !R.cbH[c.id]); if (b) { R.cbH[b.id] = 1; return { c: b, n: 1 }; }
  return null;
}
 
export function hintFit(R, ng, g, sub, pro) {
  let best = 0; for (const c of WN_COMBOS) { const h = R?.cbH?.[c.id]; if (!h || comboKnown(R, ng, c.id) || c.g !== g || c.sub !== sub) continue; best = Math.max(best, h >= 2 ? (c.pro === pro ? 3 : 0) : 2); }
  return best;
}
 
 
 
export const WN_MK = { boom: ["rofan", "regress", "hunter", "game", "apoc"], gap: [3, 6], len: 12,
  mk: [1, 1.5, 1.5, 1.5, 1.5, 1.45, 1.4, 1.3, 1.2, 1.1, 1, 0.95, 0.9], cp: [1, 1.1, 1.3, 1.6, 1.9, 2.2, 2.4, 2.5, 2.5, 2.4, 2.2, 2, 1.8], lim: [0.8, 1.45],
  bot: 6 };  
if (typeof process !== "undefined" && process.env?.WNMK) Object.assign(WN_MK, JSON.parse(process.env.WNMK));  
export const boomMul = (m) => { const M = WN_MK, i = Math.max(0, Math.min(M.mk.length - 1, m)); return Math.round(Math.max(M.lim[0], Math.min(M.lim[1], M.mk[i] / Math.sqrt(M.cp[i]))) * 100) / 100; };
export const boomOf = (R, t, g) => (R?.bm && R.bm.g === g ? { m: t - R.bm.t0, x: boomMul(t - R.bm.t0) } : null);  
export const boomWord = (m) => (m <= 3 ? "막 뜨는 중이에요. 독자가 몰려요" : m <= 5 ? "따라 쓰는 작품이 부쩍 늘었어요" : "끝물이에요. 비슷한 작품이 너무 많아요");

 
 
 
import { WN_LATE_X } from "./wn_rpg2.js";
export { WN_LATE_X };
export const WN_LATE = {
  age: 120, lv: 7, lv2: 5,  
  vol: 1.8, fit: { base: 12, per: 1, cap: 6 },  
  hit: 1.6,  
  xp: [0.6, 1],  
  born: { fans: 0.2, pay: 0.1, max: 3, nmax: 12 },  
  bot: 0.5,  
};
if (typeof process !== "undefined" && process.env?.WNLATE) { const o = JSON.parse(process.env.WNLATE); for (const k of Object.keys(o)) WN_LATE[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...WN_LATE[k], ...o[k] } : o[k]; }  
 
export const ltInit = () => ({ seen: 0, n: 0, hit: 0, flop: 0, nf: [] });
export const pairKey = (a, b) => [a, b].sort().join("+");
 
export const WN_MIXN = { hyun: ["현대", "현판"], rofan: ["로판", "로맨스판타지"], murim: ["무림", "무협"], fan: ["검과 마법", "판타지"], regress: ["회귀", "회귀물"], hunter: ["헌터", "헌터물"], romance: ["연애", "로맨스"], bl: ["BL", "BL"], gl: ["GL", "GL"],
  game: ["게임", "겜판"], sageuk: ["궁중", "사극"], thriller: ["추리", "스릴러"], heal: ["힐링", "일상물"], horror: ["괴담", "호러"], sports: ["경기장", "스포츠물"], sf: ["우주", "SF"], althis: ["대역", "대체역사"], apoc: ["멸망", "아포칼립스"] };
const MIX_OLD = { "현대 로맨스": "월급 로맨스", "현대 판타지": "사무실 판타지", "게임 판타지": "로그인 판타지" };  
export const mixNames = (a, b) => { const A = WN_MIXN[a], B = WN_MIXN[b]; return A && B ? [`${A[0]} ${B[1]}`, `${B[0]} ${A[1]}`, `${A[0]}·${B[0]} 퓨전`].map((n) => MIX_OLD[n] || n) : []; };

 
 
export const WN_MN = { g: ["gl", "sageuk", "thriller", "horror", "sports", "sf", "althis"], cap: 1.25, len: 24 };
if (typeof process !== "undefined" && process.env?.WNMN) Object.assign(WN_MN, JSON.parse(process.env.WNMN));  
