// 12-23 고른 갈래에만 나오는 장면 + 점수를 찍은 달 손님 한마디(대표 "개선사항도 개선대로", 스킬 트리가 있는 투잡 공통).
//   글은 data/tree_ev/<투잡>.json → tools/build.py → gen/data.js TREE_EV. 투잡 엔진은 트리 상태(st)만 갖고 있으면 된다.
//   꼴: { "tag": 장면 꼬리표, "bg": 배경, "lab": 가계부 이름(번 돈), "labOut": 쓴 돈 이름(없으면 lab), "dirs": { "<갈래>": { "ev": [장면…], "say": ["손님 한마디"…] } }, "any": { "ev": [], "say": [] } }
//   장면: { id, title, text, up?(1 = 직함이 오른 뒤에만), bg?, choices: [{ t, text, eff?, cash?(만원, 물가를 곱함), pt?(스킬 점수 +N), check?, ok?, ng? }] }
//   때: 갈래를 고른 뒤 first 달부터 gap 달 사이로 하나씩. 한 장면은 한 판에 한 번. 한 달에 한 장면. 12월과 큰 장면이 있는 달은 비킨다.
//   난수: 판 씨앗 해시만 쓴다. 저장: 트리 상태 안 ev { id: 달 } · en 다음 달 · sq 지난달 쓴 점수 · xp 장면에서 받은 점수(tree.js latePts 가 더한다)
//   스위치: 봇 TREEV=0 · 주소 -treevoff
import * as GEN from "../gen/data.js";
import * as IG from "./insta.js";
import * as CS from "./cs.js";
import * as VB from "./jobs/vibe.js";
import * as WN from "./jobs/webnovel.js";
import * as TR from "./jobs/tarot.js";
import * as CKT from "./ck_tree.js";
import * as BT from "./by_tree.js";
import { won } from "./core.js";
import { hashStr } from "./rng.js"; import { F4NODE_ON } from "./defs.js";
export const TE = { first: [5, 9], gap: [17, 26], to: 49.4 };
export const ON = !((typeof process !== "undefined" && process.env?.TREEV === "0") || (typeof location !== "undefined" && /-treevoff/i.test(location.hash || "")));
// 투잡마다 트리 상태를 읽는 자리(꺼진 트리는 null)
const ST = {
  insta: (s) => (IG.treeOn(s) ? s.ins.rpg.tr : null), cs: (s) => (CS.rpgLive(s) ? s.cs?.rpg?.tr : null), vibe: (s) => (VB.treeOn(s) ? s.vibe.rpg.tr : null),
  webnovel: (s) => (WN.treeOn(s) ? s.webnovel.rpg.tr : null), tarot: (s) => (TR.treeOn(s) ? s.tarot.rpg.tr : null),
  chicken: (s) => (CKT.ON ? s.chicken?.tr : null), buying: (s) => (BT.ON ? s.buying?.tr : null),
};
// 12-23 QA: 가게 문을 다 닫았거나 직원이 없는 달에는 그 일의 장면을 안 낸다(다시 열면 이어서 온다)
const LIVE = { chicken: (s) => (s.chicken?.stores || []).length > 0, webnovel: (s) => !!s.webnovel?.work, buying: (s, st) => st.c1.d !== "team" || (s.buying?.mode || 0) >= 3 || (s.buying?.staff || 0) >= 1 };
export const stOf = (s, k) => { try { return ST[k]?.(s) || null; } catch (e) { return null; } };
const hn = (x) => hashStr(String(x)) >>> 0;
const btw = (s, tag, [a, b]) => a + (hn(`${s.seed}|tev|${tag}`) % (b - a + 1));
const cash = (s, v) => Math.round(v * (s.pi || 1));
const effOf = (s, X, p) => { const e = { ...(p?.eff || {}) }; if (p?.cash) { e.cash = cash(s, p.cash); e.cashAs = (p.cash < 0 && X.labOut) || X.lab || "그 밖의 일"; } return e; };
const fill = (s, t, c) => String(t || "").split("{돈}").join(c?.cash ? won(Math.abs(cash(s, c.cash))) : "");
function mk(s, k, X, d) {
  return { kind: "event", tag: X.tag, title: fill(s, d.title, d), text: fill(s, d.text, d), bg: d.bg || X.bg, id: `tev_${k}_${d.id}`, onChoose: "tree_ev", stem: "sj", _nofold: true, noLead: true, tev: { k, id: d.id },
    choices: d.choices.map((c) => c.check ? { t: fill(s, c.t, c), check: c.check, ok: { text: fill(s, c.ok?.text, c.ok), eff: effOf(s, X, c.ok) }, ng: { text: fill(s, c.ng?.text, c.ng), eff: effOf(s, X, c.ng) } } : { t: fill(s, c.t, c), text: fill(s, c.text, c), eff: effOf(s, X, c), ...(c.cash < 0 ? { cost: -cash(s, c.cash) } : {}) }) };
}
const pool = (X, st) => [...(X.dirs?.[st.c1.d]?.ev || []), ...(X.any?.ev || [])].filter((e) => !(e.up && !st.c2) && st.ev?.[e.id] == null);
const big = (x) => !!(x && (["year", "perk", "wedding"].includes(x.kind) || x.yrk || x.c40k || x.g45 || x.unl || x.mergeCine || x.once === "big" || x.pace === "keep" || x.trRpg === "dir" || x.trRpg === "cls2" || /^(saga|c40|g45|s2g|vb_clone|by_mid)|_cls$/.test(x.onChoose || "")));
export function month(s, notes, scenes) {
  const D = GEN.TREE_EV; if (!ON || !D || !s || s.over || s.ended) return; let done = false;
  for (const k of Object.keys(D)) {
    if (!s.sj?.active?.includes(k)) continue; const st = stOf(s, k), X = D[k]; if (!st?.c1) continue;
    const sp = st.sp || 0; if (st.sq !== undefined && sp > st.sq) { const L = [...(X.dirs?.[st.c1.d]?.say || []), ...(X.any?.say || [])]; if (L.length) notes.push(`${X.tag}: ${L[(hn(`${s.seed}|tsay|${k}`) + sp) % L.length]}`); } st.sq = sp;
    if (st.en == null) st.en = Math.max(st.c1.t, 0) + btw(s, k + "f", TE.first);
    if (done || s.cal === 12 || s.t < st.en || (s.startAge ?? 27) + s.t / 12 >= TE.to) continue;
    if (LIVE[k] && !LIVE[k](s, st)) continue;
    if (scenes.length >= 2 || [...scenes, ...(s.sceneLater || []).filter((x) => x?.pace === "keep")].some(big)) continue;
    const L = pool(X, st); if (!L.length) continue;
    const e = L[hn(`${s.seed}|tev|${k}|${Object.keys(st.ev || {}).length}`) % L.length]; (st.ev = st.ev || {})[e.id] = s.t; st.en = s.t + btw(s, k + s.t, TE.gap); scenes.push(mk(s, k, X, e)); done = true;
  }
}
const find = (k, id) => { const X = GEN.TREE_EV?.[k]; for (const g of [...Object.values(X?.dirs || {}), X?.any || {}]) for (const e of g.ev || []) if (e.id === id) return e; return null; };
export function choose(s, i, okv, sc) {
  const o = sc?.tev, c = o && find(o.k, o.id)?.choices?.[i], st = o && stOf(s, o.k); if (!c || !st) return [];
  const p = c.check ? (okv ? c.ok : c.ng) || {} : c; if (!p.pt) return []; st.xp = (st.xp || 0) + p.pt; return o.k === "chicken" && F4NODE_ON ? [] : [`스킬 포인트 +${p.pt}`];
}
// 봇: 판 씨앗 해시. 돈이 드는 선택은 그 두 배가 있을 때만
export function botPick(s, sc) { const L = sc.choices, A = L.map((_, i) => i).filter((i) => !(L[i].cost > 0) || s.cash >= L[i].cost * 2); return A.length ? A[hn(`${s.seed}|tevb|${sc.id}`) % A.length] : 0; }
// 시험 주소용: 그 투잡·갈래의 n번째 장면
export function demo(s, k, n = 1) { const X = GEN.TREE_EV?.[k], st = stOf(s, k); if (!X || !st?.c1) return null; const L = [...(X.dirs?.[st.c1.d]?.ev || []), ...(X.any?.ev || [])], e = L[Math.max(0, Math.min(L.length - 1, n - 1))]; return e ? mk(s, k, X, e) : null; }
