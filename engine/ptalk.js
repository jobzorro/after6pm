 
 
 
 
 
import * as GEN from "../gen/data.js"; import * as SAY from "./say.js";
import { eased } from "./banmal.js"; import * as WL from "./wedline.js";  
const PT = GEN.PLACE_TALK || {};
 
const PQA = GEN.PLACE_QA || {}, HQA = GEN.HOOK_QA || {}, MAN = GEN.TALK_MANNER || {};
const STY = ["솔직", "다정", "농담", "진지"], QA_MEM = 16  ;  
const WORKY = /야망|열정/;
const ONLINE = new Set(["app", "chat", "market", "hbon"]);  
const MARKET_JOB = new Set(["cs", "vibe", "tarot", "tutoring"]);
const hashN = (str) => { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const batchim = (w) => { const ch = String(w).charCodeAt(String(w).length - 1); return ch >= 0xac00 && ch <= 0xd7a3 && (ch - 0xac00) % 28 > 0; };
const voc = (w) => `${w}${batchim(w) ? "아" : "야"}`;
const given = (s) => { const nm = String(s.me.name || "나"); return /^[가-힣]{3}$/.test(nm) ? nm.slice(1) : /^(남궁|황보|제갈|선우|독고|사공|서문)[가-힣]{2}$/.test(nm) ? nm.slice(2) : /^[가-힣]{4}$/.test(nm) ? nm.slice(1) : nm; };  

export const has = (k) => !!PT.places?.[k];
export const nameOf = (k) => PT.places?.[k]?.n || "";
 
 
 
const OWNER = { kids: /키즈카페/, realty: /공인중개|중개사|관리사무소|관리소장|건물주|세무사|이삿짐|청소|시공|관리회사/, gym: /트레이너|헬스장|PT/, center: /취업지원센터|컨설턴트|교수|강사|너튜버|헤드헌터|서치펌|인사/, pub: /포차|포장마차/, cafe: /바리스타|카페 알바|로스터리/, apt: /관리사무소|관리소장|세차|청소|이삿짐|경찰|도배|시공/, rooftop: /바텐더/ };  
const PARENT = /싱글대디|싱글맘|아이 아빠|아이 엄마|애 아빠|애 엄마|육아|학부모/;  
const STUDENT = /학생|취준|준비생|과대|휴학|새내기|학년|졸업반|복학/;
export const isParent = (c) => !!c && ((c.single === false && (c.age || 0) >= 30) || PARENT.test(`${c.job || ""} ${c.tagline || ""}`));
const who = (c, key) => { if (!c) return true; if (OWNER[key]?.test(c.job || "")) return false; if (key === "kids" && !isParent(c)) return false; if ((key === "hb_mentor" || key === "gate") && STUDENT.test(c.job || "")) return false; return true; };
 
const HI = /^(?:…?(?:어|야|오|아)?|맞[죠지]|왔어요?|왔냐|오셨어요|너도 왔어|늦었네|오늘도 (?:왔|나왔|오셨)(?:네요|어요)|.*(?:보|만나|뵙|마주치)네요)\?$/, WANT = /(?:들려 ?줘|말해 ?줘|얘기 좀 (?:해|들)|좀 봐 ?줘|알려 ?줘요?\.|물어보는 거)/;
export const sentOf = (t) => (String(t || "").match(/[^.?!…]+[.?!…]*["'”’)]*|[.?!…]+/g) || []).map((x) => x.trim()).filter(Boolean);
const askSent = (x, call) => { let y = String(x).replace(/^\([^)]*\)\s*/, ""); for (const c of [call, "{call}"]) if (c) y = y.split(c).join("").trim(); y = y.replace(/^[,!.\s]+/, "").replace(/^(?:어|야|오|아)[,.!]?\s+/, "").replace(/^[,!.\s]+/, ""); return WANT.test(y) || (/\?/.test(y) && !HI.test(y.replace(/\s+\?/, "?"))); };
export const isAsk = (t, call) => sentOf(t).some((x) => askSent(x, call));
 
export const beforeAsk = (t) => { const L = sentOf(t), i = L.findIndex((x) => askSent(x)); const o = (i < 0 ? L : L.slice(0, i)).join(" "); return o.replace(/\{call\}/g, "").replace(/[^가-힣]/g, "").length >= 4 ? o : ""; };
const stateOf = (L) => { const a = (L || []).filter((t) => !isAsk(t)); return a.length ? a : (L || []).map(beforeAsk).filter(Boolean); };  
const JON = /(?:(?<!필)요|니다|죠|세요)(?=[.?!~…,"'\s]|$)|니까(?=[.?!~…"']|$)/; export const isJon = (t) => JON.test(String(t || ""));  
 
export const cur = { s: null };  
const newMan = (r, L) => { const U = cur.s ? ((cur.s.say ||= {}).mn ||= []) : [], F = L.filter((x) => !U.includes(x)), o = r.pick(F.length ? F : L); if (cur.s) { cur.s.say.mn = [...U.filter((x) => x !== o), o].slice(-160); } return o; };
export function manner(r, c, q, online) {
  if (online === "hbon" && MAN.video) return newMan(r, MAN.video["q" + q] || [""]);  
  const P = c?.personality || [], G = MAN.groups || {}, ks = Object.keys(G).filter((k) => (G[k].p || []).some((w) => P.includes(w))), g = G[ks.length ? r.pick(ks) : MAN.def] || null, L = g?.[(online ? "on" : "q") + q];
  const cs = cur.s, hurt = !online && c?.id && cs?.saga?.rv?.id === c.id && (cs.saga.R?.h || []).some((x) => x.t === "깁스" && cs.t - x.at < 6), L2 = hurt ? L?.filter((x) => !/손|쥐|쥔|만지|매만|꼬다|만세|소매|컵|긁|단추|휴대폰|안는다/.test(x)) : L;  
  return L2?.length ? newMan(r, L2) : "";
}
const mixMan = (re, man, r) => { const m = /^("[^"]*")(?:\s+(\S[\s\S]*))?$/.exec(re); if (!man || !m) return re; if (m[2] && /"/.test(m[2])) return re; return m[2] && !r.chance(0.6) ? re : `${m[1]} ${man}`; };  
export function keyOf(s, sp, D, id, CH) { if (!sp) return null; if (String(sp).startsWith("hb_") && s.era?.pandemic > 0 && has("hbon")) return "hbon"; if (D.SPOTS[sp]?.loc === "office") return "office"; if (sp === "kids" && !(s.fam?.kids || []).some((k) => s.t - k.born >= 24 && s.t - k.born < 120)) return null;  
  if (sp === "app" && Object.values(s.rel || {}).some((x) => x.lover || x.spouse)) return null;  
  if ((sp === "market" || sp === "chat") && id && CH) { const c = CH[id], x = s.rel?.[id]; if (c?.rank || c?.team || c?.co || (x?.pm !== sp && (x?.pm || known(s, x)))) return null; }  
  if (sp === "app" && id && s.rel?.[id] && !CH?.[id]?.rank && !CH?.[id]?.co) { const x = s.rel[id]; if (x.pm !== "app" && (x.pm || x.bond || known(s, x))) return null; }  
  if (sp === "market" && !(s.sj?.active || []).some((j) => MARKET_JOB.has(j))) return null;  
  if (id && CH && !who(CH[id], sp)) return null; if (sp === "kids" && s.rel?.[id]?.lover && Object.values(s.rel).some((x) => x.spouse)) return null;   if (sp === "parents" && !((s.fam?.parents ?? 100) > 0)) return null; return has(sp) ? sp : null; }  

export function relKind(s, id, X) {
  const c = X.CHAR[id], x = s.rel[id] || {}, d = X.charAge(s, c) - X.ageNow(s);
  if (x.lover || x.spouse) return "lover";
  if (/동기/.test(c.job || "") && Math.abs(d) <= 1) return "pal";
  if (eased(s, id) && d <= 8) return "pal";  
  const jon = (GEN.LOVE_T?.jon || []).includes(id);  
  const jon1 = jon || isJon(c.lines?.hello || "");  
  if (!jon1 && x.bm && Math.abs(d) <= 1 && !(c.rank && X.CT.sameCo(s, id))) return "pal";  
  if (!!c.rank || X.FIT.isCoWorker(id)) { if (X.CT.sameCo(s, id)) return "co"; if (X.CT.everMate(s, id)) return "exco"; }  

  if (c.senior && d >= 0) return "mentor";  
  if (!jon1 && Math.abs(d) <= 1 && (x.aff || 0) >= 45) return "pal";
  return "plain";
}
const OWN_BAN = new Set(["c094", "c049"]);  
function callOf(s, id, kind, key, X) {
  const c = X.CHAR[id], x = s.rel[id] || {}, g = given(s), d = X.charAge(s, c) - X.ageNow(s);
  if (/후배$/.test(X.HL.bondLabel?.(s, id) || "") && (kind !== "lover" || (X.jonOf?.(id, s) && !X.HL.DEF?.[id]  ))) return s.rel[id]?.spouse ? `${g} 씨` : "선배";  
  if (x.menteeT != null && kind !== "lover" && kind !== "pal") return "선생님";  
  if (kind === "lover" && X.jonOf?.(id, s)) return `${g} 씨`;  
  if (kind === "pal" || kind === "lover") return voc(g);
  if (kind === "co" || kind === "exco") return c.rank === "junior" ? "선배" : X.callName(s, c);  
  if (ownBan(s, c, id, kind, X)) return d <= 15 ? voc(g) : `${g} 씨`;    
  if (d <= -8) return (x.aff || 0) >= 45 ? (c.gender === "F" ? (s.me.gender === "F" ? "언니" : "오빠") : (s.me.gender === "F" ? "누나" : "형")) : "선배님";
  return /^hb(?:_|on$)/.test(key) ? `${g} 님` : `${g} 씨`;
}
 
const ownBan = (s, c, id, kind, X) => kind !== "lover" && kind !== "pal" && (OWN_BAN.has(id) ? kind === "plain" || kind === "mentor" : !!c.lines?.hello && (eased(s, id) || !isJon(c.lines.hello)) && (eased(s, id) || !X.jonOf?.(id, s)));
 
const peerBan = (c, id, x, own, s) => own && !OWN_BAN.has(id) && (c.age ?? 27) - 27 < 5 && known(s, x);
 
const FIRSTY = /^(?:\([^)]*\)\s*)?안녕하세요\.|늘 그 자리 앉으시는 분|자주 뵙네요|뵌 것 같|얼굴이 익|여기 다녀요\?|처음이(?:네요|죠)|줄 몰랐|이 동네 사세요|이 방 처음|편하게 올려요|닉네임이 재밌|글 보고 1:1|읽기만 하는 사람|앱에서 만난|소개 글에 '안 되는|친구가 여기 추천|비슷한 글을 열 개|자기소개에 떡볶이|인사말을 세 번|여기서 뵌|혼자 오셨어요\?|오늘 그 매물|첫 손님|매칭돼서 반가|사진 속 바다|답장 주셔서|프로필/, FIRSTME = /초보라서|처음이라|처음이시면|오늘 하루 잘 보내셨|주말엔 보통|프로필 사진|시간 가는 줄 몰랐|사는 동네|사진이랑 실물|이 동네 사세요|여기 자주 오세요|아직 적응 중|어떻게 시작하셨|여기 자리 (?:있어요|앉아도)|뭐 준비하세요|무슨 스터디 하세요|늘 집중하고 계시|지나가던 길이세요/;  
const oldTalk = (on, L) => { if (!on) return L; const q = L.filter((o) => !FIRSTME.test(o.t || "")); return q.length ? q : L; };
 
const EXT = [
  ["{call}. 여기서 보네요. 모른 척할까 하다가 그게 더 이상해서요.", "{call}. 여기서 보네. 모른 척할까 하다가 그게 더 이상해서."],
  ["{call}, 잘 지내는 것 같아서 다행이에요. 진심이에요. 반쯤은.", "{call}, 잘 지내는 것 같아서 다행이야. 진심이야. 반쯤은."],
  ["인사는 할 수 있는 사이죠, 우리? 거기까지는 연습해 왔어요.", "인사는 할 수 있는 사이지, 우리? 거기까지는 연습해 왔어."],
  ["{call}, 전에 준 우산이 아직 우리 집에 있어요. 비 올 때마다 봐요.", "{call}, 전에 준 우산이 아직 우리 집에 있어. 비 올 때마다 봐."],
];
const EXO = [
  ["\"잘 지냈어요? 얼굴 보니까 마음이 놓여요.\"", "\"잘 지냈어? 얼굴 보니까 마음이 놓인다.\"", "\"네. 저도요.\" 대답이 짧다. 그래도 피하지는 않는다.", "\"응. 나도.\" 대답이 짧다. 그래도 피하지는 않는다."],
  ["\"오늘 좀 춥죠? 옷 따뜻하게 입어요.\"", "\"오늘 좀 춥지? 옷 따뜻하게 입어.\"", "\"그쪽도요.\" 날씨 이야기는 한 번 오가고 끝났다.", "\"너도.\" 날씨 이야기는 한 번 오가고 끝났다."],
  ["\"우리 그때 왜 헤어졌던 거예요?\"", "\"우리 그때 왜 헤어졌던 거야?\"", "\"그걸 여기서요?\" 시계를 한 번 보고 먼저 일어났다.", "\"그걸 여기서?\" 시계를 한 번 보고 먼저 일어났다."],
];
 
const EXO3 = ["\"우리 그때 왜 잘 안 됐을까요?\"", "\"우리 그때 왜 잘 안 됐을까?\"", "\"그걸 여기서요?\" 시계를 한 번 보고 먼저 일어났다.", "\"그걸 여기서?\" 시계를 한 번 보고 먼저 일어났다."];
const known = (s, x) => (x?.aff || 0) > 30 || (x?.met != null && s.t - x.met >= 6);  
 
const NEARX = /안녕하세요|뵈니|뵙|오셨|계시|하셨어요|드셔 보셨|하세요\?|하실래요|도와드릴|힘드네요|준비하|정액권|끊으셨|보셨어요|가세요|누구 주실/;
const LOVEMID = [
  { t: "\"오늘 저녁은 뭐 먹을까요?\"", tb: "\"오늘 저녁은 뭐 먹을까?\"", re: "\"따뜻한 거요.\" 그래 놓고 차림표를 3분째 넘긴다.", rb: "\"따뜻한 거.\" 그래 놓고 차림표를 3분째 넘긴다." },
  { t: "\"밥은 먹었어요?\"", tb: "\"밥은 먹었어?\"", re: "\"그 말 할 줄 알고 안 먹었어요.\" 가방에서 초콜릿이 먼저 나온다.", rb: "\"그 말 할 줄 알고 안 먹었지.\" 가방에서 초콜릿이 먼저 나온다." },
  { t: "\"피곤해 보여요. 오늘은 일찍 들어가요.\"", tb: "\"피곤해 보인다. 오늘은 일찍 들어가자.\"", re: "\"십 분만 더요.\" 말하고 삼십 분을 있었다.", rb: "\"십 분만 더.\" 말하고 삼십 분을 있었다." },
  { t: "\"들어올 때 옷 보고 먼저 알아봤어요.\"", tb: "\"들어올 때 옷 보고 먼저 알아봤어.\"", re: "\"이 옷 세 번째 입었거든요.\" 소매를 한 번 내려다본다.", rb: "\"이 옷 세 번째 입었거든.\" 소매를 한 번 내려다본다." },
  { t: "\"주말에 장 보러 같이 가요.\"", tb: "\"주말에 장 보러 같이 가자.\"", re: "\"사과만 사기로 해요.\" 지난번에도 사과만 사기로 했다.", rb: "\"사과만 사기로 해.\" 지난번에도 사과만 사기로 했다." },
];
const nearL = (on, kind, L) => { if (on || kind !== "lover") return L; const q = L.filter((o) => !NEARX.test(o.t || "")); return q.length ? q : L; };
const fill = (t, m) => String(m.fork ? m.fork(t) : t || "").replace(/\{call\}/g, m.call).replace(/\{name\}/g, m.name).replace(/\{rank\}/g, m.rank).replace(/\{place\}/g, m.place);
 
const NEWS = /다면서요|다며\?|소문|다는 얘기|다고 해서 놀|다길래|는다는 거 들|대박 났|늘었던데|축하해|축하드|소식 들었/;
const newsOk = (s, h, id, X) => { if (s.hkL?.["n:" + h + ":" + id] != null) return false; if (h === "me_sj") return Math.max(0, ...(s.sj?.active || []).map((j) => s.t - X.SJ.backT0(s, j))) < 12; if (h === "me_promo") return s.cal <= 4; if (h === "me_boss" || h === "me_quit") return s.co?.exitT == null || s.t - s.co.exitT < 12; return true; };
const told = (s, h, id) => { if (/^me_/.test(h)) (s.hkL ||= {})["n:" + h + ":" + id] = s.t; };
 
const OLDPAL = /애들이 네 안부|우리 엄마가 네|우리 이모가|팔로워 열 명일 때|내 근황은 아무도|우리 단톡방|나한테도 그렇게 끊었|화요일 친구|나는 이제 안 챙겨도|네 결혼사진 볼 때마다/;
const palOk = (s, id, t, X) => { const x = s.rel?.[id] || {}; return !OLDPAL.test(t) || !!x.bond || x.met == null || s.t - x.met >= 24 || /동기/.test(X.CHAR[id]?.job || ""); };
const THING = ["계란말이", "어묵", "닭똥집", "우동", "막걸리"];
const hookL = (k, ban, r, news = true, okT = null) => { const H = PT.hooks?.[k]; let L = H && (ban ? H.b || H.y : H.y); if (L && !news) L = L.filter((t) => !NEWS.test(t)); if (L?.length && okT) { const q = L.filter(okT); if (!q.length) { r.next(); return ""; } L = q; } return L?.length ? r.pick(L) : ""; };

const HK_REST = 5;  
 
function hooksOf(s, r, id, kind, key, X) {
  const c = X.CHAR[id], hobby = key.startsWith("hb_"), hid = hobby ? key.slice(3) : null, quit = s.co.quit || s.co.fired, th = []; let me = [];
  if (kind !== "lover") {
    if (hobby && s.hb?.cnt) { const lv = X.SJ.hbLv(s, hid); if (lv >= X.SJ.HB_KNOWALL) me.push("me_hbHead"); else if (lv >= X.SJ.HB_LEAD) me.push("me_hbStaff"); else if ((s.hb.cnt[hid] || 0) <= 1) me.push("me_hbNew"); }
    if (quit && kind === "exco") me.push((s.sj.active || []).length ? "me_boss" : "me_quit");
    if (!quit && s.t - (s.co.newT ?? -99) >= 12   && (s.co.rank || 0) >= 1 && (s.co.yrsRank || 0) < 1 && (kind === "co" || kind === "exco" || kind === "pal")) me.push("me_promo");
    if ((s.ins?.f || 0) >= 10000) me.push("me_igBig");
    if (kind !== "co" && !quit && (s.sj.active || []).length && !(s.rv?.list || []).some((q) => q.who === id) && s.saga?.rv?.id !== id  ) me.push("me_sj");
    if (s.fam?.marriedT != null && s.t - s.fam.marriedT < 12) me.push("me_newlywed");
    if ((s.fam?.kids || []).some((k) => s.t - k.born < 24)) me.push("me_baby");
    if (Object.entries(s.rel).some(([k, y]) => y.lover && k !== id)) me.push("me_lover");
  }
  
  if (ONLINE.has(key)) me = me.filter((h) => !/^me_(?:lover|quit|newlywed|baby)$/.test(h) && !(key === "market" && h === "me_sj"));  
  if (kind === "exco" && !(s.co.move && !quit)   && (quit || s.t - (s.co.newT ?? -99) < 24)   && s.t - (s.hkL?.th_ex ?? -99) >= HK_REST) th.push(quit ? "th_leftMe" : "th_oldCo");
  if (hobby && (s.hb.cnt[hid] || 0) <= 3 && hashN(id + hid) % 3 === 0) th.push("th_regular");
  const d = Math.abs(X.charAge(s, c) - X.ageNow(s)); if (d === 12 && s.t - (s.rel[id]?.met ?? s.t) >= 1 && r.chance(0.3)) th.push("age_tti");  
  const out = [];
  if (me.length && r.chance(0.7)) { const T = s.hkL || {}, L = me.filter((h) => s.t - (T[h] ?? -99) >= HK_REST); if (L.length) { out.push(L[0]); (s.hkL ||= {})[L[0]] = s.t; } }  
  if (th.length && r.chance(out.length ? 0.35 : 0.6)) { out.push(th[0]); if (/^th_(leftMe|oldCo)$/.test(th[0])) (s.hkL ||= {}).th_ex = s.t; }
  return out;
}

 
export function scene(s, r, id, key, X) {
  const P = PT.places?.[key], c = X.CHAR[id], x = s.rel[id]; if (!P || !c || !x) return null;
  if (X.D.PT_QA_ON) return sceneQ(s, r, id, key, X);  
  const kind0 = relKind(s, id, X), seen = (x.pa || {})[key] || 0, kind = kind0 === "co" && !seen ? "co1" : kind0;
  const d = X.charAge(s, c) - X.ageNow(s), own = ownBan(s, c, id, kind, X), theyBan = own || (kind === "lover" && !X.jonOf?.(id, s)) || kind === "pal", meBan = (theyBan && !own) || peerBan(c, id, x, own, s) || (kind === "lover" && c.rank === "junior") || (c.rank === "junior" && /^(?:co1?|exco)$/.test(kind))   || (kind === "plain" && d <= -3 && (x.aff || 0) >= 45);
  const m = { call: callOf(s, id, kind0, key, X), name: c.name, rank: X.D.RANKS[s.co.rank || 0]?.n || "", place: P.n, fork: (t) => X.FIT.fork(s, String(t || "")) };
  const working = !(s.co.quit || s.co.fired) && !X.onLeave?.(s), work = working && kind0 === "co" && !ONLINE.has(key) && WORKY.test((c.personality || []).join(" "));  
  const openL = own && c.lines?.hello ? [c.lines.hello] : (kind === "lover" && X.jonOf?.(id, s) && P.open?.lover_p) || P.open?.[kind] || P.open?.plain || [];  
  const wlh = WL.hello(s, id); let open = wlh && r.chance(0.6) ? wlh : work && PT.workFan?.open?.length && r.chance(0.4) ? r.pick((theyBan && PT.workFan.openb) || PT.workFan.open) : openL.length ? r.pick(openL) : "";  
  const life = X.HL.isAway?.(s, id) ? "" : X.HL.cur(s, id, "hello");  
  const hks = life ? [] : hooksOf(s, r, id, kind0, key, X), hk = hks.map((h) => { const nw = newsOk(s, h, id, X); told(s, h, id); return hookL(h, theyBan, r, nw, (t) => palOk(s, id, t, X)); }).filter(Boolean);
  if (life) open = life; else if (hks.includes("me_hbNew")) open = "";  
  open = [open, ...hk].filter(Boolean).map((t) => fill(t, m)).join(" ");
  const fit = (o, q) => ({ t: fill(meBan ? o.tb || o.t : o.t, m), re: fill(theyBan ? o.rb || o.re : o.re, m), q });
  const oldR = !!x.lover || !!x.spouse || known(s, x), good = nearL(ONLINE.has(key), kind0, oldTalk(oldR, goodOf(s, P))), mid = kind0 === "lover" && !ONLINE.has(key) ? LOVEMID : oldTalk(oldR, P.mid || []), bad = oldTalk(oldR, P.bad || []), wb = bad.filter((o) => o.k === "work"), nb = bad.filter((o) => o.k !== "work");
  if (!good.length || !mid.length || !bad.length) return null;
  let opts;
  const badL = working ? bad : nb.length ? nb : bad;  
  if (work && wb.length) { const w = fit(r.pick(wb), 2); const fr = PT.workFan?.[theyBan ? "rb" : "re"]; if (fr?.length) w.re = fill(r.pick(fr), m); opts = [w, fit(r.pick(mid), 1), fit(r.pick(nb.length ? nb : bad), 0)]; }
  else opts = [fit(r.pick(good), 2), fit(r.pick(mid), 1), fit(r.pick(badL), 0)];
   
  if (!theyBan && kind0 !== "lover" && c.likes?.length && r.chance(0.3)) { const lk = r.pick(c.likes); const L = X.TRE.like; opts[1] = { t: SAY.about(s, lk, meBan), re: `${String(L?.length ? r.pick(L) : `"어, 그거 진짜 좋아하는데! 어떻게 알았어요?"`).replace(/\{lk\}/g, lk).replace(/\{n\}/g, c.name)}${/^(app|chat|market)$/.test(key) ? "" : " 눈이 반짝였다."}`, q: 2, lk }; }
  const order = opts.map((o) => [o, r.range(0, 1)]).sort((a, b) => a[1] - b[1]).map((z) => z[0]);
  const base = 3 + s.st.charm / 25;
  x.pa = { ...(x.pa || {}), [key]: seen + 1 }; x.pl = key; x.plT = s.t; if (!x.pm) x.pm = key;  
  return { kind: "event", who: id, expr: x.aff >= 45 ? "smile" : "neutral", tag: "대화", title: `${c.name}에게 말 걸기`, pt: key, onChoose: "talk_pick",
    text: `${open ? `{${id}}"${open}" ` : ""}무슨 얘기를 할까?${kind0 === "lover" || x.spouse ? "" : " (어디서 만났는지 떠올려 보세요)"}`, tq: order.map((o) => o.q),
    choices: order.map((o) => ({ t: o.t, eff: { aff: o.q === 2 ? Math.round(base + 4) : o.q === 1 ? Math.round(base) : -3, mental: o.q === 2 ? 2 : o.q ? 0 : -1 }, text: o.re, ...(o.lk && X.D.LOVE_TENSION_ON ? { lvLearn: ["l", o.lk] } : {}) })) };
}
const DOC_JOB = ["cs", "vibe", "webnovel"], workQ = (s, o) => !o.w || (s.sj?.active || []).some((j) => DOC_JOB.includes(j))  , goodOf = (s, P) => { const G = P.good || [], L = G.filter((o) => (!o.w || (s.sj?.active || []).some((j) => DOC_JOB.includes(j))) && !(o.no && (s.sj?.active || []).includes(o.no))  ); return L.length ? L : G; };  
 
 
const okQ = (o, ban) => !!(o && (ban ? o.qb || o.q : o.q) && STY.every((k) => o.a?.[k]?.t && o.a[k].re) && o.a?.off?.t);
function pickQ(L, rec, r, s, key) {  
  const pr = (s?.say?.["pq:" + key] || []); let a = L.filter((o) => !rec.includes(o.id)); if (s) { const U = ((s.say ||= {}).tq ||= []), f = a.filter((o) => !U.includes(o.id)); if (f.length) a = f; else { const nq = s.say.tqn || {}; a = a.filter((o) => (nq[o.id] || 0) < 2).sort((p, q) => U.indexOf(p.id) - U.indexOf(q.id)).slice(0, 3); if (!a.length) return null; } }   { const b = a.filter((o) => !pr.includes(o.id)); if (b.length) a = b; }   if (a.length) { const o = r.pick(a); if (s) (s.say ||= {})["pq:" + key] = [...pr.filter((x) => x !== o.id), o.id].slice(-10); return o; }
  const b = L.slice().sort((p, q) => rec.indexOf(p.id) - rec.indexOf(q.id))[0]; return b && rec[rec.length - 1] !== b.id ? b : null;
}
const WORKQ = /회사|업무|회의|야근|보고서|팀장|연봉/, AGAIN = /미리 알아 두려|지난번|지난주|저번|지난달|또 |이번에도|오늘도|(?<!오)늘 |평소|그때|도 (?:나)?왔/;
function sceneQ(s, r, id, key, X) {
  cur.s = s;
  const P = PT.places[key], c = X.CHAR[id], x = s.rel[id], on = ONLINE.has(key);
  const kind0 = relKind(s, id, X), seen = (x.pa || {})[key] || 0, kind = kind0 === "co" && !seen ? "co1" : kind0;
  const d = X.charAge(s, c) - X.ageNow(s), own = ownBan(s, c, id, kind, X), theyBan = own || (kind === "lover" && !X.jonOf?.(id, s)) || kind === "pal", meBan = (theyBan && !own) || peerBan(c, id, x, own, s) || (kind === "lover" && c.rank === "junior") || (c.rank === "junior" && /^(?:co1?|exco)$/.test(kind))   || (kind === "plain" && d <= -3 && (x.aff || 0) >= 45);
  const m = { call: callOf(s, id, kind0, key, X), name: c.name, rank: X.D.RANKS[s.co.rank || 0]?.n || "", place: P.n, fork: (t) => X.FIT.fork(s, String(t || "")) };
  const working = !(s.co.quit || s.co.fired) && !X.onLeave?.(s), work = working && kind0 === "co" && !on && WORKY.test((c.personality || []).join(" "));
  const oldR = !!x.lover || !!x.spouse || known(s, x), good = nearL(ONLINE.has(key), kind0, oldTalk(oldR, goodOf(s, P))), mid = kind0 === "lover" && !ONLINE.has(key) ? LOVEMID : oldTalk(oldR, P.mid || []), bad = oldTalk(oldR, P.bad || []), wb = bad.filter((o) => o.k === "work"), nb = bad.filter((o) => o.k !== "work");
  if (!good.length || !mid.length || !bad.length) return null;
  const rec = x.pq || [], sty = X.styleOf(c), old = oldR; if (kind0 === "pal") x.bm = 1;
  const life0 = X.HL.isAway?.(s, id) ? "" : X.HL.cur(s, id, "hello"), lfH = (GEN.MORE_TALK && life0 && hashN(life0)) || 0, lf = x.lf?.h === lfH ? x.lf : null, lfOk = !lf || lf.n < 2 || s.t - lf.t >= 12, life = life0 && r.chance(0.45) && lfOk ?   (isAsk(life0) ? beforeAsk(life0) : life0) : "";  
  if (life) x.lf = { h: lfH, n: (lf?.n || 0) + 1, t: s.t };
  const hks = life ? [] : hooksOf(s, r, id, kind0, key, X), newbie = hks.includes("me_hbNew");
  let qa = null, pre = "", preH = "", HA = null, exT = 0;
  for (const h of hks) {  
    const nw = newsOk(s, h, id, X); told(s, h, id);
    const L = (HQA[h] || []).filter((o) => okQ(o, theyBan) && workQ(s, o) && (nw || !NEWS.test(o.q)) && !rec.includes(o.id) && !(s.say?.tq || []).includes(o.id) && (!o.rel || o.rel.includes(kind)) && (working || h !== "me_sj" || !/회사/.test(o.q))  );
    if (!qa && !pre && L.length && r.chance(0.6)) { qa = r.pick(L); continue; }
    const H = PT.hooks?.[h], S = ((theyBan ? H?.b || H?.y : H?.y) || []).filter((t) => !isAsk(t) && (nw || !NEWS.test(t))); if (!pre && !qa && S.length) { const S1 = S.filter((t) => palOk(s, id, t, X)); pre = S1.length ? r.pick(S1) : (r.next(), ""); if (pre) preH = h; }
  }
  if (!qa && !life && r.chance(0.85)) {
    let L = (PQA[key] || []).filter((o) => okQ(o, theyBan) && workQ(s, o) && (!o.rel || o.rel.includes(kind)) && !((newbie || !seen) && AGAIN.test(theyBan ? o.qb || o.q : o.q)) && !(kind0 === "exco" && seen && /_1$/.test(o.id)) && !(old && FIRSTY.test(o.q)));  
    if (work || !working) { const n = L.filter((o) => !WORKQ.test(o.a.off.t)); if (n.length > 1) L = n; }  
    qa = pickQ(L, rec, r, s, key);
  }
  const fit = (o, q, ban = theyBan) => ({ t: fill(meBan ? o.tb || o.t : o.t, m), re: fill(ban ? o.rb || o.re : o.re, m), q });
  const add = (re, q) => mixMan(re, manner(r, c, q, key === "hbon" ? key : on), r);  
  let open, opts;
  if (qa) {
    let q = String((theyBan ? qa.qb || qa.q : qa.q) || ""); const CL = /^(\([^)]*\)\s*)?\{call\}(?=[,!.\s])[,!.]?\s*/;  
    open = q;    
    const sub = sty.sub && sty.sub !== sty.fit ? sty.sub : r.pick(STY.filter((k) => k !== sty.fit));
    opts = [[sty.fit, 2], [sub, 1], ["off", 0]].map(([k, q2]) => { const o = fit(qa.a[k], q2); o.re = add(o.re, q2); o.k = k; return o; });
    x.pq = [...rec, qa.id].slice(-QA_MEM); { const U = ((s.say ||= {}).tq ||= []); s.say.tq = [...U.filter((q) => q !== qa.id), qa.id].slice(-400); const nq = (s.say.tqn ||= {}); nq[qa.id] = (nq[qa.id] || 0) + 1; }
  } else {
    const MO = kind0 === "mentor" && seen && !own && !theyBan && !on ? SAY.M().mentor_open || [] : [];   const S00 = (own ? stateOf(P.open?.pal)   : [...MO, ...stateOf((kind === "lover" && X.jonOf?.(id, s) && P.open?.lover_p) || (kind0 === "exco" && seen ? P.open?.plain : P.open?.[kind]) || P.open?.plain)]), S0 = ((a) => a.length || !old ? a : stateOf(P.open?.plain).filter((t) => !FIRSTY.test(t)))(S00.filter((t) => !(old && FIRSTY.test(t))))  , S1 = seen ? S0 : S0.filter((t) => !AGAIN.test(t)), S = seen || S1.length ? S1 : [];  
    const W = ((theyBan && PT.workFan?.openb) || PT.workFan?.open || []).filter((t) => !isAsk(t));  
    open = life || [pre, newbie ? "" : work && W.length && r.chance(0.4) ? r.pick(W) : S.length ? SAY.fresh(s, "po:" + key, S, r) : ""].filter(Boolean)[0] || "";  
    HA = !life && open === pre && /^th_(leftMe|oldCo)$/.test(preH) && PT.exA || null;   const ban = life ? !isJon(life) : theyBan, badL = working ? bad : nb.length ? nb : bad, g = (o, q) => { const z = fit(o, q, ban); z.re = mixMan(z.re, manner(r, c, q, key === "hbon" ? key : on), r); return z; };
    if (work && wb.length) { const w = fit(r.pick(wb), 2, ban), fr = PT.workFan?.[ban ? "rb" : "re"]; if (fr?.length) w.re = fill(r.pick(fr), m); opts = [w, g(r.pick(mid), 1), g(r.pick(nb.length ? nb : bad), 0)]; }
    else { const nw = (L) => { const q = L.filter((o) => !(x.pg || []).includes(hashN(o.t) % 99991)), o = SAY.fresh(s, "pg:" + id, q.length ? q : L, r); x.pg = [...(x.pg || []), hashN(o.t) % 99991].slice(-36); return o; }, sm = (L) => { const w = THING.filter((k) => open.includes(k)), q = w.length ? L.filter((o) => !w.some((k) => (o.t || "").includes(k))) : L; return q.length ? q : L; };     opts = [g(nw(sm(HA?.good || good)), 2), g(nw(sm(HA?.mid || mid)), 1), g(nw(sm(HA?.bad || badL)), 0)]; }
    if (!ban && kind0 !== "lover" && c.likes?.length && r.chance(0.6) && !HA) { const lk = r.pick(c.likes), L = X.TRE.like; opts[1] = { t: SAY.about(s, lk, meBan), re: add(String(L?.length ? r.pick(L) : `"어, 그거 진짜 좋아하는데! 어떻게 알았어요?"`).replace(/\{lk\}/g, lk).replace(/\{n\}/g, c.name), 2), q: 2, lk }; if ((s.pa?.L || []).some((o) => o?.id === id) || s.wy?.fr?.id === id) { const tb = theyBan; opts[1] = { ...opts[1], t: meBan ? `"지난번 ${lk} 얘기, 그 뒤로 어떻게 됐어?"` : `"지난번 ${lk} 얘기, 그 뒤로 어떻게 됐어요?"`, re: add(tb ? "\"안 그래도 그 얘기 하려고 했어. 더 있어.\"" : "\"안 그래도 그 얘기 하려고 했어요. 더 있어요.\"", 2) }; }   }  
  }
  open = fill(open, m);
  if (x.exT != null && !x.lover && !x.spouse && s.t - x.exT < 24) {  
    const tb = !X.jonOf?.(id, s), mb = tb || c.rank === "junior", e = EXT[(hashN(id) + s.t) % EXT.length]; qa = null;
    open = fill(tb ? e[1] : e[0], m); opts = EXO.map((o, i) => (i === 2 && x.loverSince == null ? EXO3 : o)).map((o, i) => ({ t: mb ? o[1] : o[0], re: tb ? o[3] : o[2], q: 2 - i }));
    exT = 1;
  }
  const order = opts.map((o) => [o, r.range(0, 1)]).sort((a, b) => a[1] - b[1]).map((z) => z[0]), base = 3 + s.st.charm / 25;
  x.pa = { ...(x.pa || {}), [key]: seen + 1 }; x.pl = key; x.plT = s.t; if (!x.pm) x.pm = key;
  return { kind: "event", who: id, expr: x.aff >= 45 ? "smile" : "neutral", tag: "대화", title: `${c.name}에게 말 걸기`, pt: key, onChoose: "talk_pick", ...(exT || Object.values(x.pa).reduce((a, b) => a + b, 0) < 4 ? { _ln: 1 } : {})  , ...(qa ? { qa: qa.id, qk: order.map((o) => o.k) } : {}),  
    text: `${open ? `{${id}}"${open}" ` : ""}${exT ? "뭐라고 말할까?" : qa ? "뭐라고 답할까? (어떤 사람인지 떠올려 보세요)" : HA ? "뭐라고 답할까?" : `${life ? "그 얘기를 한참 듣고 나니 이번엔 내 차례다. " : ""}무슨 얘기를 할까?${kind0 === "lover" || x.spouse ? "" : " (어디서 만났는지 떠올려 보세요)"}`}`, tq: order.map((o) => o.q),
    choices: order.map((o) => ({ t: o.t, eff: { aff: o.q === 2 ? Math.round(base + 4) : o.q === 1 ? Math.round(base) : -3, mental: o.q === 2 ? 2 : o.q ? 0 : -1 }, text: o.re, ...(o.lk && X.D.LOVE_TENSION_ON ? { lvLearn: ["l", o.lk] } : {}) })) };
}
 
export function backOpen(s, r, id, X) {
  const x = s.rel[id]; if (!x?.pl || s.t - (x.plT ?? -99) > 6 || !r.chance(0.4)) return null;
  let L = PT.places?.[x.pl]?.back; if (X.D.PT_QA_ON) L = (L || []).filter((t) => !isAsk(t)); if (!L?.length) return null;  
  const c = X.CHAR[id], t = r.pick(L); if (c.rank === "junior" || !isJon(c.lines?.hello || "요.")) return null;  
  const tail = c.rank === "boss" ? `" 그러고는 서류를 편다. "자, 일 얘기 합시다.` : c.rank === "sasu" || c.rank === "senior" ? `" 그러고는 의자를 이쪽으로 돌린다. "근데 무슨 일이에요.` : "";  
  return fill(t, { call: X.callName(s, c), name: c.name, rank: "", place: PT.places[x.pl].n }) + tail;
}
