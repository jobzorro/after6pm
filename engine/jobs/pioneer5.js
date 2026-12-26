// 취미 개척 5묶음 '취미로 돈 버는 길 넷'(12-25 대표 "꼭 취미개척은 사람을 모아서 하는게 아니어도 좋아 … 취미가 돈이 될 수있는 그런 새로운 길을 개척한다는 느낌" → 시안 docs/design/(26-12-25) 취미모임_취미개척_개편안_v1.html → "파이어율은 35%~40% 사이로 해줘, 나머진 추천대로")
//   가르친다(teach) = 1~4묶음 그대로 + 실험·개척 지도 · 만든다(make) · 기록한다(log) · 봐 준다(care) = 이 파일이 달 마감·행동·값을 모두 맡는다(모임·클래스·운영진·유행·첫 세 명은 안 돈다)
//   모든 길: 달마다 실험 하나(셋 중 고름) → 먹히면 개척 지도에 칸으로 남아 달마다 돈, 망하면 막힌 칸. 산 사람들의 말 한 줄이 다음 달 단서(손님 취향 다섯 가지 가운데 둘을 좋아하고 하나를 싫어한다. 등급이 오르면 찾아오는 사람이 달라져 취향도 바뀐다)
//   한 번 고른 길은 못 바꾼다. 10년 차 '이걸 다른 거랑 섞어볼까?'에서 둘째 길(k2)의 실험을 더할 수 있다(pioneer4.js mixScene)
// 스위치 D.PNW_ON(defs.js. 끄기: 봇 PNW=0 · 주소 -pnwoff → 4묶음과 같다). 돈 단위 만원. 글은 pw/<길>.js. 순환 import: 맨 위에서 pioneer.js 값을 쓰지 않는다
// 저장(s.pioneer.wy): k 길 · t 고른 달 · c 지도 칸 { 실험 id: { v 1~3 먹힌 크기 · 0 망함, t } } · o 이번 달 보기 { t, L [{ id, m new|fix|grow }], d 한 것 } · kn 지금 손님 취향 중 말로 들은 것 { tag: 1|-1 } · ep 취향 묶음 · rx 마지막 반응 글
//   n 만든 것·쓴 것·봐 준 것 누적 · st 만들어 둔 것 · ord 밀린 주문 · lib 쌓인 기록 · sub 구독자 · ng 잘못된 일 · hn 서하늬가 온 달 · k2 둘째 길
import * as D from "../defs.js";
import { log, won, jo, gainStat, CHAR, ensureRel, meetScene, isGone, mod } from "../core.js";
import * as SYN from "../syn.js";
import * as HL from "../heroine.js";
import * as PN from "./pioneer.js";
import * as P4 from "./pioneer4.js";
import { TX, WK, KS, TAGS, MN5, DEV5 } from "./pioneer5_ev.js"; // 자료(pioneer.js 가 맨 위에서 읽는 것은 모두 거기에 있다)
import SOLO from "./pw/solo.js"; // 다른 파일 글을 바꿔 끼우는 표
export { TX, WK, KS, TAGS, MN5, DEV5 };

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const pi = (s) => SYN.pi(s);
const env = (k) => (typeof process !== "undefined" && process.env?.[k] ? JSON.parse(process.env[k]) : null);
const hashN = (x) => { let h = 2166136261; for (const c of String(x)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; return (h ^ (h >>> 13)) >>> 0; };
const u01 = (x) => (hashN(x) % 100003) / 100003;
const r1 = (v) => Math.round(v * 10) / 10;


// 손잡이(봇 시험: PWB='{"make":{"p":[…]}}'). 숫자는 봇으로 맞춘다
export const PW_BAL = {
  ex: { base: 0.5, up: 0.34, dn: 0.36, sk: 400, fix: 0.15, grow: 0.1, cost: [0, 1, 2, 4, 6, 9], fame: 0.8, fans: 1, sk1: 1, again: 10, cool: 54, gk: [0, 0.4, 0.7, 1.2, 1.9, 2.6], k2: 0.8 },
  cell: { teach: 0.15, make: 1.3, log: 0.8, care: 1.2 },
  works: 4, full: 4, ev: { p: 0.26, gap: 4, again: 72 }, decay: 0.008,
  sk: 0.32, fm: 0.4,
  need: { make: { g2: 20, g4: 300, g5: 800 }, log: { g2: 20, g4: 300, g5: 900 }, care: { g2: 14, g4: 90, g5: 260 } },
  make: { q: [0, 2.6, 3.4, 4.6, 6, 7.5], qSk: 160, p: [0, 1.15, 1.8, 3, 4.15, 5.1], mat: 0.32, step: [1, 1.18, 1.36], d0: [0, 6, 11, 19, 30, 42], dF: 0.22, dFm: 0.12, stepD: 0.16, ord: 0.6, fan: 0.1, out: 0.035, kit: 0.38, adv: 14, ws: 0.28 },
  log: { cap: [0, 150, 400, 850, 1400, 2100], lib: 1, libSk: 140, sub0: 1.1, subL: 0.03, subF: 45, out: 0.045, idle: 0.03, p: [0, 0, 0.05, 0.105, 0.115, 0.125], step: [1, 1.2, 1.4], stepO: 0.012, tip: 0.02, book: 6, roy: 0.3, media: 0.16, ws: 0.2 },
  care: { q0: [0, 1.6, 2.6, 3.4, 4.2, 5], qF: 0.02, qFm: 160, cap: 9, p: [0, 3.8, 7.3, 14.5, 21.9, 29.6], pSk: 170, step: [1, 1.18, 1.36], stepQ: 0.13, bad: 0.2, badSk: 480, badMin: 0.03, fan: 0.45, out: 0.03, ret: 0.16, retMax: 8, retP: 4.5, adv: 14, ws: 0.3 },
  pas: 0.5,
};
{ const o = env("PWB"); if (o) for (const [k, v] of Object.entries(o)) if (v && typeof v === "object" && !Array.isArray(v) && PW_BAL[k]) { for (const [a, b] of Object.entries(v)) if (b && typeof b === "object" && !Array.isArray(b) && PW_BAL[k][a]) Object.assign(PW_BAL[k][a], b); else PW_BAL[k][a] = b; } else PW_BAL[k] = v; }

// ───────── 상태 ─────────
export const on = () => !!D.PNW_ON;
export const wk = (s) => (D.PNW_ON && s?.pioneer?.wy?.k) || "teach";
export const solo = (s) => wk(s) !== "teach";
export const W5 = (s) => WK[wk(s)];
const Y = (s) => s.pioneer?.wy || null;
export const W0 = (k, t) => ({ k, t, c: {}, o: null, kn: {}, ep: null, rx: "", n: 0, st: 0, ord: 0, lib: 0, sub: 0, ng: 0 });
export const needWay = (s) => { const T = s.pioneer, g = T?.groups?.[0]; return !!D.PNW_ON && !!g?.hb && !g.old && !T.wy; };
// 예전 저장: 이미 모임을 만든 판은 가르친다 길(다니던 취미 길도). 취미만 고르고 이름을 안 지은 판은 길부터 고른다
export function ensure(s) { const T = s.pioneer, g = T?.groups?.[0]; if (!D.PNW_ON || !T || T.wy) return; if (g?.made || g?.old) T.wy = W0("teach", g.t0 ?? s.t); }
export const GR5 = (s, n) => (n === 3 ? W5(s).job : PN.GR[n]);
export const devOf = (s) => (solo(s) ? DEV5[wk(s)] : PN.DEV);
export const has = (s, k) => !!s.pioneer?.dev?.[k];
export const jobName = (s) => { const T = s.pioneer, g = T?.groups?.[0]; return (g && TX[wk(s)]?.hob?.[g.hb]?.n) || PN.hobOf(g)?.n || ""; };
const co5 = (s) => (!PN.atCo(s) || (s.pioneer?.g || 0) >= 5 ? 1 : PN.CO.side);

// ───────── 글 채우기: {nm} 「이름」 · {hob} 취미 이름 · {nm:을} 조사 ─────────
const J = { 을: ["을", "를"], 이: ["이", "가"], 은: ["은", "는"], 과: ["과", "와"], 으로: ["으로", "로"], 이랑: ["이랑", "랑"] };
export function fmt(s, x) {
  const g = s.pioneer?.groups?.[0], W = { nm: `「${g?.nm || "내 취미"}」`, hob: PN.hobOf(g)?.n || "이 취미" };
  return String(x ?? "").replace(/\{(nm|hob)(?::([가-힣]+))?\}/g, (m, k, p) => (p && J[p] ? jo(W[k], J[p][0], J[p][1]) : W[k]));
}
const fc = (s, c) => (c.check ? { ...c, t: fmt(s, c.t), ok: { ...c.ok, text: fmt(s, c.ok.text) }, ng: { ...c.ng, text: fmt(s, c.ng.text) } } : { ...c, t: fmt(s, c.t), text: fmt(s, c.text) });

// ───────── 길 고르기 장면(취미를 고른 바로 뒤) ─────────
export function wayScene(s) {
  const g = s.pioneer?.groups?.[0], H = PN.hobOf(g); if (!g?.hb) return null;
  return { kind: "event", tag: "취미 개척", title: "이걸로 어떻게 돈을 벌까", bg: "home", onChoose: "pn_way", pnW: KS, pace: "keep",
    text: `메모장 첫 줄에 ${jo(H.n, "을", "를")} 적었다. 좋아하는 건 정했는데 그다음 줄이 비었다.\n\n이걸로 돈을 버는 사람은 찾아봐도 없다. 물어볼 데도 없다. ${s.pioneer?.fromCl ? "사람을 모으는 건 이미 해 봤다. 꼭 그 길이어야 하는 건 아니다." : "사람을 모을 수도 있고, 혼자 앉아서 할 수도 있다."}\n\n네 가지를 적고 한참 들여다봤다. 하나를 고르면 몇 년은 그것만 해야 한다.`,
    choices: KS.map((k) => ({ t: `${WK[k].ic} ${WK[k].n} · ${TX[k].hob[g.hb]?.n || WK[k].s}`, sub: WK[k].f, eff: {}, text: "" })) };
}
export function setWay(s, k) {
  const T = s.pioneer, g = T?.groups?.[0]; if (!D.PNW_ON || !WK[k] || !g?.hb || g.made || T.wy) return false;
  T.wy = W0(k, s.t); log(s, `${jo(PN.hobOf(g).n, "으로", "로")} 돈 버는 길을 정했다. ${WK[k].n}.`, "work"); return true;
}
// 10년 차 둘째 길
export function way2Scene(s) {
  const T = s.pioneer, g = T?.groups?.[0]; if (!D.PNW_ON || !T?.wy || T.wy.k2 || g?.old) return null; const L = KS.filter((k) => k !== T.wy.k);
  return { kind: "event", tag: "취미 개척", title: "둘째 길", bg: "studio", onChoose: "pn_way2", pnW: [...L, null], pace: "keep",
    text: fmt(s, `{nm:을} 처음 적었던 메모장을 꺼냈다. 그때 적은 네 줄이 그대로 있다. 하나에 동그라미가 쳐져 있고, 나머지 셋은 십 년째 그대로다.\n\n지금은 물어볼 사람이 나밖에 없다. 하던 건 그대로 하고, 동그라미를 하나 더 쳐 봐도 될 것 같다.`),
    choices: [...L.map((k) => ({ t: `${WK[k].ic} ${WK[k].n} · ${TX[k].hob[g.hb]?.n || WK[k].s}`, eff: {}, text: "" })), { t: "동그라미는 하나로 둔다", eff: {}, text: "" }] };
}
export const choose = {
  pn_way(s, r, i, ok, sc) { const k = sc?.pnW?.[i], g = s.pioneer?.groups?.[0]; if (!setWay(s, k)) return []; s._sceneText = fmt(s, TX[k].hob[g.hb]?.x || WK[k].f); return [`${WK[k].ic} ${WK[k].n} · ${TX[k].hob[g.hb]?.n || ""}`, "보드에서 이름을 지어요"]; },
  pn_way2(s, r, i, ok, sc) {
    const T = s.pioneer, k = sc?.pnW?.[i]; if (!k || !T?.wy || T.wy.k2) { s._sceneText = "메모장을 덮었다. 하나를 십 년 한 것도 대단한 일이다."; return []; }
    T.wy.k2 = k; T.wy.o = null; log(s, `둘째 길을 열었다. ${WK[k].n}.`, "work");
    s._sceneText = fmt(s, `동그라미를 하나 더 쳤다. '${WK[k].n}'. 십 년 만에 다시 첫 달이다.\n\n물어볼 데가 없는 건 그때와 같다. 다른 건 하나다. 망해도 되는 방법을 이제 안다.`); return [`${WK[k].ic} 둘째 길 · ${WK[k].n}`, "해 볼 것이 늘었어요"];
  },
};

// ───────── 실험 · 개척 지도 ─────────
const EXB = () => PW_BAL.ex;
export const expList = (s) => { const y = Y(s); return !y ? [] : [...TX[y.k].exp, ...(y.k2 ? TX[y.k2].exp : [])]; };
export const expOf = (s, id) => expList(s).find((e) => e.id === id) || null;
const epOf = (s) => { const g = s.pioneer?.g || 1; return g <= 2 ? 0 : g === 3 ? 1 : 2; };
// 지금 손님 취향: 다섯 가운데 둘을 좋아하고 하나를 싫어한다(쉬움과 깊이를 같이 좋아하지는 않는다)
export function taste(s) {
  const T = s.pioneer, b = `${s.seed}:${s.ng?.n || 1}:pw:${T.t0 ?? 0}:${epOf(s)}`, L = [...TAGS].sort((x, y) => hashN(b + x) - hashN(b + y));
  let love = [L[0], L[1]]; if (love.includes("easy") && love.includes("deep")) love = [L[0], L[2]]; const rest = L.filter((x) => !love.includes(x)); return { love, hate: rest[hashN(b) % rest.length] };
}
export const cellV = (s, id) => { const y = Y(s), c = y?.c?.[id]; if (!c || !c.v) return 0; const k = TX[y.k].exp.some((e) => e.id === id) ? y.k : y.k2; return r1(PW_BAL.cell[k] * (1 + (c.v - 1) * 0.75) * EXB().gk[s.pioneer.g || 1] * (k === y.k ? 1 : EXB().k2) * co5(s) * pi(s)); };
export const mapV = (s) => r1(Object.keys(Y(s)?.c || {}).reduce((a, id) => a + cellV(s, id), 0));
export function chance(s, id, m) {
  const e = expOf(s, id), X = EXB(); if (!e) return 0; const t = taste(s);
  return clamp(X.base + (t.love.includes(e.tag) ? X.up : t.hate === e.tag ? -X.dn : 0) + (s.pioneer.skill || 0) / X.sk + (m === "fix" ? X.fix : m === "grow" ? X.grow : 0), 0.06, 0.95);
}
// 이번 달 보기 셋: 안 해 본 것 먼저, 다 해 봤으면 망한 것 고치기 · 먹힌 것 키우기. 들은 말이 있으면 그 취향의 보기가 꼭 하나 들어간다(난수를 쓰지 않는다)
export function opts(s) {
  const y = Y(s), g = s.pioneer?.groups?.[0]; if (!D.PNW_ON || !y || !g?.made) return []; if (y.o?.t === s.t) return y.o.L;
  const X = EXB(), key = (e) => hashN(`${s.seed}:${s.t}:${e.id}`), all = expList(s), L = [];
  const nw = all.filter((e) => !y.c[e.id]).sort((a, b) => key(a) - key(b)), fx = all.filter((e) => y.c[e.id]?.v === 0 && s.t - y.c[e.id].t >= X.again).sort((a, b) => key(a) - key(b)), gr = all.filter((e) => { const c = y.c[e.id]; return c?.v > 0 && c.v < 3 && s.t - c.t >= X.again; }).sort((a, b) => key(a) - key(b));
  const add = (e, m) => { if (e && L.length < 3 && !L.some((x) => x.id === e.id)) L.push({ id: e.id, m }); };
  const kn = Object.keys(y.kn || {}).find((k) => y.kn[k] === 1); if (kn) add(nw.find((e) => e.tag === kn), "new");
  add(nw.find((e) => !L.some((x) => expOf(s, x.id).tag === e.tag)), "new"); if (gr.length && nw.length < 12) add(gr[0], "grow"); add(fx[0], "fix");
  for (const e of nw) if (L.length < 3 && !L.some((x) => expOf(s, x.id).tag === e.tag)) add(e, "new"); for (const e of nw) add(e, "new"); for (const e of gr) add(e, "grow"); for (const e of fx) add(e, "fix");
  y.o = { t: s.t, L: L.sort((a, b) => key({ id: a.id + "#" }) - key({ id: b.id + "#" })), d: null }; return y.o.L;
}
export const exCost = (s) => Math.round(EXB().cost[s.pioneer.g || 1] * pi(s));
export const optT = (s, o) => { const e = expOf(s, o.id); return o.m === "fix" ? `다시 해 본다: ${e.n}` : o.m === "grow" ? `더 크게 한다: ${e.n}` : fmt(s, e.t); };
const NG_GROW = "더 크게 벌였다가 손이 모자랐다. 하던 만큼만 하기로 하고 짐을 다시 줄였다.";
function tryExp(s, r, id, boost) {
  const T = s.pioneer, y = Y(s), g = T.groups[0], o = opts(s).find((x) => x.id === id), e = expOf(s, id), X = EXB(), c = exCost(s), ok = r.chance(clamp(chance(s, id, o.m) * (boost > 1 ? 1.08 : 1), 0, 0.97));
  if (c) PN.book(s, "exp", MN5.ex, c); y.o.d = id; y.o.ok = ok ? 1 : 0;
  const old = y.c[id]?.v || 0, L = []; let tx;
  if (ok) { y.c[id] = { v: Math.min(3, old + 1), t: s.t }; PN.addFame(s, X.fame); PN.addSkill(s, X.sk1 * 0.5); addReg(s, X.fans * (1 + old * 0.5)); if (!solo(s)) g.fresh += 1; L.push(old ? `먹혔다 · '${e.n}' 칸이 커졌다` : `먹혔다 · 지도에 '${e.n}' 칸이 생겼다`, `달마다 +${won(cellV(s, id))}`);
    tx = o.m === "new" ? fmt(s, e.ok) : o.m === "fix" ? `지난번엔 망했던 일이다. 무엇이 틀렸는지 적어 둔 덕에 순서를 바꿔 봤다. 이번엔 됐다.` : `먹혔던 걸 두 배로 벌였다. 손은 두 배로 바빴고, 찾는 사람도 그만큼 늘었다.`; }
  else { if (!old) y.c[id] = { v: 0, t: s.t }; else y.c[id].t = s.t; PN.addSkill(s, X.sk1); L.push(old ? `안 커졌다 · '${e.n}' 칸은 그대로다` : `망했다 · 지도의 '${e.n}' 칸을 막아 뒀다`, "실력 +"); tx = o.m === "new" ? fmt(s, e.ng) : o.m === "fix" ? "다시 해 봐도 안 됐다. 이건 방법 탓이 아니었다." : NG_GROW; }
  // 반응 한 줄: 아직 못 들은 취향 하나를 말로 들려준다(다 들었으면 좋아하는 것 하나를 다시)
  const t = taste(s), un = [...t.love, t.hate].filter((k) => !y.kn[k]), k = un.length ? un[hashN(`${s.seed}:rx:${s.t}`) % un.length] : t.love[s.t % 2], up = t.love.includes(k), CL = TX[y.k].clue[k], P = up ? CL.up : CL.dn;
  y.kn[k] = up ? 1 : -1; y.rx = P[hashN(`${s.seed}:cl:${s.t}`) % P.length];
  return { lines: [...L, ...(c ? [`실험비 −${won(c)}`] : [])], msg: `${tx}\n\n${y.rx}`, pw: ok ? 1 : 0 };
}
// 등급이 올라 찾아오는 사람이 달라지면 들은 말을 새로 모은다
function epTick(s, notes) { const y = Y(s), e = epOf(s);
  { let c = null; for (const [id, x] of Object.entries(y.c)) if (x.v > 1 && s.t - x.t >= EXB().cool && (!c || x.t < c[1].t)) c = [id, x]; if (c) { c[1].v--; c[1].t = s.t - EXB().again; const E = expOf(s, c[0]); if (E) notes.push(`취미 개척: '${E.n}' 칸이 조금 식었다. 다들 익숙해진 모양이다.`); } } /* 오래된 칸은 한 달에 하나씩만 식는다(1 밑으로는 안 내려간다). 다시 키울 수 있다 */
  if (y.ep == null) { y.ep = e; return; } if (y.ep !== e) { y.ep = e; y.kn = {}; y.rx = ""; notes.push("취미 개척: 요즘은 다른 사람들이 찾아온다. 좋아하는 것도 전과 다르다."); } }

// ───────── 혼자 하는 세 길: 값 ─────────
const B5 = (s) => PW_BAL[wk(s)];
const HK = (s) => PN.hobOf(s.pioneer?.groups?.[0]) || {};
const pK = (s) => PN.wayOf(s.pioneer?.groups?.[0]).p;
const syn5 = (s, id) => (D.PN4_ON && SYN.on(s, id) ? 1 : 0);
export const worksOf = (s) => PW_BAL.works + (s.fullJob === "pioneer" ? PW_BAL.full : 0);
export const pxOf = (s) => { // 하나 값: 작품 · 구독료 · 진단비
  const T = s.pioneer, g = T.groups[0], G = T.g || 1, B = B5(s), H = HK(s), k = wk(s), st = B.step[g.fi || 0], P = pi(s) * co5(s);
  if (k === "make") return r1(B.p[G] * st * (H.kit || 1) ** 0.4 * (1 + T.skill / 300) * (pK(s).fee || 1) ** 0.5 * (has(s, "room") ? 1.1 : 1) * P);
  if (k === "log") return Math.round(B.p[G] * st * (H.vid || 1) ** 0.4 * (has(s, "page") ? 1.18 : 1) * P * 100) / 100;
  return r1(B.p[G] * st * (H.cls || 1) ** 0.4 * (1 + T.skill / B.pSk) * (pK(s).fee || 1) ** 0.5 * P);
};
export const mat5 = (s) => { const B = PW_BAL.make, G = s.pioneer.g || 1; return r1(B.p[G] * B.mat * (0.8 + (HK(s).mat || 0) * 0.25) * (has(s, "room") ? 0.8 : 1) * (syn5(s, "pn_by5") ? 0.85 : 1) * pi(s)); };
export const makeN = (s) => { const T = s.pioneer, B = PW_BAL.make; return Math.max(1, Math.round(B.q[T.g || 1] * (1 + T.skill / B.qSk) * (has(s, "bench") ? 1.35 : 1))); };
const itK = (s) => (D.PN4_ON ? P4.rcK(s) * P4.qK(s) : 1); // 12-26 혼자 하는 길: 전용 물건·숨은 특성(모집·문의 +4~8%)은 새로 찾는 사람에 붙는다
export const demand = (s) => { const T = s.pioneer, g = T.groups[0], B = PW_BAL.make; return (B.d0[T.g || 1] + g.fans * B.dF + T.fame * B.dFm) * itK(s) * (HK(s).kit || 1) ** 0.5 * (pK(s).kit || 1) ** 0.5 * (1 - B.stepD * (g.fi || 0)); };
export const badP = (s) => { const B = PW_BAL.care; return clamp((B.bad - s.pioneer.skill / B.badSk) * (HK(s).risk ? 1.15 : 1) * (has(s, "bag") ? 0.55 : 1), B.badMin, 0.4); };
export const wsFee5 = (s) => { const H = HK(s), W = pK(s); return Math.round((PN.PN_BAL.ws.fee * 0.8 + s.pioneer.skill * PN.PN_BAL.ws.sk) * (H.biz || 1) * (W.biz || 1) * co5(s) * pi(s)); };
function addReg(s, v) { const T = s.pioneer, g = T.groups[0], y = Y(s); if (wk(s) === "log") { y.sub = Math.max(0, (y.sub || 0) + v * 4); g.fans = Math.round(y.sub / 8); } else if (solo(s)) g.fans = Math.max(0, r1(g.fans + v)); if (solo(s)) T.peakFans = Math.max(T.peakFans || 0, Math.round(g.fans)); }
export const LINES = { // 시키는 일마다 나오는 말(연습·연구는 pioneer.js 것을 그대로 쓴다)
  log: ["작업한 순서를 사진 일곱 장으로 남겼다. 나중에 보니 이게 자랑거리다.", "어제 망한 걸 솔직하게 적어 올렸다. 저장 수가 하나 늘었다.", "처음 적었던 메모를 다시 올렸다. '원조'라는 댓글이 달렸다."],
  biz: { make: ["회사 창고 문이 열리고 상자 열 개가 들어갔다. 담당자가 자기 것도 하나 샀다.", "명절 선물로 나간다고 했다. 받는 사람 이름 중에 우리 팀장님이 있었다."], log: ["강당에서 망한 이야기만 한 시간 했다. 질문이 제일 많이 나온 날이라고 했다.", "사보에 두 쪽이 실렸다. 사진 속 내 손이 제일 크게 나왔다."], care: ["회사 창고를 통째로 봐 줬다. 담당자가 받아 적다가 팔이 아프다고 했다.", "회의실에 물건을 죽 늘어놓고 하나씩 봐 줬다. 대표가 마지막에 자기 집 것도 물었다."] },
};
const BIZ_N = { make: "단체 납품", log: "강연·기고", care: "회사 출장" };
export const bizN = (s) => BIZ_N[wk(s)] || "기업 워크숍";

// ───────── 행동 ─────────
export function can(s, id, arg) {
  if (!D.PNW_ON) return undefined; const T = s.pioneer, g = T?.groups?.[0], y = Y(s);
  if (id === "pn_way") return !g?.hb ? "먼저 취미를 골라요" : y ? "길은 하나만 골라요" : !WK[arg] ? "길을 고르세요" : null;
  if (id === "pn_make" && needWay(s)) return "먼저 길을 골라요";
  if (id === "pn_try") return !g?.made || !y ? "먼저 이름을 지어요" : y.o?.t === s.t && y.o.d ? "이번 달 실험은 했어요" : !opts(s).some((o) => o.id === arg) ? "해 볼 것을 고르세요" : s.cash < exCost(s) ? "돈이 모자라요" : null;
  if (id === "pn_work" && !solo(s)) return "이 길에서는 안 하는 일이에요";
  if (!solo(s) || !g?.made) return undefined;
  if (id === "pn_work") return T.meetM >= worksOf(s) ? "이번 달 몫은 다 했어요" : wk(s) === "care" && T.Q < 1 ? "들어온 부탁이 없어요" : null;
  if (["pn_meet", "pn_recruit", "pn_class", "pn_course", "pn_up", "pn_open2", "pn_make2", "pn_role", "pn_pay", "pn_thanks", "pn_close2"].includes(id)) return "이 길에서는 안 하는 일이에요";
  if (id === "pn_media") return wk(s) !== "log" ? "이 길에서는 안 하는 일이에요" : (T.g || 0) < 4 ? "그 분야 전문가부터" : T.bookOut ? "책은 이미 나왔어요" : null;
  if (id === "pn_log" && wk(s) === "log") return "기록은 '한 편 남기기'로 해요";
  return undefined;
}
export function act(s, r, id, arg, boost = 1) {
  const T = s.pioneer, y = Y(s), k = wk(s);
  if (id === "pn_way") { const g = T.groups[0]; if (!setWay(s, arg)) return { lines: ["길을 고르세요"], msg: "" }; return { lines: [`${WK[arg].ic} ${WK[arg].n} · ${TX[arg].hob[g.hb]?.n || ""}`, "이제 이름을 지어요"], msg: fmt(s, TX[arg].hob[g.hb]?.x || WK[arg].f) }; }
  if (id === "pn_try") return tryExp(s, r, arg, boost);
  if (!solo(s)) return null; const g = T.groups[0], B = B5(s);
  if (id === "pn_make") { const x = PN.make(s, arg); if (!x) return { lines: ["이름(2~12자)을 지어요"], msg: "" }; if (k === "log") y.sub = 3; PN.stageOf(s); return { lines: [`「${x.nm}」 시작`, `${WK[k].ic} ${WK[k].n} · ${jobName(s)}`, T.fromCl ? "모임에서 따라온 세 사람이 처음을 함께해요" : "이번 달 실험부터 하나 골라요"], msg: k === "make" ? "식탁 위를 다 치웠다. 오늘부터 여기가 작업대다." : k === "log" ? "첫 편을 보냈다. 받는 사람 셋. 셋 다 아는 이름이다." : "메모장에 적었다. '뭐든 봐 드립니다.' 뭐든이라는 말을 지웠다 다시 썼다." }; }
  const W = id === "pn_work" ? r.pick(TX[k].work) : "";
  if (id === "pn_work") {
    T.meetM++; g.meets++; PN.addSkill(s, PW_BAL.sk * boost); PN.addFame(s, PW_BAL.fm * (k === "log" ? 1.4 : k === "care" ? 0.7 : 0.8) * boost);
    if (k === "make") { const n = Math.max(1, Math.round(makeN(s) * boost)), c = r1(n * mat5(s)); y.st += n; PN.book(s, "exp", PN.MN.mat, c); return { lines: [`${n}개를 만들었다 · 만들어 둔 것 ${Math.floor(y.st)}개`, `재료값 −${won(Math.round(c))}`, `이번 달 ${T.meetM}/${worksOf(s)}`], msg: fmt(s, W) }; }
    if (k === "log") { const v = r1(B.lib * (0.7 + T.skill / B.libSk) * (has(s, "cam") ? 1.3 : 1) * boost); y.lib = r1(y.lib + v); y.n++; return { lines: [`기록 ${y.n}편째`, `이번 달 ${T.meetM}/${worksOf(s)}`], msg: fmt(s, W) }; }
    const two = has(s, "car") && T.Q >= 2 && r.chance(0.4) ? 2 : 1; let rev = 0, bad = 0;
    for (let i = 0; i < two; i++) { T.Q = Math.max(0, T.Q - 1); const f = pxOf(s) * boost; y.n++; if (r.chance(badP(s))) { bad++; y.ng++; } else { rev += f; T.studs += 1; addReg(s, B.fan); } }
    if (rev) PN.book(s, "inc", MN5.care, rev); if (bad) { const c = r1(pxOf(s) * 0.5 * bad); PN.book(s, "exp", PN.MN.etcx, c); T.fame = clamp(T.fame - 0.8 * bad, 0, 100); s.mental = clamp(s.mental - 2, 0, 100); }
    return { lines: [bad ? `일이 잘못됐다 · 값을 못 받고 −${won(Math.round(pxOf(s) * 0.5 * bad))} 물어 줬다` : `${two > 1 ? "두 집을 봐 줬다" : "한 집을 봐 줬다"} · +${won(Math.round(rev))}`, `남은 부탁 ${Math.floor(T.Q)}건 · 이번 달 ${T.meetM}/${worksOf(s)}`], msg: fmt(s, bad ? r.pick(TX.care.ngWork || [W]) : W) };
  }
  if (id === "pn_log") { PN.addFame(s, PN.PN_BAL.fmLog * (0.6 + ((s.st.write || 0) + (s.st.mkt || 0)) / 200) * boost); PN.addSkill(s, 0.15); return { lines: ["이름값 +"], msg: r.pick(LINES.log) }; }
  if (id === "pn_biz") { const f = wsFee5(s) * boost; T.wsQ = Math.max(0, T.wsQ - 1); PN.book(s, "inc", PN.MN.biz, f); PN.addFame(s, PN.PN_BAL.fmBiz); return { lines: [`${BIZ_N[k]} +${won(Math.round(f))}`, "이름값 +"], msg: r.pick(LINES.biz[k]) }; }
  if (id === "pn_media") { T.bookP += boost; PN.addFame(s, PN.PN_BAL.fmMedia); if (T.bookP >= PW_BAL.log.book) { T.bookOut = true; log(s, `「${g.nm}」 첫 책이 나왔다.`, "work"); return { lines: ["첫 책 출간", "달마다 인세가 들어와요"], msg: "서점 취미 코너 맨 아래 칸. 망한 이야기가 절반인 책이다. 그래도 내 이름이 등에 적혀 있다." }; } return { lines: [`원고 ${Math.min(PW_BAL.log.book, Math.floor(T.bookP))}/${PW_BAL.log.book}`], msg: "쌓인 기록에서 한 꼭지를 골라 다시 썼다. 그때는 왜 이렇게 말이 많았을까." }; }
  if (id === "pn_fee") { g.fi = arg === "down" ? Math.max(0, (g.fi || 0) - 1) : Math.min(B.step.length - 1, (g.fi || 0) + 1); return { lines: [`${k === "make" ? "하나 값" : k === "log" ? "한 달 구독료" : "한 건 값"} ${won(pxOf(s))}`], msg: g.fi >= 2 ? "값을 고쳐 적고 한참 화면을 못 봤다." : "값을 다시 정했다." }; }
  return null;
}

// ───────── 등급 조건 · 해금 ─────────
export function needOf(s, g) { // pioneer.js needOf 가 부른다(가르친다면 null)
  if (!solo(s)) return null; const T = s.pioneer, B = PN.PN_BAL, N = PW_BAL.need[wk(s)], K = W5(s), m = T.groups[0]?.meets || 0, it = (n, ok, now) => ({ n, ok, now }), sk = (v) => it(`실력 '${PN.cellOf(PN.SKILL_CELLS, v)}'`, T.skill >= v), fm = (v) => it(`이름값 '${PN.cellOf(PN.FAME_CELLS, v)}'`, T.fame >= v), pp = (v) => it(`${K.ppl} ${v}명`, T.studs >= v, `${Math.floor(T.studs)}/${v}`);
  return g === 2 ? [sk(B.g2.sk), it(`${K.cnt} ${N.g2}번`, m >= N.g2, `${m}/${N.g2}`)] : g === 3 ? [sk(B.g3.sk), fm(B.g3.fm)] : g === 4 ? [sk(B.g4.sk), fm(B.g4.fm), pp(N.g4)] : g === 5 ? [sk(B.g5.sk), fm(B.g5.fm), pp(N.g5)] : [];
}
const UL5 = {
  make: { 2: [["값 단계", "값을 올리거나 내려요. 올리면 덜 팔려요", "fee"]], 3: [["주문서", "못 만든 주문이 다음 달로 밀려요. 돌아가지 않고 기다려 줘요", "ord"], ["사업 장치", "작업대 · 일손 · 전용 작업실", "dev"]], 4: [["이름 붙은 세트", "손이 덜 가는 세트가 달마다 팔려요", "kit"], ["단체 납품", "가게와 회사에서 한꺼번에 사 가요", "biz"]], 5: [["도안 빌려주기", "다른 곳에서 내 도안으로 만들고 값을 내요", "adv"]] },
  log: { 2: [["후원", "읽는 사람들이 달마다 조금씩 보내 줘요", "tip"], ["구독료 단계", "값을 올리면 떠나는 사람도 늘어요", "fee"]], 3: [["유료 구독", "달마다 구독료가 들어와요", "sub"], ["사업 장치", "촬영 책상 · 구독 페이지 · 기록 창고", "dev"]], 4: [["첫 책", "쌓인 기록으로 원고를 써요. 나오면 달마다 인세", "book"], ["강연·기고", "회사와 잡지에서 불러요", "biz"]], 5: [["자료 판권", "쌓아 둔 기록을 빌려 쓰는 곳이 값을 내요", "media"]] },
  care: { 2: [["값 단계", "한 건 값을 올리거나 내려요. 올리면 부탁이 줄어요", "fee"]], 3: [["어려운 일", "남들이 포기한 것이 들어와요. 값이 크게 뛰어요", "hard"], ["사업 장치", "왕진 가방 · 예약 수첩 · 작은 차", "dev"]], 4: [["단골 계약", "달마다 들여다봐 주기로 한 집이 생겨요", "ret"], ["회사 출장", "회사에서 하루 불러요", "biz"]], 5: [["자문", "이름값이 높을수록 자문료가 붙어요", "adv"]] },
};
export const stgU = (s, n) => { if (!solo(s)) return null; const L = UL5[wk(s)][n]; return L ? { t: (z) => fmt(z, TX[wk(z)].stage[n]?.t || ""), L } : null; };
export const cineOf = (s, n) => (n >= 5 ? (["make", "log"].includes(wk(s)) ? `pn_${wk(s)}4` : "pn_g5") /* 12-26 QA: 5단계 글(박물관 전화 · 도서관)과 무대 그림이 안 맞던 것 */ : `pn_${wk(s)}${n}`);

// ───────── 사건 ─────────
const evL = (s) => TX[wk(s)].ev || [];
export const evTeach = (s) => (D.PNW_ON && !PN.isOld(s) && Y(s) && (s.pioneer.months || 0) >= 3 ? (TX.teach.ev || []).filter((e) => s.pioneer.evS?.[e.id] == null && (!["tc_cert", "tc_sleep", "tc_twin"].includes(e.id) || s.pioneer.groups[0].fans >= 6)).map((e) => ({ ...e, t: fmt(s, e.t), x: fmt(s, e.x), c: e.c.map((c) => fc(s, c)) })) : []); // 가르친다: 원래 사건 통에 같이 넣는다
export function evScene(s, id) { const e = Object.values(TX).flatMap((t) => t.ev || []).find((x) => x.id === id); return e ? { kind: "event", tag: "취미 개척", title: fmt(s, e.t), text: fmt(s, e.x), bg: "studio", choices: e.c.map((c) => fc(s, c)) } : null; }
// 글에 편 번호·개수가 나오는 사건은 그만큼 쌓인 뒤에만 · 한 번뿐인 사건
const EV_OK = { lg_reply: (y) => y.n >= 4, lg_oldhit: (y) => y.n >= 12, lg_wrong: (y) => y.n >= 10, lg_copy: (y) => y.n >= 16, lg_book: (y) => y.n >= 24, lg_star1: (y) => y.sub >= 60, lg_quit: (y) => y.n >= 20, cr_prev: (y) => y.n >= 8, cr_gone: (y, g) => !["vibe", "impro"].includes(g.hb), mk_shop: (y) => y.st >= 6, mk_market: (y) => y.st >= 6, mk_late: (y) => y.ord >= 3, mk_broken: (y, g) => y.n >= 6 && !["vibe", "zine", "plant"].includes(g.hb) };
const EV_ONE = ["lg_quit", "lg_aunt", "lg_star1", "lg_book", "mk_post", "cr_aunt", "cr_kid"];
function evPick(s) { // 안 본 것부터. 다 봤으면 여섯 해가 지난 것만(없으면 그달은 조용하다)
  const S = (s.pioneer.evS = s.pioneer.evS || {}), key = (e) => hashN(`${s.seed}:ev:${s.t}:${e.id}`), y = Y(s), g = s.pioneer.groups[0], L = evL(s).filter((e) => (!EV_OK[e.id] || EV_OK[e.id](y, g)) && !(S[e.id] != null && EV_ONE.includes(e.id))), f = L.filter((e) => S[e.id] == null), o = f.length ? f : L.filter((e) => s.t - S[e.id] >= PW_BAL.ev.again).sort((a, b) => S[a.id] - S[b.id]).slice(0, 3);
  return o.sort((a, b) => key(a) - key(b))[0] || null;
}
export function eff(s, e, out) {
  const y = Y(s); if (!D.PNW_ON || !y || !solo(s)) return; const T = s.pioneer;
  if (e.pn_stock && wk(s) === "make") { y.st = Math.max(0, y.st + e.pn_stock); out.push(`만들어 둔 것 ${e.pn_stock > 0 ? "+" : "−"}${Math.abs(e.pn_stock)}`); }
  if (e.pn_lib && wk(s) === "log") { y.lib = Math.max(0, r1(y.lib + e.pn_lib)); out.push(`쌓인 기록 ${e.pn_lib > 0 ? "+" : "−"}`); }
}
export const effFans = (s, v, out) => { if (!solo(s)) return false; addReg(s, v); out.push(wk(s) === "log" ? `읽는 사람 ${v > 0 ? "+" : "−"}${Math.abs(v) * 4}` : `단골 ${v > 0 ? "+" : "−"}${Math.abs(v)}`); return true; };
export const effQ = (s, v, out) => { if (wk(s) !== "care") return effFans(s, v, out); s.pioneer.Q += v; out.push(`들어온 부탁 +${v}`); return true; };
// 서하늬(c162): 스스로 찾아온 첫 사람
function hanui(s) {
  const id = "c162", y = Y(s), R = s.rel?.[id]; y.hn = s.t; if (!CHAR[id] || isGone(s, id) || HL.isAway(s, id) || R?.spouse || R?.lover || R?.affair || R?.exT != null) return null;
  const X = TX[wk(s)].hanui; if (!R) { ensureRel(s, id); if (!s.cast.includes(id)) s.cast.push(id); const sc = meetScene(s, id, fmt(s, X.meet) + " "); sc.title = `첫 번째로 찾아온 사람 · ${CHAR[id].name}`; sc.tag = "취미 개척"; return sc; }
  return { kind: "event", tag: "취미 개척", who: id, title: `어? 여기서 보네 · ${CHAR[id].name}`, text: fmt(s, X.known), choices: [{ t: "수첩에 이름을 크게 써 준다", eff: { aff: 7, mental: 1 }, text: "서하늬가 잉크가 마를 때까지 수첩을 펴 들고 서 있었다. \"번지면 안 돼요. 첫 번째잖아요.\"" }, { t: "\"그 수첩에 몇 명이나 있어요?\" 하고 묻는다", eff: { aff: 5 }, text: "\"안 세어 봤어요. 세면 끝이 보일까 봐.\" 그러고는 맨 앞장을 넘겨 보여 줬다." }, { t: "다음에 올 때 써 주겠다고 한다", eff: { aff: 3, mental: 1 }, text: "\"그럼 다음에 또 와야 되네요.\" 서하늬가 수첩을 덮으며 웃었다. 진짜로 또 왔다." }] };
}

// ───────── 달 마감 ─────────
export function teachMonth(s, notes) { // 가르친다: 지도에서 들어오는 돈(나머지는 pioneer.js month 그대로)
  if (!D.PNW_ON) return; ensure(s); if (!Y(s)) return; const v = mapV(s); if (v) PN.book(s, "inc", MN5.map, v);
}
export const teachEnd = (s, notes) => { if (D.PNW_ON && Y(s)) epTick(s, notes); };
export function month(s, r, notes, scenes) { // 만든다 · 기록한다 · 봐 준다: pioneer.js month 대신
  const T = s.pioneer, g = T.groups[0], y = Y(s), k = wk(s), B = B5(s), G = PN.stageOf(s), P = pi(s), H = HK(s), W = pK(s), C = co5(s), did = T.meetM, w0 = worksOf(s), f0 = g.fans; let inN = 0, outN = 0, ex = {};
  T.mo = T.mo || { inc: 0, exp: 0 };
  { const v = mapV(s); if (v) PN.book(s, "inc", MN5.map, v); }
  if (k === "make") {
    if (has(s, "hand")) { const n = Math.max(1, Math.round(makeN(s) * 0.9)); y.st += n; PN.book(s, "exp", PN.MN.mat, n * mat5(s)); PN.book(s, "exp", MN5.wage, DEV5.make.hand.wage * P); }
    const want = Math.max(0, Math.round(demand(s) * r.range(0.85, 1.15) * (did || y.st > 0 ? 1 : 0.5) + (G >= 3 ? y.ord : 0))), sold = Math.min(Math.floor(y.st), want), px = pxOf(s);
    y.st -= sold; y.ord = G >= 3 ? Math.round((want - sold) * B.ord) : 0; y.n += sold; T.studs += sold * 0.45; if (sold) PN.book(s, "inc", MN5.make, sold * px);
    inN = r1(sold * B.fan * (W.keep || 1)); outN = r1(g.fans * (B.out + (want > sold * 1.6 && G >= 2 ? 0.02 : 0))); addReg(s, inN - outN); PN.addFame(s, sold * 0.012); ex = { sold, want, st: Math.floor(y.st) };
    if (G >= 4) PN.book(s, "inc", PN.MN.kit, T.fame * B.kit * (H.kit || 1) ** 0.6 * (W.kit || 1) ** 0.5 * C * P); if (G >= 5) PN.book(s, "inc", PN.MN.media, Math.max(0, (T.fame - 55) / 10) * B.adv * P);
    if (want > sold && G >= 2 && s.t % 2 === 0) notes.push(`취미 개척: ${want - sold}명이 못 사고 돌아갔어요. ${G >= 3 ? "주문서에 이름을 적어 뒀어요." : "손이 모자라요."}`); else if (y.st > want * 2 && want > 0 && s.t % 3 === 0) notes.push(`취미 개척: 만들어 둔 것이 ${Math.floor(y.st)}개 남았어요. 알리는 일이 먼저예요.`);
  } else if (k === "log") {
    const gain = (did * B.sub0 + y.lib * B.subL) * itK(s) * (1 + T.fame / B.subF) * (W.grow || 1) * (H.vid || 1) ** 0.6 * (syn5(s, "pn_wn5") ? 1.15 : 1) * r.range(0.8, 1.2) * (did ? 1 : 0.6) * Math.max(0.05, 1 - y.sub / (B.cap[G] * (H.vid || 1) ** 0.4)) /* 이 취미를 읽을 사람의 천장(등급이 오르면 넓어진다) */, out = y.sub * (B.out + (did ? 0 : B.idle) + B.stepO * (g.fi || 0)) * (has(s, "vault") ? 0.7 : 1) / (W.keep || 1) * r.range(0.8, 1.2);
    inN = Math.round(gain); outN = Math.round(out); y.sub = Math.max(0, y.sub + inN - outN); T.studs += inN; g.fans = Math.round(y.sub / 8); T.peakFans = Math.max(T.peakFans || 0, g.fans);
    const px = pxOf(s); if (G >= 2) PN.book(s, "inc", MN5.sub, y.sub * px); if (G >= 4) { if (T.bookOut) PN.book(s, "inc", PN.MN.media, T.fame * B.roy * C * P); } if (G >= 5) PN.book(s, "inc", PN.MN.media, Math.min(y.lib, 400) * B.media * T.fame / 100 * P);
    ex = { sub: Math.round(y.sub) };
  } else {
    const q = (B.q0[G] + g.fans * B.qF) * itK(s) * (1 + T.fame / B.qFm) * (1 - B.stepQ * (g.fi || 0)) * (has(s, "note") ? 1.2 : 1) * (syn5(s, "pn_cs5") ? 1.15 : 1) * (s.fullJob === "pioneer" ? 1.6 : 1) * r.range(0.75, 1.25), late = Math.max(0, T.Q - 3);
    outN = r1(g.fans * B.out + late * 0.05); addReg(s, -outN); T.Q = Math.min(B.cap, T.Q * 0.5 + q); inN = Math.floor(T.Q); ex = { q: Math.floor(T.Q) };
    if (G >= 4) { const n = Math.min(B.retMax, Math.floor(g.fans * B.ret)); y.ret = n; if (n) PN.book(s, "inc", MN5.care, n * B.retP * (1 + T.skill / 200) * (H.cls || 1) ** 0.4 * C * P); } if (G >= 5) PN.book(s, "inc", PN.MN.media, Math.max(0, (T.fame - 55) / 10) * B.adv * (H.biz || 1) ** 0.5 * P);
    if (did === 0 && T.Q < 1 && TX.care.quiet) notes.push(`취미 개척: ${fmt(s, TX.care.quiet[hashN(s.seed + ":" + s.t) % TX.care.quiet.length])}`);
  }
  if (G >= 4) T.wsQ = Math.min(2, T.wsQ + T.fame / 100 * B.ws * (H.biz || 1) * (W.biz || 1));
  if (has(s, "room")) PN.book(s, "exp", PN.MN.rent, DEV5.make.room.rent * P);
  T.fame = clamp(T.fame - T.fame * PW_BAL.decay * (H.fade ? 1.4 : H.steady ? 0.6 : 1) * (D.PN4_ON ? mod(s, "pnDecay", 1) : 1), 0, 100);
  if (D.PN4_ON) P4.month(s, r, notes, scenes);
  PN.stageTick(s, notes, scenes); epTick(s, notes);
  if (did < Math.min(2, w0) && T.months >= 2 && !(k === "care" && T.Q < 1)) notes.push(`취미 개척: 이번 달은 ${did ? "한 번만 했어요" : "손을 못 댔어요"}. ${k === "log" ? "읽는 사람이 조금씩 떠나요." : k === "make" ? "만들어 둔 것만 팔려요." : "기다리던 부탁이 다른 데로 가요."}`);
  const profit = r1(T.mo.inc - T.mo.exp); T.cum += profit; T.months++;
  T.last = { fans: g.fans, inN, outN, meets: did, rev: Math.round(T.mo.inc), cost: Math.round(T.mo.exp), profit: Math.round(profit), Q: Math.floor(T.Q), wsQ: Math.floor(T.wsQ), ...ex };
  const quiet = !scenes.some((x) => x.kind === "event" || x.kind === "meet");
  if (quiet && y.hn == null && s.t - (g.t0 ?? s.t) >= 5 && g.fans >= 4) { const sc = hanui(s); if (sc) scenes.push(sc); }
  else if (quiet && s.t - T.evT >= PW_BAL.ev.gap && r.chance(PW_BAL.ev.p)) { const e = evPick(s); if (e) { T.evT = s.t; T.evS[e.id] = s.t; scenes.push(evScene(s, e.id)); } }
  { const M = T.moK || {}, v = (M[PN.MN.kit] || 0) + (M[PN.MN.media] || 0) + (M[MN5.map] || 0) + (M[MN5.sub] || 0) + (k === "make" ? 0 : (y.ret || 0) * B.retP * P || 0); T.pas = s.fullJob === "pioneer" && Object.keys(T.dev || {}).length >= PN.PASV.dev ? Math.round(v) : G >= 4 ? Math.round(v * PW_BAL.pas) : 0; T.moK = {}; }
  T.meetM = 0; T.mo = { inc: 0, exp: 0 }; T.hist.push(profit); if (T.hist.length > 24) T.hist.shift();
  return profit;
}
export function todos(s, t) { // 할 일(가르친다는 실험 한 줄만 더한다)
  const T = s.pioneer, g = T?.groups?.[0]; if (!D.PNW_ON || !g?.hb) return;
  if (needWay(s)) { t.push({ lv: 1, text: "취미 개척: 돈 버는 길 고르기", at: `[data-act="pn_way"]` }); return; } if (!g.made) return;
  if (solo(s)) { const w = worksOf(s), n = WK[wk(s)]; if (T.meetM < w && !(wk(s) === "care" && T.Q < 1)) t.push({ lv: T.meetM === 0 ? 2 : 1, text: `취미 개척: ${n.act} ${T.meetM}/${w}`, at: `[data-act="pn_work"]` }); if ((T.g || 0) >= 4 && T.wsQ >= 1) t.push({ lv: 1, text: `취미 개척: ${bizN(s)} 문의 ${Math.floor(T.wsQ)}건`, at: `[data-act="pn_biz"]` }); }
  if (opts(s).length && !Y(s).o?.d) t.push({ lv: 0, text: "취미 개척: 이번 달에 해 볼 실험", at: `[data-act="pn_try"]` });
}

export const g5Lines = (s) => (solo(s) ? (TX[wk(s)].stage?.[5]?.m || []).map((x) => fmt(s, x)) : null);
// 다른 파일이 쓰는 길별 글: 특별 주문(order.js) · 위기(wave.js) · 전업 준비(fullprep.js)
export const altTx = (s, k) => (solo(s) ? TX[wk(s)]?.[k] || null : null);

// 다른 파일의 '가르친다' 글을 혼자 하는 길 말로 바꾼다(pw/solo.js: 원래 글 전체 → 바꾼 글)
export function sx(s, x) {
  if (!x || !s || !solo(s)) return x; const v = SOLO[x], k = wk(s), t = v && typeof v === "object" ? v[k] : v; if (!t) return x; const W = { ppl: WK[k].ppl, reg: WK[k].reg };
  return t.replace(/\{(ppl|reg)(?::([가-힣]+))?\}/g, (m, a, p) => (p && J[p] ? jo(W[a], J[p][0], J[p][1]) : W[a]));
}
export const sxAll = (s, o) => (!solo(s) ? o : Array.isArray(o) ? o.map((x) => sxAll(s, x)) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, sxAll(s, v)])) : typeof o === "string" ? sx(s, o) : o);
// 협회(히든 길) 조건: 만들고 봐 주는 길은 책 대신 개척 지도, 사람 수는 길마다
const HIDN = { make: 1500, log: 2000, care: 500 };
export function hidC(s) {
  if (!solo(s)) return null; const k = wk(s);
  return [["새로 만든 취미로 1호 전문가", (z) => z.pioneer?.g || 0, 5], [`${WK[k].ppl} ${HIDN[k].toLocaleString()}명`, (z) => Math.floor(z.pioneer?.studs || 0), HIDN[k]], k === "log" ? ["내 이름이 박힌 책", (z) => (z.pioneer?.bookOut ? 1 : 0), 1] : ["개척 지도에 먹힌 칸 12개", (z) => Object.values(z.pioneer?.wy?.c || {}).filter((c) => c.v > 0).length, 12], ["말빨 120(창립총회 연설)", (z) => z.st.talk, 120, "talk"]];
}

// ───────── 봇(sim/balance_bot.mjs) ─────────
export function botWay(s, seed) { const e = typeof process !== "undefined" ? process.env?.PNWAY : null; return WK[e] ? e : KS[Math.abs(+seed || hashN(s.seed)) % 4]; }
export function botTry(s, tryA) { const y = Y(s), L = opts(s); if (!y || y.o?.d || !L.length || s.hp < 32) return false; const v = (o) => { const e = expOf(s, o.id); return (y.kn[e.tag] || 0) * 2 + (o.m === "grow" ? 0.5 : 0); }; return tryA(s, "pn_try", [...L].sort((a, b) => v(b) - v(a))[0].id); }
export function botTurn(s, c, tryA) { // true 면 이번 행동 끝 · false 면 할 일 없음(혼자 하는 세 길)
  const T = s.pioneer, g = T.groups[0], k = wk(s), y = Y(s), G = T.g || 1;
  const stop = k === "make" && y.st > demand(s) * 1.6 + y.ord;
  if (!stop && s.hp > 30 && tryA(s, "pn_work")) return true;
  if (!c.pt && (c.pt = 1) && botTry(s, tryA)) return true;
  if (G >= 4 && T.wsQ >= 1 && tryA(s, "pn_biz")) return true;
  if (k === "log" && G >= 4 && !T.bookOut && !c.pm && (c.pm = 1) && tryA(s, "pn_media")) return true;
  if (G >= 2 && !c.pf && (g.fi || 0) < 1 && ((k === "make" && y.ord > 4) || (k === "log" && G >= 3) || (k === "care" && T.Q >= 5)) && (c.pf = 1) && tryA(s, "pn_fee", "up")) return true;
  if (G >= 3 && !c.pv) for (const [id, X] of Object.entries(DEV5[k])) { if (T.dev[id]) continue; if (id === "room" && G < 4) continue; const need = (X.cost + (X.dep || 0)) * pi(s) * 1.4; if (s.cash > need) { c.pv = 1; if (tryA(s, "pn_invest", id)) return true; } break; }
  if ((c.pg || 0) < 2 && s.hp > 35) { c.pg = (c.pg || 0) + 1; const id = T.fame < T.skill - 12 && k !== "log" ? "pn_log" : s.mental > 35 ? "pn_study" : "pn_practice"; if (tryA(s, id)) return true; }
  return false;
}
// 시험 화면(-pnway_<길> 과 -pnst0~5): 길을 정하고 그 등급에 맞는 숫자를 넣는다
export function demo(s, k, G) {
  const T = s.pioneer, g = T.groups[0]; if (!D.PNW_ON || !WK[k]) return; T.wy = W0(k, s.t - G * 14); if (k === "teach" && G <= 0) return; const y = T.wy, L = TX[k].exp;
  L.slice(0, Math.min(L.length, G * 3)).forEach((e, i) => { y.c[e.id] = { v: i % 4 === 2 ? 0 : 1 + (i % 5 === 0 && G >= 3 ? 1 : 0), t: s.t - 3 - i }; }); y.n = [0, 24, 80, 240, 620, 1400][G]; if (k === "make") { y.st = 9; y.ord = G >= 3 ? 7 : 0; } if (k === "log") { y.lib = G * 40; y.sub = [0, 12, 60, 180, 420, 760][G]; g.fans = Math.round(y.sub / 8); } if (k === "care") T.Q = 3;
  const t = taste(s), kk = t.love[0]; y.kn = { [kk]: 1 }; y.rx = TX[k].clue[kk].up[0]; y.ep = epOf(s); y.hn = s.t; if (solo(s) && T.last) Object.assign(T.last, { sold: 14, want: 18, st: 9, sub: Math.round(y.sub), q: 3 });
}
