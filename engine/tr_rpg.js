 
 
 
 
import { hashStr } from "./rng.js";
export const TR_RPG_ON = !((typeof process !== "undefined" && process.env?.TR_RPG === "0") || (typeof location !== "undefined" && /-trrpgoff/.test(location.hash || "")));  


export const TR_OPEN = { age: 35, gap: 24, max: 40, ptMon: 12, now: typeof process !== "undefined" && process.env?.TR_OPEN0 === "1" };

 
 
 
 
export const TOPICS = {
  love: { n: "연애", kind: "st", lead: 1.05, unit: 0.95, dr: 1.15, b: 0.22, leg: "love", tags: ["썸", "고백 타이밍", "소개팅", "권태기", "결혼 고민"] },
  reunion: { n: "재회", kind: "mi", lead: 0.9, unit: 1.1, dr: 1.3, b: 0.12, leg: "love", tags: ["상대 속마음", "연락 올까", "이별 이유", "재회 타이밍", "새 사람 생겼나"] },
  career: { n: "진로·이직", kind: "tr", lead: 0.9, unit: 1.25, dr: 1.0, b: 0.16, leg: "career", tags: ["이직 타이밍", "면접 결과", "퇴사 고민", "진로 전환", "연봉 협상"] },
  money: { n: "금전·사업", kind: "tr", lead: 0.85, unit: 1.3, dr: 1.05, b: 0.11, leg: "money", tags: ["부업", "가게 계약", "동업", "이사·집", "!빌려준 돈"] },
  rel: { n: "인간관계", kind: "st", lead: 0.95, unit: 0.95, dr: 1.05, b: 0.15, leg: "love", tags: ["직장 상사", "친구 손절", "가족 갈등", "명절", "!소송"] },
  exam: { n: "시험·학업", kind: "tr", lead: 0.7, unit: 1.0, dr: 0.9, b: 0.1, leg: "career", tags: ["수능", "자격증", "공무원 시험", "편입·유학", "합격 발표"] },
  mind: { n: "마음", kind: "mi", lead: 0.8, unit: 1.1, dr: 1.2, b: 0.14, leg: "love", tags: ["번아웃", "불안", "자존감", "올해의 나", "!건강 걱정"] },
};
export const TOPIC_KEYS = Object.keys(TOPICS);
export const topicN = (k) => TOPICS[k]?.n || "";
export const KIND_N = { st: "꾸준형", tr: "철따라형", mi: "틈새형" };
export const TAG_N = TOPIC_KEYS.reduce((a, k) => a + TOPICS[k].tags.length, 0);  
export const TABOO = TOPIC_KEYS.flatMap((k) => TOPICS[k].tags.filter((t) => t[0] === "!").map((t) => t.slice(1)));  
export const tagN = (t) => (t[0] === "!" ? t.slice(1) : t);
 
export const LEG_TOPIC = { love: "love", career: "career", money: "money" };

 
 
export const TYPES = {
  first: { n: "첫 손님", b: 0.4, sp: "three", d: "한 번 와 보는 손님" },
  fun: { n: "재미형", b: 0.18, sp: "one", d: "친구 따라·부스 손님" },
  anx: { n: "불안형", b: 0.14, sp: "rel", d: "같은 걸 자꾸 묻는 손님" },
  conf: { n: "확인형", b: 0.12, sp: "horse", d: "답을 정해 온 손님" },
  dec: { n: "결정형", b: 0.11, sp: "ab", d: "둘 중 하나를 고르는 손님" },
  big: { n: "큰손형", b: 0.05, sp: "celtic", d: "사업가·통화를 길게" },
};
export const TYPE_KEYS = Object.keys(TYPES);
 
 
 
export const TYPE_G = { k: 1, fx: {
  first: { rev: 0.1 },  
  fun: { p: 0.8, v: 1.2 },  
  anx: { dr: 0.3, re: 0.5 },  
  conf: { miss: 0.5, buzz: 0.3 },  
  dec: { share: 0.5 },  
  big: { p: 1.5, miss: 1 },  
} };
try { const K = typeof process !== "undefined" && process.env?.TRTYPE; if (K) Object.assign(TYPE_G, JSON.parse(K)); } catch {   }
 
export const typeFx = (t, key) => { const v = TYPE_G.fx[t]?.[key]; if (v === undefined) return key === "p" || key === "v" ? 1 : 0; return key === "p" || key === "v" ? 1 + (v - 1) * TYPE_G.k : v * TYPE_G.k; };
export const typeN = (k) => TYPES[k]?.n || "";
 
export const TOPIC_TYPE = {
  love: { fun: 1.6, first: 1.2 }, reunion: { anx: 2.5, conf: 1.3 }, career: { dec: 2, conf: 1.4, big: 1.2 }, money: { big: 2.5, dec: 1.6 },
  rel: { anx: 1.6, conf: 1.4 }, exam: { conf: 2, dec: 1.3 }, mind: { first: 1.4, anx: 1.5 },
};

 
 
export const SPOTS = {
  popup: { n: "팝업 거리", cut: 0.2, ty: { fun: 2 }, tp: ["love", "mind"] },
  cafe: { n: "동네 카페", cut: 0.15, ty: { first: 2 }, tp: ["mind", "rel"] },
  gate: { n: "대학가 정문 앞", cut: 0.2, ty: { fun: 1.6, conf: 1.6 }, tp: ["exam", "love"] },
  alley: { n: "점심 골목", cut: 0.2, ty: { dec: 2.2 }, tp: ["career", "rel"] },
  rooftop: { n: "루프탑 바", cut: 0.25, ty: { big: 2.5, fun: 1.5 }, tp: ["love", "reunion"] },
  cowork: { n: "공유오피스", cut: 0.2, ty: { big: 2.5, dec: 1.6 }, tp: ["money", "career"] },
  apt: { n: "아파트 단지", cut: 0.15, ty: { anx: 2 }, tp: ["exam", "rel"] },
  studyst: { n: "스터디카페", cut: 0.15, ty: { conf: 2.2 }, tp: ["exam"] },
  pub: { n: "동네 포차", cut: 0.2, ty: { anx: 2, fun: 1.4 }, tp: ["reunion", "rel"] },
  party: { n: "내 파티룸", cut: 0, ty: { fun: 2 }, tp: ["love", "mind"], syn: 1 },  
};
export const SPOT_KEYS = Object.keys(SPOTS);
export const spotN = (k) => SPOTS[k]?.n || "";

 
export const TR_RPG = {
  focusW: 3,  
  spotW: 3,  
  taboo: 0.04,  
  bigN: 3,  
  focusGap: 3,  
  recent: 3,  
  bot: { first: 1 },  
};
try { const K = typeof process !== "undefined" && process.env?.TRRPG_K; if (K) { const o = JSON.parse(K); for (const k of Object.keys(o)) TR_RPG[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...TR_RPG[k], ...o[k] } : o[k]; } } catch {   }

 
 
 
 
 
 
export function rpgInit() { return { v: 4, focus: null, f0: null, pk: 0, fT: -99, old: 0, n: {}, pd: {}, ty: {}, tb: 0, pr: {}, sp: {}, fa: {}, ta: {}, mx: null, tm: null, m3: [], mc: {},
  gxp: {}, wl: {}, hit: {}, mis: {}, vd: { t: -1, n: 0 }, bk: { t: -1, n: 0 }, pe: -1, pt: 0, wf: 0, lk: {}, jY: 0,
  sets: [{ d: "b", p: "three", t: null }], dk: { b: 1 }, cbN: {}, cb: {}, hint: {}, cbL: {}, pN: 0,
  tr: { c1: null, c2: null, got: {}, sp: 0, uh: 0, q1: -99, q2: -99 }, du: { b: 1 }, b2: -1, lt: {} }; }  
 
 
export const u01 = (key) => (hashStr(String(key)) % 100000) / 100000;
export const hashInt = (key, lo, hi) => lo + (Math.floor(u01(key) * (hi - lo + 1)) % (hi - lo + 1));

 
export function norm(w) { const t = Object.values(w).reduce((a, b) => a + Math.max(0, b), 0) || 1; const o = {}; for (const k of Object.keys(w)) o[k] = Math.max(0, w[k]) / t; return o; }
 
export function split(n, sh) {
  const ks = Object.keys(sh), out = {}; n = Math.max(0, Math.round(n || 0)); if (!ks.length || !n) return out;
  let left = n; const rem = [];
  for (const k of ks) { const x = n * sh[k], f = Math.floor(x); out[k] = f; left -= f; rem.push([k, x - f]); }
  rem.sort((a, b) => b[1] - a[1]); for (let i = 0; i < left; i++) out[rem[i % rem.length][0]]++;
  for (const k of ks) if (!out[k]) delete out[k];
  return out;
}
 
export function splitAcc(n, sh, acc) {
  const ks = Object.keys(sh), out = {}; n = Math.max(0, Math.round(n || 0)); if (!ks.length || !n) return out;
  let left = n; for (const k of ks) { const x = n * sh[k] + (acc[k] || 0), f = Math.max(0, Math.floor(x)); out[k] = f; acc[k] = x - f; left -= f; }
  while (left > 0) { const k = ks.reduce((a, b) => ((acc[b] ?? 0) > (acc[a] ?? 0) ? b : a)); out[k]++; acc[k] -= 1; left--; }
  while (left < 0) { const k = ks.filter((x) => out[x] > 0).reduce((a, b) => ((acc[b] ?? 0) < (acc[a] ?? 0) ? b : a)); out[k]--; acc[k] += 1; left++; }
  for (const k of ks) { if (!out[k]) delete out[k]; acc[k] = Math.round(acc[k] * 1000) / 1000; }
  return out;
}
 
export function topicMix(R, extra) {
  const w = {}; for (const k of TOPIC_KEYS) w[k] = TOPICS[k].b * (R?.focus === k ? TR_RPG.focusW : 1) * (extra?.[k] ?? 1);
  return norm(w);
}
 
export function typeMix(mx, spot, bigX) {
  const w = {}; for (const t of TYPE_KEYS) w[t] = 0;
  for (const k of Object.keys(mx || {})) { const A = TOPIC_TYPE[k] || {}, tw = norm(Object.fromEntries(TYPE_KEYS.map((t) => [t, TYPES[t].b * (A[t] || 1)]))); for (const t of TYPE_KEYS) w[t] += mx[k] * tw[t]; }
  const S = SPOTS[spot]; if (S) for (const t of Object.keys(S.ty)) w[t] *= S.ty[t];
  if (bigX) w.big *= 2;
  return norm(w);
}
 
export function spotMix(spot) { const S = SPOTS[spot] || SPOTS.popup, w = {}; for (const k of TOPIC_KEYS) w[k] = TOPICS[k].b * (S.tp.includes(k) ? TR_RPG.spotW : 1); return norm(w); }
 
export const topTopic = (R, by = "n") => TOPIC_KEYS.filter((k) => (R?.[by]?.[k] || 0) > 0).sort((a, b) => R[by][b] - R[by][a])[0] || null;
 
export function typeLine(tm, q) { const c = split(q, tm || {}); return TYPE_KEYS.filter((t) => c[t]).sort((a, b) => c[b] - c[a]).slice(0, 3).map((t) => `${typeN(t)} ${c[t]}`).join(" · "); }
export function topicLine(mx, q) { const c = split(q, mx || {}); return TOPIC_KEYS.filter((k) => c[k]).sort((a, b) => c[b] - c[a]).slice(0, 3).map((k) => `${topicN(k)} ${c[k]}`).join(" · "); }

 
export const FIRST = [
  { k: "love", t: "썸·고백 고민부터", text: "\"이 사람이 저한테 관심 있는 걸까요?\" 같은 질문 다섯 개를 골라 답장을 썼다." },
  { k: "reunion", t: "헤어진 사람 이야기부터", text: "\"그 사람 마음이 궁금해요.\" 열네 개 가운데 아홉 개가 이 말이었다. 그 아홉부터 펼쳤다." },
  { k: "career", t: "이직·퇴사 고민부터", text: "\"이직할까요?\" 매일 회사에서 듣는 말이라 손이 먼저 갔다." },
  { k: "mind", t: "요즘 지친 사람부터", text: "\"그냥 요즘 다 힘들어요.\" 카드 석 장을 펴 놓고 질문보다 이야기를 먼저 들었다." },
];
export function firstScene() {
  return { kind: "event", tag: "타로", title: "어떤 고민부터 받을까", onChoose: "tr_rpg", trRpg: "first", best: [],
    text: "DM 열네 개를 다시 읽었다. 연애, 헤어진 사람, 회사, 그냥 지친 마음. 다 받을 수는 없다. 오늘은 어떤 고민부터 읽을까.",
    choices: FIRST.map((x) => ({ t: `${x.t} (${topicN(x.k)})`, eff: {}, text: x.text })) };
}
 
export const firstBotPick = (seed) => Math.floor(u01(`${seed}:trfirst`) * FIRST.length) % FIRST.length;

 
 
export const TR_G = {
  lvXp: [0, 30, 80, 150, 300, 520, 820, 1250, 2600, 4500],  
  lvN: ["몇 번 본 고민", "낯익은 고민", "질문 듣기", "감 잡음", "단골 생김", "노련", "간판", "소문난", "거장", "대가"],
  wallAt: [3, 6, 9],  
  xp: { paid: 0.5, free: 0.3, hit: 3, miss: 1, note: 4, booth: 6, book: 8, peer: 10, video: 2, wall: 40, link: 30 },  
  per: { video: 2, book: 2 },  
  rev: 0.05, upTo: 3,  
  lv5: 0.06, lv7: 1.05, lv8: { hit: 0.03, miss: 0.5 },  
  lecture: 40,  
  wall: { dc: [50, 38], tier: 10, re: 3, f2: 30, f3: 500, notes: 3 },  
  bot: { video: 2 },  
};
try { const K = typeof process !== "undefined" && process.env?.TRG; if (K) { const o = JSON.parse(K); for (const k of Object.keys(o)) TR_G[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...TR_G[k], ...o[k] } : o[k]; } } catch {   }
export const gLvRaw = (x) => { const L = TR_G.lvXp; let n = 0; for (let i = 0; i < L.length; i++) if ((x || 0) >= L[i]) n = i + 1; return n; };
export const wallN = (R, k) => R?.wl?.[k]?.n || 0;
export const capLv = (n) => (n >= 3 ? 10 : TR_G.wallAt[n]);
export const gxpCap = (n) => (n >= 3 ? Infinity : TR_G.lvXp[TR_G.wallAt[n]]);
export const gLv = (R, k) => Math.max(1, Math.min(gLvRaw(R?.gxp?.[k] || 0), capLv(wallN(R, k))));
export const atWall = (R, k) => { const n = wallN(R, k); return n < 3 && (R?.gxp?.[k] || 0) >= gxpCap(n); };
export const maxLv = (R) => TOPIC_KEYS.reduce((a, k) => Math.max(a, (R?.gxp?.[k] || 0) > 0 ? gLv(R, k) : 1), 1);
export const lvName = (n) => TR_G.lvN[Math.max(1, Math.min(10, n)) - 1];
export const lvBar = (R, k) => { const L = gLv(R, k); if (L >= 10) return null; const a = TR_G.lvXp[L - 1], b = TR_G.lvXp[L]; return [Math.min(b, R.gxp[k] || 0) - a, b - a]; };
 
export function addXp(R, k, n) { if (!TOPICS[k] || !(n > 0)) return 0; const a = R.gxp[k] || 0, b = Math.min(gxpCap(wallN(R, k)), Math.max(a, a + n)); R.gxp[k] = Math.round(b * 10) / 10; return R.gxp[k] - a; }
 
export const shareAt = (R, n) => TOPIC_KEYS.reduce((a, k) => a + (gLv(R, k) >= n ? R?.mx?.[k] || 0 : 0), 0);
 
export const TR_WALL = {
  love: { n: "듣고 싶은 말의 벽", rel: "결혼한 오랜 친구", spot: "rooftop", bk: "연애 심리 책", st: "sense", stT: "손님 눈이 무엇을 기다리는지 먼저 본다",
    x: "\"그래서 고백하면 돼요, 안 돼요?\" 몇 년을 들은 질문인데 오늘만 세 번째다. 카드는 '기다림'인데, 손님 눈은 '된다'를 기다린다.",
    ok: "손님 눈이 카드보다 휴대폰에 먼저 간다. 카드를 덮고 뭘 기다리냐고 물었다. 그 사람 답장이란다. 고백은 어젯밤에 벌써 했단다.", okN: "된다는 말이 듣고 싶으시냐고 먼저 물었다. \"네. 근데 선생님이 해 주시면 안 믿을 것 같아요.\" 말해 놓고 손님이 먼저 웃었다. 남은 시간에는 토요일에 뭘 입을지를 정했다.",
    xa: ["고백을 묻던 손님이 다시 왔다. 아직 안 했단다. \"오늘은 된다고 해 주시면 안 돼요?\" 카드는 또 '기다림'이다. 덱도 눈치가 없다.", "고백을 묻는 손님이 이번에는 친구까지 데려왔다. 둘이 같이 묻는다. \"돼요, 안 돼요?\" '기다림'을 뒤집자 친구가 먼저 한숨을 쉰다."] },
  reunion: { n: "미련의 벽", rel: "이별을 오래 겪은 단골", spot: "pub", bk: "애착 심리 책", st: "sense", stT: "같은 질문 다섯 번의 기록을 처음부터 다시 본다",
    x: "같은 손님이 다섯 번째로 묻는다. \"그 사람 연락 올까요?\" 다섯 번 다 달 카드 역방향이었다. 이번엔 뭐라고 해야 하나.",
    ok: "다섯 번의 기록을 나란히 폈다. 묻는 말은 늘 같은데 앉아 있던 시간이 다르다. 한 시간, 50분, 40분. 마지막은 12분이었다. 손님이 보더니 오늘은 10분만 하겠단다.", okN: "그 사람 말고 손님은 요즘 어떠냐고 먼저 물었다. 카드를 펴기도 전에 손님이 울었다. 다음 달에 또 왔는데 이번에는 머리를 자를지 말지를 묻는다. 달 카드는 안 나왔다.",
    xa: ["그 손님이 여섯 번째로 왔다. \"이번 달에는 올까요?\" 달 카드 역방향이 또 나왔다. 섞는 걸 손님이 다 봤는데도 그렇다.", "일곱 번째다. 손님이 앉으면서 먼저 말한다. \"달 카드죠?\" 뒤집으니 달 카드다. 이번에도 거꾸로다. \"그래도 물어는 볼게요. 올까요?\""] },
  career: { n: "바뀐 회사의 벽", rel: "회사 동기·선배", spot: "alley", bk: "직무 책", st: "write", stT: "채용 단계를 한 장으로 정리해 둔다",
    x: "\"처우 협의 전에 한 장만요.\" 요즘 채용은 단계가 또 늘었다. 내가 알던 순서가 아니다. 펜타클 8을 펴 놓고 말이 안 나온다.",
    ok: "서류부터 입사까지 단계를 종이 한 장에 적어 책상에 붙였다. 다음 손님이 '처우 협의'라고 하자 손이 먼저 그 칸을 짚었다. 손님은 카드 말고 그 종이를 찍어 갔다.", okN: "지금 어느 단계냐고 먼저 물었다. 손님이 손가락을 꼽는데 여덟까지 간다. 여섯 번째가 처우 협의다. 카드는 거기에 한 장만 놓았다. 나머지 일곱은 손님이 나한테 가르쳐 줬다.",
    xa: ["\"이번에는 직무 적합성 인터뷰래요.\" 지난번에 말문이 막힌 뒤로 단계가 하나 더 생겼다. 펜타클 8을 펴 놓고 둘이 같이 검색했다.", "손님이 메모를 읽는다. 사전 과제, 컬처 인터뷰, 평판 조회. 카드는 또 펜타클 8이다. 이 가운데 내가 아는 말은 '과제'뿐이다."] },
  money: { n: "책임의 벽", rel: "부동산 사장님", spot: "cowork", bk: "장사 책", st: "write", stT: "리딩마다 '결정은 손님 몫' 한 줄을 붙인다",
    x: "손님이 카드 사진을 찍었다. \"이 카드 믿고 가게 계약할게요.\" 펜타클 10이 갑자기 무겁다.",
    ok: "리딩 끝에 '결정은 손님 몫'이라고 한 줄을 적어 보냈다. 손님이 그걸 가게 주인에게 보여 줬단다. 주인이 그럼 하루 더 생각해 보라고 했다. 하루 뒤에 월세가 깎였다.", okN: "계약서도 카드처럼 찍어 왔냐고 먼저 물었다. 손님이 가방을 뒤진다. 아직 안 받았단다. 펜타클 10은 봤는데 보증금이 얼마인지는 둘 다 몰랐다. 그것부터 전화로 물어봤다.",
    xa: ["손님이 또 카드 사진을 찍는다. 이번에는 권리금이란다. \"이 카드 나왔으니까 부르는 대로 줄게요.\" 펜타클 10이 지난번보다 더 무겁다.", "손님이 휴대폰 배경을 보여 준다. 저번에 찍어 간 내 펜타클 10이다. \"이거 믿고 도장 찍으러 가요. 내일이요.\""] },
  rel: { n: "편들기의 벽", rel: "본가 가족", spot: "cafe", bk: "관계 심리 책", st: "sense", stT: "상대 쪽 자리에 카드를 한 장 더 놓는다",
    x: "\"제 상사가 이상한 거 맞죠?\" 세 번을 듣고 나니 상사 쪽 이야기가 궁금해졌다. 카드는 소드 5.",
    ok: "상사 자리에 카드를 한 장 더 펼쳤다. 완드 10이다. 짐을 잔뜩 진 사람이다. 손님이 한참 보다가 \"그 사람도 위에서 깨지고 있겠네요\" 했다. 그러고는 짐이 몇 개인지 세었다.", okN: "그 상사는 점심을 누구랑 먹느냐고 먼저 물었다. 손님이 한참 생각한다. \"혼자요. 맨날 국밥이요.\" 이튿날 손님한테서 사진이 왔다. 국밥이 두 그릇이다. 말은 한마디도 안 했단다.",
    xa: ["\"이번에는 진짜 제 상사가 이상해요.\" 지난번 그 손님이다. 캡처를 열두 장 뽑아 왔다. 카드는 또 소드 5다. 열두 장 어디에도 손님이 한 말은 없다.", "\"제 말이 맞죠?\" 손님이 앉기도 전에 묻는다. 지난번에도 그 말로 시작해서 그 말로 끝났다. 소드 5가 이제 저 혼자 맨 위로 올라온다."] },
  exam: { n: "발표 날의 벽", rel: "스터디카페 수험생", spot: "studyst", bk: "수험 심리 책", st: "sense", stT: "결과보다 마지막 한 달을 읽는다",
    x: "합격자 발표 날. '붙는다'고 읽어 준 손님 셋 가운데 한 명에게서만 연락이 없다.",
    ok: "연락 없는 손님에게 다음 시험 앞의 한 달을 봐 주겠다고 했다. 서른 칸짜리 표에 카드를 한 장씩 적어 보냈다. 사흘 만에 답이 왔다. '일요일은 빼 주세요.'", okN: "연락 없는 손님에게 저녁은 먹었느냐고만 적어 보냈다. 시험 얘기는 안 썼다. 일주일 뒤 답장이 왔다. '지금 먹어요.' 김치찌개 사진이다. 숟가락이 두 개다.",
    xa: ["또 발표 날이다. '붙는다'고 읽어 준 손님이 이번에는 둘이다. 하나는 벌써 치킨 사진을 보냈다. 하나는 읽고 답이 없다.", "발표가 아침 열 시였다. 지금 저녁 여덟 시다. '붙는다'고 읽어 준 손님이 조용하다. 휴대폰을 뒤집어 놨다가 1분 만에 다시 봤다."] },
  mind: { n: "떠안음의 벽", rel: "상담심리를 공부하는 친구", spot: "cafe", bk: "상담 입문서", st: "write", stT: "통화 끝에 할 말을 미리 적어 둔다",
    x: "통화 60분 가운데 카드 이야기는 5분이었다. 몇 년을 했는데도 끊고 나면 마음이 빈다. 어디까지 들어야 할까.",
    ok: "끝에 할 말을 종이에 적어 전화기 옆에 붙였다. '오늘은 여기까지 들을게요. 다음엔 이 카드부터요.' 읽으려는데 손님이 먼저 그런다. \"아, 벌써 시간이네요. 물 좀 드세요.\"", okN: "30분만 듣겠다고 먼저 말했다. 다음 통화에는 손님이 할 말을 번호로 적어 왔다. 다섯 개다. 4번에서 시간이 됐다. \"5번은 사실 자랑이에요.\" 그건 듣고 끊었다.",
    xa: ["통화가 또 60분을 넘겼다. 카드는 섞기만 하고 한 장도 못 폈다. 끊고 보니 물을 따라 놓고 안 마셨다. 어디까지 들어야 할까.", "밤 열한 시에 걸려 온 전화가 열두 시 반에 끝났다. 손님은 후련하단다. 나는 불을 켠 채로 누웠다. 어디서 끊었어야 했을까."] },
};
 
export const TR_MISS = { love: "올해 안에 사귄다면서요.", reunion: "다시 만날 수 있다면서요.", career: "이번엔 붙는다면서요.", money: "가을에는 풀린다면서요.", rel: "먼저 연락이 온다면서요.", exam: "합격 카드라면서요.", mind: "다음 달이면 괜찮아진다면서요." };  
 
export const TR_WALL2 = [
  null,
  { n: "빗나감의 벽", x: "{F} 리딩 적중 기록이 서른 번을 넘었다. 그런데 빗나간 한 번이 계속 떠오른다. \"{M}\" 캡처 속 내 문장이 아직 눈에 남아 있다.", xs: ["{F} 손님이 캡처를 한 장 보냈다. 지난번에 내가 쓴 답이다. \"{M}\" 맞힌 게 서른 번이 넘는데 사람들은 이 한 장을 참 잘도 찾는다.", "{F} 기록부에 맞은 날은 동그라미, 틀린 날은 가위표를 친다. 동그라미가 서른 개를 넘었다. 오늘 온 사람은 가위표 쪽이다. \"{M}\""],
    xa: ["지난번 그 {F} 질문이 또 왔다. 이번 캡처에는 날짜까지 적혀 있다. \"{M}\" 나도 그 날짜를 안다.", "{F} 손님이 캡처를 종이에 뽑아서 들고 왔다. 반으로 접었는데 접힌 데가 딱 내 문장이다. \"{M}\""],
    ok: ["카드를 놔두고 손님을 봤다. 묻기 전에 컵을 두 번 돌린다. 빗나간 날 적어 둔 노트를 폈다. 거기에도 '컵을 자꾸 돌림'이라고 적혀 있다. 그날은 적어 놓고도 안 물어봤다.", "손님은 말하는 내내 문을 봤다. 기다리는 사람이 있냐고 물었더니 깜짝 놀란다. 차를 잘못 댔단다. 옮기고 오더니 질문이 바뀌었다. 빗나간 날에도 문을 보던 게 생각났다.", "빗나간 날 손님들이 어디에 앉았는지 떠올려 봤다. 다 창가였다. 오늘 손님도 밖을 보느라 '만약에'를 못 들었다. 의자를 벽 쪽으로 돌려놓고 다시 말했다."],
    okN: ["빗나간 그 손님에게 먼저 전화해서 내가 틀렸다고 말했다. 저쪽이 조용하다가 웃는다. \"그 말 하려고 전화하는 사람은 처음이에요.\" 다음 질문은 그 자리에서 받았다.", "어느 대목이 제일 걸렸느냐고 먼저 물었다. 손님이 캡처에 빨간 줄을 그어 줬다. '꼭'이라는 글자다. 그날 쓴 답을 세어 보니 '꼭'이 여섯 번 나온다. 이번 답에는 한 번도 안 썼다.", "틀린 뒤로 어떻게 지냈느냐고 먼저 물었다. 손님이 40분을 말했다. 그사이 카드는 한 장도 안 뒤집었다. 일어서다 말고 손님이 묻는다. \"근데 저 뭐 물어보러 왔죠?\""] },
  { n: "이름의 벽", x: "{F} 리딩만 오백 건이 넘었다. 옆 상담사가 사주를 얹은 세트 상담을 내놓았다. 손님들이 묻는다. \"거기랑 뭐가 달라요?\"", xs: ["{F} 손님이 요금표를 두 장 들고 왔다. 하나는 내 것이고 하나는 옆 상담사 것이다. 저쪽은 사주가 덤이다. 오백 건을 넘게 봤는데 덤은 생각을 못 했다. \"거기랑 뭐가 달라요?\""],
    xa: ["지난번에 대답을 못 한 말이 또 왔다. \"거기랑 뭐가 달라요?\" 이번에는 {F} 손님 둘이 같이 와서 번갈아 묻는다.", "옆 상담사가 {F} 세트에 관상까지 얹었다. 이제 셋이다. 손님이 묻는다. \"거기랑 뭐가 달라요?\" 외울 만큼 들었는데 대답은 아직 못 외웠다."],
    ok: ["묻는 손님 얼굴을 한참 봤다. 낯이 익다. 재작년에 온 분이다. 그때 노트를 찾아 폈더니 손님이 놀란다. \"그날 비 온 것까지 적어 두셨어요?\" 뭐가 다르냐는 말은 거기서 끝났다.", "며칠 동안 나가는 손님들을 봤다. 다들 배를 만진다. 배고프단다. 소개 첫 줄을 '한 시간 듣습니다. 드시고 오세요'로 바꿨다. 이제는 거기랑 뭐가 다르냐는 말 대신 밥집을 묻는다."],
    okN: ["뭘 보러 왔냐고 먼저 물었다. \"그냥 얘기하러요.\" 카드 세 장으로 한 시간이 갔다. 나가면서 손님이 그런다. \"거긴 20분이래요.\" 그 말을 소개 첫 줄에 적었다.", "거기도 잘 본다고 먼저 말해 줬다. 손님이 정말로 거기에 갔다가 저녁에 다시 왔다. \"잘 봐 주시는데요, 제 이름을 안 물어보셨어요.\" 예약장에 이름을 크게 적었다."] },
];
 
export const TR_WALL_NG = [
  ["손님이 고개를 끄덕이는데 눈은 딴 데를 봤다. 같은 '{F}' 질문에 같은 문장이 또 나왔다. 상담이 끝나고 덱을 섞다 말았다.", "입을 열었는데 전에 하던 말이 그대로 나왔다. 손님이 뒷부분을 대신 끝내 줬다. 내 후기에서 읽었단다.", "말이 길어졌다. 손님이 눈물을 닦길래 통한 줄 알고 더 길게 했다. 하품을 참느라 그랬단다.", "조용해서 잘 듣는 줄 알았다. 한참 뒤에 손님이 묻는다. \"끝났어요?\" 나도 그게 궁금했다.", "카드를 한 장 더 뽑았다. 모르겠어서 또 뽑았다. 탁자에 열한 장이 깔렸다. 찻잔 놓을 데가 없어서 손님이 들고 마셨다."],
  ["맞혔다는 후기보다 빗나갔다는 후기가 먼저 눈에 들어왔다. 다음 손님 앞에서 카드 이름이 잠깐 생각나지 않았다.", "틀릴까 봐 '아마'를 붙였다. 손님이 세어 봤단다. 아홉 번이다. \"그럼 제가 낸 돈도 아마예요?\"", "손님 표정을 보다가 내 표정을 먼저 들켰다. \"선생님, 지금 저 안됐다고 생각하셨죠?\" 아니라고 했다. 한 박자 늦었다.", "이번에는 맞히려고 카드를 세 번 다시 섞었다. 손님이 덱을 잡았다. \"나올 때까지 섞으시는 거예요?\""],
  ["예약 칸은 찼는데 내 리딩이 남의 리딩처럼 들렸다. 상담실 불을 끄고 한참 앉아 있었다.", "뭐가 다른지 한참 설명했다. 손님이 끝까지 듣더니 거기 전화번호를 묻는다. 알려 줬다.", "덤으로 손금을 봐 주겠다고 했다. 손금은 볼 줄 모른다. 손님 손을 잡고 한참 있었다. 손은 따뜻했다."],
];
export const TR_WALL_REST = ["한 달 재운 덱을 꺼냈다. 서랍 냄새가 배었다.", "쉬었다가 다시 섞으니 카드가 뻣뻣하다. 나도 그렇다.", "덱을 싼 천을 풀었다. 매듭은 지난달보다 잘 묶여 있다."];
export const wallName = (k, n) => (n === 0 ? TR_WALL[k]?.n : TR_WALL2[n]?.n) || "벽";
 
export const matName = (k, n, m) => (n === 0 ? { r: TR_WALL[k]?.rel, e: `${spotN(TR_WALL[k]?.spot)} 부스`, b: `${TR_WALL[k]?.bk} 또는 연습 노트 ${TR_G.wall.notes}번` } : { f: n === 1 ? `${topicN(k)} 적중 ${TR_G.wall.f2}번` : `${topicN(k)} 유료 ${TR_G.wall.f3}건`, r: "동료 리더 합평", b: "주제 책·연습 노트" })[m] || "";
 
export const JOB_LINK = "career";
export const HOBBY_LINK = { wine: "love", write: "mind", tarot: "*" };
 
export const chkP = (st, stat, dc) => Math.max(0.05, Math.min(0.95, 0.5 + ((st?.[stat] ?? 30) - dc) / 40));

 
 
 
export const DECKS = {
  b: { n: "기본 덱", d: "78장. 적중·후기 기본값", cost: 0 },
  o: { n: "오라클 카드", d: "짧은 문장과 위로. 적중 기록에 넣지 않는다", cost: 2, safe: 1 },
  e: { n: "36장 사건 카드", d: "'언제·누가'가 구체적. 결과가 빨리 돌아온다", cost: 2, fast: 1 },
  w: { n: "옛 목판 덱", d: "숫자 카드에 그림이 없다. 감각 50부터 건당 값 ×1.05", cost: 4, hobby: "tarot" },
  l: { n: "한정판 덱", d: "사진이 잘 받는다. 부스 단골 +", cost: 3 },
  m: { n: "내 손 덱", d: "직접 그린 덱. 단골 전환 +", cost: 0, own: 1 },
};
export const DECK_KEYS = Object.keys(DECKS);
 
 
 
export const DECK_G = { e: { share: 0.5, miss: 0.3 }, l: { booth: 0.2, card: 0.1 }, m: { reg: 0.1 } };
try { const K = typeof process !== "undefined" && process.env?.TRDECK; if (K) Object.assign(DECK_G, JSON.parse(K)); } catch {   }
export const SPREADS = {
  one: { n: "원 카드", c: 1, v: 1.5, p: 0.6, lv: 2, fit: ["fun"] },
  three: { n: "쓰리 카드", c: 3, v: 1, p: 1, lv: 3, fit: ["first"] },
  ab: { n: "양자택일", c: 5, v: 0.8, p: 1.15, lv: 3, fit: ["dec"] },
  rel: { n: "관계 펼치기", c: 6, v: 0.75, p: 1.25, lv: 4, fit: ["anx"] },
  horse: { n: "말굽", c: 7, v: 0.7, p: 1.3, lv: 4, fit: ["first", "conf"] },
  celtic: { n: "켈틱 크로스", c: 10, v: 0.6, p: 1.6, lv: 4, fit: ["big"] },
  year: { n: "열두 달", c: 12, v: 1, p: 1, lv: 3, peak: 1, fit: [] },  
};
export const SPREAD_KEYS = Object.keys(SPREADS);
export const SET_G = { slots: [1, 2, 3], fit: 1.04, cb3: { unit: 1.08, reg: 1.15, hit: 0.03 }, cb2: { unit: 1.03 }, dexN: 10, oldW: { sense: 50, unit: 1.05 }, hintLv: 4, buzz2: 2 };  
try { const K = typeof process !== "undefined" && process.env?.TRSET; if (K) Object.assign(SET_G, JSON.parse(K)); } catch {   }
 
export const TR_COMBOS = [
  ["t01", "썸 신호 읽기", "love", "o", "one", "fun"], ["t02", "고백 타이밍", "love", "e", "ab", "dec"], ["t03", "소개팅 전날", "love", "b", "three", "first"], ["t04", "권태기 진단", "love", "w", "rel", "anx"], ["t05", "결혼 앞 마지막 점검", "love", "b", "celtic", "dec"], ["t06", "커플 동반 리딩", "love", "l", "rel", "fun"],
  ["t07", "그 사람 속마음", "reunion", "b", "rel", "anx"], ["t08", "연락 올까요 달력", "reunion", "e", "horse", "conf"], ["t09", "이별 복기", "reunion", "w", "three", "first"], ["t10", "놓아주기 한 장", "reunion", "o", "one", "anx"], ["t11", "재회냐 새 출발이냐", "reunion", "o", "ab", "anx"],
  ["t12", "이직 A냐 B냐", "career", "b", "ab", "dec"], ["t13", "최종 면접 결과", "career", "e", "three", "conf"], ["t14", "퇴사 각 재기", "career", "w", "horse", "anx"], ["t15", "출근길 한 장", "career", "b", "one", "fun"], ["t16", "커리어 5년 지도", "career", "w", "celtic", "big"], ["t17", "연봉 협상 전날", "career", "e", "one", "conf"],
  ["t18", "가게 계약 전 점검", "money", "b", "celtic", "big"], ["t19", "부업 하나 더?", "money", "w", "ab", "dec"], ["t20", "동업 궁합", "money", "w", "rel", "big"], ["t21", "이번 달 지갑", "money", "e", "one", "fun"], ["t22", "신년 총운 패키지", "money", "b", "year", "first"],
  ["t23", "상사와의 거리", "rel", "b", "rel", "conf"], ["t24", "단톡방 손절 고민", "rel", "o", "three", "anx"], ["t25", "명절 앞 가족", "rel", "w", "rel", "first"], ["t26", "친구 결혼식 갈까", "rel", "l", "ab", "dec"], ["t27", "새 팀 첫인상", "rel", "e", "three", "fun"],
  ["t28", "수능 응원 세 장", "exam", "l", "three", "anx"], ["t29", "합격 발표 주간", "exam", "e", "horse", "dec"], ["t30", "재수냐 취업이냐", "exam", "b", "horse", "dec"], ["t31", "자격증 공부 리듬", "exam", "o", "horse", "first"],
  ["t32", "번아웃 쉼표", "mind", "o", "three", "first"], ["t33", "올해의 나", "mind", "b", "year", "big"], ["t34", "자존감 거울", "mind", "w", "one", "first"], ["t35", "생일 리딩", "mind", "l", "horse", "fun"], ["t36", "새벽 두 시 통화", "mind", "o", "celtic", "anx"],
  ["t37", "연말 커플 운", "love", "l", "year", "fun"], ["t38", "내 손으로 그린 한 장", "mind", "m", "one", "first"],
].map(([id, n, f, d, p, t]) => ({ id, n, f, d, p, t }));
export const CB_BY = Object.fromEntries(TR_COMBOS.map((c) => [`${c.d}|${c.p}|${c.t}`, c]));
export const cbOf = (d, p, t) => CB_BY[`${d}|${p}|${t}`] || null;
 
export function cbStar(d, p, t) { if (cbOf(d, p, t)) return 3; return TR_COMBOS.some((c) => (c.d === d) + (c.p === p) + (c.t === t) >= 2) ? 2 : 0; }
export const defSet = () => ({ d: "b", p: "three", t: null });
 
export function setFx(set, t, st, deckOk) {
  const S = SPREADS[set.p] || SPREADS.three, d = deckOk ? set.d : "b", star = cbStar(d, set.p, t), fit = S.fit.includes(t);
  const old = d === "w" && (st?.sense ?? 0) >= SET_G.oldW.sense ? SET_G.oldW.unit : 1;
  return { v: S.v, p: S.p * (fit ? SET_G.fit : 1) * old * (star === 3 ? SET_G.cb3.unit : star === 2 ? SET_G.cb2.unit : 1), reg: star === 3 ? SET_G.cb3.reg : 1, hit: star === 3 ? SET_G.cb3.hit : 0, star, cb: star === 3 ? cbOf(d, set.p, t) : null };
}
export const starTx = (n) => (n === 3 ? "★★" : n === 2 ? "★☆" : "☆☆");

 
 
 
 
export const TOPIC_CAL = { love: [0.9, 1.2, 1.1, 1.1, 1.2, 1.0, 1.1, 1.0, 0.9, 1.0, 1.2, 1.3], reunion: [1.1, 0.9, 0.9, 1.0, 1.0, 1.0, 1.1, 1.3, 1.2, 1.0, 0.9, 1.1], career: [1.3, 1.2, 1.3, 1.2, 0.9, 0.9, 0.9, 0.9, 1.2, 1.1, 0.9, 1.0],
  money: [1.5, 1.0, 0.9, 0.9, 1.0, 1.0, 0.9, 0.9, 0.9, 1.0, 1.0, 1.3], rel: [1.0, 1.3, 0.9, 1.2, 1.0, 0.9, 0.9, 0.9, 1.3, 1.0, 0.9, 1.0], exam: [1.2, 0.9, 0.8, 0.8, 0.8, 1.0, 0.9, 0.9, 1.0, 1.3, 1.6, 1.0], mind: [1.1, 1.0, 1.0, 0.9, 1.0, 1.0, 1.0, 1.0, 1.0, 1.1, 1.1, 1.2] };
export const BOOMS = [
  { k: "breakup", n: "이별 사연 예능 붐", f: ["reunion", "love"], t: "anx", x: "이별 사연 예능이 화제다. 재회 문의가 갑자기 늘었다." },
  { k: "layoff", n: "구조조정 뉴스", f: ["career"], t: "dec", x: "구조조정 기사가 쏟아졌다. '지금 옮겨도 될까요' 문의가 몰린다." },
  { k: "sidejob", n: "부업 열풍", f: ["money"], t: "big", x: "부업 열풍이다. 가게·동업 상담 문의가 늘었다." },
  { k: "drama", n: "드라마 속 타로 장면", f: ["love", "reunion", "career", "money", "rel", "exam", "mind"], t: "fun", x: "드라마에 타로 장면이 나왔다. 처음 보는 손님이 많아졌다." },
  { k: "exam", n: "시험 경쟁률 기사", f: ["exam"], t: "conf", x: "시험 경쟁률 기사가 돌았다. 발표 주간 문의가 늘었다." },
  { k: "holiday", n: "명절 단톡방 손절 글", f: ["rel"], t: "anx", x: "명절 단톡방 손절 글이 퍼졌다. 가족·친구 관계 문의가 늘었다." },
  { k: "burnout", n: "번아웃 유행어", f: ["mind"], t: "first", x: "'번아웃'이 유행어가 됐다. 마음 상담 문의가 늘었다." },
];
export const BOOM_G = { every: 5, p: 0.8, len: [1, 3], my: [1.48, 1.18, 0.92], peak: [1.48, 1.3, 1.15], mixW: 1.5, typeW: 1.6, calLead: 0.5 };
try { const K = typeof process !== "undefined" && process.env?.TRBOOM; if (K) Object.assign(BOOM_G, JSON.parse(K)); } catch {   }
 
export function calOf(k, cal) { const m = (cal || 1) - 1, avg = TOPIC_KEYS.reduce((a, x) => a + TOPICS[x].b * TOPIC_CAL[x][m], 0); return TOPIC_CAL[k][m] / avg; }
 
export function boomAt(seed, t) {
  const G = BOOM_G, blk = Math.floor(t / G.every), u = u01(`${seed}:trb${blk}`); if (u >= G.p) return null;
  const st = blk * G.every + Math.floor(u01(`${seed}:trbo${blk}`) * 2), len = G.len[0] + Math.floor(u01(`${seed}:trbl${blk}`) * (G.len[1] - G.len[0] + 1));
  if (t < st || t >= st + len) return null; return { b: BOOMS[Math.floor(u01(`${seed}:trbk${blk}`) * BOOMS.length)], a: t - st };
}
 
export function monthExtra(seed, t, cal) { const o = {}, B = boomAt(seed, t); for (const k of TOPIC_KEYS) o[k] = calOf(k, cal) * (B && B.b.f.includes(k) ? BOOM_G.mixW : 1); return o; }
 
export function boomLead(mx, seed, t, cal) { const B = boomAt(seed, t); if (!B || !mx) return 1; const L = [11, 12, 1].includes(cal) ? BOOM_G.peak : BOOM_G.my, m = L[Math.min(B.a, L.length - 1)]; return 1 + B.b.f.reduce((a, k) => a + (mx[k] || 0), 0) * (m - 1); }
export const calLead = (focus, cal) => (focus && TOPICS[focus] ? 1 + BOOM_G.calLead * (calOf(focus, cal) - 1) : 1);

 
 
 
 
export const TTL_G = { lv: [5, 7, 10], lead: [0.08, 0.15, 0.2], reg: [1.1, 1.2, 1.25], imgShare: 0.6, far: { lead: 0.85, rev: 0.8 } };
export const topicTitle = (k, i) => [`${topicN(k)} 잘 보는 집`, `${topicN(k)} 전문`, `${topicN(k)}의 대가`][i];
export const NEAR = { love: ["reunion", "rel"], reunion: ["love", "mind"], career: ["money", "exam"], money: ["career"], rel: ["love", "mind", "career"], exam: ["career", "mind"], mind: TOPIC_KEYS.filter((k) => k !== "mind") };
export const isFar = (f, k) => !!f && k !== f && !(NEAR[f] || []).includes(k) && f !== "mind";
 
export const SP_TITLES = [
  ["two", "두 우물 리더", "두 주제 Lv5", (R) => TOPIC_KEYS.filter((k) => gLv(R, k) >= 5).length >= 2],
  ["five", "뭐든 보는 집", "다섯 주제 Lv5", (R) => TOPIC_KEYS.filter((k) => gLv(R, k) >= 5).length >= 5],
  ["line", "선 밖의 질문을 돌려보낸 사람", "카드로 답하지 않는 질문에 선을 그은 것 20번", (R) => (R.tb || 0) >= 20],
  ["dex", "조합 도감 절반", "명조합 19개", (R) => Object.keys(R.cb || {}).length >= 19],
  ["reg", "단골 100명", "단골 100명", (R, T) => (T.regulars || 0) >= 100],
  ["surf", "붐 서퍼", "간판 주제 붐 첫 달 세 번", (R) => (R.bs1 || 0) >= 3],
  ["deck", "덱 다섯 벌", "덱 다섯 벌", (R) => Object.keys(R.dk || {}).length >= 5],
  ["hit", "날짜를 맞히는 사람", "한 주제 적중 100번", (R) => TOPIC_KEYS.some((k) => (R.hit?.[k] || 0) >= 100)],
];
 

 
 
export const LATE_G = {
  yrs: 120,  
  mixLv: 7,  
  share: 0.15, unit: 1.15, vol: 0.4,  
  flopZ: -1.28, flopRep: 10, flopGap: 3,  
  ntReg: 10, ntYr: 12, regP: 0.08,  
  mk0: 0.4, mkUp: 36, cp: [4, 8], cpUp: 0.08, cpMax: 2, lead: 0.12, orig: 0.1,  
  deck: { n: 12, used: 4, sense: 70, senseTree: 60 },  
  goods: { base: 2, perFol: 5000, price: 2.5, decay: 0.03, lo: 0.45 },  
};
try { const K = typeof process !== "undefined" && process.env?.TRLATE; if (K) { const o = JSON.parse(K); for (const k of Object.keys(o)) LATE_G[k] = o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...LATE_G[k], ...o[k] } : o[k]; } } catch {   }
 
export const zOf = (key) => { const a = Math.max(1e-5, u01(`${key}:a`)), b = u01(`${key}:b`); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
 
export const MIX_NAMES = {
  "love|reunion": ["다시 시작하는 연애", ["두 번째 연애 운", "헤어진 뒤 1년", "다시 만난 사람"]],
  "love|career": ["커플 이직 상담", ["커플 이직 운", "사내 연애 운", "맞벌이 궁합"]],
  "love|money": ["결혼 자금 운", ["결혼 자금 운", "신혼집 운", "커플 통장 궁합"]],
  "love|rel": ["상견례 운", ["상견례 운", "양가 궁합", "친구 소개 운"]],
  "love|exam": ["시험 끝나고 연애", ["캠퍼스 연애 운", "합격 뒤 연애 운", "스터디 썸"]],
  "love|mind": ["나를 아끼는 연애", ["연애 쉬는 해", "혼자여도 괜찮은 해", "연애 번아웃"]],
  "reunion|career": ["헤어진 뒤 이직", ["헤어지고 떠나는 운", "퇴사 후 재회", "새 도시 운"]],
  "reunion|money": ["돈 문제로 헤어진 뒤", ["갈라선 동업 운", "정리하는 돈 운", "다시 일어서는 해"]],
  "reunion|rel": ["멀어진 친구 다시", ["멀어진 친구 운", "화해 타이밍", "옛 동료 재회"]],
  "reunion|exam": ["재수와 재회", ["재도전 운", "두 번째 시험 운", "다시 붙는 해"]],
  "reunion|mind": ["놓아주는 연습", ["놓아주는 해", "미련 정리 운", "마음 정리 달력"]],
  "career|money": ["퇴사 후 1년 자금", ["퇴사 후 1년", "창업 첫해 운", "프리랜서 운"]],
  "career|rel": ["새 팀 적응", ["새 팀 궁합", "상사 궁합", "이직 첫 석 달"]],
  "career|exam": ["자격증 이직", ["자격증 이직 운", "늦깎이 시험 운", "전직 준비 운"]],
  "career|mind": ["번아웃 이직", ["쉬어 가는 이직", "번아웃 퇴사 운", "안식년 운"]],
  "money|rel": ["동업 궁합", ["동업 궁합", "가족 돈 문제", "계모임 운"]],
  "money|exam": ["시험 비용 운", ["유학 자금 운", "학원비 운", "장학금 운"]],
  "money|mind": ["돈 걱정 내려놓기", ["돈 불안 상담", "소비 습관 운", "부자 마음 운"]],
  "rel|exam": ["스터디 궁합", ["스터디 궁합", "룸메이트 궁합", "조별 과제 운"]],
  "rel|mind": ["사람 피로 상담", ["사람 피로 운", "혼자의 해", "관계 정리 달력"]],
  "exam|mind": ["시험 불안 다독이기", ["시험 불안 상담", "합격 전날 마음", "공부 번아웃"]],
};
export const mixKey = (a, b) => { const i = TOPIC_KEYS.indexOf(a), j = TOPIC_KEYS.indexOf(b); return i <= j ? `${a}|${b}` : `${b}|${a}`; };
export const mixName = (a, b) => MIX_NAMES[mixKey(a, b)]?.[0] || `${topicN(a)} × ${topicN(b)}`;
export const ntNames = (a, b) => MIX_NAMES[mixKey(a, b)]?.[1] || [mixName(a, b)];
 
export const ntMarket = (nt, t) => Math.min(1, LATE_G.mk0 + (1 - LATE_G.mk0) * Math.max(0, t - nt.t) / LATE_G.mkUp);
export const ntCrowd = (nt, t) => (t - nt.t < nt.cpA ? 1 : Math.min(LATE_G.cpMax, 1 + LATE_G.cpUp * (t - nt.t - nt.cpA + 1)));
