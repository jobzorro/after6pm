 
 
 
 
 
import * as D from "./defs.js";
export const on = (s) => !!D.MSHAPE_ON && (!s || (!s.over && !s.ended && s.t >= 3));  
export const MS = { max: 4, two: 84, hold: 2 };

 
const W = { kd_name: 92, sj_pick: 92, sj_obx: 92, tst: 90, g45: 86, f3: 86, kd_grow: 80, lv_crisis: 84, lv_ask: 82, hl_beat: 82, lv_hev: 82, sp_ev: 82, tx_la: 80, tx_corp: 80, mv_int: 78, al_boss: 78, lone: 76, saga: 74, be: 74, rejob_offer: 74, chb_ev: 74, bet: 72, m4: 72, q3: 71, ct_first: 70, al_bye: 70, tx_may: 68, l45: 64, c40: 60, fam_oppose: 60, pr_crisis: 66, pr_war: 66, pr_offer: 62, ab_bzoffer: 66, mk_ev: 56, jf: 50, kd_ev: 48, kd_x: 48, inv_ev: 44, co_seat: 44, pm: 42, timeb: 40, f4: 40, fam_x: 36, yc_ev: 34, guest: 30, co_ev: 32, lv_chat: 24, hl_chat: 24, talk_pick: 22, al_chat: 22, al_rum: 20, x_pe: 20, x_cross: 20, x_nick: 20, pl_tl: 12, pl_g: 12 };
 
const FREE = new Set(["lv_chat", "hl_chat", "al_chat", "talk_pick", "guest", "x_pe", "x_cross", "x_nick", "al_rum", "pl_tl", "pl_g", "ct_greet"]);
 
const TRY = new Set(["fam_x", "al_x", "al_ev", "cs_ev", "css_ev", "gs_ev", "abs_ev", "prs_ev", "c40", "jf", "kd_x", "kd_ev", "yc_ev", "wn_old", "tree_ev", "ab_rv", "pr_rv", "mv_x", "pr_mk"]);  
const WIN = new Set(["tst", "tx_may", "tx_la", "tx_corp", "sj_pick", "sj_obx", "pn_way", "lv_hev", "hl_beat", "lv_crisis", "lv_ask", "lv_gate", "sp_ev", "kd_name", "ms_q", "f3", "g45", "mv_int", "pr_lite", "cs_ag", "ct_first", "al_boss", "chb_ev", "sj_mgp", "bet", "saga", "lone", "car_ch"  , "full_ev", "pr_bedcall"  , "al_bye", "ct_meet"]);
const oc = (x) => (typeof x?.onChoose === "string" ? x.onChoose : "");
 
export const boxy = (x) => !!(x.kind === "year" || x.kind === "wedding" || x.kind === "meet" || x.kind === "arc" || x.kind === "perk" || x.warn || x.burn || x.cine || cineOf(x) || x.obImg || x.lvCut || x.perk || x.mentor || x.unl || x.mergeCine || x.rooms || x.tbl || x.letters || x.kidName || x.mgp || x.trRpg || x.cls || x.win   || x.once === "big" || WIN.has(oc(x)) || /_cls$/.test(oc(x)) || (x.choices || []).some((c) => c.mg || c.custom || c.wed) || (x.choices || []).length > 4);
const cineOf = (x) => D.TITLE_CINE?.[String(x.title || "").replace(/\{[^}]*\}/g, "")];  
 
const PRE = { ct_first: /^al_party$/, be: /^(al_party|ct_first|ct_greet)$/ };
export function weight(s, x) {
  const k = oc(x); let w;
  if (x.kind === "wedding") w = 100; else if (x.warn || x.burn) w = 98; else if (x.kind === "perk" || x.perk) w = 96; else if (x.mentor) w = 95; else if (x.unl || x.mergeCine) w = 93; else if (/_cls$/.test(k) || x.trRpg) w = 92;
  else if (x.cine || cineOf(x)) w = 88; else if (x.once === "big") w = 80; else if (x.kind === "meet" || x.kind === "arc") w = 64; else if (W[k]) w = W[k];
  else if ((x.choices?.length || 0) < 2) w = 10; else if (k) w = 46; else w = x.pace === "keep" ? 45 : 26;
  if (x._front) return 97;   if (x.q3) return x.q3.ph === "end" ? 81 : x.q3.ph === "mid" ? 75 : 73;   if (x.obImg || x.lvCut) w = Math.max(w, 66); if ((x.choices?.length || 0) < 2 && !boxy(x)) w = Math.min(w, 14);
  if (x.pace === "keep" && x._lt != null && s.t - x._lt >= 2) w += 6;  
  if (s.msb && s.msb === (k || x.kind || "")) w -= w < 84 ? 7 : 0;  
  return w;
}
const good = (e) => !e || !["hp", "mental", "cash", "perf", "boss", "family"].some((q) => e[q] < 0);
export function free(x) {
  if (!x || x.now || x.unl || x.warn || x.pace === "keep" && !FREE.has(oc(x)) || (x.choices?.length || 0) < 2) return false;
  if (oc(x)) return FREE.has(oc(x));
  return (!x.kind || x.kind === "event") && x.choices.some((c) => !c.check && !(c.cost > 0) && good(c.eff));  
}
const stay = (x) => x.now || x.unl || x.mergeCine || x.warn || x.burn || x.kind === "year" || oc(x) === "cl_gst";  
export function shape(s) {
  const Q = (s.sceneQ || []).filter(Boolean); if (!on(s) || !Q.length) return;
  for (const x of Q) delete x._note;
  const yr = Q.filter((x) => x.kind === "year"), L = Q.filter((x) => x.kind !== "year").map((x, i) => ({ x, i, w: weight(s, x) })).sort((a, b) => b.w - a.w || a.i - b.i);
  if (!L.length) return;
  const big = [L[0]]; if (L[1] && L[0].w >= MS.two && L[1].w >= MS.two) big.push(L[1]);
  const pre = PRE[oc(L[0].x)]; if (pre) for (const o of L) if (o.i < L[0].i && !big.includes(o) && pre.test(oc(o.x))) big.push(o);
  let rest = L.filter((o) => !big.includes(o));
  if (rest.length > MS.max) {  
    let over = rest.length - MS.max; const go = new Set();
    for (const o of rest.slice().reverse()) { if (!over) break; const x = o.x; if (stay(x) || !(x.pace === "soft" || x.pace === "keep" || (!oc(x) && free(x))) || (x._lt != null && s.t - x._lt >= MS.hold) || (x.when?.months || []).length) continue; go.add(o); over--; }
    if (go.size) { s.sceneLater = [...(s.sceneLater || []), ...[...go].map((o) => ({ ...o.x, _lt: o.x._lt ?? s.t }))]; rest = rest.filter((o) => !go.has(o)); }
  }
  s.msb = oc(big[0].x) || big[0].x.kind || "";
  s.sceneQ = [...big.sort((a, b) => a.i - b.i).map((o) => o.x), ...yr, ...rest.sort((a, b) => a.i - b.i)  .map((o) => Object.assign(o.x, { _note: 1 }))];
}

 
var X; X ??= { fresh: (s, x) => x, open: (s, x) => x, pass: () => true, choose: () => null, soft: () => false };
export function use(o) { X = { ...X, ...o }; }
export const box = (s) => (s?.inbox && Array.isArray(s.inbox.L) && s.inbox.t === s.t ? s.inbox : null);
export const left = (s) => (box(s)?.L || []).filter((n) => n.st === "open");  
export const must = (s) => left(s).filter((n) => !n.free);
export const due = (s) => !!D.MSHAPE_ON && !!s && !s.over && !s.ended && !s.pending && (s.sceneQ?.length ? !!s.sceneQ[0]._note : !!(box(s) && !box(s).shut && box(s).L.length));
 
export function take(s) {
  const q = (s.sceneQ || []).filter((x) => x._note); if (!q.length) return box(s);
  s.sceneQ = s.sceneQ.filter((x) => !x._note); const b = box(s) || (s.inbox = { t: s.t, L: [] }); delete b.shut;
  for (const x0 of q) { const x = X.fresh(s, x0); if (!x?.choices?.length) continue; const hold = s.pending, sc = X.open(s, x); const ok = X.pass(s, sc); s.pending = hold || null; if (!ok) continue; delete sc._note;
    b.L.push({ sc, st: "open", free: free(sc) || (TRY.has(oc(sc)) && sc.choices.length > 1 && !sc.now && !boxy(sc) && X.soft(s, sc)) ? 1 : 0 }); }
  return b;
}
export function recheck(s) { for (const n of left(s)) if (!X.fresh(s, n.sc)) n.st = "gone"; }  
export function pick(s, n, i) {
  const o = box(s)?.L[n]; if (!o || o.st !== "open" || s.pending) return null; s.pending = o.sc; const res = X.choose(s, i); s.pending = s.pending === o.sc ? null : s.pending;
  o.st = "done"; o.i = i; o.res = res ? { text: res.text || "", lines: (res.lines || []).slice(0, 8), ok: res.ok, check: res.check || "" } : null; if (res?.lvCut) o.cut = res.lvCut; recheck(s); return res;
}
export function toWin(s, n) { const o = box(s)?.L[n]; if (!o || o.st !== "open" || s.pending) return false; o.st = "win"; s.pending = o.sc; return true; }  
export function shut(s) { const b = box(s); if (!b || must(s).length) return false; b.shut = 1; b.L = b.L.filter((n) => n.st === "open"); if (!b.L.length) delete s.inbox; return true; }
export function reopen(s) { const b = box(s); if (!b?.L.length) return false; delete b.shut; recheck(s); return true; }
export function sweep(s) { const b = s.inbox; if (!b) return; if (!Array.isArray(b.L)) { delete s.inbox; return; } for (const n of b.L) if (n.st === "open") { if (n.free) { if (n.sc.id) (s.seen ||= {})[n.sc.id] = s.t; } else s.sceneQ = [...(s.sceneQ || []), { ...n.sc, _note: 1 }]; } delete s.inbox; }
