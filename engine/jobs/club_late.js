// 12-23 취미 모임의 새 장면 두 갈래(대표 "취미모임, 취미개척 추천대로해줘")
//   ① 모임 첫날(cl_day): 모임을 처음 만든 날 한 번. 의자 여덟 개, 온 사람 셋
//   ② 오래된 모임(cl_lt): 취미 개척으로 안 가고 모임만 하는 판은 40~45세에 새 장면이 판당 5.6개, 45~50세에 3.9개뿐이었다 → 39.5세부터 하나씩, 한 판에 한 번씩
//   난수를 쓰지 않는다. 그달에 다른 사건이 있으면 다음 달로 미룬다(club.js month 가 부른다).
// 저장: s.club.d1 = 첫날 장면을 본 달 · s.club.lt = { t 마지막 달, d {id: 달} } (t_oldsave STRIP club). 모임을 접고 다시 열어도 남는다(같은 장면을 두 번 안 낸다)
import * as SYN from "../syn.js";
import { won } from "../core.js";
import * as CL from "./club.js";

export const LT = { from: 39.5, end: 49.4, gap: [8, 15], thin: 6 }; // 나이 · 장면 간격(남은 달 ÷ 남은 장면) · 회원이 이보다 적으면 안 낸다
const pi = (s) => SYN.pi(s), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ageAt = (s) => (s.startAge ?? 27) + s.t / 12;
const K = (s) => CL.KINDS[s.club?.kind];

export function dayScene(s) {
  const C = s.club, X = K(s); if (!C || !X || C.d1 != null || C.peak > 0) return null; C.d1 = s.t;
  const come = C.members > 3 ? `온다던 ${C.members}명 가운데 셋이 왔다.` : "셋이 왔다.";
  return { kind: "event", tag: "취미 모임", title: "모임 첫날", bg: X.venue ? "studio" : "street", onChoose: "cl_day",
    text: X.venue ? `한 시간 먼저 가서 의자를 여덟 개 깔았다. 이름표도 여덟 장 썼다. 일곱 시 이십 분, ${come}\n\n빈 의자 다섯 개가 유난히 크다. 셋 중 하나가 물었다. "저희가 일찍 온 거죠?"`
      : `공지에는 여덟 명이라고 적었다. 김밥도 여덟 줄 샀다. 일곱 시 이십 분, ${come}\n\n남은 김밥 다섯 줄이 유난히 무겁다. 셋 중 하나가 물었다. "저희가 일찍 온 거죠?"`,
    choices: [{ t: X.venue ? "빈 의자를 접고 넷이 바짝 붙어 앉는다" : "김밥을 두 줄씩 나눠 준다", eff: { mental: 2 }, text: "넷이니까 다들 말할 차례가 자주 왔다. 끝날 때 한 사람이 다음 주 날짜를 먼저 물었다." },
      { t: "\"네, 다들 좀 늦네요\" 하고 웃는다", eff: { mental: -1 }, text: "아홉 시까지 아무도 더 안 왔다. 셋은 다 알고 있었다. 다음 주에도 그 셋이 왔다." }] };
}
export function dayChoose(s, i) { const C = s.club; if (!C?.kind) return []; const v = i === 0 ? 4 : 2; C.sat = clamp(C.sat + v, 0, 100); return [`만족도 +${v}`]; }

// c: [선택지 글, 결과 글, 효과 { sat 만족도 · mem 회원 · cash 만원(물가를 곱한다) · mental · hp }] · ok(T): m 모임 달 수 · n 회원 · rent 자리를 빌리나 · quit 회사를 나왔나
export const LIST = [
  { id: "young", t: "\"혹시 나이 제한 있나요?\"", x: "가입 문의가 왔다. 스물셋이라고 한다. \"혹시 나이 제한 있나요? 제가 너무 어릴까 봐요.\" 단톡방에 옮겼더니 답이 열두 개 달렸다. 제일 많은 건 '우리가 늙은 거였어?'다.",
    c: [["\"제한 없어요. 우리가 문제죠\"라고 답한다", "첫날 그 회원이 모두를 '선생님'이라고 불렀다. 둘째 주에 '형, 언니'가 됐다. 정확히는 나만 아직 '선생님'이다.", { sat: 3, mem: 1 }], ["또래가 있는 다른 모임을 알려 준다", "\"친절하시네요.\" 그 말이 하루 종일 마음에 걸렸다. 저녁에 누가 물었다. \"그 친구 왜 안 받았어요?\"", { sat: -2 }]] },
  { id: "eyes", t: "글씨가 작아졌다", x: "{K} 출석부를 펴는데 이름이 안 읽힌다. 팔을 뻗으니 보인다. 앞에 앉은 회원도 팔을 뻗고 있다. 눈이 마주쳤다. 둘 다 아무 말도 안 했다.",
    c: [["출석부를 큰 글씨로 다시 뽑는다", "한 장이던 게 세 장이 됐다. 아무도 이유를 묻지 않았다. 다들 편해했다.", { sat: 3, mental: 1 }], ["돋보기를 하나 사서 돌려 쓴다 ({돈})", "모임 물품 목록에 돋보기가 생겼다. 제일 자주 빌려 가는 사람은 나다.", { cash: -4, sat: 2, mental: 2 }]] },
  { id: "card", ok: (T) => T.n >= 10, t: "모임장님께", x: "봉투에 '모임장님께'라고 적혀 있다. 청첩장이다. 이 모임에서 만난 두 사람이다. 둘이 사귀는 걸 나만 몰랐다고 한다. 회원 전원이 고개를 끄덕였다.",
    c: [["축의금을 내고 모임 이름으로 화환을 보낸다 ({돈})", "식장 입구에 우리 모임 이름이 걸렸다. 하객 둘이 화환을 찍어 가더니 다음 주에 가입했다.", { cash: -20, sat: 5, mem: 1 }], ["축가를 회원끼리 준비한다 (스태미너 −4)", "음이 네 갈래로 갈라졌다. 신랑이 제일 먼저 웃음을 터뜨렸다. 신부는 끝까지 참았다.", { hp: -4, sat: 6, mental: 3 }]] },
  { id: "closed", ok: (T) => T.rent, t: "늘 가던 자리", x: "몇 해째 빌리던 곳 문에 종이가 붙었다. '이번 달까지만 합니다.' 사장님이 구석 의자를 가리켰다. \"저거 늘 앉으셨잖아요. 가져가실래요?\"",
    c: [["의자를 들고 온다 (스태미너 −2)", "버스에서 의자를 안고 서 있었다. 누가 자리를 양보했다. 의자가 있다고 했다.", { hp: -2, mental: 3, sat: 2 }], ["마지막 모임을 거기서 크게 한다 ({돈})", "사장님도 앉혀서 같이 놀았다. 새로 옮긴 데는 다음 주부터다. 더 가깝고 더 비싸다.", { cash: -15, sat: 5 }]] },
  { id: "moved", ok: (T) => T.m >= 48 && T.n >= 10, t: "지방에서 온 전화", x: "이사 간 회원에게서 전화가 왔다. \"여기도 하나 열었어요. 이름은 똑같이 써도 돼요?\" 벌써 간판 사진을 보냈다. 우리 모임 이름 옆에 '남부 지부'라고 적혀 있다.",
    c: [["써도 된다고 하고 첫날 내려간다 ({돈})", "기차로 세 시간. 의자 여덟 개에 다섯이 왔다. 내 첫날보다 많다고 하니 다들 좋아했다.", { cash: -12, mental: 4 }], ["\"지부 말고 본점 하세요\"라고 한다", "\"그럼 거기가 지부예요?\" 그렇게 됐다. 이제 우리가 지부다.", { mental: 2, sat: 2 }]] },
  { id: "junior", t: "아는 얼굴이 가입했다", x: "가입 신청서에 아는 이름이 있다. 회사에서 내 밑에 있던 후배다. 직업란에는 '회사원', 가입 이유에는 '회사 사람 없는 곳에 가고 싶어서'라고 적혀 있다.",
    c: [["문 앞에서 먼저 손을 흔든다", "후배가 문을 열었다가 닫았다가 다시 열었다. \"선배님이 여기 왜 계세요?\" 여기선 내가 제일 오래됐다고 했다.", { sat: 2, mental: 2, mem: 1 }], ["다른 요일을 권하는 문자를 보낸다", "답장이 왔다. '배려 감사합니다 선배님.' 누군지 이미 알고 있었다.", { mental: 1 }]] },
  { id: "absent", ok: (T) => T.m >= 36, t: "석 달째 빈 이름", x: "한 번도 안 빠지던 회원이 석 달째 안 온다. 회비는 꼬박꼬박 들어온다. 단톡방 숫자도 하나가 안 지워진다.",
    c: [["집 앞에 가서 전화한다 (스태미너 −2)", "병원에 있었다고 한다. \"회비 안 내면 진짜 끝나는 것 같아서요.\" 다음 주에 지팡이를 짚고 왔다. 다들 의자를 하나씩 밀어 줬다.", { hp: -2, sat: 5, mental: 2 }], ["받은 회비를 돌려주며 안부를 묻는다 ({돈})", "한 시간 뒤 다시 입금됐다. 보낸 사람 이름 칸에 '자리맡아둠'이라고 적혀 있었다.", { cash: -8, sat: 3, mental: 2 }]] },
  { id: "kid", t: "따라온 아이", x: "회원 하나가 아이를 데려왔다. 맡길 데가 없었다고 한다. 아이가 {K} 사람들을 한 바퀴 보더니 물었다. \"여기는 어른들이 왜 이렇게 좋아해요?\"",
    c: [["아이에게 오늘의 심판을 맡긴다", "아이는 공정했다. 자기 부모한테 제일 먼저 벌점을 줬다.", { sat: 4, mental: 2 }], ["구석에 앉을 자리와 과자를 마련한다 ({돈})", "끝날 때쯤 구석에 아이 말고 어른 둘이 더 앉아 있었다. 과자가 문제였다.", { cash: -3, sat: 3 }]] },
  { id: "vote", ok: (T) => T.m >= 60, t: "모임장 투표", x: "총회에서 누가 손을 들었다. \"모임장 오래 하셨잖아요. 투표라도 한번 해요.\" 후보는 나 하나다. 개표를 했더니 무효표가 두 장 나왔다. 둘 다 '밥이나 먹자'다.",
    c: [["당선 소감을 짧게 한다", "\"밥이나 먹읍시다.\" 그날 제일 큰 박수가 나왔다.", { sat: 4, mental: 2 }], ["다음 한 달은 다른 사람이 해 보게 한다", "한 달 뒤 그 회원이 열쇠를 돌려줬다. \"이걸 혼자 하셨어요?\" 표정이 조금 달라져 있었다.", { sat: 3, hp: 5 }]] },
  { id: "first", ok: (T) => T.m >= 84, t: "첫날 사진", x: "휴대폰이 옛날 사진을 띄웠다. 모임 첫날이다. 의자 사이가 넓고 셋이 어색하게 웃고 있다. 그 셋 중 하나는 지금도 매주 온다.",
    c: [["단톡방에 올린다", "\"이게 저예요?\" 본인이 제일 늦게 알아봤다. 그날 밤 다들 자기 첫날 사진을 찾아 올렸다.", { sat: 4, mental: 3 }], ["그 회원에게만 보낸다", "답장이 한참 뒤에 왔다. \"그날 사실 다시 안 오려고 했어요.\" 이유는 다음 주에 듣기로 했다.", { mental: 4 }]] },
];
const ctx = (s) => { const C = s.club; return { m: C.months || 0, n: C.members || 0, rent: CL.venueOf(s) === "rent", quit: !!(s.co?.quit || s.co?.fired) }; };
export function scene(s, force) { // 오래된 모임의 장면. force: 시험용(기록하지 않는다)
  const C = s.club, X = K(s); if (!C || !X) return null; const L = C.lt || {}, dn = L.d || {}, left = LIST.filter((e) => dn[e.id] == null); let e = force ? LIST.find((x) => x.id === force) : null;
  if (!force) {
    const a = ageAt(s); if (a < LT.from || a >= LT.end || C.members < LT.thin || !left.length) return null;
    const gap = clamp(Math.floor((LT.end - a) * 12 / left.length), LT.gap[0], LT.gap[1]); if (s.t - (L.t ?? -99) < gap) return null;
    const T = ctx(s); e = left.find((x) => !x.ok || x.ok(T)); if (!e) return null; C.lt = { t: s.t, d: { ...dn, [e.id]: s.t } };
  }
  if (!e) return null; const P = pi(s), f = (x) => String(x).replaceAll("{K}", X.n);
  return { kind: "event", tag: "취미 모임", title: f(e.t), bg: e.id === "closed" || X.venue ? "cafe" : "street", text: f(e.x), onChoose: "cl_lt", clLt: e.id,
    choices: e.c.map(([t, x, v]) => { const m = v.cash ? Math.round(Math.abs(v.cash) * P) : 0; return { t: f(t).replace("{돈}", `−${won(m)}`), ...(m ? { cost: m } : {}), eff: { ...(m ? { cash: -m, cashAs: "모임 비용" } : {}), ...(v.mental ? { mental: v.mental } : {}), ...(v.hp ? { hp: v.hp } : {}) }, text: f(x) }; }) };
}
export function choose(s, i, sc) {
  const C = s.club, v = LIST.find((x) => x.id === sc?.clLt)?.c[i]?.[2], out = []; if (!C?.kind || !v) return out;
  if (v.sat) { C.sat = clamp(C.sat + v.sat, 0, 100); out.push(`만족도 ${v.sat > 0 ? "+" : "−"}${Math.abs(v.sat)}`); }
  if (v.mem && C.members < CL.capOf(s)) { C.members += v.mem; C.peak = Math.max(C.peak || 0, C.members); out.push(`회원 +${v.mem}명`); }
  C.cum -= sc?.choices?.[i]?.cost || 0; return out;
}
