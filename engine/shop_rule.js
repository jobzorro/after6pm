// 12-25 우리 가게 규칙: 한 판에 대여섯 번 넘게 똑같이 묻던 투잡 사건 열세 가지. 세 번째에 고른 답이 규칙이 되고, 그 뒤로는 달 마감에 규칙대로 한 줄로 지나간다(core.js foldEvents).
//   규칙을 정한 지 두 해쯤 지나면 '그 규칙 때문에 생긴 일'이 한 번 온다(글 data/shop_rule.json → GEN.SHOP_RULE). 거기서 그대로 가거나 규칙을 푼다. 투잡 화면 맨 아래 카드에서도 풀 수 있다(web/shop_rule_ui.js).
// 스위치 D.RULE_ON. 끄기: 봇 RULE=0 · 주소 -ruleoff
// 저장 s.rul = { n:{열쇠: 고른 횟수}, r:{열쇠: {i 보기, l 짧은 이름, t 정한 달, k 한 줄로 넘긴 횟수, v 권리금 제안 가운데 제일 컸던 값}}, q:{열쇠+보기: 뒷이야기를 본 달}, qT 마지막 뒷이야기 달 }
import * as D from "./defs.js";
import * as GEN from "../gen/data.js";
export const RL = { from: 3, big: 0.3, up: 1.3, after: 24, gap: 6, minK: 2 }; // 세 번째부터 · 통장의 3할 넘는 돈이면 다시 묻는다 · 제안이 전보다 3할 넘게 오르면 다시 묻는다 · 뒷이야기는 24달 뒤, 서로 6달 띄우고, 한 줄로 두 번은 넘긴 뒤
// ok: 규칙이 될 수 있는 보기(팔기·옮기기·갈아타기처럼 되돌릴 수 없는 답은 뺀다). open(s, sc, r): 규칙이 있어도 장면을 여는 때
const on = () => D.RULE_ON;
const ev = (n, job, m, ok, x = {}) => ({ n, job, m, ok, ...x });
export const DEF = {
  pr_war: ev("가격 전쟁", "pr", (c) => c.onChoose === "pr_war", [0, 1, 2]),
  pr_offer: ev("권리금 제안", "pr", (c) => c.onChoose === "pr_offer", [1], { val: (s) => s._prOffer?.price || 0 }),
  pr_furn: ev("소파와 벽지", "pr", (c) => c.onChoose === "pr_furn", [0, 1, 2]),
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
export const word = (job) => (SHOP.has(job) ? "우리 가게 규칙" : "내 규칙"); // 계정·작품·앱은 가게가 아니다
export const keyOf = (sc) => { if (!on() || !sc?.choices?.length || sc.who || sc.warn) return null; for (const k in DEF) if (DEF[k].m(sc)) return k; return null; };
const st = (s) => { const R = (s.rul ||= {}); R.n ||= {}; R.r ||= {}; R.q ||= {}; return R; };
const name = (t) => short(t).split(/:\s/)[0]; // 규칙 이름: "살짝 비튼다: 포맷을 사진으로"처럼 달마다 바뀌는 뒷말은 뺀다
const jo = (w, a, b) => { const c = String(w).charCodeAt(String(w).length - 1) - 0xac00; return c >= 0 && c < 11172 && c % 28 ? a : b; }; // 따옴표 안 낱말에 맞춘 조사만 돌려준다
const short = (t) => String(t || "").replace(/\{[^}]*\}/g, "").replace(/\s*\([^)]*\)/g, "").replace(/["“”]/g, "").trim();
export const ruleOf = (s, k) => s.rul?.r?.[k] || null;
export const list = (s, job) => Object.entries(s.rul?.r || {}).filter(([k]) => DEF[k]?.job === job).map(([k, r]) => ({ k, n: DEF[k].n, l: r.l, c: r.k || 0 }));
// 달 마감: 규칙대로 넘길 보기 번호. 장면을 열어야 하면 { ask: 까닭 }. cost(i) = 그 보기를 골랐을 때 나갈 돈(core.js foldTry, 못 재면 null)
export function pick(s, sc, k, cost) {
  const r = ruleOf(s, k), d = DEF[k]; if (!r || sc._nofold) return { i: -1 };
  const c = sc.choices[r.i]; if (!c || c.lock) return { i: -1, ask: "오늘은 규칙대로 할 수 없어요" };
  if (d.val) { const v = d.val(s); if (r.v && v > r.v * RL.up) return { i: -1, ask: "전보다 훨씬 큰 값을 불렀어요" }; }
  const o = d.open?.(s, sc); if (o) return { i: -1, ask: o };
  const v = cost(r.i); if (v == null) return { i: -1, ask: "이번엔 직접 정해요" };
  if (v > 0 && v > Math.max(0, s.cash) * RL.big) return { i: -1, ask: "큰돈이 나가는 일이라 다시 물어요" };
  return { i: r.i };
}
// 고른 뒤(core.js choose). i 는 원래 보기 번호. 돌려주는 줄은 결과 창에 붙는다
export function note(s, sc, i, folded) {
  const k = keyOf(sc); if (!k) return []; const R = st(s), d = DEF[k], r = R.r[k], v = d.val ? d.val(s) : 0;
  if (r && v) r.v = Math.max(r.v || 0, v);
  if (folded) { if (r) r.k = (r.k || 0) + 1; return []; }
  R.n[k] = Math.min(99, (R.n[k] || 0) + 1); if (!d.ok.includes(i)) return [];
  if (r ? !(sc._nofold && r.i !== i) : R.n[k] < RL.from) return []; // 규칙이 있는데 까닭이 있어 물은 것이면 규칙은 그대로. 영수증에서 되돌린 것이면 새 답이 규칙이 된다
  const l = name(sc.choices[i].t); R.r[k] = { i, l, t: s.t, k: 0, ...(v ? { v } : {}) };
  return [`${word(d.job)}: ${d.n} · ${l}`];
}
// 장면에 붙는 한 줄(화면이 보기 위에 그린다)
export function hint(s, sc) {
  const k = keyOf(sc); if (!k) return ""; const d = DEF[k], r = ruleOf(s, k), w = word(d.job);
  const L = d.ok.filter((i) => sc.choices[i]), all = sc.choices.every((c, i) => L.includes(i) || c.mgRep != null);
  const who = all ? "이번에 고르는 답" : L.map((i) => `'${name(sc.choices[i].t)}'`).join(" · ") + (L.length > 1 ? " 가운데 고르면 그 답" : `${jo(name(sc.choices[L[0]]?.t), "을", "를")} 고르면 그 답`);
  if (r) return sc._nofold ? (L.length > 1 ? `${who}이 새 규칙이 돼요.` : `이번만 다르게 골라도 돼요. ${w}은 '${r.l}' 그대로예요.`) : `${w}은 '${r.l}'${jo(r.l, "이에요", "예요")}. ${sc.rAsk || "이번엔 직접 정해요"}.`;
  if ((s.rul?.n?.[k] || 0) + 1 < RL.from) return "";
  if (!L.length) return "";
  return `벌써 ${s.rul.n[k] + 1}번째. ${who}이 ${w}이 되고, 다음부터는 영수증에 한 줄로 지나가요.`;
}
export function drop(s, k) { const R = s.rul; if (!R?.r?.[k]) return false; delete R.r[k]; return true; } // 다시 정하기: 다음에 그 일이 오면 새로 고른다
export function leave(s, job) { const R = s.rul; if (!R) return; for (const k in DEF) if (DEF[k].job === job) { delete R.n?.[k]; delete R.r?.[k]; } } // 투잡을 접으면 규칙도 지운다(다시 시작하면 처음부터). 본 뒷이야기 q 는 둔다
// 달마다: 규칙을 정한 지 두 해 → 그 규칙 때문에 생긴 일(보기마다 한 번)
export function month(s, scenes) {
  if (!on() || !s.rul?.r || s.over || s.ended) return; const R = st(s), T = GEN.SHOP_RULE || {};
  if (R.qT != null && s.t - R.qT < RL.gap) return; if ([...(s.sceneQ || []), ...(s.sceneLater || []), ...scenes].some((x) => x?.onChoose === "sj_rule")) return;
  for (const [k, r] of Object.entries(R.r).sort((a, b) => a[1].t - b[1].t)) {
    const d = DEF[k], x = T[k]?.[r.i]; if (!d || !x || R.q[k + r.i] != null || s.t - r.t < RL.after || (r.k || 0) < RL.minK || !s.sj?.active?.includes(d.job) || !live(s, k, r.i, scenes)) continue;
    R.qT = s.t; scenes.push({ kind: "event", tag: D.SIDEJOBS[d.job]?.n || "", title: x.title, text: x.text, onChoose: "sj_rule", rk: k, ri: r.i, best: [], choices: x.choices.map((c) => ({ t: c.t, text: c.text, eff: c.eff || {} })) }); return;
  }
}
// 뒷이야기를 띄워도 되는 때: 대상(문 연 지점·숙소·매장·계약·앱)이 남아 있고, 숙소는 밤 전화를 내가 받고, 웹소설은 완결하는 달이 아닐 때
const live = (s, k, i, scenes) => {
  if (k === "pr_move") return !!s.pr?.rooms?.some((x) => x.status === "open" && (x.months || 0) >= 24); // 오래 있은 자리 이야기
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
