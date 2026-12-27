 
 
import { mgRun, mgPrefetch, MG, mgKeys } from "./mg.js";
import * as TX from "./engine/taxpro.js";
export function offer(S, sc, i, o) {
  if (sc?.onChoose !== "tx_may" || sc.choices?.[i]?.key !== "self") return false;
  if (!mgKeys("tax").includes("tax1")) return false;
  return playIn(S, "tax1", { skill: Math.round(S.st?.num || 0), plays: S.tx?.rc?.n || 0, ctx: { jobs: TX.rcJobs(S) } }, o, (r) => { if (r) S._txMg = { score: +r.score }; else delete S._txMg; });
}
 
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
