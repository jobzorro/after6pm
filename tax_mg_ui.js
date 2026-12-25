// 12-23 묶음 4: 5월 종합소득세 '내가 영수증을 정리한다'를 누르면 영수증 고르기 한 판을 띄운다(규칙은 engine/taxpro.js tx_may, 게임은 mg2/tax1.js)
// ui.js 장면 창이 선택지를 처리하기 전에 offer() 를 부른다. 창을 띄우면 true(끝나면 go() 가 이어서 고른다). 그만하기 · 오류 · 못 받음은 점수를 안 넘긴다(엔진이 보통 결과로 친다)
import { mgRun, mgPrefetch, MG, mgKeys } from "./mg.js";
import * as TX from "./engine/taxpro.js";
export function offer(S, sc, i, o) {
  if (sc?.onChoose !== "tx_may" || sc.choices?.[i]?.key !== "self") return false;
  if (!mgKeys("tax").includes("tax1")) return false;
  return playIn(S, "tax1", { skill: Math.round(S.st?.num || 0), plays: S.tx?.rc?.n || 0, ctx: { jobs: TX.rcJobs(S) } }, o, (r) => { if (r) S._txMg = { score: +r.score }; else delete S._txMg; });
}
// 장면 선택지에서 바로 미니게임 한 판(12-25 하루 맛보기와 같이 쓴다). put(결과 또는 null)을 부른 뒤 창을 닫고 o.go() 로 이어서 고른다
export function playIn(S, key, opt, o, put) {
  mgPrefetch(key);
  const done = (r) => { put(r); o.closeWin(); o.go(); };
  o.openWin(`<div class="mghost"></div><button class="mgquit" data-mgquit>그만하기 (보통 결과)</button>`, async (w) => {
    let bail; const bailP = new Promise((r) => { bail = r; }), err = (e) => { console.warn("미니게임 오류", key, e?.error || e?.reason || e); bail(null); };
    window.addEventListener("error", err); window.addEventListener("unhandledrejection", err); w.querySelector("[data-mgquit]").onclick = () => bail(null);
    let r = null; try { r = await Promise.race([mgRun(key, w.querySelector(".mghost"), { avatar: S.me?.avatar || null, gender: S.me?.gender || "F", ...opt }), bailP]); } catch (e) { console.warn("미니게임 오류", key, e); }
    window.removeEventListener("error", err); window.removeEventListener("unhandledrejection", err);
    if (!r || r.loadFail || !Number.isFinite(+r.score)) return done(null);
    try { o.record(key, r); } catch (e) { console.warn(e); } done(r);
  }, true, true);
  return true;
}
