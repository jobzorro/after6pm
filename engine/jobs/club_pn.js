// 12-22 취미 모임을 굴리다 취미 개척을 발견하는 길(대표 "길 하나 더 추가", 스위치 D.CLPN_ON · 끄기 봇 CLPN=0 · 주소 -clpnoff)
//   모임을 반년 넘게 굴리고 회원이 여덟 명을 넘으면, 회원 한 사람이 "직접 만들어 볼 생각 없어요?" 하고 묻는다. 카드 셋 중 하나를 고르면
//   ① 모임은 부운영진이 이어받고(내 파티룸에서 모이던 모임이면 회원 10명마다 유치한 모임 하나로 쳐서 파티룸 2차 감소를 그대로 푼다) ② 모임 자리(덤 칸)가 취미 개척으로 바뀌고 ③ 회원 셋이 첫 세 명으로 따라온다.
//   처음부터 취미 개척을 고르는 길은 그대로다. 안 고르면 gap 달 뒤 한 번 더 묻고 그만. 난수를 쓰지 않는다.
// 12-22 저녁 대표 "취미 개척은 히든 투잡으로"(스위치 D.CLUB1_ON · 끄기 봇 CLUB1=0 · 주소 -club1off): 취미 모임을 처음부터 고른 판에서는
//   ① 적자가 이어지면 "이대로는 안 되겠다"(red) ② 그때 안 열렸으면(적자가 없었거나 버텨 보기로 했으면) 지지부진하다 지칠 때쯤 "또 그 자리"(tired, 두 번까지) 하고 스스로 새판을 짠다.
//   파티룸 고비에서 데려온 모임(덤 칸)은 위의 '회원이 묻는' 장면 그대로다.
// 12-25 대표 "취미모임을 파이어율을 낮춰주고 한계를 주고, 취미개척으로 대부분 넘어갈수밖에 없는 구조"(스위치 D.PNW_ON · 끄기 봇 PNW=0 · 주소 -pnwoff): 처음부터 고른 모임에는 벽이 셋 있다
//   첫 벽 적자(red) → 버티면 rvM 달 뒤 옆 건물에 비슷한 모임이 생겨 새 회원이 준다 · 둘째 벽 지침(tired, 한 번) → 버티면 spM 달 뒤 부운영진이 자기 모임을 차려 회원이 따라 나간다 · 셋째 벽 마지막 모임(lastM 달부터): 새판을 짜거나 접거나, 버티기는 없다
//   글은 pw/club.js. 파티룸에서 데려온 모임(덤 칸)은 벽이 없다
// 저장: s.club.pnA = { n 물은 횟수, t 마지막 달, red 적자 장면을 본 달, td 지친 장면을 본 횟수, rv 옆 건물 모임이 생긴 달, sp 부운영진이 나간 달, lt 마지막 모임 장면을 본 달 } · s.pioneer.fromCl = { k 모임 종목, n 모임 이름, t 바꾼 달, hn 서하늬가 온 달 } (t_oldsave STRIP club · pioneer)
import * as D from "../defs.js";
import * as SJ from "../sj.js";
import * as CL from "./club.js";
import * as PN from "./pioneer.js";
import { log, jo, won } from "../core.js";
import WT from "./pw/club.js"; // 12-25 모임의 벽 글

export const CP = { months: 6, mem: 8, ask: 2, gap: 18, end: 48.5 }; // 묻는 조건: 모임 연 지 달 · 회원 · 묻는 횟수 · 다시 묻는 간격 · 이 나이부터는 안 묻는다(새로 키울 시간이 없다)
if (typeof process !== "undefined" && process.env?.CLPNB) Object.assign(CP, JSON.parse(process.env.CLPNB)); // 봇 시험용
export const on = () => !!(D.CLPN_ON && D.PN3_ON);
export const RT = { zeroM: 4, redM: 9 /* 12-23 6 → 9: 적자 장면이 6~7달째에 와서 모임을 해 볼 새가 없었다 */, redN: 3, tiredM: 14, gap: 10, again: 18, mental: 50, hp: 40, late: 20, max: 2, lastM: 34, lastGap: 10, rvM: 4, spM: 5, rvJoin: 0.72, spJoin: 0.62, spOut: 0.35 }; // red: 연 지 redM 달부터, 최근 redN 달 합이 적자 · tired: 연 지 tiredM 달부터(적자 장면을 봤으면 그 뒤 gap 달), 멘탈·스태미너가 이 밑이거나 연 지 late 달 · 다시 묻는 간격 again · tired 횟수 max
if (typeof process !== "undefined" && process.env?.CLRT) Object.assign(RT, JSON.parse(process.env.CLRT)); // 봇 시험용
export const own = (s) => !!(D.CLUB1_ON && s.club?.kind && s.sj?.dum?.k !== "club"); // 처음부터 고른(본 투잡인) 모임인가
const last = (s, n) => { const h = (s.club.hist || []).slice(-n); return h.length < n ? null : h.reduce((a, b) => a + b, 0); };
const wall = () => !!D.PNW_ON; // 12-25 벽 셋
function mood(s) { // "red" · "tired" · "last" · null
  const C = s.club, A = C.pnA || {}, m = C.months || 0;
  if (wall() && m >= RT.lastM && s.t - (A.t ?? -99) >= RT.lastGap) return "last";
  if (A.red == null && s.t - (A.t ?? -99) >= RT.gap) { const x = last(s, RT.redN); if (C.members === 0 ? m >= RT.zeroM : m >= RT.redM + ((C.last?.joined || 0) > (C.last?.left || 0) ? 1 : 0) /* 회원이 는 달은 한 달 미룬다(축하받고 바로 접던 것) */ && x != null && x < 0) return "red"; } /* 12-23 아무도 안 남은 달은 redM 을 기다리지 않는다(모임이 멈추기 전에 묻는다) */
  if ((A.td || 0) >= (wall() ? 1 : RT.max) || m < RT.tiredM) return null;
  const since = s.t - (A.t ?? -99); if (since < (A.td ? RT.again : RT.gap)) return null;
  return s.mental < RT.mental || s.hp < RT.hp || m >= RT.late || C.members === 0 ? "tired" : null;
}
// 종목마다: 카드 셋(맨 앞이 그 모임에서 나온 이야기) · 묻는 장면
export const Q = {
  wine: { ks: ["brew", "scent", "zine"], x: "시음회가 끝났다. 셋이 남아 잔을 씻는데, 한 사람이 빈 병을 들여다보다 물었다.\n\n\"우리 맨날 남이 만든 술만 마시잖아요. 이런 거 직접 만들어 볼 생각은 없어요?\"" },
  book: { ks: ["zine", "impro", "plant"], x: "책 얘기가 끝나고 셋이 남았다. 한 사람이 밑줄 그은 책을 덮으며 물었다.\n\n\"읽기만 하니까 좀 아쉬워요. 우리가 직접 만들어 볼 생각은 없어요?\"" },
  board: { ks: ["bgmake", "vibe", "impro"], x: "마지막 판이 끝나고 셋이 남아 카드를 정리했다. 한 사람이 규칙서를 넘기다 물었다.\n\n\"이 규칙, 우리가 고치면 더 재밌겠는데요. 직접 만들어 볼 생각은 없어요?\"" },
  run: { ks: ["boulder", "zine", "plant"], x: "다 뛰고 셋이 계단에 앉아 숨을 골랐다. 한 사람이 난간을 붙잡고 벽을 올려다봤다.\n\n\"맨날 같은 길만 뛰잖아요. 이 동네로 새로운 걸 직접 만들어 볼 생각은 없어요?\"" },
  band: { ks: ["impro", "bgmake", "vibe"], x: "합주가 끝나고 셋이 남아 선을 감았다. 한 사람이 악보 없이 치던 대목을 흉내 내며 물었다.\n\n\"아까 틀린 데가 제일 재밌었어요. 이런 거 직접 만들어 볼 생각은 없어요?\"" },
  photo: { ks: ["zine", "plant", "scent"], x: "품평이 끝나고 셋이 남아 사진을 걷었다. 한 사람이 동네 사진만 따로 모으며 물었다.\n\n\"이거 그냥 넣어 두기 아까운데요. 우리가 직접 뭘 만들어 볼 생각은 없어요?\"" },
  travel: { ks: ["zine", "scent", "boulder"], x: "여행에서 돌아온 날, 셋이 남아 짐을 나눴다. 한 사람이 접힌 지도를 펴며 물었다.\n\n\"멀리 가야만 재밌는 건 아니더라고요. 우리 동네에서 직접 만들어 볼 생각은 없어요?\"" },
  soccer: { ks: ["boulder", "impro", "brew"], x: "경기가 끝나고 셋이 남아 의자를 접었다. 한 사람이 꺼진 화면을 보며 물었다.\n\n\"보기만 하니까 몸이 근질근질해요. 우리가 직접 만들어 볼 생각은 없어요?\"" },
};
const made = (s) => !!(s.pioneer?.groups?.[0]?.hb || (s.sj?.active || []).includes("pioneer"));
export function due(s) {
  const C = s.club; if (!on() || !C?.kind || !Q[C.kind] || made(s)) return false;
  if (own(s)) { const G = s.s2g?.club, busy = G?.in != null && G.fin == null && G.in >= s.t - (C.months || 0), m = (s.startAge || 27) + s.t / 12 < CP.end ? mood(s) : null; return !!m && (m === "last" || !busy); } // 12-26 QA: 연합 행사 목표가 끝난 뒤(또는 접었다 다시 연 모임)에도 벽이 안 오던 것. 하는 중에는 첫째·둘째만 쉬고 셋째 벽은 온다
  if ((C.months || 0) < CP.months || C.members < CP.mem || (s.startAge || 27) + s.t / 12 >= CP.end || s.s2g?.club?.in != null) return false; // 2부 목표(연합 행사)를 하는 중에는 안 묻는다
  const A = C.pnA; return (A?.n || 0) < CP.ask && (!A || s.t - A.t >= CP.gap);
}
// 12-25 달마다 셈에 곱하는 것(club.js month): 옆 건물 모임이 생기면 새 회원이 줄고, 부운영진이 나가면 더 준다
export const joinK = (s) => { const A = s.club?.pnA; return !wall() || !own(s) || !A ? 1 : (A.rv != null ? RT.rvJoin : 1) * (A.sp != null ? RT.spJoin : 1); };
// 버틴 뒤에 오는 일 둘(고르기 장면이 아니라 있었던 일. 효과는 여기서 바로)
export function after(s) {
  const C = s.club, A = C?.pnA; if (!wall() || !on() || !A || !own(s) || !C.kind || made(s) || C.members < 3) return null; const nm = CL.KINDS[C.kind].n, f = (x) => String(x || "").replace(/\{club(?::([가-힣]+))?\}/g, (m, p) => (p === "을" ? jo(nm, "을", "를") : p === "이" ? jo(nm, "이", "가") : p === "은" ? jo(nm, "은", "는") : nm));
  const sc = (X) => ({ kind: "event", tag: "취미 모임", title: f(X.t), text: f(X.x), bg: "cafe", choices: X.c.map((c) => ({ ...c, t: f(c.t), text: f(c.text) })) });
  if (A.sp == null && (A.td || 0) >= 1 && s.t - A.t >= RT.spM && C.members >= 6) { A.sp = s.t; const n = Math.max(2, Math.round(C.members * RT.spOut)); C.members -= n; C.sub = false; const o = sc(WT.sub); o.text = o.text.split("{n}").join(String(n)); return o; }
  if (A.rv == null && A.red != null && !(A.td >= 1) && s.t - A.red >= RT.rvM) { A.rv = s.t; return sc(WT.near); }
  return null;
}
// 12-25 장부에 늘 보이는 세 벽: 자리 · 회비 · 내 저녁
export function walls(s) {
  const C = s.club; if (!wall() || !own(s) || !C?.kind) return null; const B = CL.CL_BAL, cap = CL.capOf(s), fee = CL.feeOf(s), hi = Math.round(fee / B.fees[C.fi ?? 1] * B.fees[B.fees.length - 1] * 10) / 10;
  return { cap: [C.members, cap], fee: [fee, hi], eve: [Math.min(B.weeks, C.run + (C.sub ? 2 : 0)), B.weeks], best: Math.round(cap * hi), rv: C.pnA?.rv != null, sp: C.pnA?.sp != null };
}
function lastScene(s) { // 셋째 벽: 버티기가 없다
  const C = s.club, X = Q[C.kind], K = CL.KINDS[C.kind], n = C.members, A = C.pnA || {}, y = Math.max(1, Math.floor((C.months || 0) / 12)); C.pnA = { ...A, n: (A.n || 0) + 1, t: s.t, lt: s.t };
  const tx = String(WT.last[C.kind] || "").replace(/\{n\}/g, String(n)).replace(/\{y\}/g, String(y)).replace(/\{cum\}/g, C.cum >= 0 ? `${y}년 동안 남은 돈이 ${won(Math.round(C.cum))}이다.` : `${y}년 동안 내 돈이 ${won(Math.round(-C.cum))} 들어갔다.`);
  return { kind: "event", tag: "취미 모임", title: "마지막 모임", bg: "cafe", onChoose: "cl_pn", clPn: X.ks, clOwn: "last", text: `${tx}\n\n${WT.lastEnd}`,
    choices: [...X.ks.map((k) => ({ t: `${PN.HOBS[k].ic} ${PN.HOBS[k].n} · ${PN.HOBS[k].tag}`, eff: {}, text: "" })), { t: `${jo(K.n, "을", "를")} 접는다`, eff: {}, text: "" }] };
}
function ownScene(s) { // 처음부터 고른 모임: 내가 스스로 새판을 짠다
  if (mood(s) === "last") return lastScene(s);
  const C = s.club, X = Q[C.kind], K = CL.KINDS[C.kind], red = mood(s) !== "tired", A = C.pnA || {}, again = (A.td || 0) > 0, L = C.last || {}, rent = CL.venueOf(s) === "rent", n = C.members;
  C.pnA = { ...A, n: (A.n || 0) + 1, t: s.t, ...(red ? { red: s.t } : { td: (A.td || 0) + 1 }) };
  const cut = Math.max(1, Math.round(-(last(s, RT.redN) || 0))), end = `새로 시작하면 ${jo(K.n, "은", "는")} 여기서 닫는다. ${n >= 3 ? "남겠다는 셋과 처음부터 다시 연다." : "처음부터 다시 연다."}`;
  const did = C.qt?.n ? ` 분기 모임도 ${C.qt.n}번 열었다.` : ""; // 12-23 넘어가는 장면에 내가 한 일 한 줄
  const text = red
    ? n === 0 ? `모임 날인데 아무도 안 왔다. 의자를 여덟 개 깔아 놓고 삼십 분을 기다리다 다시 접었다.\n\n장부를 폈다. ${K.n}. 검색하면 우리 동네에만 열 곳이 넘게 나온다. 굳이 여기로 올 이유가 없다. 나라도 안 온다.\n\n이대로는 안 되겠다. 아예 새판을 짜야겠다. 아무 데도 없는 취미면 사람도 오고 돈도 낸다. 메모장에 세 개를 적었다.\n\n${end}`
      : `모임이 끝나고 장부를 폈다. 회비를 걷어 ${rent ? "자리값과 재료값" : "재료값"}을 내고 나니 석 달 동안 ${won(cut)}이 내 통장에서 나갔다. 내가 만든 모임에 내가 제일 비싼 회비를 내고 있다.${did}\n\n${K.n}. 검색하면 우리 동네에만 열 곳이 넘게 나온다. 회비도 다 고만고만하다. 굳이 여기로 와서 돈을 더 낼 이유가 없다.\n\n이대로는 안 되겠다. 아예 새판을 짜야겠다. 아무 데도 없는 취미면 사람도 오고 돈도 낸다. 메모장에 세 개를 적었다.\n\n${end}`
    : `${again ? "덮어 뒀던 메모장을 다시 폈다.\n\n" : ""}${K.venue ? "모임이 끝나고 혼자 의자를 접었다." : "다들 먼저 가고 혼자 남아 짐을 챙겼다."} ${jo(K.n, "을", "를")} 연 지 ${C.months}달째다.${did} ${n ? `회원은 ${n}명, 지난달 ${(L.profit || 0) > 0 ? `남은 돈은 ${won(L.profit)}` : "남은 돈은 없다"}.` : "오늘은 아무도 안 왔다."} ${n && ((C.wait || 0) > 0 || n >= CL.capOf(s)) ? "자리는 꽉 찼고 들어오겠다는 사람도 있다. 그런데 의자를 세다 보니 내 자리가 없었다. 세 시간 내내 서 있었다." /* 12-23 대기 명단이 있는데 "숫자가 비슷하다" 던 것 */ : "장부를 앞으로 넘겨 봤는데 몇 달째 숫자가 비슷하다."}\n\n집에 와서 신발도 못 벗고 현관에 앉았다. 재미있어서 시작했는데 요즘은 모임 날만 되면 한숨부터 나온다.\n\n더 열심히 한다고 될 일이 아니었다. 남들 다 하는 걸 하고 있으니까. ${again ? "메모장에는 그때 적어 둔 세 개가 그대로 있다." : "아무도 안 하는 걸 만들어 보면 어떨까. 메모장에 세 개를 적었다."}\n\n${end}`;
  return { kind: "event", tag: "취미 모임", title: red ? "이대로는 안 되겠다" : again ? "덮어 둔 메모장" : "또 그 자리", bg: red ? "cafe" : "home", onChoose: "cl_pn", clPn: X.ks, clOwn: red ? "red" : "tired", text,
    choices: [...X.ks.map((k) => ({ t: `${PN.HOBS[k].ic} ${PN.HOBS[k].n} · ${PN.HOBS[k].tag}`, eff: {}, text: "" })), { t: red ? "조금만 더 버텨 본다" : "그래도 하던 걸 한다", eff: {}, text: "" }] };
}
export function scene(s) {
  if (own(s)) return ownScene(s);
  const C = s.club, X = Q[C.kind], n = (C.pnA?.n || 0) + 1; C.pnA = { n, t: s.t };
  return { kind: "event", tag: "취미 모임", title: n > 1 ? "그때 그 얘기, 다시" : "직접 만들어 볼 생각 없어요?", bg: "studio", onChoose: "cl_pn", clPn: X.ks,
    text: `${n > 1 ? "지난번에 웃고 넘긴 얘기가 또 나왔다.\n\n" : ""}${X.x}\n\n옆에 있던 두 사람이 동시에 손을 들었다. "하면 저도요." 검색해 봤다. 그런 모임은 어디에도 없다.\n\n새로 시작하면 ${jo(CL.KINDS[C.kind].n, "은", "는")} 부운영진에게 맡기고, 이 셋과 처음부터 다시 연다.`,
    choices: [...X.ks.map((k) => ({ t: `${PN.HOBS[k].ic} ${PN.HOBS[k].n} · ${PN.HOBS[k].tag}`, eff: {}, text: "" })), { t: `지금 ${jo(CL.KINDS[C.kind].n, "이", "가")} 좋다`, eff: {}, text: "" }] };
}
export function choose(s, r, i, ok, sc) {
  const C = s.club, k = sc?.clPn?.[i]; if (!C?.kind) return [];
  const K = CL.KINDS[C.kind], kind = C.kind, mem = C.members, H = PN.HOBS[k];
  if ((!k || !H) && sc?.clOwn === "last") { s._sceneText = WT.close; const z = SJ.stop(s, "club"); return z.ok ? [`${K.n} 접음`] : []; } // 12-25
  if ((!k || !H) && sc?.clOwn) { s._sceneText = sc.clOwn === "red" ? "메모장을 덮었다. 다음 달 모집 글부터 다시 쓴다. " + (C.members < 8 ? "여덟 명만 넘기면 달라진다고들 했다." : C.members < 20 ? `지금 ${C.members}명이다. 스무 명이면 달라진다고들 했다.` : "사람은 있다. 회비 얘기를 꺼낼 용기가 없을 뿐이다.") /* 12-23 이미 열두 명인데 "여덟 명만 넘기면" 이라던 것 */ : "메모장을 덮고 씻었다. 다음 주 모임 공지는 평소대로 올렸다."; return []; }
  if (!k || !H || made(s)) { s._sceneText = "\"그럼 다음 모임 준비나 합시다.\" 다 같이 웃고 불을 껐다. 집에 오는 길에 그 말이 자꾸 생각났다."; return []; }
  const sj = s.sj, back = JSON.stringify({ a: sj.active, d: sj.dum || null, c: C }), dum = sj.dum?.k === "club" ? { ...sj.dum } : null, mine = CL.venueOf(s) === "mine", part = mine ? Math.max(0, Math.floor(mem / CL.CL_PRF.per) - CL.hbHome(s)) : 0; // part: 모임이 풀어 주던 파티룸 2차 감소를 그대로 이어받을 만큼의 유치한 모임 수(prFill 과 같은 셈)
  const wasFull = s.fullJob === "club"; // 12-26 QA: 전업한 모임에서 새판을 짜면 전업 표시가 사라지던 것
  if (D.CLUB1_ON) (sj.hid = sj.hid || {}).pioneer = s.t; // 이 판에서 히든 투잡을 찾았다
  SJ.stop(s, "club", true); if (dum) sj.dum = { k: "pioneer", host: dum.host, t: s.t }; // 모임이 쓰던 덤 칸을 그대로 물려받는다
  SJ.found(s, "pioneer", sc?.clOwn ? "모임을 접고 새판을 짜다가" : "취미 모임에서"); const st = SJ.start(s, "pioneer");
  if (!st.ok) { const b = JSON.parse(back); sj.active = b.a; if (b.d) sj.dum = b.d; else delete sj.dum; s.club = b.c; if (sj.hid) delete sj.hid.pioneer; if (wasFull) s.fullJob = "club"; s._sceneText = `말은 꺼냈는데 지금은 자리를 뺄 수가 없다. ${st.msg || ""}`; return []; }
  if (wasFull) s.fullJob = "pioneer";
  const T = s.pioneer; T.cand = [...sc.clPn]; T.fromCl = { k: kind, n: K.n, t: s.t };
  PN.default.choose.pn_disc(s, r, 0, true, { pnK: [k] }); // 카드 고르기는 취미 개척 것을 그대로 쓴다
  if (part && s.pr) s.pr.partners = (s.pr.partners || 0) + part; // 물려준 모임은 내 파티룸에서 계속 모인다(파티룸 회복률은 그대로)
  if (sc.clOwn) {
    log(s, `${jo(K.n, "을", "를")} 닫고 「${H.n}」 시작. 셋이 남았다.`, "work");
    s._sceneText = `단톡방에 공지를 올렸다. "${K.n}, 이번 달까지만 합니다. 대신 처음 보는 걸 하나 해 보려고요."\n\n${mem >= 3 ? `${mem}명 가운데 셋이 남았다. "뭔지는 모르겠는데 저는 할래요."` : mem > 0 ? `남은 ${mem === 1 ? "한 사람이" : "두 사람이"} 친구를 데려왔다. 그렇게 셋이 됐다. "뭔지는 모르겠는데 일단 왔어요."` : "답은 하루 뒤에 왔다. 예전에 나갔던 세 사람이었다. \"뭔지는 모르겠는데 그건 궁금하네요.\""}\n\n메모장 첫 줄에 적었다. ${H.line} 이름은 내가 짓는다.`;
    return ["취미 개척 시작", `${H.n} · 셋이 남았다`, ...(D.PNW_ON ? [] : ["보드에서 이름을 짓고 방식을 골라요"])];
  }
  log(s, `${jo(K.n, "을", "를")} 부운영진에게 맡기고 「${H.n}」 시작. 회원 셋이 따라왔다.`, "work");
  s._sceneText = `단톡방에 공지를 올렸다. "${jo(K.n, "은", "는")} 이제 부운영진이 맡습니다." 회원 ${mem}명 가운데 셋이 새 단톡방으로 건너왔다.\n\n메모장 첫 줄에 적었다. ${H.line} 이름은 내가 짓는다.${mine ? `\n\n남은 회원들은 여전히 내 파티룸에 모인다.` : ""}`;
  return [`${jo(K.n, "을", "를")} 맡기고 취미 개척 시작`, `${H.n} · 회원 셋이 따라왔다`, ...(D.PNW_ON ? [] : ["보드에서 이름을 짓고 방식을 골라요"])];
}
export const botPick = (s, sc) => (typeof process !== "undefined" && process.env?.CLPNPICK === "0" ? sc.choices.length - 1 : 0); // 봇: 기본은 맨 앞 카드 · CLPNPICK=0 이면 거절
