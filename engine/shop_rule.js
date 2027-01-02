 
 
 
 
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
export const RL = { from: 3, big: 0.3, up: 1.3, after: 24, gap: 6, minK: 2 };  
 
const on = () => D.RULE_ON;
const ev = (n, job, m, ok, x = {}) => ({ n, job, m, ok, ...x });
export const DEF = {
  pr_war: ev("가격 전쟁", "pr", (c) => c.onChoose === "pr_war", [0, 1, 2]),
  pr_offer: ev("권리금 제안", "pr", (c) => c.onChoose === "pr_offer", [1], { val: (s) => s._prOffer?.price || 0 }),
  pr_furn: ev("소파와 벽지", "pr", (c) => c.onChoose === "pr_furn", [0, 1, 2], { big: 0.6 }  ),
  pr_crisis: ev("성수기 사고", "pr", (c) => c.onChoose === "pr_crisis", [0, 1, 2]),
  pr_move: ev("오래된 자리", "pr", (c) => c.onChoose === "pr_move", [0]),
  ab_door: ev("체크인 대소동", "airbnb", (c) => c.tag === "에어씨앤씨" && c.title === "체크인 대소동", [0, 1]),
  uc_chain: ev("옆에 생긴 저가 체인", "ucafe", (c) => c.onChoose === "uc_chain", [0, 1]),
  uc_move: ev("단물 빠진 자리", "ucafe", (c) => c.onChoose === "uc_move", [0]),
  cw_bid: ev("재입찰", "carwash", (c) => c.onChoose === "sj_mgp" && c.mgp?.k === "carwash2", [0, 1]),
  ig_wave: ev("물이 들어올 때", "insta", (c) => c.onChoose === "ig_ev" && c.ev === "trend" && c.title === "물이 들어온다", [0, 1]),
  ig_trend: ev("남의 유행", "insta", (c) => c.onChoose === "ig_ev" && c.ev === "trend" && c.title !== "물이 들어온다", [0, 1]),
  wn_fin: ev("완결한 날", "webnovel", (c) => c.onChoose === "wn_fin", [0, 1], { open: (s) => { const W = s.webnovel?.works || [], x = W.at(-1); return !!x && W.length > 1 && W.slice(0, -1).every((y) => (y.peak || 0) < (x.peak || 0)) ? "제일 많이 읽힌 작품이라 이번엔 직접 정해요" : ""; } }),
  vb_good: ev("별 다섯 개 리뷰", "vibe", (c) => c.onChoose === "vb_voice" && c.vk?.k === "good", [0, 1, 2]),
};
const SHOP = new Set(["pr", "airbnb", "ucafe", "carwash"]);
export const word = (job) => (SHOP.has(job) ? "우리 가게 규칙" : "내 규칙");  
export const keyOf = (sc) => { if (!on() || !sc?.choices?.length || sc.who || sc.warn) return null; for (const k in DEF) if (DEF[k].m(sc)) return k; return null; };
const st = (s) => { const R = (s.rul ||= {}); R.n ||= {}; R.r ||= {}; R.q ||= {}; return R; };
const name = (t) => short(t).split(/:\s/)[0];  
const jo = (w, a, b) => { const c = String(w).charCodeAt(String(w).length - 1) - 0xac00; return c >= 0 && c < 11172 && c % 28 ? a : b; };  
const short = (t) => String(t || "").replace(/\{[^}]*\}/g, "").replace(/\s*\([^)]*\)/g, "").replace(/["“”]/g, "").trim();
export const ruleOf = (s, k) => s.rul?.r?.[k] || null;
export const list = (s, job) => Object.entries(s.rul?.r || {}).filter(([k]) => DEF[k]?.job === job).map(([k, r]) => ({ k, n: DEF[k].n, l: r.l, c: r.k || 0 }));
 
export function pick(s, sc, k, cost) {
  const r = ruleOf(s, k), d = DEF[k]; if (!r || sc._nofold) return { i: -1 };
  const c = sc.choices[r.i]; if (!c || c.lock) return { i: -1, ask: "오늘은 규칙대로 할 수 없어요" };
  if (d.val) { const v = d.val(s); if (r.v && v > r.v * RL.up) return { i: -1, ask: "전보다 훨씬 큰 값을 불렀어요" }; }
  const o = d.open?.(s, sc); if (o) return { i: -1, ask: o };
  const v = cost(r.i); if (v == null) return { i: -1, ask: "이번엔 직접 정해요" };
  if (v > 0 && v > Math.max(0, s.cash) * (d.big ?? RL.big)) return { i: -1, ask: "큰돈이 나가는 일이라 다시 물어요" };
  return { i: r.i };
}
 
export function note(s, sc, i, folded) {
  const k = keyOf(sc); if (!k) return []; const R = st(s), d = DEF[k], r = R.r[k], v = d.val ? d.val(s) : 0;
  if (r && v) r.v = Math.max(r.v || 0, v);
  if (folded) { if (r) r.k = (r.k || 0) + 1; return []; }
  R.n[k] = Math.min(99, (R.n[k] || 0) + 1); if (!d.ok.includes(i)) return [];
  if (r ? !(sc._nofold && r.i !== i) : R.n[k] < RL.from) return [];  
  const l = name(sc.choices[i].t); R.r[k] = { i, l, t: s.t, k: 0, ...(v ? { v } : {}) };
  return [`${word(d.job)}: ${d.n} · ${l}`];
}
 
export function hint(s, sc) {
  const k = keyOf(sc); if (!k) return ""; const d = DEF[k], r = ruleOf(s, k), w = word(d.job);
  const L = d.ok.filter((i) => sc.choices[i]), all = sc.choices.every((c, i) => L.includes(i) || c.mgRep != null);
  const who = all ? "이번에 고르는 답" : L.map((i) => `'${name(sc.choices[i].t)}'`).join(" · ") + (L.length > 1 ? " 가운데 고르면 그 답" : `${jo(name(sc.choices[L[0]]?.t), "을", "를")} 고르면 그 답`);
  if (r) return sc._nofold ? (L.length > 1 ? `${who}이 새 규칙이 돼요.` : `이번만 다르게 골라도 돼요. ${w}은 '${r.l}' 그대로예요.`) : `${w}은 '${r.l}'${jo(r.l, "이에요", "예요")}. ${sc.rAsk || "이번엔 직접 정해요"}.`;
  if ((s.rul?.n?.[k] || 0) + 1 < RL.from) return "";
  if (!L.length) return "";
  return `벌써 ${s.rul.n[k] + 1}번째. ${who}이 ${w}이 되고, 다음부터는 영수증에 한 줄로 지나가요.`;
}
export function drop(s, k) { const R = s.rul; if (!R?.r?.[k]) return false; delete R.r[k]; return true; }  
export function leave(s, job) { const R = s.rul; if (!R) return; for (const k in DEF) if (DEF[k].job === job) { delete R.n?.[k]; delete R.r?.[k]; } }  
 
export function month(s, scenes) {
  if (!on() || !s.rul?.r || s.over || s.ended) return; const R = st(s), T = GEN.SHOP_RULE || {};
  if (R.qT != null && s.t - R.qT < RL.gap) return; if ([...(s.sceneQ || []), ...(s.sceneLater || []), ...scenes].some((x) => x?.onChoose === "sj_rule")) return;
  for (const [k, r] of Object.entries(R.r).sort((a, b) => a[1].t - b[1].t)) {
    const d = DEF[k], x = T[k]?.[r.i]; if (!d || !x || R.q[k + r.i] != null || s.t - r.t < RL.after || (r.k || 0) < RL.minK || !s.sj?.active?.includes(d.job) || !live(s, k, r.i, scenes)) continue;
    R.qT = s.t; scenes.push({ kind: "event", tag: D.SIDEJOBS[d.job]?.n || "", title: x.title, text: x.text, onChoose: "sj_rule", rk: k, ri: r.i, best: [], choices: x.choices.map((c) => ({ t: c.t, text: c.text, eff: c.eff || {} })) }); return;
  }
}
 
const live = (s, k, i, scenes) => {
  if (k === "pr_move") return !!s.pr?.rooms?.some((x) => x.status === "open" && (x.months || 0) >= 24);  
  if (k === "uc_move") return !!s.uc?.stores?.some((x) => (x.months || 0) >= 24);
  if (k.startsWith("pr_")) return !!s.pr?.rooms?.some((x) => x.status === "open");
  if (k === "ab_door") return !!s.ab?.units?.length && !s.ab.cohost;
  if (k.startsWith("uc_")) return !!s.uc?.stores?.length;
  if (k === "cw_bid") return !!s.carwash?.corps?.length;
  if (k === "wn_fin") return !!s.webnovel?.works?.length && !scenes.some((x) => /완결/.test(x?.title || ""));
  if (k === "vb_good") return !!s.vibe?.apps?.some((a) => a.st === "live" && a.users > 0);
  if (k.startsWith("ig_")) return (s.ins?.f || 0) >= (k === "ig_trend" && i === 1 ? 5000 : 1000);
  return true;
};
export function choose(s, i, sc) {
  const R = st(s), d = DEF[sc?.rk]; if (!d) return []; R.q[sc.rk + sc.ri] = s.t; const w = word(d.job), r = R.r[sc.rk];
  if (i === 0 || !r) return r ? [`${w} 그대로: ${r.l}`] : [];
  drop(s, sc.rk); return [`${w}에서 '${d.n}'${jo(d.n, "을", "를")} 지웠다`];
}
