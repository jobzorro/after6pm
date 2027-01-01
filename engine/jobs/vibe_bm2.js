 
 
 
 
import * as D from "../defs.js";
import { jo, won } from "../core.js";
import * as BM from "./vibe_bm.js";
import * as VW from "./vibe_work.js";  

export const on = () => !!D.VB_BM2_ON && BM.on();
export const K = {
  gap: [3, 4],   app0: 2,   ftN: [2, 3],   fixN: 2,
  ftChurn: 0.008, ftChurnMax: 0.024, ftCap: 0.05, ftCapMax: 0.15,  
  paidRev: 0.08, paidMax: 3, cmpChurn: 0.006,  
  badLose: 0.04, goodBuzz: 8, chgGap: 12, chgLose: 0.15, payLose: 0.1, msU: 100, msM: 100,
  goodGap: 24, goodNote: 2, pinU: 0.03,  
};
const REQ = ["엑셀로 내보내기", "알림 문자 자동 발송", "직원 여러 명이 같이 쓰기", "월말 합계 보고서", "사진 첨부", "달력 보기", "메신저로 공유하기", "지난 기록 검색",
  "어두운 화면 모드", "자동 백업", "영수증 찍어서 입력", "예약 알림", "여러 지점 묶어 보기", "고객 명단 불러오기", "말로 입력하기", "인쇄용 양식"];  
const BAD = [["로그인이 자꾸 풀려요", "로그인 유지"], ["화면이 너무 느려요", "속도 개선"], ["글씨가 작아서 안 보여요", "큰 글씨 모드"], ["저장한 게 사라졌어요", "자동 저장"], ["버튼이 어디 있는지 모르겠어요", "첫 화면 정리"]];
 
const BAD_MORE = {
  "로그인 유지": ["어제도 로그인하고 오늘도 로그인했어요", "비밀번호를 하루에 세 번 쳐요. 이제 손이 외워요", "잠깐 전화받고 오면 남 취급을 해요", "저 어제 그 사람 맞아요. 오늘도 물어보시네요"],
  "속도 개선": ["단추를 누르고 커피를 타 왔는데 아직이에요", "동그라미 도는 걸 보다가 졸았어요", "안 눌린 줄 알고 다섯 번 눌렀더니 다섯 번 됐어요", "손님이 기다리다가 제 화면 대신 창밖을 봐요"],
  "큰 글씨 모드": ["돋보기를 샀어요. 이 앱 때문에요", "3인지 8인지 옆 사람한테 물어봐요", "글씨가 개미만 해요. 개미가 더 커요", "휴대폰을 팔 끝까지 뻗어도 모자라요"],
  "자동 저장": ["적다가 전화를 받고 왔더니 다 없어졌어요", "저장을 눌렀는데 눌렀다는 기억만 남았어요", "30분 적은 게 사라졌어요. 뭘 적었는지도 가물가물해요", "이제 종이에 먼저 적고 앱에 옮겨요. 순서가 바뀐 것 같아요"],
  "첫 화면 정리": ["첫 화면에서 5분째 서 있어요", "단추가 이렇게 많은데 제가 찾는 것만 없어요", "뭘 눌러야 시작인가요. 다 눌러 봤어요", "저희 직원은 첫 화면에 종이로 화살표를 붙였어요"],
};
const BAD_TAIL = ["아래에 '저도요'가 두 개 붙었다.", "밑에 '저만 그런 줄 알았어요'가 달렸다.", "공감이 세 개다. 하나는 내가 잘못 누른 것이다.", "처음 보는 분이다. 별은 하나 주면서 인사는 길게 했다.", "아래에 한 분이 '저는 그냥 써요'라고 적었다. 편을 들어 준 건지 모르겠다.", "쓴 시각이 새벽 두 시다. 그 시간에도 켜 보기는 한 모양이다.", "글쓴이 이름이 낯익다. 지난달에 별 다섯 개를 준 분이다."];
const FIX_R = ["\"말씀하신 부분 고치고 있어요.\" 답글을 달았다.", "\"보신 게 맞습니다. 고치는 중입니다.\" 답글 밑에 '오'라는 한 글자가 달렸다.", "답글에 날짜를 적었다가 지우고 '곧'이라고 적었다. 코디가 '곧'은 며칠이냐고 묻는다.", "나도 똑같이 해 봤다. 정말 그렇다. \"저도 방금 당했습니다. 고칠게요.\" 이렇게 답글을 달았다.",
  "할 일 맨 위에 적고 그 종이를 찍어 답글에 붙였다. 글씨를 걱정하는 댓글이 하나 달렸다.", "\"별 하나 잘 받았습니다. 고쳐서 돌려 드릴게요.\" 그분이 웃는 얼굴로 답했다.", "답글을 세 번 고쳐 썼다. 변명을 빼고 나니 한 줄이 남았다. \"고치겠습니다.\"", "어느 화면이냐고 물었더니 5분 만에 사진이 여섯 장 왔다. 물어 주기를 기다린 모양이다.", "고칠 날을 달력에 적고 그 날짜를 답글에도 적었다. 이제 두 군데서 나를 본다."];
const BAD_P = ["다른 사람은 잘만 쓰던데. 리뷰는 그대로 남았다.", "읽고 창을 닫았다. 며칠 뒤에 보니 '저도요'가 하나 늘었다.", "지금은 손이 없다. 답글 칸에서 커서만 깜박이다 말았다.", "별 하나는 별 하나로 두기로 했다. 자기 전에 한 번 더 읽었다.", "코디가 답글을 써 왔는데 안 올렸다. 고치지도 않을 거면서 글만 다정했다."];
const REQ_R = {
  build: ["요청 게시판에 '만드는 중' 딱지를 붙였다.", "공책에 적고 코디에게도 적어 줬다. 둘이 적은 게 조금 다르다. 코디 쪽이 더 크다.", "\"됩니다. 지금부터요.\" 이렇게 답했더니 공감이 하나 더 붙었다.", "제목 옆에 '하는 중'을 달았다. 한 분이 벌써 잘 쓰고 있다고 적었다. 아직 안 만들었다."],
  paid: ["\"프리미엄 기능으로 준비 중입니다.\" 공감 수가 조금 줄었다.", "\"돈을 조금 받겠습니다.\" 솔직하게 적었다. '조금'이 얼마냐는 댓글이 바로 달렸다.", "값을 붙이겠다고 알렸다. 답글이 한동안 없다가 하나 달렸다. '아.'"],
  pass: ["좋은 생각이지만 지금은 손이 모자라다.", "'검토하겠습니다'라고 적었다. 남한테 이 말을 들었을 때는 안 된다는 뜻이었다.", "종이에 적어만 뒀다. 그렇게 적어 둔 종이가 벌써 한 묶음이다."],
};
const vh = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const roll = (s, k, L) => L[(Math.floor(vh(`${s.seed}:${s.ng?.n || 1}:vc:${k}`) * L.length) + Math.floor(s.t / 6)) % L.length];
const GOOD = ["덕분에 퇴근이 30분 빨라졌어요.", "옆 가게 사장님한테도 알려 줬어요.", "이거 없을 땐 어떻게 일했나 몰라요.", "종이 장부를 드디어 버렸어요.",
  "엄마도 혼자 쓰세요. 그게 제일 신기해요.", "광고가 안 떠서 좋아요. 계속 이대로만요.", "월말 정산이 하루에서 한 시간이 됐어요.", "버튼이 딱 필요한 것만 있어서 좋아요.",
  "직원들한테 설명 안 했는데 다들 알아서 써요.", "업데이트할 때마다 뭐가 바뀌었는지 알려 줘서 고마워요.", "처음엔 반신반의했는데 석 달째 매일 켜요.", "만드신 분 밥 한번 사 드리고 싶어요."];  
const GOOD_TAIL = ["캡처해서 휴대폰 사진첩에 넣어 뒀다.", "{wk:출근길에|아침에} 두 번 더 읽었다.", "답글 창을 열어 놓고 한참 무슨 말을 쓸지 골랐다.", "별 다섯 개 옆에 사진도 한 장 붙어 있다. 실제로 쓰는 화면이다."];
const SAY_REQ = ["\"{f} 기능만 있으면 매일 쓸 것 같아요.\"", "\"혹시 {f}도 돼요? 돈 더 내라면 낼게요.\"", "\"다 좋은데 {f이} 없어서 아직 엑셀을 같이 써요.\""];  
 
const REQ_Q = ["친구랑 점수 겨루기", "랭킹판", "오늘의 문제", "틀린 문제 다시 풀기", "배경 음악 끄기", "점수 자랑하기", "연습 판", "한 손 모드", "문제 직접 만들기", "쉬운 난이도", "더 어려운 난이도", "지난 기록 보기", "단체방에 초대하기", "캐릭터 꾸미기", "광고 보고 한 판 더", "이어서 하기"];
const SAY_REQ_Q = ["\"{f} 기능만 있으면 매일 할 것 같아요.\"", "\"혹시 {f}도 돼요? 친구들이 기다려요.\"", "\"다 좋은데 {f이} 없어서 세 판 하고 껐어요.\""];
const GOOD_Q = ["이거 하다가 내릴 역을 두 번 지나쳤어요.", "온 가족이 설거지 내기를 이걸로 해요.", "한 판만 하려고 했는데 새벽 두 시예요.", "점수 캡처해서 단체방에 올렸더니 다들 깔았어요.", "설명 안 읽어도 바로 되는 게 좋아요.", "회의 시작 전에 다 같이 한 판씩 해요.", "딸한테 졌어요. 다시 도전합니다.", "처음엔 유치했는데 석 달째 매일 켜요."];
const fillF = (t, f) => t.replace("{f이}", jo(f, "이", "가")).replace("{f}", f);
const reqL = (A) => (A.prob === "quiz" ? REQ_Q : REQ);
 
const AD_G = "광고가 안 떠서 좋아요. 계속 이대로만요.", goodOf = (r, A) => { const g = r.pick(GOOD); return A.prob === "quiz" ? GOOD_Q[GOOD.indexOf(g) % GOOD_Q.length] : g === AD_G && A.pay === "ad" ? "공짜로 이 정도면 광고쯤은 봐 드려야죠." : g; };

export const FEAT_ALL = () => [...REQ, ...REQ_Q, ...BAD.map((x) => x[1])];  
const live = (A) => A && A.st === "live" && !(A.hold > 0);
const nFt = (A, paid) => (A?.ft || []).filter((x) => !!x.paid === !!paid).length;
 
export const capK = (A) => (on() ? 1 + Math.min(K.ftCapMax, K.ftCap * nFt(A, false)) : 1);
export const churnD = (A) => (on() ? -Math.min(K.ftChurnMax, K.ftChurn * nFt(A, false)) + K.cmpChurn * (A?.cmp || 0) : 0);
export const revK = (A) => (on() ? 1 + K.paidRev * Math.min(K.paidMax, nFt(A, true)) : 1);

 
const NOTICK = typeof process !== "undefined" && process.env?.VBVOICE === "0";  
export function tick(s, r, scenes, apps, notes) {
  if (!on() || !s.vibe || NOTICK) return;
  if (scenes.some((x) => x?.kind === "event" || x?.tag === "바이브코딩") || (s.sceneQ || []).some((x) => x?.kind === "event" || x?.tag === "바이브코딩") || s.pending?.kind === "event") return;
  const V = s.vibe; if (s.t - (V.vcT ?? -99) < (V.vcG || K.gap[0])) return;
  const L = apps.filter((x) => live(x) && s.t - (x.lt ?? x.t0 ?? s.t) >= K.app0).sort((a, b) => (a.vcT ?? -99) - (b.vcT ?? -99)), A = L.find((x) => !x.fq) || L[0]; if (!A) return;  
  V.vcT = A.vcT = s.t; V.vcG = r.int(...(VW.on() ? VW.VW.voice : K.gap));  
  const reqOk = !A.fq && reqL(A).some((x) => !has(A, x)), badOk = !A.fq && BAD.some(([, f]) => !has(A, f));
  const w = r.range(0, 1), bad = 0.25 + 0.1 * Math.min(3, A.cmp || 0);
  if (reqOk && w < 0.45) scenes.push(reqScene(s, r, A));
  else if (badOk && w >= 0.45 && w < 0.45 + bad) scenes.push(badScene(s, r, A));
  else if (s.t - (V.gdT ?? -99) >= K.goodGap || !notes) { V.gdT = s.t; scenes.push(goodScene(s, r, A)); }  
  else { A.buzz = Math.min(80, (A.buzz || 0) + K.goodNote); notes.push(`바이브코딩: ${jo(`'${A.nm}'`, "에", "에")} 별 다섯 개 리뷰. "${goodOf(r, A)}" 화제 +${K.goodNote}`); }  
}
const has = (A, f) => (A.ft || []).some((y) => y.f === f) || A.fq?.f === f;  
 
const sc0 = (s, A, x) => { s._vbX = { id: A.id }; return { kind: "story", tag: "바이브코딩", vbId: A.id, onChoose: "vb_voice", ...x }; };
function reqScene(s, r, A) {
  const f = r.pick(reqL(A).filter((x) => !has(A, x))), n = r.int(K.ftN[0], K.ftN[1]);
  return sc0(s, A, { title: "사용자 목소리: 기능 요청", vk: { k: "req", f, n },
    text: `${jo(`'${A.nm}'`, "의", "의")} 문의함에 글이 하나 올라왔다. ${fillF(r.pick(A.prob === "quiz" ? SAY_REQ_Q : SAY_REQ), f)} 비슷한 글에 공감이 몇 개 붙어 있다.`,
    choices: [
      { t: `만든다 (기능 업데이트 ${n}번 · 해지 ↓ · 한도 ↑)`, eff: {}, text: roll(s, "rb", REQ_R.build), key: "build" },
      { t: `유료 기능으로 판다 (기능 업데이트 ${n}번 · 매출 ↑ · 불만이 쌓인다)`, eff: {}, text: roll(s, "rp", REQ_R.paid), key: "paid" },
      { t: "넘긴다", eff: {}, text: roll(s, "rn", REQ_R.pass), key: "pass" },
    ] });
}
function badScene(s, r, A) {
  const [say0, f] = r.pick(BAD.filter(([, x]) => !has(A, x))), say = roll(s, "bs" + f, [say0, ...(BAD_MORE[f] || [])]);
  return sc0(s, A, { title: "사용자 목소리: 불만", vk: { k: "bad", f, n: K.fixN },
    text: `${jo(`'${A.nm}'`, "에", "에")} 별점 하나짜리 리뷰가 달렸다. "${say}" ${A.cmp ? "유료 기능 이야기도 섞여 있다. \"돈 받는 기능만 늘어요.\"" : roll(s, "bt", BAD_TAIL)}`,
    choices: [
      { t: `고친다 (기능 업데이트 ${K.fixN}번 · 해지 ↓${A.cmp ? " · 불만 하나 풀림" : ""})`, eff: {}, text: roll(s, "bf", FIX_R), key: "fix" },
      { t: "넘긴다 (사용자 조금 이탈)", eff: {}, text: roll(s, "bp", BAD_P), key: "pass" },
    ] });
}
function goodScene(s, r, A) {
  const g = goodOf(r, A), u = Math.max(2, Math.round((A.users || 0) * K.pinU));
  return sc0(s, A, { title: "사용자 목소리: 칭찬", vk: { k: "good", u },
    text: `${jo(`'${A.nm}'`, "에", "에")} 별 다섯 개짜리 리뷰가 달렸다. "${g}" ${A.fq ? `아래에 '${A.fq.f}' 소식도 기다린다는 말이 붙어 있다.` : GOOD_TAIL[(A.rvN = (A.rvN || 0) + 1) % GOOD_TAIL.length]}`,
    choices: [
      { t: `후기를 더 부탁한다 (화제 +${K.goodBuzz})`, eff: {}, text: "\"리뷰 하나만 남겨 주시면 큰 힘이 돼요.\" 몇 사람이 진짜로 남겨 줬다.", key: "rv" },
      { t: "고맙다고 답한다 (멘탈 +3)", eff: { mental: 3 }, text: "답글을 쓰다 혼자 웃었다.", key: "thx" },
      { t: `${{ store: "장터 화면", web: "첫 화면", plat: "입점 소개 글", direct: "소개서", msg: "봇 첫인사" }[BM.chOf(A)]} 맨 위에 이 리뷰를 걸어 둔다 (사용자 +${u})`, eff: {}, text: BM.chOf(A) === "store" ? "앱 소개 첫 장에 리뷰를 캡처해 넣었다. 처음 보는 사람이 '받기'를 누르는 일이 조금 늘었다." : "맨 윗줄에 리뷰를 그대로 옮겨 적었다. 구경만 하고 나가던 사람이 조금 줄었다.", key: "pin" },
    ] });
}
 
export function pick(s, A, i, sc) {
  const v = sc?.vk || {}, k = sc?.choices?.[i]?.key; if (!A || !k) return [];
  if (k === "build" || k === "paid" || k === "fix") { A.fq = { f: v.f, n: v.n || K.fixN, d: 0, ...(k === "paid" ? { paid: 1 } : {}), ...(k === "fix" ? { fix: 1 } : {}) }; return [`'${v.f}' 만들기 0/${A.fq.n} · 앱 카드의 '기능 업데이트'로 채워요`]; }
  if (k === "pass" && v.k === "bad") { const lost = Math.round((A.users || 0) * K.badLose); A.users = Math.max(0, (A.users || 0) - lost); return lost ? [`사용자 ${lost}명이 떠났다`] : ["떠난 사람은 없었다"]; }
  if (k === "rv") { A.buzz = Math.min(80, (A.buzz || 0) + K.goodBuzz); A.rvB = (A.rvB || 0) + 1; return [`화제 +${K.goodBuzz}`]; }
  if (k === "pin") { const u = Math.max(0, Math.round(v.u || 0)); A.users = (A.users || 0) + u; A.best = Math.max(A.best || 0, A.users); return u ? [`사용자 +${u}명`] : []; }  
  return [];
}
 
export function featStep(s, A, u) {
  if (!on() || !A?.fq) return [];
  const q = A.fq; q.d = Math.round((q.d + Math.max(0.5, u)) * 10) / 10; if (q.d < q.n) return [`'${q.f}' ${Math.min(q.d, q.n)}/${q.n}`];
  A.ft = A.ft || []; A.ft.push({ f: q.f, t: s.t, ...(q.paid ? { paid: 1 } : {}) }); if (A.ft.length > 12) A.ft.shift(); delete A.fq;
  if (q.paid) A.cmp = (A.cmp || 0) + 1; else if (q.fix && A.cmp > 0) A.cmp--;
  return [q.paid ? `유료 기능 '${q.f}' 출시 · 매출 +${Math.round(K.paidRev * 100)}%` : `${jo(`'${q.f}'`, "을", "를")} 넣었다 · 해지 ↓ · 한도 ↑`];
}

 
export const chgOk = (s, A) => on() && live(A) && s.t - (A.bmT ?? A.lt ?? A.t0 ?? s.t) >= K.chgGap;
export function change(s, A, kind, v, ctx) {
  if (!chgOk(s, A)) return { ok: false, msg: "지금은 바꿀 수 없어요" };
  const out = []; if (!A.ch) { A.ch = BM.chOf(A); A.pr = A.pr || "log"; }  
  if (kind === "ch") {
    if (!BM.CH[v] || v === A.ch) return { ok: false, msg: "다른 곳을 골라요" };
    if (v === "store" && ctx.webOnly) return { ok: false, msg: "웹·노코드로 만든 앱은 앱 장터에 못 올려요" };
    const from = BM.CH[A.ch].n; A.ch = v; A.web = v === "web"; const fee = BM.chFee(s, A, ctx.pi, ctx.expense);
    const lost = Math.round((A.users || 0) * K.chgLose); A.users = Math.max(0, (A.users || 0) - lost);
    const good = BM.FIT[A.who]?.[0] === v; A.buzz = Math.min(80, (A.buzz || 0) + (good ? 15 : 5));
    out.push(`${from} → ${BM.CH[v].n}`, ...(lost ? [`옮기다 사용자 ${lost}명 이탈`] : []), ...(fee ? [fee.replace("출시 비용", "옮기는 비용")] : []), ...(good ? ["딱 맞는 곳이다. 화제 +15"] : []));
  } else if (kind === "pay") {
    if (!ctx.PAYS[v] || v === A.pay) return { ok: false, msg: "다른 방식을 골라요" };
    const from = ctx.PAYS[A.pay]?.n || "전 방식"; A.pay = v; if (A.price == null) A.price = 2;
    const lost = Math.round((A.users || 0) * K.payLose); A.users = Math.max(0, (A.users || 0) - lost);
    out.push(`${from} → ${ctx.PAYS[v].n}`, ...(lost ? [`바뀐 가격표에 사용자 ${lost}명 이탈`] : []));
  } else return { ok: false, msg: "바꿀 칸을 골라요" };
  A.bmT = s.t; A.chg = (A.chg || 0) + 1;
  return { ok: true, lines: out, msg: `${jo(`'${A.nm}'`, "의", "의")} BM을 바꿨다. ${out[0]}` };
}

 
export const cleanName = (nm) => { const x = String(nm ?? "").replace(/\s+/g, " ").trim(); return x.length >= 2 && x.length <= 16 ? x : null; };

 
const MSN = { pay1: (A) => (A.pay === "ad" ? "첫 광고 수익" : "첫 유료 사용자"), u100: () => "사용자 100명", m100: () => "월 매출 100만" };
const MSL = { pay1: (A) => (A.pay === "ad" ? "첫 광고 수익이 들어왔다" : "첫 유료 사용자가 생겼다"), u100: () => "사용자가 100명을 넘었다", m100: () => "월 매출이 100만을 넘었다" };
export function msTick(s, A, rev, notes) {
  if (!on() || !A || A.st !== "live") return;
  const old = !A.ms && s.t - (A.lt ?? A.t0 ?? s.t) >= 2; const M = (A.ms = A.ms || {});  
  if (old) { if (rev > 0) M.pay1 = -1; if ((A.users || 0) >= K.msU || (A.best || 0) >= K.msU) M.u100 = -1; if (rev >= K.msM) M.m100 = -1; return; }
  const hit = (k, c) => { if (c && M[k] == null) { M[k] = s.t; notes.push(`이정표: '${A.nm}' ${MSL[k](A)}`); } };
  hit("pay1", rev > 0); hit("u100", (A.users || 0) >= K.msU); hit("m100", rev >= K.msM);
}
 
export function msList(A) {
  const M = A?.ms || {}, t0 = A?.t0 ?? 0;
  return Object.keys(MSN).filter((k) => M[k] != null && M[k] >= 0).sort((a, b) => M[a] - M[b]).map((k) => ({ k, n: MSN[k](A), mo: Math.max(0, M[k] - t0) }));
}
export const ftList = (A) => (A?.ft || []).map((x) => ({ f: x.f, paid: !!x.paid }));

 
 
 
export const RV = { rest: 36  , gap: 9  , wFold: 0.6  , sellK: 14  , take: 0.1, swap: 0.05 };
export const RV_N = ["원조", "반값", "만능", "옆집", "착한", "진짜", "국민", "번개"];
export const RV_P = { store: "앱 장터에", web: "검색 결과에", plat: "업종 플랫폼에", direct: "거래처 책상에", msg: "단톡방에" };
export const RV_T = {
  1: { t: "{R이} 나타났다", again: "이번에는 {R}", x: [
    "누가 링크를 보냈다. \"이거 {A이랑} 똑같던데요? 훨씬 싸고.\" 이름은 {R}. 화면 배치까지 닮았다. 내가 낸 오타까지 그대로 있다.",
    "{P} {R이} 올라왔다. 소개 글 첫 줄이 내 소개 글 첫 줄이다. 조사 하나만 바꿨다. 만드는 데 일주일이면 되는 시대다.",
    "문의가 하나 왔다. \"{A과} {R} 중에 뭐가 원래 거예요?\" 찾아보니 열흘 전에 나온 앱이다. 버튼 순서가 똑같다.",
    "광고가 하나 떴다. {R}. 문구가 솔직하다. \"{A} 쓰던 분은 새로 배울 게 없습니다.\" 열어 봤다. 정말 하나도 없다.",
    "{W} 한 분이 전화로 따졌다. 어제 바꾼 화면이 왜 도로 돌아갔느냐고 한다. 한참 맞춰 보니 그분이 켠 앱은 {R}. 내 것인 줄 알고 사흘을 썼단다.",
    "{P} 또 비슷한 앱이 올라왔다. {R}. 도움말을 읽다가 멈췄다. 맨 밑에 내 메일 주소가 그대로 있다. 문의가 벌써 두 통 와 있다. 저쪽 문의다."] },
  2: { t: "{R이} 따라붙는다", x: [
    "내가 넣은 기능이 {R}에도 생겼다. 나흘 걸렸다. 사용 설명은 저쪽이 더 친절하다. 저쪽 사용자가 {U}명까지 왔다.",
    "{R} 후기를 몰래 읽었다. \"{A} 쓰다가 넘어왔어요. 거의 똑같은데 답장이 빨라요.\" 저쪽 사용자 {U}명. 답장이 밀린 게 두 통 있다.",
    "{W} 모임에 {R} 스티커가 돌았다. 스티커까지는 생각을 못 했다. 저쪽 사용자가 {U}명이라고 한다."] },
  3: { t: "{A과} {R}, 나란히 놓였다", x: [
    "{W} 단체방에 비교 글이 올라왔다. \"{A} 대 {R}, 뭐가 나아요?\" 댓글 서른여섯 개. 열여덟 대 열여덟이다. 다들 다음 댓글을 기다린다.",
    "{W} 사이에서 유명한 채널이 두 앱을 나란히 놓고 써 보는 영상을 올렸다. 보는 건 셋. 값, 속도, 답장. 마지막 말은 \"다음 달에 다시 비교할게요\"였다.",
    "{W} 한 분이 표를 그려 보냈다. {A과} {R}, 스무 가지를 견줬다. 열 대 열이다. 마지막 칸 '만든 사람 인상'은 비어 있다. 둘 다 본 적이 없단다.",
    "{W} 모임에서 손을 들어 정했단다. {A} 열하나, {R} 열하나. 모인 사람은 스물하나다. 한 분이 두 번 들었다. 둘 다 돈을 내고 쓴단다."] },
  fold: { t: "{R}의 마지막 공지", x: ["{R} 첫 화면에 공지가 떴다. \"이번 달까지만 운영합니다. 그동안 감사했습니다.\" 맨 아래 작은 글씨로 {A을} 써 보라고 적혀 있다. 링크까지 걸려 있다.",
    "{R}에서 단체 문자가 왔다. \"이번 달 말에 문을 닫습니다. 앞으로는 {A을} 쓰세요. 저희도 그걸 보고 만들었습니다.\" 받는 사람에 나도 있다. 몰래 구경하느라 가입해 둔 번호다."] },
  offer: { t: "{R}에서 온 메일", x: ["{R} 쪽에서 메일이 왔다. \"서로 베끼는 거 그만하고 합치시죠. {A을} 저희가 사겠습니다.\" 그동안 서로 베낀 기능이 열한 개라는 표가 붙어 있다. 세어 보니 맞다.",
    "{R} 쪽에서 봉투가 왔다. 편지는 한 줄이다. \"{A을} 사겠습니다. 따라 만드는 것보다 싸더라고요.\" 뒷장에 나를 보고 고친 날짜가 서른 줄 적혀 있다. 나보다 꼼꼼하다."] },
  peace: { t: "{R} 만든 사람", x: ["개발자 모임 뒤풀이에서 옆자리 사람이 먼저 인사했다. \"저 {R} 만든 사람이에요.\" 3초쯤 조용했다. 둘이 동시에 말했다. \"그쪽 때문에 잠을 못 잤어요.\"",
    "{W} 모임에 갔더니 이름표 하나가 눈에 들어온다. {R}. 저쪽도 내 이름표를 읽었다. 둘 다 손으로 이름표를 가렸다. 저쪽이 먼저 손을 내렸다. \"어느 쪽이 베낀 분이세요?\""] },
  gone: ["{A} 자리가 비자 {R} 쪽에서 짧은 메일이 왔다. \"덕분에 많이 배웠습니다.\"", "{A} 이야기가 끝나고 얼마 뒤 {R} 소개 글 첫 줄이 바뀌었다. 이제 베낄 데가 없나 보다."],
  one: "{A과} 비슷한 앱이 하나 생겼다. 내 사용자 몇이 구경하러 갔다가 돌아왔다",
  more: ["{A과} 비슷한 앱이 벌써 {N}개째다. 이번 것은 아이콘 색까지 같다", "{A} 따라 만든 앱이 또 하나 늘었다. {N}개째다. 사용자 몇이 구경하러 갔다", "{A} 문의함에 링크가 하나 왔다. \"이거랑 비슷한 거 또 봤어요.\" {N}개째다"],
};
 
export function rvFill(t, x) {
  const J = { 이: ["이", "가"], 과: ["과", "와"], 을: ["을", "를"], 이랑: ["이랑", "랑"] };
  return t.replace(/\{([AR])(이랑|이|과|을)\}/g, (_, k, j) => jo(`'${x[k]}'`, ...J[j])).replace(/\{([AR])\}/g, (_, k) => `'${x[k]}'`).replace(/\{([WUPN])\}/g, (_, k) => x[k] ?? "");
}
