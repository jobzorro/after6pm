 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
 
const X = { won: (v) => `${Math.round(v).toLocaleString("ko-KR")}만`, jo: (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 0xac00) % 28 > 0 ? a : b), log: () => {}, mgStat: () => [], mgTrust: () => [], pi: () => 1, jobs: () => [] };
export function use(o) { Object.assign(X, o); }
const won = (v) => X.won(v), jo = (...a) => X.jo(...a), log = (...a) => X.log(...a), mgStat = (...a) => X.mgStat(...a), mgTrust = (...a) => X.mgTrust(...a);

export const ON = !!D.MG_PHASE_ON;
export const CAP = { year: 4, keep: 2 };  
export const REP_ON = ON && !!D.MG_REPEAT_ON;
export const REP = { from: 3, k: 0.9, pro: [5, 10] };  
export const TIER = { great: 0.85, good: 0.6, fail: 0.35 };  
const BOT = typeof process !== "undefined" && process.env ? process.env.MGPBOT || "" : "";  
export const botMode = () => BOT;
const BOT_SC = { great: 1, fail: 0.1 };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const r5 = (v) => Math.max(5, Math.round(v / 5) * 5);
const pi = (s) => X.pi(s) || 1;
const jobN = (j) => D.SIDEJOBS[j]?.n || j;
const isOn = (s, j) => !!s?.sj?.active?.includes(j);
const gradeOf = (x) => (x >= TIER.great ? "대성공" : x >= TIER.good ? "성공" : x >= TIER.fail ? "보통" : "아쉬움");
export const tierOf = (x) => (x >= TIER.great ? "great" : x >= TIER.good ? "good" : x >= TIER.fail ? "mid" : "fail");

 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
export const PHASE = {};
export function reg(key, def) { PHASE[key] = { key, ...def }; return PHASE[key]; }
export const isPhase = (key) => !!PHASE[key];
const jobsOf = (def) => def.jobs || [def.job];
const st = (s) => (s.mgp = s.mgp || { y: s.year, n: 0, seen: {}, q: [], news: [], once: {} });
export const firstTime = (s, key) => !s?.mgp?.seen?.[key];
export const nameOf = (s, key, d) => { try { return PHASE[key]?.name?.(s, d) || ""; } catch (e) { return ""; } };

 
function bigJobs(s) { const L = ["pr", "cs", "airbnb", "ucafe", "insta"]; try { for (const P of X.jobs()) if (P.mg && Object.keys(P.mg).length) L.push(P.key); } catch (e) {} return L.filter((j) => isOn(s, j)); }
export function yearCount(s, next) {  
  if (next && s.cal === 12) return { big: 0, ev: 0, cl: 0 };
  const M = s.mgp, t = next ? s.t + 1 : s.t, cl = s.club?.mg && s.club.mg.y === Math.floor(t / 12) ? s.club.mg.n || 0 : 0;
  return { big: s.mgYr === s.year ? s.mgN ?? 1 : 0, ev: M && M.y === s.year ? M.n || 0 : 0, cl };
}
export function capOk(s, next) {
  if (!ON || !s) return false;
  const c = yearCount(s, next), keep = bigJobs(s).length ? CAP.keep : 0;
  if (c.ev + c.cl + Math.max(c.big, keep) >= CAP.year) return false;
  return next ? s.mgp?.evT !== s.t : !Object.values(s.mgT || {}).includes(s.t);
}

 
 
export function poolKeys(s, job, keys, arg) {
  return (keys || []).filter((k) => { const def = PHASE[k]; if (!def) return true; if (!ON || def.kind !== "pool" || !s) return false; try { return jobsOf(def).includes(job) && (!def.when || !!def.when(s, arg)); } catch (e) { return false; } });
}
 
export const hideKey = (key, done) => !!PHASE[key] && (!ON || !done?.[key]);

 
 
export function event(s, key, d, once) {
  if (!ON || !s || !PHASE[key]) return false;
  if (once != null && s.mgp?.once?.[key] === once) return false;
  if (PHASE[key].perYear && (s.mgp?.ykT?.[key] != null ? s.t - s.mgp.ykT[key] < 12 : s.mgp?.yk?.[key] === s.year)) return false;    
  (s._mgpE = s._mgpE || []).push({ k: key, d: d || {}, once });
  return true;
}
function evScene(s, key, d) {
  const def = PHASE[key], X = def.scene(s, d), job = d.job || def.job;
  return { kind: "event", tag: jobN(job), title: X.title, text: X.text, ...(X.rp || {}), onChoose: "sj_mgp", mgp: { k: key, d }, best: [], bg: X.bg, who: X.who, _sj: job, stem: "sj",
    choices: [{ t: X.yes, eff: {}, text: X.skip || (() => { try { return def.said?.(s, d, "mid"); } catch (e) { return ""; } })() || "반쯤 하다가 다음으로 미뤘다."     }, { t: X.no, eff: {}, text: X.noText || "" }] };
}
 
export function hookOf(s, sc, i, loose) {
  if (!ON || !s || !sc) return null;
  if (sc.choices?.[i]?.mgRep != null) return null;  
  if (sc.onChoose === "sj_mgp") { const def = PHASE[sc.mgp?.k]; return def && i === 0 && (loose || capOk(s)) ? { key: def.key, def, d: sc.mgp.d || {}, job: sc.mgp.d?.job || def.job } : null; }
  for (const def of Object.values(PHASE)) if (def.hook) { let d = null; try { d = def.hook(s, sc, i); } catch (e) { d = null; } if (d) return loose || capOk(s) ? { key: def.key, def, d, job: d.job || def.job } : null; }
  return null;
}
 
export function played(s, key, d, score, grade, o = {}) {
  const def = PHASE[key]; if (!ON || !def || !Number.isFinite(+score)) return [];
  const M = st(s), job = d?.job || def.job, x = clamp(+score, 0, 1), tier = tierOf(x), lines = [], first = !M.seen[key];
  grade = grade || gradeOf(x);
  M.seen[key] = (M.seen[key] || 0) + 1;
  if (!o.rep) M.last = { ...(M.last || {}), [key]: +x.toFixed(3) };  
  if (def.kind === "ev") {  
    if (M.y !== s.year) { M.y = s.year; M.n = 0; } M.n++; s.mgT = { ...(s.mgT || {}), [job]: s.t };
    lines.push(`${nameOf(s, key, d) || "미니게임"} ${grade}${o.rep ? " · 지난번처럼" : ""}`);
    try { if (x >= TIER.good) lines.push(...mgTrust(s, job)); lines.push(...mgStat(s, job, grade)); } catch (e) { console.warn("[미니게임 페이즈]", e); }
    if (!o.noFx) { try { const fn = tier === "great" ? def.great : tier === "good" ? def.good : tier === "mid" ? def.mid : def.fail; if (fn) fn(s, d, lines); } catch (e) { console.warn("[미니게임 페이즈]", key, e); } }
  }
  if (tier === "great" && def.card) M.q.push({ k: key, tp: "card", d, t: s.t });
  else if (tier === "fail" && def.ask) M.q.push({ k: key, tp: "ask", d, t: s.t });
  if (first && def.news) { M.news.push(def.news); try { log(s, def.news, "work"); } catch (e) {} }
  return lines;
}
 
export function okv(s, sc, i, v) {
  if (!ON || !s || !sc || sc.onChoose === "sj_mgp") return v;
  const P = s._mgp; let h = null;
  if (P) { h = hookOf(s, sc, i, true); if (!h || h.key !== P.k) { return v; } s._mgpA = { key: h.key, d: h.d, score: +P.score, grade: P.grade, rep: P.rep }; delete s._mgp; return +P.score >= TIER.good; }
  if (BOT_SC[BOT] != null) { h = hookOf(s, sc, i); if (h) { s._mgpA = { key: h.key, d: h.d, score: BOT_SC[BOT] }; return BOT === "great"; } }
  return v;
}
export function label(s, v) { const n = s?._mgpL; if (!n) return ""; delete s._mgpL; return `${n} · ${v ? "통했다" : "안 통했다"}`; }  
export function after(s, sc, i, v, lines) {  
  if (s) delete s._mgpL;
  const A = s?._mgpA; if (!A) return; delete s._mgpA; if (A.grade !== undefined && sc?.choices?.[i]?.check) s._mgpL = nameOf(s, A.key, A.d) || "미니게임";  
  try { lines.push(...played(s, A.key, A.d, A.score, A.grade, { noFx: true, rep: A.rep })); } catch (e) { console.warn("[미니게임 페이즈]", e); }
}
 
export function choose(s, r, i, v, sc) {
  const key = sc?.mgp?.k, def = PHASE[key], d = sc?.mgp?.d || {}; if (!ON || !def) return [];
  const P = s._mgp && s._mgp.k === key ? s._mgp : null; delete s._mgp;
  const x = P ? +P.score : BOT_SC[BOT] != null && capOk(s) ? BOT_SC[BOT] : null;  
  if ((i !== 0 && P == null) || x == null || !Number.isFinite(x)) { if (def.fold) def.fold.done(s, null); return []; }  
  const lines = played(s, key, d, x, P?.grade, { rep: P?.rep });
  let t = ""; try { t = def.said?.(s, d, tierOf(x)) || ""; } catch (e) {}
  if (def.fold) def.fold.done(s, x);  
  s._sceneText = t || "직접 나서서 끝까지 해냈다.";  
  return lines;
}
 
export const playN = (s, key) => (s?.mgp?.seen?.[key] || 0) + 1;  
 
export function repOf(s, key) {
  if (!REP_ON || BOT || !s?.mgp) return null;  
  const x = +s.mgp.last?.[key]; if (!Number.isFinite(x) || playN(s, key) < REP.from) return null;
  return clamp(Math.round(x * REP.k * 100) / 100, 0, 1);
}
 
export function deco(s, sc) {
  if (!REP_ON || !s || !sc?.choices?.length || sc.choices.some((c) => c?.mgRep != null)) return sc;
  for (let i = 0; i < sc.choices.length; i++) {
    let h = null; try { h = hookOf(s, sc, i); } catch (e) { h = null; } if (!h) continue;
    const x = repOf(s, h.key); if (x == null) return sc;
    const c0 = sc.choices[i], c = { t: `지난번처럼 한다 (${Math.round(x * 100)}점 · ${gradeOf(x)})`, eff: {}, text: "", mgRep: i };
    if (c0.cost != null) c.cost = c0.cost; if (c0.lock) c.lock = c0.lock;
    return { ...sc, choices: [...sc.choices, c] };
  }
  return sc;
}
 
export function repIdx(s, sc, i) {
  const c = sc?.choices?.[i]; if (c?.mgRep == null) return i;
  const j = c.mgRep; let h = null; try { h = hookOf(s, sc, j, true); } catch (e) { h = null; }
  const x = h ? repOf(s, h.key) : null;
  if (x != null) s._mgp = { k: h.key, score: x, grade: gradeOf(x), rep: 1 }; else delete s._mgp;
  return Number.isInteger(j) && sc.choices[j] ? j : i;
}

 
function cardScene(s, x) {
  const def = PHASE[x.k], job = x.d?.job || def.job, X = (x.tp === "card" ? def.card : def.ask)(s, x.d || {}); if (!X) return null;
  return { kind: "event", tag: jobN(job), title: X.title, text: X.text, onChoose: "sj_mgpc", mgp: { k: x.k, tp: x.tp, d: x.d }, best: [], bg: X.bg, who: X.who, _sj: job, stem: "sj",
    choices: X.choices.map((c) => ({ t: c.t, text: c.text || "", eff: c.eff || {} })) };
}
export function chooseCard(s, r, i, v, sc) {
  const m = sc?.mgp, def = PHASE[m?.k]; if (!ON || !def) return [];
  try { const X = (m.tp === "card" ? def.card : def.ask)(s, m.d || {}), c = X?.choices?.[i]; return (c?.run && c.run(s, m.d || {})) || []; } catch (e) { console.warn("[미니게임 페이즈]", e); return []; }
}
 
export function botPick(s, sc) { return sc.onChoose === "sj_mgpc" ? (sc.mgp?.tp === "card" && BOT === "great" ? 0 : sc.choices.length - 1) : 0; }

 
export function month(s, notes, scenes) {
  if (!ON || !s) return;
  const E = s._mgpE; delete s._mgpE; delete s._mgpA;
  const M = s.mgp;
  if (M?.news?.length) { for (const t of M.news) notes.push(t); M.news = []; }
  if (E?.length) for (const e of E) {  
    const def = PHASE[e.k], job = e.d.job || def?.job; if (!def || !def.scene || !isOn(s, job)) continue;
    if (def.fold && def.fold.auto(s, e.d, notes)) continue;  
    if (!capOk(s, true)) break;
    let sc = null; try { sc = evScene(s, e.k, e.d); } catch (err) { console.warn("[미니게임 페이즈]", e.k, err); }
    if (!sc) continue;
    const m = st(s); m.evT = s.t; if (e.once != null) m.once[e.k] = e.once; if (def.perYear) { m.yk = { ...(m.yk || {}), [e.k]: s.year }; m.ykT = { ...(m.ykT || {}), [e.k]: s.t }; }   scenes.push(sc); break;
  }
  if (M?.q?.length) {  
    const k = M.q.findIndex((x) => PHASE[x.k] && isOn(s, x.d?.job || PHASE[x.k].job));
    if (k < 0) M.q = []; else { const x = M.q.splice(k, 1)[0]; M.q = M.q.filter((y) => s.t - y.t < 6); let sc = null; try { sc = cardScene(s, x); } catch (err) { console.warn("[미니게임 페이즈]", x.k, err); } if (sc) scenes.push(sc); }
  }
  if (BOT_SC[BOT] != null && s.cal === 6) for (const def of Object.values(PHASE)) {  
    if (def.kind !== "pool") continue; const job = jobsOf(def).find((j) => isOn(s, j)); if (!job) continue;
    try { if (def.when && !def.when(s)) continue; played(s, def.key, { job }, BOT_SC[BOT]); } catch (e) {}
  }
}

 
 
export function clubKey(s, old) {
  if (!ON) return old;
  const c = s.mgC || {}; let best = old;
  for (const def of Object.values(PHASE)) if (def.kind === "club") { try { if (def.when && !def.when(s)) continue; } catch (e) { continue; } if ((c[def.key] || 0) <= (c[best] || 0)) best = def.key; }
  return best;
}

 
export function demoEv(s, key, d) { const def = PHASE[key]; if (!ON || !def?.scene) return null; try { return evScene(s, key, d || def.demo?.(s) || { job: def.job }); } catch (e) { console.warn(e); return null; } }
export function demoCard(s, key, tp, d) { const def = PHASE[key]; if (!ON || !def) return null; try { return cardScene(s, { k: key, tp, d: d || def.demo?.(s) || { job: jobsOf(def)[0] } }); } catch (e) { console.warn(e); return null; } }

 
const pc1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
const say = (o, tier) => o[tier] || o.mid || "";

 
 
 
const dealSteps = (d) => { const lo = Math.min(d.lo ?? d.pct, d.pct); return [0, 1, 2, 3].map((k) => +(d.pct - ((d.pct - lo) * k) / 3).toFixed(1)); };  
const DEAL_N = { pr: "파티는 도장 찍기 전", ucafe: "사장님은 흥정 중", airbnb: "인간 협상가", chicken: "치킨은 본사와 한판" };
const dealUnit = (s, d) => (d.job === "pr" ? s.pr?.rooms?.find((x) => x.id === d.id) : d.job === "airbnb" ? s.ab?.units?.find((x) => x.id === d.id) : d.job === "ucafe" ? s.uc?.stores?.find((x) => x.id === d.id) : s.chicken?.stores?.[0]) || null;
function dealCut(s, d, to, lines) {  
  const u = dealUnit(s, d); if (!u || !(d.was > 0) || u.rent !== d.now || !(to < d.pct)) return;
  u.rent = Math.round(d.was * (1 + to / 100)); lines.push(`${d.name || "가게"} 월세 인상 +${pc1(d.pct)}% → +${pc1(to)}% (새 월세 ${won(u.rent)})`);
}
 
 
export const DEAL_FOLD = { on: !(typeof process !== "undefined" && process.env?.DEALFOLD === "0"), from: 3, again: 96 };
const dealFold = {
  done(s, x) { const M = st(s), o = M.deal || { n: 0 }; M.deal = { n: (o.n || 0) + 1, x: x == null ? null : +x.toFixed(3), t: s.t }; },
  auto(s, d, notes) {
    const o = s.mgp?.deal; if (!DEAL_FOLD.on || !o || !(o.n >= DEAL_FOLD.from) || s.t - o.t >= DEAL_FOLD.again) return false;
    const who = d.job === "airbnb" ? "집주인" : "건물주", nm = d.name || "가게";
    if (o.x == null) { notes.push(`${nm}: 지난번처럼 서류대로 도장을 찍었다`); return true; }  
    const L = [], tier = tierOf(clamp(o.x * REP.k, 0, 1)), k = tier === "great" ? 3 : tier === "good" ? 2 : tier === "mid" ? 1 : 0; dealCut(s, d, dealSteps(d)[k], L);
    notes.push(L.length ? `지난번처럼 ${jo(who, "과", "와")} 마주 앉아 깎았다. ${L[0]}` : `${nm} 재계약: 지난번처럼 흥정했지만 이번엔 안 깎였다(월세 +${pc1(d.pct)}%, 새 월세 ${won(d.now)})`); return true;
  },
};
const dealStar = (s, d, v) => { const u = dealUnit(s, d); if (!u || typeof u.rating !== "number") return []; const hi = d.job === "ucafe" ? 4.95 : 5; if (d.job === "chicken") { for (const x of s.chicken.stores) x.rating = Math.min(hi, x.rating + v); } else u.rating = Math.min(hi, u.rating + v); return [`${d.job === "chicken" ? "매장" : u.name || "가게"} 별점 +${v.toFixed(2)}`]; };
 
const DEAL_UC = [
  { no: "도장을 찍었다. 고정비가 한 칸 올랐다." },
  { x: (n, y, p, w) => `건물주가 ${n}에서 커피를 한 잔 뽑아 앉는다. 제 카드로 뽑았으니 손님이다. 다 마시더니 가방에서 서류를 꺼낸다. 계약한 지 ${y}년, 월세를 ${p}% 올려 ${w}으로 하자는 서류다. 컵은 비었고 도장 자리도 비어 있다.`, no: "도장을 찍었다. 건물주가 컵을 분리수거까지 하고 갔다. 월세는 그대로 오른 값이다." },
  { x: (n, y, p, w) => `건물주가 ${n}에 와서 의자에 하나씩 앉아 본다. 네 번째 의자에서 계약이 ${y}년을 채웠다는 말을 꺼낸다. 편한 모양이다. 무릎 위 서류에는 월세 ${p}% 인상, ${w}이라고 적혀 있다. 도장은 아직 안 찍었다.`, no: "도장을 찍었다. 건물주가 제일 편한 의자를 알려 주고 갔다. 다음 달부터 월세가 오른다." },
  { x: (n, y, p, w) => `${n} 키오스크 옆에 봉투가 끼워져 있다. 손님 쪽지인 줄 알고 웃으며 폈다. 계약이 ${y}년을 채웠다는 건물주 서류다. 월세는 ${p}% 올려 ${w}. 도장 자리 옆에 '천천히 보세요'라고 적혀 있다. 건물주는 문밖에 서 있다.`, no: "도장을 찍어 봉투에 도로 넣었다. 봉투는 건물주가 가져가고 오른 월세는 남았다." },
];
const DEAL_SAID = {
  great: ["패를 한 장씩 내려놓을 때마다 숫자가 내려갔다. 딱 멈출 데서 멈추고 도장을 찍었다.", "옆 건물 월세를 적은 종이를 꺼냈다. 저쪽이 안경을 쓰고 두 번 읽었다. 숫자에 줄을 긋고 새로 적었다. 볼펜은 내 것이었다.", "할 말을 다 하고 가만히 있었다. 1분쯤 지나자 저쪽이 먼저 숫자를 내렸다. 그 1분 동안 나는 벽지 무늬를 셌다.", "그동안 낸 월세를 다 적은 종이를 폈다. 저쪽이 한참 넘겨 보더니 이런 사람은 오래 있어야 한단다. 더 내릴 데가 없는 숫자에 도장을 찍었다."],
  good: ["두 장이 통했다. 숫자를 깎고 도장을 찍었다.", "새는 수도 이야기가 먹혔다. 월세를 깎는 대신 수도는 내가 고치기로 했다. 고무 패킹 하나면 된다.", "저쪽이 계산기를 꺼내더니 숫자를 하나 지웠다. 나는 얼른 도장을 찍었다. 하나 더 지울 수 있었나 싶기는 하다."],
  mid: ["한 장만 통했다. 숫자를 조금 깎고 도장을 찍었다.", "조금 깎였다. 저쪽은 많이 깎아 줬다고 하고 나는 고맙다고 했다. 둘 다 그렇게 믿지는 않았다.", "말을 네 개 꺼내서 하나가 먹혔다. 제일 기대 안 한 말이었다. 숫자가 조금 내려간 서류에 도장을 찍었다."],
  fail: ["패가 통하지 않았다. 처음 숫자대로 도장을 찍었다.", "말할수록 저쪽 팔짱이 단단해졌다. 숫자는 그대로였다. 도장을 찍고 나오는데 할 말이 그제야 생각났다.", "깎아 달라고 했더니 저쪽도 은행 이자 이야기를 꺼냈다. 듣다 보니 내가 위로하고 있었다. 숫자는 처음 그대로다."],
};
const ucDeal = (s, d) => DEAL_UC[d.job === "ucafe" ? (s.mgp?.deal?.n || 0) % DEAL_UC.length : 0];
reg("deal1", {
  jobs: ["pr", "ucafe", "airbnb", "chicken"], job: "pr", kind: "ev", stat: "talk", tag: "재계약", fold: dealFold,  
  name: (s, d) => DEAL_N[d?.job] || "도장 찍기 전",
  head: (s, d) => (d.job === "chicken" ? "가맹 계약 갱신 날이 왔다" : "월세 재계약 날이 왔다"),
  sub: (s, d) => (d.job === "chicken" ? "본사 담당자가 조건표를 들고 왔다. 숫자는 아직 안 정해졌다." : `${d.job === "airbnb" ? "집주인이" : "건물주가"} 서류를 들고 왔다. 도장은 아직 안 찍었다.`),
  gain: "점수에 따라 이번 재계약 결과가 달라져요. 건너뛰면 보통 결과예요.",
  ctx: (s, d) => (d.bin && d.job === "ucafe" ? { bin: true, goal: "인상이 절반으로" } : d.bin ? { bin: true, goal: "재료비가 내려가요" } : { from: dealSteps(d)[0], to: dealSteps(d)[3], steps: dealSteps(d) }),
  scene: (s, d) => ({ title: "월세 재계약 날이 왔다", rp: d.job === "chicken" ? null : { rpF: { hint: `서류에는 월세를 ${pc1(d.pct)}% 올려 ${won(d.now)}으로 한다고 적혀 있다.` }, rpN: 1   }, bg: d.job === "pr" ? "partyroom" : d.job === "airbnb" ? "airbnb" : d.job === "ucafe" ? "ucafe" : undefined,
    text: ucDeal(s, d).x?.(d.name || "우리 매장", Math.round((d.months || 24) / 12), pc1(d.pct), won(d.now)) || `${d.name || "가게"} 계약이 ${Math.round((d.months || 24) / 12)}년을 채웠다. ${d.job === "airbnb" ? "집주인이" : "건물주가"} 서류를 들고 왔다. 서류에는 월세를 ${pc1(d.pct)}% 올려 ${won(d.now)}으로 한다고 적혀 있다. 도장은 아직 안 찍었다.`,
    yes: "마주 앉아 직접 흥정한다", skip: `흥정할 말을 세 개 적어 갔는데 차만 두 잔 마시고 나왔다. ${ucDeal(s, d).no}`, no: "서류대로 도장을 찍는다", noText: ucDeal(s, d).no }),
  hook(s, sc, i) {
    if (sc.onChoose === "uc_lease" && i === 1 && sc.f30) { const u = s.uc?.stores?.find((x) => x.id === sc.f30.id); return u ? { job: "ucafe", bin: 1, id: u.id, name: u.name, pct: sc.f30.up * 100 } : null; }
    if (sc.onChoose === "chb_ev" && sc.chb === "renew" && sc.choices?.[i]?.chbA === "nego") return { job: "chicken", bin: 1, nego: 2 };  
    return null;
  },
  great: (s, d, L) => dealCut(s, d, dealSteps(d)[3], L),
  good: (s, d, L) => dealCut(s, d, dealSteps(d)[2], L),
  mid: (s, d, L) => dealCut(s, d, dealSteps(d)[1], L),
  said: (s, d, t) => { const L = DEAL_SAID[t] || DEAL_SAID.mid; return L[(s.mgp?.deal?.n || 0) % L.length]; },  
  card(s, d) { const c = r5(20 * pi(s)), ch = d.job === "chicken";
    return { title: ch ? "담당자가 먼저 꺼낸 말" : `${d.job === "airbnb" ? "집주인이" : "건물주가"} 먼저 꺼낸 말`, bg: d.job === "pr" ? "partyroom" : undefined,
      text: ch ? "계약서를 챙기던 본사 담당자가 말했다. \"사장님 매장을 신메뉴 시범 매장으로 올려도 될까요? 하루 교육을 받으셔야 해요.\"" : d.job === "airbnb" ? "도장을 찍고 일어서는데 집주인이 불렀다. \"옥상 창고가 비어 있는데, 손님 짐 두는 데로 쓸래요? 선반 값만 내요.\"" : d.job === "ucafe" ? "도장을 찍고 일어서는데 건물주가 불렀다. \"1층 화장실 열쇠를 손님도 쓰게 해 줄까요? 청소비만 조금 보태요.\"" : "도장을 찍고 일어서는데 건물주가 불렀다. \"옆 칸 창고가 비는데, 풍선이랑 짐 두는 데로 쓸래요? 선반 값만 내요.\"",
      choices: [ch ? { t: "교육을 받는다 (스태미너 −6)", eff: { hp: -6 }, text: "하루를 통째로 본사 주방에서 보냈다. 새 메뉴판이 먼저 걸렸다.", run: (s2, d2) => dealStar(s2, d2, 0.03) } : { t: `쓴다 (−${won(c)})`, eff: { cash: -c, cashAs: `${jobN(d.job)} 비용` }, text: "선반을 짜 넣었다. 손님이 먼저 알아봤다.", run: (s2, d2) => dealStar(s2, d2, 0.03) },
        { t: "지금으로 충분하다", eff: {}, text: "고맙다고만 했다. 계약서는 서랍에 넣었다." }] }; },
  ask: (s, d) => ({ title: d.job === "chicken" ? "담당자의 문자" : `${d.job === "airbnb" ? "집주인" : "건물주"}의 문자`,
    text: d.job === "chicken" ? "저녁에 문자가 왔다. \"아까는 제가 말이 좀 셌죠. 다음 갱신 때도 사장님이랑 하고 싶은데, 괜찮으시죠?\"" : "저녁에 문자가 왔다. \"아까는 말이 좀 셌죠? 그래도 2년 더 같이 가는 거 맞죠?\"",
    choices: [{ t: "\"네, 잘 부탁드립니다\"라고 보낸다", eff: { mental: 1 }, text: "답장을 보내고 나니 마음이 좀 가라앉았다." }, { t: "내일 답하기로 한다", eff: {}, text: "휴대폰을 엎어 놓았다. 숫자는 이미 찍힌 뒤다." }] }),
  news: "재계약 자리에서 처음으로 직접 흥정했다.",
  demo: (s) => { const rm = s.pr?.rooms?.[0], u = s.ab?.units?.[0]; return rm ? { job: "pr", id: rm.id, name: rm.name, was: Math.round(rm.rent / 1.05), now: rm.rent, pct: 5, lo: 3, months: 24 } : u ? { job: "airbnb", id: u.id, name: u.name, was: Math.round(u.rent / 1.05), now: u.rent, pct: 5, lo: 3, months: 24 } : { job: "pr", name: "1호점", was: 200, now: 210, pct: 5, lo: 3, months: 24 }; },
});

 
 
export const BID = { up: 0.05, term: 12 };
export const bidUp = (c) => (ON && c?.mgp ? BID.up : 0);
export const bidTerm = (c) => { if (!ON || !c?.mgp) return 0; delete c.mgp; return BID.term; };
reg("carwash2", {
  job: "carwash", kind: "ev", stat: "num", tag: "재입찰", name: () => "입찰가 써 내기",
  head: () => "재입찰 공고가 떴다", sub: (s, d) => `${d.n || "법인"} 계약${d.k > 1 ? ` 등 ${d.k}건이 올해 안에` : "이 다음 달에"} 끝난다. 경쟁 두 곳도 서류를 넣는다.`  ,
  gain: "점수에 따라 다음 달 재입찰이 달라져요. 건너뛰면 보통 결과예요.",
  ctx: (s, d) => ({ cars: d.cars || 150, corp: d.n || "" }),
  scene: (s, d) => ({ title: "재입찰 공고가 떴다",
    text: `${jo(d.n || "법인", "과", "와")} 맺은 차량 관리 계약${d.k > 1 ? ` 등 ${d.k}건이 올해 안에` : "이 다음 달에"} 끝난다. ${d.k > 1 ? "발주처들이" : "발주처가"} 재입찰 공고를 냈다. ${d.k > 1 ? "모두 합쳐 " : ""}달마다 ${d.cars || 150}대, 경쟁 두 곳도 서류를 넣는다고 한다.`  ,
    yes: "입찰가를 직접 써 낸다", skip: "숫자를 세 번 지웠다가 가운데쯤 되는 값을 써냈다. 결과는 다음 달에 나온다.", no: "지난번 서류를 그대로 낸다", noText: "지난번 서류에 날짜만 바꿔 냈다. 결과는 다음 달에 나온다." }),
  great(s, d, L) { const c = s.carwash?.corps?.find((x) => x.id === d.cid); if (c) { c.mgp = 1; L.push("발주처가 서류를 맨 위에 올려 뒀어요(다음 달 재입찰에 유리)"); } },
  said: (s, d, t) => say({ great: "발주처가 보는 것만 골라 담고, 남는 것도 지켰다. 담당자가 서류를 맨 위에 올려 뒀다.", good: "무난한 값에 맞는 강점을 냈다. 결과는 다음 달에 나온다.", mid: "값이 조금 어긋났다. 결과는 다음 달에 나온다.", fail: "발주처가 보는 것과 다른 것을 내밀었다. 결과는 다음 달에 나온다." }, t),
  card: (s, d) => ({ title: "담당자가 덧붙인 말", text: `서류를 받던 ${d.n || "법인"} 담당자가 말했다. "옆 건물 주차장도 저희가 관리하는데, 다음 달 한 달만 같이 봐 주실 수 있어요? 해 보고 계속할지 정하시죠."`,
    choices: [{ t: "한 달 같이 본다 (다음 달 행동력 −1)", eff: { ap: -1, stat: { hands: 0.6, num: 0.4 } }, text: "낯선 주차장을 한 달 돌았다. 동선이 눈에 익었다." }, { t: "지금 대수에 집중한다", eff: {}, text: "약속한 대수부터 지키겠다고 했다. 담당자가 고개를 끄덕였다." }] }),
  ask: (s, d) => ({ title: "발주처의 전화", text: `${d.n || "법인"} 담당자가 전화했다. "써 내신 단가, 근거를 한 장으로 다시 보내 주실 수 있나요?"`,
    choices: [{ t: "밤에 다시 정리해 보낸다 (스태미너 −3)", eff: { hp: -3, stat: { num: 0.3 } }, text: "약품 값과 사람 값을 줄마다 나눠 적어 보냈다." }, { t: "전화로 설명한다", eff: {}, text: "십 분쯤 설명했다. 담당자가 받아 적는 소리가 들렸다." }] }),
  news: "재입찰 서류에 처음으로 직접 값을 써 냈다.",
  demo: (s) => { const c = s.carwash?.corps?.[0]; return { job: "carwash", cid: c?.id, n: c?.n || "한빛물산", cars: c?.cars || 160 }; },
});

 
reg("club2", {
  job: "club", kind: "club", stat: "charm", tag: "큰 모임", when: (s) => !!s.club?.kind && (s.club.stg?.sg ?? Math.min(4, (s.club.lv || 0) + 1)) >= 2,  
  head: (s, d) => d?.t || "새 얼굴이 여럿 온 날", sub: () => "새 회원 다섯이 한 줄씩 자기소개를 한다. 뒤풀이에서 이름을 불러 줄 수 있을까.",
  gain: "이름을 잘 불러 주면 회원 만족이 오르고 새 회원이 붙어요. 못 불러도 손해는 작아요. 건너뛰면 보통 결과예요.",
  card(s) { const c = r5(8 * pi(s)); return { title: "\"다음엔 친구랑 올게요\"", bg: "cafe", text: "뒤풀이가 끝날 무렵, 이름을 불러 준 새 회원이 다가왔다. \"다음 모임에 친구 한 명 데려와도 돼요? 자리가 있으면요.\"",
    choices: [{ t: `자리를 하나 더 잡아 둔다 (−${won(c)})`, eff: { cash: -c, cashAs: "모임 비용" }, text: "다음 모임 예약을 한 자리 늘렸다.", run: (s2) => { const C = s2.club; if (!C?.kind) return []; C.promo = (C.promo || 0) + 0.5; return ["다음 달에 새 회원이 더 와요"]; } }, { t: "이번엔 지금 인원으로 간다", eff: {}, text: "다음 분기에 꼭 부르겠다고 했다." }] }; },
  ask: () => ({ title: "조용히 빠진 한 명", bg: "cafe", text: "지난 모임에서 이름을 잘못 부른 회원이 단체방에서 말이 없다. 다음 모임 참석 투표에도 표시가 없다.",
    choices: [{ t: "따로 안부를 묻는다 (멘탈 −1)", eff: { mental: -1 }, text: "\"지난번엔 정신이 없었어요. 다음에 꼭 봬요.\" 한참 뒤에 웃는 얼굴이 돌아왔다.", run: (s2) => { const C = s2.club; if (!C?.kind) return []; C.sat = clamp((C.sat || 0) + 1, 0, 100); return ["회원 만족 +1"]; } }, { t: "다음 모임까지 기다린다", eff: {}, text: "이름표를 미리 만들어 두기로 했다." }] }),
  news: "새로 온 사람들의 이름을 처음으로 외워서 불렀다.",
});

 
reg("chicken4", {
  job: "chicken", kind: "pool", when: (s) => (s.chicken?.stores?.length || 0) >= 2,
  head: () => "세 군데서 전화가 한꺼번에 왔다",
  card(s) { const c = r5(25 * pi(s)); return { title: "점장이 꺼낸 말", text: "전화를 잘 넘긴 매장의 점장이 마감 뒤에 말했다. \"사장님, 다음 달은 제가 근무표까지 짜 볼게요. 수당만 조금 챙겨 주세요.\"",
    choices: [{ t: `한 달 맡긴다 (−${won(c)} · 다음 달 행동력 +1)`, eff: { cash: -c, cashAs: "치킨 비용", ap: 1 }, text: "근무표가 내 손을 떠났다. 저녁 한 번이 비었다." }, { t: "아직은 직접 짠다", eff: {}, text: "고맙다고 하고 근무표는 내가 쥐었다." }] }; },
  ask: () => ({ title: "별 하나 리뷰", text: "기다리게 한 손님이 리뷰를 남겼다. \"전화를 세 번 했는데 아무도 안 받네요.\" 답글 칸이 비어 있다.",
    choices: [{ t: "사과 답글에 쿠폰을 붙인다 (−2만)", eff: { cash: -2, cashAs: "치킨 비용" }, text: "\"다음 주문에 쓰실 쿠폰을 넣어 드렸습니다.\" 며칠 뒤 별이 세 개로 바뀌었다." }, { t: "사과 답글만 단다", eff: {}, text: "\"그날 세 매장 전화가 겹쳤습니다. 죄송합니다.\" 있는 그대로 적었다." }] }),
  news: "세 매장 전화를 처음으로 한꺼번에 받아 넘겼다.",
});

 
 
export const WIND = { cut: 1 };
 
export const CR_TX = [
  { t: "댓글 창이 시끄럽다", x: "'점 보는 데 돈 쓰면 호구'라는 글이 크게 퍼졌다. 내 계정에도 의심 댓글이 다섯 개 달렸다.", n: "'점 보는 데 돈 쓰면 호구'라는 글이 크게 퍼졌어요" },
  { t: "캡처 한 장이 돌았다", x: "'타로 상담 사기 수법 총정리'라는 캡처가 돌았다. 내 상품 문구와 닮은 줄에 빨간 동그라미가 쳐져 있다. 내 게시물에도 '여기도 그거죠?' 댓글이 달렸다.", n: "'타로 상담 사기 수법'이라는 캡처가 돌았어요" },
  { t: "박제된 예언", x: "다른 리더가 '올해 안에 결혼'이라고 못 박았다가 빗나간 리딩이 박제돼 퍼졌다. 사람들이 '타로 다 이런 거 아니냐'고 묻는다. 내 댓글 창도 덩달아 술렁인다.", n: "남의 빗나간 예언이 박제돼 퍼졌어요" },
  { t: "\"AI가 더 잘 맞던데요\"", x: "'AI 타로가 사람보다 정확하다'는 글이 추천 칸에 올랐다. 내 게시물에도 '공짜로 보면 되는데 왜 돈을 내요?' 댓글이 줄줄이 달렸다.", n: "'AI 타로가 사람보다 정확하다'는 글이 퍼졌어요" },
  { t: "아는 사람이 쓴 글", x: "예전에 같이 부스를 하던 리더가 익명 게시판에 글을 올렸다. 이름은 없지만 누가 봐도 내 이야기다. '후기는 다 지인'이라는 줄에 공감이 붙는다.", n: "예전에 같이 일하던 리더가 쓴 저격 글이 돌았어요" },
   
  { t: "댓글 창이 또 시끄럽다", x: "'타로 끊고 적금 든 후기'라는 글이 크게 퍼졌다. 조회 수가 적금 이자보다 빨리 는다. 내 계정에도 '여기도 끊으세요' 댓글이 다섯 개 달렸다.", n: "'타로 끊고 적금 든 후기'라는 글이 크게 퍼졌어요" },
  { t: "빙고 한 판", x: "'타로 리더가 꼭 하는 말'로 만든 빙고판이 돌았다. 내가 어제 쓴 말이 일곱 칸이다. 누가 내 게시물마다 '빙고'라고 댓글을 달고 있다.", n: "'타로 리더가 꼭 하는 말' 빙고판이 돌았어요" },
  { t: "3분 12초", x: "한 해 동안 빗나간 예언만 모은 영상이 올라왔다. 3분 12초에 내 말투를 흉내 내는 사람이 나온다. 나보다 잘한다. 내 댓글 창에 '3:12 보고 왔어요'가 줄줄이 달렸다.", n: "빗나간 예언만 모은 영상이 퍼졌어요" },
  { t: "\"고양이가 뽑은 게 낫던데요\"", x: "고양이가 발로 뽑은 카드가 다 맞았다는 영상이 추천 칸에 올랐다. 내 게시물에도 '고양이한테 배우세요' 댓글이 달렸다. 그 고양이는 상담비로 멸치를 받는다.", n: "'고양이가 뽑은 타로가 더 맞는다'는 영상이 퍼졌어요" },
  { t: "아는 사람이 또 쓴 글", x: "예전에 같이 부스를 하던 리더가 글을 또 올렸다. 제목이 '그때 그 사람 근황'이다. 이번에도 이름은 없는데 내가 까는 천 색깔까지 적혀 있다. '아직도 하네'라는 줄에 공감이 붙는다.", n: "예전에 같이 일하던 리더가 글을 또 올렸어요" },
];
export const crTx = (v) => CR_TX[((v | 0) % CR_TX.length + CR_TX.length) % CR_TX.length];
reg("tarot4", {
  job: "tarot", kind: "ev", stat: "talk", tag: "논란", name: () => "해명빨 댓글창",
  head: () => "의심하는 글이 크게 퍼졌다", sub: () => "내 계정 댓글 창에도 의심 댓글이 달리기 시작했다.",
  gain: "잘 답하면 바람이 일찍 가라앉아요. 못 해도 지금보다 나빠지지 않아요. 건너뛰면 보통 결과예요.",
  scene: (s, d) => ({ title: crTx(d?.v).t, bg: "online", text: `${crTx(d?.v).x} 서랍에는 환불 기록과 손님 후기, 상담 원칙을 적은 글이 있다.`,  
    yes: "댓글 창에 직접 답한다", skip: "환불 기록 한 장과 상담 원칙 한 줄을 올렸다. 물음표로 끝난 댓글 둘에만 답하고 창을 닫았다. 바람은 제 속도로 지나간다.", no: "가라앉을 때까지 둔다", noText: "알림을 껐다. 바람이 지나가기를 기다린다." }),
  great(s, d, L) { const T = s.tarot; if (T && (T.crT || 0) > 1) { T.crT = Math.max(1, T.crT - WIND.cut); L.push(`논란이 ${WIND.cut}달 일찍 가라앉아요`); } },
  said: (s, d, t) => say({ great: "증거를 맞는 댓글에만 붙이고, 싸움 거는 댓글은 그냥 뒀다. 지켜보던 사람들이 '좋아요'를 눌렀다.", good: "대부분 맞게 답했다. 댓글 창이 조금 조용해졌다.", mid: "절반쯤 맞게 답했다. 바람은 제 속도로 지나간다.", fail: "답이 자꾸 엇나갔다. 캡처가 돌았다. 바람은 제 속도로 지나간다." }, t),
  card: () => ({ title: "\"그래서 예약했어요\"", bg: "online", text: "댓글 창을 지켜보던 사람 둘이 쪽지를 보냈다. \"답하시는 걸 보고 믿음이 갔어요. 이번 달에 봐 주실 수 있나요?\"",
    choices: [{ t: "둘 다 받는다 (이번 달 상담 줄 +2)", eff: {}, text: "이번 달 예약 칸에 이름 둘을 적었다.", run: (s2) => { const T = s2.tarot; if (!T || T.lv < 2) return []; T.queue = (T.queue || 0) + 2; return ["상담 문의 +2건"]; } }, { t: "다음 달로 미룬다", eff: {}, text: "지금 줄부터 보겠다고 답했다. 기다리겠다는 답이 왔다." }] }),
  ask: () => ({ title: "다시 달린 댓글", bg: "online", text: "새 댓글이 달렸다. \"그래서 틀리면 환불은 해 주나요?\"",
    choices: [{ t: "환불 원칙 글을 맨 위에 고정한다 (멘탈 −1)", eff: { mental: -1, stat: { write: 0.3 } }, text: "원칙을 세 줄로 줄여 고정했다. 그 뒤로 같은 질문은 올라오지 않았다." }, { t: "답하지 않는다", eff: {}, text: "창을 닫았다. 내일 손님이 먼저다." }] }),
  news: "의심 댓글에 처음으로 하나하나 답했다.",
});

 
reg("vibe4", {
  job: "vibe", kind: "pool", when: (s) => { const lv = s.vibe?.lv || 0; return lv >= 2 && lv <= 4; },
  head: () => "새 의뢰가 들어왔다. 견적부터 내야 한다",
  card: () => ({ title: "의뢰인이 먼저 꺼낸 말", bg: "online", text: "납품 날, 의뢰인이 말했다. \"견적서대로 딱 나왔네요. 다음 달에 한 번, 고칠 곳 없나 봐 주실 수 있어요? 화면 하나 값은 드릴게요.\"",
    choices: [{ t: "봐 주기로 한다 (다음 달 행동력 −1)", eff: { ap: -1, stat: { sense: 0.6, num: 0.4 } }, text: "한 달 뒤 저녁 한 번을 그 앱에 썼다. 고친 곳은 두 군데였다." }, { t: "납품으로 끝낸다", eff: {}, text: "고칠 일이 생기면 그때 견적을 내겠다고 했다." }] }),
  ask: () => ({ title: "\"이것도 해 주시는 거죠?\"", bg: "online", text: "의뢰인 메시지가 왔다. \"아, 그리고 관리자 화면도 당연히 들어가는 거죠? 견적서엔 안 보이던데.\"",
    choices: [{ t: "이번만 넣어 준다 (스태미너 −4)", eff: { hp: -4 }, text: "주말 반나절을 더 썼다. 다음 견적서에는 줄을 하나 더 만들기로 했다." }, { t: "견적서를 다시 보낸다 (멘탈 −1)", eff: { mental: -1 }, text: "줄을 하나 더해 다시 보냈다. 답이 올 때까지 휴대폰을 자주 봤다." }] }),
  news: "의뢰 견적을 처음으로 줄마다 나눠 냈다.",
});

 
reg("buying2", {
  job: "buying", kind: "pool", when: (s) => { const B = s.buying; return !!B && (B.mode || 0) >= 2 && B.sub?.bx != null; },
  head: () => "한 손님의 물건이 한날 몰려 들어왔다",
  card: () => ({ title: "\"친구 것도 같이 돼요?\"", bg: "online", text: "상자를 받은 손님이 사진을 보냈다. \"하나도 안 깨졌어요. 다음 달에 친구 것도 같이 부탁해도 돼요? 목록은 제가 정리할게요.\"",
    choices: [{ t: "같이 받는다 (다음 달 행동력 −1)", eff: { ap: -1, stat: { num: 0.6, sense: 0.4 } }, text: "두 사람 물건을 한 상자에 맞춰 넣었다. 무게 선을 딱 맞췄다." }, { t: "한 사람씩 받는다", eff: {}, text: "주문서는 따로 받겠다고 했다. 손님이 알겠다고 했다." }] }),
  ask: () => ({ title: "파손 문의", bg: "online", text: "손님이 사진을 보냈다. 유리병 뚜껑에 금이 가 있다. \"이거 어떻게 해야 해요?\"",
    choices: [{ t: "사진을 받아 배송사에 접수한다 (멘탈 −1)", eff: { mental: -1 }, text: "접수 번호를 받아 손님에게 넘겼다. 다음부터는 유리병을 맨 위에 넣는다." }, { t: "뚜껑 값을 돌려준다 (−1만)", eff: { cash: -1, cashAs: "구매대행 비용" }, text: "뚜껑 값을 보냈다. 손님이 다음 주문 목록을 보내왔다." }] }),
  news: "한 손님의 물건을 처음으로 한 상자에 맞춰 넣었다.",
});

 
reg("webnovel4", {
  job: "webnovel", kind: "ev", stat: "write", tag: "완결", name: () => "작가님 떡밥이요", perYear: 1,  
  head: () => "완결이 코앞이다", sub: (s, d) => `'${d.n || "작품"}' 완결 원고를 쓰기 전에, 앞에 뿌린 떡밥부터 거둬야 한다.`,
  gain: "떡밥을 잘 거두면 독자가 알아봐요. 못 거둬도 지금보다 나빠지지 않아요. 건너뛰면 보통 결과예요.",
  ctx: (s, d) => ({ g: d.g || "", title: d.n || "" }),
  scene: (s, d) => ({ title: "완결을 앞둔 밤", bg: "home", text: `'${d.n || "작품"}' ${d.ep || 0}화. 완결까지 몇 화 안 남았다. 초반에 뿌려 둔 떡밥이 메모장에 여섯 줄 적혀 있다. 독자는 다 기억한다.`,
    yes: "떡밥 노트를 펴고 하나씩 거둔다", no: "흐름대로 쓴다", noText: "메모장을 덮고 원고 창을 열었다." }),
  said: (s, d, t) => say({ great: "여섯 줄을 다 제자리에 넣었다. 완결 화 댓글에 '1화의 그 장면이 여기서'가 달렸다.", good: "거의 다 거뒀다. 한 줄은 작가 후기에 적었다.", mid: "절반쯤 거뒀다. 나머지는 여운으로 남았다.", fail: "떡밥이 엉뚱한 자리에 들어갔다. 설정이 어긋났다는 댓글이 달렸다." }, t),
  card: () => ({ title: "긴 리뷰 하나", bg: "home", text: "완결 화에 긴 리뷰가 달렸다. \"떡밥을 다 거두는 작가는 처음 봤어요. 같은 세계관 외전, 써 주실 거죠?\" 좋아요가 계속 붙는다.",
    choices: [{ t: "작가 후기에 외전을 약속한다 (연재 피로 +6)", eff: { wn_tired: 6, wn_ret: 1 }, text: "\"외전으로 돌아오겠습니다.\" 약속이 한 줄 늘었다." }, { t: "고맙다는 답만 단다", eff: {}, text: "약속은 안 했다. 리뷰는 캡처해 뒀다." }] }),
  ask: () => ({ title: "\"그 떡밥은요?\"", bg: "home", text: "댓글이 달렸다. \"3화에 나온 그 열쇠는 결국 뭐였나요? 그냥 넘어간 건가요?\"",
    choices: [{ t: "작가 후기로 풀어 쓴다 (멘탈 −1)", eff: { mental: -1, stat: { write: 0.3 } }, text: "후기에 반 쪽을 더 썼다. \"이제 이해됐어요\"가 달렸다." }, { t: "다음 작품에서 답하겠다고 한다", eff: {}, text: "\"다음 이야기에서 다시 만나요.\" 그 댓글에 좋아요가 조금 붙었다." }] }),
  news: "완결을 앞두고 처음으로 떡밥 노트를 다 거뒀다.",
  demo: (s) => { const w = s.webnovel?.work; return { job: "webnovel", n: w?.n || "퇴사한 용사는 조용히 살고 싶다", ep: w?.ep || 92, g: w?.g || "" }; },
});

 
reg("insta6", {
  job: "insta", kind: "pool", when: (s) => (s.ins?.f || 0) >= 10000,
  head: () => "공구 예고 글에 반응이 몰렸다. 물량을 정해야 한다",
  card: () => ({ title: "\"2차는 없나요?\"", bg: "online", text: "물량이 딱 맞게 나갔다. 놓친 사람들이 쪽지를 보낸다. \"2차는 언제 해요?\" 하나하나 답하면 다음에도 찾아올 사람들이다.",
    choices: [{ t: "쪽지에 하나하나 답한다 (다음 달 행동력 −1)", eff: { ap: -1 }, text: "서른 통 넘게 답했다. \"다음엔 알림 켜 둘게요\"가 돌아왔다.", run: (s2) => { const I = s2.ins; if (!I) return []; I.fan = clamp((I.fan || 0) + 2, 0, 100); return ["팬심 +2"]; } }, { t: "공지 한 줄로 갈음한다", eff: {}, text: "\"다음 공구 때 다시 올게요.\" 공지를 올리고 창을 닫았다." }] }),
  ask: () => ({ title: "남은 상자", bg: "online", text: "물량이 어긋났다. 방 한쪽에 상자가 남았다. 어떻게 할까.",
    choices: [{ t: "팔로워 나눔으로 돌린다 (−3만)", eff: { cash: -3, cashAs: "인별 비용" }, text: "택배비만 내고 나눔을 열었다. 댓글 창이 오랜만에 훈훈했다." }, { t: "다음 공구 때까지 둔다", eff: {}, text: "상자를 베란다에 쌓았다. 다음엔 숫자를 한 번 더 세기로 했다." }] }),
  news: "공구 물량을 처음으로 직접 어림해 정했다.",
});
