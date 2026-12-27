 
 
 
 
 
 
import { hashStr, makeRng } from "./rng.js";

export const GONG = {
  fit: 1.15, nofit: 0.7, fitCons: 2, fitFan: 2, nofitCons: -10, nofitFan: -3,
  fav: 1.15,  
  refund: 0.4,  
  co: {
    old: { n: "오래된 회사", m: 0.9, q: [["good", 0.7], ["mid", 0.3]], d: "CS를 회사가 맡아요" },
    new: { n: "뜨는 신생", m: 1.1, q: [["good", 0.35], ["mid", 0.4], ["bad", 0.25]], d: "잘되면 단골, 배송은 가끔 늦어요" },
    cheap: { n: "출처 애매한 도매상", m: 1.4, q: [["mid", 0.4], ["bad", 0.6]], d: "많이 남지만 불량이 잦아요" },
  },
};
export const QN = { good: "좋음", mid: "보통", bad: "나쁨" };
const NAMES = {
  old: ["20년 된 생활용품 회사", "동네에서 오래 한 공장", "전국 매장이 있는 회사"],
  new: ["작년에 생긴 브랜드", "펀딩으로 뜬 신생 브랜드", "SNS에서 뜨는 브랜드"],
  cheap: ["창고형 도매상", "\"마진 50% 드려요\" 도매상", "해외 직구 도매상"],
};
const ITEMS = {
  daily: ["향초 세트", "무드 담요", "디퓨저"], fit: ["단백질 바", "요가 매트", "폼롤러"], food: ["수제 밀키트", "드립백 커피", "수제 그래놀라"],
  space: ["무드등", "패브릭 포스터", "원목 트레이"], career: ["노트북 거치대", "다이어리", "모니터 받침대"], travel: ["압축 파우치", "여행용 멀티탭", "접이식 캐리어"],
  pet: ["수제 간식", "고양이 스크래처", "산책 리드줄"], fashion: ["니트 가디건", "가죽 카드지갑", "실크 스카프"],
};
const roll = (r, q) => { let x = r.next(); for (const [k, p] of q) { if ((x -= p) < 0) return k; } return q[q.length - 1][0]; };

 
export function offers(s, I) {
  const k = I.gongN || 0; if (I.gq && I.gq.k === k && Array.isArray(I.gq.L) && I.gq.L.length) return I.gq.L;
  const r = makeRng({ v: hashStr(`${s.seed}:gong:${k}`) >>> 0 }), me = I.cc?.topic || "daily", others = Object.keys(ITEMS).filter((t) => t !== me);
  const fitN = r.chance(0.35 + (I.cons ?? 50) / 200) ? 2 : 1, cos = r.shuffle(["old", "new", "cheap"]);
  let L = cos.map((co, i) => { const tp = i < fitN ? me : r.pick(others); return { item: r.pick(ITEMS[tp]), tp, fit: tp === me, co, cn: r.pick(NAMES[co]), q: roll(r, GONG.co[co].q), seen: 0 }; });
   
  const F = I.gongFav; if (F?.cn && GONG.co[F.co]) { const i = L.findIndex((o) => o.co === F.co); if (i >= 0) L[i] = { ...L[i], cn: F.cn, fav: 1 }; }
  L = r.shuffle(L); I.gq = { k, L }; return L;
}
 
export const mulOf = (o) => (o.fit ? GONG.fit : GONG.nofit) * (GONG.co[o.co]?.m || 1) * (o.fav ? GONG.fav : 1);
 
export function defaultIdx(L) { let i = L.findIndex((o) => o.fit && o.co === "old"); if (i < 0) i = L.findIndex((o) => o.fit && o.co !== "cheap"); if (i < 0) i = L.findIndex((o) => o.fit); return i < 0 ? 0 : i; }
