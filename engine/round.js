 
 
 
 
 
 
 
 
import * as GTB from "./grade_table.js";
import * as D from "./defs.js";  
export const RD = {
  start: 27, r1End: 30, r1End5: 32, end: 50,
  grades: [["S", 25000], ["A", 19000], ["B", 12000]],  
  reward: { S: { cash: 3000, statUp: 3 }, A: { cash: 1500, statUp: 0 }, B: { cash: 500, statUp: 0 } },  
  pick: { S: { cash: 2000, stat3: 4 }, A: { cash: 1000, stat3: 3 }, B: { cash: 500, stat3: 2 } },  
  r3: { stat: 3, reqCut: 10  , preMore: 6, slot: 0 },  
};
if (typeof process !== "undefined" && process.env?.RDB) Object.assign(RD, JSON.parse(process.env.RDB));  
export const roundOf = (s) => Math.max(1, s?.ng?.n || 1);
export const isR1 = (s) => roundOf(s) <= 1 && !!s?.rd && !s?.rdCont && !(typeof process !== "undefined" && process.env?.NOR1);
export const isR3 = (s) => roundOf(s) >= 3;
export const r1Yrs = (s) => (s?.ob ? 3 : 5);  
export const r1Name = (s) => (s?.ob ? "3년" : "만 5년");  
export const endAgeOf = (s) => (isR1(s) ? (s?.ob ? RD.r1End : RD.r1End5) : RD.end);
export const loveOpen = (s) => !isR1(s);  
 
export const rankLock = (s) => !!s?.ob && isR1(s) && (s?.t ?? 0) < 36;  
export const atFork = (s) => !!s && s.ended === "age" && isR1(s) && !s.forkBack && !s.recorded;  
export function pickOf(grade) { const g = grade === "C" || !RD.pick[grade] ? "B" : grade; return { ...RD.pick[g], as: g, rescued: grade === "C" }; }
export function gradeOf(nw) { for (const [g, v] of RD.grades) if (nw >= v) return g; return "C"; }  
 
export const rankOf = (raw) => GTB.rankOf(raw);
export const GT = GTB.GT, AXIS_N = GTB.AXIS_N, setGradeTable = GTB.setGradeTable;
 
export function rewardOf(grade) { const g = grade === "C" || !RD.reward[grade] ? "B" : grade; return { ...RD.reward[g], as: g, rescued: grade === "C" }; }
 
export const reqCut = (s) => (isR3(s) && !s.ng?.st3 ? RD.r3.reqCut : 0);  
export const r3Stat = (n) => (n >= 3 ? +((typeof process !== "undefined" && process.env?.R3UP) ?? RD.r3.stat) : 0);
export const preMore = (s) => (isR3(s) ? RD.r3.preMore : 0);
export const slotMore = (s) => (isR3(s) ? RD.r3.slot : 0);
 
 
 
 
 
export const isR4 = (s) => roundOf(s) >= 4;
RD.r34 = { own: 0.11, frugal: 0.95, frugalCap: 0.9, back: { min: 3, max: 5, win: 12, late: 6, trust: 60, trial: 0.3 } };
if (typeof process !== "undefined" && process.env?.RD34) { const P = JSON.parse(process.env.RD34); for (const k of Object.keys(P)) { if (P[k] && typeof P[k] === "object") Object.assign(RD.r34[k], P[k]); else RD.r34[k] = P[k]; } }
export const r34On = () => !!D.R34_ON;
export const backOn = (s) => r34On() && isR3(s);  
export const diaryOn = (s) => r34On() && isR3(s);  
export const ownOf = (s, base) => (r34On() && isR4(s) ? Math.max(base, RD.r34.own) : base);  
export function thriftOf(s) {  
  if (!r34On() || !isR4(s)) return 1;
  const seed = (s?.me?.perks || []).includes("p_seed") ? D.CARD("p_seed")?.m?.livingMult ?? 0.93 : 1;
  return Math.max(RD.r34.frugal, RD.r34.frugalCap / seed);
}
 
export function perkList(n) {
  const L = [];
  if (n >= 3) L.push(["몸에 밴 감각", `모든 능력치를 ${RD.r3.stat} 얹고 시작한다`], ["업계 소식", `판 변화 소식이 ${RD.r3.preMore}달 먼저 들린다`], ["지난 판 인연", "지난 인생에서 가까웠던 사람 한 명과 아는 사이로 시작한다"]);
  if (n >= 3 && D.R34_ON) L.push(["지난 장부", "같은 투잡을 다시 고르면 지난 인생의 제자·멘티·단골이 첫해에 찾아온다"], ["투자 일기", "지난 인생에서 본 투자 사건이면 그때 고른 것과 결과가 한 줄 남아 있다"]);
  if (n >= 4 && D.R34_ON) L.push(["직접 뛴 돈 인정", "투잡으로 직접 번 돈이 파이어 목표를 조금 더 깎는다"], ["검소한 습관", `생활비 −${Math.round((1 - RD.r34.frugal) * 100)}% ('종잣돈'과 겹치면 합쳐서 −${Math.round((1 - RD.r34.frugalCap) * 100)}%까지)`]);
  return L;
}
