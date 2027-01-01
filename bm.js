 
 
 
 
 
 
 
 
 
export const BM = {
  on: true,
  slots: {
     
    noAds: { n: "광고 없애기", how: "own", price: 9900, max: 1, sec: "hero", em: "🚫", per2: "평생", d: "한 번 사면 계속, 광고 자리를 모두 광고 없이 바로 통과해요", li: ["모든 광고 자리를 광고 없이 바로 통과", "무료 카드팩(하루 1개)도 광고 없이 바로", "미니게임 다시 도전 · 행동력 +1(달 1번)도 바로"], shop: true },  
    saveSlot: { n: "저장 칸 +1", how: "own", price: 1100, max: 2, sec: "own", em: "🗂️", d: "인생 하나 더 저장(기본 1칸, 3칸까지)", shop: true },
    cgPack: { n: "추억 앨범", how: "own", price: 3300, max: 1, sec: "own", em: "🖼️", d: "본 연애 컷·이야기 삽화를 모아 봐요(그림이 다 들어오면 열려요)", shop: true, soon: true },  
     
    starter: { n: "신입사원 꾸러미", how: "pack", price: 2900, max: 1, sec: "pack", em: "🎁", gives: { apItem: 3, chatRedo: 3, mgSkip: 2 }, d: "에너지 드링크 3 · 까톡 답 바꾸기 3 · 미니게임 건너뛰기권 2", li: ["에너지 드링크 3", "까톡 답 바꾸기 3", "미니게임 건너뛰기권 2"]  , shop: true },
     
    decoEve: { n: "퇴근 후 감성 세트", how: "own", price: 1900, max: 1, sec: "deco", em: "🌙", d: "무드등·빈백·턴테이블", shop: true, soon: true },
    decoView: { n: "오피스텔 뷰 세트", how: "own", price: 2900, max: 1, sec: "deco", em: "🏙️", d: "통창·야경 커튼·홈바", shop: true, soon: true },
     
    apItem: { n: "에너지 드링크", how: "item", price: 500, ap: 2, perMonth: 1, rankLock: true, sec: "use", em: "🥤", tag: "달 1개", d: "이번 달 행동력 +2" },
    chatRedo: { n: "까톡 답 바꾸기", how: "item", price: 500, sec: "use", em: "💬", d: "방금 보낸 까톡 답을 한 번 물러요" },
    mgSkip: { n: "미니게임 건너뛰기권", how: "item", price: 500, rankLock: true, sec: "use", em: "⏭️", d: "미니게임을 안 하고 최고 결과를 받아요" },  
    mgBest: { n: "만점 보장권", how: "item", price: 1100, rankLock: true, sec: "use", em: "🎯", d: "망친 뒤 최고 점수로 바꿔 받아요" },
     
    apAd: { n: "행동력 +1", how: "ad", ap: 1, perMonth: 1, rankLock: true, sec: "ad", em: "📺", d: "광고를 보고 이번 달 행동력 +1(달 1번)" },
    mgRetry: { n: "미니게임 다시 도전", how: "ad", rankLock: true, sec: "ad", em: "🔄", where: "미니게임을 망쳤을 때 나와요", d: "망쳤을 때 광고를 보고 한 번 더 해요" },
    freePack: { n: "무료 카드팩", how: "ad", sec: "ad", em: "🃏", where: "가방 → 카드팩에서 받아요", d: "하루 1개 · 다섯 장 중 한 장" },  
     
    gradeUp: { n: "S등급 보상 받기", how: "item", price: 3300, sec: "round", em: "🏅", where: "3년 결산 갈림길에서", d: "A·B·C 등급이 S등급의 2회차 시작 보상을 받아요" },
    giftSlot: { n: "회차 시작 선물 한 칸 더", how: "item", price: 2200, sec: "round", em: "🎀", where: "새 인생을 시작할 때", d: "다음 인생을 시작할 때 기억 포인트 +5", pts: 5 },
  },
   
  DECO: { firstPay: { n: "첫 월급 세트", d: "스탠드·러그·화분", soon: true } },
};
import * as RD from "./engine/round.js";
 
export const LOCK_MSG = "1회차 첫 3년에는 쓸 수 없어요", LOCK_BTN = "지금은 못 써요";
export const rankLocked = (slot, S) => !!BM.slots[slot]?.rankLock && !!S && typeof RD.rankLock === "function" && !!RD.rankLock(S);
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
 
const qaHash = () => { if (typeof location === "undefined") return; const h = location.hash; if (/#.*qaoff/i.test(h)) LS("a6_qa", "0"); else if (/#.*\bqa\b/i.test(h)) LS("a6_qa", "1"); };
qaHash();
if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("hashchange", () => { const was = LS("a6_qa"); qaHash(); if (LS("a6_qa") !== was) location.reload(); });
export const qaOn = () => LS("a6_qa") === "1" || (typeof location !== "undefined" && /bmtest/.test(location.hash));
export const bmOn = () => BM.on;
 
export const SHOP_OPEN = false;
const SHOP_AT_LOAD = typeof location !== "undefined" && /-shopon/.test(location.hash);
export const shopOn = () => SHOP_OPEN || SHOP_AT_LOAD || (typeof location !== "undefined" && /-shopon/.test(location.hash));
export const itemShow = (slot) => shopOn() || qaOn() || invOf(slot) > 0;  
export const adShow = () => shopOn() || qaOn() || owned("noAds") > 0;  
const own = () => { try { return JSON.parse(LS("a6_bm_own") || "{}"); } catch (e) { return {}; } };
const setOwn = (o) => LS("a6_bm_own", JSON.stringify(o));
export const owned = (slot) => own()[slot] || 0;
export const extraSlots = () => Math.min(BM.slots.saveSlot.max, +owned("saveSlot") || 0);
 
const inv = () => { try { return JSON.parse(LS("a6_bm_inv") || "{}"); } catch (e) { return {}; } };
const setInv = (o) => LS("a6_bm_inv", JSON.stringify(o));
export const invOf = (slot) => Math.max(0, +inv()[slot] || 0);
const addInv = (slot, n) => { const o = inv(); o[slot] = Math.max(0, (+o[slot] || 0) + n); setInv(o); };
export const priceText = (slot) => { const x = BM.slots[slot]; return !x ? "" : x.how === "ad" ? "광고 보기" : `${x.price.toLocaleString()}원${x.per ? "/" + x.per : ""}`; };
 
 
 
export async function pay(slot, opt = {}) {
  const x = BM.slots[slot]; if (!x || !bmOn()) return { ok: false, msg: "" };
  if (opt.S && !opt.stock && rankLocked(slot, opt.S)) return { ok: false, msg: LOCK_MSG };  
  if (x.how === "item" && !opt.stock && invOf(slot) > 0) { addInv(slot, -1); return { ok: true, msg: `가진 ${x.n} 사용 · 남은 ${invOf(slot)}개` }; }  
  if (x.soon && !qaOn()) return { ok: false, msg: `${x.n}: 준비 중이에요` };
  if (x.how === "ad" && owned("noAds")) return { ok: true, msg: "광고 없애기 · 바로 통과" };
  if ((x.how === "own" || x.how === "pack") && x.max && owned(slot) >= x.max) return { ok: false, msg: x.max === 1 ? (x.how === "pack" ? "한 번만 살 수 있어요" : "이미 갖고 있어요") : "더 늘릴 수 없어요" };
  if (!qaOn()) return { ok: false, msg: `${x.n}: 준비 중이에요(${x.how === "ad" ? "광고" : "결제"} 연결 전)` };
  if (x.how === "own" || x.how === "sub" || x.how === "pack") { const o = own(); if (x.how === "sub" && o[slot]) return { ok: false, msg: "이미 쓰는 중이에요" }; o[slot] = (o[slot] || 0) + 1; if (x.deco) o[x.deco] = 1; setOwn(o); }
  if (x.how === "pack") for (const [k, n] of Object.entries(x.gives || {})) addInv(k, n);
  if (x.how === "item" && opt.stock) addInv(slot, 1);
  return { ok: true, msg: `QA 모드 · ${x.n} ${x.how === "pack" ? "받음" : opt.stock ? "샀어요(가진 것 +1)" : "통과"}(${priceText(slot)})` };
}
export const label = (slot) => { const x = BM.slots[slot]; if (!x) return ""; const n = x.how === "item" ? invOf(slot) : 0; if (n) return `${x.n} · 가진 것 ${n}개`; return `${x.n} · ${priceText(slot)}${qaOn() ? "" : " · 준비 중"}`; };
export const trialLeft = () => 0;  
