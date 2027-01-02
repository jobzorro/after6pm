 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as SJ from "./sj.js";
import * as PR from "./pr.js";
import * as AB from "./abnb.js";
import * as UC from "./ucafe.js";
import * as CHK from "./jobs/chicken.js";
import * as REG from "./reg.js";
import { CHAR, jo, won, log, fireInfo, monthlySpend, addMoney } from "./core.js";
import { veteranMeet, MENTOR_OF, banOf, metOf } from "./mentor.js";

 
 
export const OPEN = { t: 180, fire: 0.7, stable: 5, again: 12, max: 4 };  
if (typeof process !== "undefined" && process.env?.SLFIRE) OPEN.fire = +process.env.SLFIRE;  
export const SWAP = { from: 54, to: 84, again: 24, ask: 2, stag: 0.3, grow: 0.1, capex: 5, max: 3, ageTo: 47 };  
 
 
 
export const SWAP_SKIP = new Set(["buying", "carwash", "pr", "webnovel"  ])  ;
if (D.PIONEER_ON && D.PN4_ON) SWAP_SKIP.add("pioneer");  
 
 
 
 
 
 
 
export const CARRY = { pay: 30, payTo: 96, cut: 0.2, by: { club: 5 } };  
if (typeof process !== "undefined" && process.env?.SWC) Object.assign(CARRY, JSON.parse(process.env.SWC));  
const on = (s) => !!D.SLOT15_ON && !!s?.sj && !s.flags?.noProbation;
const N = (k) => D.SIDEJOBS[k]?.n || k;
const out_ = (s) => !!(s.co?.quit || s.co?.fired);
const ageAt = (s, t = s.t) => Math.floor((s.startAge ?? 27) + t / 12);

 
function pfAt(s, job, h, i) {
  if (job === "pr") return h.pr || 0; if (job === "cs") return h.cs || 0; if (job === "insta") return h.ig || 0;
  if (job === "airbnb") return s.ab?.hist?.[i] ?? 0; if (job === "ucafe") return s.uc?.hist?.[i] ?? 0;
  return h.px?.[job] ?? 0;
}
export function jobAvg(s, job, n = 12, skip = 0) {
  const H = s.hist || [], L = [];
   
  const own = job === "airbnb" ? s.ab?.hist : job === "ucafe" ? s.uc?.hist : null;
  for (let k = skip; k < skip + n; k++) {
    if (own) { const i = own.length - 1 - k; if (i < 0) break; L.push(own[i] || 0); continue; }
    const i = H.length - 1 - k; if (i < 0) break; L.push(pfAt(s, job, H[i], i));
  }
  return L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0;
}
 
function jobMin(s, job, n = 12) {
  const H = s.hist || [], own = job === "airbnb" ? s.ab?.hist : job === "ucafe" ? s.uc?.hist : null; let m = 0;
  for (let k = 0; k < n; k++) { const i = (own || H).length - 1 - k; if (i < 0) break; m = Math.min(m, own ? own[i] || 0 : pfAt(s, job, H[i], i)); }
  return m;
}
const stableSide = (s) => { const H = (s.hist || []).slice(-6); return H.length >= 6 && H.filter((h) => (h.side || 0) > 0).length >= OPEN.stable; };
const busy = (s, scenes) => s.cal === 12 || scenes.filter((x) => x?.onChoose !== "guest"  ).length >= 2 || scenes.some((x) => x && (x.cine || x.kind === "year" || x.kind === "wedding" || x.unl));
const yrsOf = (s, job) => Math.max(1, Math.round((s.t - SJ.backT0(s, job)) / 12));

 
function cands(s, skip, max, minInt) {
  const sj = s.sj, memo = sj.memo || {};
  return Object.keys(D.SIDEJOBS).filter((k) => SJ.mainPlay(k) && !SJ.isActive(s, k) && k !== skip && (SJ.isFound(s, k) || (sj.int[k] || 0) >= minInt))
    .sort((a, b) => (SJ.isFound(s, b) ? 1 : 0) - (SJ.isFound(s, a) ? 1 : 0) || SJ.fit(s, b).v - SJ.fit(s, a).v || (sj.int[b] || 0) - (sj.int[a] || 0))
    .slice(0, max).map((k) => candOf(s, k));
}
const candOf = (s, k) => ({ k, n: N(k), v: SJ.isFound(s, k) ? 100 : Math.round(s.sj.int[k] || 0), g: SJ.fit(s, k).g, m: ((s.sj.memo || {})[k] || []).length });
const candLabel = (c, pre = "") => `${pre}${c.n} · 이해도 ${c.v}% · 궁합 ${c.g}${c.m ? ` · 메모 ${c.m}줄` : ""}`;

 
export function openOk(s) {
  const sj = s.sj; if (!on(s) || !SJ.slotLocked(s) || s.over || s.ended) return false;
  if (s.t < OPEN.t || !(sj.active || []).length) return false; if (D.LIFE45_ON && s.t >= 246) return false;  
  if (sj.u2a && s.t - sj.u2a.t < OPEN.again) return false;
  if (fireInfo(s).ratio < OPEN.fire || !stableSide(s)) return false;
  return cands(s, null, 1, 30).length > 0;
}
export function openScene(s) {
  const job = s.sj.active[0], y = yrsOf(s, job), t0 = SJ.backT0(s, job), fi = fireInfo(s), pct = Math.min(99, Math.round(fi.ratio * 100)), n = (s.sj.u2a?.n || 0);
  const again = n > 0, hf = s.g45?.k === "half" ? "낮추기 전 " : "";  
  const text = again
    ? `${ageAt(s)}세. 서랍 속 메모장이 또 눈에 들어왔다. ${jo(N(job), "은", "는")} 여전히 알아서 굴러가고, 통장은 ${hf}목표의 ${pct}%까지 왔다.\n\n지킬 만큼 지켰다. 이번엔 정말, 하나 더 해 볼까.`
    : `${ageAt(s)}세. ${N(job)} ${y}년 차.\n\n${t0 < s.t - 12 ? `${ageAt(s, t0)}살의 밤이 떠오른다. 메모장 하나 들고 ${N(job)} 이야기를 물으러 다니던 때. 그때는 하나도 벅찼다.\n\n` : ""}지금은 다르다. 손님은 알아서 오고, 장부는 눈 감고도 맞는다. 모은 돈은 ${hf}파이어 목표의 ${pct}%. 충분히 안착했다.\n\n그렇다면 이번엔, 더 크게 벌어 볼 차례다.`;
  return { kind: "event", tag: "새 도전", title: again ? "다시, 그 메모장" : "한 번 더, 크게", cine: "sj_open2", pace: "keep", text, onChoose: "sj_open2", sl: { k: "open" },
    choices: [{ t: "도전한다 · 새 투잡을 하나 더 꾸린다", eff: { mental: 3 }, text: "" }, { t: "지금은 지킨다", eff: {}, text: "가진 것을 더 단단히 다지기로 했다. 메모장은 서랍에 다시 넣었다." }] };
}
 
function pickScene(s, pre) {
  const pn = !!s.sj?.u2?.pn, P = (Array.isArray(pre) ? pre : []).filter((k, i, a) => a.indexOf(k) === i && SJ.mainPlay(k) && !SJ.isActive(s, k));
  const L = [...P.map((k) => candOf(s, k)), ...cands(s, null, OPEN.max, 30).filter((c) => !P.includes(c.k))].slice(0, OPEN.max); if (!L.length) return null;
  const y = Math.max(1, Math.round(s.t / 12));
  if (pn) return { kind: "event", tag: "섞기", title: "무엇을 섞을까", text: "작업실 화이트보드 한가운데에 내가 만든 취미를 크게 적었다. 그 옆에 메모장 속 이름들을 하나씩 붙여 본다. 선이 바로 이어지는 것부터.\n\n하나를 고르면 그 일의 고수를 바로 찾아간다. 그동안 쌓은 이름이면 소개 한 줄로 충분하다.",
    onChoose: "sj_pick2", sl: { k: "pick", pn: 1, ks: L.map((c) => c.k) }, choices: [...L.map((c) => ({ t: candLabel(c), eff: {}, text: "" })), { t: "조금 더 생각한다", eff: {}, text: "" }] };
  return { kind: "event", tag: "새 도전", title: "무엇에 도전할까", text: `메모장에 적힌 이름들. 보고, 가 보고, 물어보며 모은 ${y}년 치 정보다. 이번엔 맨땅이 아니다.\n\n하나를 고르면 그 일의 고수를 바로 찾아간다. 그동안 쌓은 짬밥이면 소개 한 줄로 충분하다.`,
    onChoose: "sj_pick2", sl: { k: "pick", ks: L.map((c) => c.k) }, choices: [...L.map((c) => ({ t: candLabel(c), eff: {}, text: "" })), { t: "조금 더 생각한다", eff: {}, text: "" }] };
}
 
function mentorOf(s, r, job) {
  const sj = s.sj, p = SJ.rp(s, job); if (p.mtr === undefined) p.mtr = s.t;
  if (sj.u2) { sj.u2.nj = job; sj.u2.mt = s.t; }
  const y = Math.max(1, Math.round(s.t / 12)), id = MENTOR_OF[job], c = id && CHAR[id];
  let sc = null; try { sc = veteranMeet(s, r, job, y); } catch (e) { console.warn("[새 도전 스승]", e); }
  if (sc) return sc;
  const ok = c && !s.rel?.[id]?.spouse && s.rel?.[id]?.gone == null;
  if (ok) { const ban = banOf(job);
    return { kind: "story", tag: "스승", who: id, expr: "smile", title: `${metOf(s, job) ? "스승을 다시 찾아갔다" : "스승을 찾아갔다"} · ${c.name}`, text: `${metOf(s, job) ? `${c.name}에게 오랜만에 연락했다. 예전에 ${N(job)} 이야기를 물으러 갔던 그 사람.` : `${c.name}에게 연락했다. 이 바닥에서 이름난 사람이다.`}\n\n{${id}}${ban ? `"드디어 하는구나. ${y}년 버틴 사람이면 기초는 건너뛰자. 처음부터 같이 보자."` : `"드디어 하는군요. ${y}년 버틴 사람이면 기초는 건너뛰어도 돼요. 처음부터 같이 봐요."`}\n\n그날 밤, 수첩 세 장이 빼곡해졌다.`, choices: [{ t: "계속", eff: { aff: 3 }, text: "" }] }; }
  return { kind: "story", tag: "스승", title: `고수를 찾아갔다 · ${N(job)}`, text: `${jo(N(job), "을", "를")} 10년 넘게 해 온 사람을 소개받았다. "${y}년 차시면 기초는 됐네요. 바로 본론 갈게요."\n\n두 시간 동안 수첩 세 장을 채웠다. 남들이 3년 걸려 배우는 걸 하룻밤에 들었다.`, choices: [{ t: "계속", eff: {}, text: "" }] };
}
const mtrLine = () => `스승의 가르침 · 첫 2년 배우는 속도 +${Math.round((SJ.BOOST.m.spd - 1) * 100)}% · 첫 손님 +${Math.round(SJ.BOOST.m.f0 * 100)}%p`;

 
const WIND = new Set(["pr", "airbnb", "ucafe", "chicken", "cs"]);  
function windOk(s, job) { if (WIND.has(job)) return true; const P = REG.get(job); try { return !P?.stopWhy || !P.stopWhy(s); } catch (e) { return false; } }
function swapInfo(s) {
  const sj = s.sj, job = sj.active[0], t0 = SJ.backT0(s, job), m = s.t - t0, sp = Math.max(1, monthlySpend(s));
  const a12 = jobAvg(s, job, 12), p12 = jobAvg(s, job, 12, 12), low = SWAP.stag * sp, inv = jobMin(s, job, 12) < -SWAP.capex * sp, stag = !inv && a12 < low && p12 < low && a12 < p12 + SWAP.grow * sp;  
  const L = cands(s, job, SWAP.max, 50);
  return { job, m, a12: Math.round(a12), p12: Math.round(p12), sp: Math.round(sp), stag, L };
}
export function swapOk(s) {
  const sj = s.sj; if (!on(s) || !SJ.slotLocked(s) || s.over || s.ended || (sj.active || []).length !== 1 || s.fullJob) return false;
  if (ageAt(s) > SWAP.ageTo || s.yb?.y?.ph === "on" || s.bet?.tarot?.ph === "on") return false;  
  const job = sj.active[0], A = (sj.swa || {})[job] || [0, -999]; if (SWAP_SKIP.has(job)) return false;
  if (A[0] >= SWAP.ask || s.t - A[1] < SWAP.again || !windOk(s, job)) return false;
  const I = swapInfo(s); if (I.m < SWAP.from || I.m > SWAP.to + (A[0] ? SWAP.again : 0)) return false;
  return I.stag && I.L.length > 0 ? I : false;
}
export function swapScene(s, I) {
  const y = Math.max(1, Math.round(I.m / 12)), old = N(I.job);
  const why = I.a12 <= 0 ? `지난 1년, ${jo(old, "은", "는")} 남는 게 거의 없었다. 그 전 해도 다르지 않았다.` : `지난 1년 평균 한 달 ${won(I.a12)}. 그 전 해도 비슷했다. 늘지 않는다.`;  
  const text = `밤 열한 시. ${old} ${y}년 차. 책상 위에 영수증이 쌓여 있다.\n\n${why}\n\n서랍에서 오래된 메모장을 꺼냈다. ${I.L.map((c) => c.n).join(", ")}. 예전에 적어 둔 이름들이 아직 거기 있다. ${old}에서 배운 것까지 들고 가면, 처음보다는 덜 헤맬 것이다.`;
  return { kind: "event", tag: "갈림길", title: "갈아타 볼까?", cine: "sj_swap", pace: "keep", text, onChoose: "sj_swap", sl: { k: "swap", job: I.job, ks: I.L.map((c) => c.k), a12: I.a12, sp: I.sp, stag: I.stag, m: I.m },
    choices: [...I.L.map((c) => ({ t: candLabel(c, "갈아탄다 → "), eff: {}, text: "" })), { t: `${jo(old, "을", "를")} 계속 판다`, eff: {}, text: "" }] };
}
function windDown(s, job) {
  const c0 = s.cash, L = [];
  try {
    if (job === "pr") for (const rm of [...(s.pr?.rooms || [])]) PR.closeRoom(s, rm.id);
    if (job === "airbnb") for (const u of [...(s.ab?.units || [])]) AB.close(s, u.id);
    if (job === "ucafe") for (const st of [...(s.uc?.stores || [])]) UC.close(s, st.id);
    if (job === "chicken") for (const st of [...(s.chicken?.stores || [])]) CHK.sellStore(s, st.id);
    if (job === "cs" && s.cs?.queue?.length) { L.push(`대기 고객 ${s.cs.queue.length}명은 아는 컨설턴트에게 소개했다`); s.cs.queue = []; }
  } catch (e) { console.warn("[갈아타기 정리]", e); }
  const d = Math.round(s.cash - c0); if (d) L.unshift(`${N(job)} 정리 ${d >= 0 ? "+" : "−"}${won(Math.abs(d))}`);
  return L;
}
 
function carry(s, old, k, m) {
  const L = [], T = [], pay = Math.round(Math.min(CARRY.payTo, Math.max(0, m)) * (CARRY.by[old] ?? CARRY.pay) * (s.pi || 1) / 10) * 10, cut = Math.max(0, +CARRY.cut || 0);
  const shop = WIND.has(old) && old !== "cs";  
  const cl = old === "club";  
  if (pay > 0) { s.cash += pay; addMoney(s, "inc", "투잡 정리금", pay); L.push(`${N(old)} 정리금 +${won(pay)} · ${cl ? "단톡방과 의자를 넘겼다" : shop ? "집기와 단골 명단을 넘겼다" : "장비와 자료를 넘겼다"}`); T.push(cl ? "단톡방은 제일 오래된 회원이 이어받았다. 의자와 이름표 값이라며 봉투를 하나 줬다." : shop ? "집기와 비품은 중고로 넘겼고, 단골 명단은 자리를 이어받은 사람이 값을 치르고 가져갔다." : "쓰던 장비와 모아 둔 자료는 같은 일을 시작하는 후배가 값을 치르고 가져갔다."); }
  if (cut > 0) { (s.sj.swc = s.sj.swc || {})[k] = { f: old, t: s.t, m, cut }; L.push(`따라온 단골 · ${N(k)} 부대비용 −${Math.round(cut * 100)}${D.CUT_U}`); T.push(`단골 몇은 새 명함을 받아 갔다. "새로 하시는 것도 한번 볼게요."`); }
  return { L, txt: T.length ? `\n\n${T.join(" ")}` : "" };
}

 
export function month(s, r, notes, scenes) {
  if (!on(s) || s.over || s.ended) return;
  const sj = s.sj;
   
  if (sj.u2 && !sj.u2.old && sj.u2.nj && sj.u2.mt == null && SJ.isActive(s, sj.u2.nj)) { const sc = mentorOf(s, r, sj.u2.nj); notes.push(mtrLine()); if (sc) scenes.push(sc); return; }
  if (!SJ.slotLocked(s) || busy(s, scenes)) return;
  if (openOk(s)) { sj.u2a = { n: (sj.u2a?.n || 0) + 1, t: s.t }; scenes.push(openScene(s)); return; }
  const I = swapOk(s); if (I) { const A = (sj.swa = sj.swa || {}); A[I.job] = [((A[I.job] || [0])[0] || 0) + 1, s.t]; scenes.push(swapScene(s, I)); }
}

 
export const SL_CHOOSE = {
  sj_open2(s, r, i, okv, sc0) {
    const sj = s.sj, pn = !!(sc0?.sl?.pn || sj.u2?.pn);   if (i !== 0) return [pn ? "지금은 취미 하나에 집중" : "지금 투잡에 집중"];
    sj.u2 = { t: s.t, ...(pn ? { pn: 1 } : {}) }; sj.addT = s.t;  
    log(s, pn ? "내가 만든 취미에 다른 일을 섞어 보기로 했다." : "15년을 지나 새 투잡에 도전하기로 했다.", "work");
    s._sceneText = pn ? "화이트보드에 선을 하나 그었다. 취미에서 다른 일로." : "메모장을 다시 폈다. 그동안 모아 둔 이름과 숫자들이 그대로 있었다.";
    const sc = pickScene(s, pn ? sc0?.sl?.pre : null); if (sc) s.sceneQ.unshift(sc);
    return [`투잡 칸 ${SJ.slots(s)}개`];
  },
  sj_pick2(s, r, i, okv, sc) {
    const k = sc?.sl?.ks?.[i];
    if (!k) { s._sceneText = "서두를 것 없다. 마음이 정해지면 그때 시작하자."; return ["투잡 탐색에서 언제든 시작할 수 있어요"]; }
    if (!SJ.isFound(s, k)) SJ.found(s, k, "메모장에서 다시 꺼냄");
    const res = SJ.start(s, k); if (!res.ok) { s._sceneText = res.msg; return []; }
    const nth = out_(s) ? "두 번째 일" : "세 번째 출근";
    s._sceneText = `${jo(N(k), "으로", "로")} 정했다. ${nth}이 생겼다. 전체 메뉴에 ${N(k)} 칸이 열렸다.`;
    const m = mentorOf(s, r, k); if (m) s.sceneQ.unshift(m);
    return [`${N(k)} 시작`, mtrLine(), ...(res.hid || []).map((x) => `숨은 특성: ${x}`)];
  },
  sj_swap(s, r, i, okv, sc) {
    const S = sc?.sl || {}, k = S.ks?.[i], old = S.job;
    if (!k || !old || !SJ.isActive(s, old)) { s._sceneText = "한 우물을 더 파 보기로 했다. 메모장은 다시 서랍으로."; return [`${N(old)} 계속`]; }
    const m0 = Math.max(0, s.t - Math.max(SJ.backT0(s, old), s.sj.onT?.[old] ?? -1e9));  
    if (!SJ.mainPlay(k) || SJ.isActive(s, k) || SJ.startLock(s)) { s._sceneText = "막상 옮기려니 아직 때가 아니었다. 하던 일을 그대로 한다."; return [`${N(old)} 계속`]; }  
    const L = windDown(s, old), st = SJ.stop(s, old);
    if (!st.ok) { s._sceneText = `아직은 정리할 게 남았다. ${st.msg}`; return []; }
    if (!SJ.isFound(s, k)) SJ.found(s, k, "갈아타며");
    const res = SJ.start(s, k); if (!res.ok) { s._sceneText = res.msg; return L; }
    const p = SJ.rp(s, k); p.prep = Math.max(p.prep || 0, 2); p.swp = s.t;
    const CL = carry(s, old, k, m0);
    const sj = s.sj; sj.swN = (sj.swN || 0) + 1; sj.swT = s.t; sj.swF = old;
    log(s, `${jo(N(old), "을", "를")} 정리하고 ${jo(N(k), "으로", "로")} 갈아탔다.`, "work");
    s._sceneText = `${jo(N(old), "을", "를")} 정리했다. 새 명함을 팠다. ${N(k)}.\n\n${N(old)}에서 익힌 손님 다루는 법, 장부 보는 눈은 어디 가지 않는다.${CL.txt}`;
    return [...L, ...CL.L, `${N(k)} 시작`, `갈아타기 특전 · 준비 2/3 · 첫 2년 배우는 속도 +${Math.round((SJ.BOOST.w.spd - 1) * 100)}%`, ...(res.hid || []).map((x) => `숨은 특성: ${x}`)];
  },
};

 
 
export function openMix(s, pre) {
  if (!(D.PIONEER_ON && D.PN4_ON) || !on(s)) return null; const sj = s.sj;
  if (!sj.u2) { sj.u2 = { t: s.t, pn: 1 }; sj.addT = s.t; log(s, "내가 만든 취미에 다른 일을 섞어 보기로 했다.", "work"); }
  return pickScene(s, pre);
}
 
 
export function botPick(s, sc) {
  const S = sc.sl || {};
  if (sc.onChoose === "sj_open2") return 0;
  if (sc.onChoose === "sj_pick2") return 0;
  if (sc.onChoose === "sj_swap") { const go = S.a12 < SWAP.stag * S.sp, to = typeof process !== "undefined" ? process.env?.SWTO : null;
    if (go && to && S.ks?.length && to !== S.job && SJ.mainPlay(to)) S.ks[0] = to;  
    return go ? 0 : sc.choices.length - 1; }
  return null;
}
 
export function demo(s, kind) {
  s.flags.noProbation = false; delete s.sj.u2; delete s.sj.u2a; delete s.sj.swa;
  const job = s.sj.active[0] || "pr";
  while (s.sj.active.length > 1) s.sj.active.pop();
  for (const k of ["tarot", "webnovel", "cs"]) if (k !== job) SJ.found(s, k);
  if (kind === "swap") return swapScene(s, { job, m: 60, a12: 40, p12: 60, sp: monthlySpend(s), stag: true, L: cands(s, job, SWAP.max, 50) });
  if (kind === "pick") { s.sj.u2 = { t: s.t }; return pickScene(s); }
  return openScene(s);
}
