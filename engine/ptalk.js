 
 
 
 
 
import * as GEN from "../gen/data.js"; import * as SAY from "./say.js";
import * as WL from "./wedline.js";  
const PT = GEN.PLACE_TALK || {};
 
const PQA = GEN.PLACE_QA || {}, HQA = GEN.HOOK_QA || {}, MAN = GEN.TALK_MANNER || {};
const STY = ["솔직", "다정", "농담", "진지"], QA_MEM = 6;  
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
const JON = /(?:요|니다|죠|세요)(?=[.?!~…,"'\s]|$)|니까(?=[.?!~…"']|$)/; export const isJon = (t) => JON.test(String(t || ""));  
 
export function manner(r, c, q, online) {
  if (online === "hbon" && MAN.video) return r.pick(MAN.video["q" + q] || [""]);  
  const P = c?.personality || [], G = MAN.groups || {}, ks = Object.keys(G).filter((k) => (G[k].p || []).some((w) => P.includes(w))), g = G[ks.length ? r.pick(ks) : MAN.def] || null, L = g?.[(online ? "on" : "q") + q];
  return L?.length ? r.pick(L) : "";
}
const mixMan = (re, man, r) => { const m = /^("[^"]*")(?:\s+(\S[\s\S]*))?$/.exec(re); if (!man || !m) return re; if (m[2] && /"/.test(m[2])) return re; return m[2] && !r.chance(0.6) ? re : `${m[1]} ${man}`; };  
export function keyOf(s, sp, D, id, CH) { if (!sp) return null; if (String(sp).startsWith("hb_") && s.era?.pandemic > 0 && has("hbon")) return "hbon"; if (D.SPOTS[sp]?.loc === "office") return "office"; if (sp === "kids" && !(s.fam?.kids || []).some((k) => s.t - k.born >= 24 && s.t - k.born < 120)) return null;  
  if (sp === "app" && Object.values(s.rel || {}).some((x) => x.lover || x.spouse)) return null;  
  if (sp === "market" && !(s.sj?.active || []).some((j) => MARKET_JOB.has(j))) return null;  
  if (id && CH && !who(CH[id], sp)) return null; if (sp === "kids" && s.rel?.[id]?.lover && Object.values(s.rel).some((x) => x.spouse)) return null;   if (sp === "parents" && !((s.fam?.parents ?? 100) > 0)) return null; return has(sp) ? sp : null; }  

export function relKind(s, id, X) {
  const c = X.CHAR[id], x = s.rel[id] || {}, d = X.charAge(s, c) - X.ageNow(s);
  if (x.lover || x.spouse) return "lover";
  if (/동기/.test(c.job || "") && Math.abs(d) <= 1) return "pal";
  if (!!c.rank || X.FIT.isCoWorker(id)) { if (X.CT.sameCo(s, id)) return "co"; if (X.CT.everMate(s, id)) return "exco"; }  

  if (c.senior && d >= 0) return "mentor";  
  if (Math.abs(d) <= 1 && (x.aff || 0) >= 45) return "pal";
  return "plain";
}
const OWN_BAN = new Set(["c094", "c049"]);  
function callOf(s, id, kind, key, X) {
  const c = X.CHAR[id], x = s.rel[id] || {}, g = given(s), d = X.charAge(s, c) - X.ageNow(s);
  if (kind === "lover" && X.jonOf?.(id, s)) return `${g} 씨`;  
  if (kind === "pal" || kind === "lover") return voc(g);
  if (kind === "co" || kind === "exco") return c.rank === "junior" ? "선배" : X.callName(s, c);  
  if (d <= -8) return (x.aff || 0) >= 45 ? (c.gender === "F" ? (s.me.gender === "F" ? "언니" : "오빠") : (s.me.gender === "F" ? "누나" : "형")) : "선배님";
  return /^hb(?:_|on$)/.test(key) ? `${g} 님` : `${g} 씨`;
}
const fill = (t, m) => String(m.fork ? m.fork(t) : t || "").replace(/\{call\}/g, m.call).replace(/\{name\}/g, m.name).replace(/\{rank\}/g, m.rank).replace(/\{place\}/g, m.place);
const hookL = (k, ban, r) => { const H = PT.hooks?.[k]; const L = H && (ban ? H.b || H.y : H.y); return L?.length ? r.pick(L) : ""; };

const HK_REST = 5;  
 
function hooksOf(s, r, id, kind, key, X) {
  const c = X.CHAR[id], hobby = key.startsWith("hb_"), hid = hobby ? key.slice(3) : null, quit = s.co.quit || s.co.fired, th = []; let me = [];
  if (kind !== "lover") {
    if (hobby && s.hb?.cnt) { const lv = X.SJ.hbLv(s, hid); if (lv >= X.SJ.HB_KNOWALL) me.push("me_hbHead"); else if (lv >= X.SJ.HB_LEAD) me.push("me_hbStaff"); else if ((s.hb.cnt[hid] || 0) <= 1) me.push("me_hbNew"); }
    if (quit && kind === "exco") me.push((s.sj.active || []).length ? "me_boss" : "me_quit");
    if (!quit && (s.co.rank || 0) >= 1 && (s.co.yrsRank || 0) < 1 && (kind === "co" || kind === "exco" || kind === "pal")) me.push("me_promo");
    if ((s.ins?.f || 0) >= 10000) me.push("me_igBig");
    if (kind !== "co" && !quit && (s.sj.active || []).length) me.push("me_sj");
    if (s.fam?.marriedT != null && s.t - s.fam.marriedT < 12) me.push("me_newlywed");
    if ((s.fam?.kids || []).some((k) => s.t - k.born < 24)) me.push("me_baby");
    if (Object.entries(s.rel).some(([k, y]) => y.lover && k !== id)) me.push("me_lover");
  }
  
  if (ONLINE.has(key)) me = me.filter((h) => !/^me_(?:lover|quit|newlywed|baby)$/.test(h) && !(key === "market" && h === "me_sj"));  
  if (kind === "exco" && (quit || s.t - (s.co.newT ?? -99) < 24)   && s.t - (s.hkL?.th_ex ?? -99) >= HK_REST) th.push(quit ? "th_leftMe" : "th_oldCo");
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
  const d = X.charAge(s, c) - X.ageNow(s), own = OWN_BAN.has(id) && (kind === "plain" || kind === "mentor"), theyBan = own || (kind === "lover" && !X.jonOf?.(id, s)) || kind === "pal", meBan = (theyBan && !own) || (kind === "lover" && c.rank === "junior") || (kind === "plain" && d <= -3 && (x.aff || 0) >= 45);
  const m = { call: callOf(s, id, kind0, key, X), name: c.name, rank: X.D.RANKS[s.co.rank || 0]?.n || "", place: P.n, fork: (t) => X.FIT.fork(s, String(t || "")) };
  const working = !(s.co.quit || s.co.fired) && !X.onLeave?.(s), work = working && kind0 === "co" && !ONLINE.has(key) && WORKY.test((c.personality || []).join(" "));  
  const openL = own && c.lines?.hello ? [c.lines.hello] : (kind === "lover" && X.jonOf?.(id, s) && P.open?.lover_p) || P.open?.[kind] || P.open?.plain || [];  
  const wlh = WL.hello(s, id); let open = wlh && r.chance(0.6) ? wlh : work && PT.workFan?.open?.length && r.chance(0.4) ? r.pick(PT.workFan.open) : openL.length ? r.pick(openL) : "";  
  const life = X.HL.isAway?.(s, id) ? "" : X.HL.cur(s, id, "hello");  
  const hks = life ? [] : hooksOf(s, r, id, kind0, key, X), hk = hks.map((h) => hookL(h, theyBan, r)).filter(Boolean);
  if (life) open = life; else if (hks.includes("me_hbNew")) open = "";  
  open = [open, ...hk].filter(Boolean).map((t) => fill(t, m)).join(" ");
  const fit = (o, q) => ({ t: fill(meBan ? o.tb || o.t : o.t, m), re: fill(theyBan ? o.rb || o.re : o.re, m), q });
  const good = P.good || [], mid = P.mid || [], bad = P.bad || [], wb = bad.filter((o) => o.k === "work"), nb = bad.filter((o) => o.k !== "work");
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
    text: `${open ? `{${id}}"${open}" ` : ""}무슨 얘기를 할까? (어디서 만났는지 떠올려 보세요)`, tq: order.map((o) => o.q),
    choices: order.map((o) => ({ t: o.t, eff: { aff: o.q === 2 ? Math.round(base + 4) : o.q === 1 ? Math.round(base) : -1, mental: o.q === 2 ? 2 : 0 }, text: o.re, ...(o.lk && X.D.LOVE_TENSION_ON ? { lvLearn: ["l", o.lk] } : {}) })) };
}
 
 
const okQ = (o, ban) => !!(o && (ban ? o.qb || o.q : o.q) && STY.every((k) => o.a?.[k]?.t && o.a[k].re) && o.a?.off?.t);
function pickQ(L, rec, r, s, key) {  
  const pr = (s?.say?.["pq:" + key] || []); let a = L.filter((o) => !rec.includes(o.id)); { const b = a.filter((o) => !pr.includes(o.id)); if (b.length) a = b; }   if (a.length) { const o = r.pick(a); if (s) (s.say ||= {})["pq:" + key] = [...pr.filter((x) => x !== o.id), o.id].slice(-4); return o; }
  const b = L.slice().sort((p, q) => rec.indexOf(p.id) - rec.indexOf(q.id))[0]; return b && rec[rec.length - 1] !== b.id ? b : null;
}
const WORKQ = /회사|업무|회의|야근|보고서|팀장|연봉/, AGAIN = /지난번|지난주|저번|지난달|또 |이번에도|오늘도|(?<!오)늘 |평소|그때|도 (?:나)?왔/;
function sceneQ(s, r, id, key, X) {
  const P = PT.places[key], c = X.CHAR[id], x = s.rel[id], on = ONLINE.has(key);
  const kind0 = relKind(s, id, X), seen = (x.pa || {})[key] || 0, kind = kind0 === "co" && !seen ? "co1" : kind0;
  const d = X.charAge(s, c) - X.ageNow(s), own = OWN_BAN.has(id) && (kind === "plain" || kind === "mentor"), theyBan = own || (kind === "lover" && !X.jonOf?.(id, s)) || kind === "pal", meBan = (theyBan && !own) || (kind === "lover" && c.rank === "junior") || (kind === "plain" && d <= -3 && (x.aff || 0) >= 45);
  const m = { call: callOf(s, id, kind0, key, X), name: c.name, rank: X.D.RANKS[s.co.rank || 0]?.n || "", place: P.n, fork: (t) => X.FIT.fork(s, String(t || "")) };
  const working = !(s.co.quit || s.co.fired) && !X.onLeave?.(s), work = working && kind0 === "co" && !on && WORKY.test((c.personality || []).join(" "));
  const good = P.good || [], mid = P.mid || [], bad = P.bad || [], wb = bad.filter((o) => o.k === "work"), nb = bad.filter((o) => o.k !== "work");
  if (!good.length || !mid.length || !bad.length) return null;
  const rec = x.pq || [], sty = X.styleOf(c);
  const life0 = X.HL.isAway?.(s, id) ? "" : X.HL.cur(s, id, "hello"), lfH = (GEN.MORE_TALK && life0 && hashN(life0)) || 0, lf = x.lf?.h === lfH ? x.lf : null, lfOk = !lf || lf.n < 2 || s.t - lf.t >= 12, life = life0 && r.chance(0.45) && lfOk ?   (isAsk(life0) ? beforeAsk(life0) : life0) : "";  
  if (life) x.lf = { h: lfH, n: (lf?.n || 0) + 1, t: s.t };
  const hks = life ? [] : hooksOf(s, r, id, kind0, key, X), newbie = hks.includes("me_hbNew");
  let qa = null, pre = "";
  for (const h of hks) {  
    const L = (HQA[h] || []).filter((o) => okQ(o, theyBan) && !rec.includes(o.id) && (!o.rel || o.rel.includes(kind)));
    if (!qa && !pre && L.length && r.chance(0.6)) { qa = r.pick(L); continue; }
    const H = PT.hooks?.[h], S = ((theyBan ? H?.b || H?.y : H?.y) || []).filter((t) => !isAsk(t)); if (!pre && !qa && S.length) pre = r.pick(S);
  }
  if (!qa && !life && r.chance(0.85)) {
    let L = (PQA[key] || []).filter((o) => okQ(o, theyBan) && (!o.rel || o.rel.includes(kind)) && !((newbie || !seen) && AGAIN.test(theyBan ? o.qb || o.q : o.q)) && !(kind0 === "exco" && seen && /_1$/.test(o.id)));  
    if (work || !working) { const n = L.filter((o) => !WORKQ.test(o.a.off.t)); if (n.length > 1) L = n; }  
    qa = pickQ(L, rec, r, s, key);
  }
  const fit = (o, q, ban = theyBan) => ({ t: fill(meBan ? o.tb || o.t : o.t, m), re: fill(ban ? o.rb || o.re : o.re, m), q });
  const add = (re, q) => mixMan(re, manner(r, c, q, key === "hbon" ? key : on), r);  
  let open, opts;
  if (qa) {
    let q = String((theyBan ? qa.qb || qa.q : qa.q) || ""); const CL = /^(\([^)]*\)\s*)?\{call\}(?=[,!.\s])[,!.]?\s*/;  
    open = pre && CL.test(q) ? `${/\{call\}/.test(pre) ? pre : `{call}, ${pre}`} ${q.replace(CL, "$1")}` : [pre, q].filter(Boolean).join(" ");  
    const sub = sty.sub && sty.sub !== sty.fit ? sty.sub : r.pick(STY.filter((k) => k !== sty.fit));
    opts = [[sty.fit, 2], [sub, 1], ["off", 0]].map(([k, q2]) => { const o = fit(qa.a[k], q2); o.re = add(o.re, q2); o.k = k; return o; });
    x.pq = [...rec, qa.id].slice(-QA_MEM);
  } else {
    const MO = kind0 === "mentor" && seen && !own && !theyBan && !on ? SAY.M().mentor_open || [] : [];   const S0 = own && c.lines?.hello ? [c.lines.hello] : [...MO, ...stateOf((kind === "lover" && X.jonOf?.(id, s) && P.open?.lover_p) || (kind0 === "exco" && seen ? P.open?.plain : P.open?.[kind]) || P.open?.plain)], S1 = seen ? S0 : S0.filter((t) => !AGAIN.test(t)), S = seen || S1.length ? S1 : [];  
    const W = (PT.workFan?.open || []).filter((t) => !isAsk(t));
    open = life || [pre, newbie ? "" : work && W.length && r.chance(0.4) ? r.pick(W) : S.length ? SAY.fresh(s, "po:" + key, S, r) : ""].reverse().filter(Boolean).join(" ");
    const ban = life ? !isJon(life) : theyBan, badL = working ? bad : nb.length ? nb : bad, g = (o, q) => { const z = fit(o, q, ban); z.re = mixMan(z.re, manner(r, c, q, key === "hbon" ? key : on), r); return z; };
    if (work && wb.length) { const w = fit(r.pick(wb), 2, ban), fr = PT.workFan?.[ban ? "rb" : "re"]; if (fr?.length) w.re = fill(r.pick(fr), m); opts = [w, g(r.pick(mid), 1), g(r.pick(nb.length ? nb : bad), 0)]; }
    else opts = [g(SAY.fresh(s, "pg2", good, r), 2), g(SAY.fresh(s, "pg1", mid, r), 1), g(SAY.fresh(s, "pg0", badL, r), 0)];
    if (!ban && kind0 !== "lover" && c.likes?.length && r.chance(0.6)) { const lk = r.pick(c.likes), L = X.TRE.like; opts[1] = { t: SAY.about(s, lk, meBan), re: add(String(L?.length ? r.pick(L) : `"어, 그거 진짜 좋아하는데! 어떻게 알았어요?"`).replace(/\{lk\}/g, lk).replace(/\{n\}/g, c.name), 2), q: 2, lk }; }  
  }
  open = fill(open, m);
  const order = opts.map((o) => [o, r.range(0, 1)]).sort((a, b) => a[1] - b[1]).map((z) => z[0]), base = 3 + s.st.charm / 25;
  x.pa = { ...(x.pa || {}), [key]: seen + 1 }; x.pl = key; x.plT = s.t; if (!x.pm) x.pm = key;
  return { kind: "event", who: id, expr: x.aff >= 45 ? "smile" : "neutral", tag: "대화", title: `${c.name}에게 말 걸기`, pt: key, onChoose: "talk_pick", ...(qa ? { qa: qa.id, qk: order.map((o) => o.k) } : {}),  
    text: `${open ? `{${id}}"${open}" ` : ""}${qa ? "뭐라고 답할까? (어떤 사람인지 떠올려 보세요)" : "무슨 얘기를 할까? (어디서 만났는지 떠올려 보세요)"}`, tq: order.map((o) => o.q),
    choices: order.map((o) => ({ t: o.t, eff: { aff: o.q === 2 ? Math.round(base + 4) : o.q === 1 ? Math.round(base) : -1, mental: o.q === 2 ? 2 : 0 }, text: o.re, ...(o.lk && X.D.LOVE_TENSION_ON ? { lvLearn: ["l", o.lk] } : {}) })) };
}
 
export function backOpen(s, r, id, X) {
  const x = s.rel[id]; if (!x?.pl || s.t - (x.plT ?? -99) > 6 || !r.chance(0.4)) return null;
  let L = PT.places?.[x.pl]?.back; if (X.D.PT_QA_ON) L = (L || []).filter((t) => !isAsk(t)); if (!L?.length) return null;  
  return fill(r.pick(L), { call: X.callName(s, X.CHAR[id]), name: X.CHAR[id].name, rank: "", place: PT.places[x.pl].n });
}
