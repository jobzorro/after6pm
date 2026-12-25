// 12-23 구매대행 35~39세 장면(대표 "추천대로": 36~38세에 새 장면이 비었다). 한 판에 한 번씩, 이미 벌어진 일로만 적는다.
//   때: 35.8세부터 39.4세까지 BM.gap 달 사이로 하나씩. 12월과 다른 사건이 있는 달은 비킨다. 난수는 판 씨앗 해시만 쓴다.
//   저장 B.md = { id: 본 달 } · B.mdN 다음 달. 스위치: 봇 BYMID=0 · 주소 -bymidoff 면 아무 일도 안 한다
import { won, jo } from "../core.js";
import { hashStr } from "../rng.js";

export const BM = { from: 35.8, to: 39.4, first: [0, 3], gap: [5, 8] };
export const ON = !((typeof process !== "undefined" && process.env?.BYMID === "0") || (typeof location !== "undefined" && /-bymidoff/i.test(location.hash || "")));
const hn = (x) => hashStr(String(x)) >>> 0, btw = (s, k, [a, b]) => a + (hn(`${s.seed}|bymid|${k}`) % (b - a + 1));
const M = (s, v) => Math.round(v * (s.pi || 1)), ageOf = (s) => (s.startAge ?? 27) + s.t / 12;
const years = (s) => { const t0 = s.mk?.t0?.buying ?? s.sj?.rp?.buying?.t0; return typeof t0 === "number" ? Math.floor((s.t - t0) / 12) : Math.floor((s.buying?.months || 0) / 12); };
const hasWh = (B) => !!(B.up?.wh || B.g?.wh);
// 선택지: { t, text, eff, cash(만원 · 물가 곱함 · − 는 비용), wear(낡음 ±), check, ok, ng }
const SC = [
  { id: "photo", title: "같은 사진 다섯 장", bg: "online", ok: (s, B) => !!B.items?.length,
    text: (s, B) => `${jo(`'${B.items[0].n}'`, "을", "를")} 검색했더니 내가 찍은 사진이 다섯 번 나왔다. 다섯 가게가 다 다른 가게다. 한 곳은 사진 구석에 나온 내 엄지손가락까지 그대로 쓰고 있다.`,
    choices: [
      { t: "밤새 새로 찍는다 (스태미너 −6)", eff: { hp: -6, by_post: 3 }, wear: -10, text: "가게 이름을 적은 메모지를 물건 옆에 세우고 다시 찍었다. 이제 훔쳐 가면 내 가게 광고가 된다." },
      { t: "사진을 맡긴다 (−{돈})", cash: -45, wear: -18, eff: { by_star: 0.02 }, text: "스튜디오에서 서른 장을 찍었다. 내가 매일 싸던 물건인데 처음 보는 것 같았다." },
      { t: "신고하고 잊는다", eff: { mental: -3 }, text: "신고 양식을 다섯 번 채웠다. 두 곳은 내렸다. 세 곳은 사진을 좌우로 뒤집어 다시 올렸다. 엄지손가락이 왼손이 됐다." }] },
  { id: "alba", title: "우리 안내문을 쓰는 가게", bg: "online", ok: (s, B) => (B.hired || 0) > (B.staff || 0),
    text: () => "우리 가게에서 일하다 나간 직원이 가게를 냈다. 물건은 다른데 반품 안내문이 낯익다. 글자 하나 안 고치고 우리 것을 쓴다. 오타까지 똑같다.",
    choices: [
      { t: "전화해서 오타부터 알려 준다", eff: { mental: 5 }, text: "\"사장님, 저 그거 사장님이 쓰신 줄 알고 그대로 뒀는데요.\" 둘이 한참 웃었다. 우리 것도 그날 고쳤다." },
      { t: "같이 들여오자고 한다", check: { stat: "talk", dc: 52 }, ok: { cash: 90, text: "배송 상자 하나를 둘이 나눠 채웠다. 배송비가 반이 됐다. 정산표는 그쪽이 더 잘 만든다." }, ng: { eff: { mental: -3 }, text: "\"혼자 해 보려고요.\" 맞는 말이다. 나도 그 나이에 그렇게 말했다." } },
      { t: "안내문을 내려 달라고 한다", eff: { by_star: 0.02, mental: -2 }, text: "그날로 내려갔다. 다음 날 새 안내문이 올라왔는데 우리 것보다 읽기 쉬웠다. 우리도 새로 썼다." }] },
  { id: "rent", title: "창고 주인의 웃는 표시", bg: "dealing", ok: (s, B) => hasWh(B),
    text: () => "창고 주인에게 문자가 왔다. \"다음 달부터 월세를 조금 올려야겠어요^^\" 웃는 표시가 붙어 있다. 조금이 얼마인지는 안 적혀 있다.",
    choices: [
      { t: "국밥을 사며 얘기한다", check: { stat: "talk", dc: 54 }, ok: { eff: { mental: 4 }, text: "주인은 국물까지 다 마시고 말했다. \"올해는 그냥 둡시다.\" 국밥값은 주인이 냈다." }, ng: { cash: -90, text: "국밥값도 내가 냈고 월세도 올랐다. 1년 치 오른 몫을 한꺼번에 보냈다." } },
      { t: "오른 몫을 한 번에 보낸다 (−{돈})", cash: -70, eff: { mental: 2 }, text: "한꺼번에 보내니 조금 깎아 줬다. 답장에 웃는 표시가 두 개로 늘었다." },
      { t: "안쪽 칸을 비워 돌려준다 (스태미너 −8)", eff: { hp: -8 }, text: "상자를 전부 앞 칸으로 옮겼다. 월세는 그대로다. 대신 창고 안에서는 옆으로 걸어야 한다." }] },
  { id: "old", title: "그때 그 값에 되나요?", bg: "online", ok: (s, B) => years(s) >= 4 && (B.done || 0) >= 100,
    text: () => "가게 초창기에 사 갔다는 손님이 메시지를 보냈다. \"같은 걸로 하나 더 사려고요. 그때 그 값에 되나요?\" 붙여 보낸 사진은 내가 손으로 적어 보낸 견적서다. 글씨가 지금보다 낫다.",
    choices: [
      { t: "그때 값에 보낸다 (−{돈})", cash: -12, eff: { mental: 5, by_star: 0.02 }, text: "손해 본 만큼 상자에 편지를 한 장 넣었다. 며칠 뒤 후기가 올라왔다. \"사장님 글씨 그대로네요.\"" },
      { t: "지금 값을 설명한다", check: { stat: "talk", dc: 48 }, ok: { cash: 25, text: "환율과 배송비를 두 줄로 적어 보냈다. \"그럼 두 개 주세요.\" 설명값을 받은 기분이다." }, ng: { eff: { mental: -2 }, text: "\"아 네…\" 점 세 개를 끝으로 답이 없다." } },
      { t: "견적서 사진만 저장해 둔다", eff: { by_post: 2 }, text: "'처음 쓴 견적서'라는 글로 올렸다. 물건 글보다 그 글을 더 많이 읽었다." }] },
  { id: "back", title: "상자에서 난 소리", bg: "dealing", ok: (s, B) => (B.mode || 0) >= 3 && (B.shipLast || 0) > 0,
    text: () => "상자를 들다가 뚝 소리가 났다. 상자가 터진 줄 알고 바닥부터 봤다. 상자는 멀쩡했다. 소리는 내 허리에서 났다.",
    choices: [
      { t: "병원에 간다 (−{돈})", cash: -20, eff: { hp: -3 }, text: "의사가 무슨 일을 하냐고 물었다. 구매대행이라고 하니 앉아서 하는 일 아니냐고 한다. 나도 그런 줄 알았다." },
      { t: "손수레를 산다 (−{돈})", cash: -45, wear: -6, eff: { hp: -5, mental: 3 }, text: "이걸 왜 이제 샀나 싶다. 상자 열 개가 한 번에 움직인다. 창고 정리까지 하고 나왔다." },
      { t: "파스를 붙이고 계속 든다", eff: { hp: -11 }, text: "그날 상자는 다 나갔다. 받는 사람은 상자에서 파스 냄새가 난다는 걸 모를 것이다." }] },
  { id: "chat", title: "제일 오래 하신 분", bg: "online", ok: (s) => years(s) >= 5,
    text: (s) => `판매자 단톡방에 새로 들어온 사람이 물었다. "여기서 제일 오래 하신 분이 누구예요?" 잠깐 조용하더니 다들 내 이름을 적었다. 세어 보니 ${years(s)}년째다.`,
    choices: [
      { t: "모임에 나가 한 시간 얘기한다 (사례비 {돈})", cash: 35, eff: { hp: -5 }, text: "잘 판 얘기를 준비해 갔는데 다들 반품 얘기만 적었다. 사례비는 봉투에 담아 줬다." },
      { t: "내가 쓰던 반품 표를 올린다", eff: { mental: 5, by_star: 0.02 }, text: "몇 년 치 반품 사유가 한 장에 들어 있다. 다음 날 누가 빠진 줄 하나를 채워 돌려줬다. 내가 몰랐던 이유였다." },
      { t: "알림을 끈다", eff: { hp: 3 }, text: "일찍 잤다. 아침에 켜 보니 읽지 않은 글이 백 개가 넘었다. 답은 이미 다른 사람이 해 줬다." }] },
  { id: "next", title: "옆 칸이 비던 날", bg: "dealing", ok: (s, B) => hasWh(B),
    text: () => "창고 옆 칸을 쓰던 수입상이 짐을 뺀다. 늘 고개만 끄덕이던 사이인데 오늘은 먼저 말을 건다. \"남은 거 통째로 가져가실래요? 저는 이제 안 할 거라서요.\"",
    choices: [
      { t: "남은 재고를 {돈}에 통째로 산다", cost: 150, check: { stat: "num", dc: 54 }, ok: { cash: 160, text: "상자 스무 개 가운데 열둘이 아직 찾는 사람이 있는 물건이었다. 들인 값을 빼고도 남았다." }, ng: { cash: -100, text: "상자를 열어 보니 왜 그만두는지 알 것 같았다. 반값에 내놓고도 몇 상자는 버렸다." } },
      { t: "선반만 산다 (−{돈})", cash: -35, wear: -14, eff: {}, text: "선반 뒤에 그 사람이 적어 둔 메모가 있었다. '잘 팔리면 의심할 것.' 떼지 않고 두었다." },
      { t: "짐 내리는 걸 돕는다 (스태미너 −6)", eff: { hp: -6, mental: 7 }, text: "세 시간 동안 상자를 날랐다. 몇 년 동안 한 말보다 그날 한 말이 많았다. 이름도 그날 처음 알았다." }] },
];
const effOf = (s, c) => { const e = { ...(c?.eff || {}) }; if (c?.cash) { e.cash = M(s, c.cash); e.cashAs = c.cash > 0 ? "구매대행 수입" : "구매대행 비용"; } return e; };
const fill = (s, t, v) => String(t).split("{돈}").join(won(Math.abs(M(s, v || 0))));
function mk(s, d) {
  return { kind: "event", tag: "구매대행", title: d.title, bg: d.bg, id: `bymid_${d.id}`, md: d.id, onChoose: "by_mid", _nofold: true, text: fixJo(d.text(s, s.buying)),
    choices: d.choices.map((c) => { const need = c.cost || (c.cash < 0 ? -c.cash : 0), top = { t: fill(s, c.t, c.cost || c.cash), ...(need ? { cost: M(s, need) } : {}) };
      return c.check ? { ...top, check: c.check, ok: { text: c.ok.text, eff: effOf(s, c.ok) }, ng: { text: c.ng.text, eff: effOf(s, c.ng) } } : { ...top, text: c.text, eff: effOf(s, c) }; }) };
}
const fixJo = (t) => t.replace(/^'([^']+)'을 /, (_, n) => `${jo(`'${n}'`, "을", "를")} `); // 물건 이름 뒤 조사
export function month(s, notes, scenes) {
  const B = s.buying, a = ageOf(s); if (!ON || !B || (B.mode || 1) < 2 || a < BM.from || a >= BM.to) return;
  if (B.mdN == null) B.mdN = s.t + btw(s, "f", BM.first);
  if (s.t < B.mdN || s.cal === 12 || B.haltT > s.t || scenes.some((x) => x && (x.kind === "event" || x.kind === "story" || x.kind === "year"))) return;
  const L = SC.filter((d) => B.md?.[d.id] == null && d.ok(s, B)); if (!L.length) return;
  const d = L[hn(`${s.seed}|bymid|${Object.keys(B.md || {}).length}`) % L.length]; (B.md = B.md || {})[d.id] = s.t; B.mdN = s.t + btw(s, s.t, BM.gap); scenes.push(mk(s, d));
}
export function choose(s, i, okv, sc) { // 낡음을 덜어 낸 몫만 여기서(돈 · 멘탈은 장면 공통 효과가 한다)
  const c = SC.find((d) => d.id === sc?.md)?.choices?.[i], z = s.buying?.bz, w = (c?.check ? (okv ? c.ok : c.ng)?.wear : c?.wear) || 0; if (!w || !z || !(z.wear > 0)) return [];
  const was = z.wear; z.wear = Math.max(0, Math.round((z.wear + w) * 10) / 10); return [`가게 낡음 ${Math.round(was)} → ${Math.round(z.wear)}`];
}
export const LIST = SC.map((d) => d.id);
export const demo = (s, k) => { const d = SC.find((x) => x.id === k) || SC[Math.max(0, Math.min(SC.length - 1, (+k || 1) - 1))]; return mk(s, d); }; // 시험 주소 -bymid1~7
