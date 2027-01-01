 
import * as D from "./defs.js";
import { addMoney, log, won, gainStat, creditRoom, addLoan, helperPower, mod, pushUnl } from "./core.js";  
import * as SYN from "./syn.js";
import { PRICE } from "../gen/data.js";  
import * as GU from "./jobs/guest.js";  
import * as SJ from "./sj.js";  
import * as UND from "./und.js";  
import * as PLAY from "./play.js";   import * as PRE from "./uc_pre.js";  
import * as SP from "./space.js";  
import * as SH from "./ucafe_shelf.js";  
export { SH };
import * as BZ2 from "./jobs/biz2.js";  

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
 
 
export const UC_BAL = { cups: 95, unit: 0.046, unitSp: 0.064, rental: 38 };
 
 
const UCK_DEF = 1;  
const envK = (k) => (typeof process !== "undefined" && +process.env?.[k]) || 0;
const envOff = (k) => typeof process !== "undefined" && process.env?.[k] === "0";  
const K = envK("UCK") || UCK_DEF, KC = K * (envK("UCKC") || 1), KA = K * (envK("UCKA") || 1);  
export const UC_CH = {
  k: K,
  crowd: { t: 36, p0: 0.012, up: 0.004, pMax: 0.2, max: 4, fresh: 0 },  
  age: { from: 48, up: 0.01, upMax: 0.15, swap: 84, rental2: 52, buy: 2200, inst: 150, qDown: 0.03, qMax: 0.3, again: 36 },  
  lease: { off: true  , every: 24, up: [0.04, 0.06], hot: [0.06, 0.08], hotAvg: 150, dc: 50 },  
  reg: { t: 72, warn: 6, gate: 300, keep: 0.8, fineP: 0.03, fine: [100, 200] },  
  sale: { mo: 8, perRival: 1, perAge: 0.5, ageFree: 3, min: 3, young: 0.6, clear: 8, mach: 700, machLife: 7, block: 12 },  
  move: { at: 54, drop: 0.3, minM: 24 },  
};
 
 
 
export const UC_PRICE = { on: !envOff("UCEL"), def: 1.4, el: { apt: 1.3, univ: 1.75, office: 1.15, academy: 1.6, newtown: 1.25 }, up: 0.08, lo: 1.05, hi: 2.2, p0: { apt: 0.2, univ: 0.17, office: 0.24, academy: 0.18, newtown: 0.2 }, lab: [[1.2, "둔감"], [1.45, "보통"], [1.75, "민감"], [9, "아주 민감"]] };
export const priceEl = (st, U) => { const P = UC_PRICE; if (!P.on) return P.def; return clamp((P.el[st.ak] ?? P.def) + P.up * rivalN(st) * (st.bean ? UC_F30.chain.spHalf : 1) * (U?.hidOn ? UC_F30.chain.hid : 1), P.lo, P.hi); };
export const startPrice = (s, ak) => { const P = UC_PRICE; return P.on ? clamp(Math.round((P.p0[ak] ?? 0.2) * SYN.pi(s) * 100) / 100, 0.1, 0.45) : 0.2; };
export const elLabel = (el) => UC_PRICE.lab.find((x) => el <= x[0])[1];
 
export function priceInfo(s, st) {
  const U = s.uc, pi = SYN.pi(s), el = priceEl(st, U), numF = clamp(1.03 - (s.st?.num || 0) / 2000, 0.95, 1.03);
  const unit = (st.bean ? UC_BAL.unitSp : UC_BAL.unit) * pi * (U.beanUp ? 1.35 : 1) * stockOf(s).unit * (0.85 + 0.15 * D.scaleF(U.stores.length)) * numF;
  return { on: UC_PRICE.on, el, lab: elLabel(el), up100: 1 - Math.pow(st.price / (st.price + 0.01), el), ref: 0.2 * pi * chainRef(st, U), unit, left: st.price * (1 - 0.025) - unit };
}
 
if (envK("UCFR")) UC_CH.crowd.fresh = envK("UCFR"); if (envK("UCMO")) UC_CH.sale.mo = envK("UCMO");  
export const weekendF = (A) => (22 + 8 * (A.weekend ?? 1)) / 30;
export function init() { return { stores: [], listings: [], seq: 0, agent: false, hist: [], beanUp: 0, stock: "mid", ...(D.UC_STAGE_ON ? { stg: { sg: 1, sn: 1 } } : {}) }; }  

export function search(s, r, ak) {
  const A = D.UC_AREAS[ak], pi = SYN.pi(s), fresh = UC_CH.crowd.fresh > 0 && (s.t >= UC_CH.crowd.t || (s.uc.moves || 0) > 0);  
  const ls = Array.from({ length: 3 }, () => {
    const size = r.int(6, 15), traffic = +(A.traffic * r.range(0.75, 1.25)).toFixed(2);
    const rent = Math.round(r.range(A.rent[0], A.rent[1]) * (size / 10) * (0.7 + traffic * 0.3) * pi * (s.era.rentup ? 1.15 : 1) / 5) * 5;
    return { id: "C" + (++s.uc.seq), t: s.t, ak, size, traffic, rent, dep: Math.round(rent * r.range(10, 15) / 100) * 100, key: Math.round(r.range(0, 1500) * pi / 50) * 50, comp: fresh ? Math.min(UC_CH.crowd.fresh, Math.max(0, A.comp + r.int(-1, 2))) : Math.max(0, A.comp + r.int(-1, 2)), ...(fresh ? { fresh: 1 } : {}) };
  });
  s.uc.listings = s.uc.listings.filter((l) => l.ak !== ak).concat(ls);
  return ls;
}
export const CCTV_COST = 80;  
 
export function quote(s, L, o) { const pi = SYN.pi(s), sf = D.scaleF(s.uc.stores.length + 1); const fit = Math.round((900 + L.size * 60) * pi * sf); const mach0 = o.machine === "buy" ? Math.round(2200 * pi) : Math.round(150 * pi), mach = mach0 - PRE.giftOf(s, mach0);   const gate = s.uc?.ch?.regT != null ? gateCost(s) : 0;   const cctv = Math.round(CCTV_COST * pi);   return { fit, mach, gate, cctv, total: L.dep + L.key + fit + mach + gate + cctv }; }
export function contract(s, id, o) {
  const U = s.uc, L = U.listings.find((x) => x.id === id); if (!L) return { ok: false, msg: "매물이 없어요" };
  { const w = leftWait(s, L.ak); if (w) return { ok: false, msg: `${D.UC_AREAS[L.ak].n}: 방금 넘긴 상권이에요. ${w}달 뒤에 다시 열 수 있어요` }; }
  const q = quote(s, L, o), lack = q.total - s.cash;
  if (lack > 0) { if (lack > creditRoom(s) * 0.6 + 4000) return { ok: false, msg: `돈이 ${won(lack)} 모자라요` }; addLoan(s, "사업자대출", lack + 100, 0.048); s.cash += lack + 100; }
  s.cash -= q.total; addMoney(s, "exp", "무인카페 오픈", q.total);
  const n = U.no = Math.max(U.no || 0, U.stores.length, ...U.stores.map((x) => +(String(x.name).match(/^(\d+)호/)?.[1] || 0))) + 1, A = D.UC_AREAS[L.ak];  
  const st = { ...L, id: "S" + (++U.seq), name: `${n}호 ${A.n}`, machine: o.machine, bean: o.bean || 0, price: startPrice(s, L.ak), rating: 4.3, clean: 0, months: 0, ap: 0, last: null, hist: [], invested: q.total, cctv: true, broken: 0, mAge: 0, rivalN: 0, gate: q.gate > 0, t0: s.t, stV: 1, cum: 0, cupsT: 0 };
  U.stores.push(st); U.listings = U.listings.filter((x) => x !== L); if (D.UC_SHELF_ON) SH.ensure(s, st);  
  log(s, `${st.name} 무인카페 오픈 (${o.machine === "buy" ? "기계 구매" : "기계 렌탈"}). ${won(q.total)}`, "work");
  return { ok: true, msg: `${st.name} 오픈! 다음 달부터 기계가 일해요`, store: st };
}
export function close(s, id) {
  const U = s.uc, st = U.stores.find((x) => x.id === id); if (!st) return { ok: false };
  const q = saleQuote(s, st), back = q.total; if (D.UC_SHELF_ON) SH.leave(s, st, q);  
  s.cash += back; addMoney(s, "inc", "무인카페 양도", back); U.stores = U.stores.filter((x) => x !== st);
  if (avg(st) > 0) U.soldN = (U.soldN || 0) + 1;
  U.moves = (U.moves || 0) + 1; U.keySum = (U.keySum || 0) + q.key; (U.left = U.left || {})[st.ak] = s.t;  
  log(s, `${st.name} 양도 ${won(back)} (보증금 ${won(q.dep)}${q.mach ? ` · 머신 ${won(q.mach)}` : ""} · ${q.key >= 0 ? `권리금 ${won(q.key)}` : `철거비 ${won(-q.key)}`}) · ${Math.floor(st.months / 12)}년 ${st.months % 12}달 운영`, "work");
  return { ok: true, msg: `${st.name} 양도: 보증금 ${won(q.dep)}${q.mach ? ` + 머신 ${won(q.mach)}` : ""} ${q.key >= 0 ? `+ 권리금 ${won(q.key)}` : `− 철거비 ${won(-q.key)}`} = ${won(back)}`, q };
}
const avg = (st) => { const h = st.hist.slice(-6); return h.length ? h.reduce((a, b) => a + b, 0) / h.length : 0; };
 
 
function fillStats(st, t) {
  if (st.stV) return;
  const h = st.hist || [], m = st.months || 0;
  if (st.cum == null && m > h.length) st.cumEst = 1;  
  st.cum = st.cum ?? Math.round(h.reduce((a, x) => a + (+x || 0), 0));
  st.cupsT = st.cupsT ?? Math.round((st.last?.cups || 0) * m);
  if (st.t0 == null && t != null) st.t0 = t - m;
  if (!st.bestM && st.last && st.last.rev != null && t != null) { st.bestM = { t: t - 1, v: st.last.rev }; st.worstM = { t: t - 1, v: st.last.rev }; }
  st.stV = 1;
}
 
export function storeStats(st, t) { let c = st; if (!st.stV) { c = { hist: st.hist, last: st.last, months: st.months, t0: st.t0 }; fillStats(c, t); } return { cum: c.cum || 0, cumEst: !!c.cumEst, cups: c.cupsT || 0, bestM: c.bestM || null, worstM: c.worstM || null, t0: c.t0 ?? null }; }
export function setPrice(s, id, v) { const st = s.uc.stores.find((x) => x.id === id); if (st) st.price = clamp(Math.round(v * 100) / 100, 0.1, 0.45); }
export function setBean(s, id, v) { const st = s.uc.stores.find((x) => x.id === id); if (!st) return { ok: false }; if (!st.bean && !stgOpen(s, "bean")) return { ok: false, msg: STG_LOCK }; st.bean = v ? 1 : 0; return { ok: true }; }  
export const needAp = (s, st) => (s.uc.agent ? 0.25 : Math.max(0.5, Math.round((1 + (st.last?.cups ?? 1800) / 2500 + stockOf(s).ap) * 2) / 2));  

export function can(s, id, arg) { if (id === "uc_search") { const w = arg && D.UC_AREAS[arg] ? leftWait(s, arg) : 0; return arg && !D.UC_AREAS[arg] ? "없는 지역이에요" : w ? `방금 넘긴 상권이에요(${w}달 뒤)` : null; } if (id === "uc_dawn") return PRE.why(s); if (!s.uc.stores.length) return "매장이 없어요"; if (id === "uc_agent" && s.uc.agent) { const U = s.uc; const why = SJ.slotLock(s, () => { U.agent = false; return () => { U.agent = true; }; }); if (why) return why; } if (id === "uc_agent" && !s.uc.agent && !stgOpen(s, "agent")) return STG_LOCK; if (id === "uc_agent" && s.uc.stores.length < 2) return "매장 2곳부터"; return null; }
export function act(s, r, id, arg, boost = 1) {
  const U = s.uc;
  if (id === "uc_dawn") return PRE.go(s);  
  if (id === "uc_search") { const ls = search(s, r, arg || "apt"), ct = PRE.live(s) ? ls.map((L) => PRE.count(s, L, cupsAt(s, L)))[0] : ""; if (ct) return { lines: [`${D.UC_AREAS[arg || "apt"].n} 매물 ${ls.length}개`], msg: ct }; return { lines: [`${D.UC_AREAS[arg || "apt"].n} 매물 ${ls.length}개`], msg: D.UC_AREAS[arg || "apt"].tip }; }
  if (id === "uc_agent") { U.agent = !U.agent; return { lines: [U.agent ? `관리 대행 계약: 매장당 월 ${won(Math.round(40 * SYN.pi(s)))}, 청소·재고를 맡겨요` : "관리 대행 해지"], msg: U.agent ? "\"매일 아침 7시에 들러서 원두 채울게요.\"" : "다시 내가 새벽에 간다." }; }
  const st = U.stores.find((x) => x.id === String(arg ?? "").split(":")[0]) || U.stores[0];  
  if (id === "uc_check") { const hf = clamp(0.85 + (s.st.hands || 0) / 300, 0.85, 1.25); st.ap += boost * hf; st.clean = Math.min(100, st.clean + Math.round(30 * boost * hf)); if (st.broken) { st.broken = 0; } gainStat(s, "hands", 0.3); const res = { lines: [`${st.name} 점검 ${Math.round(st.ap * 10) / 10}/${needAp(s, st)}`, "청결 +"], msg: r.pick(["새벽 6시, 원두 채우고 얼음통 비우고 테이블 닦기.", "컵 뚜껑이 다 떨어져 있었다. 편의점으로 뛰었다.", "그라인더 청소. 커피 가루가 손톱에 꼈다."]) }; const fx = D.UC_SHELF_ON ? SH.focus(s, st, String(arg ?? "").split(":")[1], U) : null; if (fx) { res.lines.push(...fx.lines); res.msg = fx.msg; } return res; }  
  if (id === "uc_promo") { st.buzz = Math.min(100, (st.buzz || 0) + 12 + s.st.mkt / 10); gainStat(s, "mkt", 0.4); return { lines: [`${st.name} 동네 입소문 +`], msg: "아파트 단톡방에 \"첫 잔 1,000원\" 쿠폰을 뿌렸다." }; }
  return null;
}

export function month(s, r, notes, scenes) {
  const U = s.uc, pi = SYN.pi(s); let total = 0; const n0 = scenes.length, NK = UC_F30.night, 스크 = stockOf(s), dX = SP.dmgX(U.stores.length);  
  U.hidOn = SP.hidOn(s, "ucafe");  
  if (U.beanUp > 0) U.beanUp--;
  UND.fxNote(s, "ucafe", U, notes, [[UND.TH.숙련, "이제 자리를 보면 유동인구와 예상 잔 수가 숫자로 잡혀요(봐 둔 자리에 표시)"], [UND.TH.장인, `매장을 넘길 때 권리금을 ${Math.round(UC_UND.key * 100)}% 더 받아 내요`]]);
  const CH = U.ch = U.ch || {}, ban = regOn(s);  
  for (const st of U.stores) {
    if (!st.cctv) st.cctv = true;  
    fillStats(st, s.t);  
    const A = D.UC_AREAS[st.ak], seas = D.UC_SEASON[s.cal - 1], q = U.agent ? 1 : clamp(st.ap / needAp(s, st), 0, 1);
    st.clean = clamp(st.clean * 0.4 + q * 60, 0, 100);
    if (D.UC_SHELF_ON) SH.pre(s, st, U, notes);  
    const quality = 0.85 + st.bean * 0.15 + (st.machine === "buy" ? 0.08 : 0) + (SYN.on(s, "cook_uc") ? 0.08 : 0) + 스크.q - oldQ(st);  
    let cups = UC_BAL.cups * D.sideK("ucafe") * weekendF(A) * st.traffic * seas * quality * Math.pow(0.2 * pi * chainRef(st, U) / st.price, priceEl(st, U)  ) * (1 - 0.06 * st.comp) * (1 + (st.rating - 4.3) * 0.7) * (1 + (st.buzz || 0) / 300) * (st.pre ? 1   : st.months === 0 ? 0.6 : st.months < 3 ? 0.85 : 1);
    if (st.broken) cups *= 0.5;
    if (st.night === false) cups *= NK.keep;  
    else if (ban && !st.gate) cups *= UC_CH.reg.keep;  
    { const q = SJ.ramp(s, "ucafe"); cups *= st.pre ? (1 + q) / 2 : q; }  
    cups *= mod(s, "ucRepeat", 1);
    if (s.era.winter) cups *= 0.9;
    if (D.UC_SHELF_ON) cups *= SH.cupsMul(s, st, U, oldQ(st), quality);  
    cups *= BZ2.ucMul(s, st);  
    cups = Math.max(0, Math.round(cups * 30 * (1 + 0.07 * r.normal())));
    const shX = D.UC_SHELF_ON ? SH.sales(s, st, cups, U) : null;  
    const numF = clamp(1.03 - (s.st.num || 0) / 2000, 0.95, 1.03);  
    const theft = Math.round(cups * (0.01) * (st.night === false ? NK.theft : 1) * mod(s, "ucTheft", 1) * numF), rev = Math.round((cups - theft) * st.price) + (shX ? shX.rev : 0);
    const unit = (st.bean ? UC_BAL.unitSp : UC_BAL.unit) * pi * (U.beanUp ? 1.35 : 1) * 스크.unit * (0.85 + 0.15 * D.scaleF(U.stores.length)) * numF;
    const util = (22 + ([7, 8].includes(s.cal) ? 20 : s.cal === 6 ? 12 : [12, 1].includes(s.cal) ? 20 : s.cal === 2 ? 14 : [5, 9, 11].includes(s.cal) ? 5 : 0)) * pi   * (st.night === false ? NK.util : 1);
    let cost = Math.round(st.rent + cups * unit + util + (st.machine === "rent" ? rentalOf(st) * pi : 0) + rev * 0.025 + (U.agent ? 40 * pi : 0) + 8 * pi);
    if (shX) cost += shX.cost;  
     
    const target = 4.1 + st.clean / 300 + st.bean * 0.15 - (st.broken ? 0.2 : 0) + 스크.star + (D.UC_SHELF_ON ? SH.starBonus(s, st, U) : 0);  
    st.rating = clamp(st.rating + (target - st.rating) * 0.3 + 0.03 * r.normal(), 3.2, 4.95);
    st.buzz = Math.max(0, (st.buzz || 0) * 0.85);
    st.mAge = machAge(st) + 1; st.months++; st.ap = 0;  
     
    const breakP = breakOf(s, st, q, dX) * (D.UC_SHELF_ON ? SH.brkMul(s, st, U) : 1);    
    if (U.agent && st.broken) { st.broken = 0; notes.push(`${st.name}: 관리 대행 기사가 고장 난 머신을 고쳤다`); }  
    if (r.chance(breakP)) { const fix = st.machine === "rent" ? 0 : Math.round(r.int(30, 120) * pi); cost += fix; st.broken = 1; notes.push(`${st.name}: 커피 머신 고장${fix ? `, 수리비 ${won(fix)}` : "(렌탈이라 수리는 무료, 대신 며칠 멈춤)"}`); }
    else if (st.night !== false && st.months >= 3 && scenes.length === n0 && s.t - (U.nightT ?? -99) >= nightGap(U) && r.chance(NK.p24) && !PLAY.wounded(s, "ucafe")) { U.nightT = s.t; scenes.push(nightScene(s, r, st)); }  
    else if (r.chance(0.06)) scenes.push(ucEvent(s, r, st, rev));
    if (스크 === UC_F30.stock.bulk && [6, 7, 8].includes(s.cal) && r.chance(스크.damp)) { st.rating = clamp(st.rating - 0.03, 3.2, 4.95); notes.push(`${st.name}: 쟁여 둔 원두가 습기를 먹었다. "오늘 커피 왜 이래요" 별점 −0.03`); }
     
    if (ban && !st.gate && r.chance(UC_CH.reg.fineP)) { const f = Math.round(r.int(UC_CH.reg.fine[0], UC_CH.reg.fine[1]) * pi); cost += f; notes.push(`${st.name}: 무인 매장 점검에서 걸렸다. 출입 인증기가 없어 과태료 ${won(f)}`); }
    if (st.mAge >= UC_CH.age.swap && (st.swapAsk == null || s.t - st.swapAsk >= UC_CH.age.again)) { st.swapAsk = s.t; scenes.push(swapScene(s, st)); }
    if (st.rentAsk) leaseApply(s, st, st.rentAsk.up);  
    if (!UC_CH.lease.off && st.months % UC_CH.lease.every === 0) { const LS = UC_CH.lease, hot = avg(st) >= LS.hotAvg * pi, rg = hot ? LS.hot : LS.up, up = Math.round(r.range(rg[0], rg[1]) * 1000) / 1000; st.rentAsk = { up, t: s.t }; scenes.push(leaseScene(s, st, up, hot)); }
    st.last = { cups, theft, rev, cost, q, ...(shX ? { sn: shX.sn, ws: shX.ws } : {}) };  
    { const o3 = D.UCPRE_ON ? PRE.open3(s, st) : ""; if (o3) notes.push(`${st.name}: ${o3}`); }  
    st.hist.push(rev - cost); if (st.hist.length > 24) st.hist.shift();
    if (D.UC_SHELF_ON) SH.post(s, st, U, notes);  
    st.cum += rev - cost; st.cupsT += cups; if (!st.bestM || rev > st.bestM.v) st.bestM = { t: s.t, v: rev }; if (!st.worstM || rev < st.worstM.v) st.worstM = { t: s.t, v: rev };  
    if (st.months >= 12) st.peak = Math.max(st.peak || 0, avg12(st));  
    if (!st.moveAsk && moveDue(st) && scenes.length - n0 < 2) { st.moveAsk = s.t; scenes.push(moveScene(s, st)); }
    s.cash += rev - cost; addMoney(s, "inc", "무인카페 매출", rev); addMoney(s, "exp", "무인카페 비용", cost); total += rev - cost;
  }
   
   
  const CR = UC_CH.crowd, late = s.t >= CR.t;
  for (const st of U.stores) {
    if (rivalN(st) >= CR.max || !r.chance(crowdP(st))) continue;
    st.rivalN = rivalN(st) + 1; st.comp++; if (D.UC_SHELF_ON) SH.copy(s, st, notes);  
    if ((st.chain || 0) < UC_F30.chain.max) { st.chain = (st.chain || 0) + 1; scenes.push(chainScene(s, st)); } else notes.push(`${st.name} 옆 건물에 무인카페가 또 문을 열었다(주변 경쟁 ${st.comp}곳). 손님이 나뉜다${UC_PRICE.on ? `. 값을 견주는 손님이 늘었다(값 민감도 ${elLabel(priceEl(st, U))})` : ""}`);
  }
  if (U.stores.length && late && CH.crowdT == null) { CH.crowdT = s.t; scenes.push(crowdScene(s, U.stores[0])); }
  const RG = UC_CH.reg;
  if (U.stores.length && CH.regT == null && CH.warnT == null && s.t >= RG.t - RG.warn && s.t < RG.t) { CH.warnT = s.t; notes.push(`뉴스: 무인 매장 관리 기준이 ${RG.t - s.t}달 뒤부터 바뀐다. 밤에 청소년이 드나드는 것을 막는 출입 인증기와 위생 점검이 의무가 된다`); }
  if (U.stores.length && CH.regT == null && s.t >= RG.t) { CH.regT = s.t; scenes.push(regScene(s)); }
  hoursAsk(s, scenes, n0);
  if (U.stores.length && !U.beanUp && r.chance(0.015)) { U.beanUp = 6; notes.push("국제 원두값 급등! 6개월 동안 원두·우유 원가 +35%"); }
  if (D.UC_SHELF_ON) SH.monthEnd(s);  
  BZ2.ucMonth(s, r, notes, scenes, n0);  
  if (U.stores.length) GU.month(s, "ucafe", notes, scenes, Math.max(0, ...U.stores.map((x) => x.months || 0)));  
  U.hist.push(Math.round(total)); if (U.hist.length > 24) U.hist.shift();
  return total;
}
 
 
 
export const UC_EVX = { on: !envOff("UCEV") };
function ucEvList(s, st, rev) {
  const pi = SYN.pi(s), hot = [5, 6, 7].includes(s.cal)  , shut = st.night === false, nm = st.name;
  return {
    theft: [
      { t: "먹튀 영상", x: `${nm} CCTV에 결제 안 하고 음료만 들고 가는 학생 셋이 찍혔다. 이번 달만 다섯 번째.`, c: [{ t: "가게에 경고문과 영상 캡처를 붙인다", eff: { mental: -2 }, text: "먹튀가 줄었다. 대신 동네 맘카페에 '무서운 카페' 글이 올라왔다." }, { t: "경찰에 신고한다", eff: { mental: -4 }, text: "부모님이 찾아와 사과하고 음료값을 냈다." }] },
      { t: "한 컵으로 세 잔", x: `${nm} CCTV. 손님 한 명이 아메리카노 한 잔을 결제하고, 같은 컵을 들고 머신 앞에 세 번 섰다. 결제 한 번에 추출이 몇 번이고 되는 설정이었다.`, c: [{ t: "머신에 '결제 한 번에 한 잔' 잠금을 건다", eff: { cash: -Math.round(5 * pi) }, text: "설정 한 줄 바꾸는 데 기사 출장비가 들었다. 다음 날부터 정산이 맞는다." }, { t: "다음에 오면 직접 말한다", check: { stat: "talk", dc: 45 }, ok: { text: "\"아, 되는 줄 알았어요.\" 머쓱하게 웃고 두 잔 값을 더 냈다.", eff: { mental: 2 } }, ng: { text: "그 손님은 그 뒤로 새벽에만 온다. 화면으로만 본다.", eff: { mental: -4 } } }] },
      { t: "일찍 뽑힌 카드", x: `${nm} 정산이 사흘째 몇천 원씩 빈다. CCTV를 돌려 보니 결제 화면에서 카드를 일찍 뽑고 음료만 들고 가는 손님이 여럿이다. 일부러인지 실수인지 화면만으로는 모른다.`, c: [{ t: "키오스크에 '결제 완료 소리가 난 뒤에 카드를 빼 주세요'를 크게 붙인다", eff: { mental: -1 }, text: "실수였던 손님은 줄었다. 일부러였던 손님은 여전하다." }, { t: "결제가 끝나야 추출되게 순서를 바꾼다", eff: { cash: -Math.round(8 * pi), mental: 1 }, text: "업체에 설정비를 냈다. 줄은 조금 느려졌지만 정산이 맞기 시작했다." }] },
    ],
    teen: [
      { t: "10대 아지트", x: `밤마다 ${nm}에 중학생들이 모여 컵라면을 먹고 간다. 쓰레기와 소음 민원.`, c: [{ t: "밤 10시 이후 출입 제한(키오스크 설정)", eff: { cash: -Math.round(rev * 0.08) }, text: "조용해졌다. 야간 매출도 같이 줄었다." }, { t: "직접 가서 웃으며 정리 부탁", check: { stat: "talk", dc: 45 }, ok: { text: "\"네 사장님!\" 단골이 됐다.", eff: { mental: 2 } }, ng: { text: "무시당했다. 다음 날 더 많이 왔다.", eff: { mental: -6 } } }] },
      { t: "테이블 붙인 생일 파티", x: `토요일 저녁 ${nm} CCTV. 중학생 열 명이 테이블을 붙이고 케이크에 초를 꽂는다. 주문은 아이스티 두 잔. 바닥에 폭죽 종이가 깔렸다.`, c: [{ t: "'여럿이 오면 한 사람 한 잔' 안내문을 붙인다", eff: { cash: -Math.round(rev * 0.05) }, text: "주말 저녁이 조용해졌다. 학생 손님도 같이 줄었다." }, { t: "가서 같이 치우고 다음엔 다 같이 시켜 달라고 한다", check: { stat: "talk", dc: 45 }, ok: { text: "\"다음엔 다 시킬게요!\" 케이크 한 조각을 받아 왔다.", eff: { mental: 3 } }, ng: { text: "치우는 건 혼자였다. 폭죽 종이가 그라인더 밑에서도 나왔다.", eff: { mental: -5, hp: -4 } } }] },
      { t: "충전 원정대", x: `학원이 끝난 밤 11시, ${nm} 콘센트마다 보조 배터리와 킥보드 충전기가 꽂혀 있다. 주인들은 음료 없이 구석 자리에서 게임 중이다.`, c: [{ t: "밤 10시부터 콘센트 전원을 타이머로 끈다", eff: { cash: -Math.round(rev * 0.04) }, text: "충전 원정대는 사라졌다. 밤에 노트북을 펴던 손님 몇도 같이 사라졌다." }, { t: "'충전은 한 잔과 함께' 문구를 재치 있게 써 붙인다", check: { stat: "talk", dc: 40 }, ok: { text: "아이들이 문구 사진을 찍어 갔다. 다음 날부터 초코라떼가 팔린다.", eff: { mental: 2 } }, ng: { text: "문구 위에 낙서가 생겼다. '사장님 글씨 귀여워요.'", eff: { mental: -4 } } }] },
    ],
    ice: [
      { t: "얼음 기계 멈춤", x: `${hot ? "35도 폭염 토요일" : "손님 많은 토요일 오후"}, ${nm} 제빙기가 멈췄다. 아이스 주문이 다 실패하고 있다.`, c: [{ t: "편의점 얼음을 사서 달려간다", eff: { hp: -10, cash: -3 }, text: "얼음 20봉지. 손이 얼었다. 매출은 지켰다." }, { t: "그냥 둔다", eff: { cash: -Math.round(rev * 0.1) }, text: "\"아이스 안 돼요\" 리뷰가 달렸다." }] },
      { t: "한 덩어리가 된 얼음", x: `${hot ? "열대야가 이어진 주말" : "손님이 몰린 일요일 낮"}, ${nm} 얼음통 안에서 얼음이 한 덩어리로 붙었다. 버튼을 눌러도 헛도는 소리만 난다.`, c: [{ t: "달려가서 얼음을 깨고 통을 비운다", eff: { hp: -8 }, text: "국자로 얼음 덩어리를 깼다. 손목이 얼얼하다. 기다리던 손님이 박수를 쳤다." }, { t: "'아이스 잠시 품절'을 원격으로 띄운다", eff: { cash: -Math.round(rev * 0.08) }, text: "따뜻한 메뉴만 팔린 오후였다. 발길을 돌리는 뒷모습이 화면에 여럿 찍혔다." }] },
      { t: "정수 필터 경고등", x: `${nm} 머신에 주황 불이 들어왔다. 정수 필터를 갈 때다. '얼음에서 수돗물 냄새가 나요' 리뷰가 하나 달렸다.`, c: [{ t: "오늘 밤에 필터를 갈러 간다", eff: { hp: -6, cash: -Math.round(6 * pi) }, text: "필터값보다 주차비가 아까웠다. 물맛이 돌아왔다." }, { t: "주말 점검 때 같이 간다", eff: { cash: -Math.round(rev * 0.06) }, text: "그사이 같은 리뷰가 둘 더 붙었다." }] },
    ],
    mom: [
      { t: "동네 맘카페 후기", x: `동네 맘카페에 "${nm} 원두 바꿨나요? 요즘 맛있어요" 글이 올라왔다.`, c: [{ t: "감사 댓글과 쿠폰을 단다", eff: { mental: 3 }, text: "원두는 그대로다. 기계 속을 한 번 박박 닦은 것뿐이다. 그 말은 빼고 고맙다고만 적었다. 밑에 답이 달렸다. '역시 원두네요.'" }] },
      { t: "아파트 단톡방 캡처", x: `지인이 캡처를 보내 줬다. 아파트 단톡방에 "${nm} ${shut ? "아침 7시면 딱 열려 있어서 출근길에 들러요" : "학원 차 기다리는 동안 앉아 있기 좋아요"}"라는 글, 밑에 엄지가 열두 개.`, c: [{ t: "매장에 손글씨 감사 메모를 붙인다", eff: { mental: 3 }, text: "며칠 뒤 메모 옆에 누가 하트를 그려 놓았다." }, { t: "단톡방에 첫 잔 쿠폰을 전해 달라고 부탁한다", eff: { mental: 1, ucs_buzz: 8 }, text: "쿠폰 스무 장이 하루 만에 다 쓰였다. 절반은 처음 보는 얼굴이었다." }] },
      { t: "키오스크 옆 쪽지", x: `${nm} 키오스크 옆에 접힌 쪽지가 끼워져 있었다. "야간 근무 끝나고 여기서 마시는 한 잔이 제 하루 끝이에요. 오래 해 주세요."`, c: [{ t: "쪽지를 키오스크 옆에 붙여 둔다", eff: { mental: 4 }, text: "며칠 뒤 그 옆에 쪽지가 하나 더 붙었다." }, { t: "답장과 쿠폰 한 장을 그 자리에 둔다", eff: { mental: 2, ucs_buzz: 8 }, text: "쿠폰은 다음 날 사라졌고, 빈자리에 사탕 하나가 놓여 있었다." }] },
    ],
  };
}
export function ucEvent(s, r, st, rev) {  
  s._ucEv = { id: st.id };
  const U = s.uc, EV = ucEvList(s, st, rev), ks = Object.keys(EV).filter((k) => !(st.night === false && k === "teen"));  
  const out = (e) => ({ kind: "event", tag: "무인카페", title: e.t, text: e.x, choices: e.c, ucsSid: st.id, ...(/폭염|열대야/.test(e.x) ? { now: true } : {})   });  
  if (!UC_EVX.on) return out(r.pick(ks.map((k) => EV[k][0])));
  const N = (U.evN = U.evN || {}), all = []; for (const k of ks) EV[k].forEach((e, i) => all.push({ k, id: k + i, e, n: N[k + i] || 0 }));
  let pool = all.filter((x) => x.k !== U.evK); if (!pool.length) pool = all;
  const lo = Math.min(...pool.map((x) => x.n)), c = r.pick(pool.filter((x) => x.n === lo));
  N[c.id] = (N[c.id] || 0) + 1; U.evK = c.k;
  return out(c.e);
}
 
export function value(s) { return s.uc.stores.reduce((a, st) => a + saleQuote(s, st).total, 0); }
export function passive(s) { if (!s.uc.agent) return 0; const h = s.uc.hist.slice(-6); return h.length ? Math.max(0, h.reduce((a, b) => a + b, 0) / h.length) : 0; }
export function todos(s) { const t = []; for (const st of s.uc.stores) { const n = needAp(s, st); if (!s.uc.agent && st.ap < n) t.push({ lv: st.ap < n * 0.5 ? 2 : 1, text: `${st.name} 점검·재고 ${Math.round(st.ap * 10) / 10}/${Math.round(n * 10) / 10}`, go: "ucafe", at: [`uc_check:${st.id}:shelf`, `uc_check:${st.id}`], pre: { ucSel: st.id } }); if (st.broken) t.push({ lv: 2, text: `${st.name} 머신 고장: 점검하면 고쳐요`, go: "ucafe", at: [`uc_check:${st.id}:mach`, `uc_check:${st.id}:shelf`, `uc_check:${st.id}`], pre: { ucSel: st.id } }); if (st.mHold && machAge(st) >= UC_CH.age.swap) t.push({ lv: 1, text: `${st.name} 기계가 낡았어요(${Math.floor(machAge(st) / 12)}년): 보드에서 교체`, go: "ucafe", at: [`[data-ucswap="${st.id}"]`, `[data-b2swap="uc:${st.id}"]`], pre: { ucSel: st.id } }); if (st.moveAsk && moveDue(st)) t.push({ lv: 1, text: `${st.name}: 옮길 때가 됐어요(${saleQuote(s, st).key > 0 ? `지금 팔면 권리금 약 ${won(saleQuote(s, st).key)}` : "적자라 권리금 없음"})`, go: "ucafe", at: [`[data-a6b2="uc:${st.id}"]`, `[data-ucclose="${st.id}"]`], pre: { ucSel: st.id } }); } return t; }

 
 
export const UC_F30 = {
  night: { keep: 0.8, util: 0.72, theft: 0.45, brk: 0.7, lock: 30, p24: 0.05 },  
  stock: {  
    small: { n: "조금씩 자주", unit: 1.07, ap: 0.5, star: 0.05, q: 0.02, desc: "늘 신선해 별점이 오르지만 자주 가야 해요(점검 +0.5)" },
    mid: { n: "보통", unit: 1, ap: 0, star: 0, q: 0, desc: "2주에 한 번 채워요" },
    bulk: { n: "한 번에 많이", unit: 0.88, ap: -0.5, star: -0.12, q: -0.05, damp: 0.25, desc: "원가가 싸고 덜 가도 되지만 맛이 떨어져요(여름엔 습기)" },
  },
  chain: { p: 0.02, max: 2, ref: 0.08, spHalf: 0.5, cut: 0.03, buzz: 15, hid: 0.1 },  
};
export const stockOf = (s) => UC_F30.stock[s.uc?.stock || "mid"] || UC_F30.stock.mid;
export const chainRef = (st, U) => 1 - UC_F30.chain.ref * (st.chain || 0) * (st.bean ? UC_F30.chain.spHalf : 1) * (U?.hidOn ? UC_F30.chain.hid : 1);
export function setStock(s, k, force) { if (!UC_F30.stock[k]) return { ok: false }; if (!force && !stgOpen(s, "ops")) return { ok: false, msg: STG_LOCK }; s.uc.stock = k; return { ok: true, msg: `원두 재고: ${UC_F30.stock[k].n}` }; }
export function setNight(s, id, open24, force) {  
  const st = s.uc.stores.find((x) => x.id === id); if (!st) return { ok: false };
  if (!force && !stgOpen(s, "ops")) return { ok: false, msg: STG_LOCK };
  if (!open24 && !st.lock) { const c = Math.round(UC_F30.night.lock * SYN.pi(s)); s.cash -= c; addMoney(s, "exp", "무인카페 비용", c); st.lock = true; st.night = false; return { ok: true, msg: `${st.name}: 밤 12시~아침 7시 닫기 · 자동문 잠금 설치 ${won(c)}` }; }
  st.night = open24 ? true : false; return { ok: true, msg: `${st.name}: ${open24 ? "24시간 영업" : "밤엔 닫기"}` };
}
function hoursAsk(s, scenes, n0) {
  const U = s.uc; if (U.hoursAsk || scenes.length > n0) return;
  if (!stgOpen(s, "ops")) return;  
  const st = U.stores.find((x) => x.months >= 2 && x.night === undefined); if (!st) return;
  U.hoursAsk = s.t; scenes.push(hoursScene(s, st));
}
function hoursScene(s, st) {
  const K = UC_F30.night;
  return { kind: "event", tag: "무인카페", title: "밤에도 열어 둘까", onChoose: "uc_hours", f30: { id: st.id },
    text: `새벽 2시, ${st.name} CCTV 알림. 손님 한 명이 아메리카노를 뽑아 간다. 밤 손님은 매출의 ${Math.round((1 - K.keep) * 100)}%쯤. 대신 전기세, 10대 아지트, 새벽 사고도 같이 온다.`,
    choices: [
      { t: "24시간 연다 (매출 그대로, 새벽 사고 위험)", eff: {}, text: "불 켜진 무인카페는 동네의 등대다. 가끔은 해적도 온다." },
      { t: `밤 12시~아침 7시는 닫는다 (매출 −${Math.round((1 - K.keep) * 100)}%, 전기·먹튀·고장 ↓, 자동문 ${won(Math.round(K.lock * SYN.pi(s)))})`, eff: {}, text: "자동문 잠금을 달았다. 새벽 알림이 조용해졌다." },
    ] };
}
 
 
export const UC_NIGHT2 = { on: !envOff("UCNIGHT"), after: 6, gap: 12 };  
export const nightGap = (U) => (UC_NIGHT2.on && Object.values(U?.nightN || {}).reduce((a, b) => a + b, 0) >= UC_NIGHT2.after ? UC_NIGHT2.gap : 3);
function nightList(s, nm) {
  const morn = "{co:출근 전 6시에 들러|아침 6시에 들러}";  
  return [
    { t: "새벽 3시의 취객", m: 1, x: `새벽 3시, ${nm} CCTV. 취객이 테이블에 엎드려 잠들었다. 바닥엔 쏟은 커피.`, c0: "경찰·보안 업체에 맡기고 아침에 치운다", r0: `${morn} 바닥을 닦았다.` },
    { t: "새벽의 컵라면 국물", m: 1, x: `새벽 2시, ${nm}에 10대 여섯 명. 컵라면 국물이 키오스크 앞까지 흘렀다.`, c0: "보안 업체에 순찰을 맡기고 아침에 치운다", r0: `${morn} 국물 자국을 닦았다. 키오스크 틈에서 젓가락이 나왔다.` },
    { t: "새벽 4시, 화면 깨짐", m: 4, x: `새벽 4시, ${nm} 문자 알림. "키오스크 화면 깨짐 감지."`, c0: "보안 업체를 부르고 아침에 수리 기사를 잡는다", r0: `${morn} 깨진 화면에 테이프를 붙였다. 수리 기사는 오후에 왔다.` },
    { t: "새벽의 길고양이", m: 1, x: `새벽 4시, ${nm} 자동문이 열린 틈으로 길고양이가 들어왔다. CCTV 속 고양이가 시럽 펌프 옆에서 식빵을 굽고 있다. 진열대 컵 몇 개가 바닥에 떨어졌다.`, c0: "아침에 들러 치우고 컵을 새로 채운다", r0: `${morn} 컵을 다시 채웠다. 고양이 털이 의자에 남아 있었다.` },
    { t: "새벽 2시, 골목 정전", m: 2, x: `새벽 2시, ${nm} 알림이 한꺼번에 울렸다. "전원 끊김 · 제빙기 정지 · 냉장고 온도 상승." 골목 전체가 정전이다. 우유가 걱정이다.`, c0: "보안 업체에 전원 확인을 맡기고 아침에 우유를 바꾼다", r0: `${morn} 미지근해진 우유를 다 버리고 새로 채웠다.` },
    { t: "첫차 기다리던 손님", m: 2, x: `새벽 5시, ${nm}. 첫차를 기다리던 손님이 키오스크에 카드를 꽂은 채 잠들었다. 뒤에 선 손님이 결제가 안 된다며 고객센터 번호로 전화를 걸어왔다.`, c0: "원격으로 키오스크를 다시 켜고 아침에 정리한다", r0: `${morn} 잊고 간 카드를 계산대 서랍에 넣고 메모를 붙였다.` },
  ];
}
 
const NIGHT_TAIL = ["24시간 매장의 밤은 내 몫이다.", "전화를 받을 사람은 나뿐이다.", "꿈인가 하고 다시 봤다. 아니다.", "매장은 안 자고 나는 자다 깼다.", "이 시간에 전화할 데를 세어 보니 한 손이 남는다.", "나는 침대에서 바지를 집어 들고 잠깐 앉아 있었다."];
const nightTail = (U) => NIGHT_TAIL[Math.max(0, Object.values(U?.nightN || {}).reduce((a, b) => a + b, 0) - 1) % NIGHT_TAIL.length];
const NIGHT_STAR = (m) => (m >= 3 ? 0.08 : 0.04);  
function nightScene(s, r, st) {
  const k = r.int(0, 2), c = Math.round(5 * SYN.pi(s)), U = s.uc, L = nightList(s, st.name);
  let v = k;  
  if (UC_NIGHT2.on) { const N = (U.nightN = U.nightN || {}), lo = Math.min(...L.map((_, i) => N[i] || 0)), pool = L.map((_, i) => i).filter((i) => (N[i] || 0) === lo); v = pool[k % pool.length]; N[v] = (N[v] || 0) + 1; }
  const e = L[v], cost = Math.round(c * e.m), Q = D.PRICE_ON && UC_NIGHT2.on ? PRICE?.ucafe?.night?.[v] : null;  
  if (Q?.t === e.t) return { kind: "event", tag: "무인카페", title: e.t, onChoose: "uc_night", f30: { id: st.id, c: cost, k: Q.c.map((x) => x.k) }, text: `${e.x} ${nightTail(U)}`,
    choices: Q.c.map((x) => ({ t: x.t, sub: `${x.s} (${x.k === "돈" ? `돈 −${won(cost)}` : x.k === "잠" ? "스태미너 −10 · 별점 +0.03" : `별점 −${NIGHT_STAR(e.m).toFixed(2)} · 입소문 −4`})`, eff: {}, text: x.r })) };
  return { kind: "event", tag: "무인카페", title: UC_NIGHT2.on ? e.t : "새벽의 무인카페", onChoose: "uc_night", f30: { id: st.id, c: cost },
    text: `${e.x} ${nightTail(U)}`,
    choices: [
      { t: `${UC_NIGHT2.on ? e.c0 : "경찰·보안 업체에 맡기고 아침에 치운다"} (${won(cost)})`, eff: {}, text: UC_NIGHT2.on ? e.r0 : "{co:출근 전 6시에 들러|아침 6시에 들러} 바닥을 닦았다." },
      { t: "지금 바로 달려간다 (스태미너 −10, 별점 +)", eff: {}, text: "새벽 택시. 매장을 정리하고 해 뜨는 걸 보며 {co:출근했다|집에 왔다}." },
      { t: "이참에 밤엔 닫는다", eff: {}, text: "자동문 잠금 견적을 받았다." },
    ] };
}
function chainScene(s, st) {
  const K = UC_F30.chain, p = Math.round(st.price * 10000), np = Math.round(Math.max(0.1, st.price - K.cut) * 10000), two = (st.chain || 0) >= 2;  
  return { kind: "event", tag: "무인카페", title: two ? "저가 커피 체인이 하나 더 생겼다" : "옆에 저가 커피 체인이 생겼다", onChoose: "uc_chain", f30: { id: st.id },
    text: two ? `${st.name} 건너편에 저가 커피 체인이 하나 더 문을 열었다. 먼저 온 집에서 몇 걸음 옆이다. 여기도 아메리카노 1,500원인데 개업 떡까지 돌린다. 먼저 온 집 알바가 문 앞에 나와서 그 떡을 먹고 있다.${UC_PRICE.on ? " 손님들은 이제 세 집 값을 견준다." : ""} 내 매장은 ${p.toLocaleString()}원.${st.bean ? " 그래도 스페셜티 원두라 덜 흔들린다." : ""}`
      : `${st.name} 건너편에 저가 커피 체인이 문을 열었다. 아메리카노 1,500원, 알바가 웃으며 내려 준다. 동네 사람들 머릿속 '한 잔 값'이 무너진다.${UC_PRICE.on ? " 손님들이 값을 견주기 시작한다." : ""} 내 매장은 ${p.toLocaleString()}원.${st.bean ? " 그래도 스페셜티 원두라 덜 흔들린다." : ""}`,
    choices: [
      { t: `가격을 내린다 (${p.toLocaleString()}원 → ${np.toLocaleString()}원)`, eff: {}, text: two ? "가격표를 또 뽑았다. 건너편 두 집도 그날 저녁에 새로 뽑았다. 남는 돈이 더 얇아졌다." : "가격표를 새로 뽑았다. 마진이 얇아졌다." },
      { t: `품질로 버틴다 (스페셜티 원두 + 맛 홍보, 입소문 +${K.buzz})`, eff: {}, text: two ? "원두 봉지에 볶은 날짜를 크게 적어 붙였다. 떡을 들고 온 손님이 그걸 찍어 갔다." : "\"여기 원두가 더 고소해요.\" 맘카페 댓글이 하나 달렸다." },
      { t: "다른 동네로 옮긴다 (양도하고 새 자리 찾기)", eff: {}, text: two ? "건너편에 간판이 둘이다. 떡 하나 얻어먹고 짐을 쌌다." : "이 골목은 체인 차지다. 짐을 쌌다." },
    ] };
}
export function f30Scene(s, r, what) {  
  const st = s.uc.stores[0]; if (!st) return null;
  return what === "hours" ? hoursScene(s, st) : what === "night" ? nightScene(s, r, st) : what === "swap" ? swapScene(s, st) : (st.chain = (st.chain || 0) + 1, chainScene(s, st));
}
const ucStore = (s, sc) => s.uc.stores.find((x) => x.id === sc?.f30?.id);
 
export const UC_CHOOSE = {
  uc_bzoffer: (s, r, i, ok, sc) => BZ2.CHOOSE.uc_bzoffer(s, r, i, ok, sc),  
  uc_hours(s, r, i, ok, sc) { const st = ucStore(s, sc); if (!st) return []; stgOpenBy(s, "ops"); if (i === 1) return [setNight(s, st.id, false, true).msg, "보드 '영업 방식'에서 매장마다 바꿀 수 있어요"]; st.night = true; return [`${st.name}: 24시간 영업`]; },
  uc_night(s, r, i, ok, sc) {
    const st = ucStore(s, sc), o = sc?.f30; if (!st || !o) return [];
    if (o.k) { const k = o.k[i], m = o.c / Math.max(1, Math.round(5 * SYN.pi(s))); if (k === "돈") { s.cash -= o.c; addMoney(s, "exp", "무인카페 비용", o.c); return [`돈 −${won(o.c)}`]; } if (k === "잠") { st.rating = clamp(st.rating + 0.03, 3.2, 4.95); return [...applyEffLite(s, { hp: -10 }), `${st.name} 별점 +0.03`]; } const d = NIGHT_STAR(m); st.rating = clamp(st.rating - d, 3.2, 4.95); st.buzz = Math.max(0, (st.buzz || 0) - 4); return [`${st.name} 별점 −${d.toFixed(2)}`, "입소문 −4"]; }
    if (i === 0) { s.cash -= o.c; addMoney(s, "exp", "무인카페 비용", o.c); return [`정리·수리 −${won(o.c)}`, ...applyEffLite(s, { mental: -3 })]; }
    if (i === 1) { st.rating = clamp(st.rating + 0.03, 3.2, 4.95); return [...applyEffLite(s, { hp: -10 }), `${st.name} 별점 +0.03`]; }
    stgOpenBy(s, "ops"); return [setNight(s, st.id, false, true).msg];  
  },
  uc_chain(s, r, i, ok, sc) {
    const st = ucStore(s, sc), K = UC_F30.chain; if (!st) return [];
    if (i === 0) { st.price = clamp(Math.round((st.price - K.cut) * 100) / 100, 0.1, 0.45); return [`${st.name} 한 잔 ${Math.round(st.price * 10000).toLocaleString()}원`]; }
    if (i === 1) { const was = st.bean; st.bean = 1; stgOpenBy(s, "bean"); st.buzz = Math.min(100, (st.buzz || 0) + K.buzz); return [was ? "이미 스페셜티: 맛 홍보만" : "스페셜티 원두로 바꿈(원가 ↑, 체인 영향 절반)", `입소문 +${K.buzz}`]; }
    const ak = st.ak, res = close(s, st.id), next = Object.keys(D.UC_AREAS).filter((k) => k !== ak); const nk = next[(s.t + st.size) % next.length]; search(s, r, nk);
    return [res.msg || "양도", `${D.UC_AREAS[nk].n} 매물 3곳을 받아 뒀어요(보드 '새 매장 낼 자리')`];
  },
};
Object.assign(UC_CHOOSE, {
  uc_lease(s, r, i, ok, sc) { const st = ucStore(s, sc); if (!st || !st.rentAsk) return []; const half = i === 1 && ok; return [leaseApply(s, st, half ? sc.f30.up / 2 : sc.f30.up), half ? "협상 성공: 인상 폭 절반" : i === 1 ? "협상 실패: 부른 대로" : "다음 재계약은 2년 뒤"]; },
  uc_swap(s, r, i, ok, sc) { const st = ucStore(s, sc); if (!st) return []; if (i === 0 || (i === 2 && st.machine === "buy")) { const R0 = swapMachine(s, st.id, i === 2 ? "rent" : undefined); if (!R0.ok) s._sceneText = "카탈로그를 펴 놓고 통장을 봤다. 모자란다. 이번엔 그대로 쓰기로 했다."; return [R0.msg]; }   st.mHold = true; return [`${st.name}: 기계를 그대로 쓴다. 해마다 고장이 늘고 맛이 떨어진다`, "보드 매장 카드에서 언제든 바꿀 수 있어요"]; },
  uc_move(s, r, i, ok, sc) { const st = ucStore(s, sc); if (!st) return []; if (i === 1) return [close(s, st.id).msg, `${D.UC_AREAS[st.ak].n}에는 ${UC_CH.sale.block}달 동안 다시 못 열어요. 다른 상권에서 자리를 찾아보세요`]; return [];   },
  uc_reg(s, r, i) { if (i === 0) return s.uc.stores.map((st) => buyGate(s, st.id).msg); for (const st of s.uc.stores) st.gate = false; return ["출입 인증기 없이 간다: 다음 달부터 밤 영업 금지(잔 수 −20%)", "보드 매장 카드에서 언제든 설치할 수 있어요"]; },
});
 
const pc1 = (x) => Math.round(x * 1000) / 10;
export const leaseTxt = () => UC_CH.lease.off ? `보통 +${pc1(SP.SPACE_RENT)}%, 건물주가 반기면 +${pc1(SP.SPACE_RENT_GOOD)}%`   : `보통 +${pc1(UC_CH.lease.up[0])}~${pc1(UC_CH.lease.up[1])}%, 장사가 잘되면 +${pc1(UC_CH.lease.hot[0])}~${pc1(UC_CH.lease.hot[1])}%`;
export const avg6 = (st) => avg(st);
export const avg12 = (st) => { const h = st.hist.slice(-12); return h.length ? h.reduce((a, b) => a + b, 0) / h.length : 0; };
export const trend = (st) => (st.peak > 0 && st.months >= 12 ? avg12(st) / st.peak - 1 : 0);  
export const moveDue = (st) => st.months >= UC_CH.move.at || (st.months >= UC_CH.move.minM && trend(st) <= -UC_CH.move.drop);
export const leftWait = (s, ak) => { const t = s.uc?.left?.[ak]; return t == null ? 0 : Math.max(0, UC_CH.sale.block - (s.t - t)); };  
 
 
export const UC_UND = { key: 0.04 };
export const undSee = (s) => UND.at(s, "ucafe", UND.TH.숙련);
 
const cupsAt = (s, l) => { const A = D.UC_AREAS[l.ak]; return UC_BAL.cups * D.sideK("ucafe") * weekendF(A) * l.traffic * 0.85 * (1 - 0.06 * l.comp) * 30 * (UC_PRICE.on ? Math.pow(0.2 * SYN.pi(s) / startPrice(s, l.ak), UC_PRICE.el[l.ak] ?? UC_PRICE.def) : 1) * (D.UC_SHELF_ON ? 0.92 : 1); };  
PRE.use({ contract: (s, id) => contract(s, id, { machine: "rent" }), quote: (s, L) => quote(s, L, { machine: "rent" }), room: (s) => creditRoom(s) * 0.4 + 1200, pi: (s) => SYN.pi(s), listing: (s, k) => { const ak = ["apt", "academy", "newtown"][Math.floor(PRE.hpre(s) * 3)], A = D.UC_AREAS[ak], pi = SYN.pi(s), rent = Math.round(((A.rent[0] + A.rent[1]) / 2) * pi / 5) * 5, L = { id: "C" + (++s.uc.seq), t: s.t, ak, size: 9, traffic: +A.traffic.toFixed(2), rent, dep: Math.round(rent * 11 / 100) * 100, key: Math.round(900 * pi * k / 50) * 50, comp: A.comp, pre: 1 }; return L; } });
export function undSurvey(s, l) {
  if (!l || !undSee(s)) return null;
  const A = D.UC_AREAS[l.ak]; if (!A) return null;
  const cups = UC_BAL.cups * D.sideK("ucafe") * weekendF(A) * l.traffic * 0.85 * (1 - 0.06 * l.comp) * 30 * (UC_PRICE.on ? Math.pow(0.2 * SYN.pi(s) / startPrice(s, l.ak), UC_PRICE.el[l.ak] ?? UC_PRICE.def) : 1);  
  return { traffic: l.traffic, vs: Math.round((l.traffic / A.traffic - 1) * 100), cups: Math.round(cups / 10) * 10 };
}
export function saleQuote(s, st) {
  const S = UC_CH.sale, a = avg(st), yrs = machAge(st) / 12, yrsK = (st.fxT != null && s.t - st.fxT < 6 ? Math.max(machAge(st), st.fxA0 || 0) : machAge(st)) / 12;  
  const mo = Math.max(S.min, S.mo - S.perRival * rivalN(st) - S.perAge * Math.max(0, Math.floor(yrsK) - S.ageFree)) * (st.months >= 6 ? 1 : S.young);
  const key0 = a > 0 ? Math.round(a * mo) : -Math.round(S.clear * st.size * SYN.pi(s)), und = key0 > 0 && UND.at(s, "ucafe", UND.TH.장인) ? Math.round(key0 * UC_UND.key) : 0, key = key0 + und;  
  const mach = st.machine === "buy" ? Math.round(S.mach * Math.max(0.2, 1 - yrs / S.machLife)) : 0;
  return { dep: st.dep, mach, key, mo: Math.round(mo * 10) / 10, avg: Math.round(a), total: Math.max(0, st.dep + mach + key), ...(und ? { und } : {}) };
}
export const crowdP = (st) => Math.min(UC_CH.crowd.pMax, (UC_CH.crowd.p0 + UC_CH.crowd.up * Math.floor((st?.months || 0) / 12)) * KC);  
const MOVE_R = {
  stay: ["장부를 덮었다. 권리금은 장사가 될 때 받는 돈이라는 말이 머리에 남았다.", "부동산 명함을 서랍에 넣었다. 서랍에 명함이 벌써 세 장이다.", "한 잔 뽑아서 창가에 앉아 마셨다. 이 맛이면 조금 더 있어도 되겠다.", "매물 글을 다 써 놓고 안 올렸다. 매장 사진이 너무 잘 나왔다."],
  sell: ["인수자가 기계 앞에서 사진을 찍었다. 열쇠를 넘기고 옆 동네 부동산에 전화를 걸었다.", "인수자가 의자마다 한 번씩 앉아 봤다. 열쇠를 넘기고 나오다가 버릇대로 문손잡이를 닦았다.", "열쇠를 봉투에 넣어 넘겼다. 휴대폰에서 이 매장 알림을 껐다. 화면이 허전해서 한참 봤다.", "인수자가 기계 청소법을 물었다. 40분을 설명했다. 다 받아 적더니 그냥 전화하겠단다."],
};
 
const MOVE_X = {
  head: [(n, y) => `${n}, ${y}년 차.`, (n, y) => `${n} 맞은편에 서서 한 시간을 세어 봤다. ${y}년 차인데 들어온 사람보다 지나간 사람이 많다.`, (n, y) => `부동산 사장님이 ${n}에 들러 커피도 안 뽑고 천장부터 의자까지 훑어본다. ${y}년 차라고 하니 고개를 두 번 끄덕인다.`, (n, y) => `지도를 펴고 ${n}에 동그라미를 쳤다. ${y}년 차 자리다. 펜이 자꾸 옆 동네로 간다.`],
  near: [(r, c) => (c > r ? `문을 연 뒤로 옆에 ${r}곳이 더 생겨 지금은 주변 경쟁이 ${c}곳이다.` : `문을 연 뒤로 옆에 ${r}곳이 생겼다.`), (r, c) => `처음에는 없던 간판이 ${r}개 보인다.${c > r ? ` 원래 있던 데까지 ${c}곳이 손님을 나눈다.` : ""}`, (r, c) => `옆에 새로 연 데가 ${r}곳${c > r ? `, 다 합쳐 ${c}곳` : ""}이라는 것도 벌써 안다.`, (r, c) => `그 둘레에 새로 생긴 커피집을 찍으니 점이 ${r}개다.${c > r ? ` 전부터 있던 데까지 찍으면 ${c}개다.` : ""}`],
  rent: [["월세는 곧 다시 정해야 하고", "월세 도장을 또 찍을 날이 다가오고", "월세를 다시 정할 때가 된 것도 알고", "재계약 날도 멀지 않고"], ["월세는 재계약 때 한 번 올랐고", "월세는 벌써 한 번 올랐고", "월세가 한 번 오른 것도 알고", "월세는 도장 한 번에 올랐고"], ["월세는 재계약 때마다 올랐고", "월세는 도장을 찍을 때마다 올랐고", "월세가 재계약마다 오른 것도 알고", "월세는 건물주를 만날 때마다 올랐고"]],
  mach: [["기계만 아직 새것 같다", "안에서 기계만 혼자 반짝인다", "기계가 새것이라는 말에만 눈이 커진다", "기계만 아직 어디 내놔도 새것이다"], ["기계 소리도 예전 같지 않다", "기계는 한 잔 뽑을 때마다 한숨을 쉰다", "기계 옆구리의 테이프까지 세고 있다", "기계는 커피보다 소리를 먼저 낸다"]],
  inc: [(p) => `1년 평균 이익은 제일 좋던 때보다 ${p}% 줄었다.`, (p) => `장부도 폈다. 1년 평균 이익이 제일 좋던 때보다 ${p}% 빠졌다.`, (p) => `내 쪽에서만 아는 숫자가 하나 있다. 1년 평균 이익이 제일 좋던 때보다 ${p}% 적다.`, (p) => `제일 좋던 때와 견주면 1년 평균 이익에서 ${p}%가 없어졌다.`],
  end: [(k) => `옆 동네에는 새 상가가 올라가고 있다. ${k ? `장사가 되는 지금 넘기면 권리금을 받는다(지금 약 ${k}). 늦을수록 헐값이 된다.` : "이미 적자라 권리금은 못 받는다. 더 끌면 손해만 쌓인다."}`, (k) => `길을 건너오는 동안에도 셋이 지나갔다. ${k ? `지금 넘기면 권리금은 약 ${k}. 한 해 미룰 때마다 깎인다.` : "적자라서 권리금은 없다. 문을 열어 둘수록 내 돈이 든다."}`, (k) => (k ? `나가면서 명함 뒤에 권리금을 적어 준다. 약 ${k}. 그 밑에 '올해 안'이라고 쓰고 밑줄을 그었다. 옆 동네 새 상가 이야기는 덤이다.` : "나가면서 명함을 주는데 권리금 칸이 비었다. 적자인 데는 받을 게 없단다. 더 끌면 손해라는 말은 두 번 했다."), (k) => `옆 동네에는 새 상가가 올라가는 중이다. ${k ? `이 자리를 지금 넘기면 권리금이 약 ${k}, 늦게 넘기면 그보다 적다.` : "이 자리는 이미 적자라 권리금 없이 나가야 하고, 늦으면 더 물어야 한다."}`],
};
function moveScene(s, st) {
  const q = saleQuote(s, st), y = Math.floor(st.months / 12) + 1, tr = Math.round(trend(st) * 100), rn = rivalN(st), v = Math.max(0, s.uc.stores.filter((x) => x.moveAsk).length - (st.moveAsk ? 1 : 0) + (s.uc.moves || 0)) % 4;  
   
  const ln = Math.floor(st.months / 24) - (st.rentWait ? 1 : 0), rent = MOVE_X.rent[ln >= 2 ? 2 : ln === 1 ? 1 : 0][v];
  const near = rn > 0 ? MOVE_X.near[v](rn, st.comp) : st.comp > 0 ? `옆 가게는 그대로 ${st.comp}곳인데 지나다니는 사람이 달라졌다.` : "옆에 견줄 가게는 아직 없는데 지나다니는 사람이 달라졌다.";
  const inc = tr <= -10 ? ` ${MOVE_X.inc[v](-tr)}` : tr < 0 ? ` 1년 평균 이익은 제일 좋던 때보다 ${-tr}% 줄었다. 아직은 나만 아는 숫자다.` : " 1년 평균 이익은 아직 안 줄었다.";
  return { kind: "event", tag: "무인카페", title: tr <= -10 ? "이 자리는 단물이 빠졌다" : "이 자리, 언제까지 할까", onChoose: "uc_move", f30: { id: st.id }, best: [],
    text: `${MOVE_X.head[v](st.name, y)} ${near} ${rent}, ${MOVE_X.mach[machAge(st) >= 36 ? 1 : 0][v]}.${inc} ${MOVE_X.end[v](q.key > 0 ? won(q.key) : "")}`,
    choices: [
      { t: "조금 더 지켜본다", sub: "지금 팔면 받는 돈은 보드 매장 카드에 늘 적혀 있다", eff: {}, text: MOVE_R.stay[v] },
      { t: `지금 넘긴다 (보증금 ${won(q.dep)}${q.mach ? ` + 머신 ${won(q.mach)}` : ""} ${q.key >= 0 ? `+ 권리금 ${won(q.key)}` : `− 철거비 ${won(-q.key)}`})`, eff: {}, text: MOVE_R.sell[v] },
    ] };
}
export const rivalN = (st) => st.rivalN ?? st.chain ?? 0;  
export const machAge = (st) => st.mAge ?? st.months ?? 0;  
export const rentalOf = (st) => st.rentalFee ?? UC_BAL.rental;  
export const regOn = (s) => s.uc?.ch?.regT != null && s.t > s.uc.ch.regT;  
const ageUp = (st) => { const A = UC_CH.age, a = machAge(st); return a >= A.from ? Math.min(A.upMax, (Math.floor((a - A.from) / 12) + 1) * A.up * KA) : 0; };  
export const ageHit = (st) => ({ q: oldQ(st), up: ageUp(st) });  
const oldQ = (st) => { const A = UC_CH.age, a = machAge(st); return a >= A.swap ? Math.min(A.qMax, (Math.floor((a - A.swap) / 12) + 1) * A.qDown) : 0; };  
export function breakOf(s, st, q = 1, dX = SP.dmgX(s.uc.stores.length)) { return ((st.machine === "buy" ? 0.04 : 0.025) + ([7, 8].includes(s.cal) ? 0.03 : 0) - q * 0.02 + ageUp(st)) * (st.night === false ? UC_F30.night.brk : 1) * dX; }
function leaseApply(s, st, up) { const was = st.rent; st.rent = Math.round(st.rent * (1 + up)); st.rentAsk = null; st.leaseT = s.t; log(s, `${st.name} 월세 재계약 ${won(was)} → ${won(st.rent)}`, "work"); return `${st.name} 월세 ${won(was)} → ${won(st.rent)} (+${Math.round(up * 1000) / 10}%)`; }
export const gateCost = (s) => { const q = s.uc?.ch?.gq; return q && s.t - q.t <= 1 ? q.c : Math.round(UC_CH.reg.gate * SYN.pi(s)); };  
export function buyGate(s, id) { const st = s.uc.stores.find((x) => x.id === id); if (!st || st.gate) return { ok: false, msg: "이미 있어요" }; const c = gateCost(s); s.cash -= c; addMoney(s, "exp", "무인카페 출입 인증기", c); st.gate = true; return { ok: true, msg: `${st.name} 출입 인증기 설치(${won(c)}): 밤에도 열 수 있어요` }; }
export const swapCost = (s, st, to) => { const buy = (to || st.machine) === "buy", q = st.sq && s.t - st.sq.t <= 1 ? st.sq : null; return buy ? (q ? q.buy : Math.round(UC_CH.age.buy * SYN.pi(s))) : st.machine === "buy" ? (q ? q.inst : Math.round(UC_CH.age.inst * SYN.pi(s))) : 0; };  
 
export function swapMachine(s, id, to) {
  const st = s.uc.stores.find((x) => x.id === id), A = UC_CH.age; if (!st) return { ok: false, msg: "매장이 없어요" };
  if (machAge(st) < BZ2.ucFixFrom()) return { ok: false, msg: "아직 바꿀 때가 아니에요" };  
  const kind = to || st.machine, c = swapCost(s, st, to);
  if (c > 0 && s.cash < c) { st.mHold = true; return { ok: false, msg: `${st.name}: 기계값 ${won(c)}이 모자라 이번엔 그대로 쓴다` }; }
  if (c > 0) { s.cash -= c; addMoney(s, "exp", "무인카페 기계 교체", c); }
  if (D.BIZ2_ON) { st.fxA0 = machAge(st); st.fxT = s.t; }   st.machine = kind; if (kind === "rent") st.rentalFee = A.rental2; st.mAge = 0; st.mHold = false; st.swapAsk = null; st.broken = 0; if (D.BIZ2_ON) st.freshT = s.t + BZ2.BZ2.uc.fresh;  
  log(s, `${st.name} 커피 머신 교체(${kind === "buy" ? `구매 ${won(c)}` : `렌탈 월 ${won(Math.round(A.rental2 * SYN.pi(s)))}`})`, "work");
  return { ok: true, msg: kind === "buy" ? `${st.name} 새 기계 구매(${won(c)}): 고장률이 처음으로 돌아갔어요` : `${st.name} 새 기계로 렌탈 재계약(월 ${won(Math.round(A.rental2 * SYN.pi(s)))}): 고장률이 처음으로 돌아갔어요` };
}
 
export function chRows(s, st) {
  const A = UC_CH.age, LS = UC_CH.lease, RG = UC_CH.reg, a = machAge(st), pi = SYN.pi(s), out = [];
  { const y = Math.floor(st.months / 12), tr = Math.round(trend(st) * 100), q = saleQuote(s, st);
    out.push({ k: "이 자리", v: `${y + 1}년 차 · 이익 추세 ${st.months < 12 ? "아직 1년이 안 됐어요" : avg12(st) < 0 ? "1년 평균 적자" : tr <= -5 ? `고점보다 ${-tr}% 줄었어요` : "고점 근처"}${st.moveAsk && moveDue(st) ? " · 옮길 때가 됐어요" : ""}`, bad: tr <= -UC_CH.move.drop * 100 || (st.months >= 12 && avg12(st) < 0) });
    if (!D.BIZ2_ON) out.push({ k: "지금 팔면", v: q.key >= 0 ? `권리금 약 ${won(q.key)}(이익 ${q.mo}달 치${q.und ? ` + 협상 ${won(q.und)} · 업의 이해도 덕분` : ""}) + 보증금 ${won(q.dep)}${q.mach ? ` + 머신 ${won(q.mach)}` : ""}` : `권리금 없음 · 보증금 ${won(q.dep)}${q.mach ? ` + 머신 ${won(q.mach)}` : ""} − 철거비 ${won(-q.key)}`, bad: q.key < 0, btn: ["ucclose", "양도"] }); }
  out.push({ k: "주변 경쟁", v: `${st.comp}곳${rivalN(st) ? ` (문 연 뒤 +${rivalN(st)})` : ""} · 1곳마다 잔 수 −6% · 이번 달 또 생길 확률 ${rivalN(st) >= UC_CH.crowd.max ? 0 : Math.round(crowdP(st) * 1000) / 10}%`, bad: st.comp >= 4 });
  const bp = Math.max(0, Math.round(breakOf(s, st, 1) * 1000) / 10), old = a >= A.swap;
  if (!D.BIZ2_ON) out.push({ k: "기계", v: `${Math.floor(a / 12)}년 ${a % 12}달 · 고장 달 ${bp}%${old ? ` · 낡아서 맛 −${Math.round(oldQ(st) * 100)}%` : a >= A.from ? " · 해마다 고장 +" : ""}${st.machine === "rent" ? ` · 렌탈 월 ${won(Math.round(rentalOf(st) * pi))}` : ""}`, bad: old,
    btn: old ? ["ucswap", st.machine === "buy" ? `새 기계 ${won(swapCost(s, st))}` : `재계약 월 ${won(Math.round(A.rental2 * pi))}`] : null });
  out.push({ k: "월세", v: `${won(st.rent)} · 다음 재계약까지 ${LS.every - (st.months % LS.every)}달(${leaseTxt()})` });
  const left = RG.t - s.t;
  if (s.uc?.ch?.regT != null) out.push({ k: "출입 인증기", v: st.gate ? "설치함 · 밤 영업 가능" : `없음 · 밤 영업 금지(잔 수 −${Math.round((1 - RG.keep) * 100)}%), 달 ${Math.round(RG.fineP * 100)}% 과태료`, bad: !st.gate, btn: st.gate ? null : ["ucgate", `설치 ${won(gateCost(s))}`] });
  else if (left <= RG.warn && left > 0) out.push({ k: "규제 예고", v: `${left}달 뒤 출입 인증기·위생 점검 의무(매장당 ${won(gateCost(s))})` });
  return out;
}
function crowdScene(s, st) {
  return { kind: "event", tag: "무인카페", title: "옆 건물의 공사 가림막", text: `${st.name} 옆 건물 1층에 공사 가림막이 섰다. 종이 한 장이 붙어 있다. '무인카페 오픈 예정'. 기계만 들이면 되는 장사라 누구나 따라 연다. 한자리에 오래 있을수록 옆에 비슷한 가게가 더 자주 생긴다(매장마다 ${UC_CH.crowd.max}곳까지, 1곳마다 잔 수 −6%). 새로 여는 자리는 그 숫자가 0에서 다시 시작한다.`,
    choices: [{ t: "가림막 사진을 찍어 둔다", eff: {}, text: "단골을 붙잡을 방법을 적어 봤다. 청결, 원두, 가격. 셋 중 둘은 지켜야 한다." }] };
}
function leaseScene(s, st, up, hot) {
  const nr = Math.round(st.rent * (1 + up)), hr = Math.round(st.rent * (1 + up / 2)), pc = Math.round(up * 1000) / 10;
  return { kind: "event", tag: "무인카페", title: "월세 재계약", onChoose: "uc_lease", f30: { id: st.id, up }, best: [],
    text: `${st.name} 계약이 ${Math.round(st.months / 12)}년을 채웠다. 건물주가 전화했다. "${hot ? "요즘 손님 많던데요. " : ""}이번엔 ${pc}% 올려야겠어요." 월세 ${won(st.rent)} → ${won(nr)}.${hot ? " 장사가 잘되는 걸 건물주도 봤다." : ""}`,
    choices: [
      { t: `받아들인다 (월세 ${won(nr)})`, eff: {}, text: "도장을 찍었다. 고정비가 한 칸 올랐다." },
      { t: `깎아 달라고 한다 (통하면 ${won(hr)})`, check: { stat: "talk", dc: UC_CH.lease.dc }, ok: { text: "\"2년 동안 월세 한 번 안 밀렸잖아요.\" 건물주가 한숨을 쉬고 절반만 올렸다.", eff: {} }, ng: { text: "\"싫으면 빼세요. 들어올 사람 많아요.\" 부른 대로 찍었다.", eff: { mental: -3 } } },
    ] };
}
function swapScene(s, st) {
  st.sq = { t: s.t, buy: Math.round(UC_CH.age.buy * SYN.pi(s)), inst: Math.round(UC_CH.age.inst * SYN.pi(s)) };  
  const A = UC_CH.age, pi = SYN.pi(s), y = Math.floor(machAge(st) / 12), rent = st.machine === "rent", c = swapCost(s, st), again = !!st.mHold;
  const ch = rent ? [
    { t: `새 기계로 재계약한다 (월 렌탈 ${won(Math.round(rentalOf(st) * pi))} → ${won(Math.round(A.rental2 * pi))})`, eff: {}, text: "새 기계가 들어왔다. 추출 소리부터 다르다." },
    { t: "그대로 쓴다 (렌탈비 그대로, 고장 ↑ 맛 ↓)", eff: {}, text: "기사님이 고개를 저었다. \"부품이 이제 안 나와요.\"" },
  ] : [
    { t: `새 기계를 산다 (${won(c)})`, cost: c, eff: {}, text: "새 기계가 들어왔다. 추출 소리부터 다르다." },
    { t: "그대로 쓴다 (돈은 안 들지만 고장 ↑ 맛 ↓)", eff: {}, text: "기사님이 고개를 저었다. \"부품이 이제 안 나와요.\"" },
    { t: `렌탈로 바꾼다 (설치 ${won(swapCost(s, st, "rent"))}, 월 ${won(Math.round(A.rental2 * pi))})`, cost: swapCost(s, st, "rent"), eff: {}, text: "목돈 대신 매달 내기로 했다. 수리는 이제 렌탈 회사 몫이다." },
  ];
  return { kind: "event", tag: "무인카페", title: again ? "기계가 더 낡았다" : "기계를 바꿀 때", onChoose: "uc_swap", f30: { id: st.id }, best: [],
    text: `${st.name} 커피 머신이 ${y}년 됐다. 추출이 느려지고 스팀 소리가 거칠다. 점검 기사가 말했다. "이제 바꾸실 때예요." 안 바꾸면 고장은 해마다 늘고, 커피 맛은 해마다 ${Math.round(A.qDown * 100)}%씩 떨어진다.`, choices: ch };
}
function regScene(s) {
  const RG = UC_CH.reg, n = s.uc.stores.length, c = Math.round(UC_CH.reg.gate * SYN.pi(s)); if (s.uc.ch) s.uc.ch.gq = { t: s.t, c };  
  return { kind: "event", tag: "무인카페", title: "무인 매장 규제가 시작됐다", onChoose: "uc_reg", best: [],
    text: `구청에서 공문이 왔다. 무인 매장은 밤에 청소년 출입을 관리하고 위생 점검을 받아야 한다. 출입 인증기를 달면 지금처럼 24시간 열 수 있다. 안 달면 밤 영업을 못 하고(잔 수 −${Math.round((1 - RG.keep) * 100)}%), 단속에 걸리면 과태료 ${RG.fine[0]}~${RG.fine[1]}만 원이다.`,
    choices: [
      { t: `매장마다 출입 인증기를 단다 (${n}곳 × ${won(c)} = ${won(c * n)})`, eff: {}, text: "문 옆에 인증기가 붙었다. 밤 손님은 카드를 한 번 대고 들어온다." },
      { t: "안 단다 (밤 영업 금지, 가끔 과태료)", eff: {}, text: "밤 12시에 불을 끄기로 했다. 새벽 매출이 빠진다." },
    ] };
}
 
function applyEffLite(s, e) { const out = []; if (e.hp) { s.hp = clamp(s.hp + e.hp, 0, s.hpMax || 100); out.push(`스태미너 ${e.hp}`); } if (e.mental) { s.mental = clamp(s.mental + e.mental, 0, 100); out.push(`멘탈 ${e.mental}`); } return out; }
 
 
 
 
 
 
 
 
export const STG_N = ["", "셔터 올린 날", "동네 단골", "흑자 사장님", "2호점", "무인 체인 오너"];
export const STG_U = {
  2: { t: "지도 리뷰가 서른 개를 넘었다. 아침마다 같은 얼굴이 들른다. 이제 가게를 어떻게 굴릴지 정할 때다.", L: [["운영 설정", "영업 시간(24시간 · 밤엔 닫기)과 원두 재고 방식", "ops"]] },
  3: { t: "월세·렌탈료·수수료를 다 빼고도 남았다. 한 잔에 얼마가 남는지 이제 숫자로 본다.", L: [["원두 등급", "가성비와 스페셜티를 매장마다 골라요", "bean"], ["한 잔 장부", "한 잔 원가와 남는 돈, 값을 올릴 때 줄어드는 잔 수", "book"]] },
  4: { t: "매장이 둘이 됐다. 새벽 동선이 두 배로 길어졌다.", L: [["매장 탭", "매장마다 카드를 골라 봐요", "tabs"], ["관리 대행", "대행비를 내고 청소·재고를 맡겨요", "agent"]] },
  5: { t: "매장을 다 합쳐 월매출 1,000만. 이제 가게 하나가 아니라 가게들을 본다.", L: [["매장 성적표", "모든 매장의 잔 수·별점·순익과 지금까지 쌓인 기록", "deck"]] },
};
const STG_NEED = { ops: 2, bean: 3, book: 3, tabs: 4, agent: 4, deck: 5 };
const STG_LOCK = "아직 쓸 수 없는 칸이에요";
export const stgOn = () => !!D.UC_STAGE_ON;
export function stgNow(s) { const U = s.uc, X = s.sx?.ucafe; if (!U) return 1; return X?.f5 ? 5 : U.stores.length >= 2 || X?.f4 ? 4 : X?.f3 ? 3 : X?.f2 ? 2 : 1; }
export function stg(s) {
  const U = s.uc; if (!D.UC_STAGE_ON || !U) return null; const g = stgNow(s);
  if (!U.stg || U.stg.sg == null) {  
    const L = U.stores, op = {};
    if (g < 2 && (U.hoursAsk != null || L.some((x) => x.night !== undefined) || (U.stock || "mid") !== "mid")) op.ops = 1;
    if (g < 3 && L.some((x) => x.bean)) op.bean = 1;
    if (g < 4 && U.agent) op.agent = 1;
    U.stg = { sg: g, sn: g, ...(Object.keys(op).length ? { op } : {}) };
  } else if (g > U.stg.sg) U.stg.sg = g;
  return U.stg;
}
export const stageOf = (s) => { const T = stg(s); return T ? T.sg : 9; };  
export function stgOpen(s, k) { const T = stg(s); return !T || T.sg >= (STG_NEED[k] || 1) || !!T.op?.[k]; }
export function stgOpenBy(s, k) { const T = stg(s); if (!T || T.sg >= (STG_NEED[k] || 1) || T.op?.[k]) return; T.op = { ...(T.op || {}), [k]: 1 }; T.nw = { ...(T.nw || {}), [k]: 1 }; }  
 
export function stageTick(s, notes, scenes) {
  const T = stg(s); if (!T || (T.sn || 1) >= T.sg) return;
  const from = (T.sn || 1) + 1, g = T.sg, L = []; T.sn = g; T.h = { ...(T.h || {}), [g]: s.t };
  for (let k = from; k <= g; k++) for (const x of STG_U[k]?.L || []) { if (T.op?.[x[2]]) continue; L.push(x); T.nw = { ...(T.nw || {}), [x[2]]: 1 }; }
  if (T.op) { for (const k of Object.keys(T.op)) if ((STG_NEED[k] || 1) <= g) delete T.op[k]; if (!Object.keys(T.op).length) delete T.op; }
  log(s, `무인카페 ${g}단계 「${STG_N[g]}」에 올랐다.`, "work");
  if (envK("UCSTGDBG")) console.error("UCSTG " + g + " " + s.t);  
  if (!L.length) return;
  if (notes) notes.push(`무인카페 ${g}단계 「${STG_N[g]}」 해금: ${L.map((x) => x[0]).join(" · ")}`);
  if (scenes) pushUnl(scenes, stageScene(g, L));
}
 
export function stageScene(g, L0) {
  const L = (L0 || STG_U[g].L).map((x) => [x[0], x[1]]), title = `${g}단계 · ${STG_N[g]} 해금`;
  return { kind: "story", tag: "해금", title, text: STG_U[g].t + "\n\n" + L.map((x) => `🔓 ${x[0]}: ${x[1]}`).join("\n"), bg: "ucafe", once: "big", unl: { title, L }, mergeCine: "ucs_lv" + g, ucUnlock: g, choices: [{ t: "확인", eff: {}, text: "" }] };
}
export function stageSeen(s, k) { const T = s.uc?.stg; if (T?.nw?.[k]) { delete T.nw[k]; if (!Object.keys(T.nw).length) delete T.nw; } }  
 
export function stageInfo(s) { const T = stg(s); if (!T) return null; return { g: T.sg, name: STG_N[T.sg], h: { ...(T.h || {}) }, nw: { ...(T.nw || {}) }, reviews: Math.floor(s.sx?.ucafe?.reviews || 0) }; }
 
export function stageTest(s, g, unlock) {
  if (!D.UC_STAGE_ON || !s.uc) return null; s.uc.stg = { sg: g, sn: unlock ? Math.max(1, g - 1) : g };
  if (!unlock) return null; const sc = []; stageTick(s, [], sc); return sc[0] || null;
}
BZ2.use("uc", { saleQuote, close, swapMachine, swapCost, machAge, rivalN, ageHit, storeStats, rentalOf, UC_CH });  
 
export function fixNames(s) { const U = s?.uc; if (!U?.stores?.length) return; const seen = new Set(); for (const x of U.stores) { const m = String(x.name || "").match(/^(\d+)호/); if (!m) continue; if (!seen.has(m[1])) { seen.add(m[1]); continue; } U.no = Math.max(U.no || 0, U.stores.length, ...U.stores.map((y) => +(String(y.name).match(/^(\d+)호/)?.[1] || 0))) + 1; x.name = String(x.name).replace(/^\d+호/, `${U.no}호`); seen.add(String(U.no)); } }
