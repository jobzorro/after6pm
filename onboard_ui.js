 
 
 
 
 
 
import * as SJ from "./engine/sj.js";
import { TUT_ON } from "./engine/defs.js";

export const obOn = (S) => !!S?.ob && !S?.flags?.noProbation;
const T = (S) => S?.t ?? 0;

 
 
const PAGE_T = { people: 1, hobby: 2 };
export function pageOk(S, k) { if (!obOn(S)) return true; if (k === "sj") return !!S.sj?.open && T(S) >= SJ.OB.open; return T(S) >= (PAGE_T[k] ?? 0); }  
 
const ACT_T = { workout: 1, pt: 1, run_crew: 1, co_lunch: 1, office_chat: 1, course: 2, hb_go: 2, beauty: 2, drink: 2, drink_fancy: 2, exhibit: 2, trend_walk: 2, book_club: 2, cafe_work: 2, network_lunch: 2,
  visit_parents: 3, sj_youtube: 3, sj_report: 3, sj_visit: 4, univ_walk: 4, sj_interview: 5, sj_seminar: 5, sj_senior: 5, dating_app: 5, cowork: 5, sj_prep: 6, house_tour: 6, house_search: 6, co_project: 9, co_resume: 12 };
export function actOk(S, id) { if (!obOn(S)) return true; if (/^sj_/.test(id) && !pageOk(S, "sj")) return false; return T(S) >= (ACT_T[id] ?? 0); }
 
const PIN_T = { home: 0, office: 0, gym: 0, library: 0, cafe: 0, pub: 0  , hobby: 2, hotplace: 2, parents: 3, sjst: 4, univ: 4, officest: 5, online: 5, realty: 6, newtown: 12 };
export function pinOk(S, k) { if (!obOn(S)) return true; if (k === "sjst") return !!S.sj?.open && T(S) >= PIN_T.sjst; return T(S) >= (PIN_T[k] ?? 0); }
 
export function bangOk(S, q) { if (!obOn(S) || !q) return true; const rg = q.rg; if (rg === "company") return true; if (rg === "town") return pinOk(S, q.loc); return pinOk(S, rg === "hot" ? "hotplace" : rg); }
 
export const FIRST_ACTS = ["work_hard", "overtime", "study", "rest"];
export const firstMonth = (S) => obOn(S) && T(S) === 0;

 
const UNLOCK = {
  1: [["운동", "헬스장으로 갑시다. 체력이 곧 다음 달 행동력입니다.", "gym"], ["동료와 점심", "밥 한 끼를 같이 먹으며 인맥을 만듭시다.", "users"], ["사람 화면", "아는 사람들 명단이에요. 만난 사람들은 여기에 모입니다.", "users"]],
  2: [["취미 모임", "호수 공원에서 하나 골라서 가입하세요. 여러 사람들을 만나볼 수 있습니다.", "music"], ["꾸미기 · 한잔", "꾸미고, 가끔 한잔! 매력과 멘탈을 챙기세요.", "glass"], ["유료 강의", "돈을 내면서 능력치를 빠르게 올릴 수 있습니다. 홈의 '기타' 칸에 있어요.", "book"]],
  3: [["투잡 탐색", "너튜브, 리포트부터 확인하세요. 어떤 투잡들이 있는지 알아봅시다.", "search"], ["본가", "지도 아래 '본가', 가끔은 집에도 얼굴을 비추세요.", "home"]],
  4: [["지도의 투잡 장소", "지도 '투잡 골목'에서 직접 가 보면 그 투잡 이해도가 올라요", "pin"]],
  5: [["선배·인터뷰·세미나", "해 본 사람에게 묻고, 선배를 찾아가 100%까지 파고들어요", "msg"], ["소개팅 앱", "썸까지는 갈 수 있어요", "heart"]],
  6: [["궁합 카드 · 준비하기", "이해도 100%인 투잡마다 내 역량과 얼마나 맞는지 보여 줘요", "spark"]],
  7: [["투잡 시작", "이해도 100%인 투잡을 시작할 수 있어요", "bolt"]],
  9: [["TF 프로젝트", "회사 성과와 커리어를 크게 올리는 프로젝트", "chart"]],
  12: [["두 번째 투잡 칸", "투잡을 하나 더 굴릴 수 있어요", "grid"], ["경력기술서", "열어 두면 헤드헌터 제안이 와요", "pen"]],
};
export function unlockList(S, t = T(S)) {
  const L = (UNLOCK[t] || []).slice();
  if (t === 7 && (S.sj?.active || []).length) return [["투잡 시작", "투잡을 시작했어요. 보드에서 키워 가요", "bolt"]];  
  if (t === 12 && SJ.slotLocked(S)) return L.filter((x) => x[0] !== "두 번째 투잡 칸");  
  if (t === 3 && S.fam?.sup?.amt) L.push(["가계부 · 부모님 생활비", `매달 ${S.fam.sup.amt}만 원, 36개월 차까지 나가요`, "coin"]);
  return L;
}
export const unlockDue = (S) => obOn(S) && (S.obU ?? 0) < T(S);
 
export const unlockHold = (S) => obOn(S) && T(S) === 12 && unlockList(S).length > 0;
 
export function unlockCard(c) {
  const { S } = c; const t = T(S), L = unlockList(S, t); S.obU = t; c.save();
  if (!L.length) return Promise.resolve();
  return new Promise((res) => {
    c.openWin(`<div class="ob-new"><div class="ob-new-k">${t + 1}개월 차</div><h2>새로 열림</h2><div class="ob-new-l">${L.map(([n, d, i]) => `<div><span class="ob-new-ic">${c.ic(i)}</span><span><b>${c.esc(n)}</b><small>${c.esc(d)}</small></span></div>`).join("")}</div>
      <button class="btn gold" style="width:100%;margin-top:14px;padding:12px" data-obok>좋아요</button></div>`, (w) => { w.querySelector("[data-obok]").onclick = () => { c.closeWin(); c.render(); res(); }; }, true, true);
  });
}

 
const NUM = ["", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"];
const q0 = (S) => (S.obq = S.obq && typeof S.obq === "object" ? S.obq : { c: {}, done: {}, miss: {} }, S.obq.c = S.obq.c || {}, S.obq.done = S.obq.done || {}, S.obq.miss = S.obq.miss || {}, S.obq);
const cnt = (S, k) => q0(S).c[k] || 0;
 
const NOTE = { work_hard: "work", overtime: "work", workout: "gym", pt: "gym", run_crew: "gym", hb_go: "hb", sj_youtube: "yt", sj_prep: "prep", co_lunch: "lunch" };
export function note(S, id, arg, E) {
  if (!obOn(S)) return; const Q = q0(S), k = NOTE[id];
  if (k) Q.c[k] = (Q.c[k] || 0) + 1;
  if ((id === "talk" || id === "co_lunch") && E && (id === "talk" ? arg === E.sasuOf(S) : true) && T(S) === 0) Q.c.sasu = (Q.c.sasu || 0) + 1;
}
const coMates = (S, E) => Object.keys(S.rel || {}).filter((id) => { const c = E.CHAR[id]; return c && (c.co || (c.hangouts || []).includes("office")) && id !== E.sasuOf(S); }).length;
const firstSide = (S) => { const t0 = S.flags?.questDone; return (S.hist || []).some((h) => (t0 == null || h.t >= t0) && (h.side || 0) > 0); };
 
const QUESTS = [
  { n: 1, title: "첫 월급까지", from: 0, to: 0, goals: (S) => [["성과 내기", cnt(S, "work"), 3, "co"], ["지도 둘러보기", Math.min(LOOK_N, lookN(S)), LOOK_N, "map"], ["사수에게 말 걸기", cnt(S, "sasu"), 1, "co"]]  , done: "이번 달 말, 첫 월급이 들어와요" },
  { n: 2, title: "몸이 자본", from: 1, to: 1, goals: (S, E) => [["운동", cnt(S, "gym"), 2, "map:town:gym"], ["동료 둘과 인연", coMates(S, E), 2, "co"]], hint: "체력이 곧 행동력이에요" },
  { n: 3, title: "수습 통과", from: 2, to: 2, goals: (S) => [["팀장 호감 55", Math.round(S.co?.boss || 0), 55, "co"], ["취미 모임 나가기", cnt(S, "hb"), 1, "hobby"]] },
  { n: 4, title: "먼저 자료를 찾자 1", from: 3, to: 3, goals: (S) => [["투잡 너튜브 보기", cnt(S, "yt"), 3, "sj"]] },
  { n: 5, title: "먼저 자료를 찾자 2", from: 4, to: 4, goals: (S) => [["투잡 장소 직접 가 보기", Object.keys(S.sj?.vis || {}).length, 3, "map:sjst"]] },
  { n: 6, title: "파고들기", from: 5, goals: (S) => [["이해도 100% 투잡", SJ.foundCount(S), 2, "sj"], ...(T(S) >= 6 ? [["준비하기", cnt(S, "prep"), 1, "sj"]] : [])], skip: (S) => (S.sj?.active || []).length > 0 },
  { n: 7, title: "첫 수입", from: 7, goals: (S) => [["투잡 시작", (S.sj?.active || []).length ? 1 : 0, 1, "sj"], ["투잡으로 첫 흑자 달 만들기", firstSide(S) ? 1 : 0, 1, (S.sj?.active || [])[0] || "sj"]], skip: (S) => !(S.sj?.active || []).length && (S.sj?.obAsk || 0) >= SJ.OB.ask },
  { n: 8, title: "숨통", from: 8, goals: (S) => [["투잡 월수입 50만", Math.max(0, Math.round(S.lastSide || 0)), 50, (S.sj?.active || [])[0] || "sj"]], skip: (S) => !(S.sj?.active || []).length },
  { n: 9, title: "비상금 모으기", from: 10, goals: (S, E) => { const need = Math.round(E.monthlySpend(S) * 6); return [["현금 여섯 달 치 생활비", Math.max(0, Math.round(S.cash)), need, "me"]]; }, hint: "여섯 달은 버틸 돈이 있어야 투자도 열려요" },
];
 
export function questNow(S, E) {
  if (!obOn(S)) return null; const Q = q0(S), t = T(S);
  for (const q of QUESTS) {
    if (Q.done[q.n] != null || Q.miss[q.n] != null) continue;
    if (q.to != null && t > q.to) { Q.miss[q.n] = t; continue; }
    if (q.skip && q.skip(S)) continue;
    if (t < q.from) return null;
    const G = q.goals(S, E);
    return { ...q, G, ok: G.every(([, v, need]) => v >= need) };
  }
  return null;
}
 
export function questStay(S, E) {
  const q = questNow(S, E); if (!q) return 0; const Q = q0(S); let from = q.from;
  for (const x of QUESTS) { if (x.n >= q.n) break; const d = Q.done[x.n] ?? Q.miss[x.n]; if (d != null) from = Math.max(from, d); }
  return Math.max(0, T(S) - from);
}
 
export const firstSideAmt = (S) => { const t0 = S.flags?.questDone, h = (S.hist || []).find((x) => (t0 == null || x.t >= t0) && (x.side || 0) > 0); return Math.round(h ? h.side : S.lastSide || 0); };
export function firstCard(c, amt) {
  return new Promise((res) => {
    c.openWin(`<div class="ob-new ob-first"><div class="ob-new-k">퀘스트 ⑦ 첫 수입 완료</div><h2>첫 흑자 달</h2><div class="ob-first-n">+${c.esc(c.won(Math.max(0, amt)))}</div><div class="ob-first-s">그달 투잡 순이익</div>
      <div class="ob-first-t">월급 말고, 내 힘으로 처음 남긴 달이에요.</div><button class="btn gold" style="width:100%;margin-top:14px;padding:12px" data-obok>확인</button></div>`, (w) => { w.querySelector("[data-obok]").onclick = () => { c.closeWin(); c.render(); res(); }; }, true, true);
  });
}
 
export function questTick(S, E) { const q = questNow(S, E); if (!q || !q.ok) return null; q0(S).done[q.n] = T(S); return q; }
 
 
export function ytDue(S, E) { try { return obOn(S) && !!questNow(S, E)?.G.some(([n, v, need]) => n === "투잡 너튜브 보기" && v < need); } catch (e) { return false; } }
export function questLine(S, E, esc) {
  const q = questNow(S, E); if (!q) return "";
  const g = q.G.find(([, v, need]) => v < need) || q.G[0], money = /만|현금/.test(g[0]) && g[2] >= 100;
  const prog = money ? `${Math.min(g[1], g[2]).toLocaleString()}/${g[2].toLocaleString()}만` : `${Math.min(g[1], g[2])}/${g[2]}`;
  return `<button class="ob-q" data-obq><span class="ob-q-n">${NUM[q.n]}</span><b>${esc(q.title)}</b><span class="ob-q-g">— ${esc(g[0])} ${prog}</span><i>›</i></button>`;
}
export function questWin(c) {
  const { S, E, esc } = c, q = questNow(S, E); if (!q) return;
  c.openWin(`<h2>${NUM[q.n]} ${esc(q.title)} <button class="x" data-close>✕</button></h2><div class="small muted">메인 퀘스트 ${q.n}/9${q.to != null ? ` · 이번 달 안에` : ""}${q.hint ? ` · ${esc(q.hint)}` : ""}</div>
    <div class="ob-qw">${q.G.map(([n, v, need, go]) => `<button class="${v >= need ? "ok" : ""}" data-obgo="${esc(go)}"><i>${v >= need ? "✓" : ""}</i><b>${esc(n)}</b><span>${Math.min(v, need).toLocaleString()}/${need.toLocaleString()}</span><em>›</em></button>`).join("")}</div>
    <div class="tiny muted" style="margin-top:8px">누르면 할 수 있는 곳으로 가요.</div>`, (w) => w.querySelectorAll("[data-obgo]").forEach((b) => b.onclick = () => { c.closeWin(); const g = b.dataset.obgo; if (g.startsWith("map:")) { const [r, sp] = g.slice(4).split(":"); return c.goMap(r, sp); }   c.go(g); }));
}

 
const miniOn = () => { try { return localStorage.getItem("a6_stat_mini") === "1"; } catch (e) { return false; } };  
const TOUR = [
   
  [".top .apbar", "행동력", "한 달에 할 수 있는 일의 수예요. 행동마다 ⚡만큼 줄어듭니다."],
  [".ob-q", "퀘스트", "뭘 해야 할지 모르겠으면 이것부터. 누르면 실행하는 곳에 데려다줍니다."],
  ["[data-end]", "다음 달", "행동력을 다 쓰면 눌러요. 월급이 들어오고 한 달이 지나갑니다."],
];
export const tourDue = (S) => obOn(S) && T(S) === 0 && !S.obTour && (S.ng?.n || 1) <= 1;
export function tour(c) {
  const { S } = c; let i = 0; document.querySelector(".ob-tour")?.remove();
  const ov = document.createElement("div"); ov.className = "ob-tour"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "화면 안내"); document.body.appendChild(ov);
  const end = () => { ov.remove(); S.obTour = 1; c.save(); window.removeEventListener("resize", paint); if (cueNow(S, c.E)) c.render(); };  
  function paint() {
    const [sel, h, t0] = TOUR[i], t = typeof t0 === "function" ? t0() : t0, el = document.querySelector(sel);
    if (!el) { if (++i >= TOUR.length) return end(); return paint(); }
    el.scrollIntoView({ block: "center", behavior: "instant" });
    const r = el.getBoundingClientRect(), pad = 6, vw = window.innerWidth, vh = window.innerHeight, below = r.top + r.height / 2 < vh / 2;
    ov.innerHTML = `<div class="ob-tour-hole" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px"></div>
      <div class="ob-tour-box" style="${below ? `top:${Math.min(vh - 170, r.bottom + 14)}px` : `top:${Math.max(10, r.top - 160)}px`};left:${Math.max(12, Math.min(vw - 332, r.left + r.width / 2 - 160))}px">
        <div class="ob-tour-k">${i + 1}/${TOUR.length}</div><b>${c.esc(h)}</b><p>${c.esc(t)}</p>
        <div class="ob-tour-r"><button class="btn sm" data-obskip>건너뛰기</button><button class="btn sm gold" data-obnext>${i < TOUR.length - 1 ? "다음" : "시작하기"}</button></div></div>`;
    ov.querySelector("[data-obnext]").onclick = (e) => { e.stopPropagation(); if (++i >= TOUR.length) { end(); window.scrollTo(0, 0); } else paint(); };
    ov.querySelector("[data-obskip]").onclick = (e) => { e.stopPropagation(); end(); window.scrollTo(0, 0); };
  }
  window.addEventListener("resize", paint); paint();
}

 
 
 
export const CUE_MS = 9000, LOOK_N = 3;
const COS = new Set(["desk", "pantry", "meeting", "coroof", "lobby", "cafeteria", "cocafe", "exec", "dealing", "viplounge", "civil", "cogym", "opendesk", "lounge", "phonebooth"]);
export const lookN = (S) => Object.keys(S?.obq?.look || {}).length;
export function look(S, ui) {  
  if (!firstMonth(S)) return; const k = ui.page === "co" ? "co" : ui.page === "map" && ui.region ? ui.spot || ui.region : null; if (!k) return;
  const Q = q0(S); Q.look = Q.look && typeof Q.look === "object" ? Q.look : {}; if (Q.look[k] == null) Q.look[k] = 1;
}
export const LOOK_TX = { home: "퇴근하고 돌아오는 곳. 여기서 푹 쉬면 스태미너가 차요.", gym: "퇴근한 직장인들이 러닝머신 위에서 하루를 털어 내는 곳. 관장님 목청이 동네에서 제일 커요.", cafe: "노트북 펴 놓고 자기 일 하는 사람이 많아요. 콘센트 옆자리는 저녁 7시면 다 차요.", library: "밤 10시에도 빈자리가 없어요. 다들 회사 끝나고 뭘 그렇게 준비하나 몰라요.", pub: "퇴근한 사람들이 속 얘기를 꺼내는 곳. 옆 테이블 얘기가 더 재밌을 때도 있어요." };
const nav = (k, say) => ({ page: null, sel: `.nav [data-go="${k}"]`, say, nav: k });
const inCo = (S, f) => Object.entries(S.spot || {}).filter(([k]) => COS.has(k)).flatMap(([k, L]) => (L || []).filter(f).map((id) => ({ k, id })));
const coPath = (S, f, say) => { const P = inCo(S, f); return [...(P.length ? [{ page: "co", sel: P.map((x) => `.pfig[data-char="${x.id}"]`).join(","), say }, { page: "co", sel: P.map((x) => `[data-cospot="${x.k}"]`).join(",") }] : [])]; };
const CUES = [
  { t: 0, id: "look", free: 1, done: (S) => lookN(S) >= LOOK_N, path: (S) => [{ page: "map", sel: ".a6mp-pin[data-spot],.a6mp-pin[data-go=co]", not: (el) => (S.obq?.look || {})[el.dataset.spot || el.dataset.go], say: "궁금한 곳을 눌러 둘러보세요" }, nav("map", "지도에도 가보세요")] },
  { t: 0, id: "sasu", done: (S, E) => cnt(S, "sasu") > 0 || !inCo(S, (id) => id === E.sasuOf(S)).length, path: (S, E) => [...coPath(S, (id) => id === E.sasuOf(S), "사수예요. 눌러서 말 걸어보세요"), nav("co", "회사에서 사수에게 말 걸어보세요")] },
  { t: 1, id: "mate", done: (S, E) => coMates(S, E) >= 2 || !inCo(S, (id) => !S.rel?.[id]).length, path: (S) => [...coPath(S, (id) => !S.rel?.[id], "눌러서 말 걸어보세요"), { page: "map", sel: ".a6mp-pin[data-go=co]", say: "회사는 여기예요" }, nav("map", "회사로 가서 동료에게 말 걸어보세요!")] },
  { t: 1, id: "gym", done: (S) => cnt(S, "gym") >= 2, path: () => [{ page: "map", sel: '[data-act="workout"]' }, { page: "map", sel: '.a6mp-pin[data-spot="gym"]', say: "헬스장은 여기예요" }, nav("map", "헬스장에서 운동도 해보세요")] },
  { t: 2, id: "hobby", done: (S) => cnt(S, "hb") > 0, path: () => [{ page: "map", sel: ".a6mp-pin[data-go=hobby]", say: "하나 골라 가입해 보세요" }, nav("map", "호수 공원에서 취미 모임을 찾아보세요")] },
  { t: 3, id: "yt", done: (S) => cnt(S, "yt") >= 3, path: () => [{ page: "sj", sel: '[data-act="sj_youtube"]' }, nav("sj", "투잡 너튜브를 보러 가보세요")] },
  { t: 4, id: "street", done: (S) => Object.keys(S.sj?.vis || {}).length >= 3, path: () => [{ page: "map", sel: ".a6mp-pin[data-region=sjst]", say: "투잡 골목은 여기예요" }, nav("map", "투잡 하는 사람들을 직접 보러 가보세요")] },
  { t: 5, id: "dig", done: (S) => SJ.foundCount(S) >= 1, path: () => [nav("sj", "마음에 드는 투잡 하나를 더 파고들어 보세요")] },
  { t: 6, id: "prep", done: (S) => cnt(S, "prep") > 0 || !SJ.foundCount(S), path: () => [nav("sj", "골라 둔 투잡을 준비해 보세요")] },
  { t: 7, id: "start", done: (S) => (S.sj?.active || []).length > 0 || !SJ.foundCount(S), path: () => [nav("sj", "이제 투잡을 시작해 보세요!")] },
];
const live = { k: "", until: 0, seed: null };
export function cueNow(S, E) {  
  if (!obOn(S) || (S.ng?.n || 1) > 1 || S.over || S.ended || S.co?.quit || S.co?.fired || (T(S) === 0 && !S.obTour)) return null;
  return CUES.find((c) => { try { return c.t === T(S) && (c.free || S.ap > 0) && !c.done(S, E); } catch (e) { return false; } }) || null;
}
 
const workFirst = (S, E) => T(S) === 0 && !!questNow(S, E)?.G.some(([n, v, need]) => n === "성과 내기" && v < need) && ["work_hard", "overtime"].some((id) => !E.canAct(S, id));
 
function placeCue(el, b) {
  b.classList.remove("dn"); b.style.visibility = ""; b.style.marginTop = b.style.marginBottom = b.style.marginLeft = ""; b.style.removeProperty("--ax");
  let lo = 8, hi = document.documentElement.clientWidth - 8, top = 4, bot = window.innerHeight - 4;
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflowX === "visible" && cs.overflowY === "visible") continue; const q = a.getBoundingClientRect(); lo = Math.max(lo, q.left + 6); hi = Math.min(hi, q.right - 6); top = Math.max(top, q.top + 4); bot = Math.min(bot, q.bottom - 2); }  
  const t = el.getBoundingClientRect(), cx = t.left + t.width / 2, cy = t.top + t.height / 2;
  if (cx < lo - 8 || cx > hi + 8 || cy < top - 4 || cy > bot + 4) { b.style.visibility = "hidden"; return false; }  
  const others = [...document.querySelectorAll("#app button, #app a, #app [role=button], #app [data-act]")].filter((o) => !el.contains(o) && !o.contains(el) && o.getClientRects().length).map((o) => o.getBoundingClientRect());
  const base = [false, true].map((dn) => { b.classList.toggle("dn", dn); return b.getBoundingClientRect(); });
  for (let off = 0; off <= 96; off += 8) for (const dn of [0, 1]) {
    const r = base[dn], w = r.width, y = r.top + (dn ? off : -off); if (y < top || y + r.height > bot) continue;
    for (const s of [0, -0.3, 0.3, -0.45, 0.45]) {
      const x = Math.max(lo, Math.min(hi - w, r.left + s * w));
      if (others.some((o) => o.left < x + w - 1 && o.right > x + 1 && o.top < y + r.height - 1 && o.bottom > y + 1)) continue;
      const dx = Math.round(x - r.left); b.classList.toggle("dn", !!dn); if (off) b.style[dn ? "marginTop" : "marginBottom"] = `${off}px`;
      if (dx) { b.style.marginLeft = `${dx}px`; b.style.setProperty("--ax", `${Math.max(14 - w / 2, Math.min(w / 2 - 14, -dx))}px`); }
      return true;
    }
  }
  b.classList.remove("dn"); b.style.visibility = "hidden"; return false;
}
export function cuePaint(S, E, ui, root, busy, save) {  
  const c = cueNow(S, E); if (!c || document.querySelector(".ob-tour")) return;
  const P = c.path(S, E); let hit = null;
  for (const p of P) { if (p.page && p.page !== ui.page) continue; const L = [...root.querySelectorAll(p.sel)].filter((el) => !p.not || !p.not(el)); if (L.length) { hit = { p, L }; break; } }
  if (hit?.p.nav === "map" && ui.page === "map") { if (ui.region) { const b = root.querySelector('.page [data-region=""]'); if (b) b.classList.add("ob-cue"); } return; }  
  if (!hit || hit.p.nav === ui.page) return;
  hit.L.forEach((el) => el.classList.add("ob-cue")); if (!hit.p.say || busy || (hit.p.nav && workFirst(S, E))) return;
  const k = `${c.id}:${P.indexOf(hit.p) - P.length}`; S.obCue = S.obCue && typeof S.obCue === "object" ? S.obCue : {};
  if (!S.obCue[k]) { S.obCue[k] = 1; live.k = k; live.until = Date.now() + CUE_MS; live.seed = S.seed; save(); setTimeout(() => { if (Date.now() >= live.until - 50) document.querySelectorAll(".ob-cueb").forEach((x) => x.remove()); }, CUE_MS); }
  if (live.k !== k || live.seed !== S.seed || Date.now() >= live.until) return;
  const b = document.createElement("span"); b.className = "ob-cueb"; b.setAttribute("role", "status"); b.textContent = hit.p.say; const el = hit.L[Math.floor((hit.L.length - 1) / 2)]; el.appendChild(b); el.classList.add("ob-cuet");
  if (hit.p.nav) root.querySelector(".next.os-next")?.classList.add("ob-cuegap");  
  const fit = (last) => {  
    if (!b.isConnected) return;
    for (const x of [el, ...hit.L.filter((y) => y !== el)]) { if (b.parentElement !== x) { b.parentElement.classList.remove("ob-cuet"); x.appendChild(b); x.classList.add("ob-cuet"); } if (placeCue(x, b)) return; }
    if (last) { delete S.obCue[k]; save(); } };  
  requestAnimationFrame(() => fit()); setTimeout(() => fit(true), 420);  
}

 
export const rulesDue = (S) => TUT_ON && obOn(S) && T(S) === 1 && (S.ng?.n || 1) <= 1 && !S.obRul;
export function rulesCard(c) {
  document.querySelector(".ob-tour")?.remove();
  const ov = document.createElement("div"); ov.className = "ob-tour tjx-rules"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "살아남는 규칙"); document.body.appendChild(ov);
  ov.innerHTML = `<div class="ob-tour-box tjx-rules-box"><div class="ob-tour-k">살아남는 규칙</div><b>망하는 길은 딱 두 가지입니다.</b>
    <ul><li><b>🔥 번아웃 3번</b><span>멘탈이 바닥나면 번아웃이 찾아옵니다. 홈의 ●●●이 다 차면 끝. 멘탈이 30 밑이면 일단 쉬거나 멘탈을 회복하는 행동을 선택하셔야 해요.</span></li>
    <li><b>💳 카드값 연체 3달</b><span>카드값이 3개월 밀리면 개인회생입니다. 비상금은 남겨 두세요. 개인회생에 이르면 게임 오버니까요!</span></li></ul>
    <p>회사에서 잘려도 인생은 계속됩니다. 그래도 회사 일은 잘 해 놓고 퇴근하시기 바랍니다. 투잡하는 티는 생각보다 잘 납니다. 조심, 또 조심하세요!</p>
    <div class="ob-tour-r"><button class="btn sm gold" data-obrules>알겠어요</button></div></div>`;
  ov.querySelector("[data-obrules]").onclick = (e) => { e.stopPropagation(); ov.remove(); c.S.obRul = 1; c.save?.(); if (cueNow(c.S, c.E)) c.render(); };  
}

 
export function sjStreet(c) {
  const { S, D, esc, ic, meter } = c, P = SJ.PLACES;
  const ks = Object.keys(P).filter((k) => SJ.mainPlay(k)).sort((a, b) => (SJ.isFound(S, a) - SJ.isFound(S, b)) || (S.sj.int[b] || 0) - (S.sj.int[a] || 0));
  const card = (k) => { const j = D.SIDEJOBS[k], it = Math.round(S.sj.int[k] || 0), f = SJ.isFound(S, k), been = S.sj.visT?.[k] === S.t, why = c.E.canAct(S, "sj_visit", k), n = S.sj.vis?.[k] || 0;
    return `<div class="ob-pl ${f ? "full" : ""}"><span class="ob-pl-ic">${ic(j.ic)}</span><div class="grow"><b>${esc(P[k][0])}</b><span class="tiny muted"> · ${esc(j.n)}${n ? ` · ${n}번 가 봄` : ""}</span>${meter(it, 100, f ? "var(--green)" : "var(--gold)")}<span class="tiny ${f ? "good" : "muted"}">이해도 ${it}%${f ? " · 후보" : ""}</span></div>
      ${f ? `<span class="tag">100%</span>` : `<button class="btn sm ${why ? "" : "gold"}" data-act="sj_visit" data-arg="${k}" ${why ? `data-why="${esc(why)}"` : ""}>${been ? "이번 달 ✓" : "가 보기 ⚡1"}</button>`}</div>`; };
  return `<div class="row"><button class="btn sm" data-region="">‹ 지도</button><b style="font-size:17px">투잡 골목</b><span class="tiny muted" style="margin-left:6px">한 곳에 한 달 한 번</span></div>
    <div class="card small" style="margin-top:8px;line-height:1.6">화면으로만 보면 몰라요. 현장 가 본 사람이 이깁니다. 직접 가 보면 <b class="gold">이해도</b>가 올라갑니다.</div>
    <div class="ob-pls">${ks.map(card).join("")}</div>`;
}
