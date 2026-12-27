 
 
 
 
 
 
 
 
 
 
 
 
import * as E from "./engine/core.js";
import { MG, mgRun, mgPrefetch, mg2Init } from "./mg.js";
import { renewScene as chRenew } from "./engine/jobs/chbrand.js";  

const MGP = E.MGP;
export const ON = MGP.ON;
 
const BIG_EV = { chicken: "비 오는 금요일 저녁, 주문이 끝없이 밀려든다", tutoring: "시험 기간, 보강 문의가 한꺼번에 몰렸다", webnovel: "공모전 마감 주간, 오늘 밤이 고비다", tarot: "입소문이 돌아 예약 줄이 길게 섰다", vibe: "올해 가장 큰 의뢰가 들어왔다", buying: "큰 할인 주간, 주문이 한꺼번에 쏟아졌다" };
export const FIRST = "처음 해 보는 일";
const safe = (fn, d) => { try { return fn(); } catch (e) { return d; } };

export const tag = (S, key) => (ON && MGP.isPhase(key) && MGP.firstTime(S, key) ? FIRST : "");
export const head = (S, job, key) => (!ON ? "" : (MGP.isPhase(key) && safe(() => MGP.PHASE[key].head?.(S, { job }), "")) || BIG_EV[job] || "");
export const note = () => (ON ? "미니게임은 큰 일이나 사건이 왔을 때만 나와요. 잘하면 능력치가 오르고, 같이 일하는 사람의 믿음도 올라요." : "");
export const hide = (key, done) => MGP.hideKey(key, done);
export function poolDone(S, job, key, score, grade) { if (!ON || !MGP.isPhase(key)) return []; return safe(() => MGP.played(S, key, { job }, score, grade), []); }
const forceOf = () => { const k = /-mgpk_([a-z]+\d+)/.exec(typeof location !== "undefined" ? location.hash : ""); return k ? k[1] : null; };  
export const forceKey = (job) => { const F = forceOf(); return F && MG[F] && MGP.PHASE[F] && (MGP.PHASE[F].jobs || [MGP.PHASE[F].job]).includes(job) ? F : null; };

 
const FOLD_CSS = `.mgpf-fold .mg-intro .mg-steps,.mgpf-fold .mg-intro ol{display:none}.mgpf-rb{align-self:flex-start;margin:2px 0 0;padding:6px 12px;border-radius:99px;border:1px solid #ffffff33;background:#ffffff14;color:inherit;font-size:12.5px;font-weight:800}.mgpf-n{font-size:12px;font-weight:800;opacity:.75}`;
function fold(host, n) {
  if (typeof document === "undefined" || !host) return;
  if (!document.getElementById("mgpf-css")) { const st = document.createElement("style"); st.id = "mgpf-css"; st.textContent = FOLD_CSS; document.head.appendChild(st); }
  host.classList.add("mgpf-fold");
  const put = () => { const it = host.querySelector(".mg-intro:not(.mg-loading)"); if (!it || it.querySelector(".mgpf-rb") || !it.querySelector("ol")) return false;
    const b = document.createElement("button"); b.className = "mgpf-rb"; b.type = "button"; b.textContent = "규칙 보기"; b.onclick = () => { host.classList.remove("mgpf-fold"); b.remove(); };
    const at = it.querySelector(".mg-d"); if (at) at.insertAdjacentElement("afterend", b); else it.prepend(b);
    if (n > 1) { const m = document.createElement("div"); m.className = "mgpf-n"; m.textContent = `${n}번째 판`; b.insertAdjacentElement("afterend", m); }
    return true; };
  if (put()) return;
  const ob = new MutationObserver(() => { if (!host.isConnected || !host.querySelector(".mg-intro")) { if (!host.isConnected || host.querySelector(".mg-stage, .mg-cd")) ob.disconnect(); return; } if (put()) ob.disconnect(); });
  ob.observe(host, { childList: true, subtree: true });
}
export function offer(S, sc, i, o) {  
  let h = null; try { h = MGP.hookOf(S, sc, i); } catch (e) { console.warn("[미니게임 페이즈]", e); }
  if (!h) return false; mg2Init(); const key = h.key, G = MG[key]; if (!G) return false;
  const ch = sc.choices?.[i]; if (ch?.lock || (ch?.cost > 0 && S.cash < ch.cost)) return false;
  mgPrefetch(key);
  const def = h.def, d = h.d, job = h.job, nm = MGP.nameOf(S, key, d) || G.n, first = MGP.firstTime(S, key), esc = o.esc, n = MGP.playN(S, key), quick = MGP.REP_ON && !first;
  const done = (r) => { if (r) S._mgp = { k: key, score: r.score, grade: r.grade }; else delete S._mgp; o.closeWin(); o.go(); };
  const play = () => o.openWin(`<div class="mghost"></div><button class="mgquit" data-mgquit>그만하기 (보통 결과)</button>`, async (w2) => {
      let bail; const bailP = new Promise((res) => { bail = res; }), onErr = (e) => { try { console.warn("미니게임 오류", key, e?.error || e?.reason || e); } catch (e2) {} bail(null); };
      window.addEventListener("error", onErr); window.addEventListener("unhandledrejection", onErr); w2.querySelector("[data-mgquit]").onclick = () => bail(null);
      const host = w2.querySelector(".mghost"); if (quick) fold(host, n);
      let r = null; try { r = await Promise.race([mgRun(key, host, { skill: Math.round(S.st?.[def.stat || "talk"] || 0), avatar: S.me?.avatar || null, gender: S.me?.gender || "F", plays: n, ctx: { job, name: nm, n, ...(safe(() => def.ctx?.(S, d), null) || {}) } }), bailP]); } catch (e) { console.warn("미니게임 오류", key, e); }
      window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onErr);
      if (!r || r.loadFail || !Number.isFinite(+r.score)) return done(null);
      try { const m = o.meta(); m.mgPlays = { ...(m.mgPlays || {}), [job]: ((m.mgPlays || {})[job] || 0) + 1 }; o.setMeta(m); S.mgC = { ...(S.mgC || {}), [key]: ((S.mgC || {})[key] || 0) + 1 }; o.record(key, r); } catch (e) { console.warn("[미니게임 페이즈 기록]", e); }
      done(r);
    }, true, true);
  if (quick) { play(); return true; }  
  o.openWin(`<h2>${esc(nm)} <span class="tag gold">${esc(first ? FIRST : def.tag || "사건")}</span></h2><div class="small"><b class="gold">${esc(safe(() => def.head(S, d), "") || sc.title || "")}</b></div><div class="small muted" style="margin-top:4px">${esc(safe(() => def.sub(S, d), "") || G.desc || "")}</div>
    <div class="tiny muted" style="margin-top:6px">${esc(def.gain || "점수에 따라 이번 결과가 달라져요. 건너뛰면 보통 결과예요.")}</div>
    <div class="row" style="margin-top:12px"><button class="btn grow" data-mpskip>건너뛰기 (보통 결과)</button><button class="btn gold grow" data-mpplay>미니게임 하기</button></div>`, (w) => {
    w.querySelector("[data-mpskip]").onclick = () => done(null);
    w.querySelector("[data-mpplay]").onclick = play;
  }, true, true);
  return true;
}

 
 


const LATE = () => [import("./engine/jobs/tutoring.js"), import("./engine/jobs/petsit.js"), import("./engine/cs.js")];
let SETTLED = ON ? null : Promise.resolve();
export function settled() {
  if (!SETTLED) SETTLED = Promise.race([Promise.all(LATE().map((p) => p.then((m) => m.mgReady).catch(() => 0))), new Promise((r) => setTimeout(r, 400))]).catch(() => 0);
  return SETTLED;
}
export function demoWhen(h, cb) {
  const m = /-mgp[ca]?_([a-z]+\d+)/.exec(h); if (!m || !ON) return;
  const t0 = Date.now(), go = () => { if (MGP.PHASE[m[1]] || Date.now() - t0 > 3000) cb(); else setTimeout(go, 40); }; go();
}
export function demo(S, h) {
  const m = /-mgp([ca]?)_([a-z]+\d+)(?:_([a-z]+))?/.exec(h); if (!m || !ON || m[1] === "k") return null;
  const key = m[2], def = MGP.PHASE[key]; if (!def) return null;
  { const pn = /-mgpn(\d+)/.exec(h); if (pn) { const N = Math.max(1, +pn[1]), M = (S.mgp = S.mgp || { y: S.year, n: 0, seen: {}, q: [], news: [], once: {} }); M.seen = { ...(M.seen || {}), [key]: N - 1 }; M.n = 0; M.y = S.year; delete M.evT; S.mgT = {}; if (N >= 3) M.last = { ...(M.last || {}), [key]: 0.92 }; else if (M.last) delete M.last[key]; } }  
  let d = safe(() => def.demo?.(S), null) || { job: m[3] || def.job }; if (m[3]) d = { ...d, job: m[3] };
  if (m[1]) return { sc: MGP.demoCard(S, key, m[1] === "c" ? "card" : "ask", d), i: null };
  if (def.scene && !(key === "deal1" && (m[3] === "ucafe" || m[3] === "chicken"))) return { sc: MGP.demoEv(S, key, d), i: null };
  if (key === "deal1" && m[3] === "chicken" && S.chicken?.stores?.length) return { sc: safe(() => chRenew(S, E.R(S)), null), i: null };
  if (key === "deal1" && m[3] === "ucafe" && S.uc?.stores?.length) {  
    const st = S.uc.stores[0], up = 0.05, won = E.won; st.rentAsk = { up, t: S.t };
    return { i: null, sc: { kind: "event", tag: "무인카페", title: "월세 재계약", onChoose: "uc_lease", f30: { id: st.id, up }, best: [], text: `${st.name} 계약이 2년을 채웠다. 건물주가 전화했다. "이번엔 5% 올려야겠어요."`,
      choices: [{ t: `받아들인다 (월세 ${won(Math.round(st.rent * 1.05))})`, eff: {}, text: "도장을 찍었다. 고정비가 한 칸 올랐다." }, { t: `깎아 달라고 한다 (통하면 ${won(Math.round(st.rent * 1.025))})`, check: { stat: "talk", dc: 50 }, ok: { text: "건물주가 한숨을 쉬고 절반만 올렸다.", eff: {} }, ng: { text: "부른 대로 찍었다.", eff: { mental: -3 } } }] } };
  }
  return null;
}
