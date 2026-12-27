 
 
import * as ORD from "./engine/order.js";
import { on as f4on } from "./engine/fun4.js";  
const CSS = `.a6od{border-color:var(--gold)!important}.a6od .h{display:flex;align-items:center;gap:8px}.a6od .h b{font-size:15px}.a6od .h small{color:var(--muted);font-size:12px}.a6od .rw{margin-left:auto;color:var(--gold);font-weight:800;white-space:nowrap}
.a6od p{margin:7px 0 9px;font-size:14px;line-height:1.55;word-break:keep-all}.a6od .cd{display:flex;align-items:center;gap:8px;font-size:14px;padding:8px 10px;border-radius:10px;background:var(--panel2)}.a6od .cd b{margin-left:auto;white-space:nowrap}.a6od .cd.ok{color:var(--green)}
.a6od .bt{display:flex;gap:8px;margin-top:10px}.a6od .bt .btn{flex:1;min-height:44px}
.a6hb{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;padding:8px 12px;margin:0 0 10px;border-radius:13px;border:1px solid var(--line);background:var(--panel);color:var(--fg);font:inherit;text-align:left}.a6hb b{white-space:nowrap}.a6hb span{flex:1;font-size:12px;color:var(--muted);line-height:1.4;word-break:keep-all}.a6hb em small{display:block;font-size:12px;font-weight:600;color:var(--muted)}.a6hb em{text-align:right;font-style:normal;color:var(--gold);font-weight:800;white-space:nowrap}.a6hb:disabled{opacity:.5}`;
let put = false;
const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
const active = (S, job) => ORD.on() && !!S.sj?.active?.includes(job);
export function head(c, job) {
  const { S, esc, won } = c; if (!active(S, job)) return ""; css(); const o = ORD.cur(S, job), H = job === "ucafe"   || (f4on() && (job === "tutoring" || job === "chicken") && S.age >= 35)   ? null : ORD.habit(S, job);
  const od = o ? `<div class="card a6od"><div class="h"><b>${esc(o.title)}</b><small>이번 달 특별 주문</small><span class="rw">+${won(o.rw)}</span></div><p>${esc(o.text)}</p><div class="cd${o.ok ? " ok" : ""}"><span>${o.ok ? "✓ " : ""}${esc(o.cond)}</span><b>${o.now}/${o.need}</b></div>${o.on ? `<div class="tiny muted" style="margin-top:7px">${o.ok ? "이대로 달을 넘기면 돈이 들어와요." : "못 맞춰도 괜찮아요. 잃는 것은 없어요."}</div>` : `<div class="bt"><button class="btn gold" data-odt="1">받을게요</button><button class="btn" data-odt="0">이번엔 쉴게요</button></div>`}</div>` : "";
  const hb = H ? `<button class="a6hb" data-odh="1"${S.ap >= 1 ? "" : " disabled"}><b>늘 하던 대로</b><span>${esc(H.names.join(" · "))}</span><em>⚡${H.ap}${H.cost > 0 ? `<small>약 ${won(H.cost)}</small>` : ""}</em></button>` : "";
  return od + hb;
}
 
export function runList(c, list, done) {
  const { S, E } = c, n = {}, sum = [], st = {}; let cnt = 0, last = null, stop = "";
  for (const [id, arg0] of list) {
    if (done?.()) break;
    if (S.pending) { stop = "장면이 생겨서 여기서 멈췄어요"; break; } const arg = arg0 ?? undefined;
    if (E.canAct(S, id, arg)) continue; if (c.ask(id, arg)) continue;
    const ml = c.mgAuto(id, arg) || [], r = c.act(id, arg); if (!r?.ok) { S.mgBoost = 0; continue; }
    cnt++; last = r; n[id] = (n[id] || 0) + 1; for (const [k, v] of Object.entries(r.statUp || {})) st[k] = (st[k] || 0) + v; sum.push(...ml, ...(r.lines || []).filter((l) => !/^(역량 ↑|스태미너 −)/.test(String(l)))); if (r.desk || r.open) { stop = ""; break; }
  }
  const D = c.D, uniq = [...new Set(sum.map(String))], did = Object.entries(n).map(([id, k]) => `${ORD.nameOf(id)}${k > 1 ? ` ×${k}` : ""}`).join(" · ");
  const up = Object.entries(st).filter(([, v]) => v >= 0.1).map(([k, v]) => `${D.STATS[k]} +${v.toFixed(1)}`).join(" · ");
  return { cnt, last, n, did, uniq, up, stop };
}
export function run(c, job) {  
  const H = ORD.habit(c.S, job); if (!H) return null; const { cnt, last, did, uniq, up, stop } = runList(c, H.list);
  if (!cnt) return { cnt, msg: "지금은 할 수 있는 일이 없어요" };
  return { cnt, last, lines: [did, ...uniq.slice(0, 5), ...(up ? [`역량 ↑ ${up}`] : []), ...(stop ? [stop] : [])], msg: "늘 하던 대로 했다. 몸이 먼저 알고 움직였다." };
}
export function bind(c, job) {
  if (typeof document === "undefined" || !active(c.S, job)) return;
  document.querySelectorAll("#app [data-odt]").forEach((b) => (b.onclick = () => { const yes = b.dataset.odt === "1"; if (ORD.take(c.S, job, yes)) { if (yes) c.toast([], "받았다. 답장이 1초 만에 왔다. \"감사합니다!!\""); c.save(); c.render(); } }));
  document.querySelectorAll("#app [data-odh]").forEach((b) => (b.onclick = () => { if (c.S.pending) return c.show(); const r = run(c, job); if (!r) return; if (!r.cnt) return c.toast([], r.msg); c.after({ ...r.last, lines: r.lines, msg: r.msg }); }));
}
 
export function demo(S, job, acts) { const o = (S.ord ||= {}); o[job] = { u: [], s: 0, i: 0, t: S.t, on: 0, rw: 8, a: 120 }; S.hab = { n: Object.fromEntries(acts.map((a) => [a, 20])), t: S.t, m: [], p: { [job]: acts.map((a) => [a]) } }; }
