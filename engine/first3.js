 
 
 
 
 
import * as D from "./defs.js";
import { QUIZ, TYPES, TRIAL, RCPT, LETTER as L } from "./first3_data.js";
export { QUIZ, TYPES };
const X = { tail: () => "", log: () => {}, debt: () => 0, ppl: () => 0, rank: () => "", jo: (w) => w };
export function use(o) { Object.assign(X, o); }
export const on = (s) => !!D.F3_ON && !!s?.ob && !s.flags?.noProbation;
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const V = (s) => (s.f3 ||= {});
const won1 = (v) => `${Math.round(v).toLocaleString("ko-KR")}원`;

 
export const quizDue = (s) => on(s) && s.t === 0 && (s.ng?.n || 1) === 1 && !V(s).q;
const TOT = {}; for (const q of QUIZ) for (const a of q.a) TOT[a[1]] = (TOT[a[1]] || 0) + 1;
export function typeOf(ans) {  
  const K = ans.map((i, q) => QUIZ[q]?.a[i]?.[1]).filter(Boolean), m = {}; for (const k of K) m[k] = (m[k] || 0) + 1;
  const sc = (k) => m[k] / TOT[k], top = Math.max(0, ...K.map(sc)); return K.filter((k) => sc(k) === top).pop() || null;
}
export function setType(s, k) { V(s).q = TYPES[k] ? k : "none"; if (TYPES[k]) X.log(s, `퇴근 유형: ${TYPES[k].n}. ${TYPES[k].s}`); return typeView(s); }
export function typeView(s) { const k = s?.f3?.q, T = TYPES[k]; return T ? { k, n: T.n, ic: T.ic, s: T.s, d: T.d, say: T[s.me.gender === "F" ? "F" : "M"] } : null; }

 
const SC = (s, o) => ({ kind: "event", onChoose: "f3", pace: "keep", now: 1, ...o });
const story1 = (s, o) => SC(s, { ...o, choices: [{ t: o.ok || "넘어간다", eff: {}, text: "" }] });
function askScene(s) {
  const b = s.ng?.f3b, dr = b && L.drawer[b];
  return SC(s, { f3: "w", tag: "첫 달 밤", title: "앞날로 부치는 편지", bg: "home", text: `${dr ? dr + "\n\n" : ""}${L.ask}`, choices: L.wish.map((x) => ({ t: x.t, eff: {}, text: "" })) });
}
const butScene = (s) => SC(s, { f3: "b", tag: "첫 달 밤", title: "제발 이것만은", bg: "home", text: `「${L.wish.find((x) => x.k === V(s).w).l}」\n\n${L.ask2}`, choices: L.but.map((x) => ({ t: x.t, eff: { mental: 2 }, text: `「${x.l}」\n\n${L.sealed}` })) });
function trialPick(s) {  
  const n = s.ng?.n || 1, L2 = TRIAL.cases.map((c, i) => [i, h01(`${n > 1 ? "r" : ""}${s.seed}:f3t:${c.id}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]); return L2.slice(0, 3);
}
const VT = { 유죄: ["벌은 한 달 금지다. 장바구니에서 14만 원어치를 뺐다.", "벌로 배달 앱을 지웠다. 다음 날 다시 깔았다. 그사이 8만 원이 안 나갔다.", "벌은 한 달 도시락이다. 20만 원이 남고 입맛이 없어졌다."], 집행유예: ["결제 창 앞에서 하루 묵히기로 했다. 5만 원어치가 묵다가 쉬었다.", "두 번 중 한 번만 사기로 했다. 3만 원이 남는다.", "반성문은 두 줄만 썼다. 7만 원짜리 반성문이다."], 무죄: ["무죄 기념으로 장바구니에 묵혀 둔 것을 다 샀다. 9만 원이다.", "판결문을 방패 삼아 6만 원을 더 썼다.", "풀려난 기념으로 저녁을 샀다. 14만 원이 나왔다."] };  
const VD = { 유죄: { mental: -3, cash: 14 }, 집행유예: { mental: -1, cash: 5 }, 무죄: { mental: 3, cash: -9 } };  
const VC = { 유죄: [14, 8, 20], 집행유예: [5, 3, 7], 무죄: [-9, -6, -14] };  
function trialScene(s, i) {
  const v = V(s), c = TRIAL.cases[v.tr[i]], strict = i > 0 && v.tv?.[0] === "무죄", open = i === 0 ? TRIAL.judge[Math.floor(h01(`${s.seed}:f3j`) * TRIAL.judge.length)] + "\n\n" : strict ? "판사: \"무죄는 하루에 한 번입니다.\"\n\n" : "";  
  return SC(s, { f3: "t", i, tag: "지출 재판 방", title: `사건 ${i + 1}. ${c.n} ${won1(c.amt)}`, bg: "home", cs: { n: c.n, amt: c.amt, w: c.w, open: open.trim() }, text: `${open}${c.w}`, choices: c.a.map((a) => (strict && a.v === "무죄" ? { ...a, v: "유죄", r: `검사가 앞 사건 영수증을 다시 올렸다. \"또 무죄를 달라고 합니다.\" 판사가 컵 받침을 쳤다.` } : a)).map((a) => ({ t: a.t, eff: VD[a.v] ? { ...VD[a.v], cash: VC[a.v][i] ?? VD[a.v].cash } : {}, text: `${a.v}. ${a.r}${VT[a.v]?.[i] ? " " + VT[a.v][i] : ""}`, v: a.v })) });
}
function trialEnd(s) {
  const v = V(s), g = v.tv.filter((x) => x === "무죄").length, b = v.tv.filter((x) => x === "유죄").length, T = TYPES[v.q], t = TRIAL.close[g > b ? "good" : b > g ? "bad" : "mid"];
  return story1(s, { f3: "te", tag: "지출 재판 방", title: "오늘 재판은 여기까지", bg: "home", tv: v.tv.slice(), text: `${t}${T?.chat ? `\n\n검사: "${T.chat}"` : ""}`, ok: "단톡방을 닫는다" });
}
export const rcpt = (s) => RCPT[Math.min(RCPT.length - 1, V(s).rs ?? 0)];
function rcScene(s) {
  const v = V(s); v.rs = (s.ng?.n || 1) > 1 ? ((s.ng.n - 1) % RCPT.length) : 0;
  return SC(s, { f3: "r", tag: "3월", title: "주머니에서 나온 영수증", bg: "home", rc: rcpt(s).map((x) => x.slice(0, 4)), text: "한 달이 아홉 장으로 남았다. 한 장만 지갑에 넣기로 했다.", choices: rcpt(s).map((x) => ({ t: `${x[0].split(" ")[0]} ${x[1]} ${won1(x[2])}`, eff: { mental: 2 }, text: `${x[3]}\n\n이 한 장을 지갑에 넣었다. 나머지 여덟 장은 버렸다.` })) });
}
const m3Scene = (s) => story1(s, { f3: "m3", tag: "편지", title: "1월의 내가 보낸 편지", bg: "home", let: 1, text: `${L.m3.open}\n\n「${L.m3.body[V(s).w]}」\n\n${L.m3.end}`, ok: "편지를 접는다" });
export function judge(s, k) {  
  const c = s.co || {}, lv = !!s.fam?.spouse || Object.values(s.rel || {}).some((x) => x.lover);
  return k === "quit" ? !!(c.quit || c.fired || c.move?.why === "full"  ) : k === "promo" ? (c.rank || 0) > 0 : k === "friend" ? X.ppl(s) >= 8 : k === "debt" ? X.debt(s) <= 0 : k === "alone" ? lv : k === "over" ? s.mental >= 50 && s.hp >= (s.hpMax || 100) * 0.4 : false;
}
const fill = (s, t) => String(t || "").split("{rank}").join(X.rank(s)).split("{ppl}").join(String(X.ppl(s)));
function lateText(s, B) { const v = V(s), one = (k, W) => `「${W.find((x) => x.k === k).l}」\n${fill(s, B.res[k][judge(s, k) ? "y" : "n"])}`; return `${B.open}\n\n${one(v.w, L.wish)}\n\n${one(v.b, L.but)}`; }
const y30Scene = (s) => { const v = V(s), r = v.rc != null ? rcpt(s)[v.rc] : null; return story1(s, { f3: "y30", tag: "편지", title: "스물일곱의 내가 보낸 편지", bg: "home", let: 1, text: `${lateText(s, L.y30)}${r?.[4] ? `\n\n지갑에서 영수증 한 장이 같이 나왔다. ${r[1]}, ${won1(r[2])}. ${r[4]}` : ""}${X.tail(s)  }\n\n${L.y30.end}`, ok: "편지를 접는다" }); };
const y40Scene = (s) => SC(s, { f3: "y40", tag: "편지", title: "마지막 한 통", bg: "home", let: 1, text: `${lateText(s, L.y40)}\n\n${L.y40.askBack}`, choices: L.y40.back.map((x) => ({ t: x.t, eff: { mental: 5 }, text: `「${x.l}」` })) });

 
export function month(s, scenes) {
  if (!on(s) || s.over) return; const v = V(s), nt = s.t;
  if (nt === 1 && v.w == null) scenes.push(askScene(s));
  else if (nt === 2 && !v.tr) { v.tr = trialPick(s); v.tv = []; scenes.push(trialScene(s, 0)); }
  else if (nt === 3 && v.rc == null) { for (let i = scenes.length - 1; i >= 0; i--) { const x = scenes[i]; if (x && !x.kind && !x.now) scenes.splice(i, 1); }   scenes.push(rcScene(s)); }
  if (v.w == null || v.b == null) return;
  if (nt >= 36 && nt < 60 && v.y30 == null) { v.y30 = nt; scenes.push(y30Scene(s)); }  
  if (s.ended) return;
  if (nt >= 157 && nt < 180 && v.y40 == null) { v.y40 = nt; scenes.push({ ...y40Scene(s), now: undefined }); }
}
export function choose(s, i, sc) {
  const v = V(s), nx = (x) => s.sceneQ.unshift(x);
  if (sc.f3 === "w") { v.w = L.wish[i]?.k || L.wish[0].k; v.lt = s.t; if (s.ng?.f3b) delete s.ng.f3b; nx(butScene(s)); }
  else if (sc.f3 === "b") { v.b = L.but[i]?.k || L.but[0].k; X.log(s, "앞날로 편지를 두 통 부쳤다."); const m = X.memo?.(s); if (m) nx(m); }
  else if (sc.f3 === "t") { v.tv.push(sc.choices[i]?.v || "집행유예"); if (sc.i < 1  ) nx(trialScene(s, sc.i + 1)); else nx(trialEnd(s)); }
  else if (sc.f3 === "r") { v.rc = i; const r = rcpt(s)[i]; X.log(s, `3월의 영수증 한 장을 지갑에 넣었다: ${r[1]} ${won1(r[2])}.`); if (v.w != null && v.b != null) nx(m3Scene(s)); }
  else if (sc.f3 === "y40") { v.back = L.y40.back[i]?.k || L.y40.back[0].k; X.log(s, "마흔의 내가 스물일곱에게 답장을 썼다."); }
  return [];
}
 
export function demo(s, kind) { const v = V(s); if (kind === "letter") return askScene(s); v.w ||= "promo"; v.b ||= "alone"; if (kind === "trial") { v.tr = trialPick(s); v.tv = []; return trialScene(s, 0); } if (kind === "rcpt") return rcScene(s); v.rc ??= 3; return kind === "m3" ? m3Scene(s) : kind === "y30" ? y30Scene(s) : y40Scene(s); }
