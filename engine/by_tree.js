// 12-23 구매대행 스킬 트리 자료와 규칙(공통 틀 engine/tree.js 의 손님, 바이브 vb_tree.js 를 본떴다). 갈래 둘: hand 내 손으로 · team 남의 손으로.
//   기본기 3 → 갈래 → 앞 장 세 갈림(둘 중 하나씩) → 직함 오름 → 뒷장 세 갈림. 가게 살림도 둘 중 하나씩 셋. 칸 그림은 web/img/byt(칸 id 의 번호가 그림 번호, 목록 docs/design/by_tree_icons.md. 그림이 들어갔으니 칸 차례를 바꾸지 않는다).
//   여는 때: 35세부터 40세까지(tree.js LATE). 수입 유통사가 된 지 BT.gap 달이 지나면 열린다 — 34.6세쯤 유통사가 되고 2부 목표가 24달 뒤라, 그 앞의 빈 해에 놓는다. 유통사를 못 했으면 40세(주문 대행형 이상)
//   점수: 고를 때 3 · 직함 1 · 일한 열두 달마다 1(latePts) + 발로 뛰어 알게 된 것: 늦지 않게 돌려준 반품 BT.ret 건마다 1 · 새로 튼 거래처 BT.deal 곳마다 1
//   저장 B.tr = { c1, c2, got, sp, x(공통) · am 일한 달 · pt 받은 점수 · rt 돌려준 반품 · nd 새 거래처 · endT 처음 유통사가 된 달 · q1 q2 장면을 낸 달 · (ev en sq xp 는 tree_ev.js) }. 난수를 쓰지 않는다.
//   스위치: 봇 BY_TREE=0 · 주소 -bytreeoff 이면 아무것도 만들지 않고 효과도 모두 0(예전과 같다)
import * as TR from "./tree.js";
import { log, jo } from "./core.js";
import { hashStr } from "./rng.js";

const ENV = typeof process !== "undefined" ? process.env || {} : {};
export const ON = !(ENV.BY_TREE === "0" || (typeof location !== "undefined" && /-bytreeoff/i.test(location.hash || "")));
export const BT = { gap: 12, minMo: 24, ret: 40, deal: 8 };

// 효과 키 → 엔진에서 읽는 곳
export const KEYS = {
  ret: "retRate 반품률", loss: "month 반품 한 건에 나가는 돈(주문 · 재고)", pack: "month 결제·포장 비용", dem: "demandOf 문의", life: "by_pick 새 아이템 유행이 1달 길어지는 몫(lifeUp: 0.1 = 열 중 하나)", fee: "by_order 주문 수수료", buy: "lotOf 들이는 값",
  stk: "month 재고 마진", selfX: "month 내가 직접 도는 거래처 이익", teamX: "month 직원이 맡은 거래처 이익", dl: "month 거래처 납품", care: "careNeed 챙기기 한 번이 맡는 직원 수", rent: "rentOf 창고 월세", wage: "wageOf 월급",
  day: "buying_day.js 낮의 일 수입", away: "buying_day.js 못 간 날 대신 받아 오는 몫", scrap: "by_pick 내린 재고 값에서 건지는 몫", wear: "buying_biz.js month 낡는 속도", fix: "buying_biz.js fixCost 손보기 값", key: "buying_biz.js quote 권리금 달 수",
};
const N = (id, n, d, fx, end) => ({ id, n, d, fx, ...(end ? { end: 1 } : {}) });
export const BY_TREE = {
  id: "buying", cost: { base: 1, grp: 2, s1: 2, s2: 3, half: 2 }, sub: 0, pairs: 1,
  extra: { n: "오래된 간판", d: "문의와 거래처 납품이 한 번에 0.2%씩 는다", fx: { dem: 0.002, dl: 0.002 }, max: 5 },
  base: [
    N("b1", "별 하나짜리부터 읽기", "반품률 −3%", { ret: -0.03 }),
    N("b2", "상자 하나 덜 쓰기", "결제·포장 비용 −5%", { pack: -0.05 }),
    N("b3", "단골 이름 외우기", "문의 +0.4%", { dem: 0.004 }),
  ],
  groups: { shop: { n: "가게 살림", nodes: [
    N("g1", "테이프 두 번 감기", "반품 한 건에 나가는 돈 −6%", { loss: -0.06 }),
    N("g2", "묶음 결제일", "재고를 들이는 값 −0.3%", { buy: -0.003 }),
    N("g3", "사진 새로 찍는 날", "가게가 낡는 속도 −8%", { wear: -0.08 }),
    N("g4", "중고 작업대", "손보기 값 −20%", { fix: -0.2 }),
    N("g5", "유행 달력", "새로 고르는 아이템 열 중 하나는 유행이 1달 더 간다", { life: 0.1 }),
    N("g6", "묶음 할인 쪽지", "문의 +0.4%", { dem: 0.004 }, 1),
  ] } },
  dirs: {
    hand: { n: "내 손으로", c1: "골라 파는 가게", c2: "이름난 작은 상점", s1: [
      N("h1", "써 보고 파는 사람", "새로 고르는 아이템 열 중 하나는 유행이 1달 더 간다", { life: 0.1 }),
      N("h2", "밤마다 치수 재기", "반품률 −4%", { ret: -0.04 }),
      N("h3", "손으로 쓴 설명서", "주문 수수료 +1%", { fee: 0.01 }),
      N("h4", "공방 주인 전화번호", "재고를 들이는 값 −0.3%", { buy: -0.003 }),
      N("h5", "단골 먼저 여는 문", "문의 +0.5%", { dem: 0.005 }),
      N("h6", "직접 도는 매장", "내가 직접 도는 거래처에서 남는 돈 +2% · 낮의 일 수입 +5%", { selfX: 0.02, day: 0.05 }, 1),
    ], s2: [
      N("h7", "고르는 눈", "재고를 팔아 남는 돈 +0.5%", { stk: 0.005 }),
      N("h8", "사과문 말고 새 물건", "반품 한 건에 나가는 돈 −12%", { loss: -0.12 }),
      N("h9", "제값 부르는 용기", "주문 수수료 +1.5%", { fee: 0.015 }),
      N("h10", "산지 직거래", "재고를 들이는 값 −0.4%", { buy: -0.004 }),
      N("h11", "소문난 골목 가게", "문의 +0.6%", { dem: 0.006 }),
      N("h12", "오래 본 매장 주인", "내가 직접 도는 거래처에서 남는 돈 +2% · 낮의 일 수입 +5%", { selfX: 0.02, day: 0.05 }, 1),
    ] },
    team: { n: "남의 손으로", c1: "맡기는 사장", c2: "돌아가는 회사", s1: [
      N("t1", "일하는 순서표", "직원이 맡은 거래처에서 남는 돈 +0.7%", { teamX: 0.007 }),
      N("t2", "출고 검수표", "반품률 −4%", { ret: -0.04 }),
      N("t3", "한꺼번에 하는 면담", "사람 챙기기 한 번에 직원 세 명까지", { care: 1 }),
      N("t4", "창고 나눠 쓰기", "창고 월세 −2%", { rent: -0.02 }),
      N("t5", "대신 가는 사람", "낮의 일 수입 +10%. 못 간 날에도 그만큼은 받아 온다", { day: 0.1, away: 0.1 }),
      N("t6", "잔업 없는 발주표", "직원 월급에 드는 돈 −0.6%", { wage: -0.006 }, 1),
    ], s2: [
      N("t7", "매장 담당제", "거래처 납품에서 남는 돈 +0.7%", { dl: 0.007 }),
      N("t8", "반품 전담 자리", "반품 한 건에 나가는 돈 −10%", { loss: -0.1 }),
      N("t9", "떨이 받아 주는 곳", "아이템을 내릴 때 버리던 재고 값의 20%를 건진다", { scrap: 0.2 }),
      N("t10", "묶음 출고 계약", "결제·포장 비용 −6%", { pack: -0.06 }),
      N("t11", "진열대 계약서", "가게가 낡는 속도 −15%", { wear: -0.15 }),
      N("t12", "사장 없는 월요일", "회사를 넘길 때 권리금 +2달 치", { key: 2 }, 1),
    ] },
  },
};
export const DIRS = Object.keys(BY_TREE.dirs);
export const CLS_TXT = {
  c1: [
    "밤 열한 시, 상자에 테이프를 붙이다 손이 멈췄다. 고르는 것도 나, 답장도 나, 반품을 받는 것도 나다. 힘들긴 한데 내가 싼 상자는 안 터진다.",
    "직원이 퇴근한 창고에서 상자 하나를 다시 열어 봤다. 내가 싼 것과 접는 순서가 다르다. 그런데 안 터졌다. 다시 내가 다 볼까, 아니면 더 맡길까.",
  ],
  pick: { hand: "내가 써 보고 고른 것만 파는 사람", team: "내가 없어도 돌아가게 만드는 사람" },
  c2: {
    hand: "물건 이름보다 가게 이름을 먼저 검색하는 사람이 생겼다. 큰 가게는 아니다. 그런데 문의 첫 줄이 늘 비슷하다. \"여기서 고른 거면 그냥 살게요.\"",
    team: "사흘을 앓고 나왔더니 주문은 다 나가 있었다. 맡겨 둔 사람들이 알아서 했다. 나를 찾는 전화는 한 통도 없었다. 조금 섭섭하다가 곧 좋아졌다.",
  },
  done: { hand: ["새 명함에 가게 이름을 크게 넣는다", "이름을 크게, 직함은 뺐다. 받는 사람이 두 번 읽었다.", "단골에게 먼저 한 장씩 넣어 보낸다", "상자마다 한 장씩 넣었다. 냉장고에 붙였다는 사진이 왔다."],
    team: ["새 명함에 대표 번호 대신 회사 번호를 넣는다", "내 휴대폰 번호를 뺐다. 그날 저녁이 조용했다.", "같이 일하는 쪽에 먼저 한 장씩 돌린다", "\"드디어 바꾸셨네요.\" 다들 옛날 명함이 별로였다고 했다."] },
};

// ── 읽기 ──
export const stOf = (B) => (ON ? B?.tr || null : null);
export const fxB = (B, k) => { const T = stOf(B); return T?.c1 ? TR.fx(BY_TREE, T, k) : 0; };
export const tx = (s, k) => fxB(s?.buying, k);
export const mul = (s, k) => 1 + tx(s, k); // 배율로 읽는 키
export const lifeUp = (s) => { const v = tx(s, "life"), n = s.buying?.pickN || 0; return v ? Math.floor((n + 1) * v + 1e-9) - Math.floor(n * v + 1e-9) : 0; }; // 유행 달은 정수라야 해서(꺾인 달 판정) 고른 차례로 1달씩 얹는다
export const treeOn = (s) => !!stOf(s?.buying)?.c1;
export const treePts = (s) => TR.latePts(stOf(s?.buying), stOf(s?.buying)?.pt);
export const treeFull = (s) => TR.lateFull(BY_TREE, stOf(s?.buying));
export const treeFree = (s) => (treeOn(s) ? Math.max(0, treePts(s) - (s.buying.tr.sp || 0)) : 0);
const treeDone = (s) => treeFull(s) && (s.buying.tr.x || 0) >= BY_TREE.extra.max; // 남는 점수 쓸 곳까지 다 썼나
export function treeTake(s, id) {
  if (!treeOn(s)) return { ok: false, msg: "지금은 찍을 수 없어요" };
  const T = s.buying.tr, h = TR.find(BY_TREE, id), res = TR.take(BY_TREE, T, id, treeFree(s));
  if (!res.ok) return { ok: false, msg: res.why === "pt" ? "스킬 포인트가 모자라요" : "지금은 찍을 수 없는 칸이에요" };
  return { ok: true, msg: `「${h.node.n}」 ${h.node.d}` };
}
export function treeView(s) { if (!treeOn(s)) return null; const T = s.buying.tr, f = treeFree(s); return { def: BY_TREE, st: T, pts: treePts(s), free: f, open: TR.open(BY_TREE, T, f) }; } // 고르기 전에는 화면에 없다
export const recDir = (B) => (BY_TREE.dirs[ENV.TREE_DIR] ? ENV.TREE_DIR : (B?.staff || 0) >= 2 || (B?.dl || 0) >= 4 ? "team" : "hand"); // 봇 TREE_DIR=hand|team 이면 그 갈래로 고정

// ── 달마다(buying.js month 끝) ──
const trOf = (B) => (B.tr = B.tr || TR.newState());
export function month(s, notes, scenes, o = {}) {
  const B = s.buying; if (!ON || !B) return;
  if ((B.mode || 1) >= 4 && B.tr?.endT === undefined) trOf(B).endT = s.t;
  const T = B.tr;
  if (T?.c1) {
    if (o.work) { T.am = (T.am || 0) + 1; if (T.am % TR.LATE.ptMon === 0 && !treeDone(s)) notes.push("구매대행: 상자를 싸고 부치며 또 한 해를 채웠어요 · 스킬 포인트 +1"); }
    if (o.ret > 0 && !o.late) { const a = Math.floor((T.rt || 0) / BT.ret); T.rt = (T.rt || 0) + o.ret; if (Math.floor(T.rt / BT.ret) > a) { T.pt = (T.pt || 0) + 1; if (!treeDone(s)) notes.push(`구매대행: 늦지 않게 돌려준 반품이 ${Math.floor(T.rt / BT.ret) * BT.ret}건이 됐어요 · 스킬 포인트 +1`); } }
  }
  const busy = scenes.some((x) => x?.kind === "event" || x?.onChoose === "by_cls") || (s.sceneQ || []).some((x) => x?.onChoose === "by_cls"), again = (q) => q === undefined || s.t - q >= 3; // 장면이 밀려 사라졌으면 석 달 뒤 다시
  if (busy || (B.mode || 1) < 2) return;
  if (!T?.c1) { const late = s.age >= TR.LATE.max && (B.months || 0) >= BT.minMo, due = T?.endT !== undefined && TR.lateDue(s, T.endT - (TR.LATE.gap - BT.gap)); if ((late || due) && again(T?.q1)) { trOf(B).q1 = s.t; scenes.push(clsScene(s, 1)); } return; }
  if (TR.lateUp(BY_TREE, T) && s.t > T.c1.t && again(T.q2)) { T.q2 = s.t; scenes.push(clsScene(s, 2)); }
}
export function deal(s, out) { const B = s.buying, T = stOf(B); if (!T?.c1) return; T.nd = (T.nd || 0) + 1; if (T.nd % BT.deal === 0) { T.pt = (T.pt || 0) + 1; if (!treeDone(s)) out.push(`새로 튼 거래처가 ${T.nd}곳째예요 · 스킬 포인트 +1`); } } // 거래처를 하나 텄다(by_sales 성공)

export function clsScene(s, n) {
  const B = s.buying, D = BY_TREE.dirs;
  if (n === 1) { const i = DIRS.indexOf(recDir(B));
    return { kind: "event", tag: "구매대행", title: "명함 뒷면의 한 줄", onChoose: "by_cls", cls: 1, dirs: DIRS, rec: i, best: [i], bg: B.mode >= 3 ? "dealing" : "online",
      text: `${CLS_TXT.c1[(B.staff || 0) > 0 ? 1 : 0]}\n\n명함 뒷면에 한 줄을 적는다. 한번 적으면 그 길로만 간다.`,
      choices: DIRS.map((d) => ({ t: `${CLS_TXT.pick[d]} (${D[d].n})`, eff: {}, text: `명함 뒷면에 적었다. '${D[d].c1}'.` })) }; }
  const d = D[B.tr.c1.d], C = CLS_TXT.done[B.tr.c1.d];
  return { kind: "event", tag: "구매대행", title: `새 명함 · ${d.c2}`, onChoose: "by_cls", cls: 2, rec: 0, best: [0], bg: B.mode >= 3 ? "dealing" : "online",
    text: `${CLS_TXT.c2[B.tr.c1.d]}\n\n명함 뒷면이 '${d.c1}'에서 ${jo(`'${d.c2}'`, "으로", "로")} 바뀐다. 손에 익은 것은 반쯤 채워진 채 남는다.`,
    choices: [{ t: C[0], eff: {}, text: C[1] }, { t: C[2], eff: {}, text: C[3] }] };
}
export function clsPick(s, i, sc) {
  const B = s.buying, T = stOf(B) || (ON && B && sc?.cls === 1 ? trOf(B) : null); if (!T) return []; const D = BY_TREE.dirs;
  if (sc?.cls === 1) { if (T.c1) return []; const d = sc.dirs?.[i] || DIRS[0]; TR.classUp1(BY_TREE, T, d, s.t); T.am = 0; log(s, `구매대행 갈래를 정했다: ${D[d].c1}(${D[d].n})`, "work"); return [`갈래: ${D[d].c1}(${D[d].n})`, `스킬 포인트 +${TR.LATE.start}`]; }
  if (sc?.cls === 2) { if (T.c2 || !T.c1) return []; const h = TR.classUp2(BY_TREE, T, s.t), d = D[T.c1.d]; log(s, `구매대행 새 명함: ${d.c2}`, "work"); return [`새 명함: ${d.c2}`, "스킬 포인트 +1", ...(h.length ? [`반쯤 찍힌 칸 ${h.length}개`] : [])]; }
  return [];
}
// 봇: 기본기 → 앞 장 → 뒷장 → 가게 살림 → 남는 점수. 두 칸 가운데 하나는 판 씨앗 해시로 고른다(칸이 골고루 재어지게)
export function treeBot(s) {
  const T = stOf(s?.buying); if (!T?.c1) return; const D = BY_TREE.dirs[T.c1.d], seq = [...BY_TREE.base, ...D.s1, ...D.s2, ...BY_TREE.groups.shop.nodes].map((x) => x.id);
  for (let g = 0; g < 40; g++) { const f = treeFree(s), L = seq.filter((id) => TR.can(BY_TREE, T, id, f).ok); if (!L.length) { if (!TR.can(BY_TREE, T, "@x", f).ok) return; TR.take(BY_TREE, T, "@x", f); continue; }
    const h = TR.find(BY_TREE, L[0]), two = h.tier !== "base" && L[1] === h.line[h.i ^ 1]?.id; TR.take(BY_TREE, T, two && (hashStr(`${s.seed}|bytb|${L[0]}`) >>> 0) % 2 ? L[1] : L[0], f); }
}
// 시험 화면용: what = pick(갈래 장면) · tree(찍다 만 트리) · up(새 명함 장면) — d 갈래, two 면 직함까지
export function treeTest(s, what, d = "hand", two) {
  const B = s.buying; if (!ON || !B) return null; const T = (B.tr = TR.newState()); T.endT = s.t - 30; T.q1 = s.t; T.q2 = s.t; if (what === "pick") return clsScene(s, 1);
  TR.classUp1(BY_TREE, T, d, s.t - 14); T.am = 14; T.pt = two || what === "up" ? 14 : 2; const k = d[0]; for (const id of ["b1", "b2", k + "1", ...(two || what === "up" ? ["b3", k + "4", k + "5"] : [])]) TR.take(BY_TREE, T, id, 99);
  if (what === "up") return clsScene(s, 2); if (two) { TR.classUp2(BY_TREE, T, s.t - 2); TR.take(BY_TREE, T, k + "7", 99); } return null;
}
