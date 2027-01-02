 
 
 
 
 
import * as D from "./defs.js";
import { jo, won, mod, addMoney, gainStat, addAff, txPick } from "./core.js";
import * as SYN from "./syn.js";
import { atWork } from "./leave.js";

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const N = (k, d) => { const v = typeof process !== "undefined" && process.env?.[k]; return v === undefined || v === false || v === "" ? d : +v; };
export const on = () => D.PR_MKT_ON;

export const K = {
  page: [N("PMK_P0", 0.905), N("PMK_P1", 0.05)],  
  w: { ph: 0.4, ti: 0.27, gu: 0.33 },
  base: N("PMK_B", 0.872),  
  se: [0, N("PMK_S1", 0.06), N("PMK_S2", 0.13)], seFee: [0, 10, 20],  
  igAd: [0, 0.03], igFee: [0, 10], igFol: 38,  
  exFee: [0, 10], exNext: 0.05, exRv: 2, exBuzz: 5,  
  org: N("PMK_O", 0.065), orgF: 1000,  
  cap: N("PMK_CAP", 1.13), leak: [N("PMK_L0", 0.8), N("PMK_L1", 0.25)],  
  pull: { up: 0.4, dn: 0.72, lo: 0.35 },  
  mgr: 0.75,  
  over: 0.05,  
  evGap: 7, evP: 0.12, igAsk: 3,
};
 
export const PHOTO = {
  room: { n: "텅 빈 방 전경", d: "넓이와 구조가 한눈에 보인다", tags: { work: 1 }, base: 0.3 },
  table: { n: "상 차린 테이블", d: "풍선, 케이크, 음식까지 차려 놓고 찍는다", tags: { party: 1, photo: 0.8, kids: 0.8 }, base: 0.34 },
  beam: { n: "불 끄고 영화", d: "조명만 켜 두고 소파 쪽에서 찍는다", tags: { cozy: 1, game: 0.8 }, base: 0.34 },
  glow: { n: "광각에 보정 세게", d: "방이 두 배로 보인다. 실제로 두 배는 아니다", tags: {}, base: 0.8, over: 1 },
};
export const TITLE = {
  mood: { n: "감성 가득 힐링 공간", d: "예쁜 말인데 무슨 방인지는 모른다", v: 0.25 },
  fact: { n: (rm) => `${rm.walk >= 15 ? (rm.parking > 0 ? "주차 되는 방" : "조용한 골목") : `역 ${rm.walk || 5}분`}, ${ppl(rm)}명${rm.hid?.access24 === false ? "" : workish(rm) ? ", 이른 아침 가능" : ", 밤샘 가능"}`, d: "손님이 전화로 묻는 것부터 적는다", v: 0.95 },
  use: { n: (rm) => `${(D.CONCEPTS[rm.concept]?.seg || ["모임"])[0]} 전문`, d: "이 방에 올 손님을 콕 집는다", v: 0.8 },
  cheap: { n: "오픈 기념 최저가", d: "처음엔 눌러 본다. 반년 뒤에도 오픈 기념이면 이상하다", v: 0.75, old: 0.15, mo: 6 },
};
export const GUIDE = {
  ask: { n: "문의 주시면 안내드려요", d: "묻기 귀찮은 사람은 그냥 나간다", v: 0.2 },
  full: { n: "마이크, 주차, 쓰레기까지 다 적는다", d: "묻는 쪽지가 반으로 준다", v: 1 },
  rule: { n: "안 되는 것만 굵게 적는다", d: "소음 민원이 조금 준다. 읽다가 나가는 사람도 있다", v: 0.5, noise: 0.8 },
};
const workish = (rm) => ["study", "lecture", "work", "edu"].includes(rm?.concept);  
export const allWork = (s) => { const L = s.pr.rooms.filter((x) => x.status === "open"); return L.length > 0 && L.every(workish); };
const ppl = (rm) => D.PR_SIZE.ppl(rm.size || 20);
export const titleOf = (k, rm) => { const x = TITLE[k] || TITLE.mood; return typeof x.n === "function" ? x.n(rm) : x.n; };
const sigOf = (rm) => `${rm.concept}|${rm.interior}|${Object.values(rm.decor || {}).join("")}`;  

 
export function photoFit(rm, k) {
  const P = PHOTO[k]; if (!P) return 0; if (P.over) return P.base;
  const W = D.DECOR_WANT[rm.concept] || {}, sum = Object.values(W).reduce((a, b) => a + b, 0) || 1;
  const hit = Object.entries(W).reduce((a, [t, w]) => a + w * (P.tags[t] || 0), 0) / sum;
  return clamp(P.base + (1 - P.base) * hit, 0, 1);
}
export const tooMuch = (rm) => !!PHOTO[rm.pg?.ph]?.over && rm.pg.fit !== sigOf(rm);  
export const photoOld = (rm) => !!(rm.pg && rm.pg.sig && rm.pg.sig !== sigOf(rm));
export const titleOld = (rm) => rm.pg?.ti === "cheap" && (rm.months || 0) >= TITLE.cheap.mo;
export function pageScore(rm) {
  const g = rm.pg || {}, ph = photoFit(rm, g.ph) * (photoOld(rm) ? 0.6 : 1), T = TITLE[g.ti] || TITLE.mood, ti = titleOld(rm) ? T.old : T.v, gu = (GUIDE[g.gu] || GUIDE.ask).v;
  return { ph, ti, gu, q: clamp(K.w.ph * ph + K.w.ti * ti + K.w.gu * gu, 0, 1) };
}
export const bestPhoto = (rm) => Object.keys(PHOTO).filter((k) => !PHOTO[k].over).sort((a, b) => photoFit(rm, b) - photoFit(rm, a))[0];
export function setPage(rm, o, t) { rm.pg = { ph: "room", ti: "mood", gu: "ask", ...(rm.pg || {}), ...o }; if (o.ph || !rm.pg.sig) { rm.pg.sig = sigOf(rm); rm.pg.t = t; delete rm.pg.fit; } return rm.pg; }

 
export function fill(s) {
  const p = s.pr; if (!on() || !p) return;
  if (!p.mk) { const lv = p.ad ?? 2, used = p.rooms.some((x) => (x.months || 0) > 0); p.mk = { ad: { se: [0, 1, 2, 2][lv] ?? 1, ig: lv === 3 ? 1 : 0, ex: lv === 3 ? 1 : 0 }, auto: !used || lv === 2 ? 1 : 0, ig: { on: 0, f: 0, pull: 0, n: 0 }, ask: 0, evT: -99 }; if (!p.rooms.length) { p.mk.ad = { se: 1, ig: 0, ex: 0 }; p.mk.auto = 1; } }
  const m = p.mk; m.ad = m.ad || { se: 1, ig: 0, ex: 0 }; m.ig = m.ig || { on: 0, f: 0, pull: 0, n: 0 }; m.evT = m.evT ?? -99;
  for (const rm of p.rooms) if (!rm.pg && rm.status === "open") setPage(rm, { ph: bestPhoto(rm), ti: "use", gu: "ask" }, s.t);
}
export const stg = (s) => (D.PR_STAGE_ON ? s.pr.stg?.sg || 1 : 9);

 
export const lock = (s) => { const m = s.pr.mk; if (!m) return; delete m.now; m.now = { t: s.t, a: { ...adNow(s) } }; };  
export function adNow(s) {
  const m = s.pr.mk, dec = s.cal === 12; if (m.now?.t === s.t) return m.now.a; if (!m.auto) { const a = m.ig.on ? m.ad : { ...m.ad, ig: 0 };   return stg(s) >= 2 ? a : { se: Math.min(1, a.se), ig: 0, ex: 0 }; }
  if (stg(s) < 2) return { se: 1, ig: 0, ex: 0 };
  const f = m.ig.on ? m.ig.f : 0, rv = Math.min(...s.pr.rooms.filter((x) => x.status === "open").map((x) => x.reviews || 0), 999);
  return { se: dec && f > 900 ? 0 : 1, ig: m.ig.on && f < 1200 ? 1 : 0, ex: rv < 40 ? 1 : 0 };
}
export const feeOf = (s, a = adNow(s)) => { const P = SYN.pi(s) || 1; return Math.round(K.seFee[a.se] * P * (s.cal === 12 ? 2 : 1)) + Math.round(K.igFee[a.ig] * P) + Math.round(K.exFee[a.ex] * P); };  
export function setAd(s, k, v) { const m = s.pr.mk; if (k === "auto") { if (!v && m.auto) m.ad = { ...adNow(s) }; m.auto = v ? 1 : 0; return; } if (m.auto) { m.ad = { ...adNow(s) }; m.auto = 0; } m.ad[k] = clamp(v, 0, k === "se" ? 2 : 1); }

 
export const orgOf = (s) => { const g = s.pr.mk.ig; return g.on ? K.org * (1 - Math.exp(-g.f / K.orgF)) * (K.pull.lo + (1 - K.pull.lo) * clamp(g.pull, 0, 1)) : 0; };
export function reach(s, rm) {
  const a = adNow(s), P = pageScore(rm), lk = K.leak[0] + K.leak[1] * P.q, g = s.pr.mk.ig;
  const R = { base: K.base, se: K.se[a.se] * lk, ig: (g.on ? K.igAd[a.ig] : 0) * lk, org: orgOf(s), ex: rm.exN ? K.exNext * lk : 0, day: rm.dayN ? 0.04 : 0 };
  return { ...R, v: Math.min(K.cap, R.base + R.se + R.ig + R.org + R.ex + R.day) };
}
export function mult(s, rm) { const P = pageScore(rm), R = reach(s, rm); return { m: (K.page[0] + K.page[1] * P.q) * R.v, P, R, fee: feeOf(s), over: tooMuch(rm) ? K.over : 0, noise: GUIDE[rm.pg?.gu]?.noise || 1 }; }
 
export function funnel(s, rm, X, bookings) {
  const cl = 0.035 + 0.075 * (X.P.ph * 0.6 + X.P.ti * 0.4), bk = 0.07 + 0.06 * X.P.gu + Math.min(0.05, (rm.reviews || 0) / 1500) + (rm.rating - 4) * 0.02;
  const c = Math.max(bookings, Math.round(bookings / bk)), see = Math.max(c, Math.round(c / cl)), t = X.R.base + X.R.se + X.R.ig + X.R.org + X.R.ex + X.R.day || 1;
  return { see, c, b: bookings, src: { app: X.R.base / t, se: X.R.se / t, ig: (X.R.ig + X.R.org + X.R.day) / t, ex: X.R.ex / t }, q: X.P.q };
}
export function tip(s, rm) {  
  if (!rm.pg) return null; const P = pageScore(rm);
  if (photoOld(rm)) return { k: "ph", t: "방을 바꿨는데 대표 사진은 옛날 방이에요. 사진부터 다시 찍어요." };
  if (titleOld(rm)) return { k: "ti", t: `문 연 지 ${rm.months}달인데 제목이 아직 '오픈 기념'이에요.` };
  if (P.gu < 0.5) return { k: "gu", t: "누르고 나서 그냥 나가요. 안내에 적힌 게 없어서 그래요." };
  if (P.ti < 0.5) return { k: "ti", t: "본 사람은 많은데 안 눌러요. 제목만 봐서는 무슨 방인지 몰라요." };
  if (P.ph < 0.6) return { k: "ph", t: "대표 사진이 이 방 손님이 찾는 그림과 달라요." };
  const g = s.pr.mk.ig; if (g.on && g.pull < 0.35) return { k: "ig", t: "페이지는 좋은데 인별이 조용해요. 글이 끊긴 지 좀 됐어요." };
  if (g.on && g.f < 300) return { k: "ig", t: "페이지는 좋아요. 이제 보는 사람만 늘리면 돼요." };
  return { k: "", t: "새는 데가 없어요. 이대로 꾸준히만 하면 돼요." };
}

 
export const POST = {
  party: { n: "어제 파티 끝난 테이블", d: "손님이 두고 간 분위기까지 올린다", f: 30, pull: 0, buzz: 2, L: ["\"어제 저희예요! 사진 써도 돼요.\" 주인공이 직접 댓글을 달았다.", "케이크 상자를 치우기 전에 한 장 찍었다. 그 한 장이 제일 잘 나왔다.", "풍선 하나가 천장에 붙어 있다. 사진 제목은 '아직 안 끝난 파티'."] },
  date: { n: "이번 주 금요일 비었어요", d: "이달 예약이 바로 조금 는다", f: 14, pull: 0, day: 1, L: ["두 팀이 바로 물어봤다. 한 팀은 진짜 예약했다.", "올린 지 40분 만에 금요일이 없어졌다. 글은 지우지 않았다. 인기 있어 보이니까.", "\"혹시 토요일은요?\" 토요일은 없다. 그래서 더 물어본다."] },
  reel: { n: "풍선 다는 10초 영상", d: "가장 멀리 퍼진다. 찍느라 스태미너가 더 든다", f: 42, pull: 0.08, hp: 4, L: ["저녁에 올렸는데 아침에 하트가 삼백 개였다.", "풍선 서른 개를 10초로 줄였다. 찍는 데는 두 시간이 걸렸다.", "중간에 하나가 터졌다. 그 부분에서 다들 멈춰서 다시 본다."] },
};
const WORK_POST = {  
  party: { n: "어제 모임 끝난 자리", d: "화이트보드에 남은 글씨까지 올린다", L: ["\"저희 조예요! 사진 써도 돼요.\" 발표했던 사람이 댓글을 달았다.", "칠판을 지우기 전에 한 장 찍었다. 마지막 줄이 '일단 밥'이었다."] },
  reel: { n: "책상 바꾸는 10초 영상", d: "가장 멀리 퍼진다. 찍느라 스태미너가 더 든다", L: ["저녁에 올렸는데 아침에 하트가 삼백 개였다.", "책상 열두 개를 10초 만에 옮겼다. 찍는 데는 두 시간이 걸렸다."] },
};
 
const LITE_POST = { date: { n: "이번 주 수요일 비었어요", L: ["두 팀이 물어봤다. 한 팀은 \"혹시 토요일은요?\"였다.", "올린 지 하루 만에 수요일이 찼다. 수요일이 찬 것은 처음이다.", "\"수요일에 누가 놀아요?\"라는 댓글이 달렸다. 그 밑에 예약 문의가 하나 달렸다."] } };
const allLite = (s) => { const L = s.pr.rooms.filter((x) => x.status === "open"); return L.length > 0 && L.every((x) => x.lite); };
export const postOf = (s, k) => ({ ...POST[k], ...(allWork(s) ? WORK_POST[k] : null), ...(allLite(s) ? LITE_POST[k] : null) });
export const igGain = (s, k) => { const g = s.pr.mk.ig, P = POST[k]; return P.f * (1 + Math.min(1.1, Math.log10(1 + g.f / 120))) * (0.8 + (s.st.sense || 0) / 250) * (0.6 + 0.6 * clamp(g.pull, 0, 1)) * (0.8 + 0.1 * Math.min(4, s.pr.rooms.length)); };
export function openIg(s, job) { const g = s.pr.mk.ig; if (g.on) return []; g.on = 1; g.t = s.t; g.pull = 0.35; g.f = 20 + (job > 0 ? Math.round(Math.min(700, job * 0.03)) : 0); return [`파티룸 인별 계정을 만들었다 · 팔로워 ${g.f}명`, ...(job > 0 && g.f > 40 ? ["내 계정을 보던 사람들이 먼저 따라왔다"] : [])]; }
export const canPost = (s) => { const g = s.pr.mk?.ig; return !g?.on ? "파티룸 인별 계정이 아직 없어요" : !s.pr.rooms.some((x) => x.status === "open") ? "운영 중인 지점이 없어요" : (g.nT === s.t ? g.n : 0) >= 3 ? "이번 달은 충분히 올렸어요" : null; };
export function post(s, r, k, boost = 1) {
  const g = s.pr.mk.ig, P = postOf(s, POST[k] ? k : "party"), n = g.nT === s.t ? g.n : 0, dim = [1, 0.5, 0.3][n] ?? 0.2;
  const add = Math.round(igGain(s, k) * dim * boost * r.range(0.85, 1.2)); g.f += add; g.pull = clamp(g.pull + (K.pull.up + P.pull) * dim, 0, 1); g.n = n + 1; g.nT = s.t; g.all = (g.all || 0) + 1;
  for (const rm of s.pr.rooms) if (rm.status === "open") { if (P.buzz) rm.buzz = Math.min(100, (rm.buzz || 0) + P.buzz * dim); if (P.day) rm.dayN = 1; }
  if (P.hp) s.hp = Math.max(0, s.hp - P.hp); gainStat(s, "mkt", 0.4, "pr_post"); gainStat(s, "sense", 0.2, "pr_post");
  g.last = k; if (k === "reel") g.reelT = s.t; const wk = allWork(s), pool = ASK.map((a, i) => i).filter((i) => i !== g.qL && !(ASK[i].p && wk) && !(ASK[i].dec && s.cal !== 12) && !(ASK[i].car && !s.pr.rooms.some((x) => x.status === "open" && x.parking > 0)));
  g.q = { i: r.pick(pool), t: s.t }; g.qL = g.q.i;
  return { lines: [`팔로워 +${add} → ${Math.round(g.f).toLocaleString("ko-KR")}명`, ...(P.day ? ["이달 예약에 바로 보탬"] : []), ...(P.hp ? [`스태미너 −${P.hp}`] : [])], msg: r.pick(P.L) };
}
 
export const ASK = [
  { dec: 1, p: 1, w: "24일 저녁 비었나요? 10명이요!", a: [["예약 링크를 바로 보낸다", 2, "\"헐 감사해요 지금 할게요!\" 3분 만에 예약이 들어왔다."], ["\"달력 보시면 나와요~\"", 0, "읽음 표시만 남았다. 옆 동네 방으로 간 것 같다."], ["\"확인하고 내일 말씀드릴게요\"", 1, "다음 날 답했더니 이미 다른 데를 잡았단다. 다음엔 여기로 오겠다고 했다."]] },
  { car: 1, w: "주차 되나요? 차 세 대예요", a: [["\"두 대까지 되고, 한 대는 옆 공영주차장이 싸요\"", 2, "공영주차장 위치까지 찍어 보냈다. \"사장님 최고\"라는 답이 왔다."], ["\"주차는 어려워요ㅠㅠ\"", 1, "\"아 네...\" 점 세 개에서 대화가 끝났다."], ["\"오시면 알려드려요!\"", 0, "안 오셨다."]] },
  { w: "사진 진짜예요? 필터 아니고요?", a: [["지금 방을 휴대폰으로 찍어 보낸다", 2, "보정 없는 사진이 오히려 먹혔다. \"더 예쁜데요?\""], ["\"100% 실제입니다\"라고 적는다", 1, "그 말은 옆 방 사장님도 쓴다."], ["하트만 누른다", 0, "대답이 아니라는 건 나도 안다."]] },
  { w: "강아지 데려가도 돼요? 순해요!", a: [["\"매트랑 배변패드 챙겨 오시면 돼요\"", 2, "강아지가 케이크 앞에 앉은 사진이 올라왔다. 하트는 강아지가 다 받았다."], ["\"죄송하지만 안 돼요\"", 1, "정중하게 거절했다. \"그럼 저만 갈게요\"라고 왔다. 강아지가 안됐다."], ["못 본 척한다", 0, "댓글 밑에 \"저도 궁금해요\"가 네 개 달렸다."]] },
  { p: 1, w: "음식 냄새 심한 거 먹어도 돼요? 곱창이요", a: [["\"됩니다. 대신 환기 30분만 부탁드려요\"", 2, "정말로 30분을 환기하고 갔다. 창문 앞에서 찍은 인증 사진까지 왔다."], ["\"곱창만은...\"", 1, "\"그럼 삼겹살은요?\" 질문이 끝나지 않는다."], ["\"마음껏 드세요!\"", 0, "다음 날 손님이 소파에서 곱창 냄새가 난다고 했다."]] },
  { w: "친구랑 둘인데 혹시 비싼가요", a: [["평일 낮 시간을 알려 준다", 2, "둘이 화요일 낮에 왔다. 비어 있던 시간이다."], ["가격표를 그대로 붙여 넣는다", 1, "\"넵\" 하고 끝났다. 둘이 쓰기엔 비싼 게 맞다."], ["\"비싼 편은 아니에요\"", 0, "얼마인지 물었는데 의견을 말했다."]] },
  { p: 1, w: "마이크 두 개예요? 저희 듀엣이라", a: [["마이크 두 개 놓인 사진을 올린다", 2, "\"예약 완료.\" 곡 목록까지 보내왔다. 스물한 곡이다."], ["\"네 두 개예요\"", 1, "짧고 정확했다. 상대도 짧게 \"감사합니다\"."], ["\"하나로도 충분하실 거예요\"", 0, "듀엣이라고 했는데."]] },
  { p: 1, w: "사장님 저 예전에 거기서 생일 했어요 ㅎㅎ", a: [["\"기억나요. 케이크 두 개 드신 팀!\"", 2, "\"헐 어떻게 기억하세요\" 올해 생일도 여기서 하기로 했다."], ["\"또 놀러 오세요~\"", 1, "하트가 하나 달렸다."], ["다음 글에 답할까 하다가 넘긴다", 0, "그 사람이 댓글을 지웠다."]] },
  { p: 1, w: "몇 시까지 시끄러워도 돼요", a: [["\"열 시까지는 괜찮고 그 뒤엔 창문만 닫아 주세요\"", 2, "열 시 정각에 창문 닫는 사진이 왔다. 이런 손님만 왔으면 좋겠다."], ["\"적당히요\"", 0, "적당히의 기준은 다들 다르다. 윗집 기준은 특히 다르다."], ["\"밤새 괜찮아요\"", 0, "새벽 두 시에 윗집에서 전화가 왔다."]] },
  { w: "광고 보고 왔는데 여기 진짜 있는 데예요?", a: [["지도 링크와 오는 길 영상을 보낸다", 2, "\"아 거기! 1층 김밥집 위요?\" 김밥집이 제일 유명했다."], ["\"그럼요, 진짜예요\"", 1, "믿는 눈치는 아니었는데 일주일 뒤 예약이 들어왔다."], ["\"광고 아니에요\"", 0, "광고였다."]] },
  { w: "단체 티 입고 갈 건데 사진 찍어 주시나요", a: [["삼각대 놓인 자리를 알려 준다", 2, "열두 명이 같은 티를 입고 줄을 맞춰 섰다. 그 사진이 계정에서 제일 잘됐다."], ["\"셀프로 부탁드려요\"", 1, "팔 긴 사람이 고생했다."], ["\"제가 갈까요?\"", 0, "토요일 밤 열한 시에 단체 사진을 찍으러 갔다. 다음부터는 삼각대를 말하자."]] },
  { w: "가격 좀 깎아 주시면 안 돼요? 학생이에요", a: [["비는 평일을 학생 값으로 제안한다", 2, "수요일 저녁이 찼다. 학생이 학생을 데려온다."], ["\"죄송해요, 정가예요\"", 1, "\"넵 알겠습니다\" 예의 바른 학생이었다."], ["깎아 준다", 0, "댓글로 깎아 줬더니 다음 댓글도, 그다음 댓글도 학생이다."]] },
];
export const askOrder = (s) => { const g = s.pr.mk?.ig, q = g?.q; if (!q) return []; const k = (q.i * 7 + q.t * 5 + (g.all || 0)) % 6; return [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 2, 1], [2, 0, 1]][k]; };  
export const askNow = (s) => { const g = s.pr.mk?.ig; return g?.q && g.q.t === s.t ? ASK[g.q.i] : null; };
export function reply(s, i) {
  const g = s.pr.mk.ig, A = askNow(s); if (!A || !A.a[i]) return { ok: false }; const [t, v, tx] = A.a[i]; g.q = null;
  const add = v === 2 ? Math.round(6 + g.f * 0.012) : v === 1 ? 2 : 0; g.f += add; g.pull = clamp(g.pull + (v === 2 ? 0.12 : v === 1 ? 0.04 : 0), 0, 1);
  if (v === 2) for (const rm of s.pr.rooms) if (rm.status === "open") rm.buzz = Math.min(100, (rm.buzz || 0) + 1);
  return { ok: true, v, t, tx, add };
}
export function setMgr(s, v) { s.pr.mk.ig.mgr = v ? 1 : 0; }

 
export function monthEnd(s, r, notes, scenes, ctx = {}) {
  if (!on()) return; const m = s.pr.mk, g = m.ig, a = adNow(s), open = s.pr.rooms.filter((x) => x.status === "open" && (x.months || 0) > 0 && x.banT !== s.t); delete m.now;
  for (const rm of open) { rm.exN = 0; rm.dayN = 0; if (a.ex) { rm.exN = 1; rm.reviews = (rm.reviews || 0) + K.exRv; rm.buzz = Math.min(100, (rm.buzz || 0) + K.exBuzz); } }
  if (g.on) {
    if (g.mgr && s.pr.sys.manager && open.length && !(g.nT === s.t && g.n)) { const hp0 = s.hp, R = post(s, r, r.pick(["party", "date", "reel"]), K.mgr); g.q = null; s.hp = hp0; notes.push(`매니저가 인별 글을 올렸다 · ${R.lines[0]}`); }
    const ig = open.reduce((x, rm) => x + (rm.last?.ig || 0), 0); g.f += ig * 0.25 + (a.ig && open.length ? K.igFol * Math.sqrt(open.length) : 0);
    if (!(g.nT === s.t && g.n)) g.pull = clamp(g.pull * K.pull.dn, 0, 1);
    g.f = Math.round(g.f); const HM = [100, 500, 1000, 3000, 10000].filter((x) => g.f >= x && (g.hm || 0) < x).pop(); if (HM) { g.hm = HM; notes.push(`파티룸 인별 팔로워 ${HM.toLocaleString("ko-KR")}명을 넘었다`); }
  }
  if (!open.length || scenes.length) return;
  if (!g.on && !m.ask && open.some((x) => x.months >= K.igAsk)) { m.ask = s.t; scenes.push(igScene(s, open.sort((x, y) => y.months - x.months)[0], ctx.igJob)); return; }
  if (s.t - m.evT >= K.evGap && r.chance(K.evP)) { const e = pickEv(s, r, open); if (e) { m.evT = s.t; scenes.push(e); } }
}

 
const SC = (k, rm, o) => ({ kind: "event", tag: "파티룸", bg: "partyroom", onChoose: "pr_mk", mk: { k, id: rm?.id, v: o.v }, best: [], ...o });
const ch = (t, text, o) => ({ t, eff: {}, text, ...(o || {}) });
export const keepPh = (s, rm, k) => { if (s.pr.mk && PHOTO[k] && !PHOTO[k].over) (s.pr.mk.phS ||= {})[bestPhoto(rm)] = k; };  
 
export function openScenes(s, rm, notes) {
  if (!on()) return []; const from = s.pr.rooms.find((x) => x !== rm && x.pg), kd = bestPhoto(rm), sn = (s.pr.mk.phS ||= {}), old = s.pr.rooms.find((x) => x !== rm && x.pg && x.status === "open" && (x.months || 0) > 0   && !PHOTO[x.pg.ph]?.over && bestPhoto(x) === kd);  
  if (sn[kd] || (from && old)) { const ph = sn[kd] || old.pg.ph, tk = from ? from.pg.ti : s.pr.mk.tiS || "use"; setPage(rm, { ph, ti: tk === "cheap" ? "use" : tk, gu: from ? from.pg.gu : "ask" }, s.t);   notes?.push(`${rm.name}: 우주공간 대표 사진은 지난번처럼 '${PHOTO[ph].n}'`); return []; }
  setPage(rm, { ph: "room", ti: from ? (from.pg.ti === "cheap" ? "use" : from.pg.ti) : "mood", gu: from ? from.pg.gu : "ask" }, s.t);
  const c = D.CONCEPTS[rm.concept], pk = Object.keys(PHOTO);
  const L = [SC("photo", rm, { title: "우주공간에 올릴 첫 사진", text: `${rm.name} 문을 연다. 우주공간에 방을 올리려는데 대표 사진 한 장을 고르라고 한다. 이 방에 올 손님은 ${(c.seg || ["모임"]).slice(0, 2).join(", ")}. 손님은 목록에서 이 한 장만 보고 누를지 말지 정한다.`, choices: pk.map((k) => ch(PHOTO[k].n, `${PHOTO[k].d}. ${{ room: "의자를 한쪽으로 밀고 문 앞에서 찍었다.", table: "마트에서 풍선과 케이크를 사 왔다. 케이크는 찍고 나서 먹었다.", beam: "소파에 담요를 하나 걸쳤다. 괜히 앉아 보게 된다.", glow: "이 방이 맞나 싶어서 뒤를 돌아봤다." }[k]}`)) })];
  if (!from) L.push(SC("title", rm, { title: "제목 한 줄", text: "사진 아래에 제목이 한 줄 들어간다. 옆 방 제목들을 훑어봤다. '감성', '힐링', '프라이빗'이 서른 번쯤 나온다.", choices: Object.keys(TITLE).map((k) => ch(titleOf(k, rm), `${TITLE[k].d}.`)) }));
  return L;
}
export function igScene(s, rm, job) {
  return SC("ig", rm, { title: "여기 인별은 없어요?", text: `나가던 손님이 신발을 신다 말고 묻는다. "여기 인별은 없어요? 태그하려고 했는데." 없다고 했더니 아쉬워하며 그냥 ${rm.name} 문 앞을 찍어 갔다.${job > 0 ? " 내 계정은 있는데 파티룸 계정은 없다." : ""}`,
    choices: [ch("그 자리에서 계정을 만든다", "이름을 정하는 데 40분이 걸렸다. 첫 팔로워는 방금 나간 그 손님이다."), ch("나중에 만든다", "청소가 먼저다. 계정은 보드에서 언제든 만들 수 있다.")] });
}
const openN = (s) => (s.pr?.rooms || []).filter((x) => x.status === "open").length;
const jobless = (s) => !atWork(s);  
 
const NAME_X = [
  { id: "0", x: (n) => `우주공간에서 ${jo(`'${n}'`, "을", "를")} 검색해 봤다. 맨 위에 옆 건물 파티룸이 뜬다. 내 방 이름에 광고를 걸어 둔 것이다. 소개 글 첫 줄이 "${n} 찾으세요? 여기가 더 넓어요."`, r: ["내 이름을 내 돈 주고 샀다. 기분은 이상한데 손님은 돌아왔다.", "\"거기 말고 여기로 예약하면 되죠?\" 답장이 열한 개 왔다.", "이름을 아는 손님은 결국 찾아올 거라고 생각했다. 몇 팀은 못 찾아왔다."] },
  { id: "1", x: (n) => `손님이 전화로 길을 묻는다. 불러 주는 대로 따라가니 옆 건물 파티룸이다. '${n}' 이름으로 검색하면 그 집이 맨 위에 뜬단다. 소개 글에는 "${n}에서 걸어서 1분"이라고 적혀 있다. 거짓말은 아니다.`, r: ["내 이름 위에 내 광고를 걸었다. 제대로 뜨나 눌러 봤다. 첫 번째 광고비는 내가 쓴 거다.", "단골 스무 명에게 쪽지를 보냈다. 열세 명이 길은 안다고 했다. 한 명은 어제 그 집에서 놀았다고 털어놨다.", "그냥 뒀다. 그 집 손님이 가끔 내 문을 두드린다. 저쪽이라고 알려 준다. 내 손님은 저쪽에서 안 돌아온다."] },
  { id: "2", x: (n) => `'${n}' 이름으로 검색했더니 옆 건물 파티룸이 먼저 나온다. 그런데 사진이 낯익다. 내 소파에 내 풍선이다. 구석에는 걸레를 든 내 발도 찍혀 있다.`, r: ["내 돈으로 광고를 걸어 위로 올라갔다. 똑같은 사진 두 장이 위아래로 붙었다. 손님들은 위에 있는 걸 눌렀다.", "단골들에게 그 발이 내 발이라고 쪽지를 돌렸다. 열한 명이 벌써 알아봤단다.", "그냥 뒀다. 사진을 보고 간 손님들이 그 집에서 소파를 찾는단다. 몇 팀은 나한테 왔고 더 많은 팀이 못 왔다."] },
];
const VIRAL_X = [
  { id: "0", t: "풍선만 다시 단다", x: (g) => `풍선 다는 10초 영상이 하룻밤 사이에 멀리 갔다. 쪽지함에 숫자가 47이라고 떠 있다. 전부 예약 문의다. ${g} 두 시간 남았다.`, r: [(h) => (h ? "마지막 답장을 보낸 시각이 여덟 시 오십 분. 걸레를 든 채로 소파에서 잤다." : "마지막 답장을 보낸 시각이 여덟 시 오십 분. 지하철에서 서서 잤다."), "절반은 스스로 예약했고 절반은 사라졌다. 잠은 잤다.", "물 들어올 때 풍선을 달았다. 다음 영상도 잘됐다. 쪽지는 못 봤다."] },
  { id: "1", t: "초에 다시 불을 붙인다", x: (g) => `생일 초가 안 꺼져서 다섯이 번갈아 부는 영상이 밤새 퍼졌다. 쪽지가 예순세 통이다. 절반은 예약이고 절반은 그 초를 어디서 샀냐고 묻는다. ${g} 두 시간 남았다.`, r: [() => "예순세 통에 다 답했다. 초 파는 데를 서른 번 적었다. 방값은 한 번 잘못 적었다. 싸게 적었다.", "예약 링크를 걸고 그 밑에 초 파는 데도 적었다. 사람들이 초부터 눌렀다. 그래도 잠은 잤다.", "초를 한 통 더 사서 다시 찍었다. 이번에는 한 번에 꺼졌다. 그것도 잘됐다. 쪽지는 못 봤다."] },
  { id: "2", t: "소파부터 닦는다", x: (g) => `손님이 신발을 신은 채로 소파에 뛰어드는 6초짜리가 터졌다. 쪽지 서른여덟 통이 다 똑같이 시작한다. "그 소파 있는 방이죠?" ${g} 두 시간 남았다.`, r: [() => "서른여덟 통에 그 소파가 맞다고 답했다. 서른여덟 번째는 엄마였다. 신발 좀 벗기란다.", "예약 링크 위에 '그 소파 맞음'이라고 적었다. 쪽지가 반으로 줄었다. 나머지 반은 정말 맞냐고 묻는다. 두고 잤다.", "신발 자국을 닦고 같은 자리에서 또 찍었다. 이번에는 양말이다. 그것도 잘됐다. 쪽지는 못 봤다."] },
];
 
const FREE_X = [
  { id: "0", n: "8만", x: `"안녕하세요 사장님! 팔로워 8만 계정인데요, 하루 무료로 빌려주시면 예쁘게 올려 드릴게요." 계정을 열어 봤다. 사진은 예쁜데 댓글은 하트 모양뿐이다.` },
  { id: "1", n: "12만", x: `"저희 커플 계정이 12만이에요. 기념일에 하루만 그냥 쓰게 해 주시면 영상 두 개 올릴게요." 계정을 열어 봤다. 작년 기념일에도 다른 파티룸에 같은 말을 해 놨다.` },
  { id: "2", n: "5만", x: `"동네 맛집 소개하는 5만 계정입니다. 이번엔 공간을 소개해 보려고요. 물론 무료로요." 계정을 열어 봤다. 어제 소개한 국밥집 사장님이 댓글로 영수증을 올려 두었다.` },
];
const EV = {
  diff: { w: (s, o) => o.filter((x) => tooMuch(x) || photoOld(x)), p: 3, f: (s, rm) => { const V = [Math.round(rm.price * 0.5)  , Math.round(60 * SYN.pi(s))]; return SC("diff", rm, { v: V, title: "사진이랑 달라요", text: `${rm.name} 앞에서 전화가 왔다. "저희 도착했는데요, 여기가 그 방 맞아요?" 맞다. "사진이랑 좀... 다른데요." 뒤에서 누가 웃는 소리가 들린다. 열 명이 문 앞에 서 있다.`, choices: [ch(`오늘 요금을 깎아 주고 사진을 다시 찍는다 (−${won(V[0])})`, "\"솔직하시네요.\" 손님은 놀고 갔고, 나는 그날 밤 있는 그대로 다시 찍었다.", { cost: V[0] }), ch(`꽃이랑 조명을 사다가 방을 사진에 맞춘다 (−${won(V[1])})`, "사진을 고치는 대신 방을 고쳤다. 돈은 들었는데 방은 좋아졌다.", { cost: V[1] }), ch("\"각도 차이예요\"라고 한다", "각도로 설명할 수 있는 크기가 아니었다. 후기에 그 말이 그대로 적혔다.")] }); } },
  name: { w: (s, o) => o.filter((x) => (x.reviews || 0) >= 15), p: 2, f: (s, rm) => { const V = [Math.round(15 * SYN.pi(s))], X = txPick(s, "pr_name", NAME_X); return SC("name", rm, { v: V, title: "내 이름을 검색하면", text: X.x(rm.name), choices: [ch(`내 이름에 내가 광고를 건다 (−${won(V[0])})`, X.r[0], { cost: V[0] }), ch("단골 스무 명에게 쪽지를 돌린다", X.r[1]), ch("그냥 둔다", X.r[2])] }); } },
  viral: { w: (s, o) => (s.pr.mk.ig.on && s.pr.mk.ig.pull > 0.5 && s.t - (s.pr.mk.ig.reelT ?? -99) <= 1 ? o.filter((x) => !workish(x)) : []), p: 2, f: (s, rm) => { const X = txPick(s, "pr_viral", VIRAL_X), h = jobless(s); return SC("viral", rm, { title: "영상이 터진 주말", text: X.x(h ? "오전 청소까지" : "출근까지"), choices: [ch("잠을 줄이고 다 답한다", X.r[0](h)), ch("예약 링크를 고정 글로 걸어 둔다", X.r[1]), ch(X.t, X.r[2])] }); } },
  free: { w: (s, o) => (s.pr.mk.ig.on && s.pr.mk.ig.f >= 250 ? o : []), p: 2, f: (s, rm) => { const X = txPick(s, "pr_free", FREE_X); return SC("free", rm, { title: "공짜로 빌려주세요", text: X.x, choices: [ch("빌려준다 (감각 판정)", "", { check: { stat: "sense", dc: 55 }, ok: { eff: {}, text: "올라온 사진 밑에 \"여기 어디예요?\"가 줄줄이 달렸다. 하루 공짜가 광고보다 쌌다." }, ng: { eff: {}, text: "사진은 올라왔다. 하트는 많이 달렸는데 예약은 한 건도 없었다. 팔로워 " + X.n + " 명이 다 어디에 사는 걸까." } }), ch("지난달에 소개한 곳 예약이 얼마나 늘었는지 묻는다", "답이 없다. 읽음 표시는 있다. 진짜인지 가리는 데는 이 한 줄이 제일 빠르다."), ch("평일 반값을 제안한다", "\"그럼 수요일이요!\" 비어 있던 수요일이 팔렸다. 사진도 한 장 올라왔다.")] }); } },
  eve: { w: (s, o) => ([10, 11].includes(s.cal) ? o.filter((x) => !workish(x)) : []), p: 5, f: (s, rm) => SC("eve", rm, { title: "24일 비었나요", text: `같은 날을 묻는 쪽지가 열 통 왔다. 12월 24일 저녁. ${openN(s) > 1 ? `방이 ${openN(s)}곳인데 다들 ${jo(rm.name, "을", "를")} 찍었다.` : "방은 하나다."} 제일 먼저 온 사람은 커플 둘이고, 네 번째 사람은 열두 명이 밤새 쓰겠다고 한다.`, choices: [ch("먼저 온 커플에게 준다", "\"진짜요? 안 될 줄 알았어요!\" 이 커플이 후기를 원고지 세 장만큼 써 줬다."), ch("밤새 쓰겠다는 열두 명에게 준다", "그날 하루가 평소 토요일 두 번만큼 들어왔다. 커플에게는 미안하다고 했다."), ch("값을 제일 높게 부른 사람에게 준다", "경매가 됐다. 돈은 제일 많이 받았는데 단톡방에 그 얘기가 돌았다.")] }) },
};
function pickEv(s, r, open) { open = open.filter((x) => !x.lite);   if (!open.length) return null; const L = Object.entries(EV).map(([k, e]) => ({ k, e, o: e.w(s, open) })).filter((x) => x.o.length && s.pr.mk.evL !== x.k); if (!L.length) return null; const tot = L.reduce((a, x) => a + x.e.p, 0); let z = r.next ? r.next() * tot : r.range(0, tot); const x = L.find((y) => (z -= y.e.p) < 0) || L[0]; s.pr.mk.evL = x.k; return x.e.f(s, r.pick(x.o)); }
export function testScene(s, k) { const o = s.pr.rooms.filter((x) => x.status === "open"), rm = o[0] || s.pr.rooms[0]; if (!rm) return null; if (k === "open" || k === "title") { const R0 = s.pr.rooms, P0 = s.pr.mk.phS; s.pr.rooms = [rm]; s.pr.mk.phS = {}; const L = openScenes(s, rm); s.pr.rooms = R0; s.pr.mk.phS = P0; return L[k === "open" ? 0 : 1] || null; }   return k === "open" ? openScenes(s, rm)[0] : k === "title" ? openScenes(s, rm)[1] : k === "ig" ? igScene(s, rm, 0) : EV[k]?.f(s, rm) || null; }
export const EV_KEYS = Object.keys(EV);

export function choose(s, r, i, ok, sc, igJob) {
  const o = sc?.mk || {}, rm = s.pr.rooms.find((x) => x.id === o.id), g = s.pr.mk.ig, pi = SYN.pi(s); if (!rm) return [];
  const pay = (v, cat, j) => { const c = o.v?.[j] ?? Math.round(v * pi); s.cash -= c; addMoney(s, "exp", cat, c); return `−${won(c)}`; }, get = (v) => { const c = Math.round(v); s.cash += c; addMoney(s, "inc", "파티룸 매출", c); return `+${won(c)}`; };
  const buzz = (v) => { rm.buzz = clamp((rm.buzz || 0) + v, 0, 100); return `입소문 ${v > 0 ? "+" : "−"}${Math.abs(v)}`; }, star = (v) => { rm.rating = clamp(rm.rating + v, 2.5, 4.98); return `${rm.name} 별점 ${v > 0 ? "+" : "−"}${Math.abs(v)}`; }, fol = (v) => { if (!g.on) return ""; g.f += Math.round(v); return `팔로워 +${Math.round(v)}`; };
  const L = (...a) => a.filter(Boolean);
  if (o.k === "photo") { const k = Object.keys(PHOTO)[i] || "room"; setPage(rm, { ph: k }, s.t); keepPh(s, rm, k); return [`대표 사진: ${PHOTO[k].n}`]; }
  if (o.k === "title") { const k = Object.keys(TITLE)[i] || "mood"; setPage(rm, { ti: k }, s.t); if (s.pr.mk) s.pr.mk.tiS = k; return [`제목: ${titleOf(k, rm)}`, "안내 글은 지점 카드의 '우주공간 페이지'에서 채워요"]; }
  if (o.k === "ig") return i === 0 ? openIg(s, igJob) : [];
  if (o.k === "diff") return i === 0 ? (setPage(rm, { ph: bestPhoto(rm) }, s.t), keepPh(s, rm, rm.pg.ph), L(`할인 ${pay(rm.price * 0.5, "파티룸 환불", 0)}`, `대표 사진: ${PHOTO[rm.pg.ph].n}`, star(0.02))) : i === 1 ? L(`꾸미기 ${pay(60, "파티룸 꾸미기", 1)}`, star(0.05), (rm.pg.sig = rm.pg.fit = sigOf(rm), "")) : L(star(-0.08), buzz(-6));
  if (o.k === "name") return i === 0 ? L(`광고비 ${pay(15, "마케팅비", 0)}`, buzz(4)) : i === 1 ? (s.hp = Math.max(0, s.hp - 4), L("스태미너 −4", buzz(6))) : L(buzz(-5));
  if (o.k === "viral") return i === 0 ? (s.hp = Math.max(0, s.hp - 12), rm.dayN = 1, L("스태미너 −12", fol(60 + g.f * 0.1), get(rm.price * 2))) : i === 1 ? L(fol(40 + g.f * 0.06), get(rm.price)) : (g.pull = 1, L(fol(80 + g.f * 0.14)));
  if (o.k === "free") return i === 0 ? (ok ? L(fol(120), buzz(8)) : L(fol(15), "하루 매출을 못 받았다", pay(rm.price * 0.6 / pi, "파티룸 비용"))) : i === 1 ? (gainStat(s, "mkt", 0.8, "pr_free"), s.mental = clamp(s.mental + 3, 0, 100), ["멘탈 +3", "마케팅 감이 조금 늘었다"]) : L(get(rm.price * 0.5), fol(25));
  if (o.k === "eve") return i === 0 ? L(get(rm.price), star(0.03), buzz(6)) : i === 1 ? L(get(rm.price * 2)) : L(get(rm.price * 2.6), star(-0.04), buzz(-4));
  return [];
}
