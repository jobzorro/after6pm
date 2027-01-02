 
import * as TMB from "./engine/timeb.js"; import * as LN from "./engine/lone.js"; import * as RD from "./engine/round.js"; import { hasCar } from "./engine/car.js"; import { on as onLeave } from "./engine/leave.js";
const CSS = `
.lwbar{display:flex;gap:2px;height:30px;margin:10px 0 6px;border-radius:6px;overflow:hidden}.lwbar i{display:block;min-width:3px}
.lwk{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;line-height:1.5;color:var(--muted)}.lwk span::before{content:"";display:inline-block;width:10px;height:10px;margin-right:5px;border-radius:2px;background:var(--c)}.lwk b{color:var(--text)}
.lwz{display:flex;align-items:baseline;gap:8px}.lwz b{font-size:26px;line-height:1.1}.lwz span{font-size:13px;color:var(--muted);line-height:1.45}
.lwr{display:flex;align-items:center;gap:8px;min-height:44px;border-top:1px solid var(--line);font-size:14px;line-height:1.4}.lwr>span{flex:1;min-width:0}.lwr small{display:block;font-size:12px;color:var(--muted)}
.lwr button,.lwg button{min-height:40px;padding:4px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel2,var(--panel));color:var(--text);font:inherit;font-size:13px}.lwr button.on,.lwg button.on{border-color:var(--gold);color:var(--gold);font-weight:700}
.lwg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px}.lwg button{padding:8px 4px;line-height:1.35;word-break:keep-all}.lwg small{display:block;font-size:12px;color:var(--muted);font-weight:400}
.rmt{display:grid;gap:0;margin-top:6px}.rmt button{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;min-height:48px;border:0;border-top:1px solid var(--line);background:none;color:var(--text);font:inherit;text-align:left;font-size:14px}.rmt small{display:block;font-size:12px;color:var(--muted)}.rmt em{font-style:normal;color:var(--gold);font-weight:700}.rmt .ok{color:var(--green)}
.lna{display:flex;gap:10px;align-items:center;margin-top:8px;padding:10px 12px;border-radius:10px;background:rgba(255,110,110,.1);font-size:13px;line-height:1.5}.lna.home{background:rgba(95,224,160,.12)}.lna b{display:block;font-size:15px}
`;
let put = false; const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
const COL = { co: "#8aa0ff", go: "#5c6694", jobs: "#f5c04e", fam: "#ff9ac1", life: "#59617f", free: "#3d8f77", sl: "#5fe0a0" }, h1 = (v) => (Math.round(v * 10) / 10).toString();
const SAY = ["몸이 버틴다", "몸이 덜 풀린다", "몸도 마음도 못 쉰다", "이러다 쓰러진다"];
export const showT = (S) => TMB.on() && !RD.rankLock(S);
export function sleepTag(S) { if (!showT(S)) return ""; const h = TMB.sleepOf(S); return TMB.lvOf(h) ? `<span class="bad">하루 잠 ${h1(h)}시간</span>` : ""; }
export function goBtns(c) { const { S, won } = c, now = TMB.modeOf(S); return `<div class="lwg">${TMB.GO.map(([n], i) => `<button type="button" data-lwgo="${i}" class="${i === now ? "on" : ""}">${n}<small>월 ${won(TMB.fareOf(S, i))}<br>${TMB.TB.hp[i] ? `회복 −${TMB.TB.hp[i]}` : "안 지친다"}<br>주 ${TMB.TB.go[i]}시간</small></button>`).join("")}</div>`; }
export function timeHtml(c) {
  const { S, esc } = c; css(); const W = TMB.week(S), g = TMB.lvOf(W.sleep), P = [["co", "회사", W.co], ["go", "출퇴근", W.go], ["jobs", "투잡", W.jh], ["fam", "가족", W.fam], ["life", "밥 · 씻기 · 집안일", W.life], ["free", "남는 시간", W.left], ["sl", "잠", W.sleep * 7]].filter((x) => x[2] >= 0.5), eff = [TMB.recOf(S) ? `회복 −${TMB.recOf(S)}` : "", TMB.mentalOf(S) ? `달마다 멘탈 −${TMB.mentalOf(S)}` : "", TMB.apOf(S) ? "행동력 −1" : ""].filter(Boolean).join(" · ");
  const off = !!(S.co?.quit || S.co?.fired || onLeave(S));
  return `<div class="lwz"><b class="${g >= 2 ? "bad" : g ? "gold" : "good"}">${h1(W.sleep)}시간</b><span>하루 잠 · ${SAY[g]}${eff ? `<br>${eff}` : ""}</span></div>
    <div class="lwbar" role="img" aria-label="한 주 168시간">${P.map(([k, , v]) => `<i style="flex:${v} 0 0;background:${COL[k]}"></i>`).join("")}</div><div class="lwk">${P.map(([k, n, v]) => `<span style="--c:${COL[k]}">${n} <b>${Math.round(v)}</b></span>`).join("")}</div>
    ${W.jobs.length ? `<div style="margin-top:10px">${W.jobs.map((j) => `<div class="lwr"><span>${esc(j.n)} · 주 ${h1(j.h)}시간<small>${j.crew ? "맡겨 둔 사람이 있어 짧다" : j.half ? `수입 −${TMB.TB.halfPay}%` : "내가 다 한다"}</small></span><button type="button" data-lwhalf="${j.k}" class="${j.half ? "on" : ""}" aria-pressed="${j.half}">${j.half ? "✓ 반만 하는 중" : "반만 하기"}</button></div>`).join("")}</div>` : ""}
    ${hasCar(S) || off ? "" : `<div class="lwr" style="border-top:1px solid var(--line);min-height:36px"><span>무엇을 타고 다닐까</span></div>${goBtns(c)}`}`;
}
export function rmHtml(c) {
  const { S, esc } = c; css(); const L = LN.info(S), dm = LN.dryM(S), dg = LN.dryG(S), a = LN.ageAt(S), show = (LN.rmOn(S) && a < LN.LN.rm.to) || S.rm?.far, T = show ? LN.tasks(S) : [], left = Math.max(0, Math.ceil((LN.LN.rm.to - a) * 12) - 1);
  const H = S.fam?.spouse && !RD.isR1(S) ? LN.LN.home : null;
  return `${H ? (LN.homeOn(S) ? `<div class="lna home"><span><b>집에 내 편이 있다</b>투잡 수입 +${Math.round(H.side * 100)}% · 회복 +${H.rec} · 달마다 멘탈 +${H.mental}</span></div>` : `<div class="lna"><span><b class="bad">집이 조용하다</b>가족 행복 ${Math.round(S.fam.happy || 0)} · ${H.happy}을 넘기면 투잡 수입 +${Math.round(H.side * 100)}%</span></div>`) : ""}${dg ? `<div class="lna"><span><b class="bad">${dm}달째 일만 했다</b>달마다 멘탈 −${LN.LN.dry.mental[dg - 1]} · 투잡 수입 −${LN.LN.dry.cut[dg - 1]}%<br>한 사람만 만나도 풀린다</span></div>` : ""}${L ? `<div class="lna"><span><b class="bad">${esc(L.t)}</b>${esc(L.d)}<br>${L.g === 9 ? "결혼하면 사라진다" : "연인이 생기면 바로 풀린다"}</span></div>` : ""}${show ? `<div class="small muted" style="margin-top:8px">${S.rm.far ? `멀어진 사람들 · 회복 −${LN.LN.rm.far.rec} · 달마다 멘탈 −${LN.LN.rm.far.mental}. 둘을 채우면 풀린다` : `서른다섯까지 ${left}달. 하나 이룰 때마다 바로 좋은 일이 있고, ${T.some((x) => x.gone) ? "셋" : "넷"}을 다 이루면 행동력이 계속 +1`}</div><div class="rmt">${T.filter((x) => !x.gone).map((x) => `<button type="button" data-rmgo="${x.go}"><span class="${x.done ? "ok" : "muted"}">${x.done ? "✓" : "○"}</span><span>${esc(x.n)}<small>${x.done ? "해냈다" : x.v >= x.need ? "됐다. 달이 넘어가면 받는다" : esc(x.how)}</small></span>${x.done ? "<span></span>" : `<em>${x.v}/${x.need}</em>`}</button>`).join("")}</div>` : ""}`;
}
export const cards = (c) => `${showT(c.S) ? `<div class="card"><h3>한 주 시간표 <small>168시간</small></h3><div data-lwbox>${timeHtml(c)}</div></div>` : ""}${((h) => (h ? `<div class="card"><h3>${LN.info(c.S) || !LN.rmOn(c.S) ? "사람 곁" : "서른다섯 전에"}</h3>${h}</div>` : ""))(rmHtml(c))}`;
export function timeWin(c) { c.openWin(`<h2>한 주 시간표 <button class="x" data-close>✕</button></h2><div data-lwbox>${timeHtml(c)}</div>`, (w) => wire(c, w)); }
export function rmWin(c) { c.openWin(`<h2>${LN.info(c.S) ? "사람 곁" : "서른다섯 전에"} <button class="x" data-close>✕</button></h2>${rmHtml(c)}`, (w) => wire(c, w)); }
export function wire(c, w) {  
  const { S } = c, re = () => { c.save(); const inWin = !!w.closest?.("#modal") || !!w.querySelector?.("[data-close]"); w.querySelectorAll("[data-lwbox]").forEach((b) => (b.innerHTML = timeHtml(c))); wire(c, w); if (inWin) c.render(); };
  w.querySelectorAll("[data-lwgo]").forEach((b) => (b.onclick = () => { TMB.setGo(S, +b.dataset.lwgo); re(); }));
  w.querySelectorAll("[data-lwhalf]").forEach((b) => (b.onclick = () => { const k = b.dataset.lwhalf; TMB.setHalf(S, k, !S.tb?.half?.[k]); re(); }));
  w.querySelectorAll("[data-rmgo]").forEach((b) => (b.onclick = () => { c.closeWin(); c.goTo(b.dataset.rmgo); }));
}
export const oldAdd = (S, won) => { const v = LN.oldShow(S); return v ? ` + 혼자 늙을 준비 ${won(v)}` : ""; };
export const oldLine = (S, won) => { const v = LN.oldShow(S); return v ? `지금은 혼자 늙을 준비로 목표가 ${won(v)} 더 커졌어요. 결혼하면 사라져요. ` : ""; };
export const goOpts = (S, won) => TMB.pays(S) ? TMB.GO.map(([n], i) => ({ t: `${n} · 월 ${won(TMB.fareOf(S, i))} · ${TMB.TB.hp[i] ? `회복 −${TMB.TB.hp[i]}` : "안 지친다"}`, on: TMB.modeOf(S) === i, run: () => TMB.setGo(S, i) })) : [];
 
export function demo(E, S, h) {
  const m = /-lf_([a-z]+)(\d)?/.exec(h); if (!m) return; const k = m[1], n = +m[2] || 1; S.sj.tipNew = []; S.storyQ = []; if (S.fam?.spouse) return;
  const old = k === "solo" || k === "date"; S.startAge = (old ? 40 : k === "rm" ? 32 : 34) - S.t / 12; for (const id in S.rel) S.rel[id].lover = false;
  if (k === "solo") S.lone = { m: [2, 14, 38][n - 1], st: 1, sT: S.t }; if (k === "date") { const id = S.cast[1]; E.ensureRel(S, id); Object.assign(S.rel[id], { lover: true, loverSince: S.t - 14, aff: 72 }); S.lone = { m: 0, lm: 2 }; }
  if (k === "rm") S.rm = { t0: 1, d: { meet: S.t - 3 }, mt: 12 }; if (k === "tired") { S.co.rank = Math.max(2, S.co.rank); for (const j of ["tarot", "webnovel", "vibe"]) if (!S.sj.active.includes(j)) S.sj.active.push(j); S.tb = { go: 1 }; }
  const q = /-sc_([a-z0-9]+)/.exec(h)?.[1]; if (q) { const sc = q === "ask" ? TMB.askScene(S) : q === "slip" ? TMB.slipScene(S) : q === "push" ? TMB.pushScene(S) : q === "lover" ? LN.loverScene(S) : LN.demoScene(S, q); if (sc) S.sceneQ.push(sc); }
}
