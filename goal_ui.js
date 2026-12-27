 
 
 
 
 
 
import * as D from "./engine/defs.js";
import * as SJ from "./engine/sj.js";
import * as SYN from "./engine/syn.js";
import * as PR from "./engine/pr.js";
import * as CS from "./engine/cs.js";
import * as INS from "./engine/insta.js";
import * as ABS from "./engine/jobs/abnb_stage.js";
import * as TR from "./engine/jobs/tarot.js";
import * as WN from "./engine/jobs/webnovel.js";
import * as TU from "./engine/jobs/tutoring.js";
import * as CH from "./engine/jobs/chicken.js";
import * as VBS from "./engine/jobs/vibe_stage.js";
import * as CL from "./engine/jobs/club.js";
import * as PS from "./engine/jobs/petsit.js";
import * as CW from "./engine/jobs/carwash.js";
import * as BY from "./engine/jobs/buying.js";
import { hidInfo } from "./engine/hidden.js"; import { cntKo } from "./hidden_ui.js";
import * as H2 from "./engine/hidden2.js";
import * as S2G from "./engine/s2goal.js";  

 
export const SHORT = { pr: "파티룸", cs: "컨설팅", insta: "인별", airbnb: "숙소", ucafe: "무인카페", tarot: "타로", webnovel: "웹소설", tutoring: "과외", chicken: "치킨", vibe: "바이브코딩", club: "취미 모임", petsit: "펫시팅", carwash: "세차", buying: "구매대행" };
export const KEYS = Object.keys(SHORT);
const num = (v) => (Number.isFinite(+v) ? +v : 0);
const I = (n, now, need, u = "") => { n = String(n); const m = u ? null : /^(.*\S)\s*(%|\(만\))$/.exec(n); if (m) { n = m[1]; u = m[2] === "%" ? "%" : "만"; }   return { n, now: num(now), need: num(need), u, ok: num(now) >= num(need) }; };
const END = { end: true, items: [] };
const G = (name, items, x) => ({ name: name || "", items: (items || []).filter(Boolean), ...(x || {}) });
 
const fromNext = (N) => (N && N.next ? G(N.next.name, N.next.items.map((x) => I(x.n, x.now, x.need, x.u || x.unit || (x.won ? "만" : ""))), N.next.wait ? { wait: N.next.wait } : null) : END);

const READ = {
  pr: (S) => (PR.STG_ON ? fromNext(PR.stageNext(S)) : null),
  cs: (S) => {  
    if (!S.cs.open) { const st = CS.entrySteps ? CS.entrySteps(S) : null; return st && st.length ? G("개업", [I("개업 준비", st.filter((x) => x.done).length, st.length)]) : null; }  
    if (D.CSDESK_ON) { const N = CS.deskNext(S); return N.next ? fromNext(N) : END; }
    const L = D.CS_LEVELS[S.cs.lv]; return L ? G(`Lv${L.lv} ${L.n}`, [], { text: L.c }) : END;
  },
  insta: (S) => { const f = Math.floor(S.ins?.f || 0), lv = INS.lvOf(f), nx = D.INSTA_LV[lv]; return nx ? G(nx.n, [I("팔로워", f, nx.f, "명")]) : END; },  
  airbnb: (S) => (ABS.on() ? fromNext(ABS.next(S)) : null),
  ucafe: (S) => { const n = S.uc?.stores?.length || 0; return n >= 3 ? END : G(n ? `${n + 1}호점` : "첫 매장", [I("매장", n, n + 1, "곳")]); },  
  tarot: (S) => fromNext(TR.stageNext(S)),
  webnovel: (S) => { const X = WN.stageNext(S); if (!X || !X.name) return END; return G(X.name, (X.items || []).map((x) => (x.t ? { n: x.n, t: x.t, ok: !!x.ok } : I(x.n, x.now, x.need))), { ...(X.items ? {} : { text: X.need || "" }), goal: !!X.goal }); },
  tutoring: (S) => { const T = S.tutoring; if (!T || T.lv >= 5) return END; return G(`Lv${T.lv + 1} ${TU.LV[T.lv + 1]?.n || ""}`, TU.lvProgress(S).map(([n, a, b]) => I(n, Math.floor(num(a)), b))); },
  chicken: (S, E) => {  
    const N = CH.stageNext(S); if (N.next) return fromNext(N);
    const C = S.chicken, lv = C.lv, pi = S.pi || 1, st = C.stores || [], s1 = st[0]; if (lv >= 5 || !CH.LV[lv + 1]) return END;
    const best = st.length ? st.reduce((x, y) => (y.rating > x.rating ? y : x)) : null, last = C.hist?.at(-1) || 0, r2 = (v) => Math.round(num(v) * 100) / 100;
    const items = lv === 1 ? [I(`월매출 ${Math.round(CH.LV_K.r2 * pi).toLocaleString("ko-KR")}만 넘긴 달`, Math.min(3, Math.max(0, ...st.map((y) => y.revOk || 0))), 3), I("별점", r2(best?.rating), CH.LV2_STAR)]
      : lv === 2 ? [I("한 달 매출", Math.round(s1?.last?.rev || 0), Math.round(CH.LV_K.r3 * pi), "만"), I("순이익", Math.max(0, Math.round(C.hist?.at(-1) || 0)), Math.round(CH.LV_K.p3 * pi), "만")]
      : lv === 3 ? [I("1호점 투자금 70% 회수", Math.max(0, Math.round(s1?.cum || 0)), Math.round(CH.bepNeedOf(S, s1) * CH.LV_K.bep), "만")]
      : [...(CH.bepFull(S) ? [] : [I("1호점 회수", Math.max(0, Math.round(s1?.cum || 0)), Math.round(CH.bepNeedOf(S, s1)), "만")]), I("매장", st.length, 3, "곳"), I(CH.bepFull(S) ? "치킨 순이익" : "순이익", Math.max(0, Math.round(last)), Math.round((E?.salary ? E.salary(S) : 0) * 1.5), "만")];  
    return G(`Lv${lv + 1} ${CH.LV[lv + 1].n}`, items);
  },
  vibe: (S) => fromNext(VBS.next(S)),
  club: (S) => fromNext(CL.stageNext(S)),
  petsit: (S) => fromNext(PS.stageNext(S)),
  carwash: (S) => fromNext(CW.stageNext(S)),
  buying: (S) => {  
    const B = S.buying, A = BY.BY_BAL, pi = SYN.pi(S), m = B.mode || 1;
    if (m === 1) return G(BY.LV_N[2], [I("비교 글", Math.min(B.postN || 0, A.postNeed), A.postNeed, "편"), I("등록", B.regN || 0, 3), I("운전자금", Math.min(Math.round((B.wc || 0) + BY.tied(B)), Math.round(A.wc0 * pi)), Math.round(A.wc0 * pi), "만")]);
    if (m === 2) return G(BY.LV_N[3], [I("누적 주문", B.done || 0, A.m3.need, "건"), I("별점", Math.round(num(B.rating) * 100) / 100, A.m3.star), I("준비", ["imp", "wh", "cert"].filter((k) => B.up?.[k]).length, 3)]);
    if (m === 3) return G(BY.LV_N[4], [I("전업 준비 네 가지", BY.GATES.filter(([k]) => B.g?.[k]).length, BY.GATES.length)]);
    return END;
  },
};

 
export function stageGoal(S, k, E) {
  const f = READ[k]; if (!f || !S || !S[k === "insta" ? "ins" : k === "airbnb" ? "ab" : k === "ucafe" ? "uc" : k]) return null;
  let g = null; try { g = f(S, E); } catch (e) { try { console.warn("[다음 목표 줄] 값을 못 읽음", k, e); } catch (e2) {} return null; }
  if (!g) return null;
  if (k === "chicken" && !g.end) { try { const x = S2G.goal(S, k); if (x && !x.done) return { k, jn: SHORT[k], name: x.name, items: x.items, goal: true, end: false }; } catch (e) {} }  
  let s2 = null; if (g.end) { try { s2 = S2G.goal(S, k); } catch (e) { s2 = null; } }  
  return { k, jn: SHORT[k] || D.SIDEJOBS[k]?.n || k, ...g, end: !!g.end, ...(s2 ? { s2 } : {}) };
}
 
export function hidHint(S, k) {
  try { const h = hidInfo(S, k); if (h && !h.open) return { n: "숨은 사업 기회", t: `${cntKo(h.m)} 중 ${cntKo(h.k, 1)} 채움` }; } catch (e) {}
  try { for (const key of H2.boardKeys(S, k)) { const h = H2.h2Info(S, key); if (h && !h.open && !h.gone) return { n: "숨은 사업 기회", t: `${cntKo(h.m)} 중 ${cntKo(h.k2, 1)} 채움` }; } } catch (e) {}
  return null;
}
const fmt = (v) => (Number.isInteger(v) ? v.toLocaleString("ko-KR") : String(v));
 
 
const nm = (n) => String(n).replace(/\s*\([^)]*\)/g, "").trim() || String(n);
const one = (x) => (x.t ? `${nm(x.n)} ${x.t}` : `${nm(x.n)} ${fmt(x.now)}/${fmt(x.need)}${x.u || ""}`);
export function goalText(g, all) {
  if (g.wait) return `조건을 다 채웠어요 · 남은 기간 ${g.wait}달`;
  if (!g.items.length) return g.text || g.name || "";
  const un = g.items.filter((x) => !x.ok);
  if (all) return [...un, ...g.items.filter((x) => x.ok)].map(one).join(" · ");  
  return un.length ? un.map(one).join(" · ") : "조건을 다 채웠어요";
}
 
export function pick(S, E) {
  const act = (S?.sj?.active || []).filter((k) => READ[k]); let hint = null;
  for (const k of act) { const g = stageGoal(S, k, E); if (g && !g.end) return g; if (g?.s2 && !g.s2.done) return { k, jn: g.jn, name: g.s2.name, items: g.s2.items, goal: true, end: false, s2: true };   if (g && g.end && !hint) { const h = hidHint(S, k); if (h) hint = { k, jn: g.jn, end: true, hid: h, items: [] }; } }
  return hint;
}
 
 
export function endLine(S, c) {
  let g = null; try { g = c.E?.CAL?.endGoal?.(S) || null; } catch (e) { g = null; } if (!g) return "";
  const left = g.conds.filter((x) => !x.ok).map((x) => x.t), body = left.length ? `조건 ${g.have}/${g.m} · 다음: ${left[0]}` : `조건 ${g.m}/${g.m} 다 채웠어요. 끝까지 지키면 돼요`;  
  return `<div class="ob-q ob-sg ob-end" role="note" aria-label="${c.esc(`엔딩 ${g.n} ${body}`)}"><span class="ob-q-n ob-sg-ic">${c.ic ? c.ic("spark") : "▸"}</span><b>엔딩 「${c.esc(g.n)}」</b><span class="ob-q-g">${c.esc(body)}</span></div>`;
}
export function homeLine(S, c, sub) {
  if (!sub) { const el = endLine(S, c); if (el) return el; }
  const g = pick(S, c.E); if (!g) return "";
  const j = D.SIDEJOBS[g.k] || {}, head = g.hid ? g.hid.n : g.goal ? "다음 목표" : "다음 단계까지", body = g.hid ? g.hid.t : goalText(g);
  return `<button class="ob-q ob-sg${sub ? " ob-sg-sub" : ""}" data-obsg="${c.esc(g.k)}" aria-label="${c.esc(`${j.n || g.jn} ${head} ${g.hid ? body : goalText(g, true)}`)}"><span class="ob-q-n ob-sg-ic">${c.ic ? c.ic(j.ic || "spark") : "▸"}</span><b>${c.esc(g.jn)}</b><span class="ob-q-g">${c.esc(head)}: ${c.esc(body)}</span><i>›</i></button>`;
}
 
export function s2Card(S, k, esc) {
  let g = null; try { g = S2G.goal(S, k); } catch (e) { g = null; } if (!g) return "";
  const e = esc || ((x) => String(x ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]));
  if (g.done) return `<div class="card s2g-card"><h3>${g.quit ? "내려놓은 목표" : "이룬 목표"}: ${e(g.name)} <small>${e(g.line)}</small></h3><div class="tiny muted">${e(g.desc)}</div></div>`;
  const it = g.items.map((x) => `<span class="small">${e(x.n)} <b class="${x.ok ? "good" : ""}">${x.t ? e(x.t) : `${fmt(x.now)}/${fmt(x.need)}${e(x.u)}`}</b></span>`).join("");
  return `<div class="card s2g-card"><h3>다음 목표: ${e(g.name)} <small>${g.pct}%</small></h3><div class="meter"><i style="width:${Math.max(0, Math.min(100, g.pct))}%;background:var(--gold)"></i></div><div class="row wrap" style="gap:4px 12px;margin-top:6px">${it}</div><div class="tiny muted" style="margin-top:6px">${e(g.desc)}</div></div>`;
}
