 
 
 
 
 
 
import * as P5 from "./jobs/pioneer5.js";  
import * as F4 from "./fun4.js";
import * as D from "./defs.js";
import { ORDERS } from "./order_data.js";
import { cur as qrCur } from "./qrule.js";  
const OL = (s, job) => (job === "pioneer" && P5.altTx(s, "order")) || ORDERS[job];  
export const OR = { gap: 2, p: 0.92, from: 3, year: 12, rate: [0.05, 0.08], min: 3, max: 60, known: 2, need: 12 };
if (typeof process !== "undefined" && process.env?.ORDP) { try { Object.assign(OR, JSON.parse(process.env.ORDP)); } catch (e) {} }  
export const LABEL = "특별 주문";
const X = { pi: () => 1, jobOf: () => null, can: () => null, ap: (s, id) => D.ACTIONS[id]?.ap || 0, jo: (w, a) => w + a, pay: () => {}, won: (v) => `${v}만` };
export function use(o) { Object.assign(X, o); }
export const on = () => !!D.ORDER_ON;
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const HB = (s) => { const h = (s.hab ||= { n: {}, t: s.t, m: [], p: {} }); if (h.t !== s.t) { h.t = s.t; h.m = []; } return h; };

 
export function note(s, id, arg, cost) {
  if (!on() || !s) return; const h = HB(s); h.n[id] = (h.n[id] || 0) + 1; { const c = Math.round(cost || 0); if (c > 0) (h.c ||= {})[id] = c; else if (h.c?.[id]) delete h.c[id]; }  
  if (h.m.length < 40) h.m.push(arg === undefined || arg === null ? [id] : typeof arg === "object" ? [id, null, 1] : [id, arg]);  
}
const done = (s, ids) => (s.hab?.t === s.t ? s.hab.m : []).filter((x) => ids.includes(x[0])).length;

 
export function parse(c) { const m = /^(men|hp|star|sat)(\d+)$/.exec(c); if (m) return { k: m[1], v: m[1] === "star" ? +m[2] / 10 : +m[2] }; const [a, n] = c.split("*"); return { k: "act", ids: a.split("|"), n: +n || 1 }; }
const roomStar = (s) => { const L = (s.pr?.rooms || []).filter((x) => x.status === "open"); return L.length ? Math.max(...L.map((x) => x.rating || 0)) : 0; };
const nowOf = (s, c) => (c.k === "men" ? Math.round(s.mental) : c.k === "hp" ? Math.round(s.hp) : c.k === "star" ? Math.round(roomStar(s) * 10) / 10 : c.k === "sat" ? Math.round(s.club?.sat || 0) : c.ids[0] === "cl_host" ? Math.max(done(s, c.ids), Math.min(4, (s.club?.run || 0) + (s.club?.sub ? 2 : 0)))   : done(s, c.ids));
const NM = { by_cs: "이달 마감의 문의 답하기", by_book: "이달 마감의 정산 대조", in_post: "게시물 올리기", in_engage: "댓글함 정리", pn_log: "기록 남기기", pn_practice: "연습하기", pn_study: "연구하기" };
export const nameOf = (id) => NM[id] || String(D.ACTIONS[id]?.n || id).replace(/\(.*$/, "").replace(/^이번 주 /, "");
const names = (c) => [...new Set(c.ids.map((id) => nameOf(id)))].join(" 또는 ");
export function condText(c) { return c.k === "men" ? `달을 마칠 때 멘탈 ${c.v} 이상` : c.k === "hp" ? `달을 마칠 때 스태미너 ${c.v} 이상` : c.k === "star" ? `별점 ${c.v.toFixed(1)} 이상인 방이 있으면` : c.k === "sat" ? `달을 마칠 때 회원 만족 ${c.v} 이상` : `이번 달 ${names(c)} ${c.n}번`; }
export const met = (s, c) => nowOf(s, c) >= (c.k === "act" ? c.n : c.v);

 
export function cur(s, job) {
  const o = on() && s.ord?.[job]; if (!o || o.t !== s.t || o.no || o.i == null) return null; const L = OL(s, job)?.[o.i]; if (!L) return null;
  const c = parse(L[2]); return { job, title: L[0], text: L[1], cond: condText(c), now: nowOf(s, c), need: c.k === "act" ? c.n : c.v, act: c.k === "act", ok: met(s, c), on: !!o.on, rw: o.rw };
}
export const wants = (s, job) => { const o = on() && s.ord?.[job]; if (!o || o.t !== s.t || o.no || !o.on || o.i == null) return []; const L = OL(s, job)?.[o.i], c = L && parse(L[2]); return c?.k === "act" && !met(s, c) ? c.ids : []; };  
export function take(s, job, yes = true) { const o = s.ord?.[job]; if (!o || o.t !== s.t || o.on) return false; if (yes) o.on = 1; else o.no = 1; return true; }

 
function pool(s, job, o) {
  const H = s.hab?.n || {}, used = new Set((o.u || []).filter((x) => s.t - x[1] < OR.year).map((x) => x[0]));
  return (OL(s, job) || []).map((L, i) => ({ i, c: parse(L[2]) })).filter(({ i, c }) => !used.has(i) && (c.k !== "act" || c.ids.some((id) => (H[id] || 0) >= OR.known && able(s, id))) && (c.k !== "star" || roomStar(s) > 0) && (c.k !== "sat" || s.club?.kind)).map((x) => x.i);
}
const resting = (s, job) => (job === "pr" ? !(s.pr?.rooms || []).some((x) => x.status === "open") : job === "airbnb" ? !(s.ab?.units || []).length : job === "ucafe" ? !(s.uc?.stores || []).length : job === "chicken" ? !(s.chicken?.stores || []).length : job === "club" ? !s.club?.kind : false);
 
export function snap(s) { if (!on() || !s.ord) return; for (const job of Object.keys(s.ord)) { const o = s.ord[job]; if (o && o.t === s.t && o.on && OL(s, job)?.[o.i]) o.m = met(s, parse(OL(s, job)[o.i][2])) ? 1 : 0; } }
const board = (s, job, v) => { const J = { buying: s.buying, carwash: s.carwash, tarot: s.tarot, webnovel: s.webnovel, vibe: s.vibe }[job], h = J?.hist; if (h?.length && typeof h.at(-1) === "number") { h[h.length - 1] += v; if (typeof J.last?.profit === "number") J.last.profit += v; if (job === "buying") J.cum = (J.cum || 0) + v; } };  
 
export function month(s, notes) {
  if (!on()) return 0; const act = s.sj?.active || [], P = X.pi(s), N = s.mk?.nj || {}; let sum = 0; s.ord ||= {};
  for (const job of act) {
    if (!ORDERS[job]) continue; const o = (s.ord[job] ||= { u: [], s: s.t   }); o.a = o.a == null ? N[job] || 0 : o.a * 0.7 + (N[job] || 0) * 0.3;
    if (o.t === s.t && o.i != null && o.on) {
      const L = OL(s, job)[o.i];
      if (o.m ?? met(s, parse(L[2]))) { X.pay(s, LABEL, o.rw); if (s.mk?.nj?.[job] != null) s.mk.nj[job] += o.rw; board(s, job, o.rw); sum += o.rw; s.ord.n = (s.ord.n || 0) + 1; notes.push(`특별 주문 「${L[0]}」 해냈어요. +${X.won(o.rw)}`); }
      else notes.push(`특별 주문 ${X.jo(`「${L[0]}」`, "은", "는")} 이번엔 못 맞췄어요. 괜찮아요, 부탁은 또 와요.`);
    }
  }
   
  if (s.hab?.t === s.t && s.hab.m.length) { const by = {}; for (const x of s.hab.m) { const j = X.jobOf(x[0]); if (j && !x[2]) (by[j] ||= []).push(x.slice(0, 2)); } for (const j in by) s.hab.p[j] = by[j]; }
  return sum;
}
 
const CHK = /^(pr_reply|ab_reply|by_book|ps_meet|by_cs|by_quote|by_order|tu_trial|tu_find|tu_class|tu_report|cw_gear|cw_wash|wn_write|wn_plot|wn_reader|tr_read)$/, PRE = { by_order: "by_quote" };
const able = (s, id) => !CHK.test(id) || !X.can(s, id) || (PRE[id] && !X.can(s, PRE[id]));
 
export function fresh(s, notes) {
  if (!on() || qrCur(s)) return; const act = s.sj?.active || [], P = X.pi(s); s.ord ||= {};
  for (const job of act) {
    const o = s.ord[job]; if (!o || resting(s, job) || (F4.mine(s, job) && F4.F4.sit.includes(s.cal))  ) continue; const t0 = s.sj?.rp?.[job]?.t0 ?? o.s  ; if (t0 == null || s.t - t0 < OR.from) continue;
    if (o.t != null && s.t - o.t < OR.gap) continue; const sd = `${s.seed}:${s.ng?.n || 1}:od:${job}:${s.t - 1}`; if (h01(sd) >= OR.p) continue;
    const L = pool(s, job, o); if (!L.length) continue; const i = L[Math.floor(h01(sd + "i") * L.length)], rt = OR.rate[0] + (OR.rate[1] - OR.rate[0]) * h01(sd + "r");
    notes.push(`${D.SIDEJOBS[job]?.n || "투잡"}에 특별 주문이 들어왔어요: ${OL(s, job)[i][0]}`); o.i = i; o.t = s.t; o.on = 0; delete o.no; delete o.m; o.rw = Math.round(Math.min(OR.max * P, Math.max(OR.min * P, (o.a || 0) * rt))); o.u = [...(o.u || []).filter((x) => s.t - x[1] < OR.year), [i, s.t]];
  }
}

 
const NOHAB = /^(pr_promo|pr_search|pr_visit|pr_landlord|pr_setup|pr_course|pr_teach|ab_search|ab_team|ab_ask|uc_search|cs_focus|cs_seminar|cs_lecture|cs_vod|cs_c2up|in_gong|in_shoot|wn_new|wn_contest|ch_prep|ch_survey|cl_open|cl_close|cl_fee|cl_sub|cw_scout|cw_deal|cw_hire|cw_gate|cw_bid|cw_van|cw_buy|cw_pack|cw_price|cw_rx|by_pick|by_fund|by_ad|by_hire|by_up|by_buy|by_smug|by_gate|ps_hire|ps_gate|ps_branch|ps_kit|ps_drop|pn_find|pn_make|pn_fee|pn_invest|pn_open2|pn_make2|pn_close2|pn_role|pn_pay|.*_(agent|mgr|cohost))$/;
export function habit(s, job) {
  if (!on() || !s.hab?.p?.[job] || resting(s, job)) return null; const L = s.hab.p[job].filter((x) => (s.hab.n[x[0]] || 0) >= OR.need && !NOHAB.test(x[0]) && !(x[0] === "cs_work" && D.CSDESK_ON)   && D.ACTIONS[x[0]]?.ap > 0);
  if (L.length < 2) return null; const did = (s.hab.t === s.t ? s.hab.m : []).filter((x) => X.jobOf(x[0]) === job).map((x) => x[0]), left = []; const c = {}; for (const id of did) c[id] = (c[id] || 0) + 1;
  for (const x of L) { if (c[x[0]] > 0) c[x[0]]--; else left.push(x); }  
  if (!left.length) return null; const g = {}; for (const x of left) g[x[0]] = (g[x[0]] || 0) + 1;
  return { list: left, ap: left.reduce((a, x) => a + X.ap(s, x[0]), 0), cost: left.reduce((a, x) => a + (s.hab.c?.[x[0]] || 0), 0), names: Object.entries(g).map(([id, n]) => `${nameOf(id)}${n > 1 ? ` ×${n}` : ""}`) };
}
