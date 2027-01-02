 
 
 
 
 
 
 
 
 
 
 
import * as GEN from "../gen/data.js";
import * as D from "./defs.js"; import * as L45 from "./life45.js";
import * as FIT from "./fit.js";  
import { CHAR, jo, won, log, applyEff, addAff, ensureRel, ageNow, openScene } from "./core.js";
import * as HL from "./heroine.js";
import * as SJ from "./sj.js";
import * as AL from "./alum.js";  
import { hashStr } from "./rng.js";

const P = () => GEN.PLACES || { places: {} };
const PL = () => P().places || {};
 
export const GR = [{ n: "처음", m: 0, y: 1 }, { n: "아는 얼굴", m: 3, y: 1 }, { n: "단골", m: 10, y: 2 }, { n: "터줏대감", m: 24, y: 5 }, { n: "오랜 단골", m: 40, y: 10 }];
export const ASK = { g: 2, mul: [0, 0, 1, 1.25, 1.5], tipM: 12 };  
 
export const SPOT = { gym: "gym", cafe: "cafe", library: "library", pub: "pub", realty: "realty", gate: "univ", center: "univ", studyst: "univ", popup: "hot", rooftop: "hot", gallery: "hot", alley: "officest", cowork: "officest", apt: "newtown", kids: "newtown" };
export const KEYS = ["pub", "gym", "cafe", "library", "realty", "univ", "hot", "officest", "newtown"];
 
const OWN_AT = { pub: "x12", gym: "x13", cafe: "x11", realty: "x07", alley: "x09", cowork: "x10" };
const OWNER = { pub: "x12", gym: "x13", cafe: "x11", realty: "x07", officest: "x09" };
 
const NEWS_OWN = { x12: "pub", x13: "gym", x11: "cafe" };
const YR = (t) => Math.floor((t ?? 0) / 12) + 1;
const out = (s) => !!(s.co?.quit || s.co?.fired);
const REQ = { out: (s) => out(s), emp: (s) => !out(s), married: (s) => !!s.fam?.spouse, single: (s) => !s.fam?.spouse, kids: (s) => (s.fam?.kids || []).length > 0, nokids: (s) => !(s.fam?.kids || []).length, kids6: (s) => oldKid(s) >= 6, kids7: (s) => oldKid(s) >= 7 };
const oldKid = (s) => Math.max(-1, ...(s.fam?.kids || []).map((k) => (s.t - k.born) / 12));  
const reqOk = (s, q) => [].concat(q || []).every((k) => (REQ[k] ? REQ[k](s) : true));
const pickV = (s, o) => { const v = (o?.v || []).find((x) => reqOk(s, x.req)); return v ? { ...o, ...v, v: undefined } : o; };
const hn = (str) => hashStr(String(str)) >>> 0;

export const placeOf = (spotId) => SPOT[spotId] || null;
export const nameOf = (k) => PL()[k]?.n || k;
const book = (s) => (s.reg = s.reg && typeof s.reg === "object" ? s.reg : {});
export const recOf = (s, k) => { const B = book(s); return (B[k] = B[k] || { n: 0, t: -1, g: 0, sg: 0, ask: -1 }); };
export const gradeOf = (s, k) => s?.reg?.[k]?.g || 0;
export const gone = (s, k) => s?.reg?._gone?.[k] != null;
const ownerOf = (s, k) => (OWNER[k] && !gone(s, k) ? OWNER[k] : null);
const unlocked = (s, k) => { if (k !== "newtown") return true; const rg = D.REGIONS.find((r) => r.id === "newtown"); try { return !rg?.unlock || !!rg.unlock(s); } catch (e) { return true; } };
 
 
const late = (s, k, i) => { let h = 2166136261; for (const c of `${s.seed}|${k}|${i}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h >>> 0) % 15); };
function gradeFor(s, n, k) { let g = 0; for (let i = 1; i < GR.length; i++) if (n >= GR[i].m && YR(s.t - (GR[i].y > 1 ? late(s, k, i) : 0)) >= GR[i].y) g = i; else break; return g; }

 
 
export function visit(s, spotId) {
  const k = placeOf(spotId); if (!k || !s || s.over) return null;
  const R = recOf(s, k);
  if (R.t !== s.t) { R.n = (R.n || 0) + 1; R.t = s.t; }
  const g = gradeFor(s, R.n, k);
  if (g > (R.g || 0)) { for (let i = (R.g || 0) + 1; i <= g; i++) (R.gt = R.gt || {})[i] = s.t; R.g = g; if (g >= 4) { R.mt = s.t; try { log(s, `오랜 단골 · ${nameOf(k)}: ${memOf(s, k)}`, "life"); } catch (e) {} } }
  return nextScene(s, k);
}
 
function nextScene(s, k) {
  const R = recOf(s, k), X = PL()[k]; if (!X) return null;
  if (book(s)._gm === s.t || L45.plcWait(s, book(s)._gm)) return null;  
  while ((R.sg || 0) < (R.g || 0)) {
    const g = (R.sg || 0) + 1, sc = X.grade?.[g - 1];
    if (!sc || (X.owner && gone(s, k)) || (k === "newtown" && !unlocked(s, k))) { R.sg = g; continue; }
    return gradeScene(s, k, g);
  }
  return null;
}
export function gradeScene(s, k, g) {
  const X = PL()[k], sc0 = X?.grade?.[g - 1]; if (!sc0) return null;
  const sc = pickV(s, sc0), own = ownerOf(s, k);
  return { kind: "event", tag: `단골 장부 · ${GR[g].n}`, id: sc0.id, title: sc.title, text: sc.text, ...(own ? { spk: own, expr: "smile" } : {}), bg: sc.bg || X.bg || "street", onChoose: "pl_g", plk: k, plg: g, pace: "keep", choices: (sc.choices || []).map((c) => ({ ...c, eff: c.eff || {} })) };
}
 
export function afterVisit(s, spotId, hasScene) {
  const sc = visit(s, spotId); if (!sc) return null;
  if (hasScene) { book(s)._nx = sc.plk; return null; }
  recOf(s, sc.plk).sg = sc.plg; book(s)._gm = s.t; return sc;
}
 
export function chain(s, spotId) { const sc = visit(s, spotId); if (sc) book(s)._nx = sc.plk; }
 
export function afterChoose(s) {
  const B = s?.reg, k = B?._nx; if (!k) return; delete B._nx;
  if (s.pending || s.over || s.ended) return;
  const sc = nextScene(s, k); if (!sc) return;
  recOf(s, k).sg = sc.plg; book(s)._gm = s.t; openScene(s, sc);
}
 
export function spotOfPerson(s, id) { for (const [sp, L] of Object.entries(s.spot || {})) if ((L || []).includes(id)) return sp; return null; }

 
export function chooseGrade(s, r, i, okv, sc) {
  const k = sc.plk, g = sc.plg, X = PL()[k], R = recOf(s, k), L = [];
  if (k === "cafe" && g === 4) R.x = i;  
  if (g === ASK.g && X?.ask) L.push(`단골 부탁이 열렸어요: ${X.ask.n} · 지도의 ${X.n}에서만`);
  if (g === 3 && X?.ask) L.push(`${X.ask.n} 효과가 한 칸 올랐어요`);
  if (g === 4) L.push(`장소 기억 · ${memOf(s, k)}`, "우리 집 추억 벽에 걸렸어요");
  return L;
}

 
export function residAt(s, spotId) {
  const id = OWN_AT[spotId], k = placeOf(spotId); if (!id || !k) return [];
  return gradeOf(s, k) >= 1 && !gone(s, k) ? [id] : [];
}
 
export function roleAt(s, id) {
  const g = (k) => gradeOf(s, k);
  if (id === "x11") return g("cafe") >= 2 ? "카페 사장" : g("cafe") >= 1 ? "주말 알바" : "";
  if (id === "x13") return g("gym") >= 3 ? "관장" : "";
  if (id === "x12") return g("pub") >= 4 ? "주말 사장님" : "";
  return "";
}

 
 
export function avail(s) {
  if (!s || s.over || s.ended) return [];
  const L = [];
  for (const k of KEYS) {
    const R = s.reg?.[k], X = PL()[k]; if (!R || !X?.ask || (R.g || 0) < ASK.g || R.ask === s.t || !unlocked(s, k)) continue;
    if (k === "library" && R.ex === YR(s.t)) continue;  
    L.push({ k, n: X.ask.n, pn: X.n, d: X.ask.d });
  }
  return L;
}
export function canAsk(s, k) {
  if (!s || s.over || s.ended) return "지금은 못 해요";
  const R = s.reg?.[k], X = PL()[k]; if (!X?.ask) return "없는 부탁";
  if (!R || (R.g || 0) < ASK.g) return "단골이 되면 열려요";
  if (R.ask === s.t) return "이번 달엔 이미 부탁했어요";
  if (k === "library" && R.ex === YR(s.t)) return "올해 시험은 이미 봤어요";
  if (s.pending) return "장면을 먼저 끝내세요";
  if ((s.ap || 0) < 1) return "행동력이 부족해요";
  return null;
}
 
export function ask(s, k) {
  const why = canAsk(s, k); if (why) return { ok: false, msg: why };
  const R = recOf(s, k), X = PL()[k], g = R.g, own = ownerOf(s, k), A = X.ask;
  s.ap -= 1; R.ask = s.t; s.stat = s.stat || {}; s.stat.regAsk = (s.stat.regAsk || 0) + 1;
  if (R.t !== s.t) { R.n = (R.n || 0) + 1; R.t = s.t; }  
  const line = X.owner && gone(s, k) ? A.gone || A.lines[0] : A.lines[Math.min(A.lines.length, Math.max(1, g - 1)) - 1];
  const base = { kind: "event", tag: `단골 부탁 · ${GR[g].n}`, title: A.n, text: line, ...(own ? { spk: own, expr: "smile" } : {}), bg: X.bg || "street", onChoose: "pl_ask", plk: k, plg: g };
  let choices = [{ t: A.ok || "고맙다고 한다", eff: {}, text: "" }];
  if (k === "pub") {
    const G = pubGuests(s);
    choices = [...G.map((id) => ({ t: `${jo(CHAR[id].name, "을", "를")} 부른다`, eff: {}, text: "", gid: id })), { t: "오늘은 혼자 마신다", eff: {}, text: "" }];
    if (!G.length) base.text += "\n\n부를 사람이 아직 없다. 오늘은 구석 자리에 혼자 앉는다.";
  }
  if (k === "library") {
    const dc = Math.min(90, 40 + 8 * (R.ep || 0)), E = A.exams || [];
    choices = E.map((e) => ({ t: e.t, check: { stat: e.st, dc }, ok: { text: e.ok, eff: {} }, ng: { text: e.ng, eff: {} }, ex: e.st }));
  }
  const sc = { ...base, choices };
   
  if (k !== "pub" && k !== "library" && choices.length === 1) {
    const an = (R.an = R.an || {}); an[g] = (an[g] || 0) + 1;
    if (an[g] >= ASK_FOLD) {
      const L = chooseAsk(s, null, 0, null, sc) || []; s._sceneText = null;
      const line = `단골 부탁 · ${X.n} ${A.n}${L.length ? " · " + L.slice(0, 2).join(" · ") : ""}`;
      (s.month?.notes || []).push(line);
      return { ok: true, lines: L, msg: `늘 하던 대로 ${A.n}` };
    }
  }
  return { ok: true, scene: openScene(s, sc), lines: [] };
}
export const ASK_FOLD = 3;  
 
export function oldMates(s) { try { return AL.oldMates(s); } catch (e) { return []; } }  
 
export function pubGuests(s) {
  const ok = (id) => CHAR[id] && s.rel?.[id] && !s.rel[id].spouse && !(() => { try { return HL.isHidden(s, id); } catch (e) { return false; } })();
  const om = oldMates(s).filter(ok).slice(0, 1);
  const L = Object.keys(s.rel || {}).filter((id) => ok(id) && !om.includes(id) && (s.rel[id].aff || 0) >= 10).sort((a, b) => (s.rel[b].aff || 0) - (s.rel[a].aff || 0)).slice(0, 6).sort((a, b) => (s.rel[a].last ?? 0) - (s.rel[b].last ?? 0));
  return [...om, ...L].slice(0, 3);
}
const OTHER_CO = ["대기업 기획팀은 요즘 보고서를 한 장으로 줄이는 중이래요.", "금융권은 연말 평가 전에 사람을 안 뽑아요. 봄을 노리세요.", "중견 제조사는 사람이 모자라 경력 공고가 길게 떠 있어요.", "공기업은 올해도 필기 커트라인이 올랐대요.", "스타트업 몇 곳이 투자 끊겨 조용히 사람을 줄이고 있어요."];
 
export function chooseAsk(s, r, i, okv, sc) {
  const k = sc.plk, g = sc.plg || 2, m = ASK.mul[g] || 1, X = PL()[k], R = recOf(s, k), ch = sc.choices?.[i] || {}, L = [], age = ageNow(s);
  const eff = (e) => L.push(...applyEff(s, e));
  if (k === "pub") {
    if (ch.gid && CHAR[ch.gid]) { const id = ch.gid, x = ensureRel(s, id), gN = addAff(s, id, Math.round(2 * m));   x.last = s.t; x.meetN = (x.meetN || 0) + 1; x.meetT = s.t; L.push(`${CHAR[id].name} 호감 +${gN}`); eff({ mental: Math.round(2 * m), cash: -4, cashAs: "약속·데이트" }); s._sceneText = `${jo(CHAR[id].name, "이", "가")} 삼십 분 만에 왔다. 구석 자리에서 잔이 두 번 비었다. 회사 얘기는 처음 십 분뿐이었다.`;  try { if (AL.groupOf(s, id)) { const st = AL.stageScene(s, id, "pub"); if (st) (s.sceneQ = s.sceneQ || []).unshift(st); } } catch (e) { console.warn(e); } }  
    else { eff({ mental: Math.round(5 * m), cash: -2, cashAs: "생활 활동비" }); s._sceneText = "구석 자리에 혼자 앉았다. 계란말이가 말없이 나왔다. 하루가 천천히 접혔다."; }
  } else if (k === "gym") {  
    const b = Math.round((0.4 + 0.03 * Math.max(0, age - 30)) * m * 10) / 10; eff({ stat: { body: b } });  
    const h = Math.round((s.hpMax || 100) * 0.05 * m); eff({ hp: h });
  } else if (k === "cafe") {  
    const x = Math.round((0.05 + 0.05 * g) * 100) / 100; s.buff = s.buff || {}; s.buff.reg = Math.max(s.buff.reg || 0, x); s.buff.regN = 2; eff({ cash: -1, cashAs: "생활 활동비" });
    L.push((s.sj?.active || []).length ? `이번 달 투잡 행동 두 번 효과 +${Math.round(x * 100)}%` : "투잡을 시작하면 이 자리가 일터가 돼요");
    if (!(s.sj?.active || []).length) eff({ stat: { write: 0.6 * m } });
  } else if (k === "library") {  
    R.ex = YR(s.t); eff({ cash: -5, cashAs: "생활 활동비" });
    if (okv) { R.ep = (R.ep || 0) + 1; eff({ stat: { [ch.ex || "num"]: 2 * m, career: 0.5 * m } }); if (!out(s)) { s.co.resume = Math.min(100, (s.co.resume || 0) + 4); L.push("이력서 +4 · 헤드헌터 제안 확률 +"); } L.push(`자격 시험 합격 ${R.ep}번째`); }
    else eff({ mental: -2 });
  } else if (k === "realty") {  
    const p = [0, 0, 0.03, 0.04, 0.05][g] || 0.03; R.tip = { p, t: s.t }; eff({ stat: { num: 0.5 } }); L.push(`급매 귀띔 · 다음 집 매수나 파티룸 매물 하나 −${Math.round(p * 100)}% (${ASK.tipM}달 안)`);
  } else if (k === "univ") {  
    const kg = s.cal === 3 || s.cal === 9 ? 1.5 : 1, fee = Math.round((5 + 0.1 * (s.st.career || 0)) * m * kg);
    eff({ cash: fee, cashAs: "특강료", stat: { talk: 0.5 * m } }); if (SJ.isActive(s, "cs")) eff({ cs_rep: 1 }); if (kg > 1) L.push("개강 달이라 강의장이 꽉 찼다");
  } else if (k === "hot") {  
    eff({ stat: { mkt: 0.8 * m, sense: 0.6 * m } }); s.buff = s.buff || {}; s.buff.pop = Math.max(s.buff.pop || 0, 0.1); if ((s.sj?.active || []).length) L.push("이번 달 투잡 행동 한 번 효과 +10%");
  } else if (k === "officest") {  
    if (!out(s)) { const rv = Math.round(5 * m); s.co.resume = Math.min(100, (s.co.resume || 0) + rv); L.push(`이력서 +${rv} · 헤드헌터 제안 확률 +`); } else if (SJ.isActive(s, "cs")) eff({ cs_rep: 1 });
    eff({ stat: { career: 0.4 * m } }); L.push(OTHER_CO[hn(`${s.seed}|oc|${s.t}`) % OTHER_CO.length]);
  } else if (k === "newtown") {  
    if ((s.fam?.kids || []).length) eff({ family: Math.round(5 * m), mental: 2 });
    else { s.buff = s.buff || {}; s.buff.pop = Math.max(s.buff.pop || 0, 0.1); eff({ stat: { num: 0.4 * m } }); if ((s.sj?.active || []).length) L.push("동네 손님 · 이번 달 투잡 행동 한 번 효과 +10%"); }
  }
  return L;
}
 
export function tip(s, use) {
  const T = s?.reg?.realty?.tip; if (!T) return 0;
  if (s.t - T.t > ASK.tipM) { delete s.reg.realty.tip; return 0; }
  if (use) delete s.reg.realty.tip; return T.p || 0;
}
 
export function tipListings(s, before) {
  const p = tip(s, false); if (!p || !s.pr?.listings) return null;
  const L = s.pr.listings.find((l) => !before.has(l.id)); if (!L) return null; tip(s, true);
  L.rent = Math.round(L.rent * (1 - p)); L.dep = Math.round(L.dep * (1 - p) / 100) * 100; L.key = Math.round((L.key || 0) * (1 - p) / 10) * 10; L.tip = p;
  return `급매 귀띔 · 매물 하나 월세·권리금 −${Math.round(p * 100)}%`;
}

 
export const memOf = (s, k) => PL()[k]?.mem || nameOf(k);
 
export function mems(s) { return KEYS.filter((k) => gradeOf(s, k) >= 4).sort((a, b) => (s.reg[b].n || 0) - (s.reg[a].n || 0)).map((k) => ({ k, n: nameOf(k), t: s.reg[k].mt ?? s.reg[k].gt?.[4], line: memOf(s, k) })); }
 
export function yearMem(s, t0) { return mems(s).filter((x) => x.t != null && x.t >= t0 && x.t <= s.t).map((x) => x.line); }
 
export function epis(s) { return mems(s).slice(0, 3).map((x) => x.line); }
 
export function ledger(s) {
  return KEYS.filter((k) => (s.reg?.[k]?.n || 0) > 0 && unlocked(s, k)).map((k) => { const R = s.reg[k], g = R.g || 0, nx = GR[g + 1]; return { k, n: nameOf(k), g, gn: GR[g].n, m: R.n || 0, next: nx ? { gn: nx.n, m: nx.m, y: nx.y } : null }; });
}
export function lineOf(s, k) {
  const R = s?.reg?.[k] || { n: 0, g: 0 }, g = R.g || 0, nx = GR[g + 1];
  const head = g ? `단골 장부 · ${GR[g].n}` : "단골 장부", m = `다녀간 달 ${R.n || 0}`;
  if (!nx) return `${head} · ${m}`;
  const yLock = YR(s.t) < nx.y && (R.n || 0) >= nx.m;
  return `${head} · ${m}/${nx.m}${yLock ? ` · ${nx.y}년 차부터 ${nx.n}` : ` · 다음 ${nx.n}`}`;
}

 
 
export const TL = { y: [4, 9, 14] };
export function tlStage(s, k) { return s?.reg?._tl?.[k] || 0; }
export function calScene(s, y) {
  const C = KEYS.filter((k) => (PL()[k]?.tl || []).length && unlocked(s, k)).map((k) => ({ k, st: tlStage(s, k) })).filter((x) => x.st < PL()[x.k].tl.length && y >= TL.y[x.st]);
  if (!C.length) return null;
  C.sort((a, b) => (s.reg?.[b.k]?.n || 0) - (s.reg?.[a.k]?.n || 0) || a.st - b.st || (hn(`${s.seed}|tl|${a.k}`) % 97) - (hn(`${s.seed}|tl|${b.k}`) % 97));
  const { k, st } = C[0], X = PL()[k], sc0 = X.tl[st], sc = pickV(s, sc0);
  const B = book(s); B._tl = B._tl || {}; B._tl[k] = st + 1;
  return { kind: "event", tag: `동네가 변했다 · ${X.n}`, id: sc0.id, title: sc.title, text: sc.text, bg: sc.bg || X.bg || "street", onChoose: "pl_tl", plk: k, choices: (sc.choices || [{ t: "계속", eff: {}, text: "" }]).map((c) => ({ ...c, eff: c.eff || {} })) };
}
 
export function tlNote(s, k) { const st = tlStage(s, k); return st ? PL()[k]?.tl?.[st - 1]?.note || "" : ""; }

 
 
export function newsOk(s, key) { const k = NEWS_OWN[key]; return !k || gradeOf(s, k) < 1; }
 
export function newsShown(s, key) { const k = NEWS_OWN[key]; if (!k) return; const B = book(s); (B._gone = B._gone || {})[k] = s.t; }
 
export function crossOk(s, x) {
  const k = { x12: "pub", x13: "gym", x11: "cafe" }[x]; if (!k) return true;
  if (gone(s, k)) return false;
  return !(x === "x11" && gradeOf(s, "cafe") >= 1);
}
 
export function demoSet(s, k, g) { const R = recOf(s, k); R.n = Math.max(R.n || 0, GR[g]?.m || 0); R.g = g; R.sg = g; R.t = s.t; R.gt = R.gt || {}; for (let i = 1; i <= g; i++) R.gt[i] = R.gt[i] ?? s.t; if (g >= 4) R.mt = R.mt ?? s.t; }
 
export function yearLines(s, t0) {
  const L = [];
  for (const k of KEYS) { const R = s?.reg?.[k]; if (!R?.gt) continue; let g = 0; for (const [gi, t] of Object.entries(R.gt)) if (t >= t0 && t <= s.t && +gi > g) g = +gi; if (g) L.push({ g, line: g >= 4 ? memOf(s, k) : `${nameOf(k)} · ${GR[g].n}${g === ASK.g && PL()[k]?.ask ? ` (단골 부탁 「${PL()[k].ask.n}」)` : ""}` }); }
  return L.sort((a, b) => b.g - a.g).slice(0, 3).map((x) => x.line);
}
