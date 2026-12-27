 
 
 
 
 
 
 
import * as D from "../defs.js";
import { log, jo, won, mod } from "../core.js";
import * as SYN from "../syn.js";
import * as SJ from "../sj.js";
import * as PN from "./pioneer.js";
import * as P2 from "./pioneer2.js";
import * as X4 from "./pioneer4_ev.js";
import * as P5 from "./pioneer5.js";  
export { X4 };

const B = () => X4.P4B;
const N = (k) => D.SIDEJOBS[k]?.n || k;
const hashN = (x) => { let h = 7; for (const c of String(x)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

export function ensure(T) {
  if (!T) return T;
  T.x4 = T.x4 || { mix: null, low: 0, lowMax: 0, reg: 0 };
  if ((T.v || 1) < 4) T.v = 4;
  return T;
}

 
const fitHob = (s, id) => !PN.isOld(s) && (X4.SYN_FIT[id] || []).includes(PN.grp(s)?.hb);
export const synK = (s, id) => (!D.PN4_ON || !SYN.on(s, "pn_" + id) ? 0 : fitHob(s, id) ? B().syn.fit : 1);  
export const rcK = (s, card) => (!D.PN4_ON ? 1 : (1 + B().syn.vb * synK(s, "vb")) * (card === "video" ? 1 + B().syn.ig * synK(s, "ig") : 1) * mod(s, "pnRc", 1));  
export const vidFm = (s) => (!D.PN4_ON ? 1 : 1 + B().syn.igFm * synK(s, "ig"));  
export const venK = (s) => (!D.PN4_ON ? 1 : Math.max(0, 1 - B().syn.pr * synK(s, "pr")));  
export const wsK = (s) => (!D.PN4_ON ? 1 : 1 + B().syn.cs * synK(s, "cs"));  
export const logK = (s) => (!D.PN4_ON ? 1 : 1 + B().syn.wn * synK(s, "wn"));  
export const kitK = (s) => (!D.PN4_ON ? 1 : 1 + B().syn.by * synK(s, "by"));  
export const qK = (s) => (!D.PN4_ON ? 1 : mod(s, "pnQ", 1));  
export const decK = (s) => (!D.PN4_ON ? 1 : mod(s, "pnDecay", 1));  

 
export const slotOk = (s) => !!D.PN4_ON && SJ.isActive(s, "pioneer") && (s.pioneer?.g || 0) >= 5 && !!P2.holder(s, 0, "treas") && !!P2.holder(s, 0, "vice");
 
export function roleWhy(s, arg) {
  if (!D.PN4_ON) return null; const [gi, role, mid] = String(arg || "").split(":"); if (+gi !== 0 || mid || !["treas", "vice"].includes(role) || !slotOk(s)) return null;
  const g = s.pioneer.groups[0]; return SJ.slotLock(s, () => { const v = g.roles[role]; delete g.roles[role]; return () => { g.roles[role] = v; }; });
}

 
const W2 = (s) => D.PNW_ON && !!s.pioneer?.wy && !s.pioneer.wy.k2 && !PN.isOld(s);  
const canMix = (k) => k !== "pioneer" && !!SJ.mainPlay(k);
function recsOf(s) {
  const g = PN.grp(s), free = (k) => canMix(k) && !SJ.isActive(s, k), byFit = (L) => L.sort((a, b) => SJ.fit(s, b).v - SJ.fit(s, a).v || a.localeCompare(b));
  const base = g?.old || P5.solo(s) ? [] : (X4.MIX[g?.hb]?.k || []).filter(free);
  const rest = byFit(Object.keys(D.SIDEJOBS).filter((k) => free(k) && !base.includes(k)));
  const rec = [...base, ...rest].slice(0, 2);  
  return { rec, more: rest.filter((k) => !rec.includes(k)).slice(0, 4) };
}
const recTitle = (s, k) => X4.MIX[PN.grp(s)?.hb]?.L?.[k] && !PN.isOld(s) && !P5.solo(s) ? X4.MIX[PN.grp(s).hb].L[k] : null;
export function mixWhy(s) { if (SJ.mains(s).length >= 2) return "full"; const C = recsOf(s); return C.rec.length ? null : "none"; }
export function mixScene(s, more) {
  const T = s.pioneer, g = PN.grp(s); if (!g?.made) return null;
  const C = recsOf(s), nm = `「${g.nm}」`, y = Math.max(1, Math.round((s.t - (T.t0 ?? s.t)) / 12)), fg = (k) => SJ.fit(s, k).g;
  const lab = (k) => { const t = recTitle(s, k); return t ? `${N(k)} · "${t[0]}" · 궁합 ${fg(k)}` : `${N(k)} · 궁합 ${fg(k)}`; };
  if (more) {
    if (!C.more.length) return null;
    return { kind: "event", tag: "취미 개척", title: "무엇이랑 섞을까", text: X4.MIX_TX.more(nm), bg: "studio", pace: "keep", onChoose: "pn_mix", pnK: [...C.more, null],
      choices: [...C.more.map((k) => ({ t: lab(k), eff: {}, text: "" })), { t: "지금은 안 섞는다", eff: {}, text: "" }] };
  }
  const w2 = W2(s), full = mixWhy(s); if (!C.rec.length && !w2) return null;
  return { kind: "event", tag: "취미 개척", title: X4.MIX_TX.t, text: P5.solo(s) || full ? X4.MIX_TX.x5(nm, y, !!full) : X4.MIX_TX.x(nm, y, !!g.old), bg: "studio", cine: "pn_mix", pace: "keep", onChoose: "pn_mix", pnK: [...(full ? [] : C.rec), ...(w2 ? ["way2"] : []), ...(!full && C.more.length ? ["more"] : []), null],
    choices: [...(full ? [] : C.rec).map((k) => ({ t: lab(k), eff: {}, text: "" })), ...(w2 ? [{ t: "내 취미로 둘째 길을 낸다", eff: {}, text: "" }] : []), ...(!full && C.more.length ? [{ t: "다른 투잡도 본다", eff: {}, text: "" }] : []), { t: "지금은 안 섞는다", eff: {}, text: "" }] };
}
function mixStart(s, k) {
  const T = ensure(s.pioneer), g = PN.grp(s), sj = s.sj;
  if (!canMix(k) || SJ.isActive(s, k)) return { ok: false, msg: "지금은 이 일을 시작할 수 없다." };
  if (SJ.mains(s).length >= 2) return { ok: false, msg: "이미 두 가지 일을 하고 있다." };
  const had = sj.u2; if (!sj.u2) sj.u2 = { t: s.t, pn: 1 }; sj.addT = s.t;  
  if (!SJ.isFound(s, k)) SJ.found(s, k, P5.solo(s) ? `「${g.nm}」 하다가` : `「${g.nm}」 모임에서`);
  const res = SJ.start(s, k); if (!res.ok) { if (!had) delete sj.u2; return res; }
  const ttl = recTitle(s, k) || null, rec = !!ttl;
  T.x4.mix = { t: s.t, k, rec: rec ? 1 : 0, ttl: ttl ? ttl[0] : `${jo(`「${g.nm}」`, "과", "와")} ${N(k)}`, line: ttl ? ttl[1] : P5.solo(s) ? X4.MIX_ANY5 : X4.MIX_ANY };
  log(s, `「${g.nm}」에 ${jo(N(k), "을", "를")} 섞었다. ${T.x4.mix.ttl}.`, "work");
  return res;
}
export const choose = {
  pn_mix(s, r, i, ok, sc) {
    const T = ensure(s.pioneer), g = PN.grp(s), k = sc?.pnK?.[i], nm = `「${g?.nm || "내 모임"}」`;
    if (k === "more") { const sc2 = mixScene(s, true); if (sc2) { s.sceneQ = s.sceneQ || []; s.sceneQ.unshift(sc2); } s._sceneText = X4.MIX_TX.more(nm); return []; }
    if (k === "way2") { T.x4.mix = { ...(T.x4.mix || {}), t: T.x4.mix?.t ?? s.t, no: 1 }; const sc3 = P5.way2Scene(s); if (sc3) (s.sceneQ = s.sceneQ || []).unshift(sc3); s._sceneText = "화이트보드를 지우고 처음 적었던 메모장을 찾았다. 서랍 맨 아래에 있었다."; return []; }  
    if (!k) { T.x4.mix = { ...(T.x4.mix || {}), t: T.x4.mix?.t ?? s.t, no: 1 }; s._sceneText = P5.solo(s) ? X4.MIX_TX.no5 : X4.MIX_TX.no; return ["취미 개척 하나로 이어 간다"]; }
    const res = mixStart(s, k);
    if (!res.ok) { T.x4.mix = { ...(T.x4.mix || {}), t: T.x4.mix?.t ?? s.t, no: 1 }; s._sceneText = `화이트보드 앞에서 한참 서 있었다. ${res.msg || "지금은 때가 아니다."}`; return [res.msg || "섞지 못했다"]; }
    const M = T.x4.mix;
    s._sceneText = `화이트보드에 선을 이었다. ${nm} ─ ${N(k)}. 그 아래에 이름을 하나 적었다. "${M.ttl}".\n\n${P5.solo(s) ? "취미는 그대로 둔다. 작업하는 저녁도 그대로다. 대신 오래된 단골들이 새 일의 첫 손님이 되어 줄 것 같다." : "취미는 그대로 둔다. 모임 날 저녁도 그대로다. 대신 모임 사람들이 새 일의 첫 손님이 되어 줄 것 같다."}`;
    return [`${N(k)} 시작 · 취미 개척은 그대로`, ...(res.hid || []).map((x) => `숨은 특성: ${x}`)];
  },
};

 
export function month(s, r, notes, scenes) {
  if (!D.PN4_ON) return; const T = ensure(s.pioneer), g = PN.grp(s); if (!g?.made) return;
  const X = T.x4, F = B().end.fade, MB = B().mix;
  if (T.ce?.reg) X.reg = 1;  
  if (!P5.solo(s) && (T.months || 0) >= F.from && (T.peakFans || 0) >= F.peak && g.fans <= F.low) { X.low = (X.low || 0) + 1; X.lowMax = Math.max(X.lowMax || 0, X.low); } else X.low = 0;  
   
  const M = X.mix; if (M?.k && !M.no && s.t - M.t < MB.mo && SJ.isActive(s, M.k)) {
    const v = Math.round((M.rec ? MB.v : MB.vo) * (T.fame >= MB.fm ? MB.fmK : 1) * SYN.pi(s) * 10) / 10; PN.book(s, "inc", X4.MN4.mix, v);
    const a = s.t - M.t; if (a === 0 || a === 12 || a === MB.mo - 1) notes.push(`취미 개척 × ${N(M.k)}: ${M.line} · +${won(Math.round(v))}`);
  }
   
  if (!X.mix && T.t0 != null && s.t - T.t0 >= MB.at && !s.over && !s.ended) {
    const why = mixWhy(s); if (why && !W2(s)) { X.mix = { t: s.t, skip: why }; return; }
    const sc = mixScene(s, false); if (sc) { X.mix = { t: s.t, shown: 1 }; scenes.push(sc); } else X.mix = { t: s.t, skip: "none" };
  }
}

 
export function botPick(s, sc) {
  if (sc.onChoose !== "pn_mix") return null;
  const m = typeof process !== "undefined" ? process.env?.PNMIX : null, L = sc.pnK || [], no = L.indexOf(null);
  if (!m || m === "0") return no >= 0 ? no : L.length - 1;
  if (m === "1" || m === "2") { const i = +m - 1; return L[i] && L[i] !== "more" ? i : 0; }
  if (m === "seed") { const R = L.filter((k) => k && k !== "more"); return R.length ? L.indexOf(R[hashN(String(s.seed ?? "")) % R.length]) : no; }
  const i = L.indexOf(m); if (i >= 0) return i; const mo = L.indexOf("more"); return mo >= 0 ? mo : no;
}

 
export function demo4(s, h) {
  const T = ensure(s.pioneer), g = PN.grp(s); if (!D.PN4_ON || !g?.made) return null; h = String(h || ""); const has = (k) => new RegExp(`-${k}(?=-|$)`).test(h);
  if (has("pnmix") || has("pnmixmore") || has("pnmixed")) { T.t0 = Math.min(T.t0 ?? s.t, s.t - B().mix.at); T.x4.mix = null; }
  if (has("pnmix")) { T.x4.mix = { t: s.t, shown: 1 }; return mixScene(s, false); }
  if (has("pnmixmore")) { T.x4.mix = { t: s.t, shown: 1 }; return mixScene(s, true); }
  if (has("pnmixed")) { const k = recsOf(s).rec[0]; if (k) mixStart(s, k); return null; }
  return null;
}
