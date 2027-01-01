 
 
 
 
import * as D from "../defs.js";
import { addMoney, log, won, gainStat, pushUnl, jo, mod } from "../core.js";  
import * as SYN from "../syn.js";
import * as GU from "./guest.js";  
import * as SJ from "../sj.js";
import * as CG from "./club_guest.js";  
import * as CPN from "./club_pn.js";
import * as CLT from "./club_late.js";    
import * as AG from "./club_again.js";   import * as CMR from "./club_more.js";  
import * as UND from "../und.js";  

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
 
export const KINDS = {
  wine: { n: "와인 모임", fee: 10, per: 3.5, cap: 16, top: 45, keep: 0.8, venue: true, d: "회비가 높고 재료비도 크다. 회원이 잘 안 나간다" },
  book: { n: "독서 모임", fee: 4, per: 0.4, cap: 14, top: 45, keep: 0.75, venue: true, d: "돈은 적지만 유지가 쉽다" },
  board: { n: "보드게임 모임", fee: 5, per: 0.8, cap: 24, top: 50, keep: 1, venue: true, d: "인원을 많이 받을 수 있다" },
  run: { n: "러닝 크루", fee: 3, per: 0.3, cap: 40, keep: 1.1, venue: false, d: "장소가 필요 없다. 뒤풀이만 연다" },
  band: { n: "직장인 밴드", fee: 8, per: 1.5, cap: 12, top: 18, keep: 0.85, venue: true, d: "정원이 작다. 분기마다 발표회" },
  photo: { n: "사진 모임", fee: 5, per: 0.6, cap: 20, keep: 0.95, venue: false, d: "출사는 밖에서, 품평만 모여서" },
  travel: { n: "여행 모임", fee: 6, per: 1, cap: 20, keep: 1, venue: false, d: "분기마다 큰 여행" },
  soccer: { n: "축구 관람 모임", fee: 6, per: 2, cap: 30, top: 50, keep: 1.15, venue: true, sea: [8, 9, 10, 11, 12, 1, 2, 3, 4, 5], d: "시즌에만 붐빈다" },
};
 
 
 
 
 
 
 
export const CL_SLOW = { on: D.CURVE_ON, base: 0.3, promo: 0.6, wom: 0.7, fee: 0.45, prf: 1 };     if (typeof process !== "undefined" && process.env?.CLS) Object.assign(CL_SLOW, JSON.parse(process.env.CLS));
const slw = (k) => (CL_SLOW.on ? CL_SLOW[k] : 1);
export const CL_STG = { stgM3: 6, stgRun: 12, endRun: 12 };
export const CL_BAL = { need: 6, weeks: 4, rentPer: 6, thin: 8, full: 20, seed: 0.5, wom: 0.05, promo: 1.2, leave: 0.045, thinLeave: 0.1, subPay: 25, subAt: 20, fees: [0.8, 1, 1.25, 1.5], after: 6, afterCost: 15, evP: 0.07, evGap: 10, partnerMax: 2, partnerDc: 55 };
 
 
if (typeof process !== "undefined" && process.env?.CLB) Object.assign(CL_BAL, JSON.parse(process.env.CLB));  
export const LV = [
  { n: "첫 모임", need: "회원 8명" }, { n: "정기 모임", need: "회원 20명 + 모임 연 지 6달" }, { n: "대기 명단이 있는 모임", need: "회원 20명 이상을 12달" }, { n: "동네 커뮤니티", need: "끝까지 왔다" },
];
const pi = (s) => SYN.pi(s);
 
export const fullOf = (s) => { const K = KINDS[s?.club?.kind]; if (!K) return CL_BAL.full; const rm = K.venue ? myRoom(s) : null; return Math.min(CL_BAL.full, K.cap, rm ? Math.max(CL_BAL.thin, roomPpl(rm)) : 99); };  
 
export const myKinds = (s) => Object.keys(KINDS).filter((k) => (s.hb?.cnt?.[k] || 0) >= CL_BAL.need);
export const eligible = (s) => myKinds(s).length > 0;
export const openKinds = (s) => (D.CLUB1_ON && !(s.sj?.dum?.k === "club") ? Object.keys(KINDS).sort((a, b) => (s.hb?.cnt?.[b] || 0) - (s.hb?.cnt?.[a] || 0)) : myKinds(s));  
 
 
export const waveKinds = (s) => (s.hb?.joined || []).filter((k) => KINDS[k]?.venue).sort((a, b) => SJ.hbLv(s, b) - SJ.hbLv(s, a) || (s.hb.cnt[b] || 0) - (s.hb.cnt[a] || 0));
export function fromWave(s) {
  const k = waveKinds(s)[0], K = KINDS[k], C = s.club; if (!K || !C || C.kind) return null;
  const lead = SJ.hbLv(s, k) >= SJ.HB_KNOWALL, n0 = Math.round((s.hb.cnt[k] || 0) * CL_BAL.seed);
  AG.open(C); C.kind = k; C.on = SJ.hbOnline(s); C.members = lead ? clamp(n0 + 4, 12, 16) : clamp(n0 + 2, 3, 10); C.sat = lead ? 75 : 65; C.months = 0;
  log(s, `${jo(K.n, "을", "를")} 내 파티룸으로 데려왔다. 첫 회원 ${C.members}명.`, "work");
  return { k, n: K.n, m: C.members, lead };
}
const myRoom = (s) => (SJ.isActive(s, "pr") ? (s.pr?.rooms || []).filter((x) => x.status === "open").sort((a, b) => b.size - a.size)[0] : null);
 
export const CL_UND = { cap: 1.1 };
if (typeof process !== "undefined" && process.env?.CLU) Object.assign(CL_UND, JSON.parse(process.env.CLU));  
export const undFx = (s) => ({ on: UND.jobs().includes("club"), v: UND.score(s, "club"), open: UND.at(s, "club", UND.TH.숙련) });
const roomTop = (K) => K.top || K.cap;
const roomPpl = (rm) => D.PR_SIZE.ppl(rm.size || 20);  
export const capTop = (s) => { const K = KINDS[s.club?.kind], rm = myRoom(s); return !!(K && K.venue && rm && roomPpl(rm) >= roomTop(K)); };  
export function capOf(s) { const C = s.club, K = KINDS[C.kind]; if (!K) return 0; const rm = myRoom(s), base = !K.venue ? K.cap : rm ? Math.min(roomPpl(rm), roomTop(K)) : K.cap;   const v = UND.at(s, "club", UND.TH.숙련) ? Math.round(base * CL_UND.cap) : base; const v1 = K.venue && rm ? Math.min(v, roomPpl(rm)) : v; return CMR.capMul(s) > 1 ? Math.round(v1 * CMR.capMul(s)) : v1;     }
 
export function outlook(s) {
  const C = s.club, B = CL_BAL, K = KINDS[C.kind]; if (!K) return null;
  const hosted = Math.min(B.weeks, C.run + (C.sub ? 2 : 0)), q = hosted / B.weeks, cap = capOf(s), nextCal = s.cal, off = !!(K.sea && !K.sea.includes(nextCal));
  const sat = clamp(C.sat - (C.sat - 60 - mod(s, "clSat", 0)) * 0.08 + (q - 0.75) * 16 - (C.fi >= 2 ? (C.fi - 1) * 2 : 0) - (C.members > cap * 0.95 ? 2 : 0), 0, 100), thin = C.members < B.thin;
  const rate = (B.leave + (thin ? B.thinLeave : 0) + Math.max(0, 55 - sat) / 180 + (C.fi >= 2 ? (C.fi - 1) * 0.02 : 0)) * K.keep * (off ? 1.5 : 1) * mod(s, "clLeave", 1) * CMR.flow(s, cap).leave;
  const why = [];
  if (hosted < B.weeks) why.push(`진행 ${hosted}/${B.weeks}번`);
  if (sat < 55) why.push(`회원 만족 ${Math.round(sat)}(55 아래)`);
  if (thin) why.push(`${B.thin}명이 안 돼 썰렁함`);
  if (C.fi >= 2) why.push("회비가 높음");
  if (off) why.push("비시즌");
  if (C.members > cap * 0.95) why.push("자리가 비좁음");
  const base = B.leave * K.keep * mod(s, "clLeave", 1);
  return { n: Math.round(C.members * rate), rate, sat: Math.round(sat), why, lv: rate >= base * 2 ? 2 : rate > base * 1.2 ? 1 : 0 };
}
export const kindFee = (s, k) => { const K = KINDS[k]; return K ? Math.round(K.fee * CL_BAL.fees[1] * slw("fee") * pi(s) * 10) / 10 : 0; };  
export const feeOf = (s) => { const C = s.club, K = KINDS[C.kind]; return K ? Math.round(K.fee * CL_BAL.fees[C.fi ?? 1] * slw("fee") * pi(s) * 10) / 10 : 0; };
export const venueOf = (s) => { const K = KINDS[s.club.kind]; return !K || !K.venue ? "none" : myRoom(s) ? "mine" : "rent"; };
 
 
export const CL_PRF = { part: 0.25, mem: 0.25, per: 10, cap: 1 };
if (typeof process !== "undefined" && process.env?.CLF) Object.assign(CL_PRF, JSON.parse(process.env.CLF));
export function prFill(s) { const F = CL_PRF, p = s.pr?.partners || 0, m = SJ.isActive(s, "club") && !SJ.hbOnline(s)   && venueOf(s) === "mine" ? Math.floor((s.club?.members || 0) / F.per) : 0; return clamp(F.part * p + F.mem * slw("prf") * Math.max(m, hbHome(s)), 0, F.cap); }
 
 
const HBPR_OFF = typeof process !== "undefined" && process.env?.HBPR === "0";
export function hbLeads(s) { return (s.hb?.joined || []).filter((id) => SJ.hbLv(s, id) >= SJ.HB_KNOWALL && D.HOBBIES[id]?.jobs?.includes("pr")); }
export function hbHome(s) { return HBPR_OFF || SJ.hbOnline(s) || !s.pr?.rooms?.some((rm) => rm.status === "open") ? 0 : hbLeads(s).length; }

 
 
function clReset(C, mine) { Object.assign(C, { kind: null, members: 0, run: 0, promo: 0, after: 0, sub: false, wait: 0, share: false, prepay: false, leak: 0, fi: 1, fullRun: 0, lv: 0 }); delete C.qt; delete C.on; for (const k of CMR.RESET) delete C[k]; if (D.PNW_ON && C.pnA) for (const k of ["red", "td", "rv", "sp", "lt"]) delete C.pnA[k];       if (mine) C.peak = 0; }
 
 
 
 
export const STG_ON = D.CB_STAGE_ON;
export const STG_N = ["모임 전", "소모임", "정기 모임", "유료 커뮤니티", "동네 브랜드"];
const STG_U = {
  2: { t: "회원이 여덟 명을 채웠다. 이제 한두 명이 빠져도 모임이 열린다.", L: [["회원 띠", "점 하나가 한 명. 8명·20명 눈금과 지난달 들고 난 사람", "band"], ["모임 장부", "회비·대관료·지난달 남은 돈", "book"]] },
  3: { t: (s) => (fullOf(s) < CL_BAL.full ? "정원이 다 찼다. 회비를 받는 만큼 모임도 내 손을 떠나 굴러가야 한다." : "단톡방이 스물을 넘었다. 회비를 받는 만큼 모임도 내 손을 떠나 굴러가야 한다."), L: [["회비 단계", "회비를 올리거나 내려요. 올리면 남는 돈이 늘고 나가는 사람도 늘어요", "fee"], ["부운영진", "모임 절반을 대신 진행해요(수고비)", "sub"]] },
  4: { t: (s) => (fullOf(s) < CL_BAL.full ? "정원이 꽉 찬 달이 한 해 이어졌다. 동네에서 이 모임 이름을 안다." : "스무 명 넘는 달이 한 해 이어졌다. 동네에서 이 모임 이름을 안다."), L: [["모임 연혁", "운영한 달 · 최고 회원 · 지금까지 남긴 돈 · 최근 12달 막대", "hist"]] },
};
const STG_CINE = { 2: "cl_first", 3: "cl_full", 4: "cl_end_wait" };  
const stgNow = (s) => { const C = s.club; return C.kind ? Math.min(4, (C.lv || 0) + 1) : 0; };
export function stageOf(s) {
  const C = s.club; if (!C) return 0; const g = stgNow(s); if (!D.CB_STAGE_ON) return g;
  if (!C.stg) C.stg = { sg: g, sn: g }; else if (g > C.stg.sg) C.stg.sg = g;
  return C.stg.sg;
}
export function stageTick(s, notes, scenes) {  
  if (!D.CB_STAGE_ON || !s.club) return; const g = stageOf(s), T = s.club.stg;
  while ((T.sn || 0) < g) { const n = (T.sn = (T.sn || 0) + 1), U = STG_U[n]; if (!U) continue;
    T.nw = { ...(T.nw || {}), ...Object.fromEntries(U.L.map((x) => [x[2], 1])) };
    notes.push(`취미 모임 ${n}단계 「${STG_N[n]}」 해금: ${U.L.map((x) => x[0]).join(" · ")}`); log(s, `취미 모임 ${n}단계 「${STG_N[n]}」에 올랐다.`, "work");
    const title = `${n}단계 · ${STG_N[n]} 해금`, L = U.L.map((x) => [x[0], x[1]]);
    if (scenes) pushUnl(scenes, { kind: "story", tag: "해금", title, text: (typeof U.t === "function" ? U.t(s) : U.t) + "\n\n" + L.map((x) => `🔓 ${x[0]}: ${x[1]}`).join("\n"), bg: "cafe", once: "big", unl: { title, L }, mergeCine: STG_CINE[n], clUnlock: n, choices: [{ t: "확인", eff: {}, text: "" }] }); }
}
export function stageSeen(s, k) { const T = s.club?.stg; if (T?.nw?.[k]) { delete T.nw[k]; if (!Object.keys(T.nw).length) delete T.nw; } }  
export function stageNext(s) {  
  const C = s.club, B = CL_BAL, g = stageOf(s), it = (nm, now, need) => ({ n: nm, now: Math.floor(now), need, ok: now >= need });
  const N = g <= 1 ? { name: STG_N[2], items: [it("회원", C.members || 0, B.thin)] } : g === 2 ? { name: STG_N[3], items: [it("회원", C.members || 0, fullOf(s)), it("모임 연 지", C.months || 0, CL_STG.stgM3)] } : g === 3 ? { name: STG_N[4], items: [it(fullOf(s) < B.full ? `정원 ${fullOf(s)}명을 채운 달(이어서)` : `${B.full}명 넘은 달(이어서)`, C.fullRun || 0, CL_STG.stgRun)] } : null;
  if (N) N.locks = STG_U[Math.max(2, g + 1)].L.map((x) => x[0]);
  const pct = N ? Math.round(N.items.reduce((a, x) => a + Math.min(1, x.now / x.need), 0) / N.items.length * 100) : 100;
  return { g, name: STG_N[g], next: N, pct, nw: { ...(C.stg?.nw || {}) } };
}
export function stageTest(s, g, unlock) {  
  if (!D.CB_STAGE_ON || !s.club) return null; s.club.stg = { sg: unlock ? Math.max(0, g - 1) : g, sn: unlock ? Math.max(0, g - 1) : g };
  if (!unlock) return null; s.club.stg.sg = g; const sc = []; stageTick(s, [], sc); return sc[0] || null;
}
const UND_NOTE = [[300,"다음 달에 나갈 것 같은 회원 수와 까닭이 미리 보이고, 정원을 10% 더 받을 수 있어요."]];
function ev(s, r) {
  const C = s.club, P = pi(s), L = [
    { id: "villain", t: "분위기를 흐리는 회원", x: "한 회원이 모임마다 자기 얘기만 한다. 뒤풀이에서 다른 회원 둘이 조용히 말했다. \"그분 계속 나오면 저희는 좀…\"",
      c: [{ t: "회비를 돌려주고 내보낸다", eff: { cash: -Math.round(feeOf(s)), mental: -2 }, text: "어색한 통화였다. 단톡방이 한결 조용해졌다." },
        { t: "따로 불러 달랜다 (말빨 판정)", check: { stat: "talk", dc: 50 }, ok: { text: "\"제가 그랬나요?\" 다음 모임부터 무선 마이크를 돌려 가며 차례로 말하기로 했다. 그분도 말을 줄였다.", eff: { item: "cl_mic" } }, ng: { text: "\"모임장이 사람을 가려요?\" 단톡방에 긴 글이 올라왔다.", eff: { mental: -4 } } },
        { t: "그냥 둔다", eff: {}, text: "한 달 뒤 조용하던 회원 몇이 안 보인다." }] },
    { id: "couple", t: "회원끼리 사귀다 헤어졌다", x: `모임에서 만난 두 사람이 헤어졌다. 둘 다 계속 나오겠다고 한다. ${KINDS[C.kind]?.venue === false ? "모임 날 공기가 한결 무거워졌다." : "모임 날 방 온도가 2도쯤 내려갔다."}`,
      c: [{ t: "둘이 번갈아 나오게 일정을 짠다", eff: { hp: -3 }, text: "일정표를 다시 짰다. 둘은 서로 마주치지 않는다." },
        { t: "둘 다 붙잡는다 (매력 판정)", check: { stat: "charm", dc: 55 }, ok: { text: "따로 밥을 한 번씩 샀다. 둘 다 웃으며 나왔다.", eff: {} }, ng: { text: "둘 다 나갔다. 친구들도 따라 나갔다.", eff: { mental: -3 } } },
        { t: "모른 척한다", eff: {}, text: "둘 중 하나가 말없이 단톡방을 나갔다." }] },
    { id: "split", t: "부운영진이 독립하겠다고 한다", x: "일을 제일 많이 돕던 회원이 말했다. \"저도 모임 하나 만들어 보려고요. 몇 분이 같이 가신대요.\"",
      c: [{ t: "수익을 나누고 붙잡는다", eff: {}, text: "매달 회비의 일부를 떼어 주기로 했다. 그 사람이 남았다." },
        { t: "축하하며 보내 준다", eff: { mental: 2 }, text: "송별회를 열었다. 회원 셋 중 하나가 따라갔다." },
        { t: "막는다", eff: { mental: -3 }, text: "\"회원 명단은 두고 가세요.\" 그 말이 다른 모임장들 귀에 들어갔다." }] },
    { id: "freerider", t: "회비는 안 내고 뒤풀이만 온다", x: "정산을 해 보니 회비를 석 달째 안 낸 사람이 다섯이다. 뒤풀이 사진에는 다섯 다 있다.",
      c: [{ t: "선결제로 바꾼다", eff: { item: "cl_flag" }, text: "가입 문의가 조금 줄었다. 통장은 정확해졌다. 선결제 회원들과 모임 깃발을 세우고 단체 티를 맞췄다." },
        { t: "눈감는다", eff: {}, text: "사람이 많아 보이는 건 좋다. 남는 돈이 없다." }] },
  ];
   
  const pool = L.filter((y) => (y.id !== "split" || C.members >= 15) && !(y.id === "couple" && s.t - (s.s2g?.club?.y?.y_couple ?? -99) < 24)  ), S = (C.evS = C.evS || {});
  let fresh = pool.filter((y) => S[y.id] == null);
  if (!fresh.length) { const old = Math.min(...pool.map((y) => S[y.id])); fresh = pool.filter((y) => S[y.id] === old); }
  const e = r.pick(fresh); S[e.id] = s.t;
  s._clEv = { id: e.id };
  const best = { villain: [0], couple: [0], split: [] }[e.id];  
  return { kind: "event", tag: "취미 모임", title: e.t, text: e.x, onChoose: "cl_ev", choices: e.c, ...(best ? { best } : {}) };
}
 
 
 
 
 
 
export const CL_QT = { from: 3, gap: 3, slow: 12, fastN: 6, big: 25, sat: [6, 3], mem: 2, hp: -4 };
if (typeof process !== "undefined" && process.env?.CLQ) Object.assign(CL_QT, JSON.parse(process.env.CLQ));  
 
const QT_SIG = {
  wine: ["분기 시음회", "한 지역 와인만 모아 놓고 마셔 보자는 말이 나왔다. 병을 제대로 갖추려면 회비로는 모자란다.", "여섯 병을 제대로 갖춘다", "라벨을 가리고 따랐다. 제일 싼 병이 일 등을 했다. 그날 사진을 보고 두 사람이 가입을 물었다.", "각자 한 병씩 들고 온다", "같은 병이 세 번 나왔다. 다들 웃었고, 세 병 다 비웠다."],
  book: ["작가와 만나는 밤", "이번에 읽은 책의 작가가 동네 서점 행사에 온다. 우리 모임에도 한 시간 들를 수 있다고 한다. 사례비가 든다.", "작가를 모신다", "작가가 회원들이 밑줄 친 문장을 하나씩 읽어 줬다. 서점 주인이 옆에서 모임 전단을 받아 갔다.", "우리끼리 낭독회를 한다", "한 사람이 한 쪽씩 소리 내어 읽었다. 목소리로 들으니 다른 책 같았다."],
  board: ["분기 대회", "석 달 동안 한 게임 기록을 모아 대회를 열자는 말이 나왔다. 상품이 있어야 판이 달아오른다.", "상품을 걸고 대회를 연다", "결승은 밤 열한 시에 끝났다. 우승자가 상품으로 받은 게임을 그 자리에서 뜯었다. 구경 왔던 친구 둘이 남았다.", "상품 없이 리그전만 한다", "칠판에 순위표를 적었다. 꼴찌가 제일 크게 웃었다."],
  run: ["단체 대회 출전", "다 같이 대회에 나가자는 말이 나왔다. 단체 참가비와 같은 색 티셔츠 값이 든다.", "단체로 대회에 나간다", "같은 티셔츠가 출발선에 줄지어 섰다. 결승선 사진이 모임 대표 사진이 됐다. 그 사진을 보고 두 사람이 따라 뛰겠다고 왔다.", "늘 뛰던 길을 길게 뛴다", "평소의 두 배를 뛰었다. 끝나고 편의점 앞에서 먹은 컵라면이 제일 맛있었다."],
  band: ["분기 발표회", "석 달 연습한 곡이 세 곡 모였다. 작은 공연장을 빌리면 친구와 가족을 부를 수 있다.", "공연장을 빌려 발표회를 연다", "객석 서른 석이 찼다. 둘째 곡에서 박자가 나갔는데 아무도 몰랐다. 객석에 있던 두 사람이 악기를 배우겠다고 했다.", "연습실에서 우리끼리 합주 발표를 한다", "휴대폰 한 대로 찍었다. 다시 보니 생각보다 들을 만했다."],
  photo: ["분기 사진전", "석 달 치 출사 사진이 쌓였다. 동네 카페 벽을 한 달 빌려 걸 수 있다. 인화와 액자 값이 든다.", "카페 벽에 사진전을 연다", "카페 손님이 사진 앞에 한참 서 있었다. 방명록에 '저도 찍고 싶어요'가 두 줄 적혔다.", "단톡방에서 품평회를 한다", "한 장씩 올리고 한 줄씩 말했다. 제일 말이 없는 회원 사진에 하트가 제일 많았다."],
  travel: ["분기 큰 여행", "이번 큰 여행 후보가 나왔다. 1박 2일, 버스를 대절하면 다 같이 갈 수 있다. 예약금은 모임장이 먼저 낸다.", "버스를 대절해 1박 2일로 간다", "버스 안에서 자기소개를 다시 했다. 돌아오는 길에는 다들 잤다. 사진첩을 본 두 사람이 다음 여행을 물었다.", "당일치기로 가까운 곳에 간다", "기차로 한 시간. 점심 먹고 걷고 돌아왔다. 아무도 지치지 않았다."],
  soccer: ["단체 관람의 날", "큰 경기가 다가온다. 화면이 큰 호프집을 통째로 빌리면 다 같이 볼 수 있다. 예약금이 든다.", "호프집을 통째로 빌린다", "골이 들어가자 모르는 사람끼리 껴안았다. 그날 들른 손님 둘이 단톡방에 들어왔다.", "평소 모이던 곳에서 본다", "화면은 작았고 목소리는 컸다. 졌지만 2차는 갔다."],
};
const QT_ALL = {
  new: ["신입 환영의 날", "요 몇 달 사이 들어온 회원이 꽤 된다. 아직 서로 이름을 다 모른다.", "환영 모임을 따로 연다", "이름표를 달고 둘씩 짝을 지었다. 신입 한 명이 친구를 데려와도 되느냐고 물었다.", "정기 모임 앞 10분을 자기소개로 쓴다", "한 사람에 한 문장씩. 생각보다 금방 끝났고, 생각보다 많이 웃었다."],
  out: ["바깥 모임", "늘 같은 자리에서만 모였다. 한 번쯤 밖에서 하자는 말이 나왔다.", "강이 보이는 옥상을 하루 빌린다", "평소 안 나오던 회원까지 왔다. 옆 테이블 사람이 무슨 모임이냐고 물었다.", "근처 공원에 돗자리를 편다", "돗자리 네 장. 바람이 좋아서 예정보다 한 시간 더 있었다."],
  year: ["모임 총회", "한 해에 한 번, 회비를 어디에 썼는지 밝히고 다음 계획을 정하는 날이다.", "식당을 빌려 총회 겸 잔치를 연다", "정산표를 화면에 띄우고 박수로 통과시켰다. 개근상을 받은 회원이 울컥했다. 구경 온 지인 둘이 가입을 물었다.", "단톡방 투표로 대신한다", "투표 세 건, 반대 없음. 십 분 만에 끝났다. 남는 시간에 평소 모임을 했다."],
};
const QT_ORDER = ["sig", "new", "out", "year"];
 
export const YR_FULL = 3; const YR_ORDER = ["sig", "out", "year"];
export function yrFold(s) {  
  const C = s.club, Q = CL_QT; if (!qtSlow(s) || C.qt?.p == null || (C.qt.sl || 0) < YR_FULL) return null;
  const c = Math.max(5, Math.round(Q.big * pi(s) / 5) * 5), big = C.qt.p === 0 && s.cash >= c, nm = (QT_SIG[C.kind]?.[0] || "모임").replace(/^분기 /, ""); C.qt = { ...C.qt, n: (C.qt.n || 0) + 1, t: s.t };
  C.sat = clamp(C.sat + Q.sat[big ? 0 : 1], 0, 100);
  if (!big) return { note: `취미 모임: 올해도 ${jo(nm, "을", "를")} 가볍게 열었어요. 회원 만족 +${Q.sat[1]}.` };
  const b = C.members; s.cash -= c; C.cum -= c; addMoney(s, "exp", "모임 비용", c); C.members = Math.min(Math.max(capOf(s), b), b + Q.mem); C.peak = Math.max(C.peak || 0, C.members);
  return { note: `취미 모임: 올해도 ${jo(nm, "을", "를")} 크게 열었어요. −${won(c)} · 회원 만족 +${Q.sat[0]}${C.members > b ? ` · 회원 +${C.members - b}명` : ""}.` };
}
const qtSlow = (s) => (s.club?.qt?.n || 0) >= CL_QT.fastN || s.s2g?.club?.in != null;
export function qtDue(s) {
  const C = s.club, Q = CL_QT; if (!C?.kind || C.members < CL_BAL.thin || (C.months || 0) < Q.from) return false;
  return !C.qt || s.t - C.qt.t >= (qtSlow(s) ? Q.slow : Q.gap);
}
export function qtScene(s, force) {  
  const C = s.club, Q = CL_QT, slow = qtSlow(s), id = force || (slow ? YR_ORDER[(C.qt?.sl || 0) % YR_ORDER.length]   : QT_ORDER[(C.qt?.n || 0) % QT_ORDER.length]), X = (id === "sig" ? QT_SIG[C.kind] : QT_ALL[id]) || QT_ALL.new;
  if (!force) C.qt = { ...(C.qt || {}), n: (C.qt?.n || 0) + 1, t: s.t, ...(slow ? { sl: (C.qt?.sl || 0) + 1 } : {}) };
  const c = Math.max(5, Math.round(Q.big * pi(s) / 5) * 5), AW = !force && (id === "out" || id === "year") ? AG.more(s, id) : null;  
  return { kind: "event", tag: "취미 모임", title: slow && !force ? `올해의 모임 · ${X[0].replace(/^분기 /, "")}` : `이번 분기 모임 · ${X[0]}`, text: AW?.x || X[1], bg: "cafe", onChoose: "cl_qt", clQt: id,
    choices: [{ t: `${X[2]} (−${won(c)})`, cost: c, eff: { cash: -c, cashAs: "모임 비용", hp: Q.hp }, text: X[3] }, { t: X[4], eff: { mental: 1 }, text: X[5] }] };
}

 
 
 
 
 
 
export const CL_MG = { perYear: 4, sat: 3, up: 0.15, down: 0.05, best: 0.85, low: 0.2, promo: 0.5 };
export function bigMeet(s, sc, i) {  
  const C = s?.club; if (!D.CLUB_MG_ON || !C?.kind || !sc) return null;
  if (C.mg && C.mg.y === Math.floor(s.t / 12) && C.mg.n >= CL_MG.perYear) return null;
  const g = sc.s2g, hit = CMR.isJoint(sc, i)   || (sc.onChoose === "cl_qt" ? i === 0 : sc.onChoose === "s2g" && g?.k === "club" ? (g.ph === "fin" ? !s.s2g?.club?.low : g.ph === "af" ? g.id === "again" && i <= 1 : g.ph === "yr" ? /^y_(move|bday)$/.test(g.id) && i === 0 : false) : false);
  return hit ? { t: String(sc.title || "").replace(/^(이번 분기 모임|올해의 모임) · /, ""), kind: C.kind, n: KINDS[C.kind].n } : null;
}
const satL = (C, b) => { const d = Math.round((C.sat - b) * 10) / 10; return d > 0 ? `회원 만족 +${d}` : "회원 만족은 이미 꽉 찼어요"; };  
export function mgEffect(s) {
  const M = s._clMg, C = s.club, B = CL_MG, out = []; if (M === undefined) return out; delete s._clMg; if (!D.CLUB_MG_ON || !M || !C?.kind || !Number.isFinite(+M.score)) return out;
  const x = clamp(+M.score, 0, 1), k = (x - 0.5) * 2, y = Math.floor(s.t / 12); C.mg = { y, n: C.mg?.y === y ? C.mg.n + 1 : 1, tot: (C.mg?.tot || 0) + 1 };
  out.push(`${M.name || "자리 배정"} ${M.grade || "보통"}`);  
  const v = Math.round(k * B.sat); if (v) { C.sat = clamp(C.sat + v, 0, 100); out.push(`회원 만족 ${v > 0 ? "+" : "−"}${Math.abs(v)}`); }
  if (x >= B.best) { C.promo = (C.promo || 0) + B.promo; out.push("입소문이 나서 다음 달에 새 회원이 더 와요"); if (C.members < capOf(s)) { C.members++; C.peak = Math.max(C.peak || 0, C.members); out.push("회원 +1명"); } }
  else if (x < B.low && C.members > CL_BAL.thin) { C.members--; out.push("회원 −1명"); }
  const m = Math.round(Math.max(0, C.last?.profit || 0) * k * (k > 0 ? B.up : B.down));
  if (m) { s.cash += m; C.cum += m; addMoney(s, m > 0 ? "inc" : "exp", m > 0 ? "모임 회비" : "모임 비용", Math.abs(m)); out.push(m > 0 ? `그 자리에서 낸 찬조금 +${won(m)}` : `남은 음식값 −${won(-m)}`); }
  return out;
}
export const guestPick = (s, sc) => CG.botPick(s, sc);  

export default {
  key: "club", prefix: "cl_", hubName: "취미 모임",
  init: () => ({ ...(D.CB_STAGE_ON ? { stg: { sg: 0, sn: 0 } } : {}), v: 1, kind: null, members: 0, sat: 60, run: 0, promo: 0, after: 0, fi: 1, lv: 0, sub: false, share: false, prepay: false, wait: 0, months: 0, fullRun: 0, peak: 0, cum: 0, evT: -99, hist: [], last: null }),
  money: { inc: ["모임 회비"], exp: ["모임 비용"] },
  actions: {
    cl_open: { n: "모임 만들기", ap: 1, hp: 3, desc: D.CLUB1_ON ? "종목을 골라요. 다녀 본 취미면 같이 다니던 사람들이 첫 회원이 돼요" : "다녀 본 취미 중에서 종목을 골라요. 같이 다니던 사람들이 첫 회원이 돼요" },
    cl_host: { n: "이번 주 모임 진행", ap: 1, hp: 4, mental: 1, desc: "한 달에 네 번. 빠지면 회원 만족이 내려가요. 말빨·매력 +", stat: { talk: 0.3, charm: 0.3 } },
    cl_promo: { n: "회원 모집", ap: 1, hp: 2, desc: "모임 소개 글과 지인 초대. 마케팅이 높을수록 많이 와요", stat: { mkt: 0.4 } },
    cl_after: { n: "뒤풀이 열기", ap: 1, hp: 5, mental: 3, desc: "회원 만족이 크게 올라요. 내 돈이 조금 들어요", stat: { charm: 0.4 } },
    cl_fee: { n: "회비 조정", ap: 0, hp: 0, desc: "올리면 남는 돈이 늘고 나가는 사람도 늘어요" },
    cl_sub: { n: "부운영진 세우기/해제", ap: 0, hp: 0, desc: "회원 20명부터(정원이 작은 모임은 정원이 차면). 모임 절반을 대신 진행해요(수고비)" },
    cl_partner: { n: "모임방장 만나기", ap: 1, hp: 3, desc: "다른 모임을 내 파티룸에 유치해요(매력 판정). 지점당 2개까지", stat: { charm: 0.3 } },
    cl_close: { n: "모임 접기", ap: 0, hp: 0, desc: "회원들에게 마지막 인사를 해요" },
  },
  can(s, id, arg) {
    const C = s.club, B = CL_BAL;
    if (id === "cl_open") return C.kind ? "이미 모임이 있어요" : !openKinds(s).length ? `모이는 취미를 ${B.need}번 넘게 다녀야 해요` : null;
    if (id === "cl_partner") { const n = (s.pr?.rooms || []).filter((x) => x.status === "open").length; return !SJ.isActive(s, "pr") || !n ? "파티룸 지점이 있어야 해요" : SJ.hbOnline(s) ? "모임 금지 기간이라 모일 모임이 없어요" : (s.pr.partners || 0) >= n * B.partnerMax ? "지점마다 2개까지예요" : null; }
    if (!C.kind) return "먼저 모임을 만들어요";
    if (id === "cl_host") return C.run >= B.weeks ? "이번 달 모임은 다 진행했어요" : null;
    if (id === "cl_sub") { const n = Math.min(B.subAt, fullOf(s)); return !C.sub && C.members < n ? `회원 ${n}명부터예요` : null; }  
    return null;
  },
  act(s, r, id, arg, boost = 1) {
    const C = s.club, B = CL_BAL, P = pi(s);
    if (id === "cl_open") {
      const ks = openKinds(s), k = ks.includes(arg) ? arg : ks.sort((a, b) => (s.hb.cnt[b] || 0) - (s.hb.cnt[a] || 0))[0], K = KINDS[k];
      AG.open(C); C.kind = k; C.on = SJ.hbOnline(s);   C.members = clamp(Math.round((s.hb.cnt[k] || 0) * B.seed) + 2, 3, 10) + (D.CLUB1_ON && !C.peak ? s.sj?.rp?.club?.prep || 0 : 0)  ; C.sat = 65; C.months = 0;
      log(s, `${jo(K.n, "을", "를")} 만들었다. 첫 회원 ${C.members}명.`, "work");
      return { lines: [`${K.n} 시작 · 첫 회원 ${C.members}명`, `월 회비 ${won(feeOf(s))} · ${venueOf(s) === "mine" ? "내 파티룸에서" : K.venue ? "공간을 빌려서" : "장소 없이"}`], msg: (s.hb?.cnt?.[k] || 0) >= B.need ? "같이 다니던 사람들에게 먼저 말했다. \"제가 하나 만들어 보려고요.\"" : "친한 사람 셋에게 메시지를 보냈다. \"나 모임 하나 만들었는데 자리만 채워 줘.\"", ...(() => { const d = CLT.dayScene(s); return d ? { scene: d } : {}; })()   };
    }
    if (id === "cl_host") { C.run++; const b0 = C.sat; C.sat = clamp(C.sat + 1 * boost, 0, 100); return { lines: [`이번 달 진행 ${C.run}/${B.weeks}`, satL(C, b0)], msg: C.run === B.weeks ? "이번 달 모임을 한 번도 안 빠졌다." : "단톡방에 오늘 사진이 올라왔다." }; }
    if (id === "cl_promo") { C.promo += boost; return { lines: ["다음 달에 새 회원이 더 와요"], msg: "모임 소개 글에 사진 세 장을 붙였다." }; }
    if (id === "cl_after") { const c = Math.round(B.afterCost * P * (C.spon?.k === "pub" && s.t - C.spon.t < 3 ? 0.5 : 1)  ); s.cash -= c; addMoney(s, "exp", "모임 비용", c); C.after++; const b0 = C.sat; C.sat = clamp(C.sat + B.after * boost, 0, 100); return { lines: [`돈 −${won(c)}`, satL(C, b0)], msg: SJ.hbOnline(s) ? "집집마다 배달을 보내고 화면 앞에서 건배했다. 한 명은 잔이 없어서 밥그릇을 들었다." : "2차까지 갔다. 다음 모임 참석 투표가 벌써 찼다." }; }
    if (id === "cl_fee") { C.fi = arg === "down" ? Math.max(0, (C.fi ?? 1) - 1) : arg === "up" ? Math.min(B.fees.length - 1, (C.fi ?? 1) + 1) : ((C.fi ?? 1) + 1) % B.fees.length; return { lines: [`월 회비 ${won(feeOf(s))}`], msg: C.fi >= 2 ? "공지를 올리고 한참 단톡방을 못 봤다." : "회비를 다시 정했다." }; }
    if (id === "cl_sub") { C.sub = !C.sub; return { lines: [C.sub ? `부운영진: 모임 절반을 대신 진행(월 ${won(Math.round(B.subPay * P))})` : "부운영진 해제"], msg: C.sub ? "제일 성실한 회원에게 열쇠를 맡겼다." : "다시 내가 다 한다." }; }
    if (id === "cl_partner") {
      const ok = r.chance(clamp(0.5 + ((s.st.charm || 0) - B.partnerDc) / 100, 0.15, 0.92) * Math.min(1.2, boost));
      if (ok) { s.pr.partners = (s.pr.partners || 0) + 1; log(s, "다른 모임을 내 파티룸에 유치했다.", "work"); return { lines: [`정기 모임 유치 ${s.pr.partners}개`, "그 지점의 평일 밤이 찼어요"], msg: "\"매주 화요일 저녁, 여기로 할게요.\" 모임방장이 일정표에 내 지점을 적었다." }; }
      return { lines: ["이번엔 못 잡았어요"], msg: "\"지금 쓰는 곳이 있어서요.\" 명함만 주고받았다." };
    }
    if (id === "cl_close") { const n = C.members; clReset(C, true); return { lines: ["모임을 접었어요"], msg: `회원 ${n}명에게 마지막 공지를 올렸다.` }; }
    return { lines: [], msg: "" };
  },
  choose: {
    cl_ev(s, r, i, ok) {
      const C = s.club, id = s._clEv?.id, out = [], lose = (f) => { const n = Math.min(C.members, Math.max(1, Math.round(C.members * f))); C.members -= n; out.push(`회원 −${n}명`); }, sat = (v) => { C.sat = clamp(C.sat + v, 0, 100); out.push(`회원 만족 ${v > 0 ? "+" : ""}${v}`); };
      if (id === "villain") { if (i === 0) { C.members = Math.max(0, C.members - 1); out.push("회원 −1명"); sat(6); } else if (i === 1) { if (ok) sat(5); else { sat(-8); lose(0.1); } } else { sat(-6); lose(0.12); } }
      else if (id === "couple") { if (i === 0) sat(2); else if (i === 1) { if (ok) sat(4); else lose(0.15); } else { lose(0.06); sat(-3); } }
      else if (id === "split") { if (i === 0) { C.share = true; out.push("회비의 15%를 나눠 줘요"); } else if (i === 1) { lose(0.33); sat(4); } else { sat(-10); lose(0.1); } }
      else if (id === "freerider") { if (i === 0) { C.prepay = true; out.push("선결제: 새 회원 −15%, 회비가 다 걷혀요"); } else { C.leak = 6; out.push("6달 동안 회비의 15%가 안 걷혀요"); } }
      return out;
    },
    cl_qt(s, r, i, okv, sc) {  
      const C = s.club, Q = CL_QT, out = []; if (!C?.kind) return out; if (C.qt) C.qt.p = i;  
      const v = Q.sat[i] ?? 0; C.sat = clamp(C.sat + v, 0, 100); if (v) out.push(`회원 만족 +${v}`);
      if (i === 0) { const b = C.members; C.members = Math.min(Math.max(capOf(s), b), b + Q.mem); C.peak = Math.max(C.peak || 0, C.members); if (C.members > b) out.push(`회원 +${C.members - b}명`); else out.push("정원이 차 있어 새 회원은 못 받았다"); C.cum -= sc?.choices?.[0]?.cost || 0;   }
      out.push(...mgEffect(s)); return out;
    },
    cl_gst: (s, r, i, okv, sc) => CG.choose(s, r, i, okv, sc),  
    cl_day: (s, r, i) => CLT.dayChoose(s, i),  
    cl_lt: (s, r, i, okv, sc) => CLT.choose(s, i, sc),  
    cl_g2: (...a) => CMR.CHOOSE.cl_g2(...a), cl_g2l: (...a) => CMR.CHOOSE.cl_g2l(...a), cl_g2e: (...a) => CMR.CHOOSE.cl_g2e(...a), cl_y1: (...a) => CMR.CHOOSE.cl_y1(...a),  
    cl_pn: (s, r, i, okv, sc) => CPN.choose(s, r, i, okv, sc),  
  },
  slot: (s) => !!(s.club?.kind && SJ.isActive(s, "club") && myRoom(s)),  
  idle(s, r, notes) { if ((!D.SLOT15_ON || D.CLUB1_ON) && eligible(s) && !SJ.isFound(s, "club")) { SJ.found(s, "club", "취미에서"); notes.push("취미 모임을 오래 다니다 보니, 내가 하나 만들어도 되겠다는 생각이 들었다. (투잡 발견: 취미 모임)"); } },  
  month(s, r, notes, scenes) {
    const C = s.club, B = CL_BAL, P = pi(s), K = KINDS[C.kind];
    if (!K) { C.hist.push(0); if (C.hist.length > 24) C.hist.shift(); return 0; }
    const FL = CMR.flow(s, capOf(s));  
    const hosted = Math.min(B.weeks, C.run + (C.sub ? 2 : 0)), q = hosted / B.weeks, cap = capOf(s), fee = feeOf(s), season = K.sea && !K.sea.includes(s.cal) ? 0.4 : 1;
     
    C.sat = clamp(C.sat - (C.sat - 60 - mod(s, "clSat", 0)) * 0.08 + (q - 0.75) * 16 - (C.fi >= 2 ? (C.fi - 1) * 2 : 0) - (C.members > cap * 0.95 ? 2 : 0) + FL.sat, 0, 100);
     
    const thin = C.members < B.thin, wom = thin ? 0 : C.members * B.wom * slw("wom") * (C.sat / 70);
    let join = ((CL_SLOW.on ? CL_SLOW.base : 0.5) + C.promo * B.promo * slw("promo") * (1 + (s.st.mkt || 0) / 200) + wom) * season * (1 + (s.st.charm || 0) / 400) * (C.prepay ? 0.85 : 1) * mod(s, "clJoin", 1) * FL.join * CPN.joinK(s)   * (1 + 0.15 * r.normal());
    const leaveR = (B.leave + (thin ? B.thinLeave : 0) + Math.max(0, 55 - C.sat) / 180 + (C.fi >= 2 ? (C.fi - 1) * 0.02 : 0)) * K.keep * (season < 1 ? 1.5 : 1) * mod(s, "clLeave", 1) * FL.leave;
    const leave = C.members * leaveR;
    const next = Math.round(C.members + Math.max(0, join) - leave) + FL.add;
    C.wait = next > cap ? Math.min(30, (C.wait || 0) + (next - cap)) : Math.max(0, (C.wait || 0) - 1);
    const peak0 = C.peak || 0;  
    C.members = clamp(next, 0, cap); C.peak = Math.max(C.peak, C.members);
     
    const paid = C.members * (C.leak > 0 ? 0.85 : 1); if (C.leak > 0) C.leak--;
    const on = s.era?.pandemic > 0;   const rev = Math.round(paid * fee * (on ? 0.7 : 1)), v = on ? "none" : venueOf(s);
    const rent = v === "rent" ? Math.round(B.rentPer * hosted * P) : 0;
    const cost = Math.round(rent + C.members * K.per * P * (on ? 0.3 : 1) + (C.sub ? B.subPay * P : 0) + CMR.g2Pay(s) + (C.share ? rev * 0.15 : 0));
    s.cash += rev - cost; addMoney(s, "inc", "모임 회비", rev); addMoney(s, "exp", "모임 비용", cost);
    const profit = rev - cost; C.cum += profit; C.months++; C.fullRun = C.members >= fullOf(s) ? C.fullRun + 1 : 0;
    CMR.tick(s, cap); CMR.note(s, notes);  
    C.last = { members: C.members, joined: Math.round(Math.max(0, join)) + FL.add, left: Math.round(leave), rev, cost, profit, hosted, rent, sat: Math.round(C.sat), cap };
    C.lv = C.fullRun >= CL_STG.stgRun ? 3 : C.members >= fullOf(s) && C.months >= CL_STG.stgM3 ? 2 : C.members >= B.thin ? 1 : 0;  
    stageTick(s, notes, scenes);  
    if (C.run < B.weeks - (C.sub ? 2 : 0)) notes.push(`취미 모임: 이번 달 모임을 ${B.weeks - hosted}번 못 열었어요. 회원 만족이 내려가요.`);
    if (thin && C.months >= 3) if (C.last.left > 0) notes.push(`취미 모임: 회원이 ${B.thin}명이 안 돼 썰렁해요. 이번 달에 ${C.last.left}명이 나갔어요.`); else if (C.months % 6 === 0) notes.push(`취미 모임: 회원이 ${B.thin}명이 안 돼 썰렁해요.`);
    if (C.wait > 0 && C.members >= cap && (peak0 < cap || C.months % 6 === 0)) notes.push(`취미 모임: 정원이 찼어요. 대기 ${C.wait}명. ${CMR.on() && !C.g2 && !C.g2q?.no && capTop(s) ? "한 반을 더 만들면 받을 수 있어요." : capTop(s) ? (!D.CB_STAGE_ON || stageOf(s) >= 3 || (C.fi ?? 1) !== 1 ? "이 종목은 더 크게 모이기 어려워요. 회비를 올릴 수 있어요." : "이 종목은 더 크게 모이기 어려워요.")   : !D.CB_STAGE_ON || stageOf(s) >= 3 || (C.fi ?? 1) !== 1 ? "회비를 올리거나 더 큰 공간이 필요해요." : "더 큰 공간이 필요해요."}`);  
    CPN.quiet(s, notes); const alone = C.members === 0 && CPN.due(s);    
    if (C.members === 0 && C.months >= 4 && !alone) { notes.push("취미 모임: 회원이 아무도 안 남았어요. 모임이 멈췄어요."); clReset(C, false); }
    else if (CPN.due(s) && !scenes.some((x) => x.kind === "event")) scenes.push(CPN.scene(s));  
    else if (!scenes.some((x) => x.kind === "event") && ((x) => x && scenes.push(x))(CPN.after(s, notes))) ;  
    else if (D.CLUBMORE_ON && !scenes.some((x) => x.kind === "event") && ((x) => x && scenes.push(x))(CMR.scene(s))) ;  
    else if (qtDue(s) && !scenes.some((x) => x.kind === "event") && !(s.sceneLater || []).some((x) => x?.onChoose === "cl_gst")  ) { const yf = yrFold(s); if (yf) notes.push(yf.note); else scenes.push(qtScene(s)); }  
    else if (C.members >= B.thin && s.t - C.evT >= B.evGap && r.chance(B.evP) && !scenes.some((x) => x.kind === "event")) { C.evT = s.t; scenes.push(ev(s, r)); }
    if (C.kind && !scenes.some((x) => x.kind === "event")) { const as = AG.scene(s); if (as) scenes.push(as); }
    if (C.kind && !scenes.some((x) => x.kind === "event")) { const ls = CLT.scene(s); if (ls) scenes.push(ls); }  
    if (C.kind) GU.month(s, "club", notes, scenes, C.months);  
    C.run = 0; C.promo = 0; C.after = 0;
    C.hist.push(profit); if (C.hist.length > 24) C.hist.shift();
    UND.fxNote(s, "club", C, notes, UND_NOTE);  
    return profit;
  },
  late: (s, notes, scenes) => CG.month(s, notes, scenes),  
  todos(s) { const C = s.club, B = CL_BAL, t = []; if (!C.kind) t.push({ lv: 1, text: "취미 모임: 종목을 골라 모임 만들기", at: "cl_open" }); else if (C.run < B.weeks - (C.sub ? 2 : 0)) t.push({ lv: C.run === 0 ? 2 : 1, text: `취미 모임: 이번 달 진행 ${C.run}/${B.weeks}`, at: "cl_host" }); return t; },
  stopWhy: () => null,
  onStop(s) { const C = s.club; if (C) clReset(C, true); },
  migrate(s, T) { if (!T.v) T.v = 1; T.hist = T.hist || []; },
  milestones: [
    { key: "cl_first", title: "여덟 번째 회원", test: (s) => (s.club?.members || 0) >= 8, lines: (s) => [KINDS[s?.club?.kind]?.venue === false ? "출석을 부르다 처음으로 숫자를 다시 셌다." : "의자가 모자라 옆방에서 빌려 왔다.", "이제 한두 명이 빠져도 모임이 열린다."] },
    { key: "cl_full", title: "정기 모임", test: (s) => (s.club?.members || 0) >= fullOf(s), lines: (s) => [fullOf(s) < CL_BAL.full ? `단톡방 인원이 ${fullOf(s)}명, 정원이 찼다.` : "단톡방 인원이 스물을 넘었다.", "처음 보는 사람이 \"소개받고 왔어요\"라고 했다."] },
    { key: "cl_end_wait", end: true, kind: "good", epi: "내가 만든 모임은 지금도 매주 열린다. 대기 명단이 있다.", title: "대기 명단이 있는 모임", test: (s) => (s.club?.fullRun || 0) >= CL_STG.endRun, lines: (s) => [fullOf(s) < CL_BAL.full ? "정원이 꽉 찬 달이 열두 달 이어졌다." : "회원 스무 명 넘는 달이 열두 달 이어졌다.", "들어오려면 누가 나가길 기다려야 한다."] },
    { key: "cl_end_empty", end: true, kind: "bad", epi: "모임 단톡방에는 이제 나 혼자 남았다.", title: "빈 방의 모임장", test: (s) => (s.club?.peak || 0) >= 8 && !s.club?.kind && (s.club?.months || 0) >= 6 && (s.club?.members || 0) === 0, lines: ["한때 여덟 명이 넘던 모임이 멈췄다.", "마지막 공지에 읽음 표시가 하나도 안 붙었다."] },
  ],
  synergy: [
    { id: "cl_pr", kind: "good", n: "취미 모임 × 파티룸", need: "취미 모임 + 파티룸 지점", desc: "내 지점에서 열면 대관료 0, 투잡 칸을 안 써요", test: (s) => !!s.sj?.active?.includes("club") && !!s.sj?.active?.includes("pr") && (s.pr?.rooms || []).some((x) => x.status === "open") },
    { id: "cl_late", kind: "bad", n: "주 1회 모임 × 회사", need: "취미 모임 + 회사 다니는 중", desc: "매주 저녁을 비워야 해요: 한 달 행동력 4", test: (s) => !!s.sj?.active?.includes("club") && !(s.co.quit || s.co.fired) },
  ],
  traits: [  
    { trait: "insider", t: "아는 사람이 아는 사람을 데려온다: 취미 모임 새 회원 +10%", m: { clJoin: 1.1 } },
    { trait: "kakaoowner", t: "단톡방 굴리는 법을 안다: 취미 모임 이탈 −15%", m: { clLeave: 0.85 } },
    { trait: "lecturer", t: "모임 진행이 매끄럽다: 취미 모임 회원 만족 +5", m: { clSat: 5 } },
    { trait: "copywriter", t: "모집 글 한 줄이 다르다: 취미 모임 새 회원 +8%", m: { clJoin: 1.08 } },
    { trait: "homebody", t: "모임 날 저녁이 버겁다: 취미 모임 이탈 +10%", m: { clLeave: 1.1 } },
  ],
  info: { inc: "회원 20명이면 월 0~30만"  , hours: "주 1회 저녁" },
};
GU.use({ clubCap: capOf });  
