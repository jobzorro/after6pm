 
 
 
 
 
import * as D from "./defs.js";
import { CHAR, jo, isRomanceable } from "./core.js";
import { isJon } from "./ptalk.js";
import * as L45 from "./life45.js";
import * as GEN from "../gen/data.js";

export const on = () => !!D.WEDLINE_ON;
const W = () => GEN.WED_LINE || {};
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const hs = (str) => { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const pick = (L, k) => (Array.isArray(L) && L.length ? L[hs(k) % L.length] : null);
export const hasKid = (s) => (s.fam?.kids || []).length > 0 || s.fam?.pregnant != null;
const TYPES = ["sway", "line", "line", "cut", "sway", "line", "cut", "line", "sway", "cut"];
export function typeOf(id) { const t = GEN.LOVE_P?.[id]?.wed; return ["sway", "line", "cut"].includes(t) ? t : TYPES[hs(id) % TYPES.length]; }
const wl = (x) => (x.wl = x.wl || { n: 0 });
 
const jonTo = (id) => isJon(CHAR[id]?.lines?.hello || "");  
const spName = (s) => CHAR[s.fam?.spouse]?.name || "그 사람";
const fill = (s, id, t) => String(t || "").replace(/\{n\}/g, CHAR[id]?.name || "").replace(/\{sp\}/g, spName(s));
const say = (s, id, o) => (o ? fill(s, id, (jonTo(id) ? o.p : o.b) || o.b || o.p || "") : "");

export const cutWl = (s, id) => on() && s.rel?.[id]?.wl?.cut != null;
export const cutOf = (s, id) => cutWl(s, id) || L45.away(s, id);  
 
export function locked(s, id) {
  if (!on() || !s.fam?.spouse) return false; const x = s.rel?.[id], c = CHAR[id]; if (!c || x?.spouse || x?.affair || id === s.fam.spouse) return false;
  if (!isRomanceable(s, c)) return false; return !(x?.wl?.sw != null && !hasKid(s));
}
 
export function mark(s, id) {
  if (!on()) return null; const x = s.rel?.[id];
  if (x?.wl?.cut != null) return { k: "dia", label: "연락 끊은 사이" };
  if (locked(s, id)) { const c = CHAR[id]; return { k: "dia", label: c.rank ? "동료" : c.crew ? "합방 동료" : (x?.aff || 0) >= 20 ? "친구" : "지인" }; }  
  return null;
}
 
export function hello(s, id) { if (!locked(s, id) || cutOf(s, id)) return ""; const x = s.rel?.[id]; if (!x || (x.met ?? s.t) >= (s.fam.marriedT ?? 0) || (x.aff || 0) < 30) return "";   return say(s, id, pick(W().hello?.[typeOf(id)], `${id}:${s.t}`)); }

 
export function crossOk(s, id) {
  if (!locked(s, id) || hasKid(s) || cutOf(s, id)) return false; const x = s.rel[id], t = typeOf(id), w = x.wl || {};
  if ((x.aff || 0) < 40 || (w.lt ?? -99) >= s.t) return false; if (t === "line" && (w.n || 0) >= 3) return false; return true;
}
 
function plan(s, id) {
  const x = s.rel[id], t = typeOf(id), n = (x.wl?.n || 0) + 1, R = W().react || {}, k = `${id}:${s.t}:${n}`;
  if (t === "sway") { const i = n >= 3 && (x.aff || 0) >= 60 ? 2 : n === 1 ? 0 : 1; const o = pick(R.sway?.[i], k); return { t, i, aff: [2, 4, 6][i], o }; }
  if (t === "line") return { t, i: 0, aff: -3, o: pick(R.line, k) };
  const w = x.wl?.w != null; return { t, i: w ? 1 : 0, aff: w ? -40 : -12, o: pick(w ? R.cut : R.warn, k) };
}
export function addCross(s, r, id, sc) {
  if (!sc || sc.onChoose !== "talk_pick" || !Array.isArray(sc.choices) || !crossOk(s, id) || !r.chance(0.45)) return sc;
  const P = plan(s, id), L = W().cross || [], me = pick(L, `${id}:${s.t}:c`) || "\"오늘따라 집에 가기 싫다.\""; if (!P.o) return sc;
  sc.wlP = P; sc.choices.push({ t: me, eff: { aff: P.aff }, text: `{${id}}"${say(s, id, P.o)}" ${fill(s, id, P.o.nar || "")}`.trim() }); sc.wl = sc.choices.length - 1; if (Array.isArray(sc.tq)) sc.tq.push(0);
  return sc;
}
export function apply(s, id, out, P0) {
  const x = s.rel?.[id]; if (!x) return; const P = P0 || plan(s, id), w = wl(x);   w.n = (w.n || 0) + 1; w.lt = s.t;
  if (P.t === "sway" && P.i === 2) { w.sw = s.t; if (x.heart == null) x.heart = s.t; out.push(`${jo(CHAR[id].name, "과", "와")} 사이에 선이 흐려졌다`); }
  else if (P.t === "cut" && P.i === 0) { w.w = s.t; out.push("분위기가 싸늘해졌다"); }
  else if (P.t === "cut") { w.cut = s.t; x.aff = Math.min(x.aff || 0, 5); x.helper = null; x.helperOk = false;   out.push(`${jo(CHAR[id].name, "이", "가")} 연락을 끊었다`);
    if (hs(`${id}:${s.t}:sp`) % 100 < 35 && s.fam?.spouse) { s.fam.happy = clamp((s.fam.happy || 0) - 10, 0, 100); const L = W().cutSpouse; const l = pick(L, `${id}:cs`); if (l) out.push(fill(s, id, l)); out.push("가족 행복 −10"); } }
  else if (P.t === "line") out.push("정중하게 선을 그었다");
}

 
export function month(s, r, scenes) {
  if (!on() || !s.fam?.spouse) return false; const busy = scenes.some((q) => q.kind === "event");
  const a = s.fam.affair;
  if (a && hasKid(s)) { const id = a.who, x = s.rel[id], sc = pick(W().kidEnd, `${id}:ke`);
    if (x) { x.affair = false; x.aff = clamp((x.aff || 0) - 25, 0, 100); if (x.wl) delete x.wl.sw; }
    s.fam.affairPast = { t: s.t, sus: a.sus || 0 }; s.fam.affair = null;
    scenes.push({ kind: "event", who: id, expr: "sad", title: sc?.title || "여기까지", text: say(s, id, sc?.text) || `${CHAR[id]?.name || "그 사람"}에게서 마지막 메시지가 왔다. "여기까지 할게."`, choices: [{ t: "보낸다", eff: { mental: -6 }, text: "답장을 쓰다가 지웠다." }] });
    return "end"; }
  if (busy) return false;
  const C = Object.entries(s.rel || {}).filter(([id, x]) => CHAR[id] && locked(s, id) && !x.wl?.cut && x.wl?.sk == null && (x.aff || 0) >= 70 && s.t - (x.last ?? -99) <= 6);
  if (!C.length || s.t - (s.fam.marriedT ?? s.t) < 3 || s.t - (s.flags?.wlSok ?? -99) < 4 || !r.chance(0.3)) return false;
  const [id, x] = r.pick(C), t = typeOf(id), sc = pick((W().sok?.[t] || []).filter((q) => !(s.fam?.nocer && /청첩장|축의금/.test(JSON.stringify(q))))  , `${id}:sk`); if (!sc) return false;
  wl(x).sk = s.t; s.flags = s.flags || {}; s.flags.wlSok = s.t;
  const CH = W().sokCh || {}, near = t === "sway" && !hasKid(s);
  const ch = [["ignore", 0, 0], ["line", -8, 0], ...(near ? [["near", 5, 1]] : [])].filter(([k]) => CH[k]).map(([k, aff, nn]) => ({ t: CH[k].t, eff: { aff }, text: CH[k].by?.[sc.title]   ? fill(s, id, CH[k].by[sc.title]) : `{${id}}"${say(s, id, CH[k].after)}" ${fill(s, id, CH[k].after?.nar || "")}`.trim(), wk: k, nn }));
  if (!ch.length) return false;
  scenes.push({ kind: "event", who: id, expr: "sad", tag: "속앓이", title: fill(s, id, sc.title), text: say(s, id, sc.text), onChoose: "wl_sok", choices: ch });
  return true;
}
export const WL_CHOOSE = {
  wl_sok(s, r, i, okv, sc) { const c = sc?.choices?.[i], x = s.rel?.[sc?.who]; if (!c || !x) return []; const w = wl(x);
    if (c.wk === "line") { w.n = typeOf(sc.who) === "sway" ? 0 : Math.max(w.n || 0, 3); return ["조용히 선을 그었다"]; }  
    if (c.wk === "near") { w.n = (w.n || 0) + 2; if ((x.aff || 0) >= 60 && w.n >= 3) { w.sw = s.t; if (x.heart == null) x.heart = s.t; return [`${jo(CHAR[sc.who].name, "과", "와")} 사이에 선이 흐려졌다`]; } return ["한 발 다가갔다"]; }
    return []; },
};
