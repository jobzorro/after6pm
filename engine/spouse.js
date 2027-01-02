 
 
 
 
 
 
 
 
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import { CHAR, charAge, log, jo, won, addMoney, addAff, heroJob } from "./core.js"; import { jonOf } from "./love.js";

const P = GEN.SPOUSE_PAY?.who || {}, AGES = GEN.SPOUSE_PAY?.ages || [24, 55];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const SP = {
  x: 1,  
  leave: {  
    emp: { months: 12, steps: [[3, 250, 1], [6, 200, 1], [12, 160, 0.8]], pause: 12 },
    self: { months: 12, steps: [[3, 150, 0], [12, 1e9, 0.6]], pause: 6 },
  },
  ask: { kids: 2, before: 24  , after: 3  , p: { never: 0, torn: 0.5, likely: 1 } },  
  extra: 6,  
  quit: { family: 10, kidCut: 0.85, ap: 1 },  
  stay: { never: 0, torn: -5, likely: -9 },  
  back: { kidAge: 7, cut: 0.85, family: 6 },  
  bonus: { at: [[10, 20], [84, 108]], x: [20, 60]  , trip: 0.2 },  
  old: [270, 330, 120],  
  RANK: ["사원", "대리", "과장", "차장", "부장"],
};
if (typeof process !== "undefined" && process.env?.SPB) SP.bonus.x = JSON.parse(process.env.SPB);  
const envX = () => { const v = typeof process !== "undefined" ? process.env?.SPX : undefined; return v !== undefined && v !== "" ? +v : SP.x; };
const youngest = (s) => (s.fam.kids || []).reduce((m, k) => Math.min(m, s.t - k.born), 1e9);
 
export function box(s) {
  const id = s.fam?.spouse; if (!id) return null;
  if (!s.fam.sp || s.fam.sp.id !== id) s.fam.sp = { id, pause: 0, base: P[id]?.rel ? D.COMPANY_TYPES[s.co?.type]?.pay || 285 : 1 };
  return s.fam.sp;
}
export const stanceOf = (id) => P[id]?.stance || "torn";
const careerAge = (s, B) => clamp(Math.floor(charAge(s, CHAR[B.id]) - (B.pause || 0) / 12), AGES[0], AGES[1]);
 
export function rankOf(s) { const B = box(s), o = B && P[B.id]; if (!o?.promo) return -1; const a = careerAge(s, B); return o.exec && a >= o.exec ? 5 : o.promo.filter((x) => a >= x).length; }
 
export function fullPay(s) {
  const B = box(s); if (!B) return 0; const c = CHAR[B.id], o = P[B.id];
  if (!o) return /학생|취준|준비생/.test(c?.job || "") ? SP.old[2] : (c?.age || 30) > 35 ? SP.old[1] : SP.old[0];
  return Math.round((o.pay[careerAge(s, B)] || 0) * (B.base || 1) * (B.cut || 1) * envX());
}
export const spWorks = (s) => { const B = box(s); return !!B && !B.quit; };  
export const spEmp = (s) => { const B = box(s); return !!B && !B.quit && !onLeave(s) && !!P[B.id] && P[B.id].leave !== "self" && !/대표|사장|대행|객원/.test(heroJob(s, B.id))  ; };  
export const onLeave = (s) => { const B = box(s); return !!B && !B.quit && B.leaveTo != null && s.t < B.leaveTo; };
 
export function payNow(s) {
  const B = box(s); if (!B || B.quit) return 0; const full = fullPay(s);
  if (!onLeave(s)) return full;
  const L = SP.leave[P[B.id]?.leave || "emp"], m = s.t - B.leaveFrom + 1; if (m > L.months) return 0;  
  const st = L.steps.find((x) => m <= x[0]) || L.steps[L.steps.length - 1];
  return Math.round(st[2] ? Math.min(st[1], full * st[2]) : st[1]);
}
 
 
 
const LV_M = { public: 18, gov: 18, startup: 6 }, TEAM_K = { b: "big", f: "fin", m: "mid", p: "public", s: "startup" };
export function leaveKind(s, id) { const o = P[id]; if (o?.rel) return s.co && !(s.co.quit || s.co.fired) ? s.co.type : ""; if (o) return o.track || ""; const m = /^t([bfmps])/.exec(id || ""); return m ? TEAM_K[m[1]] : ""; }
export const leaveMonths = (s, id) => ((P[id]?.leave || "emp") !== "emp" ? SP.leave.self.months : D.BABY_LEAVE_ON ? LV_M[leaveKind(s, id)] ?? SP.leave.emp.months : SP.leave.emp.months);
 
export function onBirth(s) {
  const B = box(s); if (!B || B.quit) return ""; const kind = P[B.id]?.leave || "emp", L = SP.leave[kind], n = CHAR[B.id].name, M = leaveMonths(s, B.id);
  const from = D.BABY_LEAVE_ON ? s.t + 1 : s.t;  
  B.leaveFrom = from; B.leaveTo = from + M; B.pause = (B.pause || 0) + (kind === "emp" ? M : L.pause);
  return kind === "emp" ? `${jo(n, "이", "가")} 육아휴직에 들어갔다(${M}달). 그동안 월급 대신 육아휴직 급여가 들어온다: 첫 석 달 최대 250만 · 다음 석 달 200만${M > 12 ? " · 그 뒤 여섯 달 160만 · 마지막 여섯 달은 무급" : M > 6 ? " · 그 뒤 160만" : ""}. 승급은 멈춘다`
    : `${jo(n, "이", "가")} 일을 줄였다(${L.months}달). 프리랜서·자영업이라 육아휴직 급여는 없다: 석 달은 ${CHAR[B.id].gender === "M" ? "나라 지원" : "출산 급여"} 150만, 그 뒤는 벌이의 60%`;
}
const sc = (s, k, title, text, choices) => ({ kind: "event", who: s.fam.spouse, tag: "가족", once: "big", expr: k === "never" ? "smile" : "neutral", bg: "home", title: `${CHAR[s.fam.spouse].name} · ${title}`, text, onChoose: "sp_ev", sp: k, best: [], choices });
const N = (s) => CHAR[s.fam.spouse].name;
 
export const studyOff = (s) => (s.dr?.O || []).some((o) => o.id === "study" && !o.end && o.A?.[0] === 0 && (o.A.length === 1 || s.t - o.t < 8));
 
const ownCo = (s, id) => (id === "c031" && s.hl?.c031?.L?.L2 != null) || (id === "c017" && s.hl?.c017?.L?.L4 != null), selfOf = (s, id) => (P[id]?.leave || "emp") === "self" || ownCo(s, id);
export function askScene(s) {
  const n = N(s), st = stanceOf(s.fam.spouse), self = selfOf(s, s.fam.spouse), B = box(s), on = onLeave(s), left = on ? B.leaveTo - s.t : 0, paid = on && B.leaveTo - B.leaveFrom < SP.leave[self ? "self" : "emp"].months;  
  const text = st === "likely"
    ? `둘째가 백일을 넘긴 밤. ${jo(n, "이", "가")} 젖병 여섯 개를 삶다가 불을 끈다. ${self ? "밀린 일감 목록을" : on ? "복직 날짜가 적힌 달력을" : "내일 아침 회의 알림이 뜬 휴대폰을"} 한참 보더니, 일을 그만두면 어떻겠느냐고 묻는다. 어린이집 대기는 47번이고 지난주에는 두 아이가 번갈아 열이 났다. 농담처럼 꺼냈지만 눈은 웃지 않는다.`
    : `${!on ? `아이 둘을 겨우 재운 저녁` : left <= 2 ? (self ? "일을 다시 늘리기로 한 달을 코앞에 둔 저녁" : "복직을 코앞에 둔 저녁") : self ? `일을 다시 늘리기까지 ${left}달 남은 저녁` : `복직까지 ${left}달 남은 저녁`}. ${jo(n, "이", "가")} ${self ? "거래처 연락처와" : "사직서 양식과"} 어린이집 입소 확인서를 식탁에 나란히 놓는다. 둘 다 아직 빈칸이다. 일을 놓고 싶지는 않은데 ${on ? "둘을 맡기고 나갈 자신도 없다고" : s.co?.quit || s.co?.fired || (s.lv && s.t >= s.lv.from && s.t < s.lv.to) ? "이대로 계속 다니는 것도 버겁다고" : "이대로 둘 다 다니는 것도 버겁다고"} 한다. 내 생각을 묻는다.`;
  return sc(s, "ask", "그만둘까", text, [
    { t: "계속 다니자고, 등원은 내가 맡겠다고 한다", eff: {}, text: `${jo(n, "은", "는")} 한참 말이 없다가 고개를 끄덕였다. 다음 날 아침, 어린이집 가방 두 개가 현관에 나와 있었다. 하나는 내 몫이다.` },
    { t: "그만두라고, 벌이는 내가 맡겠다고 한다", eff: {}, text: `${jo(n, "이", "가")} 길게 숨을 내쉬었다. 그날 밤은 오랜만에 둘 다 알람 없이 잤다. 다음 달부터 통장에 들어오는 줄이 하나 줄어든다.` },
    { t: `${!on ? (self ? "여섯 달만 일을 줄이자고" : "육아휴직을 여섯 달 써 보자고") : self ? "여섯 달만 더 쉬자고" : "휴직을 여섯 달 더 쓰자고"} 한다`, eff: {}, text: `${self ? "일감은 여섯 달 뒤에 다시 받기로 했다" : !on ? "다음 날 회사에 신청서를 냈다. 월급 대신 육아휴직 급여가 들어온다" : paid ? "회사에 연장 신청서를 냈다. 늘린 달에는 급여가 더 적다" : "회사에 연장 신청서를 냈다. 늘린 여섯 달은 급여가 안 나온다"}. ${jo(n, "은", "는")} ${on ? "달력의 날짜를 여섯 칸 뒤로 옮겨 적었다" : "달력에서 여섯 달 뒤 날짜를 찾아 동그라미를 쳤다"}.` },
  ]);
}
export function neverScene(s) {
  const n = N(s), self = selfOf(s, s.fam.spouse);
  return sc(s, "never", "그만둘 생각은 없다", `둘째가 백일을 넘긴 밤. ${jo(n, "이", "가")} 달력에 ${self ? "일을 다시 받는 날을" : onLeave(s) ? "복직 날짜를" : "다음 달 출장 날짜를"} 빨간 펜으로 적는다. 그만둘 생각은 한 번도 안 했다고 한다. 아이 둘을 키우는 사람이 일까지 잘하면 그게 제일 멋있지 않으냐고. 휴대폰 알람은 벌써 평소보다 한 시간 일찍 맞춰져 있다.`, [
    { t: "아침 등원은 내가 맡겠다고 한다", eff: { family: 5 }, text: `${jo(n, "이", "가")} 웃으며 어린이집 가방을 내 쪽으로 밀었다. 일하는 사람이 둘인 집은 아침이 전쟁이고, 그 전쟁을 같이 치르기로 했다.` },
    { t: "멋있다고 한다", eff: { family: 3, mental: 2 }, text: `${jo(n, "은", "는")} 그 말은 승진하고 나서 다시 해 달라고 했다.` },
  ]);
}
export function backScene(s) {
  const n = N(s);
  return sc(s, "back", "다시 일해 볼까", `막내가 초등학교에 들어간 봄. ${jo(n, "이", "가")} 오래된 노트북을 꺼내 이력서를 연다. 빈칸이 된 몇 해를 뭐라고 써야 할지 모르겠다고 한다. 그래도 다시 일해 보고 싶다고, 조금 겁은 난다고 한다.`, [
    { t: "빈칸에는 '아이 둘을 키움'이라고 쓰라고 한다", eff: {}, text: `${jo(n, "이", "가")} 그 줄을 정말로 적었다. 석 달 뒤 첫 출근 날, 현관에서 구두를 세 번 고쳐 신고 나갔다. 급여는 예전만 못하지만 통장에 줄이 하나 다시 생겼다.` },
    { t: "서두르지 말라고 한다", eff: { family: 2 }, text: `${jo(n, "은", "는")} 노트북을 덮었다. 이력서는 지우지 않고 저장해 뒀다.` },
  ]);
}
 
 
const B_STUDIO = ["c008", "c079", "c010", "c013", "c059", "c065", "c071", "c015", "c028", "c072", "c093", "c005", "c062", "c038"];
export const bonusKind = (id) => { const o = P[id] || {}, n = o.trackN || ""; return id === "c133" || /건물/.test(n) ? "own" : B_STUDIO.includes(id) ? "studio" : /공무원|호봉/.test(n) ? "pub" : (o.leave || "emp") === "emp" && id !== "c055" && /중견|대기업|스타트업|금융|개발|내 회사|공기업|PB/.test(n) ? "corp" : "any"; };
const BONUS = {
  corp: [
    ["성과급 문자", (n, v, J) => `저녁을 먹는데 ${n}의 휴대폰이 울렸다. 문자를 읽고는 말없이 화면을 내 쪽으로 돌렸다. 입금 ${v}. "${J("우리 팀이 올해 1등이래. 3년 치가 한꺼번에 나왔어. 떨어질 줄 알고 말 안 했지.", "우리 팀이 올해 1등이래요. 3년 치가 한꺼번에 나왔어요. 떨어질 줄 알고 말 안 했죠.")}"`],
    ["오래 묵힌 주식", (n, v, J) => `${jo(n, "이", "가")} 서랍에서 오래된 봉투를 꺼냈다. 입사 초에 떠밀려 받은 회사 주식 확인서였다. "${J(`이거 팔 수 있게 됐대. 세금 떼고 ${v}.`, `이거 팔 수 있게 됐대요. 세금 떼고 ${v}.`)}" 둘이 동그라미 개수를 세 번 세었다.`]],
  pub: [
    ["성과상여금", (n, v, J) => `${jo(n, "이", "가")} 케이크를 사 들고 들어왔다. "${J(`올해 최고 등급 나왔어. 상여금에, 그동안 공제회에 부은 돈 중간 정산까지 해서 ${v}.`, `올해 최고 등급 나왔어요. 상여금에, 그동안 공제회에 부은 돈 중간 정산까지 해서 ${v}.`)}" 한 번도 못 받아 본 등급이라고 했다.`],
    ["만기가 된 통장", (n, v, J) => `${jo(n, "이", "가")} 식탁에 통장 하나를 올려놓았다. 첫 월급부터 매달 빠져나가게 해 둔 공제회 통장이었다. "${J("나도 잊고 있었는데 오늘 만기래. 이자가 이자를 낳았나 봐.", "저도 잊고 있었는데 오늘 만기래요. 이자가 이자를 낳았나 봐요.")}" 마지막 줄에 ${v}이 찍혀 있었다.`]],
  own: [
    ["올해의 몫", (n, v, J) => `집안 일이 올해 유난히 잘 풀렸다. ${jo(n, "이", "가")} 두툼한 봉투를 식탁에 올려놓고 웃었다. "${J(`올해는 내가 제일 고생했대. ${v}이래.`, `올해는 제가 제일 고생했대요. ${v}이래요.`)}" 봉투보다 그 말이 더 좋은 눈치였다.`],
    ["팔린 땅", (n, v, J) => `집안에서 오래 들고만 있던 땅이 팔렸다. 어른들이 그동안 궂은일을 맡아 온 값이라며 ${n}의 몫을 떼어 주었다. ${v}. "${J("나 그냥 심부름한 줄 알았는데, 다 세고 계셨나 봐.", "저는 그냥 심부름한 줄 알았는데, 다 세고 계셨나 봐요.")}"`]],
  studio: [
    ["큰 계약", (n, v, J) => `${jo(n, "이", "가")} 신발도 안 벗고 현관에서 외쳤다. "${J("됐어! 그 계약 됐어!", "됐어요! 그 계약 됐어요!")}" 석 달 동안 열한 번 고쳐 보낸 견적이었다. 계약금만 ${v}. 둘이 거실에서 한참 뛰었다.`],
    ["이름값", (n, v, J) => `${n}의 이름을 보고 먼저 연락이 왔다. 그동안 쌓은 일감과 이름을 통째로 사고, 일은 그대로 맡기고 싶다는 제안이었다. 도장을 찍고 나온 ${jo(n, "이", "가")} 계약서를 건넸다. ${v}. "${J("나 이제 좀 잘하는 사람 같지?", "저 이제 좀 잘하는 사람 같죠?")}"`]],
  any: [
    ["붙잡는 돈", (n, v, J) => `다른 곳에서 ${jo(n, "을", "를")} 모셔 가겠다는 전화가 왔다. 소문이 돌자 지금 일하는 곳에서 먼저 봉투를 내밀었다. 몇 해만 더 같이하자는 조건으로 ${v}. "${J("나 몸값이라는 게 있었네?", "저 몸값이라는 게 있었네요?")}"`],
    ["잊고 있던 통장", (n, v, J) => `${jo(n, "이", "가")} 식탁에 통장 하나를 올려놓았다. 첫 월급부터 매달 조금씩 사 모은 펀드였다. "${J("힘들 때마다 깰까 하다가 그냥 잊어버렸거든.", "힘들 때마다 깰까 하다가 그냥 잊어버렸거든요.")}" 마지막 줄에 ${v}이 찍혀 있었다.`]],
};
export function bonusScene(s, k) {
  const id = s.fam.spouse, n = N(s), v = Math.round(fullPay(s) * SP.bonus.x[k] / 10) * 10, bk = (id === "c031" && s.hl?.c031?.L?.L2 != null) || (id === "c017" && s.hl?.c017?.L?.L4 != null) ? "studio" : bonusKind(id)  , [t, tx] = BONUS[bk][["c026", "c055", "c056"].includes(id) ? 1 : k]  , tr = Math.min(500, Math.round(v * SP.bonus.trip / 10) * 10);
  return { ...sc(s, "bonus", t, tx(n, won(v), (b, z) => (jonOf(id, s) ? z : b)), [
    { t: "저축해 두자고 한다", eff: {}, text: `${jo(n, "이", "가")} 고개를 끄덕였다. 그래도 오늘 저녁은 치킨으로 하기로 했다.` },
    { t: "바로 투자 계좌로 옮기자고 한다", eff: {}, text: `둘이 나란히 앉아 이체 버튼을 같이 눌렀다. "떨어져도 서로 탓하기 없기다."` },
    { t: `${won(tr)}은 여행에 쓰자고 한다`, eff: {}, text: `${jo(n, "은", "는")} 벌써 숙소를 찾고 있었다. 바닷가 방에서 이틀 동안 아무 계산도 하지 않았다.` },
  ]), expr: "smile", spV: v, spTr: tr };
}
 
export function spMonth(s, r, notes, scenes) {
  const B = box(s); if (!B) return; const n = CHAR[B.id].name, K = s.fam.kids || [];
  { const Q = (s.fam.spB = s.fam.spB || { n: 0 });  
    if (Q.id !== B.id) { Q.id = B.id; Q.at = null; }   if (Q.n < 2 && SP.bonus.x[Q.n] > 0) { if (Q.at == null) Q.at = s.t + r.int(SP.bonus.at[Q.n][0], SP.bonus.at[Q.n][1]); else if (s.t >= Q.at && !B.quit && !onLeave(s) && fullPay(s) >= 150) { scenes.push(bonusScene(s, Q.n)); Q.n++; Q.at = null; } } }
  if (!B.quit && B.leaveTo != null && s.t + 1 === B.leaveTo) notes.push(`${jo(n, "이", "가")} 다음 달에 일터로 돌아간다. 월급이 다시 들어온다(${fullPay(s)}만)`);
  if (!B.quit && !onLeave(s)) { const rk = rankOf(s); if (rk >= 0) {
    if (B.rank != null && rk > B.rank) { const what = rk >= 5 ? "임원이 됐다" : `${jo(SP.RANK[rk], "으로", "로")} 승진했다`; notes.push(`${jo(n, "이", "가")} ${what}. 월급 ${fullPay(s)}만`); s.fam.happy = clamp((s.fam.happy || 0) + 3, 0, 100); log(s, `${jo(n, "이", "가")} ${what}.`, "life"); }
    B.rank = rk; } }
  if (K.length >= SP.ask.kids && B.asked == null && !B.quit && !studyOff(s)   && youngest(s) >= SP.ask.after && youngest(s) < SP.ask.before) {
    B.asked = s.t; const st = stanceOf(B.id);
    if (st === "never") scenes.push(neverScene(s)); else if (r.chance(SP.ask.p[st] ?? 0.5)) scenes.push(askScene(s));
  }
  if (B.quit && B.backAsk == null && K.length && youngest(s) >= SP.back.kidAge * 12) { B.backAsk = s.t; scenes.push(backScene(s)); }
}
export function choose(s, r, i, okv, scn) {
  const B = box(s); if (!B) return []; const k = scn?.sp, n = CHAR[B.id].name, fam = (v) => { s.fam.happy = clamp((s.fam.happy || 0) + v, 0, 100); return v ? `가족 ${v > 0 ? "+" : ""}${v}` : ""; };
  if (k === "bonus") {
    const v = scn.spV || 0; s.cash += v; addMoney(s, "inc", "배우자 성과급", v); log(s, `${n}에게 성과급 ${won(v)}이 들어왔다.`, "life");
    if (i === 1) { const x = Math.min(v, Math.max(0, s.cash)); s.cash -= x; s.invest += x; return [`배우자 성과급 +${won(v)}`, `투자 +${won(x)}`, fam(2)].filter(Boolean); }
    if (i === 2) { const t = scn.spTr || 0; s.cash -= t; addMoney(s, "exp", "가족 여행", t); const g = addAff(s, B.id, 5); return [`배우자 성과급 +${won(v)}`, `여행 −${won(t)}`, fam(9), g ? `${n} 호감 +${Math.round(g)}` : ""].filter(Boolean); }
    return [`배우자 성과급 +${won(v)}`, fam(3)].filter(Boolean);
  }
  if (k === "ask") {
    if (i === 0) return [fam(SP.stay[stanceOf(B.id)] ?? -5), `${jo(n, "은", "는")} 계속 다닌다`].filter(Boolean);
    if (i === 1) { B.quit = true; B.quitT = s.t; B.leaveTo = null; log(s, `${jo(n, "이", "가")} 일을 그만뒀다.`, "life"); return [fam(SP.quit.family), "배우자 수입이 끊긴다", `아이 비용 −${Math.round((1 - SP.quit.kidCut) * 100)}% · 배우자가 손을 보탠다(행동력 +${SP.quit.ap})`]; }
    const L = SP.leave[P[B.id]?.leave || "emp"], on = onLeave(s); if (!on) B.leaveFrom = s.t;   const M0 = on ? B.leaveTo - B.leaveFrom : 0; B.leaveTo = (on ? B.leaveTo : s.t) + SP.extra; B.pause = (B.pause || 0) + SP.extra; return [fam(4), !on ? `${SP.extra}달 쉰다(그동안 ${L === SP.leave.self ? "수입이 준다" : "육아휴직 급여만 들어온다"})` : `${SP.extra}달 더 쉰다(${M0 >= L.months ? "늘린 달은 수입 없음" : "늘린 달은 수입이 준다"})`];
  }
  if (k === "back") { if (i === 0) { B.pause = (B.pause || 0) + Math.max(0, s.t - (B.quitT ?? s.t)); B.quit = false; B.cut = SP.back.cut; B.leaveTo = null; B.rank = null; log(s, `${jo(n, "이", "가")} 다시 일을 시작했다.`, "life"); return [fam(SP.back.family), `배우자 수입이 돌아온다(월 ${fullPay(s)}만)`]; } return []; }
  return [];
}
 
export function statLine(s) {
  const B = box(s); if (!B) return ""; if (B.quit) return "일을 그만둠";
  if (onLeave(s)) { const L = SP.leave[P[B.id]?.leave || "emp"], m = s.t - B.leaveFrom + 1; return `${m > L.months ? "무급 휴직" : P[B.id]?.leave === "self" ? "일을 줄임" : "육아휴직"} · ${B.leaveTo - s.t}달 남음`; }
  const rk = rankOf(s); return rk >= 5 ? "임원" : rk >= 0 ? SP.RANK[rk] : P[B.id]?.trackN || "";
}
export const kidCut = (s) => (s.fam?.sp?.quit && s.fam.sp.id === s.fam.spouse ? SP.quit.kidCut : 1);
export const quitAp = (s) => (s.fam?.sp?.quit && s.fam.sp.id === s.fam.spouse ? SP.quit.ap : 0);
 
export function demo(s, kind) { box(s); return kind === "never" ? neverScene(s) : kind === "back" ? backScene(s) : askScene(s); }
