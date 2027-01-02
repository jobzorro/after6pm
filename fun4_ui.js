 
 
import * as Q3 from "./engine/quest3.js";   import { F4 as F4K, on, situView, nightView, nightGo, plan, wayView, faceName, start, workLeft } from "./engine/fun4.js";
import * as L3 from "./engine/jobs/low3.js"; import * as PMS from "./engine/promise.js";  
import * as JF from "./engine/jobfun.js"; import * as PLAY from "./engine/play.js";  
import { runList } from "./order_ui.js";
import * as ORD from "./engine/order.js";
import * as TU from "./engine/jobs/tutoring.js";
import * as CH from "./engine/jobs/chicken.js";
import * as TREE from "./engine/tree.js";
export { on };
const eun = (w) => { const k = w.charCodeAt(w.length - 1) - 0xac00; return w + (k >= 0 && k < 11172 && k % 28 ? "은" : "는"); };
const JOBS = ["tutoring", "chicken"], JN = { tutoring: "화상과외", chicken: "치킨집" };
const jobOf = (id) => (String(id).startsWith("tu_") ? "tutoring" : String(id).startsWith("ch_") ? "chicken" : null);
const CSS = `
.f4sit{display:block;width:100%;margin:0 0 10px;padding:8px 10px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;font-size:13px;line-height:1.5;text-align:left;word-break:keep-all}
.f4sit small{display:block;font-size:12px;color:var(--gold);font-weight:800}
.f4sit .up,.f4sit .dn{display:block;margin-top:2px;font-size:12px}.f4sit .up{color:var(--green)}.f4sit .dn{color:var(--red)}.f4sit .go{display:block;margin-top:6px}
.l3sh{display:flex;gap:6px;overflow-x:auto;padding:6px 0 4px;border-bottom:3px solid var(--gold)}.l3sh i{flex:none;min-width:74px;padding:6px 8px;border:1px solid var(--line);border-radius:8px 8px 2px 2px;font-style:normal;font-size:12px;line-height:1.35;text-align:center}.l3sh b{display:block;font-size:12px;color:var(--gold)}
.f4hm{display:flex;gap:6px;margin:0}
.f4hm>button{display:flex;align-items:center;gap:8px;min-height:44px;margin:0;padding:4px 10px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;font-size:12px;line-height:1.35;text-align:left;word-break:keep-all}
.f4hm>button.m{flex:1;min-width:0}
.f4hm b{flex:none;color:var(--gold);font-size:12px;white-space:nowrap}
.f4hm .tx{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.f4hm em{flex:none;font-style:normal;color:var(--muted);white-space:nowrap}
.f4hm>button.o{flex:none;color:var(--muted)}.f4hm>button.pm{white-space:nowrap}.pmdots{display:flex;gap:6px;margin-top:10px}.pmdots i{flex:1;height:8px;border-radius:4px;background:var(--line,#3a3f55)}.pmdots i.on{background:var(--gold)}
@media (max-height:640px){.f4hm .tx{-webkit-line-clamp:1}}
.f4way{margin:0 0 10px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);word-break:keep-all}
.f4way summary{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 10px;cursor:pointer;list-style:none;font-size:13px}
.f4way summary::-webkit-details-marker{display:none}
.f4way summary b{color:var(--gold);white-space:nowrap}
.f4way summary .s{flex:1;min-width:0;font-size:12px;color:var(--muted);line-height:1.35}
.f4way summary i{font-style:normal;color:var(--muted)}
.f4way[open] summary i{transform:rotate(180deg)}
.f4way .bd{padding:0 10px 10px;font-size:13px;line-height:1.55}
.f4way .bd p{margin:0 0 4px}.f4way .bd .c{color:var(--muted);font-size:12px}
.f4way .nd{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;width:100%;min-height:44px;margin-top:6px;padding:4px 8px;border:1px solid var(--muted);border-radius:10px;background:var(--panel);color:var(--fg);font:inherit;font-size:12px;text-align:left}
.f4way .nd u{text-decoration:none;color:var(--gold);letter-spacing:2px;font-size:14px}
.f4nl{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.f4nl>div{padding:8px 10px;border:1px solid var(--muted);border-radius:10px;font-size:13px;line-height:1.5;word-break:keep-all}
.f4nl>div.on{border-color:var(--gold)}.f4nl b{display:block}.f4nl>div.on b{color:var(--gold)}.f4nl span{color:var(--muted)}
.f4card{display:block;width:100%;min-height:44px;margin-top:8px;padding:10px 12px;border:1px solid var(--gold);border-radius:12px;background:var(--panel);color:var(--fg);font:inherit;text-align:left;word-break:keep-all}
.f4card small{display:block;font-size:12px;color:var(--muted)}.f4card b{display:block;font-size:15px;color:var(--gold);line-height:1.4}.f4card span{display:block;margin-top:2px;font-size:13px;line-height:1.5}
.f4row{display:flex;align-items:center;gap:10px;min-height:44px;padding:4px 2px;border-bottom:1px solid var(--muted);font-size:14px;word-break:keep-all;cursor:pointer}
.f4row input{width:22px;height:22px;flex:none;accent-color:var(--gold)}.f4row span{flex:1;min-width:0}.f4row em{font-style:normal;color:var(--muted);white-space:nowrap}
.next.os-next.f4two{display:flex;gap:6px;align-items:stretch}
.next.os-next.f4two .os-endb{flex:1;width:auto;min-width:0;padding:0 8px;flex-direction:column;gap:2px;line-height:1.15}
.next.os-next.f4two .f4plan{flex:none;width:44%;height:auto;min-height:44px;padding:0 6px;display:flex;flex-direction:column;justify-content:center;gap:2px;border:1px solid var(--gold);border-radius:14px;background:var(--panel);color:var(--fg);font:inherit;font-size:13px;font-weight:700;line-height:1.2;word-break:keep-all}
details[data-f4gage]>summary{min-height:44px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
@media (max-height:700px){body[data-page="home"] .page:has(>.f4hm)>.a6mkt{display:none}body[data-page="home"] .page:has(>.f4hm) .os-news:has(.mk) .h,body[data-page="home"] .page:has(>.f4hm) .os-news:has(.mk) .src{display:none}body[data-page="home"] .page:has(>.f4hm) .os-news .mk{display:block;font-weight:700}}
.f4plan small{font-size:12px;color:var(--muted)}
.choices .f4sub{display:block;white-space:pre-line;margin-top:3px;font-size:12px;line-height:1.45;color:var(--muted);word-break:keep-all;overflow-wrap:break-word}
.grid4.os-grid button .os-an.f4fn{white-space:normal;font-size:11.5px;letter-spacing:-.05em;line-height:1.1;word-break:keep-all}
`;
let put = false;
export const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
if (on()) css();

export const face = (S, id) => { const j = jobOf(id); return j && on() ? faceName(S, j, id) : null; };  

 
export function home(c) {
  if (!on()) return ""; const { S, esc } = c; let out = "";
  const L = (S.sj?.active || []).filter((j) => JOBS.includes(j)).map((j) => situView(S, j)).concat(JF.jobs(S).map((j) => JF.view(S, j) || (Q3.view(S, j) ? { job: j, tag: JF.tagOf(j), t: "" } : null))).filter(Boolean).sort((a, b) => (Q3.view(S, b.job) ? 1 : 0) - (Q3.view(S, a.job) ? 1 : 0))  ;
  const pv = PMS.view(S), pb = pv ? `<button type="button" class="o pm" data-f4pm aria-label="${esc(pv.t)}">${esc(pv.s)} ${pv.n}/${pv.of} ›</button>` : ""; let pu = 0; const pin = () => (pu++ ? "" : pb);  
  if (L.length) { const v = L[0], w = L[1]; out += `<div class="f4hm"><button type="button" class="m" data-f4go="${v.job}"><b>${esc(v.tag)}</b><span class="tx">${esc(((q) => (q ? `${q.lab} ${q.c}/${q.of} · ${q.t}` : v.t))(Q3.view(S, v.job)))}</span><em>›</em></button>${w ? `<button type="button" class="o" data-f4go="${w.job}">${esc(w.tag)} ›</button>` : pin()}</div>`; }
  const n = nightView(S);
  if (n && !n.done && n.o.length) out += `<div class="f4hm"><button type="button" class="m" data-f4night><b>이달의 큰 저녁</b><span class="tx">${n.o.length === 2 ? "둘" : "셋"} 중 하나만 간다</span><em>⚡${n.ap} ›</em></button>${pin()}</div>`;
  if (pv && !pu) out += `<div class="f4hm"><button type="button" class="m" data-f4pm><b>${esc(pv.s)} ${pv.n}/${pv.of}</b><span class="tx">${esc(pv.line)}</span><em>›</em></button></div>`;
  return out;
}
 
const jfB = (c, id, n) => { const why = c.E.canAct(c.S, id); return `<button type="button" class="btn sm gold" data-act="${id}" ${why ? `data-why="${c.esc(why)}" style="opacity:.5"` : ""}>${c.esc(n)} ⚡1</button>`; };
const jfBtn = (c, job) => { const o = JF.odd(c.S, job); return o ? `<span class="go">${jfB(c, o.id, o.n)}</span>` : ""; };
const invBtn = (c, job) => { if (!JF.invL(c.S, job).length) return ""; const t = JF.invT(job); return `<div class="f4sit"><small>${c.esc(t.card)}</small>${c.esc(t.line)}<span class="go">${jfB(c, JF.invId(job), t.btn)}</span></div>`; };
 
function fallRow(c, job) { const f = JF.fallNow(c.S, job), P = JF.playOf(c.S, job), st = (k) => `border-color:var(--${k})`; return (f ? `<div class="f4sit" style="${st(f.bad ? "red" : "green")}"><small>${f.bad ? "아직 남은 일" : "좋은 한 해"}</small>${c.esc(f.t)} · ${f.left}달 남음</div>` : "") + (P?.name && c.S.t - P.t <= 2   ? `<div class="f4sit" style="padding:8px 12px"><small style="display:inline">${c.esc(P.name)}</small> ${P.n}번 가운데 ${P.g}번 맞혔다</div>` : ""); }
 
 
function q3Row(c, job) { const q = Q3.view(c.S, job); return q ? `<small>${c.esc(q.n)} · ${c.esc(q.lab)} ${q.c}/${q.of}${q.full ? " · 할 만큼 했다" : ""}</small><span style="display:block;margin-bottom:8px">${c.esc(q.t)}</span>` : ""; }
function jfTop(c, job) {
  if (JF.on()) { const v = c.S.sj?.active?.includes(job) ? JF.view(c.S, job) : null; if (v) { css(); return `${fallRow(c, job)}<div class="f4sit">${q3Row(c, job)}<small>이달의 사정</small>${c.esc(v.t)}${v.up && !v.done && (v.first || /: /.test(v.up)) && !(JF.odd(c.S, job) && !v.first) ? `<span class="up">▲ ${c.esc(v.first ? v.up : v.up.split(": ")[0])  }</span>` : ""}${v.first && v.dn ? `<span class="dn">▼ ${c.esc(v.dn)}</span>` : ""}${jfBtn(c, job, v)}</div>${invBtn(c, job)}`; } const q = q3Row(c, job); if (q) css(); return (q ? `<div class="f4sit">${q}</div>` : "") + invBtn(c, job); } return "";  
}
const l3Top = (c, job) => { const L = L3.rows(c.S, job); if (!L.length) return ""; css(); return L.map(([n, t, sh]) => `<div class="f4sit"><small>${c.esc(n)}</small>${c.esc(t)}${sh ? `<span class="l3sh">${sh.map(([a, b]) => `<i><b>${c.esc(b)}</b>${c.esc(a)}</i>`).join("")}</span>` : ""}</div>`).join(""); };  
const plTop = (c, job) => {  
  const p = PLAY.boardLine(c.S, job); if (!p) return ""; css(); return p.map((x) => `<div class="f4sit"><small>${c.esc(x[0])}</small>${c.esc(x[1])}</div>`).join("");
};
export function jobTop(c, job) {
  if (!JOBS.includes(job)) return jfTop(c, job) + l3Top(c, job) + plTop(c, job);
  if (!on() || !JOBS.includes(job) || !c.S.sj?.active?.includes(job)) return ""; const { S, esc } = c, v = situView(S, job), w = wayView(S, job); let out = "";
  if (v) out += `<div class="f4sit"><small>이달의 사정</small>${esc(v.t)}${v.first && v.up ? `<span class="up">▲ ${esc(v.up)}</span>` : ""}${v.first && v.dn ? `<span class="dn">▼ ${esc(v.dn)}</span>` : ""}</div>`;
  if (w) {
    const lit = w.nodes.filter((x) => x.on).map((x) => x.n);
    out += `<details class="f4way"><summary><b>${esc(w.n)}</b><span class="s">${esc(w.sub || "")}</span><i>▾</i></summary><div class="bd"><p>${esc(w.d)}</p><p class="c">내놓은 것: ${esc(w.cost)}</p>${w.show && w.nodes.length ? `<button type="button" class="nd" data-f4way="${job}"><u>${w.nodes.map((x) => (x.on ? "●" : "○")).join("")}</u><span>${esc(lit.join(" · ") || "네 칸 보기")}</span></button>` : ""}</div></details>`;
  }
  return jfTop(c, job) + plTop(c, job) + out;
}
export function wayWin(c, job) {
  const { S, esc, openWin } = c, w = wayView(S, job); if (!w) return;
  openWin(`<h2>${esc(w.n)} <button class="x" data-close>✕</button></h2><div class="f4nl">${w.nodes.map((x) => `<div class="${x.on ? "on" : ""}"><b>${x.on ? "●" : "○"} ${esc(x.n)}</b><span>${esc(x.d)}</span></div>`).join("")}</div>`);
}
 
export function nightWin(c) {
  const { S, esc, openWin, closeWin, toast, save, render, show, ui } = c, v = nightView(S); if (!v || v.done) return;
  openWin(`<h2>이달의 큰 저녁 <button class="x" data-close>✕</button></h2><div class="small muted">${v.o.length === 2 ? "둘" : "셋"} 중 하나만 간다 · ⚡${v.ap}</div>${v.o.map((o, i) => `<button type="button" class="f4card" data-f4n="${i}"><small>${esc(o.tag)}</small><b>${esc(o.t)}</b><span>${esc(o.h)}</span></button>`).join("")}<button class="btn" style="width:100%;margin-top:10px;min-height:44px" data-close>나중에</button>`, (w) => w.querySelectorAll("[data-f4n]").forEach((b) => (b.onclick = () => {
    const r = nightGo(S, +b.dataset.f4n); if (!r.ok) return toast([], r.msg);
    save(); closeWin(); ui.preFx = { lines: r.lines || [], msg: r.msg || "" }; render(); show();
  })));
}
 
export function promWin(c) {
  const { S, esc, openWin, closeWin, toast, save, render, show, ui } = c, v = PMS.view(S); if (!v) return;
  openWin(`<h2>${esc(v.t)} <button class="x" data-close>✕</button></h2><div class="small muted">12월까지 매달 저녁 ${v.ap}을 쓴다</div><div class="pmdots" aria-label="${v.of}번 가운데 ${v.n}번">${Array.from({ length: v.of }, (_, i) => `<i class="${i < v.n ? "on" : ""}"></i>`).join("")}</div><p style="margin:10px 0;line-height:1.6">${esc(v.line)}</p>${v.miss ? `<div class="small muted">빠진 달 ${v.miss}번 · 세 번이면 약속이 끝난다</div>` : ""}${v.can ? `<button class="btn" style="width:100%;margin-top:10px;min-height:44px" data-pmskip>이번 달은 빠진다 (행동력 +${v.ap})</button>` : ""}<button class="btn" style="width:100%;margin-top:8px;min-height:44px" data-close>닫기</button>`, (w) => { const b = w.querySelector("[data-pmskip]"); if (b) b.onclick = () => { const r = PMS.skip(S); if (!r.ok) return toast([], r.msg); save(); closeWin(); render(); if (r.scene) show(); else toast([], r.msg); }; });
}
 
export function planBtn(c) { const P = on() ? plan(c.S) : null; return P ? `<button type="button" class="f4plan" data-f4plan><span>남은 저녁 넘기기</span><small>⚡${P.ap}</small></button>` : ""; }
export function planAp(c) { const P = on() ? plan(c.S) : null; return P ? P.ap : 0; }
function rowName(c, x) {
  const { S, D } = c; let n = face(S, x.id) || x.name;
  if (x.id === "study" && x.a != null && D.STATS[x.a]) n += ` (${D.STATS[x.a]})`;
  if (x.id.startsWith("ch_") && x.a && S.chicken.stores.length > 1) { const st = S.chicken.stores.find((y) => y.id === x.a); if (st) n += ` · ${st.name}`; }
  return n;
}
export function planWin(c) {
  const { S, esc, openWin, closeWin, toast } = c, P = plan(S); if (!P) return toast([], "이번 달은 넘길 저녁이 없어요");
  openWin(`<h2>남은 저녁 넘기기 <button class="x" data-close>✕</button></h2>${P.rule && P.top.length ? `<div class="small muted">이번 달은 늘 하던 것 금지라 ${esc(eun(P.top.join(" · ")))} 뺐어요</div>` : ""}<div>${P.list.map((x, i) => `<label class="f4row"><input type="checkbox" checked data-f4p="${i}"><span>${esc(rowName(c, x))}${x.n > 1 ? ` ×${x.n}` : ""}</span><em>⚡${x.n * x.ap}</em></label>`).join("")}</div><button class="btn gold" style="width:100%;margin-top:12px;min-height:48px" data-f4send>이대로 보낸다 ⚡${P.ap}</button>`, (w) => {
    const picked = () => [...w.querySelectorAll("[data-f4p]")].filter((x) => x.checked).map((x) => P.list[+x.dataset.f4p]), send = w.querySelector("[data-f4send]");
    w.querySelectorAll("[data-f4p]").forEach((x) => (x.onchange = () => { const L = picked(); send.textContent = `이대로 보낸다 ⚡${L.reduce((a, y) => a + y.n * y.ap, 0)}`; send.disabled = !L.length; }));
    send.onclick = () => {
      if (c.S.pending) return c.show();
      const list = []; for (const x of picked()) for (let i = 0; i < x.n; i++) list.push([x.id, x.a]);
      closeWin(); if (!list.length) return;
      finish(c, runList(c, list), "남은 저녁을 보냈다.");
    };
  });
}
function finish(c, R, msg, lines) {
  if (!R.cnt) { if (c.S.pending) return c.show(); return c.toast([], "지금은 할 수 있는 일이 없어요"); }
  c.after({ ...R.last, lines: lines || [didOf(c, R), ...R.uniq.slice(0, 5), ...(R.up ? [`역량 ↑ ${R.up}`] : []), ...(R.stop ? [R.stop] : [])], msg });
}
const didOf = (c, R) => Object.entries(R.n).map(([id, k]) => `${face(c.S, id) || ORD.nameOf(id)}${k > 1 ? ` ×${k}` : ""}`).join(" · ");
 
export function classRun(c) {
  const { S, E, D } = c; if (!on() || S.pending || E.canAct(S, "tu_class") || c.mgOn("tu_class")) return false;
  const k = Math.min(Math.ceil(TU.needAp(S) - S.tutoring.ap), Math.floor(S.ap / D.ACTIONS.tu_class.ap)); if (!(k > 1)) return false;
  c.ui.lastSpot = "home";
  const R = runList(c, Array.from({ length: k }, () => ["tu_class", undefined]), () => S.tutoring.ap >= TU.needAp(S));
  const rest = R.uniq.filter((l) => !/^이번 달 수업 /.test(l)).slice(0, 4);
  finish(c, R, R.last?.msg || "", [didOf(c, R), `이번 달 수업 ${S.tutoring.ap}/${TU.needAp(S)}`, ...rest, ...(R.up ? [`역량 ↑ ${R.up}`] : []), ...(R.stop ? [R.stop] : [])]);
  return true;
}
 
export function manyRun(c, id, arg) {
  const { S, E, D } = c; if (!on() || S.pending) return false; if (id === "tu_class") return c.ui.page === "tutoring" && classRun(c);
  if (id !== "work_hard" && id !== "ch_shift") return false; if (E.canAct(S, id, arg) || c.mgOn(id)) return false;
  const st = id === "ch_shift" ? S.chicken?.stores?.find((x) => x.id === arg) : null; if (id === "ch_shift" && (!st || !st.months)) return false;
  const left = () => (st ? CH.needAp(S, st) - st.ap : workLeft(S)), k = Math.min(Math.ceil(left()), Math.floor(S.ap / D.ACTIONS[id].ap)); if (!(k > 1)) return false;
  const R = runList(c, Array.from({ length: k }, () => [id, arg]), () => left() <= 0); finish(c, R, R.last?.msg || ""); return true;
}
export function bind(c, q) {
  if (!on()) return;
  q("[data-f4go]", (el) => c.go(el.dataset.f4go));
  q("[data-f4night]", () => (c.S.pending ? c.show() : nightWin(c)));
  q("[data-f4pm]", () => (c.S.pending ? c.show() : promWin(c)));  
  q("[data-f4plan]", () => (c.S.pending ? c.show() : planWin(c)));
  q("[data-f4way]", (el) => wayWin(c, el.dataset.f4way));
}

 
export function demo(S, h) {
  if (!on()) return;
  const jobs = JOBS.filter((j) => S.sj.active.includes(j)); S.age = Math.max(S.age, F4K.night.from + 1); S.ap = 9; S.hp = S.hpMax;
  if (jobs.includes("tutoring") && !(S.tutoring.studs || []).some((x) => x.nm)) TU.demoSetup(S);
  for (const st of S.chicken?.stores || []) st.months = Math.max(st.months, 6);
  if (/-f4prom/.test(h)) { S.cal = 6; const L = PMS.list?.() || [], x = L.find((y) => !y.need) || L[0]; if (x) S.pm = { h: {}, of: {}, y: { id: x.id, t0: S.t - 3, n: 2, miss: 0 } }; PMS.start(S); }  
  const sit = /-f4(demo|sit)/.test(h), night = /-f4(demo|night)/.test(h);
  if (sit || night) { S.cal = night ? 5 : 4; if (night) start(S); else delete S.f4?.ng; }
  if (sit) for (const j of jobs) { const J = (((S.f4 ||= {})[j]) ||= {}); J.h ||= {}; J.sn ||= {}; J.mods ||= []; J.mem ||= {}; J.ix ||= {}; const id = j === "tutoring" ? "exam3" : "price"; J.si = { t: S.t, id, f: 1 }; J.sn[id] = 1; }
  const way = (h.match(/-f4way_([a-z]+)/) || [])[1];
  if (way) {
    if (["one", "cls", "prob"].includes(way) && jobs.includes("tutoring")) { const J = (((S.f4 ||= {}).tutoring) ||= {}); J.h ||= {}; J.sn ||= {}; J.mods ||= []; J.mem ||= {}; J.ix ||= {}; J.way = way; J.g = 2; if (/-f4form/.test(h)) S.cal = 4; }
    if (["taste", "quick", "chain"].includes(way) && jobs.includes("chicken") && S.chicken) { const T = (S.chicken.tr ||= TREE.newState()); T.c1 = { d: way, t: S.t }; T.pt = 9; }
  }
}
