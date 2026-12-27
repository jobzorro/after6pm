// 12-26 분기 규칙(대표 "이대로 만들어"): 3·6·9·12월에만 그달 규칙이 하나 붙는다. 다음 달이면 원래대로. 스위치 D.QRULE_ON(끄기: 봇 QRULE=0 · 주소 -qruleoff)
// 규칙마다 좋아지는 것 하나(up) · 나빠지는 것 하나(dn). 특별 주문(order.js)은 이 달에 새로 안 들어온다(한 달에 읽을 것 하나).
// 첫해는 정해진 순서(FIRST: 6월 감사 기간 → 9월 늘 하던 거 금지 → 12월 송년회 시즌 → 3월 새 학기), 그 뒤로는 판 씨앗으로 섞은 차례. 같은 달의 규칙 넷을 다 볼 때까지 되풀이하지 않는다.
// 계산이 들어가는 자리(core.js): mod() ← m(s, key) · act() 의 효과 배수 ← begin/k · gainStat ← kNow · addAff ← aff · hpCost ← hp · canActBase ← block
// 저장 s.qr = { t 규칙이 붙은 달, id, pp 사람을 만났나, old 석 달 넘게 못 본 사람, top 지난 두 달 많이 한 일 둘, did 지난 두 달 한 일, a { t, n{행동: 번}, sd 투잡 번수, last, st 이어 한 번수 }, p [지난달 n, 지지난달 n] }
// 난수를 쓰지 않는다. 다른 엔진 파일을 부르지 않는다(defs 만). 회사에 다니는지는 use({ emp }) 로 받는다
import * as D from "./defs.js";
export const FROM = 5, CALS = [3, 6, 9, 12];
const PPL = (id) => D.ACTIONS[id]?.track === "사람" || id === "company_dinner";
// 12-26 QA: 곱할 숫자가 없는 행동(보러 다니기 · 배우기 · 한 번 정하는 일). 배수를 안 걸고, 칸에도 안 보이고, "첫 일"로도 안 센다
export const NOK = /^(pr_(search|promo|post|decor|meetup|course|reply|review|appcheck|landlord|setup)|cs_(friend|care|template|jstudy)|in_(engage|deal|gsample)|ab_(search|photo|host|reply|cohost|team|ask)|uc_(search|agent)|vb_(sell|study|iv|devm)|tu_(find|trial|make|learn)|wn_(scout|read|meet|contest)|ch_crew|tr_(practice|booth|book|peer|draw)|ps_edu|cw_(promo|deal|hire|study)|by_(quote|book|smug)|bg_\w+|checkup|grad_apply|house_search|co_resume|rejob|apply_job|fp_act|care_talk|acad_visit|ls_skill)$/;
const WORK = /^(work_hard|overtime|co_project|company_dinner)$/, STUDY = /^(study|study_home|course)$/;
const HOME = /^(study_home|family_time|in_post|cs_work|cs_blog|cs_insta|cs_kakao|cs_kmong|cs_soomgo|by_find|by_post|vb_fix|wn_write|wn_plot|vb_build|pn_study|pn_practice|pn_log)$/, OUT = /^(workout|pt|drink|drink_fancy|hb_go|run_crew|park_run|picnic|flea_walk|trend_walk|univ_walk|exhibit|visit_parents|house_tour|pr_visit|cs_flyer|kids_play)$/;
// k(s, id, side) 효과 배수 · hp(s, id, side) 스태미너 배수 · aff(s, who) 호감 배수 · m{} mod() 열쇠 · emp 회사에 다닐 때만
export const RULES = {
  thanks: { cal: 6, emp: 1, ic: "🗂️", n: "감사 기간", t: "본사 감사팀이 7층 회의실을 통째로 빌렸다. 다들 서랍부터 정리한다.", up: "회사 성과와 팀장 호감이 두 배로 오른다", dn: "이번 달 회사 일이 하나 더 있다", m: { perfMult: 2, bossMult: 2, needAdd: 1 } },
  usual: { cal: 9, ic: "🚫", n: "늘 하던 거 금지", t: "달력을 넘기다 알았다. 두 달째 똑같은 저녁을 살았다.", up: "지난 두 달 안 하던 일은 효과 1.5배", dn: "제일 많이 한 일 둘은 효과 절반", k: (s, id) => (s.qr.top?.includes(id) ? 0.5 : s.qr.did && !s.qr.did.includes(id) ? 1.5 : 1) },
  party: { cal: 12, ic: "🍻", n: "송년회 시즌", t: "단톡방 여섯 개가 한꺼번에 날짜를 묻는다. 다 못 간다고는 아무도 말을 안 한다.", up: "사람들과 1.5배로 가까워진다", dn: "행동력 1은 사람 만나는 데만 쓸 수 있다", aff: () => 1.5, hold: 1 },
  term: { cal: 3, ic: "🎒", n: "새 학기", t: "회사에도 거리에도 새 얼굴이 많다. 다들 이름을 두 번씩 묻는다.", tQ: "거리에 새 얼굴이 많다. 새 교복, 새 간판, 새 단골. 다들 이름을 두 번씩 묻는다.", up: "이번 달과 지난달에 처음 만난 사람과 두 배로 가까워진다", dn: "알던 사람과는 덜 가까워진다(0.7배)", aff: (s, who) => { const x = s.rel?.[who]; return x && x.met != null && s.t - x.met <= 1 ? 2 : 0.7; } },
  move: { cal: 3, emp: 1, ic: "📦", n: "인사 이동", t: "자리 배치도가 바뀌었다. 새로 온 본부장이 층마다 돌아다닌다.", up: "회사 성과와 팀장 호감이 1.5배로 오른다", dn: "회사 일에 드는 스태미너도 1.5배", m: { perfMult: 1.5, bossMult: 1.5 }, hp: (s, id) => (WORK.test(id) ? 1.5 : 1) },
  three: { cal: 3, ic: "📒", n: "작심삼일", t: "새 수첩을 샀다. 첫 장 글씨가 제일 예쁘다.", up: "처음 세 번은 무엇을 해도 효과 1.3배", dn: "네 번째부터는 0.8배", k: (s) => (cnt(s) < 3 ? 1.3 : 0.8) },
  bloom: { cal: 3, ic: "🌸", n: "꽃 피는 주말", t: "토요일마다 날이 좋다. 일하는 사람만 억울하다.", up: "사람 만나는 일은 스태미너가 안 든다", dn: "투잡 효과 0.85배", k: (s, id, side) => (side ? 0.85 : 1), hp: (s, id) => (PPL(id) ? 0 : 1) },
  rain: { cal: 6, ic: "☔", n: "장마", t: "약속 시간마다 비가 온다. 그런데도 나온 사람은 오래 앉아 있다.", up: "사람들과 1.5배로 가까워진다", dn: "사람 만나는 일에 스태미너가 두 배", aff: () => 1.5, hp: (s, id) => (PPL(id) ? 2 : 1) },
  half: { cal: 6, ic: "⏱️", n: "반기 마감", t: "여섯 달이 갔다. 투잡 장부에 빨간 줄을 긋고 새 칸을 만들었다.", side: 1, up: "이번 달 첫 투잡 일은 효과 1.5배", dn: "네 번째 투잡 일부터는 효과 절반", k: (s, id, side) => (!side ? 1 : (s.qr.a?.sd || 0) === 0 ? 1.5 : s.qr.a.sd >= 3 ? 0.5 : 1) },
  heat: { cal: 6, ic: "🥵", n: "더위 먹은 달", t: "밤 열한 시에도 28도. 선풍기가 고개를 저으며 나를 말린다.", up: "쉬면 두 배로 회복한다", dn: "나머지 일은 스태미너가 1.25배", m: { restMult: 3 } /* 쉬기 20 가운데 10에만 곱해져서 3 이라야 두 배(40)다 */, hp: () => 1.25 },
  chuseok: { cal: 9, emp: 1, ic: "🌕", n: "긴 추석 연휴", t: "달력에 빨간 날이 나란히 붙었다. 사무실 불이 며칠째 꺼져 있다.", up: "이번 달 행동력 +2", dn: "회사 성과와 팀장 호감은 절반만 오른다", m: { apBonus: 2, perfMult: 0.5, bossMult: 0.5 } },
  read: { cal: 9, ic: "📖", n: "책이 넘어가는 달", t: "창문을 열어 두면 책장이 저절로 넘어간다. 약속은 자꾸 다음 주가 된다.", up: "공부 효과 1.5배", dn: "사람들과는 덜 가까워진다(0.7배)", k: (s, id) => (STUDY.test(id) ? 1.5 : 1), aff: () => 0.7 },
  well: { cal: 9, ic: "⛏️", n: "한 우물", t: "사수가 말했다. \"왔다 갔다 하는 시간이 제일 비싸요.\"", tQ: "옛 사수가 하던 말이 떠올랐다. \"왔다 갔다 하는 시간이 제일 비싸요.\"", up: "같은 일을 이어서 하면 할수록 효과가 커진다(최대 1.4배)", dn: "다른 일로 바꾼 첫 번은 효과 0.8배", k: (s, id) => { const a = s.qr.a; return !a?.last ? 1 : a.last === id ? 1 + 0.1 * Math.min(4, a.st || 1) : 0.8; } },
  miss: { cal: 12, ic: "📇", n: "오래 못 본 사람", t: "연하장을 쓰려다 이름 앞에서 멈췄다. 마지막으로 본 게 언제였더라.", up: "석 달 넘게 못 본 사람과 세 배로 가까워진다", dn: "자주 본 사람과는 절반만", aff: (s, who) => (s.qr.old?.includes(who) ? 3 : 0.5) },
  cold: { cal: 12, ic: "🧣", n: "한파", t: "수도가 얼까 봐 물을 똑똑 틀어 두고 잔다. 집 밖은 전부 멀다.", up: "집에서 하는 일은 효과 1.3배", dn: "밖에 나가는 일은 스태미너가 1.5배", k: (s, id) => (HOME.test(id) ? 1.3 : 1), hp: (s, id) => (OUT.test(id) ? 1.5 : 1) },
  spurt: { cal: 12, ic: "🏁", n: "마지막 스퍼트", t: "올해가 서른 날 남았다. 연초에 적은 목표를 다시 폈다가 덮었다.", side: 1, up: "투잡 효과 1.25배", dn: "투잡에 드는 스태미너도 1.25배", k: (s, id, side) => (side ? 1.25 : 1), hp: (s, id, side) => (side ? 1.25 : 1) },
};
const FIRST = { 3: "term", 6: "thanks", 9: "usual", 12: "party" };
const X = { emp: () => true };
export function use(o) { Object.assign(X, o); }
export const on = () => !!D.QRULE_ON;
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const cnt = (s) => Object.values(s.qr?.a?.t === s.t ? s.qr.a.n : {}).reduce((x, v) => x + v, 0);
const okR = (s, r) => (!r.emp || X.emp(s)) && (!r.side || (s.sj?.active || []).length > 0);
export const cur = (s) => (on() && s?.qr?.t === s?.t && RULES[s.qr.id] ? RULES[s.qr.id] : null);

// 이번 달에 붙을 규칙: 같은 달의 넷을 차례로. 못 쓰는 규칙(퇴사 뒤의 감사 기간 등)은 다음 것으로
export function pick(s) {
  if (!on() || !s.ob || s.t < FROM || !CALS.includes(s.cal)) return null;
  const c = s.cal, n = s.ng?.n || 1, all = Object.keys(RULES).filter((k) => RULES[k].cal === c), f = n === 1 ? FIRST[c] : null;
  const L = all.sort((a, b) => (a === f ? -1 : b === f ? 1 : h01(`${s.seed}:${n}:qr:${a}`) - h01(`${s.seed}:${n}:qr:${b}`)));
  const h = s.qr?.h || {}, C = L.filter((k) => okR(s, RULES[k])); // 12-26 QA: 퇴사했거나 투잡이 없으면 같은 규칙이 두 해 잇달아 나오던 것. 쓸 수 있는 것 가운데 가장 오래 안 나온 것
  return C.length ? C.reduce((a, b) => ((h[b] ?? -1) < (h[a] ?? -1) ? b : a)) : null;
}
// ── 달 시작(core.js monthStart 맨 앞, 행동력을 세기 전) ──
export function start(s) {
  if (!on() || !s.ob) return null; const q = (s.qr ||= {}), a = q.a;
  if (a && a.t !== s.t) { q.p = [a.t === s.t - 1 ? a.n : {}, ...(q.p || [])].slice(0, 2); q.a = null; }
  if (!q.a) q.a = { t: s.t, n: {}, sd: 0, last: null, st: 0 };
  const id = pick(s); delete q.pp; delete q.old; delete q.top; delete q.did; if (!id) { delete q.t; delete q.id; return null; }
  q.t = s.t; q.id = id; (q.h ||= {})[id] = s.t;
  if (id === "usual") { const m = {}; for (const n of q.p || []) for (const [k, v] of Object.entries(n)) m[k] = (m[k] || 0) + v; q.top = Object.entries(m).filter(([k, v]) => v >= 2 && k !== "rest" && !(D.FUN4_ON && /^(tu_class|ch_shift|work_hard)$/.test(k)) /* 12-27 빠지면 안 되는 일은 반토막 내지 않는다(같은 단추를 두 배로 누르게 됐다) */ && D.ACTIONS[k]).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).slice(0, 2).map((x) => x[0]); q.did = Object.keys(m); }
  if (id === "miss") q.old = Object.entries(s.rel || {}).filter(([, x]) => x && s.t - (x.last ?? x.met ?? s.t) >= 3).map((x) => x[0]);
  return RULES[id];
}
// ── 계산 ──
export function m(s, key) { return cur(s)?.m?.[key]; } // core.js mod(): 곱하는 열쇠는 곱하고, 더하는 열쇠(기본값 0)는 더한다
let K = 1; // 지금 하는 행동의 효과 배수(act 안에서만)
export const kOf = (s, id, side) => { const r = cur(s); return r?.k && !NOK.test(id) ? r.k(s, id, !!side) : 1; };
export function begin(s, id, side) { K = kOf(s, id, side); return K; }
export const kNow = () => K;
export function end(s, id, side) { // 행동이 끝난 뒤: 배수를 풀고 무엇을 했는지 적는다
  K = 1; if (!on() || !s.ob || !(D.ACTIONS[id]?.ap > 0)) return; const q = (s.qr ||= {}); if (q.a?.t !== s.t) q.a = { t: s.t, n: {}, sd: 0, last: null, st: 0 };
  const a = q.a; if (NOK.test(id)) return; a.n[id] = (a.n[id] || 0) + 1; if (side) a.sd++; a.st = a.last === id ? a.st + 1 : 1; a.last = id; if (PPL(id)) q.pp = 1;
}
export const met = (s) => { if (cur(s)) s.qr.pp = 1; }; // 말 걸기 · 약속 · 데이트(행동 목록을 안 거치는 만남)
export const hp = (s, id, side) => { const r = cur(s); return r?.hp ? r.hp(s, id, !!side) : 1; };
export const hpP = (s) => (cur(s) ? hp(s, "talk", false) : 1); // 사람 화면의 말 걸기 · 약속 · 데이트
export const aff = (s, who) => { const r = cur(s); return r?.aff ? r.aff(s, who) : 1; };
// 송년회 시즌: 사람을 한 번도 안 만났으면 마지막 행동력 1은 남겨 둔다
export const HOLD = "마지막 행동력 1은 사람 만나는 데 쓰는 달이에요";
export const held = (s) => !!cur(s)?.hold && !s.qr.pp && s.ap <= 1; // 사람 만날 1만 남았다
export function block(s, id, ap) { const r = cur(s); return r?.hold && !s.qr.pp && !PPL(id) && ap > 0 && s.ap - ap < 1 ? HOLD : null; }
// ── 화면 ──
export const pct = (v) => `×${String(Math.round(v * 100) / 100)}`;
export function look(s, id, side) { const v = kOf(s, id, side); return Math.abs(v - 1) < 0.01 ? null : { v, up: v > 1, t: pct(v) }; } // 행동 칸에 붙는 배수
export function view(s) {
  const r = cur(s); if (!r || (r.emp && !X.emp(s) && s.qr.id === "thanks")) return null; /* 12-26 감사 기간에 퇴사하면 남은 회사 일이 없다 */ const nm = (id) => String(D.ACTIONS[id]?.sn || D.ACTIONS[id]?.n || id).replace(/\(.*$/, ""), x = s.qr.id === "usual" && s.qr.top?.length ? `지난 두 달 많이 한 일: ${s.qr.top.map(nm).join(" · ")}` : r.hold ? (s.qr.pp ? "사람을 만났다. 남은 행동력은 마음대로" : "") : "";
  return { id: s.qr.id, cal: s.cal, ic: r.ic, n: r.n, t: !X.emp(s) && r.tQ ? r.tQ : r.t, up: r.up, dn: r.dn, x };
}
