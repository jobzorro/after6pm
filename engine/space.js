 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import { addMoney, won, helpers } from "./core.js";
import * as SYN from "./syn.js";
import * as MGP from "./mg_phase.js";  

export const SPACE = {
  airbnb: { units: (s) => s.ab?.units, callsH: ["새벽 3시, 게스트 메시지. \"도어락 비밀번호가 안 돼요!\"", "새벽 2시, 옆집 문자. \"골목에서 캐리어 소리 좀…\"", "새벽 4시, \"뜨거운 물이 안 나와요\" 영어 메시지 다섯 통."],   label: "에어씨앤씨 비용", base: (u) => u.setup || 1200, rent: true, furn: [30, 42], furnCost: 0.55, what: "침구·가전·소품 교체", call: 0.08, fix: [15, 60],
    calls: ["새벽 3시, 게스트 메시지. \"도어락 비밀번호가 안 돼요!\"", "새벽 2시, 아랫집 인터폰. \"위층 캐리어 소리 좀…\"", "새벽 4시, \"뜨거운 물이 안 나와요\" 영어 메시지 다섯 통."] },
  ucafe: { units: (s) => s.uc?.stores, label: "무인카페 비용", base: (st) => Math.max(800, (st.invested || 0) - (st.dep || 0) - (st.key || 0)), rent: true, furn: [24, 36], furnCost: 0.6, what: "머신 정비·인테리어 손보기", call: 0.12, fix: [20, 80],
    calls: ["새벽 1시, CCTV 알림. 누가 커피 머신을 발로 찼다.", "새벽 2시, \"키오스크가 카드를 먹었어요\" 전화.", "새벽 3시, 제빙기 누수로 바닥이 물바다라는 문자.", "새벽 5시, 밤새 머문 손님이 쓰레기를 잔뜩 두고 갔다."] },
  chicken: { units: (s) => s.chicken?.stores, label: "치킨 비용", base: (st) => st.equip || 3000, rent: false, furn: [36, 48], furnCost: 0.4, what: "튀김기·주방 설비 교체", call: 0.1, fix: [30, 120],
    calls: ["새벽 1시, 점장 전화. \"사장님, 알바가 안 나왔어요.\"", "새벽 2시, 배달 앱 별점 1점 알림. \"치킨이 식어서 왔어요.\"", "새벽 3시, 냉동고가 멈췄다는 문자."] },
};
export const SPACE_RENT = D.PR_HARD?.rentUp ?? 0.05, SPACE_RENT_GOOD = D.PR_HARD?.rentUpGood ?? 0.03;  
export const SPACE_DMG = D.PR_HARD?.scaleDmg ?? 0.3;  
export const dmgX = (n) => 1 + SPACE_DMG * Math.max(0, (n || 0) - 1);

 
export const landLock = (s) => s.h2?.p?.bd_land?.open !== undefined;  
export function landlordGood(s, job, u) {
  if (helpers(s, "pr_landlord").length) return true;  
  if (job === "airbnb") return !!u && u.owner === true && u.ownerWarm === true && u.trap !== "seal";  
  if (job === "ucafe") return !!u?.llGood;  
  return false;
}
export const rentUpOf = (s, job, u) => (landLock(s) ? 0 : landlordGood(s, job, u) ? SPACE_RENT_GOOD : SPACE_RENT);
export function rentUpLine(s, job, u) {  
  const v = rentUpOf(s, job, u);
  if (!v) return `${u.name}: 재계약, 월세 그대로 (건물 장기 임대 · ${won(u.rent)})`;
  return `${u.name}: 재계약, 월세 +${Math.round(v * 100)}%${v < SPACE_RENT ? " (건물주가 반기는 곳)" : ""} (새 월세 ${won(u.rent)})`;
}

 
export const hidOpen = (s, job) => s.hid?.j?.[job]?.open !== undefined;
export const hidPaused = (s, job) => hidOpen(s, job) && s.hid.j[job].pause > s.t;
export const hidOn = (s, job) => { const x = s.hid?.j?.[job]; return !!x && x.open !== undefined && (x.until === undefined || s.t < x.until) && !(x.pause > s.t); };

export function spaceMonth(s, r, notes) {
  const pi = SYN.pi(s);
  for (const [job, C] of Object.entries(SPACE)) {
    const L = (C.units(s) || []).filter((u) => u && u.months > 0);
    if (!L.length) continue;
    for (const u of L) {
      const up = () => { const was0 = u.rent, v0 = rentUpOf(s, job, u); u.rent = Math.round(u.rent * (1 + v0)); notes.push(rentUpLine(s, job, u)); if (v0 > SPACE_RENT_GOOD) MGP.event(s, "deal1", { job, id: u.id, name: u.name, was: was0, now: u.rent, pct: Math.round(v0 * 1000) / 10, lo: Math.round(SPACE_RENT_GOOD * 1000) / 10, months: u.months });   };
      const ucStory = job === "ucafe" && !!s.sx?.ucafe;  
      if (ucStory && u.rentUpT && !u.ucsRenew && !u.rentWait) u.ucsRenew = 1;  
      if (C.rent && u.months % 24 === 0 && u.rentUpT !== u.months) { u.rentUpT = u.months; if (ucStory && u.months === 24 && !u.ucsRenew) { u.rentWait = 1; u.rentPre = u.rent; }   else up(); }
      if (u.rentWait && u.ucsRenew) {  
        u.rentWait = 0;
        if (u.rentPre && u.rent > u.rentPre && u.rent <= u.rentPre * 1.06) { u.llGood = 1; notes.push(`${u.name}: 건물주와 오래 가기로 했다. 다음 재계약부터 +${Math.round(SPACE_RENT_GOOD * 100)}%`); }
        delete u.rentPre;
      }
      if (u.rentWait && u.months >= 36) { u.rentWait = 0; u.ucsRenew = 1; delete u.rentPre; up(); }  
      if (u.furnAt === undefined) u.furnAt = u.months + r.int(C.furn[0], C.furn[1]);
      if (u.months >= u.furnAt) {
        const c = Math.round(C.base(u) * C.furnCost * pi / 10) * 10;
        s.cash -= c; addMoney(s, "exp", C.label, c); u.furnAt = u.months + r.int(C.furn[0], C.furn[1]);
        notes.push(`${u.name}: ${Math.floor(u.months / 12)}년 차 ${C.what} −${won(c)}`);
      }
    }
    if (L.length >= 2) {
      const extra = L.length - 1;
      if (r.chance(C.call * extra)) { s.hp = Math.max(0, s.hp - 3); s.mental = Math.max(0, s.mental - 3); notes.push(`${r.pick(C.callsH && L.every((u) => u.ty === "hanok" || u.ty === "detached") ? C.callsH : C.calls)} 잠을 설쳤다 (스태미너·멘탈 −3)`); }
      if (r.chance(0.15 * extra)) { const c = Math.round(r.int(C.fix[0], C.fix[1]) * pi); s.cash -= c; addMoney(s, "exp", C.label, c); notes.push(`${r.pick(L).name}: 잔고장 수리 −${won(c)}`); }
    }
  }
}
