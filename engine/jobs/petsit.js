 
 
 
 
 
 
import * as D from "../defs.js";
import { addMoney, log, won, gainStat, creditRoom, addLoan, CHAR, jo, helperPower, mod, ensureRel, pushUnl, clientOk, txPick, txOk } from "../core.js";  
import * as SYN from "../syn.js"; import * as GEN from "../../gen/data.js";  
import * as GU from "./guest.js";  
import * as SJ from "../sj.js";
import { has as hasItem } from "../items.js";  
import { LATE_PET, SOLO_EV } from "./petsit_data.js";  
import * as SPX from "./petsit_species.js";  
import { atWork } from "../leave.js"; import { RD } from "../round.js";   import * as UND from "../und.js";  

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export const PS_BAL = {
  wk: 8, fee: 0.25, travel: 1.8,  
  peak: [1, 2, 7, 8, 9, 12], peakX: 1.6,  
  homes: [5, 7, 9, 10], inq: { base: 0.35, promo: 0.9, rev: 1 / 14, max: 3 },
  trust: { meet: 42, noMeet: 22, visit: 4, report: 6, miss: -22, cap: 100, regular: 70 },
  miss: { refund: 1, star: 0.12 }, clash: 0.1,  
  ev: { p: 0.1, noMeetX: 2.2, gap: 4 },
  lv: [1, 3, 6],  
  gate: { lv: 3, certN: 6, certDc: 55, certCost: 30, dep: 2500, fit: 1800, rent: 260, regMo: 3, ins: [0, 12, 28], hireCost: 150 },  
  pro: { wage: 270, per: 12, dayFee: 40, night: 6, nightPer: 30, over: 0, dem: 19, rooms: 60,   supplies: 5, careEach: 3, quitP: 0.12, staffCap: [3, 6, 10], branch: [0, 5000, 9000], rentX: [1, 2.1, 3.4], fill0: 0.25, wom: 0.035, promo: 2.5, visitPer: 22, visitNet: 0.55 },
};
if (typeof process !== "undefined" && process.env?.PSB) { const o = JSON.parse(process.env.PSB); for (const k of Object.keys(o)) PS_BAL[k] = typeof o[k] === "object" && !Array.isArray(o[k]) ? { ...PS_BAL[k], ...o[k] } : o[k]; }
export const LV_N = ["첫 방문", "첫 단골", "믿고 맡기는 시터", "동네에서 유명한 시터", "돌봄 회사"];
export const GATES = [["cert", "자격", "돌봄 교육을 이수하고 시험을 본다"], ["place", "영업장", "자리를 구하고 시설 기준을 맞춘다"], ["reg", "등록", `지자체 심사 ${PS_BAL.gate.regMo}달(그동안 월세만 나감)`], ["ins", "보험", "배상책임 보험. 보장 범위를 고른다"], ["staff", "첫 직원", "시터를 뽑고 가르친다"]];
const pi = (s) => SYN.pi(s);
const HOME_N = ["고양이 두 마리 집", "노령묘 한 마리 집", "겁 많은 고양이 집", "말티즈 한 마리 집", "고양이 세 마리 집", "토끼와 고양이 집", "시바견 한 마리 집", "아기 고양이 집", "푸들 두 마리 집", "코리안숏헤어 남매 집", "먼치킨 한 마리 집", "닥스훈트 한 마리 집"];
const AREA = ["역 앞 오피스텔", "언덕 위 빌라", "신축 아파트 12층", "오래된 주택 2층", "공원 옆 아파트", "복층 원룸", "단지 끝 동 3층"];
export const regulars = (C) => C.homes.filter((h) => h.trust >= PS_BAL.trust.regular).length;
export const isPro = (s) => !!s.petsit?.g?.reg && !!s.petsit?.g?.place;
export const gateStep = (C) => GATES.findIndex(([k]) => !C.g[k]);  
export const gateOpen = (C) => C.lv >= PS_BAL.gate.lv || Object.values(C.g).some(Boolean);
export const gateNeed = () => PS_BAL.lv[PS_BAL.gate.lv - 1];  
export const staffCap = (C) => PS_BAL.pro.staffCap[C.br || 0];
 
 
export const PS_UND = { extra: 1, dc: 8, careEach: 4 };
if (typeof process !== "undefined" && process.env?.PSU) Object.assign(PS_UND, JSON.parse(process.env.PSU));  
const HARD_N = ["노령견 한 마리 집", "대형견 한 마리 집", "약을 챙겨야 하는 노령묘 집", "대형견 두 마리 집", "눈이 어두운 노령견 집"];
export const undFx = (s) => ({ on: UND.jobs().includes("petsit"), v: UND.score(s, "petsit"), skilled: UND.at(s, "petsit", UND.TH.숙련), pro: UND.at(s, "petsit", UND.TH.전문) });
const baseCap = (C) => PS_BAL.homes[Math.min(3, C.lv)];
export const bigDog = (s) => helperPower(s, "ps_bigdog") > 0;  
export const hardExtra = (s) => (UND.at(s, "petsit", UND.TH.숙련) ? PS_UND.extra : 0) + (bigDog(s) ? 1 : 0);
export const homeCap = (s, hard) => baseCap(s.petsit) + (hard ? hardExtra(s) : 0);  
export const hardOpen = (s) => { const C = s.petsit; return hardExtra(s) > 0 && C.homes.length >= baseCap(C) && C.homes.length < homeCap(s, true); };  
export const careEach = (s) => (s && UND.at(s, "petsit", UND.TH.전문) ? PS_UND.careEach : PS_BAL.pro.careEach);
export const careNeed = (C, s) => Math.ceil((C.staff || 0) / careEach(s));  
 
 
export const PS_HELP = { ps_vet: "c127", ps_ref: "c128", ps_biz: "c129" };
export const psHelp = (s, eff) => Math.min(1.5, helperPower(s, eff) || (s.rel?.[PS_HELP[eff]]?.helper ? 1 : 0));
const helpName = (eff, def) => CHAR[PS_HELP[eff]]?.name || def;
export function placeCost(s) { const G = PS_BAL.gate, cut = 1 - 0.2 * Math.min(1, psHelp(s, "ps_biz")); return { dep: Math.round(G.dep * pi(s)), fit: Math.round(G.fit * pi(s) * cut) }; }  
export const regMonths = (s) => Math.max(1, PS_BAL.gate.regMo - (psHelp(s, "ps_biz") >= 0.5 ? 1 : 0));
function newHome(s, r, pre, card, qs) { const C = s.petsit, T = PS_BAL.trust, hard = C.homes.length >= baseCap(C);   const h = { id: "H" + (++C.seq), n: `${r.pick(AREA)} · ${r.pick(hard ? HARD_N : HOME_N)}`, ...(hard ? { hard: true } : {}), trust: (pre ? T.meet : T.noMeet) + mod(s, "psTrust", 0), pre: !!pre, since: s.t, wk: 0, done: 0 }; if (SPX.ON) SPX.dress(s, r, h, card, pre, qs, hard, AREA, HARD_N); C.homes.push(h); return h; }
function book(s, r) {  
  const C = s.petsit, B = PS_BAL, pk = B.peak.includes(s.cal) ? B.peakX : 1;
  for (const h of C.homes) { const p = h.trust >= B.trust.regular || (SPX.ON && SPX.steady(s, h)) ? 0.95 : h.trust >= 40 ? 0.6 : 0.35; let n = r.chance(Math.min(0.98, p * (pk > 1 ? 1.15 : 1))) ? 1 : 0; if (n && (h.trust >= B.trust.regular || pk > 1) && r.chance(0.3 * pk)) n = 2; h.wk = n; h.done = 0; }
  C.clash = !(s.co.quit || s.co.fired) && C.homes.some((h) => h.wk && !(SPX.ON && h.dg)) && r.chance(B.clash + (s.co.crunchM ? 0.25 : 0)) ? 1 : 0;
}
const insCut = (C) => [1, 0.5, 0.15][C.ins || 0];  
const ALT_IT = { ps_scale: " 그날 휴대용 체중계를 샀다. 다음 방문부터 몸무게도 같이 적는다.", ps_bag: " 약통·수건·간식을 한데 넣은 돌봄 가방을 따로 꾸렸다." };
function altEv(s, e, hn) {  
  const L = GU.pack("petsit", "alt2")?.[e.id]; if (!L?.length || s._psForce) return e; const N = (s.petsit.evN ||= {}), n = N[e.id] || 0; N[e.id] = n + 1; const W = n % (L.length + 1) ? L[(n % (L.length + 1)) - 1] : null; if (!W) return e;
  const it = (x) => ALT_IT[x?.item] || "";
  return { ...e, t: W.t, x: W.x.replace(/\{집\}/g, hn), c: e.c.map((c, i) => { const w = W.c[i]; return !w ? c : c.check ? { ...c, t: w.t, ok: { ...c.ok, text: w.ok + it(c.ok.eff) }, ng: { ...c.ng, text: w.ng } } : { ...c, t: w.t, text: w.r + it(c.eff) }; }) };
}
function ev(s, r, home) {
  if (SPX.ON && home && s._psForce !== "late" && SPX.hasEv(home) && r.chance(SPX.PS_SP.spEvP)) return SPX.spEvent(s, r, home, { ud: UND.at(s, "petsit", UND.TH.숙련) ? PS_UND.dc : 0 });  
  const C = s.petsit, P = pi(s), hn = home?.n || "단골 집", vet = psHelp(s, "ps_vet"), vd = Math.round(15 * Math.min(1, vet)), vn = helpName("ps_vet", "동물보건사"), ud = home && UND.at(s, "petsit", UND.TH.숙련) ? PS_UND.dc : 0  , L = [
    { id: "door", ok: () => true, t: "문이 안 열린다", x: `${hn}. 공동현관 번호가 바뀌어 있다. 보호자는 지금 비행기 안이다. ${SPX.ON && home && !SPX.isBase(home) ? "안은 조용하다." : "안에서 밥그릇 긁는 소리가 들린다."}${home && !home.pre ? " 사전 만남에서 출입을 시험해 보지 않았다." : ""}`,
      c: [{ t: "비상 연락처에 건다", check: { stat: "talk", dc: (home?.pre ? 35 : 60) - ud }, ok: { text: "보호자의 언니가 번호를 알려 줬다. 20분 늦게 들어갔다. 밥은 제때 줬다.", eff: {} }, ng: { text: "아무도 받지 않는다. 결국 그날 방문은 못 했다.", eff: { mental: -4 } } },
        { t: "경비실에 사정을 설명한다", check: { stat: "charm", dc: 55 - ud }, ok: { text: "경비 아저씨가 보호자와 통화한 뒤 문을 열어 줬다.", eff: {} }, ng: { text: "\"세입자 확인 없이는 안 됩니다.\" 맞는 말이라 더 할 말이 없었다.", eff: { mental: -3 } } },
        { t: "내일 다시 온다", eff: {}, text: "하루 굶긴 셈이 됐다. 보호자가 착륙하자마자 까톡이 왔다." }] },
    { id: "sick", sp: ["cat", "dog"], ok: () => true, t: "밥을 안 먹었다", x: `${hn}. 어제 준 사료가 그대로다. 구석에서 나오지 않는다. ${SPX.spOf(home) === "dog" ? "배변 패드도" : "화장실 모래도"} 깨끗하다. 보호자는 사흘 뒤에 온다.`,
      c: [{ t: "본 대로 알리고 지시를 기다린다", eff: hasItem(s, "ps_scale") ? {} : { item: "ps_scale" }, text: hasItem(s, "ps_scale") ? "사진과 함께 본 것만 적어 보냈다. 체중계로 잰 몸무게도 붙였다. 한 시간 뒤 답이 왔다. 지정 병원으로 옮기기로 했다."   : "사진과 함께 본 것만 적어 보냈다. 한 시간 뒤 답이 왔다. 지정 병원으로 옮기기로 했다. 그날 휴대용 체중계를 샀다. 다음 방문부터 몸무게도 같이 적는다." },
        { t: "바로 병원에 데려간다", eff: { cash: -Math.round(18 * P) }, text: "진료비는 내 카드로 긁었다. 보호자는 고맙다고 했지만, 먼저 물어봤어야 한다는 말도 했다." },
        { t: "하루 더 지켜본다", check: { stat: "sense", dc: 60 - vd - ud }, ok: { text: "저녁에 다시 가 보니 반쯤 먹었다. 낯가림이었다.", eff: {} }, ng: { text: "다음 날 상태가 더 나빠졌다. 보호자가 일정을 접고 돌아왔다.", eff: { mental: -6 } } },
        ...(vet ? [{ t: `${vn}에게 전화한다`, eff: {}, text: `"사진 보내 봐요. 밥그릇이랑 화장실이요." ${jo(vn, "이", "가")} 5분 만에 답을 줬다. "오늘 밤까지 물은 마시는지 보고, 안 마시면 바로 병원이에요." 본 것과 들은 것을 그대로 보호자에게 보냈다.` }] : [])] },
    { id: "late", ok: () => atWork(s), t: "오늘 야근이다", x: `7시에 ${hn} 방문이 잡혀 있다. 5시 50분, 팀장이 회의실로 부른다. \"오늘 좀 늦을 거야.\"`,
      c: [{ t: "사정을 말하고 7시에 나간다", eff: {}, text: "약속은 지켰다. 다음 날 팀장의 눈길이 조금 달랐다." },
        { t: "밤 11시에 간다", eff: { hp: -6 }, text: "네 시간 늦게 밥을 줬다. 보고서에 시간을 그대로 적었다." },
        { t: "친구에게 대신 가 달라고 한다", eff: {}, text: "친구가 문 앞에서 찍은 사진을 보호자가 알아봤다. \"이분은 누구세요?\"" }] },
    { id: "med", sp: ["cat", "dog"], ok: () => true, t: "\"약도 먹여 주세요\"", x: `${hn} 보호자의 부탁. 하루 두 번 알약이다. 추가로 ${won(Math.round(2 * P))}을 주겠다고 한다. 알약은 뱉으면 그만이다.`,
      c: [{ t: "범위 밖이라고 거절한다", eff: {}, text: "\"그건 병원에 맡기시는 게 안전해요.\" 보호자는 아쉬워했지만 이해했다." },
        { t: vet ? `받는다(${vn}에게 먹이는 법을 묻고)` : "받는다", check: { stat: "hands", dc: 58 - vd - ud }, ok: hasItem(s, "ps_bag") ? { text: "돌봄 가방에서 수건을 꺼내 감싸고 한 번에 넣었다. 닷새 동안 실수가 없었다.", eff: { cash: Math.round(10 * P) } }   : { text: "수건으로 감싸고 한 번에 넣었다. 닷새 동안 실수가 없었다. 약통·수건·간식을 한데 넣은 돌봄 가방을 따로 꾸렸다.", eff: { cash: Math.round(10 * P), item: "ps_bag" } }, ng: { text: "약을 뱉었는지 삼켰는지 모르겠다. 손등에 긴 상처가 났다.", eff: { hp: -5, mental: -4 } } }] },
    { id: "board", ok: () => !isPro(s), t: "\"선생님 집에 며칠만 맡기면 안 돼요?\"", x: `${hn} 보호자가 2주 출장을 간다. 방문 말고 아예 데려가 달라고 한다. ${won(Math.round(60 * P))}을 주겠다고 한다. 내 집에서 맡는 건 방문 돌봄과 다른 업종이다.`,
      c: [{ t: "거절한다", eff: {}, text: "\"그건 등록된 곳에서만 할 수 있어요.\" 대신 하루 두 번 방문으로 바꿨다." },
        { t: "이번만 받는다", eff: { cash: Math.round(60 * P) }, text: "2주 동안 집에서 잠을 못 잤다. 돈은 컸다." }] },
    { id: "hide", sp: ["cat"], ok: () => true, t: "고양이가 안 보인다", x: `${hn}. 30분째 소파 밑에서 나오지 않는다. 보호자는 사진을 기다린다. 밥은 줄어 있고 화장실도 썼다.`,
      c: [{ t: "확인한 것만 적어 보낸다", eff: {}, text: "\"소파 밑에서 쉬고 있어요. 밥은 절반 먹었고 화장실 흔적이 있어요.\" 사진은 밥그릇과 화장실만 찍었다." },
        { t: "꺼내서 사진을 찍는다", eff: {}, text: "사진은 예쁘게 나왔다. 그날 뒤로 내가 들어가면 침대 밑으로 숨는다." }] },
    { id: "staffErr", ok: () => isPro(s) && C.staff > 0, t: "직원이 문을 열어 두고 나왔다", x: `새로 온 시터가 방문을 마치고 현관을 덜 닫았다. ${C.homes.length && !C.homes.some((h) => SPX.spOf(h) === "cat") && C.homes.some((h) => SPX.spOf(h) === "dog") ? "강아지가"   : "고양이가"} 계단에서 발견됐다. 다친 곳은 없다. 보호자는 화가 많이 났다.`,
      c: [{ t: "내가 가서 사과하고 한 달 무료로 돌본다", eff: { cash: -Math.round(45 * P), hp: -3 }, text: "과일 바구니를 들고 갔다. 한 시간을 들었다. 계약은 유지됐다." },
        { t: "보험으로 처리한다", eff: {}, text: "접수는 됐다. 보호자는 계약을 끊었다." },
        { t: "그 직원을 내보낸다", eff: {}, text: "남은 직원들이 그 일을 오래 얘기했다." }] },
    { id: "cough", ok: () => isPro(s), t: "기침이 돌았다", x: "유치원에 다니는 아이 둘이 기침을 한다. 옮는 병일 수 있다. 문을 닫으면 이번 달 매출이 크게 빠진다.",
      c: [{ t: "일주일 문을 닫고 소독한다", eff: {}, text: "보호자 전원에게 공지했다. 불평은 있었지만 번지지 않았다." },
        { t: "기침하는 아이만 쉬게 한다", check: { stat: "sense", dc: 62 }, ok: { text: "더 번지지 않았다. 운이 좋았다.", eff: {} }, ng: { text: "열흘 뒤 여섯 마리가 기침을 했다. 병원비 얘기가 나왔다.", eff: { mental: -6 } } }] },
    { id: "noise", ok: () => isPro(s), t: "위층에서 내려왔다", x: "\"낮에 짖는 소리가 너무 심해요.\" 위층 사무실 사람이 관리실과 같이 왔다. 구청에 민원을 넣겠다고 한다.",
      c: [{ t: "방음 공사를 한다", eff: { cash: -Math.round(400 * P) }, text: "벽과 천장에 흡음재를 댔다. 그 뒤로 민원은 없다." },
        { t: "산책 시간을 늘려 낮 소리를 줄인다", eff: { hp: -4 }, text: "직원들이 하루 두 번 더 나간다. 소리는 줄었고 일은 늘었다." },
        { t: "기준 안이라고 버틴다", eff: { mental: -3 }, text: "구청에서 사람이 나왔다. 이번에는 넘어갔다. 다음에는 모르겠다." }] },
  ];
  let e = r.pick(L.filter((y) => y.ok() && SPX.fits(y, home) && (y.id !== "late" || s._psForce === "late" || (s.t - (C.lateT ?? -99) >= 3 && !lateYr(s, C)))));  
  if (e.id === "late") { C.lateT = s.t; e = lateDress(s, e, hn, home); }  
  e = altEv(s, e, hn);  
  s._psEv = { id: e.id, h: home?.id, ...(e.pro ? { pro: 1 } : {}) };
  return { kind: "event", tag: "펫시팅", title: e.t, text: e.x + (ud && ["door", "sick", "med"].includes(e.id) ? " (업의 이해도 덕분: 수습 판정이 조금 쉬워요)" : ""), onChoose: "ps_ev", choices: e.c };
}

 
 
export const LATE_V = [
  { id: "jr1", rk: [0, 0], t: "막내는 남는 자리", x: (hn) => `6시 반에 ${hn} 방문이 있다. 6시 5분, 선배가 모니터 너머로 말한다. "이거 내일 아침 회의 자료야. 막내가 좀 정리해 줘."`,
    c: [["\"오늘 선약이 있어서요\" 하고 나간다", "자료는 새벽에 집에서 마저 했다. 선배는 아침에 아무 말도 안 했다. 그게 더 무서웠다."], ["자료를 끝내고 밤 11시에 간다", "{기다림} 방문 기록에 도착 시간을 그대로 적었다."], ["친구에게 대신 가 달라고 한다", "친구가 보낸 사진에 낯선 운동화가 찍혀 있었다. 보호자가 물었다. \"오늘은 다른 분이 오셨어요?\""]] },
  { id: "jr2", rk: [0, 1], t: "\"30분이면 돼\"", x: (hn) => `6시 40분에 ${hn} 방문이 있다. 6시 정각, 옆자리 선배가 의자를 끌고 온다. "미안한데 이 엑셀 한 번만 봐 줄래? 30분이면 돼." 30분이었던 적은 없다.`,
    c: [["\"내일 아침에 제일 먼저 볼게요\" 하고 나간다", "선배는 웃으며 괜찮다고 했다. 다음 날 그 엑셀은 다른 사람 이름으로 올라가 있었다."], ["다 봐 주고 밤 11시에 간다", "30분은 세 시간이 됐다. {문}"], ["친구에게 대신 가 달라고 한다", "친구는 비밀번호를 두 번 틀렸다. 문 앞 카메라 알림이 보호자 휴대폰으로 갔다."]] },
  { id: "mid1", rk: [2, 3], t: "팀원 보고서가 터졌다", x: (hn) => `7시에 ${hn} 방문이 있다. 6시 10분, 팀원이 사색이 돼서 온다. "내일 보고 숫자가 다 틀렸어요." 같이 봐 줄 사람은 나뿐이다.`,
    c: [["고칠 곳만 짚어 주고 7시에 나간다", "팀원은 새벽에 고친 파일을 보냈다. 다음 날 옆 팀에서 들렸다. \"그 팀 선배는 칼퇴하더라.\""], ["같이 고치고 밤 11시에 간다", "숫자는 맞췄다. 방문은 네 시간 늦었다. 보고서에 도착 시간을 그대로 적었다."], ["친구에게 대신 가 달라고 한다", "친구가 문 앞에서 찍은 사진을 보호자가 알아봤다. \"이분은 누구세요?\""]] },
  { id: "sr1", rk: [4, 6], t: "보고 전날 저녁", x: (hn) => `7시에 ${hn} 방문이 있다. 6시, 비서실에서 전화가 왔다. "내일 보고 자료, 오늘 저녁에 한 번 같이 보시죠." 내 자리에서 빠질 수 있는 저녁이 아니다.`,
    c: [["다른 날로 미뤄 달라고 한다", "\"급한 집안일이 있어서요.\" 거짓말은 아니다. 다음 날 비서실 목소리가 반 톤 낮았다."], ["자료를 보고 밤 11시에 간다", "회의실 불을 끄고 나온 게 10시 반. 엘리베이터 안에서 오늘 줄 밥 양을 다시 계산했다."], ["친구에게 대신 가 달라고 한다", "친구가 사진을 잘못 보냈다. 보호자 휴대폰에 낯선 사람의 셀카가 떴다."]] },
  { id: "a40", rk: [1, 3], age: [40, 99], t: "어린 팀장의 '잠깐 회의'", x: (hn) => `7시에 ${hn} 방문이 있다. 5시 50분, 나보다 열 살 어린 팀장이 "잠깐 회의 좀 하시죠" 한다. 화이트보드에 '오늘 안에'라고 적혀 있다.`,
    c: [["\"저는 7시에 일어나야 해요\" 하고 미리 말한다", "팀장은 \"아, 네\" 하고 회의를 40분 만에 끝냈다. 다음 주 업무 분장표에서 내 칸이 조금 줄었다."], ["회의를 끝내고 밤 11시에 간다", "회의는 두 시간 반. 결론은 '내일 다시'. 밤길에 무릎이 시큰거렸다."], ["친구에게 대신 가 달라고 한다", "{두배} \"오늘 누가 오셨어요?\""]] },
  { id: "fin", co: ["fin"], t: "월말 마감, 3만 2천 원", x: (hn) => `7시에 ${hn} 방문이 있다. 월말 마감인데 숫자 한 줄이 안 맞는다. 맞을 때까지 아무도 못 일어난다. 6시 반, 차이는 아직 3만 2천 원.`,
    c: [["\"제 몫은 다 봤습니다\" 하고 나간다", "차이는 밤 9시에 다른 사람이 찾았다. 다음 날 팀장이 그 사람에게만 커피를 샀다."], ["끝까지 찾고 밤 11시에 간다", "3만 2천 원은 수수료 한 줄이었다. 방문은 네 시간 늦었다. 사과 문자를 길게 썼다."], ["친구에게 대신 가 달라고 한다", "{소란} 옆집에서 보호자에게 바로 전화가 갔다."]] },
  { id: "pub", co: ["public"], t: "공문 한 장", x: (hn) => `7시에 ${hn} 방문이 있다. 5시 40분, 감사 자료 제출이 내일 아침으로 당겨졌다는 공문이 내려왔다. 과 전체가 남는다.`,
    c: [["양해를 구하고 7시에 나간다", "과장은 \"다녀와요\" 했다. 그 말이 다음 날 회의에서 한 번 더 나왔다. \"어제 먼저 간 사람도 있고.\""], ["자료를 내고 밤 11시에 간다", "제출 버튼은 10시 40분에 눌렀다. {빈밥} 기록장에 시간을 그대로 적었다."], ["친구에게 대신 가 달라고 한다", "친구가 엘리베이터에서 보호자의 이웃과 마주쳤다. 소문은 보호자보다 빨랐다."]] },
  { id: "st", co: ["startup"], t: "배포 날", x: (hn) => `7시에 ${hn} 방문이 있다. 6시 반, 사내 메신저에 대표가 쓴다. "오늘 배포 같이 지켜봐요. 다들 남는 거죠?" 엄지 이모지가 열두 개 달렸다.`,
    c: [["\"전 7시에 빠질게요\" 하고 나간다", "배포는 9시에 터졌다. 다음 날 회고 문서에 '그때 누가 있었으면'이라는 줄이 있었다."], ["배포를 보고 밤 11시에 간다", "배포는 10시 반에 끝났다. {노려봄}"], ["친구에게 대신 가 달라고 한다", "친구가 보낸 영상에 내 목소리가 아닌 목소리가 \"{부름}\" 하고 있었다. 보호자가 그걸 봤다."]] },
  { id: "big", co: ["big", "mid"], t: "본부장 보고가 당겨졌다", x: (hn) => `7시에 ${hn} 방문이 있다. 6시, 본부장 보고가 내일 아침 8시로 당겨졌다. 자료는 아직 반쯤이다. 팀장이 말없이 야식 메뉴판을 돌린다.`,
    c: [["내 몫을 넘기고 7시에 나간다", "남은 사람들 사이에서 야식이 하나 줄었다. 다음 날 아침, 내 몫 슬라이드에 누가 빨간 펜을 댔다."], ["보고를 끝내고 밤 11시에 간다", "야식은 식었고 방문은 늦었다. 보호자에게 늦은 이유를 한 줄로 적어 보냈다."], ["친구에게 대신 가 달라고 한다", "친구가 문 앞에서 찍은 사진을 보호자가 알아봤다. \"이분은 누구세요?\""]] },
];
 
export const LATE_PRO = [
  { id: "p1", t: "직원 단톡방이 울린다", x: (hn) => `7시에 ${hn} 방문이 있다. 6시, 회의가 길어진다. 휴대폰에 직원 단톡방 알림이 쌓인다. "사장님, 오늘 그 집 제가 갈까요?"`,
    c: [["양해를 구하고 7시에 직접 간다", "보호자는 내 얼굴을 보고 안심했다. 회의록에는 내 이름 옆에 '조기 퇴장'이 적혔다."], ["회의를 끝내고 밤 11시에 간다", "직원에게 미안해서 맡기지 않았다. 늦은 이유를 보고서에 길게 적었다."], ["직원에게 넘긴다", "직원이 보낸 사진에 {세장} 차례로 찍혀 있었다. 보호자의 답장은 짧았다. \"다음엔 사장님이 와 주세요.\""]] },
  { id: "p2", t: "\"오늘 다 같이 저녁 먹죠\"", x: (hn) => `7시에 ${hn} 방문이 있다. 6시 반, 팀장이 "오늘 다 같이 저녁 먹죠" 한다. 직원 둘은 이미 다른 집을 돌고 있다.`,
    c: [["\"저는 먼저 일어날게요\" 하고 간다", "고기는 못 먹었다. 대신 {반김}"], ["저녁을 먹고 밤 11시에 간다", "고기 냄새가 밴 옷으로 현관을 열었다. {냄새}"], ["가까운 직원에게 동선을 바꿔 달라고 한다", "직원이 동선을 틀어 한 집을 더 돌았다. 보호자는 처음 보는 얼굴에 문을 반만 열었다고 했다."]] },
  { id: "p3", t: "낮에는 회사, 밤에는 내 회사", x: (hn) => `7시에 ${hn} 방문이 있다. 5시 반, 다음 날 아침 보고가 잡혔다. 낮에는 회사, 밤에는 내 회사. 오늘은 둘이 일곱 시에 만났다.`,
    c: [["보고 자료를 들고 나가 방문부터 한다", "보호자 집 식탁에 노트북을 펼 뻔했다. 참았다. 자료는 집에 와서 마저 했다."], ["자료를 끝내고 밤 11시에 간다", "11시의 현관은 조용했다. 방문 기록에 도착 시간을 그대로 적었다."], ["직원에게 넘기고 사진만 받는다", "사진 세 장이 9시에 왔다. {셋째} 보호자는 \"처음 보는 분이라 놀랐어요\"라고만 했다."]] },
];
export const latePro = (s) => isPro(s) && !!s.petsit?.g?.staff && (s.petsit.staff || 0) > 0;
 
export const LATE_GAP = 12;  
export const lateYr = (s, C) => s.t - (C?.lateT ?? -99) < LATE_GAP;
 
const LATE_NOTE = [
  { id: "n1", solo: 1, t: "펫시팅: 야근이 또 방문 약속과 부딪쳤어요. 이번엔 미리 말해 두고 겨우 시간을 맞췄어요." },
  { id: "n2", solo: 1, rk: [0, 1], t: "펫시팅: 오늘도 막내 몫의 야근. 퇴근길에 뛰어서 약속 시간을 겨우 맞췄어요." },
  { id: "n3", solo: 1, rk: [2, 6], t: "펫시팅: 회의가 또 길어졌어요. 팀원에게 마무리를 맡기고 나와 약속 시간을 맞췄어요." },
  { id: "n4", solo: 1, t: "펫시팅: 야근이 또 걸렸어요. 밥 준 사진을 9시에 보냈어요. 보호자는 \"괜찮아요\"라고 했어요." },
  { id: "n5", pro: 1, t: "펫시팅: 야근이 방문과 부딪쳤어요. 직원 단톡방에 동선을 올리고 내가 맡은 집만 늦게 다녀왔어요." },
  { id: "n6", pro: 1, t: "펫시팅: 또 회사 일이 늦게 끝났어요. 직원이 먼저 \"그 집 사진은 제가 보낼게요\"라고 했지만, 약속한 집이라 직접 다녀왔어요." },
];
export function lateNote(s) { const pro = latePro(s), L = LATE_NOTE.filter((v) => (pro ? v.pro : v.solo) && txOk(s, v)), v = txPick(s, "psLateN", L); return v?.t || LATE_NOTE[0].t; }
const petTx = (home, x) => { const W = LATE_PET[SPX.spOf(home)] || LATE_PET.cat; return String(x ?? "").replace(/\{([가-힣]+)\}/g, (m, k) => (W[k] ?? LATE_PET.cat[k] ?? m).replace("{이름}", home?.pet || "얘")); };  
export function lateDress(s, e, hn, home) {
  if (latePro(s)) { const v = txPick(s, "psLate", LATE_PRO); return { ...e, pro: 1, t: v.t, x: v.x(hn), c: e.c.map((c, i) => ({ ...c, t: v.c[i]?.[0] ?? c.t, text: petTx(home, v.c[i]?.[1] ?? c.text) })) }; }
  const L = [{ id: "0" }, ...LATE_V.filter((v) => txOk(s, v))], v = txPick(s, "psLate", L);
  if (!v || v.id === "0") return e;
  return { ...e, t: v.t, x: v.x(hn), c: e.c.map((c, i) => ({ ...c, t: v.c[i]?.[0] ?? c.t, text: petTx(home, v.c[i]?.[1] ?? c.text) })) };
}

 
 
 
 
export const STG_ON = D.PS_STAGE_ON;
export const STG_N = ["첫 방문", "첫 단골", "믿고 맡기는 시터", "돌봄 회사"];
const STG_U = {
  1: { t: "한 집이 나를 다시 불렀다. 이제 남의 집 열쇠를 맡는 사람이다.", L: [["방문 펫시팅", "지난달 순이익 · 가구 · 단골 · 별점을 한눈에", "book"], ["만남 없이 예약 받기", "바로 받지만 신뢰가 낮게 시작하고 사고가 잦아요", "acc"], ["돌봄 교육", "사고가 줄어요. 나중에 돌봄 자격을 딸 때도 쌓여요", "edu"], ...(SPX.ON ? [["문의 고르기", "문의가 카드로 와요. 어느 집을 받을지 골라요", "acc"], ["돌봄 노트", "종마다 따로 쌓여요. 다녀올수록, 틀릴수록 늘어요", "note"]] : [])] },
  2: { t: "단골이 세 집. 명절 달력이 먼저 찬다. 혼자 도는 방문에는 끝이 보인다.", L: [["전업 준비 다섯 가지", `단골 ${gateNeed()}가구부터 자격 → 영업장 → 등록 → 보험 → 첫 직원. 다 풀면 돌봄 회사`, "gate"]] },
  3: { t: SPX.ON ? SPX.SP_TXT.unlock3 : "첫 직원이 첫 방문을 다녀왔다. 이제 내가 가지 않아도 약속이 지켜진다.", L: [["돌봄 회사", "유치원 회원 · 호텔 · 직원 방문으로 벌어요", "co"], ...(SPX.ON ? [["직원에게 맡김", "익숙한 집은 직원이 가요. 가르친 종의 집만 맡길 수 있어요", "co"]] : []), ["사람 챙기기 · 시터 채용", "직원이 늘면 챙길 일도 늘어요. 못 챙기면 그만둬요", "co"], ["지점 늘리기", "영업장을 다 채우면 한 곳 더 낼 수 있어요", "co"]] },
};
const STG_CINE = { 1: "ps_first", 2: "ps_trust", 3: "ps_company" };  
const stgNow = (s) => { const C = s.petsit; return C.g?.staff || C.lv >= 4 ? 3 : C.lv >= 2 || Object.values(C.g || {}).some(Boolean) ? 2 : C.lv >= 1 ? 1 : 0; };
 
 
export const PS_FLAT = { on: D.CURVE_ON, k: [2.0, 2.0, 0.95] };   if (typeof process !== "undefined" && process.env?.PSF) Object.assign(PS_FLAT, JSON.parse(process.env.PSF));
export const psFlat = (g) => (PS_FLAT.on ? PS_FLAT.k[Math.max(1, Math.min(PS_FLAT.k.length, g || 1)) - 1] : 1);
export function stageOf(s) {
  const C = s.petsit; if (!C) return 0; const g = stgNow(s); if (!D.PS_STAGE_ON) return g;
  if (!C.stg) C.stg = { sg: g, sn: g }; else if (g > C.stg.sg) C.stg.sg = g;
  return C.stg.sg;
}
export function stageTick(s, notes, scenes) {  
  if (!D.PS_STAGE_ON || !s.petsit) return; const g = stageOf(s), T = s.petsit.stg;
  while ((T.sn || 0) < g) { const n = (T.sn = (T.sn || 0) + 1), U = STG_U[n]; if (!U) continue;
    T.nw = { ...(T.nw || {}), ...Object.fromEntries(U.L.map((x) => [x[2], 1])) };
    notes.push(`펫시팅 ${n}단계 「${STG_N[n]}」 해금: ${U.L.map((x) => x[0]).join(" · ")}`); log(s, `펫시팅 ${n}단계 「${STG_N[n]}」에 올랐다.`, "work");
    const title = `${n}단계 · ${STG_N[n]} 해금`, L = U.L.map((x) => [x[0], x[1]]);
    if (scenes) pushUnl(scenes, { kind: "story", tag: "해금", title, text: U.t + "\n\n" + L.map((x) => `🔓 ${x[0]}: ${x[1]}`).join("\n"), bg: "home", once: "big", unl: { title, L }, mergeCine: STG_CINE[n], psUnlock: n, choices: [{ t: "확인", eff: {}, text: "" }] }); }
}
export function stageSeen(s, k) { const T = s.petsit?.stg; if (T?.nw?.[k]) { delete T.nw[k]; if (!Object.keys(T.nw).length) delete T.nw; } }  
export function stageNext(s) {  
  const C = s.petsit, g = stageOf(s), reg = regulars(C), gd = GATES.filter(([k]) => C.g?.[k]).length, it = (n, now, need) => ({ n, now, need, ok: now >= need });
  const N = g === 0 ? { name: STG_N[1], items: [it("단골(신뢰 70 넘은 집)", reg, PS_BAL.lv[0])] }
    : g === 1 ? { name: STG_N[2], items: [it("단골", reg, PS_BAL.lv[1])] }
    : g === 2 ? { name: STG_N[3], items: [it("단골", gateOpen(C) ? Math.max(reg, gateNeed()) : reg, gateNeed()), it("전업 준비 다섯 가지", gd, GATES.length)] } : null;  
  if (N) N.locks = STG_U[g + 1].L.map((x) => x[0]);
  const pct = N ? Math.round(N.items.reduce((a, x) => a + Math.min(1, x.now / x.need), 0) / N.items.length * 100) : 100;
  return { g, name: STG_N[g], next: N, pct, nw: { ...(C.stg?.nw || {}) } };
}
export function stageTest(s, g, unlock) {  
  if (!D.PS_STAGE_ON || !s.petsit) return null; const C = s.petsit, b = unlock ? Math.max(0, g - 1) : g; C.stg = { sg: b, sn: b };
  if (!unlock) return null; C.stg.sg = g; const sc = []; stageTick(s, [], sc); return sc[0] || null;
}

 
 
export function ledRec(s) {
  const C = s?.petsit; if (!C?.homes?.length) return null;
  const L = C.homes.filter((h) => h.trust >= 40 && !h.who && h.n).sort((a, b) => b.trust - a.trust).slice(0, 5).map((h) => ({ n: h.n, ...(h.sp ? { sp: h.sp } : {}), ...(h.an ? { an: h.an } : {}), ...(h.pet ? { pet: h.pet } : {}), y: Math.max(0, Math.floor((s.t - (h.since ?? s.t)) / 12)) }));
  return L.length ? L : null;
}
export const ledReady = (s) => !!s?.petsit && Array.isArray(s.petsit.homes) && s.petsit.homes.length < homeCap(s);
export function ledBack(s, p) {
  const C = s.petsit; if (!ledReady(s) || !p?.n) return null; if (C.homes.some((h) => h.n === p.n)) return "";
  const h = { id: "H" + (++C.seq), n: p.n, trust: RD.r34.back.trust + mod(s, "psTrust", 0), pre: true, since: s.t, wk: 0, done: 0, rb: 1 };
  if (SPX.ON) { const k = p.sp && SPX.SPECIES[p.sp] ? p.sp : SPX.spOfName(p.n); h.sp = k; if (p.an) h.an = p.an; if (p.pet) h.pet = p.pet; h.ck = (SPX.SPECIES[k].q || []).map((_, i) => i).slice(0, 3); SPX.noteOf(s, k, true); }
  C.homes.push(h);
  return `펫시팅: ${p.n}. 지난 인생${p.y >= 1 ? `에서 ${p.y}년을 맡은` : "의"} 단골 집에서 먼저 연락이 왔다. 현관 비밀번호도, 숨는 자리도 이미 안다`;
}

export default {
  key: "petsit", prefix: "ps_", hubName: "펫시팅", ledRec, ledBack,  
  init: () => ({ v: 1, homes: [], seq: 0, inq: 0, promo: 0, rep: 0, edu: 0, rating: 4.6, reviews: 0, lv: 0, clash: 0, missed: 0, evT: -99, months: 0, cum: 0, hist: [], last: null,
    g: { cert: false, place: false, reg: false, ins: false, staff: false }, certN: 0, regT: null, ins: 0, staff: 0, care: 0, br: 0, mem: 0, mpromo: 0, proT: null, strike: 0 }),
  money: { inc: ["펫시팅 수입"], exp: ["펫시팅 비용", "펫시팅 센터 개업", "펫시팅 새 지점", "펫시팅 채용"] },  
  mg: { ps_visit: "sense" },  
  actions: {
    ps_meet: { n: "사전 만남", ap: 1, hp: 2, desc: "문의 온 집에 가서 출입·습관·병원·연락처를 확인해요. 건너뛰면 사고가 잦아요", stat: { sense: 0.3, talk: 0.2 } },
    ps_accept: { n: "만남 없이 예약 받기", ap: 0, hp: 0, desc: "바로 단골 후보가 되지만 신뢰가 낮게 시작하고 사고가 잦아요" },
    ps_visit: { n: "방문 돌봄(한 주치)", ap: 1, hp: 4, desc: "약속한 집에 가서 밥·물·화장실을 보고, 본 것만 보고해요", stat: { sense: 0.3 } },
    ps_report: { n: "돌봄 보고서 다듬기", ap: 1, hp: 2, desc: "사진과 시간, 먹은 양을 정리해 보내요. 신뢰와 후기가 올라요", stat: { write: 0.4 } },
    ps_promo: { n: "동네 소개 글", ap: 1, hp: 2, desc: "다음 달 문의가 늘어요", stat: { mkt: 0.4 } },
    ps_edu: { n: "돌봄 교육 듣기", ap: 1, hp: 2, cash: -8, desc: "사고가 줄어요. 전업 준비의 자격에도 쌓여요", stat: { sense: 0.5 } },
    ps_gate: { n: "전업 준비하기", ap: 1, hp: 3, desc: `자격 → 영업장 → 등록 → 보험 → 첫 직원. 단골 ${gateNeed()}가구가 되면 열려요` },
    ps_hire: { n: "시터 채용", ap: 1, hp: 2, desc: "직원이 방문과 유치원을 맡아요. 사람이 늘수록 챙길 일도 늘어요" },
    ps_care: { n: "사람 챙기기", ap: 1, hp: 2, mental: -1, desc: "면담·교육·사고 수습. 직원 3명에 한 번. 안 하면 그만두거나 사고가 나요", stat: { talk: 0.3 } },
    ps_mpromo: { n: "유치원 회원 모집", ap: 1, hp: 2, desc: "다음 달 유치원 회원이 늘어요", stat: { mkt: 0.4 } },
    ps_branch: { n: "지점 늘리기", ap: 1, hp: 3, desc: "영업장을 하나 더 내요. 쓸 수 있는 직원 수가 늘어요" },
    ...(SPX.ON ? { ps_kit: { n: "준비물 사기", ap: 0, hp: 0, desc: "그 종의 준비물을 한 번 사요. 그 종 방문 신뢰가 오르고, 맞는 사건을 판정 없이 넘겨요" }, ps_dg: { n: "직원에게 맡김", ap: 0, hp: 0, desc: "그 집 방문을 직원이 가요. 내 행동력은 안 들지만 신뢰는 절반만 오르고 남는 돈도 줄어요" }, ps_drop: { n: "다른 시터에게 넘기기", ap: 0, hp: 0, desc: "그 집을 믿을 만한 시터에게 소개하고 자리를 비워요" } } : {}),  
  },
  can(s, id, arg) {
    const C = s.petsit, B = PS_BAL, G = B.gate;
    if (SPX.ON && (id === "ps_meet" || id === "ps_accept")) { const A = SPX.parseArg(s, arg); return C.inq < 1 && !A.card?.ref ? "지금은 문의가 없어요. 소개 글을 쓰거나 후기를 쌓아요" : C.homes.length >= homeCap(s, A.hard) ? `지금은 ${homeCap(s, A.hard)}가구까지 맡을 수 있어요` : null; }
    if (SPX.ON && id === "ps_kit") { const S = SPX.SPECIES[arg], N = C.sp?.[arg]; return !S?.kit || !N ? "아직 살 준비물이 없어요" : N.kit ? "이미 갖고 있어요" : s.cash < Math.round(S.kit.cost * pi(s)) ? `${won(Math.round(S.kit.cost * pi(s)))}이 있어야 해요` : null; }
    if (SPX.ON && id === "ps_dg") { const h = C.homes.find((x) => x.id === arg); return !h ? "그 집이 없어요" : h.dg ? null : SPX.dgWhy(s, h); }
    if (SPX.ON && id === "ps_drop") { const h = C.homes.find((x) => x.id === arg); return !h ? "그 집이 없어요" : h.who ? "이 집은 넘길 수 없어요" : h.done < h.wk ? "이번 달 약속은 지키고 넘겨요" : null; }
    if (SPX.ON && id === "ps_edu" && arg) { const k = String(arg).replace("s=", ""); if (!C.sp?.[k] || SPX.SPECIES[k]?.base) return "아직 만나 보지 못한 종이에요"; }
    if (id === "ps_meet" || id === "ps_accept") return C.inq < 1 ? "지금은 문의가 없어요. 소개 글을 쓰거나 후기를 쌓아요" : C.homes.length >= homeCap(s, arg === "hard") ? `지금은 ${homeCap(s, arg === "hard")}가구까지 맡을 수 있어요` : null;
    if (id === "ps_visit") { const h = C.homes.find((x) => (arg ? x.id === arg : !(SPX.ON && x.dg)) && x.done < x.wk); return h ? null : "이번 달 남은 방문 약속이 없어요"; }
    if (id === "ps_report") return C.homes.some((h) => h.done > 0) ? (C.rep >= 2 ? "이번 달 보고서는 충분해요" : null) : "이번 달에 다녀온 집이 있어야 해요";
    if (id === "ps_gate") {
      if (!gateOpen(C)) return `단골 ${B.lv[G.lv - 1]}가구가 되면 열려요(지금 ${regulars(C)}가구)`;
      const k = GATES[gateStep(C)]?.[0]; if (!k) return "준비를 모두 마쳤어요";
      if (k === "reg" && C.regT != null) return `심사 중이에요(${Math.max(1, C.regT - s.t)}개월 남음)`;
      if (k === "place") { const pc = placeCost(s), need = pc.dep + pc.fit; if (s.cash + creditRoom(s) * 0.6 + 2000 < need) return `영업장에 ${won(need)}이 들어요(보증금 + 시설)`; }
      return null;
    }
    if (id === "ps_hire") return !isPro(s) ? "영업장과 등록이 끝나야 해요" : !C.g.ins ? "보험부터 들어야 해요(전업 준비)" : C.staff >= staffCap(C) ? `지금 영업장으로는 ${staffCap(C)}명까지예요` : null;
    if (id === "ps_care") return !C.staff ? "직원이 없어요" : C.care >= careNeed(C, s) ? "이번 달은 다 챙겼어요" : null;
    if (id === "ps_mpromo") return isPro(s) ? null : "돌봄 회사가 된 뒤에 열려요";
    if (id === "ps_branch") { if (!isPro(s)) return "돌봄 회사가 된 뒤에 열려요"; if ((C.br || 0) >= 2) return "더 늘릴 수 없어요"; if (C.staff < staffCap(C)) return `지금 영업장을 먼저 채워요(직원 ${C.staff}/${staffCap(C)})`; const need = Math.round(B.pro.branch[C.br + 1] * pi(s)); return s.cash + creditRoom(s) * 0.6 + 2000 < need ? `지점 하나에 ${won(need)}이 들어요` : null; }
    return null;
  },
  act(s, r, id, arg, boost = 1) {
    const C = s.petsit, B = PS_BAL, P = pi(s), G = B.gate;
    if (id === "ps_meet" || id === "ps_accept") { const A = SPX.ON ? SPX.parseArg(s, arg) : null; if (!A?.card?.ref) C.inq = Math.max(0, C.inq - 1); const h = newHome(s, r, id === "ps_meet", A?.card, A?.qs); if (MGPm && SPX.ON && id === "ps_meet" && !SPX.isBase(h) && C.sp?.[h.sp]?.cr === h.id) MGPm.event(s, "petsit3", { job: "petsit", h: h.id, sp: h.sp, an: h.an || "", pet: h.pet || "" });  
      if (!C.c128 && CHAR.c128 && clientOk(s, "c128", { board: "petsit" }) && C.homes.length <= 3 && (!SPX.ON || h.sp === "cat") && r.chance(0.5)) {  
        const known = !!s.rel?.c128; C.c128 = s.t + 1; h.n = "국제선 승무원 집 · 고양이 '대리' 한 마리"; h.who = "c128"; if (SPX.ON) h.sp = "cat"; if (!s.cast.includes("c128")) s.cast.push("c128"); ensureRel(s, "c128");
        return { lines: [`새 가구: ${h.n}`, `신뢰 ${h.trust}`, known ? `${CHAR.c128.name}네 고양이를 맡게 됐어요` : `${CHAR.c128.name}${jo(CHAR.c128.name, "과", "와").slice(CHAR.c128.name.length)} 알게 됐어요`], msg: `${CHAR.c128.name}: "한 달에 열흘은 하늘에 있어요. 비행기 문 닫히기 전에 사진 한 장만요. 그거 보고 이륙해요."` }; } if (SPX.ON && !SPX.isBase(h)) { const S = SPX.SPECIES[h.sp], q = h.ck.map((i) => S.q[i]), g = SPX.stage(s, h.sp); return { lines: [`새 가구: ${h.n}`, `신뢰 ${h.trust}${h.pre ? ` · 확인: ${q.join(" · ")}` : " · 확인 없이 시작"}`, ...(g < 1 ? [`${S.n} 노트: ${SPX.SP_STG[0]}`] : [])], msg: !h.pre ? SPX.SP_TXT.accept : h.ck.length >= 3 ? SPX.SP_TXT.meetAll(q.join(", ")) : SPX.SP_TXT.meetNew(q.join(jo(q[0], "과", "와").slice(q[0].length) + " ")) }; }
      return { lines: [`새 가구: ${h.n}`, `신뢰 ${h.trust}${h.pre ? " · 출입·병원·연락처 확인" : " · 확인 없이 시작"}`], msg: h.pre ? "보호자가 있을 때 문을 직접 열어 봤다. 밥 양, 숨는 자리, 지정 병원을 받아 적었다." : "까톡으로 비밀번호만 받았다. 가 보면 알겠지." }; }
    if (id === "ps_visit") {
      const h = C.homes.find((x) => (arg ? x.id === arg : !(SPX.ON && x.dg)) && x.done < x.wk); h.done++;
      const fx = SPX.ON ? SPX.visitFx(s, h, stageOf(s)) : null;  
      const rev = Math.round(B.wk * D.psK(C, stageOf(s)) * psFlat(fx ? fx.g : stageOf(s)) * P * (B.peak.includes(s.cal) ? 1.15 : 1) * (fx ? 1 + fx.prem : 1)), cost = Math.round(rev * B.fee + B.travel * P); s.cash += rev - cost; addMoney(s, "inc", "펫시팅 수입", rev); addMoney(s, "exp", "펫시팅 비용", cost); C.mRev = (C.mRev || 0) + rev; C.mCost = (C.mCost || 0) + cost;
      h.trust = clamp(h.trust + B.trust.visit * boost * (fx ? fx.tk : 1) + (fx ? fx.ta : 0), 0, 100); if (r.chance(Math.min(0.95, (0.35 + h.trust / 300) * boost))) C.reviews++;  
      if (fx) { const L2 = [`${h.n} 한 주 방문 완료`, `수입 +${won(rev - cost)}${fx.prem > 0 ? ` (${SPX.SPECIES[fx.k].n} 값 덤 +${Math.round(fx.prem * 100)}%)` : ""}`, `신뢰 ${Math.round(h.trust)}${fx.tk < 1 ? " (처음 보는 종이라 절반만 올라요)" : ""}`]; SPX.addPt(s, fx.k, SPX.PS_SP.pts.visit, L2);
        return { lines: L2, msg: r.pick([(LATE_PET[fx.k] || LATE_PET.cat).돌봄  , "현관 앞에서 발소리를 죽였다. 문틈으로 먼저 안을 봤다.", ...(fx.k === "cat" || fx.k === "dog" ? ["오늘은 먼저 다가와 다리에 머리를 비볐다. 보고서에 그대로 적었다."] : ["먹은 양과 남긴 양을 나눠 적었다. 모르는 것은 모른다고 적었다."])]) }; }
      return { lines: [`${h.n} 한 주 방문 완료`, `수입 +${won(rev - cost)}`, `신뢰 ${Math.round(h.trust)}`], msg: r.pick(["밥그릇을 씻고, 물을 갈고, 화장실을 치웠다. 본 것만 적어 보냈다.", "현관 앞에서 발소리를 죽였다. 문틈으로 먼저 안을 봤다.", "오늘은 먼저 다가와 다리에 머리를 비볐다. 보고서에 그대로 적었다."]) };
    }
    if (id === "ps_report") { C.rep++; for (const h of C.homes) if (h.done > 0) h.trust = clamp(h.trust + B.trust.report * boost / Math.max(1, C.homes.filter((x) => x.done > 0).length) * 2, 0, 100); C.reviews += 1; C.rating = clamp(C.rating + 0.02, 3.2, 5);   return { lines: ["다녀온 집의 신뢰 +", "후기 +1"], msg: "\"제공량 40g, 저녁에 확인했을 때 절반 남음.\" 먹었는지 모르는 건 모른다고 적었다." }; }
    if (id === "ps_promo") { C.promo += boost; return { lines: ["다음 달 문의 +"], msg: "동네 게시판에 소개 글을 올렸다. 할 수 있는 것과 안 하는 것을 같이 적었다." }; }
    if (SPX.ON && id === "ps_edu" && arg) { const k = String(arg).replace("s=", ""), S = SPX.SPECIES[k], L2 = [`돌봄 교육 ${C.edu + 1}회`, `${S.n} 노트 +${SPX.PS_SP.pts.study}`]; C.edu++; SPX.addPt(s, k, SPX.PS_SP.pts.study, L2); SPX.tipStudy(s, k, L2);   return { lines: L2, msg: SPX.SP_TXT.study(S.n) }; }
    if (SPX.ON && id === "ps_kit") { const S = SPX.SPECIES[arg], c = Math.round(S.kit.cost * P); s.cash -= c; addMoney(s, "exp", "펫시팅 비용", c); C.sp[arg].kit = 1; C.mCost = (C.mCost || 0) + c; return { lines: [`${S.kit.n} −${won(c)}`, `${S.n} 방문 신뢰 +${SPX.PS_SP.kitTrust}`, `${S.kit.d}`], msg: SPX.SP_TXT.kit(S.kit.n) }; }
    if (SPX.ON && id === "ps_dg") { const h = C.homes.find((x) => x.id === arg); if (h.dg) { delete h.dg; return { lines: [`${h.n}: 다시 내가 가요`], msg: SPX.SP_TXT.dgOff }; } h.dg = 1; return { lines: [`${h.n}: 직원에게 맡김`, `맡긴 집 ${SPX.dgN(C)}/${SPX.dgCap(C)}`, "신뢰는 절반만 오르고, 남는 돈은 직원 몫을 뺀 만큼이에요"], msg: SPX.SP_TXT.dgOn }; }
    if (SPX.ON && id === "ps_drop") { const h = C.homes.find((x) => x.id === arg); C.homes = C.homes.filter((x) => x !== h); return { lines: [`${h.n}: 다른 시터에게 넘겼어요`, `맡은 집 ${C.homes.length}/${homeCap(s)}`], msg: "보호자에게 믿을 만한 시터를 소개했다. 열쇠를 돌려주는 손이 조금 허전했다." }; }  
    if (SPX.ON && id === "ps_care" && arg) { const k = String(arg).replace("t=", ""), S = SPX.SPECIES[k]; if (S?.teach && SPX.teachable(s).includes(k)) { C.care++; C.sp[k].tch = 1; return { lines: [`사람 챙기기 ${C.care}/${careNeed(C, s)}`, `직원이 ${jo(S.n, "을", "를")} 배웠어요. 이제 ${S.n} 집을 맡길 수 있어요`], msg: S.teach.t }; } }
    if (id === "ps_edu") { C.edu++; const L0 = [`돌봄 교육 ${C.edu}회`, "사고가 줄어요"]; if (SPX.ON) SPX.tipStudy(s, SPX.tipBase(s), L0);   return { lines: L0, msg: SPX.ON && SPX.tipBase(s) === "dog" ? "강아지가 불안할 때 보이는 신호 열두 가지를 배웠다. 하품도 그중 하나였다."   : "고양이가 불안할 때 보이는 신호 열두 가지를 배웠다." }; }
    if (id === "ps_gate") {
      const k = GATES[gateStep(C)][0];
      if (k === "cert") { C.certN++; if (C.certN < G.certN) { const c = Math.round(G.certCost * P / G.certN); s.cash -= c; addMoney(s, "exp", "펫시팅 비용", c); return { lines: [`자격 공부 ${C.certN}/${G.certN}`], msg: (s.co?.quit || s.co?.fired) ? "매일 두 시간씩 강의를 들었다." : "퇴근하고 두 시간씩 강의를 들었다." }; }
        const ok = r.chance(clamp(0.5 + ((s.st.sense || 0) + C.edu * 3 - G.certDc) / 60, 0.2, 0.95)); if (!ok) { C.certN = G.certN - 2; return { lines: ["시험에 떨어졌어요", "두 번 더 공부해야 해요"], msg: "실기에서 발톱을 못 잘랐다. 다시 준비한다." }; }
        C.g.cert = true; log(s, "돌봄 자격을 땄다.", "work"); return { lines: ["전업 준비 1/5 · 자격 통과"], msg: "합격 문자가 왔다. 프로필 맨 위에 올렸다." }; }
      if (k === "place") { const { dep, fit } = placeCost(s), tot = dep + fit, lack = tot - s.cash; if (lack > 0) { addLoan(s, "사업자대출", lack + 100, 0.048); s.cash += lack + 100; } s.cash -= tot; addMoney(s, "exp", "펫시팅 센터 개업", tot); C.g.place = true; C.dep = dep; C.invest = tot; log(s, `돌봄 영업장을 구했다. ${won(tot)}`, "work"); return { lines: ["전업 준비 2/5 · 영업장", `보증금 ${won(dep)} · 시설 ${won(fit)}`, `월세 ${won(Math.round(G.rent * P))}이 나가기 시작해요`], msg: psHelp(s, "ps_biz") ? `${jo(helpName("ps_biz", "고양이 카페 사장님"), "이", "가")} 같이 와서 봐 줬다. "CCTV, 이중문, 휴식실. 구청은 이 세 개부터 봐요." 시설비가 줄었다.` : "1층, 바닥 배수, 환기창 둘. 이중문·잠금장치, CCTV, 개별 휴식실. 시설 기준표를 들고 세 군데를 돌았다." }; }
      if (k === "reg") { const mo = regMonths(s); C.regT = s.t + mo; return { lines: ["동물위탁관리업 등록 신청을 넣었어요", `심사 ${mo}개월 · 그동안 월세만 나가요`], msg: mo < G.regMo ? "서류는 미리 한 번 봐 준 대로 갖췄다. 보완 요청 없이 접수됐다." : "서류 봉투가 두꺼웠다. 구청 창구에서 번호표를 뽑았다." }; }
      if (k === "ins") { const lv = arg === "full" ? 2 : arg === "basic" ? 1 : 2; C.ins = lv; C.g.ins = true; return { lines: ["전업 준비 4/5 · 보험", `${lv === 2 ? "넓은 보장" : "기본 보장"} · 월 ${won(Math.round(G.ins[lv] * P))}`], msg: "약관에서 '보장하지 않는 손해'부터 읽었다." }; }
      if (k === "staff") { const c = Math.round(G.hireCost * P); s.cash -= c; addMoney(s, "exp", "펫시팅 채용", c); C.staff = 1; C.care = 1; C.g.staff = true; C.proT = s.t; C.lv = 4; log(s, "첫 직원을 뽑았다. 이제 돌봄 회사다.", "work"); const fo = SPX.ON ? SPX.followSet(s) : 0; return { lines: ["전업 준비 5/5 · 첫 직원", "돌봄 회사가 됐어요", "유치원 회원 모집·시터 채용·사람 챙기기가 열려요", ...(fo ? [SPX.SP_TXT.follow(fo)] : [])], msg: "면접에서 \"고양이가 안 나오면 어떻게 하실 거예요?\"라고 물었다. \"기다릴게요\"라고 답한 사람을 뽑았다." }; }
    }
    if (id === "ps_hire") { const c = Math.round(G.hireCost * P); s.cash -= c; addMoney(s, "exp", "펫시팅 채용", c); C.staff++; return { lines: [`직원 ${C.staff}/${staffCap(C)}명`, `월급 ${won(Math.round(B.pro.wage * P))} · 사람 챙기기 ${careNeed(C, s)}번 필요`], msg: "첫 주는 내가 같이 다녔다. 문 여는 법부터 가르쳤다." }; }
    if (id === "ps_care") { C.care++; return { lines: [`사람 챙기기 ${C.care}/${careNeed(C, s)}`], msg: r.pick(["한 명씩 불러 밥을 먹었다. 힘든 집이 어디인지 들었다.", "지난달 사고를 같이 되짚었다. 탓하는 자리가 아니라고 먼저 말했다.", "새 직원의 첫 방문을 뒤에서 지켜봤다."]) }; }
    if (id === "ps_mpromo") { C.mpromo += boost; return { lines: ["다음 달 유치원 회원 +"], msg: "산책길에 전단을 붙였다. 체험 하루를 무료로 걸었다." }; }
    if (id === "ps_branch") { const need = Math.round(B.pro.branch[C.br + 1] * P), lack = need - s.cash; if (lack > 0) { addLoan(s, "사업자대출", lack + 100, 0.048); s.cash += lack + 100; } s.cash -= need; addMoney(s, "exp", "펫시팅 새 지점", need); C.br++; C.invest = (C.invest || 0) + need; log(s, `돌봄 ${C.br + 1}호점을 냈다. ${won(need)}`, "work"); return { lines: [`${C.br + 1}호점`, `직원 ${staffCap(C)}명까지`], msg: C.br >= 2 ? "세 번째 문을 열었다. 간판 글씨체까지 셋이 똑같다. 어느 문으로 들어가도 직원이 먼저 인사한다."   : "두 번째 문을 열었다. 이제 내가 없어도 도는 곳이 생겼다." }; }
    return { lines: [], msg: "" };
  },
  choose: {
    ps_rival(s, r, i) {
      const C = s.petsit, V = D.PS_REAL.rival, m0 = C.mem;
      if (i === 0) { C.rvCut = s.t + V.mo; return [`유치원 값 −${Math.round(V.cut * 100)}% (${V.mo}달)`]; }
      if (i === 1) { C.mem = Math.round(C.mem * (1 - V.lose)); return [`유치원 회원 −${m0 - C.mem}명`]; }
      const f = Math.round(V.fit * pi(s)); s.cash -= f; addMoney(s, "exp", "펫시팅 비용", f); C.mem = Math.round(C.mem * (1 - V.fitLose)); C.rating = clamp(C.rating + 0.05, 3.2, 5); return [`시설비 −${won(f)}`, `유치원 회원 −${m0 - C.mem}명`, "별점 +0.05"];
    },
    ps_solo: () => [],  
    ps_note(s, r, i, ok, sc) {  
      const C = s.petsit, E = s._psEv || {}, h = C.homes.find((x) => x.id === E.h), out = [], fit = GU.useNote(s, i, sc); if (fit == null) return out;
      const v = fit ? GU.PNT.tr : GU.PNT.bad.tr; if (h) { h.trust = clamp(h.trust + v, 0, 100); out.push(`그 집 신뢰 ${v > 0 ? "+" : "−"}${Math.abs(v)}`); }
      if (fit) { C.rating = clamp(C.rating + GU.PNT.star, 3.2, 5); out.push(`별점 +${GU.PNT.star.toFixed(2)}`); if (E.id === "med") { const w = Math.round(10 * pi(s)); s.cash += w; addMoney(s, "inc", "펫시팅 수입", w); out.push(`돈 +${won(w)}`); } } else { s.mental = clamp(s.mental + GU.PNT.bad.mental, 0, 100); s.hp = clamp(s.hp + GU.PNT.bad.hp, 0, 100); out.push(`멘탈 −${-GU.PNT.bad.mental}`, `스태미너 −${-GU.PNT.bad.hp}`); }
      if (fit && SPX.ON && E.id === "sp") SPX.learn(s, h, fit, out); return out;
    },
    ps_ev(s, r, i, ok, sc) {
      const C = s.petsit, B = PS_BAL, id = s._psEv?.id, h = C.homes.find((x) => x.id === s._psEv?.h), out = [], P = pi(s);
      if (s._psEv?.nt != null && i === s._psEv.nt && sc?.psBack) { GU.openNote(s, sc); return out; }  
      if (id === "sp") return SPX.ON ? SPX.spChoose(s, i, ok, h) : out;  
      const tr = (v) => { if (h) { h.trust = clamp(h.trust + v, 0, 100); out.push(`그 집 신뢰 ${v > 0 ? "+" : ""}${v}`); } }, star = (v) => { C.rating = clamp(C.rating + v, 3.2, 5); out.push(`별점 ${v > 0 ? "+" : ""}${v.toFixed(2)}`); }, lose = () => { if (h) { C.homes = C.homes.filter((x) => x !== h); out.push("그 가구가 떠났어요"); } }, pay = (v) => { const c = Math.round(v * P * insCut(C)); s.cash -= c; addMoney(s, "exp", "펫시팅 비용", c); out.push(`돈 −${won(c)}${C.ins ? " (보험 적용)" : ""}`); };
      if (id === "door") { if (i === 2 || ok === false) { tr(-15); star(-0.08); C.missed++; } else tr(4); }
      else if (id === "sick") { if (i === 0) tr(8); else if (i === 1) tr(3); else if (i === 3) { tr(10); star(0.03); } else if (ok) tr(5); else { tr(-25); star(-0.15); pay(40); } }
      else if (id === "late") { if (i === 0) { s.co.eye = clamp((s.co.eye || 0) + 8, 0, 100); out.push("회사 눈치 +8"); tr(5); } else if (i === 1) tr(-4); else { if (r.chance(0.6)) { lose(); star(-0.2); } else tr(-6); } }
      else if (id === "med") { if (i === 0) tr(2); else if (ok) tr(8); else { tr(-12); pay(25); } }
      else if (id === "board") { if (i === 0) tr(3); else if (r.chance(0.3)) { const f = Math.round(120 * P); s.cash -= f; addMoney(s, "exp", "펫시팅 비용", f); out.push(`미등록 위탁 신고 · 과태료 −${won(f)}`); star(-0.15); } else tr(6); }
      else if (id === "hide") { if (i === 0) tr(7); else { tr(-9); C.reviews++; out.push("후기 사진 +1"); } }
      else if (id === "staffErr") { if (i === 0) star(0.02); else if (i === 1) { pay(30); star(-0.1); C.mem = Math.max(0, C.mem - 2); } else { C.staff = Math.max(0, C.staff - 1); C.strike = (C.strike || 0) + 1; out.push("직원 −1명", "남은 직원들이 불안해해요"); } }
      else if (id === "cough") { if (i === 0) { C.closed = 1; out.push("이번 달 유치원 매출 −25%"); } else if (!ok) { pay(180); star(-0.2); C.mem = Math.round(C.mem * 0.8); out.push("회원 −20%"); } }
      else if (id === "noise") { if (i === 2 && r.chance(0.4)) { C.closed = 2; star(-0.1); out.push("구청 시정 명령 · 이번 달 매출 −50%"); s._sceneText = "구청에서 사람이 나왔다. 기계를 대 보더니 고개를 저었다. 기준을 넘었다. 보름 동안 낮 시간을 반으로 줄이라는 종이를 받았다. 위층 사람은 엘리베이터에서 눈을 피했다.";   } }
      return out;
    },
  },
  eff(s, e, out) {  
    const C = s.petsit; if (!C) return;
    if (e.ps_tr && C.homes.length) { for (const h of C.homes) h.trust = clamp(h.trust + e.ps_tr, 0, 100); out.push(`맡은 집 신뢰 ${e.ps_tr > 0 ? "+" : ""}${e.ps_tr}`); }
    if (e.ps_star) { C.rating = clamp(C.rating + e.ps_star, 3.2, 5); out.push(`펫시팅 별점 ${e.ps_star > 0 ? "+" : ""}${e.ps_star.toFixed(2)}`); }
    if (e.ps_rev) { C.reviews = Math.max(0, C.reviews + e.ps_rev); out.push(`후기 ${e.ps_rev > 0 ? "+" : ""}${e.ps_rev}`); }
    if (e.ps_inq) { C.inq = clamp(C.inq + e.ps_inq, 0, PS_BAL.inq.max + 1); out.push(`새 문의 +${e.ps_inq}`); }
  },
  monthStart(s, r) { const C = s.petsit; if (C.homes.length) book(s, r); else C.clash = 0; C.rep = 0; C.care = 0; C.mRev = 0; C.mCost = 0; },
  month(s, r, notes, scenes) {
    const C = s.petsit, B = PS_BAL, P = pi(s), T = B.trust; let profit = (C.mRev || 0) - (C.mCost || 0);
    if (SPX.ON) profit += dgRun(s, r, notes);  
     
    for (const h of [...C.homes]) { const miss = Math.max(0, h.wk - h.done); if (miss) { C.missed += miss; h.trust = clamp(h.trust + T.miss * miss, 0, 100); C.rating = clamp(C.rating - B.miss.star * miss, 3.2, 5); notes.push(`펫시팅: ${h.n} 방문 약속 ${miss}주를 못 지켰어요. 신뢰와 별점이 내려갔어요.`); if (h.trust <= 5) { C.homes = C.homes.filter((x) => x !== h); notes.push(`펫시팅: ${jo(h.n, "이", "가")} 다른 시터를 구했어요.`); } } }
     
    const I = B.inq, ref = psHelp(s, "ps_ref"), rmp = SJ.ramp(s, "petsit");  
    C.inq = clamp(C.inq * 0.5 + (I.base + C.promo * I.promo * (1 + (s.st.mkt || 0) / 200) + Math.max(0, C.reviews * I.rev * (C.rating - 3.6))) * rmp * mod(s, "psInq", 1) + Math.min(0, C.reviews * I.rev * (C.rating - 3.6)) + 0.3 * ref + 0.2 * r.normal(), 0, I.max + (ref ? 1 : 0)); C.promo = 0;
    if (ref && C.inq >= 1 && r.chance(0.15)) notes.push(`펫시팅: ${helpName("ps_ref", "승무원 보호자")}의 동료에게서 문의가 왔어요. "비행 가는 동안 우리 애도 부탁해요."`);
    C.rating = clamp(C.rating + (4.7 + mod(s, "psStar", 0) - C.rating) * 0.04, 3.2, 5);
     
    const risk = C.homes.filter((h) => h.wk > 0 && !(SPX.ON && h.dg)), bad = risk.filter((h) => !h.pre);
    const crisis = SPX.ON && !scenes.some((x) => x.kind === "event") ? SPX.crisisDue(s, r, C.homes) : null;  
    if (SPX.ON) SPX.mkCards(s, r, stageOf(s), gateOpen(C), AREA, HOME_N);
    if (crisis) { C.evT = s.t; scenes.push(GU.withNote(s, SPX.spEvent(s, r, crisis.h, { q: crisis.q, first: 1, ud: UND.at(s, "petsit", UND.TH.숙련) ? PS_UND.dc : 0 }))); }
    else if (C.clash && risk.length && atWork(s) && (s.t - (C.lateT ?? -99) < 3 || lateYr(s, C))) notes.push(lateNote(s));  
    else if (C.clash && risk.length && atWork(s) && !scenes.some((x) => x.kind === "event")) { C.lateT = s.t; const sv = s._psForce; s._psForce = "late"; scenes.push(evOf(s, r, r.pick(risk), "late")); s._psForce = sv; C.evT = s.t; }
    else if (risk.length && s.t - C.evT >= B.ev.gap && r.chance(B.ev.p * (bad.length ? B.ev.noMeetX : 1) * Math.max(0.4, 1 - C.edu * 0.08) * mod(s, "psRisk", 1)) && !scenes.some((x) => x.kind === "event")) { C.evT = s.t; scenes.push(GU.withNote(s, ev(s, r, bad.length ? r.pick(bad) : r.pick(risk)))); }
     
    if (!C.gift && (s.sj?.rp?.petsit?.sen || 0) >= 2 && C.homes.length < B.homes[Math.min(3, C.lv)]) { C.gift = s.t + 1; const h = { id: "H" + (++C.seq), n: "선배가 넘겨준 집 · 노령묘 한 마리 집", trust: 60, pre: true, since: s.t, wk: 0, done: 0 }; C.homes.push(h); const nm = CHAR.c125?.name || "선배"; notes.push(`펫시팅: ${nm} 선배가 자기 단골 한 집을 넘겨줬어요. "사진은 세 장이에요. 밥그릇, 화장실, 그리고 아이."`); log(s, `${nm} 선배에게 단골 한 집을 넘겨받았다.`, "work"); }
     
    if (C.regT != null && s.t >= C.regT) { C.regT = null; C.g.reg = true; notes.push("펫시팅: 등록증이 나왔어요. 전업 준비 3/5. 다음은 보험이에요."); log(s, "돌봄 영업 등록을 마쳤다.", "work"); }
     
    let fix = 0; if (C.g.place) fix += Math.round(B.gate.rent * B.pro.rentX[C.br || 0] * P); if (C.g.ins) fix += Math.round(B.gate.ins[C.ins || 0] * P);
     
    let pro = null;
    if (isPro(s) && C.g.staff) {
      const K = B.pro, need = careNeed(C, s), lack = Math.max(0, need - C.care);
      if (lack > 0) { let q = 0; for (let i = 0; i < Math.min(C.staff, lack * careEach(s)); i++) if (r.chance(K.quitP)) q++; if (q) { C.staff = Math.max(0, C.staff - q); notes.push(`펫시팅: 못 챙긴 사이 직원 ${q}명이 그만뒀어요.`); } else notes.push("펫시팅: 이번 달 사람 챙기기가 모자랐어요. 그만둘 사람이 생길 수 있어요."); C.rating = clamp(C.rating - 0.03 * lack, 3.2, 5); }
      const brN = (C.br || 0) + 1, cap = Math.min(C.staff * K.per, K.dem * brN), season = B.peak.includes(s.cal) ? 1.12 : 1;
      const join = (0.6 + C.mpromo * K.promo * (1 + (s.st.mkt || 0) / 200) + C.mem * K.wom * (C.rating - 3.6) * 1.2 + C.reviews / 60) * (1 + 0.15 * r.normal()), leave = C.mem * (0.03 + Math.max(0, 4.5 - C.rating) * 0.08 + (lack ? 0.03 : 0));
      C.mem = clamp(Math.round(C.mem + Math.max(0, join) - leave), 0, cap); C.mpromo = 0;
      const shut = C.closed === 2 ? 0.5 : C.closed === 1 ? 0.75 : 1; C.closed = 0;
      const dayRev = Math.round(C.mem * K.dayFee * D.psK(C, stageOf(s)) * psFlat(stageOf(s)) * ((C.rvCut ?? -1) > s.t ? 1 - D.PS_REAL.rival.cut : 1) * P * shut * (SPX.ON ? SPX.PS_SP.coK : 1)), nights = Math.round(Math.min(C.staff * K.nightPer, K.rooms * brN) * (clamp(0.3 + C.reviews / 150 + (C.rating - 4.3) * 0.5, 0.15, 0.95) + (SPX.ON ? SPX.followNow(C, s.t) : 0)) * season * shut), nightRev = Math.round(nights * K.night * P);
      const visRev = Math.round(C.staff * K.visitPer * B.wk / 5 * P * clamp(regulars(C) / 6 + 0.4, 0.4, 1.2)), wage = Math.round((C.staff * K.wage + K.over * Math.max(0, C.staff - 2) ** 2) * P), sup = Math.round((C.mem * K.supplies + nights * 0.5) * P);
      const rev = dayRev + nightRev + visRev, cost = wage + sup + Math.round(visRev * (1 - K.visitNet));
      s.cash += rev - cost; addMoney(s, "inc", "펫시팅 수입", rev); addMoney(s, "exp", "펫시팅 비용", cost); profit += rev - cost; C.reviews += Math.round(C.mem / 12 + nights / 60);
      pro = { mem: C.mem, cap, nights, dayRev, nightRev, visRev, wage, need, care: C.care, staff: C.staff };
      if (D.PS_REAL_ON) {  
        const V = D.PS_REAL.rival; if (C.proT == null) C.proT = s.t;
        if (C.mem >= 8 && s.t - C.proT >= V.at && s.t - (C.rvT ?? -99) >= V.gap && r.chance(V.p) && !scenes.some((x) => x.kind === "event")) { C.rvT = s.t; scenes.push(rivalScene(s)); }
      }
      if (C.staff > 0 && s.t - C.evT >= B.ev.gap && r.chance(B.ev.p * (lack ? 2 : 1)) && !scenes.some((x) => x.kind === "event")) { C.evT = s.t; scenes.push(GU.withNote(s, ev(s, r, C.homes.length ? C.homes[(s.t * 7 + C.homes.length) % C.homes.length] : null))); }  
    }
    if (!scenes.some((x) => x.kind === "event")) { const so = soloScene(s); if (so) scenes.push(so); }  
    if (fix) { s.cash -= fix; addMoney(s, "exp", "펫시팅 비용", fix); profit -= fix; }
    const reg = regulars(C); if (C.lv < 4) C.lv = reg >= B.lv[2] ? 3 : reg >= B.lv[1] ? 2 : reg >= B.lv[0] ? 1 : 0;
    if (SPX.ON) SPX.dgTrim(C);  
    C.months++; C.cum += profit; C.last = { profit, homes: C.homes.length, reg, inq: Math.round(C.inq * 10) / 10, fix, pro, rating: C.rating };
    C.hist.push(profit); if (C.hist.length > 24) C.hist.shift();
    UND.fxNote(s, "petsit", C, notes, UND_NOTE);  
    stageTick(s, notes, scenes);  
    GU.month(s, "petsit", notes, scenes, C.months);  
    return profit;
  },
  value(s) { const C = s.petsit; return C?.g?.place ? Math.round((C.dep || 0) + ((C.invest || 0) - (C.dep || 0)) * 0.35 + (isPro(s) ? Math.max(0, (C.hist.slice(-6).reduce((a, b) => a + b, 0) / 6) * 18) : 0)) : 0; },
  passive(s) { const C = s.petsit; if (!isPro(s) || !C.staff) return 0; const h = C.hist.slice(-6); return h.length ? Math.max(0, h.reduce((a, b) => a + b, 0) / h.length) * 0.6 : 0; },
  todos(s) {
    const C = s.petsit, t = [], left = C.homes.reduce((a, h) => a + (SPX.ON && h.dg ? 0 : Math.max(0, h.wk - h.done)), 0);
    if (left) t.push({ lv: 2, text: `펫시팅: 이번 달 방문 약속 ${left}주 남음(안 가면 신뢰가 크게 깎여요)`, at: ["ps_visit", "[data-psall]"] });
    if (C.inq >= 1 && C.homes.length < homeCap(s)) t.push({ lv: 1, text: "펫시팅: 새 문의가 왔어요. 사전 만남을 잡아요", at: ["[data-psask]", "ps_meet"] });
    else if (SPX.ON && C.homes.length < homeCap(s) && SPX.cards(s).some((c) => c.ref)) t.push({ lv: 1, text: "펫시팅: 소개로 문의가 왔어요", at: ["[data-psask]", "ps_meet"] });
    if (C.staff && C.care < careNeed(C, s)) t.push({ lv: 2, text: `펫시팅: 사람 챙기기 ${C.care}/${careNeed(C, s)}`, at: "ps_care" });
    if (gateOpen(C) && gateStep(C) >= 0 && C.regT == null) t.push({ lv: 0, text: `펫시팅: 전업 준비 ${gateStep(C) + 1}/5 · ${GATES[gateStep(C)][1]}`, at: ["ps_gate", `[data-aim="gate"]`] });
    return t;
  },
  onStart(s) { const C = s.petsit; if (C && !C.homes.length && C.inq < 1) C.inq = 2; if (C) stageOf(s); },  
  spEndRec: (s) => (SPX.ON ? SPX.endRec(s) : null),  
  stopWhy: () => null,  
  stopNote: (s) => (s.petsit?.staff ? `직원 ${s.petsit.staff}명도 함께 정리돼요` : ""),  
  onStop(s) { const C = s.petsit, n = C?.staff || 0; if (C) { if (C.g.place && C.dep) { s.cash += C.dep; addMoney(s, "inc", "보증금 회수", C.dep); } Object.assign(C, { homes: [], inq: 0, staff: 0, mem: 0, g: { cert: C.g.cert, place: false, reg: false, ins: false, staff: false }, dep: 0, regT: null }); if (SPX.ON) { C.iq = []; for (const N of Object.values(C.sp || {})) if (N.cr) N.cr = 0; } } if (n) log(s, `펫시팅을 접으며 직원 ${n}명을 내보냈다.`, "work"); return n ? `직원 ${n}명도 함께 정리했어요` : ""; },
  migrate(s, T) { if (!T.v) T.v = 1; T.hist = T.hist || []; T.g = T.g || { cert: false, place: false, reg: false, ins: false, staff: false }; T.homes = T.homes || []; if (SPX.ON) SPX.migrate(s); },
  milestones: [
    { key: "ps_first", title: "첫 단골", test: (s) => regulars(s.petsit || { homes: [] }) >= 1, lines: ["\"다음 달에도 선생님으로 부탁드려요.\"", "현관 비밀번호가 내 휴대폰에 하나 저장됐다."] },
    { key: "ps_trust", title: "믿고 맡기는 시터", test: (s) => regulars(s.petsit || { homes: [] }) >= 3, lines: ["명절 예약이 석 달 전에 찼다.", "소개로 온 집이 처음부터 열쇠를 줬다."] },
    { key: "ps_company", title: "돌봄 회사", test: (s) => !!s.petsit?.g?.staff, lines: ["간판을 달았다. 등록 번호가 문 옆에 붙었다.", "이제 내가 없는 시간에도 누군가 약속을 지킨다."] },
    ...(SPX.ON ? [{ key: "ps_sp_first", title: "처음 보는 종", test: (s) => !!s.petsit?.spWin, lines: SPX.SP_TXT.first }, { key: "ps_sp_master", title: "그 종이라면 나", test: (s) => !!s.petsit?.spMs, lines: SPX.SP_TXT.master }] : []),  
    { key: "ps_end_co", end: true, kind: "good", epi: "내 이름을 건 돌봄 회사는 동네에 자리를 잡았다. 지금도 새 직원 면접에서는 같은 질문을 한다. \"고양이가 안 나오면 어떻게 하실 거예요?\"", title: "약속을 지키는 회사", test: (s) => isPro(s) && (s.petsit?.staff || 0) >= 2 && (s.petsit?.months || 0) >= 120, lines: ["간판을 단 지 여러 해가 지났다.", "직원들이 오늘도 남의 집 문을 조용히 연다."] },
    { key: "ps_end_solo", end: true, kind: "good", epi: "회사로 키우지는 않았다. 대신 십 년째 밥을 챙긴 집이 있다. 그 집 보호자는 지금도 명절마다 나를 부른다.", title: "십 년의 단골", test: (s) => !s.petsit?.g?.place && regulars(s.petsit || { homes: [] }) >= 5 && (s.petsit?.months || 0) >= 120 && (s.petsit?.missed || 0) <= (s.petsit?.months || 0) / 4, lines: ["혼자서 다섯 집을 십 년 넘게 돌봤다.", "돈은 크지 않았다. 약속은 거의 어기지 않았다."] },
    { key: "ps_end_lost", end: true, kind: "bad", epi: "약속을 세 번 어긴 시터에게 다시 열쇠를 주는 집은 없었다.", title: "돌려받은 열쇠", test: (s) => !!s.sj?.active?.includes("petsit")   && !isPro(s) && (s.petsit?.missed || 0) >= 12 && (s.petsit?.homes || []).length === 0 && (s.petsit?.months || 0) >= 12, lines: ["못 간 방문이 열두 번을 넘었다.", "마지막 단골이 다른 시터를 구했다."] },
  ],
  synergy: [
    { id: "ps_clash", kind: "bad", n: "방문 약속 × 회사", need: "펫시팅 + 회사 다니는 중", desc: "야근이 방문 약속과 부딪쳐요. 대신 보낼 수 없어요", test: (s) => !!s.sj?.active?.includes("petsit") && !(s.co.quit || s.co.fired) },
    { id: "ps_insta", kind: "good", n: "펫시팅 × 인별", need: "펫시팅 + 인별", desc: "돌봄 사진이 문의를 불러요(문의 +)", test: (s) => !!s.sj?.active?.includes("petsit") && !!s.sj?.active?.includes("insta") },
  ],
  perks: [
    { id: "p_ps_eye", n: "본 것만 쓰는 사람", line: "귀엽다는 말은 보호자가 한다", pro: "펫시팅 문의 +10%, 새 가구 신뢰 +3", m: { psInq: 1.1, psTrust: 3 }, got: "펫시팅 후기 60개", test: (s) => (s.petsit?.reviews || 0) >= 60 },
  ],
  perkCine: { p_ps_eye: "ps_trust" },
  traits: [
    { trait: "writer", t: "보고서가 읽힌다: 펫시팅 새 가구 신뢰 +3", m: { psTrust: 3 } },
    { trait: "viral", t: "산책 영상이 퍼진다: 펫시팅 문의 +10%", m: { psInq: 1.1 } },  
    { trait: "meticulous", t: "체크리스트대로 돌본다: 펫시팅 사고 −15%", m: { psRisk: 0.85 } },
    { trait: "fixer", t: "울타리·캣타워를 직접 손본다: 펫시팅 별점 +0.04", m: { psStar: 0.04 } },
    { trait: "traveler", t: "주말마다 떠나 일정이 안 맞는다: 펫시팅 문의 −10%", m: { psInq: 0.9 } },
  ],
  info: { inc: SPX.ON ? "혼자 돌면 월 50~110만. 돌봄 회사가 되면 달라져요" : "부업으로는 월 30~60만. 돌봄 회사가 되면 달라져요", hours: "약속한 날 저녁" },
};
const UND_NOTE = [[300, "노령·대형 같은 까다로운 집을 한 곳 더 맡을 수 있고, 사고가 났을 때 수습 판정이 쉬워져요."], [600, "직원을 가르치는 속도가 붙었어요. 사람 챙기기 한 번에 네 명까지 챙겨요."]];
function evOf(s, r, home, id) {  
  const save = r.pick; r.pick = (L) => (Array.isArray(L) && L[0]?.id ? L.find((x) => x.id === id) || save.call(r, L) : save.call(r, L)); const sc = ev(s, r, home); r.pick = save; return sc;
}

 
 
export const PS_SOLO = { from: 36, gap: [10, 18], quiet: 2, end: 49.3 };
export function soloScene(s, force) {
  const C = s.petsit, co = !!C?.g?.staff && C.staff > 0  ; if (!C || (co && !GEN.LOW3?.petsit_co?.keys)) return null; const X = C.solo || {}, dn = X.d || {}, age = (s.startAge ?? 27) + s.t / 12;
  const T = { s, C, m: C.months || 0, age, n: C.homes.length, reg: regulars(C) }, left = SOLO_EV.filter((e) => dn[e.id] == null);
  let e = force ? SOLO_EV.find((x) => x.id === force) : null;
  if (!force) {
    if (T.m < PS_SOLO.from || !T.n || age >= PS_SOLO.end || !left.length || s.t - (C.evT ?? -99) < PS_SOLO.quiet) return null;
    const gap = clamp(Math.floor((PS_SOLO.end - age) * 12 / left.length), PS_SOLO.gap[0], PS_SOLO.gap[1]); if (s.t - (X.t ?? -99) < gap) return null;
    e = left.find((x) => !x.ok || x.ok(T)); if (!e) return null;
    C.solo = { t: s.t, d: { ...dn, [e.id]: s.t } }; C.evT = s.t;
  }
  if (!e) return null; if (co) { const q = GEN.LOW3.petsit_co[e.id] || {}; e = { ...e, ...q, c: e.c.map((c, i) => { const z = q.c?.[i] || {}; return { ...c, ...z, ...(c.ok ? { ok: { ...c.ok, ...(typeof z.ok === "string" ? { text: z.ok } : z.ok) }, ng: { ...c.ng, ...(typeof z.ng === "string" ? { text: z.ng } : z.ng) } } : {}) }; }) }; }
  const P = pi(s), old = C.homes.slice().sort((a, b) => (a.since ?? 0) - (b.since ?? 0))[0], f = (x) => String(x).replaceAll("{n}", T.n).replaceAll("{집}", old?.n || "오래 본 집");
  return { kind: "event", tag: "펫시팅", title: f(e.t), bg: e.bg || "home", text: f(e.x), onChoose: "ps_solo", psSolo: e.id, choices: e.c.map((c) => { const m = c.cash ? Math.round(c.cash * P) : 0, k = m ? { cash: m, cashAs: m < 0 ? "펫시팅 비용" : "펫시팅 수입" } : {}; const o = { t: f(c.t).replace("{돈}", `${m < 0 ? "−" : "+"}${won(Math.abs(m))}`) };
    return c.check ? { ...o, check: c.check, ok: { text: f(c.ok.text), eff: { ...(c.ok.eff || {}) } }, ng: { text: f(c.ng.text), eff: { ...(c.ng.eff || {}) } } } : { ...o, ...(m < 0 ? { cost: -m } : {}), eff: { ...(c.eff || {}), ...k }, text: f(c.text) }; }) };
}

function rivalScene(s) {
  const V = D.PS_REAL.rival, f = won(Math.round(V.fit * pi(s)));
  return { kind: "event", tag: "펫시팅", title: "길 건너에 불이 켜졌다", onChoose: "ps_rival", text: GU.alt(s, "petsit", "across", 1) || "길 건너 1층에 프랜차이즈 강아지 유치원이 문을 열었다. 통유리에 수영장까지 있다. 개업 기념으로 석 달 반값이라고 한다. 우리 회원 보호자 둘이 그 앞에 서 있었다.", choices: [
    { t: `값을 맞춘다 (유치원 값 −${Math.round(V.cut * 100)}%, ${V.mo}달)`, eff: { mental: -2 }, text: "가격표를 새로 붙였다. 아이들은 그대로인데 통장은 얇아졌다." },
    { t: "지금 값을 지킨다 (떠날 사람은 떠난다)", eff: { mental: -4 }, text: "\"거기가 더 싸서요. 죄송해요.\" 남은 보호자들은 값 이야기를 꺼내지 않았다." },
    { t: `시설을 손본다 (−${f})`, eff: { hp: -5 }, text: "미끄럼 방지 바닥을 새로 깔고 낮잠 방을 따로 냈다. 사진을 보내자 하트가 줄줄이 달렸다." },
  ] };
}

 
function dgRun(s, r, notes) {
  const C = s.petsit, B = PS_BAL, P = pi(s); let net = 0, n = 0; if (!C.homes.some((h) => h.dg)) return 0;
  if (!C.g?.staff || !C.staff) { for (const h of C.homes) delete h.dg; return 0; }
  SPX.dgTrim(C);
  for (const h of C.homes) { if (!h.dg) continue;
    while (h.done < h.wk) { h.done++; n++;
      const fx = SPX.visitFx(s, h, stageOf(s)), rev = Math.round(B.wk * D.psK(C, stageOf(s)) * psFlat(stageOf(s))   * P * (B.peak.includes(s.cal) ? 1.15 : 1) * (1 + fx.prem)), base = Math.round(rev * B.fee + B.travel * P), cost = base + Math.round((rev - base) * (1 - B.pro.visitNet));
      s.cash += rev - cost; addMoney(s, "inc", "펫시팅 수입", rev); addMoney(s, "exp", "펫시팅 비용", cost); net += rev - cost;
      h.trust = clamp(h.trust + B.trust.visit * SPX.PS_SP.dg.trust, 0, 100); if (r.chance(Math.min(0.95, 0.35 + h.trust / 300) * 0.5)) C.reviews++; } }
  if (n && C.dgN !== n) { C.dgN = n; notes.push(`펫시팅: 맡긴 집 방문 ${n}주를 직원이 다녀왔어요. 남은 돈 ${won(net)}.`); }  
  return net;
}

 
 
 
export const PS_MG2 = { dgMax: 2, sorry: 3 };  
const MG2 = {
  job: "petsit", kind: "pool", tag: "방문이 몰린 날",
  when: (s) => SPX.ON && isPro(s) && !!s.petsit?.g?.staff && (s.petsit.staff || 0) >= 1,
  head: () => "오늘 방문이 한꺼번에 몰렸다. 누구를 어디로 보낼까",
  card: () => ({ title: "믿고 맡기는 직원", bg: "home", text: "동선을 짜 준 대로 다녀온 직원이 퇴근길에 말했다. \"사장님, 그 동네는 이제 눈 감고도 가요. 한 집 더 맡겨 주셔도 돼요.\"",
    choices: [{ t: "동선을 한 번 같이 돌아 준다 (다음 달 행동력 −1)", eff: { ap: -1 }, text: "한 집 한 집 같이 돌며 열쇠 두는 곳과 밥 주는 순서를 다시 짚었다.", run: (s2) => { const C = s2.petsit; if (!C?.g?.staff || (C.dgX || 0) >= PS_MG2.dgMax) return []; C.dgX = (C.dgX || 0) + 1; return [`맡길 수 있는 집 +1 (${SPX.dgCap(C)}집까지)`]; } },
      { t: "지금대로 둔다", eff: {}, text: "\"조금만 더 손에 익으면 그때 부탁할게요.\" 직원이 고개를 끄덕였다." }] }),
  ask(s) { const C = s.petsit, h = (C?.homes || []).slice().sort((a, b) => a.trust - b.trust)[0], id = h?.id, nm = h?.n || "단골 집";
    return { title: "\"약속 시간에 늦었어요\"", bg: "home", text: `${nm} 보호자에게서 문자가 왔다. "오늘 방문이 한 시간 늦었네요. 아이가 많이 기다렸어요."`,
      choices: [{ t: "간식을 들고 사과하러 간다 (스태미너 −3)", eff: { hp: -3 }, text: "문 앞에서 고개를 숙였다. \"다음부터는 제가 직접 시간을 챙기겠습니다.\" 보호자가 문을 조금 더 열어 주었다.", run: (s2) => { const x = s2.petsit?.homes.find((y) => y.id === id); if (!x) return []; x.trust = clamp(x.trust + PS_MG2.sorry, 0, 100); return [`그 집 신뢰 +${PS_MG2.sorry}`]; } },
        { t: "문자로 사과한다 (멘탈 −1)", eff: { mental: -1 }, text: "\"죄송합니다. 동선을 다시 짜겠습니다.\" 답장은 오지 않았다." }] }; },
  news: "직원들의 하루 동선을 처음으로 짜서 내보냈다.",
};
 
 
 
export const PS_MG3 = { pt: 3, trust: 2 };
let MGPm = null;
const mg3H = (s, d) => s.petsit?.homes?.find((x) => x.id === d?.h) || null;
const mg3All = (s, d, L) => { const h = mg3H(s, d), S = SPX.SPECIES[d?.sp]; if (!h || !S || (h.ck || []).length >= 3) return; h.ck = [0, 1, 2]; L.push(`확인: ${S.q.join(" · ")}`); };
const MG3 = {
  job: "petsit", kind: "ev", stat: "sense", tag: "처음 보는 종", name: () => "낯가림 통역사",
  when: () => SPX.ON,
  head: (s, d) => `처음 보는 ${d.an || "동물"}, 첫 만남`,
  sub: (s, d) => `보호자가 있을 때 '${d.pet || "아이"}'에게 먼저 인사해 보기로 했다.`,
  gain: "몸짓을 잘 읽으면 미처 못 물어본 것까지 알게 돼요. 못 해도 지금보다 나빠지지 않아요. 건너뛰면 보통 결과예요.",
  ctx: (s, d) => ({ sp: d.sp || "", an: d.an || "", pet: d.pet || "" }),
  scene: (s, d) => { const h = mg3H(s, d), an = d.an || SPX.SPECIES[d.sp]?.n || "동물", pet = d.pet || "아이";
    return { title: `처음 보는 아이, '${pet}'`, bg: "home", text: `${h ? h.n.split(" · ")[0] + " " : ""}사전 만남 날. ${an} '${pet}'${jo(pet, "이", "가").slice(pet.length)} 구석에서 이쪽을 본다. 보호자가 말했다. "처음 보는 사람한테는 낯을 좀 가려요."`,
      yes: "몸짓을 보며 천천히 다가가 본다", no: "보호자 말만 받아 적는다", noText: "물어볼 것만 받아 적었다. 인사는 첫 방문 때 하기로 했다." }; },
  great(s, d, L) { mg3All(s, d, L); if (SPX.SPECIES[d?.sp]) { L.push(`${SPX.SPECIES[d.sp].n} 노트 +${PS_MG3.pt}`); SPX.addPt(s, d.sp, PS_MG3.pt, L); } },
  good: (s, d, L) => mg3All(s, d, L),
  said: (s, d, t) => ({ great: `${jo(d.pet || "아이", "이", "가")} 손 냄새를 맡고 코를 댔다. 보호자가 웃었다. "얘가 처음 보는 사람한테 이러는 거 처음이에요." 못 물어본 것까지 다 들었다.`, good: "몇 번 머뭇거렸지만 손 가까이까지 갔다. 보호자가 이것저것 더 알려 줬다.", mid: "반쯤 다가갔다가 멈췄다. 인사는 첫 방문 때 마저 하기로 했다.", fail: "괜히 다가갔다가 숨어 버렸다. 보호자가 \"원래 그래요\"라며 웃어 넘겼다." }[t] || ""),
  card: (s, d) => ({ title: "보호자가 먼저 꺼낸 말", bg: "home", text: `${jo(d.pet || "아이", "이", "가")} 처음 본 사람에게 다가간 걸 보고 보호자가 말했다. "같은 ${d.an || "동물"} 키우는 이웃이 시터를 못 구해서요. 소개해 드려도 될까요?"`,
    choices: [{ t: "소개를 받는다 (펫시팅 문의 +1 · 다음 달 행동력 −1)", eff: { ap: -1 }, text: "이웃의 연락처를 받아 적었다.", run: (s2) => { const C = s2.petsit; if (!C) return []; C.inq = (C.inq || 0) + 1; return ["펫시팅 문의 +1"]; } },
      { t: "지금 맡은 집으로 충분하다", eff: {}, text: "\"자리가 나면 연락드릴게요.\" 보호자가 고개를 끄덕였다." }] }),
  ask: (s, d) => ({ title: "\"그날 밤 내내 숨어 있었어요\"", bg: "home", text: `보호자에게서 문자가 왔다. "${jo(d.pet || "아이", "이", "가")} 그날 밤 내내 숨어 있었어요. 다음 방문 때 괜찮을까요?"`,
    choices: [{ t: "몸짓 메모를 정리해 보낸다 (멘탈 −1)", eff: { mental: -1 }, text: "본 몸짓과 다음엔 어떻게 할지를 세 줄로 적어 보냈다. \"꼼꼼하시네요\"가 돌아왔다.", run: (s2) => { const h = mg3H(s2, d); if (!h) return []; h.trust = clamp(h.trust + PS_MG3.trust, 0, 100); return [`그 집 신뢰 +${PS_MG3.trust}`]; } },
      { t: "다음 방문 때 천천히 하겠다고 한다", eff: {}, text: "\"첫 방문은 멀리서 밥만 주고 올게요.\" 짧게 답했다." }] }),
  news: "처음 보는 종과 처음으로 몸짓으로 인사했다.",
  demo: (s) => { const h = s.petsit?.homes?.find((x) => SPX.ON && !SPX.isBase(x)); return h ? { job: "petsit", h: h.id, sp: h.sp, an: h.an || "", pet: h.pet || "" } : { job: "petsit", sp: "small", an: "토끼", pet: "보리" }; },
};
export const mgReady = import("../mg_phase.js").then((M) => { MGPm = M; M.reg("petsit2", MG2); M.reg("petsit3", MG3); return true; }).catch(() => false);  
GU.use({ psSp: (h) => (SPX.ON ? SPX.spOf(h) : "cat") });  
