// 12-25 투잡 하루 맛보기: 일하는 장면에서 버튼을 누르면 그 투잡의 첫 미니게임 한 판(규칙 · 글은 engine/taste.js). 그만하기 · 오류는 점수를 안 넘긴다(보통 결과)
// 해마다 두 번 오는 큰 일 횟수(S.mgN · mgYr …)는 건드리지 않는다. 능력치는 그 투잡 능력치를 그대로 쓴다
import { mgKeys } from "./mg.js";
import { playIn } from "./tax_mg_ui.js";
export function offer(S, sc, i, o) {
  const key = sc?.onChoose === "tst" ? sc.choices?.[i]?.mg : null; if (!key || !mgKeys(key).includes(key)) return false;
  return playIn(S, key, { skill: Math.round(S.st?.[o.stat] || 0), plays: 0, ctx: {} }, o, (r) => { if (r) S._tstMg = { score: +r.score }; else delete S._tstMg; });
}
