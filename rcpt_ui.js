 
 
import * as GDATA from "./gen/data.js";
import * as D from "./engine/defs.js";
import * as REG from "./engine/reg.js";
import { won } from "./engine/core.js";

 
export const FIX = {};

 
export function keep(ui, S, rc) {
  const p = ui.rcPrev, t = S.t - 1;
  ui.rcPrev = { seed: S.seed, t, inc: { ...rc.inc }, exp: { ...rc.exp }, jobs: (rc.jobs || []).slice() };
  return p && p.seed === S.seed && p.t === t - 1 ? p : null;
}

const SHOW = { "i:그 밖의 일": "그 밖의 수입", "e:그 밖의 일": "그 밖의 지출" };
function entry(names) {
  const T = GDATA.RCPT || {};
  for (const n of names) if (T[n]) return T[n];
  for (const n of names) for (const [re, v] of T._re || []) try { if (new RegExp(re).test(n)) return v; } catch (e) {}
  return null;
}
const DEF = { i: "이번 달에 들어온 돈이에요", e: "이번 달에 든 돈이에요", j: "이 투잡에서 이번 달에 남은 돈이에요", net: "투잡에서 번 돈에서 투잡에 든 돈을 뺀 값이에요", cash: "이번 달을 마감하고 남은 현금이에요" };

 
const CORE = { pr: ["파티룸"], cs: ["컨설팅", "취업컨설팅", "VOD·전자책", "강의료", "공동 코치 몫"], insta: ["인별"], airbnb: ["에어씨앤씨", "청소팀 월급", "명의 용돈", "미등록 숙박 과태료"], ucafe: ["무인카페"], chicken: ["치킨"], buying: ["구매대행"], petsit: ["펫시팅"], carwash: ["세차"], club: ["모임", "취미 모임"] };
const jobKey = (name) => Object.keys(D.SIDEJOBS).find((k) => D.SIDEJOBS[k].n === name);
function jobLines(rc, name) {
  const k = jobKey(name); if (!k) return [];
  const M = REG.get(k)?.money, exact = new Set([...(Array.isArray(M?.inc) ? M.inc : []), ...(Array.isArray(M?.exp) ? M.exp : [])]);
  const pre = [name, ...(CORE[k] || [])], label = D.SIDE_ITEMS?.[k]?.label; if (label) exact.add(label);
  const mine = (n) => exact.has(n) || pre.some((p) => n.startsWith(p));
  const pick = (o, sign) => Object.entries(o).filter(([n, v]) => Math.round(v) && mine(n)).map(([n, v]) => [n, sign * v]);
  return [...pick(rc.inc, 1), ...pick(rc.exp, -1)];
}
const sg = (v) => `${v < 0 ? "−" : "+"}${won(Math.abs(v))}`;
const plain = (v) => `${v < 0 ? "−" : ""}${won(Math.abs(v))}`;

 
function compare(S, rc, prev, type, name) {
  const H = S.hist || [], cur = H.at(-1); if (!cur) return [];
  const at = (d) => H.find((h) => h.t === cur.t - d);
  const HK = type === "net" ? "side" : type === "cash" ? "cash" : type === "i" && name === "월급" ? "sal" : type === "i" && name === "성과급" ? "bon" : null;
  const now = type === "net" ? rc.side : type === "cash" ? rc.cash : type === "j" ? rc.jobs.find((x) => x[0] === name)?.[1] : (type === "i" ? rc.inc : rc.exp)[name];
  const out = [], line = (label, v) => out.push(`${label} ${plain(v)} → 이번 달 ${plain(now)}`);
  if (HK) {
    const a = at(1), b = at(12);
    if (a) line("지난달", a[HK] || 0);
    if (b) line("작년 같은 달", b[HK] || 0);
  } else if (prev) {
    const v = type === "j" ? prev.jobs.find((x) => x[0] === name)?.[1] : (type === "i" ? prev.inc : prev.exp)[name];
    if (v !== undefined && Math.round(v)) line("지난달", v);
  }
  return out;
}

function panel(S, rc, prev, esc, type, name) {
  const shown = SHOW[`${type}:${name}`] || (type === "net" ? "투잡 순수익" : type === "cash" ? "잔고" : name);
  const E = entry([shown, name]);
  let h = `<p>${esc(E?.d || DEF[type])}</p>`;
  if (type === "j" || (type === "net" && (rc.jobs || []).length)) {
    const many = type === "net" && rc.jobs.length > 1;
    const L = many ? rc.jobs : jobLines(rc, type === "j" ? name : rc.jobs[0][0]);
    const total = type === "j" ? rc.jobs.find((x) => x[0] === name)?.[1] : rc.side;
    if (L.length) {
      h += `<table><tbody>${L.map(([n, v]) => `<tr><td>${esc(n)}</td><td class="${v < 0 ? "out" : "in"}">${sg(v)}</td></tr>`).join("")}<tr class="sum"><td>남은 돈</td><td>${plain(total || 0)}</td></tr></tbody></table>`;
      if (!many && Math.abs(L.reduce((a, x) => a + x[1], 0) - (total || 0)) >= 1) h += `<div class="note">남은 돈에는 시장 · 라이벌처럼 위에 없는 몫도 들어 있어요.</div>`;
    }
  }
  const C = compare(S, rc, prev, type, name);
  if (C.length) h += `<div class="cmp">${C.map((c) => `<div>${esc(c)}</div>`).join("")}</div>`;
  const fx = FIX[name] || FIX[shown];
  if (fx && (type === "i" || type === "e")) h += `<div class="btns">${(fx(S) || []).map((b, i) => { const on = typeof b.on === "function" ? b.on() : !!b.on; return `<button type="button" class="${on ? "on" : ""}" aria-pressed="${on}" data-rcfix="${i}">${on ? "✓ " : ""}${esc(b.t)}</button>`; }).join("")}</div>`;
  if (E?.g === "loss" && (E.f || []).length) h += `<div class="ask">다음 달에는 어떻게 바꿀까요?</div><div class="btns">${E.f.map((b) => `<button type="button" data-rcgo="${esc(b.go)}">${esc(b.t)} ›</button>`).join("")}</div>`;
  return h;
}

function css() {
  if (document.getElementById("rccss")) return;
  const s = document.createElement("style"); s.id = "rccss";
  s.textContent = `.receipt .dl.rc-tap{cursor:pointer;min-height:32px;align-items:center;gap:6px;-webkit-tap-highlight-color:transparent}.receipt .rc-tap>span:first-child{flex:1;min-width:0}
.receipt .rc-tap::after{content:"›";opacity:.35;font-size:15px;width:9px;text-align:right;transition:transform .15s}.receipt .rc-tap.open::after{transform:rotate(90deg)}
.receipt .rc-tap.loss>span:first-child::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#d43c3c;margin-right:5px;vertical-align:middle}
.receipt .rc-why{background:#ece5cf;border-radius:8px;padding:8px 10px;margin:4px 0 6px;font-size:12.5px;line-height:1.55;word-break:keep-all}.receipt .rc-why p{margin:0}
.receipt .rc-why table{width:100%;border-collapse:collapse;margin:6px 0 0;font-size:12.5px}.receipt .rc-why td{padding:3px 0;border-bottom:1px dashed #b9ad8c;font-size:12.5px;color:#2a2418;text-align:left;line-height:1.4}.receipt .rc-why td.in{color:#1c7a45}.receipt .rc-why td.out{color:#b23a3a}.receipt .rc-why td+td{text-align:right!important;white-space:nowrap;padding-left:8px}.receipt .rc-why tr.sum td{font-weight:700;border-bottom:0}
.receipt .rc-why .note{font-size:12px;opacity:.7;margin-top:3px}.receipt .rc-why .cmp{margin-top:6px;font-weight:700}.receipt .rc-why .ask{margin-top:8px;font-weight:700}
.receipt .rc-why .btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.receipt .rc-why button{font:inherit;font-size:13px;min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid #a89a72;background:#fffaea;color:#2a2418;cursor:pointer}.receipt .rc-why button.on{background:#2a2418;color:#ffd25e;border-color:#2a2418}`;
  document.head.appendChild(s);
}

 
export function bind(el, o) {
  css();
  const { S, rc, prev, esc } = o, root = el.querySelector(".receipt"); if (!root) return;
  const rows = [...root.querySelectorAll("[data-rck]")];
  const parse = (r) => { const k = r.dataset.rck, i = k.indexOf(":"); return i < 0 ? [k, ""] : [k.slice(0, i), k.slice(i + 1)]; };
  const shut = () => { root.querySelector(".rc-why")?.remove(); rows.forEach((r) => { r.classList.remove("open"); r.setAttribute("aria-expanded", "false"); }); };
  const open = (r) => {
    const [type, name] = parse(r), box = document.createElement("div"); box.className = "rc-why";
    const draw = () => {
      box.innerHTML = panel(S, rc, prev, esc, type, name);
      box.querySelectorAll("[data-rcfix]").forEach((b) => b.onclick = () => { const list = (FIX[name] || FIX[SHOW[`${type}:${name}`]])(S); list[+b.dataset.rcfix]?.run(); o.save(); draw(); });
      box.querySelectorAll("[data-rcgo]").forEach((b) => b.onclick = () => o.onGo(b.dataset.rcgo));
    };
    draw(); r.after(box); r.classList.add("open"); r.setAttribute("aria-expanded", "true");
    box.scrollIntoView({ block: "nearest" });
  };
  for (const r of rows) {
    const [type, name] = parse(r);
    r.classList.add("rc-tap"); r.setAttribute("role", "button"); r.tabIndex = 0; r.setAttribute("aria-expanded", "false");
    if (entry([SHOW[`${type}:${name}`] || (type === "net" ? "투잡 순수익" : type === "cash" ? "잔고" : name), name])?.g === "loss") r.classList.add("loss");
    r.onclick = () => { const was = r.classList.contains("open"); shut(); if (!was) open(r); };
    r.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); r.click(); } };
  }
}

 
let timer = 0;
export function after(ready, alive, run) {
  clearInterval(timer);
  let ok = 0, n = 0;
  timer = setInterval(() => {
    if (!alive() || ++n > 2000) return clearInterval(timer);
    ok = ready() ? ok + 1 : 0;
    if (ok >= 2) { clearInterval(timer); run(); }
  }, 300);
}
