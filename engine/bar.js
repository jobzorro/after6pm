 
 
 
 
 
 
 
import * as L45 from "./life45.js";
import * as GEN from "../gen/data.js";
import * as D from "./defs.js";
import { hashStr } from "./rng.js";

export const BAR = {
  p: 0.66, rest: 24,  
  order: ["pub", "alley", "gate", "rooftop", "home"],
  places: {
    pub: { spot: "pub", n: "동네 포차", rg: "town", pin: "pub", cash: -4, mental: 5, stat: { talk: 0.6, charm: 0.2 }, d: "단골 사장님과 동네 사람들. 소주 한 병, 이야기 두 시간" },
    alley: { spot: "alley", n: "오피스 상권 호프", rg: "officest", pin: "officest", cash: -5, mental: 4, stat: { career: 0.5, talk: 0.5 }, d: "퇴근한 직장인들. 회사 얘기와 말솜씨", dOut: "넥타이 부대 틈의 사복. 남의 회사 얘기가 들린다" },
    gate: { spot: "gate", n: "대학가 술집", rg: "univ", pin: "univ", cash: -3, mental: 5, stat: { sense: 0.6, mkt: 0.3 }, d: "싸고 시끄럽다. 젊은 손님들의 요즘 얘기" },
    rooftop: { spot: "rooftop", n: "성숲길 루프탑 바", rg: "hot", pin: "hotplace", cash: -9, mental: 6, stat: { charm: 0.8, talk: 0.4 }, d: "야경과 분위기. 가격도 분위기 있다" },
    home: { spot: "home", n: "우리 집 혼술", rg: "town", pin: "home", cash: -1, mental: 3, stat: { sense: 0.3 }, d: "냉장고 맥주 한 캔. 멘탈은 조금 덜 오른다", dSp: "식탁에 맥주 두 캔. 하루를 같이 정리한다" },
  },
};
export const ON = () => !!D.BAR_ON;
const T = () => GEN.BAR || {};
const P = (k) => BAR.places[k] || null;
export const keyOf = (arg) => (P(arg) ? arg : "pub");
export const spotOf = (arg) => P(keyOf(arg)).spot;
 
export const peId = (arg) => { const k = keyOf(arg); return k === "pub" ? "drink" : k === "rooftop" ? "drink_fancy" : null; };
const u01 = (s, tag) => ((hashStr(`${s.seed}:bar:${tag}`) >>> 0) % 100003) / 100003;
const out = (s) => !!(s.co?.quit || s.co?.fired);
const st = (s) => { const o = (s.bar = s.bar && typeof s.bar === "object" ? s.bar : {}); o.sn = o.sn && typeof o.sn === "object" ? o.sn : {}; o.n = o.n && typeof o.n === "object" ? o.n : {}; o.k = o.k && typeof o.k === "object" ? o.k : {}; o.c = o.c || 0; return o; };

 
export function actDef(arg) {
  if (!ON() || !P(arg) || arg === "pub") return null;
  const a = D.ACTIONS.drink, x = P(arg);
  return { ...a, cash: x.cash, mental: x.mental, stat: { ...x.stat } };
}
 
const spHome = (s, away) => !!(s.fam?.spouse && !(away && away(s, s.fam.spouse)));
const kidsAt = (s, lo = 0, hi = 99) => (s.fam?.kids || []).filter((k) => { const a = (s.t - k.born) / 12; return a >= lo && a < hi; });
function famOk(s, f, away) {
  const sp = spHome(s, away), kn = (s.fam?.kids || []).length;
  if (f === "solo") return !s.fam?.spouse && !kn;
  if (f === "wed") return sp && !kn;
  if (f === "kids") return sp && kn > 0;
  if (f === "spouse") return sp;
  return true;
}
function condOk(s, x, away) {
  const w = x.if || {};
  if (w.emp === true && out(s)) return false;
  if (w.emp === false && !out(s)) return false;
  if (w.job && !(s.sj?.active || []).length) return false;
  if (w.ageMin && (s.age ?? 27) < w.ageMin) return false;
  if (w.ageMax && (s.age ?? 27) > w.ageMax) return false;
  if (w.months?.length && !w.months.includes(s.cal)) return false;
  if (w.fam && !famOk(s, w.fam, away)) return false;
  if ((w.kidMin !== undefined || w.kidMax !== undefined) && !kidsAt(s, w.kidMin ?? 0, w.kidMax ?? 99).length) return false;
  return true;
}
 
const nar = (t) => String(t || "").replace(/(\{[^{}]+\})?("[^"\n]*"|“[^”\n]*”)/g, (m, tag, q) => (tag ? m : "{지문}" + q));
function vars(s, x, jo, CHAR) {
  const sp = s.fam?.spouse, sn = (sp && CHAR[sp]?.name) || "배우자", w = x.if || {};
  const k = kidsAt(s, w.kidMin ?? 0, w.kidMax ?? 99).sort((a, b) => b.born - a.born)[0] || (s.fam?.kids || [])[0];
  const kn = k?.name || "아기", F = s.me?.gender === "F";
  return { sp, V: [["{spn이}", jo(sn, "이", "가")], ["{spn은}", jo(sn, "은", "는")], ["{spn과}", jo(sn, "과", "와")], ["{spn을}", jo(sn, "을", "를")], ["{spn의}", sn + "의"], ["{spn}", sn],
    ["{kid이}", jo(kn, "이", "가")], ["{kid은}", jo(kn, "은", "는")], ["{kid을}", jo(kn, "을", "를")], ["{kid}", kn],
    ["{me}", F ? "엄마" : "아빠"], ["{job}", D.SIDEJOBS[(s.sj?.active || [])[0]]?.n || "투잡"], ["{ajm}", F ? "아줌마" : "아저씨"], ["{sam}", F ? "이모" : "삼촌"]] };
}
function fillT(t, V, sp) { if (t == null) return t; let x = String(t).split("{SP}").join(sp ? `{${sp}}` : "{지문}"); for (const [a, b] of V) x = x.split(a).join(b); return nar(x); }
 
export function build(s, x, place, who, jo, CHAR) {
  const { V, sp } = vars(s, x, jo, CHAR), f = (t) => fillT(t, V, sp);
  const fc = (c) => ({ ...c, t: f(c.t), text: f(c.text) });
  return { kind: "bar", id: x.id, tag: P(place).n, bg: P(place).spot, noLead: !x.lead, title: f(x.title), text: f(x.text), onChoose: "bar", barWho: who || null, barSp: x.choices.some((c) => c.spa) ? sp : null,
    choices: x.choices.map(fc), ...(x.byAge ? { byAge: x.byAge.map((v) => ({ ...v, title: v.title != null ? f(v.title) : undefined, text: v.text != null ? f(v.text) : undefined, choices: (v.choices || []).map(fc) })) } : {}) };
}
 
export function cands(s, place, Q, away) {
  const B = st(s);
  return (T().scenes || []).filter((x) => x.at === place && !(Q && Q.has(x.id)) && !(B.k[x.id] && L45.noAgain(s))   && !(B.sn[x.id] !== undefined && s.t - B.sn[x.id] < BAR.rest * (B.k[x.id] || 1)) && condOk(s, x, away));
}
 
export function roll(s, place, Q, away) {
  const B = st(s); B.c++; B.n[place] = (B.n[place] || 0) + 1;
  if (u01(s, `${s.t}:${place}:${B.c}:p`) >= BAR.p) return null;
  const L = cands(s, place, Q, away); if (!L.length) return null;
  return L[Math.floor(u01(s, `${s.t}:${place}:${B.c}:k`) * L.length) % L.length];
}
export function mark(s, id) { if (!id) return; const B = st(s); B.sn[id] = s.t; B.k[id] = (B.k[id] || 0) + 1; }  
 
export function msgOf(s, place, away, jo, CHAR) {
  const sp = spHome(s, away), sn = (s.fam?.spouse && CHAR[s.fam.spouse]?.name) || "배우자";
  if (place === "alley") return out(s) ? "생맥주 두 잔. 넥타이 부대 사이에서 혼자 사복이었다." : "생맥주 두 잔. 옆 테이블 회사 얘기가 안주였다.";
  if (place === "gate") return (s.age ?? 27) >= 40 ? "하이볼 두 잔. 오늘 이 골목에서 내가 제일 어른이었다." : "하이볼 두 잔에 삼만 원. 옆 테이블 웃음소리는 덤.";
  if (place === "rooftop") return "야경이 예쁘다. 가격도 예쁘다.";
  if (place === "home") return sp ? ((s.fam.kids || []).length ? `아이를 재우고 ${jo(sn, "과", "와")} 한 캔씩. 소리 죽여 건배했다.` : `${jo(sn, "과", "와")} 식탁에서 한 캔씩. 별말 없이도 하루가 정리됐다.`) : "냉장고 맥주 한 캔. 오늘은 여기까지.";
  return "소주 한 병, 이야기 두 시간.";
}
export const spouseHome = spHome;
 
export function choose(s, i, sc, addAff, CHAR) {
  const ch = (T().scenes || []).find((x) => x.id === sc.id)?.choices?.[i]; if (!ch) return [];
  const L = [];
  if (ch.pa && sc.barWho && s.rel?.[sc.barWho]) { const g = addAff(s, sc.barWho, ch.pa); if (g) L.push(`${CHAR[sc.barWho]?.name || ""} 호감 +${g}`); }
  if (ch.spa && sc.barSp && s.rel?.[sc.barSp]) { const g = addAff(s, sc.barSp, ch.spa); if (g) L.push(`${CHAR[sc.barSp]?.name || ""} 호감 +${g}`); }
   
  return L;
}
 
export function rows(s, away) {
  return BAR.order.map((k) => { const x = P(k), d = k === "alley" && out(s) ? x.dOut : k === "home" && spHome(s, away) ? x.dSp : x.d; return { k, n: x.n, rg: x.rg, spot: x.spot, pin: x.pin, cash: x.cash, mental: x.mental, stat: x.stat, d }; });
}
 
export function demo(s, place, n, jo, CHAR) {
  const L = (T().scenes || []).filter((x) => x.at === place); if (!L.length) return null;
  const x = L[Math.max(0, Math.min(L.length - 1, (n || 1) - 1))];
  const who = (s.spot?.[P(place).spot] || []).find((id) => CHAR[id] && !s.rel?.[id]?.spouse) || null;
  return build(s, x, place, who, jo, CHAR);
}
