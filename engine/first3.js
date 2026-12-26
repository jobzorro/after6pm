// 12-26 첫 석 달 묶음(대표 "1~2번 추천대로"): 첫날 퇴근 유형 딱지 · 첫 달 밤 편지 쓰기 · 2개월 차 지출 재판 방 · 3개월 차 영수증 달과 첫 통 · 서른과 마흔에 온 편지
// 스위치 D.F3_ON(끄기: 봇 F3=0 · 주소 -f3off). 글은 first3_data.js, 화면은 web/first3_ui.js(없으면 보통 장면 창으로도 끝까지 간다). 새 규칙 판(s.ob)만
// 돈은 건드리지 않는다(영수증은 이미 나간 생활비다). 딱지는 능력치를 바꾸지 않는다. 난수를 쓰지 않는다(판 씨앗 해시)
// 저장 s.f3 = { q 유형, w 바람, b 제발, lt 편지 쓴 달, tr [사건 번호], tv [판결], rs 영수증 벌, rc 남긴 영수증, y30, y40 받은 달, back 답장 }
// 2회차부터: 딱지는 다시 묻지 않는다. 지난 인생의 답장(s.ng.f3b)이 있으면 첫 달 밤에 서랍에서 나온다. 재판 사건과 영수증은 다른 벌
import * as D from "./defs.js";
import { QUIZ, TYPES, TRIAL, RCPT, LETTER as L } from "./first3_data.js";
export { QUIZ, TYPES };
const X = { log: () => {}, debt: () => 0, ppl: () => 0, rank: () => "", jo: (w) => w };
export function use(o) { Object.assign(X, o); }
export const on = (s) => !!D.F3_ON && !!s?.ob && !s.flags?.noProbation;
const h01 = (t) => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const V = (s) => (s.f3 ||= {});
const won1 = (v) => `${Math.round(v).toLocaleString("ko-KR")}원`;

// ── 퇴근 유형(첫날, 1회차) ──
export const quizDue = (s) => on(s) && s.t === 0 && (s.ng?.n || 1) === 1 && !V(s).q;
const TOT = {}; for (const q of QUIZ) for (const a of q.a) TOT[a[1]] = (TOT[a[1]] || 0) + 1;
export function typeOf(ans) { // ans = 물음마다 고른 답 번호. 유형마다 나올 수 있는 답 수가 달라(두세 번) 그 수로 나눠 견준다. 같으면 뒤에 고른 답의 유형
  const K = ans.map((i, q) => QUIZ[q]?.a[i]?.[1]).filter(Boolean), m = {}; for (const k of K) m[k] = (m[k] || 0) + 1;
  const sc = (k) => m[k] / TOT[k], top = Math.max(0, ...K.map(sc)); return K.filter((k) => sc(k) === top).pop() || null;
}
export function setType(s, k) { V(s).q = TYPES[k] ? k : "none"; if (TYPES[k]) X.log(s, `퇴근 유형: ${TYPES[k].n}. ${TYPES[k].s}`); return typeView(s); }
export function typeView(s) { const k = s?.f3?.q, T = TYPES[k]; return T ? { k, n: T.n, ic: T.ic, s: T.s, d: T.d, say: T[s.me.gender === "F" ? "F" : "M"] } : null; }

// ── 장면 ──
const SC = (s, o) => ({ kind: "event", onChoose: "f3", pace: "keep", now: 1, ...o });
const story1 = (s, o) => SC(s, { ...o, choices: [{ t: o.ok || "넘어간다", eff: {}, text: "" }] });
function askScene(s) {
  const b = s.ng?.f3b, dr = b && L.drawer[b];
  return SC(s, { f3: "w", tag: "첫 달 밤", title: "앞날로 부치는 편지", bg: "home", text: `${dr ? dr + "\n\n" : ""}${L.ask}`, choices: L.wish.map((x) => ({ t: x.t, eff: {}, text: "" })) });
}
const butScene = (s) => SC(s, { f3: "b", tag: "첫 달 밤", title: "제발 이것만은", bg: "home", text: `「${L.wish.find((x) => x.k === V(s).w).l}」\n\n${L.ask2}`, choices: L.but.map((x) => ({ t: x.t, eff: { mental: 2 }, text: `「${x.l}」\n\n${L.sealed}` })) });
function trialPick(s) { // 사건 셋: 판 씨앗으로 섞는다. 회차마다 다른 자리부터
  const n = s.ng?.n || 1, L2 = TRIAL.cases.map((c, i) => [i, h01(`${n > 1 ? "r" : ""}${s.seed}:f3t:${c.id}`)]).sort((a, b) => a[1] - b[1]).map((x) => x[0]); return L2.slice(0, 3);
}
function trialScene(s, i) {
  const v = V(s), c = TRIAL.cases[v.tr[i]], open = i === 0 ? TRIAL.judge[Math.floor(h01(`${s.seed}:f3j`) * TRIAL.judge.length)] + "\n\n" : "";
  return SC(s, { f3: "t", i, tag: "지출 재판 방", title: `사건 ${i + 1}. ${c.n} ${won1(c.amt)}`, bg: "home", cs: { n: c.n, amt: c.amt, w: c.w, open: open.trim() }, text: `${open}${c.w}`, choices: c.a.map((a) => ({ t: a.t, eff: a.m ? { mental: a.m } : {}, text: `${a.v}. ${a.r}`, v: a.v })) });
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
export function judge(s, k) { // 바라던 대로 됐나
  const c = s.co || {}, lv = !!s.fam?.spouse || Object.values(s.rel || {}).some((x) => x.lover);
  return k === "quit" ? !!(c.quit || c.fired) : k === "promo" ? (c.rank || 0) > 0 : k === "friend" ? X.ppl(s) >= 8 : k === "debt" ? X.debt(s) <= 0 : k === "alone" ? lv : k === "over" ? s.mental >= 50 && s.hp >= (s.hpMax || 100) * 0.4 : false;
}
const fill = (s, t) => String(t || "").split("{rank}").join(X.rank(s)).split("{ppl}").join(String(X.ppl(s)));
function lateText(s, B) { const v = V(s), one = (k, W) => `「${W.find((x) => x.k === k).l}」\n${fill(s, B.res[k][judge(s, k) ? "y" : "n"])}`; return `${B.open}\n\n${one(v.w, L.wish)}\n\n${one(v.b, L.but)}`; }
const y30Scene = (s) => { const v = V(s), r = v.rc != null ? rcpt(s)[v.rc] : null; return story1(s, { f3: "y30", tag: "편지", title: "스물일곱의 내가 보낸 편지", bg: "home", let: 1, text: `${lateText(s, L.y30)}${r?.[4] ? `\n\n지갑에서 영수증 한 장이 같이 나왔다. ${r[1]}, ${won1(r[2])}. ${r[4]}` : ""}\n\n${L.y30.end}`, ok: "편지를 접는다" }); };
const y40Scene = (s) => SC(s, { f3: "y40", tag: "편지", title: "마지막 한 통", bg: "home", let: 1, text: `${lateText(s, L.y40)}\n\n${L.y40.askBack}`, choices: L.y40.back.map((x) => ({ t: x.t, eff: { mental: 5 }, text: `「${x.l}」` })) });

// ── 달 마감(core.js endMonth, 시간이 흐른 뒤 · 장면을 고르기 전): nt = 막 시작한 달 ──
export function month(s, scenes) {
  if (!on(s) || s.over) return; const v = V(s), nt = s.t;
  if (nt === 1 && v.w == null) scenes.push(askScene(s));
  else if (nt === 2 && !v.tr) { v.tr = trialPick(s); v.tv = []; scenes.push(trialScene(s, 0)); }
  else if (nt === 3 && v.rc == null) { for (let i = scenes.length - 1; i >= 0; i--) { const x = scenes[i]; if (x && !x.kind && !x.now) scenes.splice(i, 1); } /* 이 달은 영수증으로만 지나간다: 가벼운 단막은 쉰다(본 것으로 치지 않아 뒤에 나온다) */ scenes.push(rcScene(s)); }
  if (v.w == null || v.b == null) return;
  if (nt >= 36 && nt < 60 && v.y30 == null) { v.y30 = nt; scenes.push(y30Scene(s)); } // 서른이 되는 달. 1회차는 3년 결산 바로 앞이라 갈림길에 서기 전에 읽는다(그래서 다음 달로 미루지 않는다)
  if (s.ended) return;
  if (nt >= 157 && nt < 180 && v.y40 == null) { v.y40 = nt; scenes.push({ ...y40Scene(s), now: undefined }); }
}
export function choose(s, i, sc) {
  const v = V(s), nx = (x) => s.sceneQ.unshift(x);
  if (sc.f3 === "w") { v.w = L.wish[i]?.k || L.wish[0].k; v.lt = s.t; if (s.ng?.f3b) delete s.ng.f3b; nx(butScene(s)); }
  else if (sc.f3 === "b") { v.b = L.but[i]?.k || L.but[0].k; X.log(s, "앞날로 편지를 한 통 부쳤다."); }
  else if (sc.f3 === "t") { v.tv.push(sc.choices[i]?.v || "집행유예"); if (sc.i < 2) nx(trialScene(s, sc.i + 1)); else nx(trialEnd(s)); }
  else if (sc.f3 === "r") { v.rc = i; const r = rcpt(s)[i]; X.log(s, `3월의 영수증 한 장을 지갑에 넣었다: ${r[1]} ${won1(r[2])}.`); if (v.w != null && v.b != null) nx(m3Scene(s)); }
  else if (sc.f3 === "y40") { v.back = L.y40.back[i]?.k || L.y40.back[0].k; X.log(s, "마흔의 내가 스물일곱에게 답장을 썼다."); }
  return [];
}
// 시험 주소: kind = letter · trial · rcpt · m3 · y30 · y40
export function demo(s, kind) { const v = V(s); if (kind === "letter") return askScene(s); v.w ||= "promo"; v.b ||= "alone"; if (kind === "trial") { v.tr = trialPick(s); v.tv = []; return trialScene(s, 0); } if (kind === "rcpt") return rcScene(s); v.rc ??= 3; return kind === "m3" ? m3Scene(s) : kind === "y30" ? y30Scene(s) : y40Scene(s); }
