 
 
 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import { log, salary } from "./core.js";

export const LEAVE = {
  months: { big: 12, fin: 12, mid: 12, public: 18, startup: 6 }, def: 12, exec: 3,  
  mat: 3,  
  steps: [[3, 250, 1], [6, 200, 1], [12, 160, 0.8]],  
  keep: { big: 3, fin: 3 },  
  back: { big: { perf: 50, capB: 1 }, fin: { perf: 50, capB: 1 }, mid: { perf: 50, capB: 1 }, public: { perf: 50 }, startup: { perf: 35 } },  
  lock: ["co_lunch", "co_project", "co_resume", "work_hard", "overtime", "office_chat", "company_dinner", "apply_job"],  
};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const working = (s) => !!s?.co && !(s.co.quit || s.co.fired);
const cidOf = (s) => s.co?.cid || "first";
 
export const box = (s) => { const L = s?.co?.leave; return D.BABY_LEAVE_ON && L && typeof L === "object" && working(s) && (L.cid || "first") === cidOf(s) ? L : null; };
export const on = (s) => { const L = box(s); return !!L && s.t >= L.from && s.t < L.to; };
export const atWork = (s) => working(s) && !on(s);  
export const lockWhy = (s, id) => (LEAVE.lock.includes(id) && on(s) ? "휴직 중이에요" : null);
export const monthsFor = (s) => (D.RANKS[s.co?.rank]?.exec ? LEAVE.exec : LEAVE.months[s.co?.type] ?? LEAVE.def);
 
export function payAt(k, m, sal) {
  if (m <= LEAVE.mat) return { amt: sal, label: "출산휴가 급여" };
  const q = m - LEAVE.mat; if (q <= (LEAVE.keep[k] || 0)) return { amt: sal, label: "육아휴직 급여" };
  const st = LEAVE.steps.find((x) => q <= x[0]); if (!st) return { amt: 0, label: "육아휴직 급여" };
  return { amt: Math.round(Math.min(st[1], sal * st[2])), label: "육아휴직 급여" };
}
 
export function pay(s) { if (!on(s)) return null; const L = s.co.leave; return payAt(L.k, s.t - L.from + 1, salary(s)); }
 
export function statLine(s) { if (!on(s)) return ""; const L = s.co.leave, m = s.t - L.from + 1; return `${m <= LEAVE.mat ? "출산휴가" : pay(s).amt ? "육아휴직" : "무급 휴직"} · ${L.to - s.t}달 남음`; }

const PAY_N = {
  big: "다음 석 달은 회사가 월급만큼 채워 주고, 그 뒤 석 달 최대 200만 · 마지막 석 달 최대 160만",
  fin: "다음 석 달은 회사가 월급만큼 채워 주고, 그 뒤 석 달 최대 200만 · 마지막 석 달 최대 160만",
  mid: "석 달 최대 250만 · 다음 석 달 200만 · 그 뒤 160만",
  public: "석 달 최대 250만 · 다음 석 달 200만 · 그 뒤 여섯 달 160만 · 마지막 석 달은 무급",
  startup: "석 달 최대 250만",
};
 
export function onBirth(s) {
  if (!D.BABY_LEAVE_ON || !working(s) || s.co.move) return "";
  const co = s.co, months = monthsFor(s), k = co.type;
  co.leave = { from: s.t + 1, to: s.t + 1 + months, k, cid: cidOf(s) };
  if ((co.waitPost ?? -1) > s.t) co.waitPost += months;  
  log(s, "출산휴가와 육아휴직에 들어갔다.", "work");
  if (months <= LEAVE.mat) return `출산휴가를 쓴다(${months}달). 그동안 월급은 그대로 나오고 회사 일은 쉰다`;
  return `출산휴가 석 달에 이어 육아휴직을 쓴다(모두 ${months}달). 석 달은 월급이 그대로 나오고, 그 뒤로는 육아휴직 급여가 들어온다: ${PAY_N[k] || PAY_N.mid}. 그동안 회사 일은 쉰다`;
}

const BACK_T = {
  big: (m) => `${m}달 만의 출근. 사원증은 그대로 찍히고 자리도 그대로다. 다만 맡던 일은 옆자리 동료 이름으로 돌아가고 있다. 인사 면담은 짧았다. "올해는 적응부터 하시죠."`,
  fin: (m) => `${m}달 만의 출근. 인사팀이 내민 종이에는 전에 있던 곳이 아니라 다른 본부 이름이 적혀 있다. 새 자리 모니터에는 실적표가 먼저 떠 있다. 숫자는 쉬는 동안에도 쉬지 않았다.`,
  mid: (m) => `${m}달 만의 출근. 자리는 그대로인데 모니터 옆 화분만 바뀌었다. 팀장이 커피를 건네며 말했다. "왔네. 이번 분기는 천천히 따라와요."`,
  public: (m) => `${m}달 만의 출근. 순환 배치로 부서가 바뀌어 있다. 새 자리 서랍에는 앞사람이 두고 간 업무 편람이 들어 있다. 호봉은 쉬기 전 그대로 이어진다. 누구도 왜 이렇게 오래 쉬었느냐고 묻지 않는다.`,
  startup: (m) => `${m}달 만의 출근. 자리는 그대로다. 일은 그대로가 아니다. 메신저에는 안 읽은 알림이 네 자리 숫자로 쌓여 있고, 내가 만들던 화면은 두 번 갈아엎어져 있다. 대표가 지나가며 말했다. "딱 맞춰 왔네요. 오늘 회의부터 들어와요."`,
};
function back(s, notes, scenes) {
  const co = s.co, L = co.leave, B = LEAVE.back[L.k] || LEAVE.back.mid, m = L.to - L.from;
  co.perf = B.perf; co.eye = 0; if (B.capB) co.capB = true; co.lvN = (co.lvN || 0) + 1; delete co.leave;
  const tail = `성과 ${B.perf}에서 다시 시작${B.capB ? " · 다음 연말 평가 B 이하" : ""}`;
  scenes.push({ kind: "story", tag: "회사", title: "복직", rpT: ` (${tail})`, text: `${(BACK_T[L.k] || BACK_T.mid)(m)} (${tail})`, choices: [{ t: "계속", eff: {}, text: "" }] });
  notes.push(`휴직이 끝났다 · ${tail}`);
  log(s, "휴직을 마치고 회사로 돌아갔다.", "work");
}
 
export function month(s, notes, scenes) {
  const co = s.co, L = co.leave;
  co.eye = clamp((co.eye || 0) - 2, 0, 100);  
  if (s.cal === 12) { co.lvY = s.year; notes.push("휴직 중이라 올해 연말 평가는 없다"); }  
  if (s.t + 1 >= L.to) back(s, notes, scenes);
}
 
 
 
const HI_TX = {
  F: [
    (m) => `알람이 울리지 않는 아침이다. 출입증은 서랍 속에 있다. 메신저도 조용하다. 옆에서 아기가 작게 뒤척인다. 앞으로 ${m}, 회사 일은 쉰다.`,
    (m) => `두 번째 휴직의 첫 아침. 이번엔 하루가 어떻게 흘러갈지 안다. 젖병 소독기 버튼은 손이 먼저 찾는다. 큰아이가 동생 이불을 덮어 주겠다며 낑낑댄다. 앞으로 ${m}.`,
    (m) => `또 휴직 첫날이다. 현관의 작은 신발이 또 늘었다. 아침은 전쟁인데, 이제 전쟁에도 순서가 있다. 등원, 밥, 수유. 앞으로 ${m}.`,
  ],
  M: [
    () => `휴직 첫날 아침. 셔츠 대신 수유 쿠션을 들었다. 회사 메신저 알림은 꺼 두었다. 아기가 내 손가락을 꽉 쥔다. 생각보다 힘이 세다.`,
    () => `두 번째 휴직의 첫 아침. 기저귀 가방 싸는 데 이제 3분이면 된다. 지난번엔 30분이 걸렸다. 유모차 바퀴 소리만 들어도 어디가 덜컹거리는지 안다.`,
  ],
};
export function hello(s, push = true) {  
  if (!D.BABY_LEAVE_ON || !s || s.over || s.ended) return null;
  const L = box(s), sjOn = (s.sj?.active || []).length > 0; let g = null, n = 0, m = 0;
  if (L && s.t === L.from && !L.hi) { L.hi = 1; g = "F"; n = s.co.lvN || 0; m = L.to - L.from; m = m === 3 ? "석 달" : `${m}달`; }
  else if (!L && s.me?.gender !== "F" && working(s) && s.flags?.parental_leave === s.t - 1 && s.seen?.lv_hi !== s.t) { g = "M"; n = s.seen?.lv_hi != null ? 1 : 0; }
  if (!g) return null;
  const T = HI_TX[g], body = T[Math.min(n, T.length - 1)](m);
  const sc = { kind: "event", tag: "가족", id: "lv_hi", title: "휴직 첫날 아침", pace: "keep", text: `${body}\n\n창문을 열고 숨을 크게 들이마셨다. "좋다! 육아와 투잡에 집중해야겠다!"\n\n그래도 이번 휴직, 마음을 먼저 둘 곳은?`,
    choices: [{ t: "아이 곁에 마음을 둔다", eff: { family: 5, mental: 2 }, text: (s.fam?.kids?.length || 0) >= 2 ? "투잡 알림은 꺼 두었다. 큰아이와 작은아이 사이에 누워 낮잠을 같이 잤다. 셋 다 코를 골았다." : "투잡 알림은 꺼 두었다. 아기 낮잠 시간에 같이 잤다. 둘 다 코를 골았다." },
      { t: sjOn ? "낮잠 시간은 투잡에 쓴다" : "낮잠 시간에 투잡을 알아본다", eff: { ap: 1, hp: -2 }, text: sjOn ? "아기가 잠든 40분. 노트북을 무릎에 올렸다. 키보드 소리를 죽이느라 손끝에 힘이 들어갔다." : "아기가 잠든 40분. 휴대폰으로 투잡 후기를 읽었다. 저장한 글이 열두 개가 됐다." }] };
  s.seen = s.seen || {}; s.seen.lv_hi = s.t;
  if (push) (s.sceneQ = Array.isArray(s.sceneQ) ? s.sceneQ : []).push(sc);
  return sc;
}
 
export function demo(s, kind) {
  if (!working(s)) return null;
  if (kind === "back") { s.co.leave = { from: s.t - monthsFor(s) + 1, to: s.t + 1, k: s.co.type, cid: cidOf(s) }; const sc = [], nt = []; month(s, nt, sc); return sc[0] || null; }
  const ln = onBirth(s); if (s.co.leave) { s.co.leave.from = s.t; s.co.leave.to = s.t + monthsFor(s); } const hi = hello(s, false);   return ln ? [{ kind: "story", tag: "회사", title: "휴직", text: ln, choices: [{ t: "계속", eff: {}, text: "" }] }, hi].filter(Boolean) : null;
}
