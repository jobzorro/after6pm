 
 
 
 
 
 
 
import * as D from "./defs.js";
import { on as LVE_on } from "./leave.js";  
import { hashStr } from "./rng.js";
import * as SEAT from "./coseat.js";  

 
export const HARD40 = {
  on: true,
  age: 40, rank: 2,  
  lay: [4, 8, 14], cap: 0.012,  
  early: [3, 4, 5], earlyAge: 45,  
  sev: [12, 18, 24],  
  waveMode: "random",  
  waveNames: [], waveN: { big: 2, fin: 2 },
  waveMonth: 11, waveTenure: 15,  
  waveLay: 2, waveLayM: 12,  
  slumpWave: 0.3,  
  waitM: 6, waitMental: 8,  
  moodGap: 24, moodMental: 2,  
  junior: 2, youth: 2, goodW: 0.5,  
};

const u01 = (s, tag) => (hashStr(`${s.seed}|h40|${tag}`) >>> 0) / 4294967296;
const rot = (s, k, L) => { const H = (s.h40 = s.h40 || {}), n = (H["n_" + k] = (H["n_" + k] || 0) + 1); return L[(n - 1 + Math.floor(u01(s, "r|" + k) * L.length)) % L.length]; };  
const age = (s) => s.age ?? 27;
const working = (s) => !!s.co && !(s.co.quit || s.co.fired);
export const stage = (s) => (age(s) < 45 ? 0 : age(s) < 50 ? 1 : 2);
export function target(s) { const co = s.co; return HARD40.on && working(s) && !D.RANKS[co.rank]?.exec && co.rank >= HARD40.rank && age(s) >= HARD40.age; }
export const sevM = (s) => (age(s) < 40 ? HARD40.sev[0] : age(s) < 45 ? HARD40.sev[1] : HARD40.sev[2]);
const mark = (s, k) => { const H = (s.h40 = s.h40 || {}); if (H[k] == null && age(s) >= HARD40.age) H[k] = s.t; };  

 
export function waveCos(s) {
  if (s.waveCos && typeof s.waveCos === "object") return s.waveCos;
  const W = {};
  if (HARD40.waveMode === "names") for (const n of HARD40.waveNames) W[n] = 1;
  else for (const [ty, k] of Object.entries(HARD40.waveN)) {
    const L = [...(D.COMPANY_TYPES[ty]?.names || [])].sort((a, b) => u01(s, `wv|${ty}|${a}`) - u01(s, `wv|${ty}|${b}`));
    for (const n of L.slice(0, k)) W[n] = 1;
  }
  return (s.waveCos = W);
}
export const isWave = (s, name) => !!(HARD40.on && name && waveCos(s)[name]);
export const waveTag = (s, name) => (isWave(s, name) ? "해마다 11월 희망퇴직" : "");
export const waveLine = (s, name) => (isWave(s, name) ? "이 회사는 해마다 희망퇴직을 한다. 40세 넘은 과장 이상은 면담 대상이다." : "");

 
 
export function layAge(s) {
  if (!target(s)) return age(s) >= 45 ? 2 : 1;
  return HARD40.lay[stage(s)] * ((s.co.waveLayT ?? -1) > s.t ? HARD40.waveLay : 1);
}
export const layCap = (s, p) => (target(s) ? Math.min(HARD40.cap, p) : p);
const LAY = [
  { title: "권고사직", text: "인사팀 면담실은 창문이 없다. \"{rk}님 연배면 다들 이맘때 한 번씩 생각하시더라고요.\" 서류 맨 위에 위로금 {b}이 적혀 있었다. 사인은 볼펜이 아니라 손이 했다." },
  { title: "권고사직", text: "아침에 출입증이 한 번에 안 찍혔다. 두 번째에 찍혔다. 오후에 인사팀이 불렀다. 구조조정 명단, 위로금 {b}. 책상 정리는 박스 하나면 됐다. {yr}년이 박스 하나였다." },
  { title: "권고사직 · 면담", text: "팀장이 회의실 문을 닫고 한참 말을 고르다 꺼냈다. \"위에서 내려온 거라… 저도 내년이 걱정이에요.\" 위로금 {b}. 둘이 같이 식은 커피를 마셨다." },
];
const tenM = (s) => (s.co?.newT != null ? s.t - s.co.newT : Math.round((s.co?.years || 0) * 12));  
export function layScene(s, b, wonF) {
  mark(s, "lay");
  if (age(s) < HARD40.age) return null;
  { let t2 = null; try { t2 = SEAT.layAlt(s, wonF(b)); } catch (e) { t2 = null; } if (t2) return { kind: "story", title: "권고사직", text: t2 + " 재취업 면접은 공유오피스에서 볼 수 있어요.", choices: [{ t: "계속", eff: {}, text: "" }] }; }  
  const T = rot(s, "lay", LAY), rk = D.RANKS[s.co.rank]?.n || "과장";
  return { kind: "story", title: T.title, text: T.text.replace("{rk}", rk).replace("{b}", wonF(b)).replace("{yr}", Math.max(1, Math.floor(tenM(s) / 12))) + " 재취업 면접은 공유오피스에서 볼 수 있어요.", choices: [{ t: "계속", eff: {}, text: "" }] };
}

 
export function earlyOk(s) { if (s.co?.move) return false; if (s.co?.newT != null && s.t - s.co.newT < 24) return false;   return (target(s) && age(s) >= HARD40.earlyAge) || (age(s) >= 45 && s.co.rank >= 3 && !D.RANKS[s.co.rank]?.exec); }
export const earlyW = (s) => (target(s) ? HARD40.early[stage(s)] : 3);
const EARLY = [
  "인사팀장이 커피를 사 줬다. \"이번에 희망퇴직 조건이 좋습니다. {m}개월 치 드려요.\" 커피는 맛있었다. 그게 더 서늘했다.",
  "본부장이 점심을 샀다. 메뉴는 비쌌고 대화는 짧았다. \"요즘 회사가 젊어지려고 해서요. 조건은 {m}개월 치예요.\" 디저트는 둘 다 안 먹었다.",
];
export const earlyText = (s) => { let t2 = null; try { t2 = SEAT.earlyAlt(s, sevM(s)); } catch (e) { t2 = null; } return t2 || rot(s, "early", EARLY).replace("{m}", sevM(s)); };  
const JUNIOR = [
  "인사 발령 메일이 떴다. 새 팀장은 나보다 몇 기수 아래다. 지난달까지 나한테 엑셀 단축키를 묻던 사람이다. 첫 팀 회의에서 그가 나를 보며 말했다. \"선배님, 아니 {rk}님… 편하게 해 주세요.\" 편하지 않았다.",
  "조직도가 바뀌었다. 내 이름 위 칸에 다섯 기수 아래 후배 이름이 있다. 엘리베이터에서 마주친 그가 먼저 고개를 숙였다. 나도 숙였다. 누가 더 깊이 숙였는지는 모르겠다.",
];
export const juniorEv = (s) => { (s.h40 = s.h40 || {}).juniorT = s.t; return { title: "후배가 팀장이 됐다", text: rot(s, "junior", JUNIOR).replace("{rk}", D.RANKS[s.co.rank]?.n || "과장"), choices: ["깔끔히 인정한다 (멘탈 −3, 새 팀장 호감 +)", "자존심을 지킨다 (팀장 호감 30으로, 올해 평가 B 이하)", "경력기술서를 연다 (헤드헌터 제안 +)"] }; };  
const YOUTH = [
  "회사가 '젊은 조직' 개편을 발표했다. 실무 회의는 30대 중심으로 바뀌었고, 내 이름은 '자문' 칸으로 옮겨졌다. 자문을 구하러 오는 사람은 아직 없다.",
  "새 협업 툴이 들어왔다. 회의는 줄었고 이모지는 늘었다. 내 보고서는 아무도 안 열었는데 막내의 스레드에는 불꽃이 열두 개 달렸다.",
];
export const youthEv = (s) => ({ title: "젊은 조직으로 개편", text: rot(s, "youth", YOUTH), choices: ["새 툴을 배운다 (다음 달 행동력 −1, 커리어 조금 오름)", "하던 대로 버틴다 (성과 35로, 멘탈 −4)"] });
export const juniorOk = (s) => target(s) && s.co.rank <= 4 && s.h40?.juniorT == null && s.flags.lt_hyr2 == null   && !(D.LGD_ON && s.seat?.lead != null);  
export const youthOk = (s) => target(s) && s.co.rank >= 3;
export const goodW = (s) => (target(s) ? HARD40.goodW : 1);

 
const WAVE_IN = [
  "올해도 희망퇴직 공고가 떴다. 인사팀 면담 일정표에 내 이름이 있다. \"조건은 작년보다 좋아요. 위로금 {m}개월 치에 {extra}.\" 면담실 시계 소리가 유난히 컸다.",
  "11월이면 이 회사는 공고부터 낸다. 대상: 40세 이상 과장급 이상. 메일 제목만 보고 창을 닫았다가 다시 열었다. 위로금 {m}개월 치, {extra}. 면담은 목요일 3시.",
];
const EXTRA = ["자녀 학자금 2년 지원", "전직 지원 프로그램 6개월", "건강검진 3년 유지", "퇴직 후 1년 사내 복지몰 이용"];
const WAVE_MOOD = [
  "올해도 희망퇴직 공고가 떴다. 옆자리 선배가 조용히 짐을 쌌다. 화분은 두고 갔다. 물은 내가 주기로 했다.",
  "희망퇴직 발표 다음 날, 단톡방이 조용하다. 점심 메뉴를 묻는 사람도 없다. 탕비실 커피만 빨리 줄었다.",
  "엘리베이터에 박스를 든 사람이 셋 탔다. 아무도 몇 층을 누르지 않았다. 1층이었다.",
];
const WAIT_IN = [
  "보직이 없어졌다. 자리는 그대로인데 결재 라인에서 내 이름만 빠졌다. 메일함이 이렇게 조용할 수 있다는 걸 처음 알았다.",
  "대기발령. 새 자리는 창가 끝, 모니터 하나에 프린터 옆이다. 하는 일은 없고 할 일은 많다. 퇴근 후 일이 갑자기 본업처럼 보인다.",
];
const WAIT_OUT = [
  "대기발령 6달이 끝났다. 새 보직은 이름이 길었다. 하는 일은 짧았다. 그래도 결재 라인에 이름이 다시 생겼다.",
  "대기발령이 풀렸다. 팀이 바뀌었고 팀장은 나보다 어렸다. 첫 업무는 회의실 예약이었다. 웃으며 했다.",
];
const sc = (s, title, text, choices, extra = {}) => ({ kind: "event", bgd: "meeting"  , title, text, tag: "회사", onChoose: "h40", pace: "soft", choices, cid: s.co?.cid || "first", sevM: sevM(s), ...extra });  
export function waveScene(s, slump) {
  const m = sevM(s), T = rot(s, "wave", WAVE_IN).replace("{m}", m).replace("{extra}", rot(s, "extra", EXTRA));
  return sc(s, slump ? "희망퇴직 공고 · 불황" : "올해도 희망퇴직 공고", T, [
    { t: `받는다 (위로금 ${m}개월 치, 퇴사)`, eff: {}, text: "서류에 사인했다. 생각보다 짧은 서류였다." },
    { t: "버틴다 (올해 평가 C 이하, 팀장 호감 −10, 내년 권고사직 위험 ↑)", eff: {}, text: "\"생각해 보고 말씀드릴게요.\" 생각은 이미 끝나 있었다." },
  ], { h40: "wave", sevM: m, now: true });  
}
function waitStart(s, scenes) {
  const co = s.co; co.waitPost = s.t + HARD40.waitM; co.waitFrom = s.t; co.capC = true; s.mental = Math.max(0, (s.mental ?? 50) - HARD40.waitMental); mark(s, "wait");
  let dl = false; try { dl = SEAT.dropLead(s); } catch (e) { dl = false; }  
  scenes.push({ kind: "story", title: "대기발령", text: rot(s, "waitIn", WAIT_IN) + ` (${HARD40.waitM}달 · 회사 일 0 · 올해 평가 C 이하 · 멘탈 −${HARD40.waitMental}${dl ? " · 팀장 보직 해제" : ""})`, choices: [{ t: "계속", eff: {}, text: "" }] });
}
export const waiting = (s) => (s.co?.waitPost ?? -1) > s.t && working(s);
 
export function month(s, notes, scenes) {
  if (!HARD40.on || !working(s)) return;
  const co = s.co;
  if (waiting(s)) return;  
  if (co.waitPost != null && co.waitPost <= s.t) {  
    delete co.waitPost; delete co.waitFrom;
    if (target(s) && (isWave(s, co.name) || stage(s) >= 1)) { scenes.push(sc(s, "대기발령 끝 · 다시 면담", rot(s, "waitOut", WAIT_OUT) + ` 그리고 인사팀이 한 번 더 불렀다. 위로금 ${sevM(s)}개월 치.`, [{ t: `받는다 (위로금 ${sevM(s)}개월 치, 퇴사)`, eff: {}, text: "이번엔 펜을 오래 들고 있지 않았다." }, { t: "복귀한다", eff: { mental: -2 }, text: "다시 결재 라인에 이름을 올렸다." }], { h40: "back" })); }
    else { notes.push("대기발령이 끝났다 · 보직 복귀"); scenes.push({ kind: "story", title: "보직 복귀", text: rot(s, "waitOut", WAIT_OUT), choices: [{ t: "계속", eff: {}, text: "" }] }); }
    return;
  }
  if (s.cal !== HARD40.waveMonth || co.waveT === s.t || co.move) return;  
  const wave = isWave(s, co.name), slump = !wave && (s.era?.slump || s.era?.winter) && ["big", "fin"].includes(co.type) && u01(s, `slump|${s.t}`) < HARD40.slumpWave;
  if (!wave && !slump) return;
  if (tenM(s) < 12) return;  
  co.waveT = s.t;
  if (target(s) || (co.years || 0) >= HARD40.waveTenure) { scenes.push(waveScene(s, slump)); return; }
  if (LVE_on(s)) return;  
  const H = (s.h40 = s.h40 || {});
  if (s.t - (H.moodT ?? -99) >= HARD40.moodGap) { H.moodT = s.t; scenes.push({ kind: "event", title: "희망퇴직 시즌", text: rot(s, "mood", WAVE_MOOD), tag: "회사", now: true, pace: "soft", choices: [{ t: "조용히 하루를 보낸다", eff: { mental: -HARD40.moodMental }, text: "" }] }); }
}
 
export function choose(s, r, i, ok, scn, acceptFn) {
  const co = s.co, out = [];
  if (!working(s)) return out;
  if (scn?.cid && scn.cid !== (co.cid || "first")) return out;  
  if (i === 0) { if (co.move) return ["인수인계 중이라 면담은 다음으로 미뤘다"]; mark(s, "acc"); return acceptFn(s, scn?.sevM ?? sevM(s)); }
  if (scn?.h40 === "back") return out;
  co.waveNo = (co.waveNo || 0) + 1; co.waveLayT = s.t + HARD40.waveLayM; co.capC = true; co.boss = Math.max(0, (co.boss || 0) - 10);
  out.push("올해 평가 C 이하", "팀장 호감 −10", `앞으로 ${HARD40.waveLayM}달 권고사직 위험 ×${HARD40.waveLay}`);
  if (co.waveNo >= 2) { const L = []; waitStart(s, L); (s.sceneQ = s.sceneQ || []).unshift(...L); out.push(`대기발령 ${HARD40.waitM}달`); }
  return out;
}
 
export function earlyRefuse(s) { if (target(s) && stage(s) >= 1 && !waiting(s)) { const L = []; waitStart(s, L); (s.sceneQ = s.sceneQ || []).unshift(...L); return [`대기발령 ${HARD40.waitM}달`]; } return []; }
export const accMark = (s) => mark(s, "acc");
