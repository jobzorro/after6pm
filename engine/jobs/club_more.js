// 12-23 묶음 4(대표 "네 가지 다 만들기"): 취미 모임 2기 · 첫해 할 일 셋. 스위치 D.CLUBMORE_ON(끄면 아무 일도 안 하고 저장도 안 만든다)
//   ① 2기: 정원이 석 달 이어 차면 대기 명단이 말을 건다 → 반장(오래 나온 회원 셋 중 한 명)을 세우면 정원 ×1.5(러닝 40 → 60명), 반장 수고비가 나간다.
//      수고비는 2기 몫 회비에서 회원에게 쓰는 돈을 뺀 것의 절반, 2~10만. 작은 모임(와인 8명)에서 2기를 열수록 손해가 되지 않게. 자리는 1기 앞 시간에 쓰므로 대관료는 그대로.
//      석 달 동안 대기 명단이 2기 자리를 채운다. 반장마다 분위기가 다르다(LEAD). 석 달 뒤 반장 장면 하나.
//   ② 첫해: 2~4개월 차 아는 사람 데려오기(지도에서 만난 사람 창 · 모임 보드) → 5~7개월 차 찬조 → 9~12개월 차 공동 행사(자리 배정 미니게임). 못 해도 벌은 없다. 셋 다 하면 단톡방 이름을 짓는다.
// 저장(모두 s.club 안, 모임을 접으면 지운다. t_oldsave STRIP club): capRun 정원 찬 달 수 · g2 { t, l 반장, pay, f 채울 달, ev } · g2q { n 물은 횟수, t, no } · y1 { iv{인물: 1 왔다 | 0 안 왔다}, in, sp, jt, all, ask{…} } · spon { t, k } · pal { n, t } · nm
import * as D from "../defs.js";
import * as SYN from "../syn.js";
import { CHAR, won, addMoney, log, jo } from "../core.js";
import * as CL from "./club.js";

export const G2 = { run: 3, mul: 1.5, pay: [2, 10], fill: 3, again: 6, maxAsk: 3 };
export const Y1 = { iv: [1, 3], ivMax: 2, sp: [4, 6], jt: [8, 11], cash: 30, need: 3 };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), pi = (s) => SYN.pi(s), K = (s) => CL.KINDS[s.club?.kind];
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
export const on = () => !!D.CLUBMORE_ON;
export const LEAD = {
  list: { n: "출석부를 들고 다니는 회원", d: "빠진 사람에게 먼저 연락한다. 나가는 사람이 준다", leave: 0.88, join: 1, sat: 0, t: "2기 단톡방에 매주 출석표가 올라왔다. 안 나온 사람 이름 옆에는 하트가 붙었다. 그 하트가 무서워서 다들 나온다." },
  talk: { n: "어딜 가도 아는 사람이 있는 회원", d: "친구를 잘 데려온다. 새 회원이 는다", leave: 1, join: 1.18, sat: 0, t: "2기 첫날 여덟 명이 왔는데 다섯이 반장 친구였다. 나머지 셋도 그날 친구가 됐다." },
  warm: { n: "늘 먼저 와서 문 여는 회원", d: "처음 온 사람을 챙긴다. 만족도가 오른다", leave: 1, join: 1, sat: 0.5, t: "2기에는 '첫날 옆자리' 규칙이 생겼다. 처음 온 사람 옆에는 반드시 반장이 앉는다. 1기에서도 따라 하기 시작했다." },
};
const NEAR = { wine: ["와인", "맛집", "위스키", "맥주"], book: ["책", "전시", "카페", "추리 소설"], board: ["게임", "카페", "보드게임", "퍼즐"], run: ["운동", "러닝", "등산", "산책", "새벽 산책"], band: ["음악", "영화"], photo: ["전시", "여행", "카메라", "필름 카메라", "카페"], travel: ["여행", "캠핑", "맛집"], soccer: ["운동", "맥주", "야구", "농구"] };

// ───────── 2기 ─────────
export const capMul = (s) => (on() && s.club?.g2 ? G2.mul : 1);
export const cap1 = (s) => { const C = s.club, g = C.g2; if (!g) return CL.capOf(s); C.g2 = null; const v = CL.capOf(s); C.g2 = g; return v; };
const seats2 = (s) => Math.round(cap1(s) * G2.mul) - cap1(s);
const payBase = (s) => { const X = K(s), gain = seats2(s) * (CL.feeOf(s) / pi(s) - X.per); return Math.round(clamp(gain * 0.5, G2.pay[0], G2.pay[1])); };
export const g2Pay = (s) => (on() && s.club?.g2 ? Math.round((s.club.g2.pay || G2.pay[0]) * pi(s)) : 0);
export function flow(s, cap) { // 달 마감: 새 회원 · 이탈 · 만족도에 곱하고 더하는 값, 대기 명단이 채우는 몫
  const g = on() && s.club?.g2, L = g ? LEAD[g.l] : null; if (!L) return { join: 1, leave: 1, sat: 0, add: 0 };
  return { join: L.join, leave: L.leave, sat: L.sat, add: g.f > 0 ? Math.ceil(Math.max(0, cap - cap1(s)) / G2.fill) : 0 };
}
const money2 = (s) => { const C = s.club, B = CL.CL_BAL, X = K(s), P = pi(s), fee = CL.feeOf(s), a = cap1(s), b = a + seats2(s), pay = Math.round(payBase(s) * P), fix = (CL.venueOf(s) === "rent" ? B.rentPer * B.weeks * P : 0) + (C.sub ? B.subPay * P : 0) /* 대관료 · 부운영진(12-23 QA) */, m = (n) => n * fee * (C.share ? 0.85 : 1) - n * X.per * P - fix; return { a, b, m1: Math.round(m(a)), m2: Math.round(m(b) - pay), pay }; };
export function g2Scene(s) {
  const C = s.club, X = K(s), m = money2(s), w = Math.max(5, Math.min(30, (C.wait || 0) + 4)), up = (C.fi ?? 1) < CL.CL_BAL.fees.length - 1; C.g2q = { n: (C.g2q?.n || 0) + 1, t: s.t };
  return { kind: "event", tag: "취미 모임", title: "대기 명단이 말을 건다", bg: "cafe", onChoose: "cl_g2", pace: "keep", best: [],
    text: `"저희 넉 달째 기다리는 중인데요." 모르는 사람 ${w}명이 단톡방을 따로 만들었다. 이름이 '언젠가 ${X.n}'이다.\n\n지금 정원 ${m.a}명은 석 달째 꽉 찼다. ${X.venue ? "같은 자리를 한 시간 먼저 쓰면 한 반을 더 열 수 있다." : "요일을 하나 더 잡으면 한 반을 더 열 수 있다."}`,
    tbl: { head: ["", "1기만", "2기까지"], rows: [["정원", `${m.a}명`, `${m.b}명`], ["반장 수고비", "없음", won(m.pay)], ["꽉 찬 달 남는 돈", won(m.m1), won(m.m2)]].map((c) => ({ c })) },
    choices: [{ t: "2기를 연다 · 반장을 세운다", key: "open", eff: {}, text: "공지를 올렸다. '2기 모집합니다.' 8초 만에 열한 명이 손을 들었다. 넉 달 기다린 손이다." },
      ...(up ? [{ t: "한 반으로 간다 · 회비를 올린다", key: "fee", eff: {}, text: "작은 모임이 좋다는 회원이 많았다. 대신 회비를 한 칸 올렸다. 대기 단톡방 이름이 '언젠가'에서 '아마도'로 바뀌었다." }] : []),
      { t: "다음에 연다", key: "wait", eff: {}, text: "\"조금만 더 기다려 주세요.\" 읽음 표시가 한꺼번에 사라졌다." }] };
}
function leadScene(s) {
  return { kind: "event", tag: "취미 모임", title: "2기 반장을 누구로 할까", bg: "cafe", onChoose: "cl_g2l", pace: "keep", best: [], text: "2기를 맡길 사람이 필요하다. 처음부터 나온 회원 셋이 떠올랐다. 셋 다 자기는 아니라고 할 사람들이다.",
    choices: Object.entries(LEAD).map(([k, L]) => ({ t: L.n, key: k, eff: {}, text: `"제가요?" 하더니 다음 날 2기 이름표를 다 만들어 왔다.`, d: L.d })).map((c) => ({ ...c, t: `${c.t} · ${c.d}` })) };
}
function g2Later(s) {
  const L = LEAD[s.club.g2.l]; s.club.g2.ev = s.t;
  return { kind: "event", tag: "취미 모임", title: "2기의 석 달", bg: "cafe", onChoose: "cl_g2e", best: [], text: `${L.t}\n\n1기 회원이 물었다. "2기랑 언제 한번 섞여요?"`,
    choices: [{ t: `합동 뒤풀이를 연다 (−${won(Math.round(15 * pi(s)))})`, cost: Math.round(15 * pi(s)), eff: { cash: -Math.round(15 * pi(s)), cashAs: "모임 비용", hp: -3 }, text: "1기와 2기가 섞여 앉았다. 끝날 때쯤 누가 몇 기인지 아무도 몰랐다." }, { t: "단톡방만 하나로 합친다", eff: {}, text: "알림이 두 배로 늘었다. 새벽 한 시에 올라온 라면 사진에 답이 스무 개 달렸다." }] };
}

// ───────── 첫해 ─────────
const y1 = (s) => (s.club.y1 ||= { iv: {}, in: 0 });
const win = (s, W) => { const m = s.club?.months || 0; return m >= W[0] && m <= W[1]; };
export const ivOpen = (s) => on() && !!s.club?.kind && !!s.sj?.active?.includes("club") && win(s, Y1.iv) && (s.club.y1?.in || 0) < Y1.need;
const likeOf = (s, id) => (CHAR[id]?.likes || []).some((l) => (NEAR[s.club?.kind] || []).includes(l));
export function ivInfo(s, id) { // 이 사람을 부를 수 있나. null = 안 보인다
  const x = s.rel?.[id]; if (!ivOpen(s) || !x || !CHAR[id] || x.gone != null || (x.aff || 0) < 10 || s.club.y1?.iv?.[id] != null) return null;
  const like = likeOf(s, id), p = clamp(0.2 + (x.aff || 0) / 160 + (like ? 0.35 : 0) + (x.lover || x.spouse ? 0.25 : 0), 0.1, 0.95), left = Y1.ivMax - (s.club.y1?.mt === s.t ? s.club.y1.mn || 0 : 0);
  return { like, p, left };
}
export const ivList = (s) => Object.keys(s.rel || {}).map((id) => ({ id, i: ivInfo(s, id) })).filter((x) => x.i).sort((a, b) => b.i.p - a.i.p).slice(0, 6);
const YES = ["\"나 그런 데 잘 못 가는데… 몇 시라고?\"", "\"거기 간식 나와?\" 그 말이 곧 승낙이었다.", "\"딱 한 번만 가 볼게.\" 그날 다음 달 회비까지 냈다."], NO = ["\"그날 하필 약속이 있네.\" 날짜는 아직 말하지 않았다.", "\"다음에 꼭 갈게.\" 꼭이라는 말이 유난히 길었다.", "\"나 낯가리잖아.\" 처음 듣는 이야기다."];
export function invite(s, id) {
  const I = ivInfo(s, id); if (!I) return { ok: false, msg: "지금은 부를 수 없어요" }; if (I.left <= 0) return { ok: false, msg: "이번 달은 두 명까지 불렀어요" }; if (s.pending) return { ok: false, msg: "장면을 먼저 끝내세요" };
  const Y = y1(s), C = s.club; if (Y.mt !== s.t) { Y.mt = s.t; Y.mn = 0; } Y.mn++;
  const u = h01(`${s.seed}:iv:${id}:${s.t}`), yes = u < I.p, lines = [], n = CHAR[id].name; Y.iv[id] = yes ? 1 : 0;
  if (yes) { Y.in++; if (C.members < CL.capOf(s)) { C.members++; C.peak = Math.max(C.peak || 0, C.members); lines.push("회원 +1명"); } lines.push(`아는 사람 ${Y.in}/${Y1.need}명`);
    if (Y.in === Y1.need) { C.promo = (C.promo || 0) + 2.5; C.sat = clamp(C.sat + 8, 0, 100); lines.push("만족도 +8", "다음 달 새 회원 +"); log(s, "아는 사람 셋이 모임에 나왔다.", "work"); } }
  const T = yes ? YES : NO; return { ok: true, yes, msg: `${n}에게 말했다. "모임 한번 나와요." ${T[Math.floor(u * 997) % T.length]}`, lines };
}
const SPON = {
  _: [["cafe", "모퉁이 카페", "가게 사진을 석 달만 올려 달라고 한다"], ["pub", "골목 호프집", "뒤풀이를 여기서만 해 달라고 한다"], ["shop", "동네 문구점", "이름표에 가게 이름을 넣어 달라고 한다"]],
  run: [["cafe", "모퉁이 카페", "뛰고 나서 사진 한 장씩 올려 달라고 한다"], ["pub", "골목 호프집", "뒤풀이를 여기서만 해 달라고 한다"], ["shop", "동네 운동화 가게", "티셔츠 등에 가게 이름을 넣어 달라고 한다"]],
  wine: [["cafe", "모퉁이 카페", "가게 사진을 석 달만 올려 달라고 한다"], ["pub", "골목 치즈 가게", "안주를 여기서만 사 달라고 한다"], ["shop", "동네 와인 가게", "잔 받침에 가게 이름을 넣어 달라고 한다"]],
};
function sponScene(s) {
  const c = Math.round(Y1.cash * pi(s)), L = SPON[s.club.kind] || SPON._; (y1(s).ask ||= {}).sp = s.t;
  const R = { cafe: "사장님이 창가 자리를 비워 뒀다. 회원들이 사진을 잘 찍어서 가게 줄이 길어졌다. 우리 자리도 없어졌다.", pub: "뒤풀이 자리가 정해지니 2차를 고민할 일이 없어졌다. 사장님은 우리 이름을 다 외웠다. 주량까지.", shop: "가게 이름이 생각보다 크게 들어갔다. 회원들은 하루 만에 익숙해졌다." };
  return { kind: "event", tag: "취미 모임", title: "동네 가게에 찬조를 부탁한다", bg: "street", onChoose: "cl_y1", y1: "sp", best: [], text: `모임이 다섯 달째 이어지자 회원이 말했다. "이 정도면 동네 가게에서 도와줄 만도 한데요?" 세 군데를 돌아 봤다. 셋 다 좋다고 한다. 바라는 것은 셋이 다 다르다.`,
    choices: [...L.map(([k, n, d]) => ({ t: `${n} · ${d}`, key: k, eff: { cash: c, cashAs: "모임 회비" }, text: R[k] })), { t: "우리끼리 하는 게 편하다", key: "no", eff: {}, text: "회비로만 하기로 했다. 총무가 조용히 한숨을 쉬었다." }] };
}
const PAL = { wine: "강 건너 치즈 모임", book: "옆 동네 글쓰기 모임", board: "대학가 퍼즐 모임", run: "강 건너 러닝 크루", band: "옆 건물 합창단", photo: "옆 동네 스케치 모임", travel: "주말 캠핑 모임", soccer: "상대편 응원 모임" };
function jointScene(s, again) {
  const C = s.club, n = PAL[C.kind] || "옆 동네 모임"; if (!again) (y1(s).ask ||= {}).jt = s.t;
  const far = again && s.t - (C.pal.ht ?? C.pal.t) > 24; if (again) C.pal.t = s.t; // 12-24 두 해 넘은 일은 '작년'이라 하지 않는다(ht = 마지막으로 같이 연 달)
  return { kind: "event", tag: "취미 모임", title: again ? `${far ? "예전" : "작년"} 그 모임에서 온 연락` : "옆 모임과 공동 행사", bg: "studio", onChoose: "cl_y1", y1: again ? "again" : "jt", best: [],
    text: again ? `"${far ? "그때" : "작년에"} 저희 졌잖아요. ${far ? "이번에" : "올해"} 한 번 더 해요." ${n} 모임장이 먼저 연락했다. 이긴 기억이 없는데 진 쪽은 기억한다.` : `${n}에서 연락이 왔다. "저희랑 한번 같이 하실래요?" 양쪽을 합치면 처음 보는 얼굴이 절반이다. 누구를 어디에 앉히느냐가 그날을 정한다.`,
    choices: [{ t: "같이 연다", key: "go", eff: { hp: -4 }, text: "처음엔 두 줄로 갈라져 앉더니, 끝날 때는 단톡방이 하나 더 생겼다." }, { t: "이번에는 우리끼리 한다", key: "no", eff: {}, text: "\"다음에 꼭이요.\" 인사말이 아니라 달력에 적는 소리가 들렸다." }] };
}
const NAMES = { wine: ["코르크는 내가 딴다", "오늘까지만 마시는 사람들", "라벨 보고 고릅니다"], book: ["밑줄 긋는 사람들", "3장까지는 읽었습니다", "뒤풀이가 본문"], board: ["규칙은 오면 알려 드림", "한 판만 더", "주사위 탓"], run: ["어제도 뛴다고 했다", "천천히 뛰는 게 빠르다", "3km부터 진심"], band: ["박자는 마음속에", "합주실 옆방 죄송", "앙코르는 우리가 외침"], photo: ["초점은 나갔지만", "눈 감은 사진 보관소", "한 장만 더"], travel: ["짐은 내가 쌀게", "계획은 가서 세움", "다음엔 진짜 바다"], soccer: ["우리가 보면 진다", "심판 빼고 다 친구", "연장전은 우리 집"] };
function nameScene(s) {
  const L = NAMES[s.club.kind] || NAMES.book; y1(s).all = s.t;
  return { kind: "event", tag: "취미 모임", title: "단톡방 이름을 새로 짓는다", bg: "cafe", onChoose: "cl_y1", y1: "nm", best: [], pace: "keep", text: `첫해가 다 갔다. 아는 사람을 데려왔고, 찬조를 받았고, 옆 모임과 판도 벌였다. 단톡방 이름은 아직 '${K(s).n}(임시)'다. 투표를 올렸더니 셋이 남았다.`, choices: L.map((t) => ({ t: `'${t}'`, key: t, eff: { mental: 2 }, text: `단톡방 이름이 ${jo(`'${t}'`, "이", "가")} 됐다. 5분 뒤 누가 오타를 냈다. 그것도 그대로 쓰기로 했다.` })) };
}
// 공동 행사는 큰 모임이라 자리 배정 미니게임이 붙는다(club.js bigMeet)
export const isJoint = (sc, i) => sc?.onChoose === "cl_y1" && (sc.y1 === "jt" || sc.y1 === "again") && i === 0;

// ───────── 달 마감: 장면 하나(club.js month 가 부른다. 그달에 다른 사건이 없을 때만) ─────────
export function scene(s) {
  const C = s.club; if (!on() || !C?.kind) return null; const Y = C.y1 || {}, A = Y.ask || {}, q = C.g2q;
  if (!C.g2 && !q?.no && (C.capRun || 0) >= G2.run && C.members >= CL.CL_BAL.thin && (!q || (q.n < G2.maxAsk && s.t - q.t >= G2.again))) return g2Scene(s);
  if (C.g2 && !C.g2.ev && s.t - C.g2.t >= 3) return g2Later(s);
  if (!A.sp && win(s, Y1.sp)) return sponScene(s);
  if (!A.jt && win(s, Y1.jt) && C.members >= 5) return jointScene(s);
  if (!Y.all && (Y.in || 0) >= Y1.need && Y.sp && Y.jt) return nameScene(s);
  if (C.pal && (C.pal.n || 0) < 3 && s.t - C.pal.t >= 12 && C.members >= CL.CL_BAL.thin) return jointScene(s, true);
  return null;
}
export function tick(s, cap) { const C = s.club; if (!on() || !C?.kind) return; C.capRun = C.members >= cap ? (C.capRun || 0) + 1 : 0; if (C.g2?.f > 0) C.g2.f--; }
export function note(s, notes) { // 할 일이 새로 열린 달 한 줄
  const C = s.club; if (!on() || !C?.kind) return;
  if (C.months === Y1.iv[0]) notes.push("취미 모임: 아는 사람에게 \"모임 한번 나와요\" 하고 말할 수 있어요. 세 명이 오면 모임이 확 살아나요.");
}
// ───────── 고르기 ─────────
export const CHOOSE = {
  cl_g2(s, r, i, okv, sc) { const C = s.club, k = sc.choices[i]?.key; if (!C?.kind) return [];
    if (k === "open") { s.sceneQ = [leadScene(s), ...(s.sceneQ || [])]; return []; }
    if (k === "fee") { C.fi = Math.min(CL.CL_BAL.fees.length - 1, (C.fi ?? 1) + 1); C.g2q.no = 1; return [`월 회비 ${won(CL.feeOf(s))}`]; }
    return []; },
  cl_g2l(s, r, i, okv, sc) { const C = s.club, k = sc.choices[i]?.key; if (!C?.kind || C.g2 || !LEAD[k]) return []; const pay = payBase(s); C.g2 = { t: s.t, l: k, pay, f: G2.fill }; C.capRun = 0; log(s, `${jo(K(s).n, "이", "가")} 2기를 열었다.`, "work"); return [`정원 ${cap1(s)} → ${CL.capOf(s)}명`, `반장 수고비 매달 ${won(g2Pay(s))}`]; },
  cl_g2e(s, r, i) { const C = s.club; if (!C?.kind) return []; const v = i === 0 ? 6 : 2; C.sat = clamp(C.sat + v, 0, 100); return [`만족도 +${v}`]; },
  cl_y1(s, r, i, okv, sc) { const C = s.club, k = sc.choices[i]?.key, P = pi(s), out = []; if (!C?.kind) return out; const Y = y1(s), sat = (v) => { C.sat = clamp(C.sat + v, 0, 100); out.push(`만족도 ${v > 0 ? "+" : "−"}${Math.abs(v)}`); };
    if (sc.y1 === "sp") { if (k === "no") return out; Y.sp = 1; C.spon = { t: s.t, k }; C.cum += Math.round(Y1.cash * P); if (k === "cafe") { C.promo = (C.promo || 0) + 1; out.push("다음 달 새 회원 +"); } else if (k === "pub") { sat(5); out.push("석 달 동안 뒤풀이 값 절반"); } else { const c = Math.round(10 * P); s.cash += c; C.cum += c; addMoney(s, "inc", "모임 회비", c); out.push(`이름을 넣은 값 +${won(c)}`); sat(-2); } return out; }
    if (sc.y1 === "nm") { C.nm = k; sat(5); log(s, `모임 단톡방 이름을 '${jo(k + "'", "으로", "로")} 정했다.`, "work"); return out; }
    if (k !== "go") return out; const again = sc.y1 === "again"; if (!again) { Y.jt = 1; C.pal = { n: 1, t: s.t, ht: s.t }; } else { C.pal.n = (C.pal.n || 1) + 1; C.pal.ht = s.t; }
    const c = Math.max(5, Math.round(C.members * CL.feeOf(s) * 0.3)); s.cash += c; C.cum += c; addMoney(s, "inc", "모임 회비", c); out.push(`참가비 +${won(c)}`);
    const b = C.members; C.members = Math.min(Math.max(CL.capOf(s), b), b + (again ? 1 : 2)); C.peak = Math.max(C.peak || 0, C.members); if (C.members > b) out.push(`회원 +${C.members - b}명`); sat(3); out.push(...CL.mgEffect(s)); return out; },
};
export const RESET = ["capRun", "g2", "g2q", "y1", "spon", "pal", "nm"];
// 봇(sim/balance_bot.mjs): 2기는 연다 · 반장은 판 씨앗 · 나머지는 첫 선택지
export const botPick = (s, sc) => (sc.onChoose === "cl_g2l" || (sc.onChoose === "cl_y1" && sc.y1 === "sp") ? Math.floor(h01(`${s.seed}:${sc.onChoose}`) * 3) : 0);
