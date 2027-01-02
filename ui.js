 
import * as P5 from "./engine/jobs/pioneer5.js";  
import * as E from "./engine/core.js";
import { SCENES as GEN_SCENES } from "./gen/data.js";  
const SCN = {}; GDATA.onLate(() => { for (const x of GEN_SCENES) SCN[x.id] = x; });
import * as GDATA from "./gen/data.js";  
import * as PR from "./engine/pr.js";
import * as CS from "./engine/cs.js";
import * as SJ from "./engine/sj.js";
import * as MVJ from "./engine/move.js";  
import * as H40M from "./engine/hard40.js"; import * as FPM from "./engine/fullprep.js"; import * as LSM from "./engine/lovesyn.js";  
import * as ALM from "./engine/alum.js"; import * as CTM from "./engine/coteam.js";  
import * as INS from "./engine/insta.js";
import * as VBE from "./engine/jobs/vibe.js";  
import * as TRE from "./engine/jobs/tarot.js";  
import * as CST_UI from "./jobs/cs_tree_ui.js";  
import * as IGT_UI from "./jobs/insta_tree_ui.js";  
import { back as treeBack } from "./jobs/tree_ui.js";  
import * as IGA from "./insta_app.js";  
import * as SYN from "./engine/syn.js";
import * as AB from "./engine/abnb.js";
import * as BIG from "./engine/big.js";
import * as UC from "./engine/ucafe.js"; import * as UCP from "./engine/uc_pre.js"; import * as LJB from "./engine/late_job.js";  
import { portraitDataURL, randomLook } from "./portrait.js";
import * as ST from "./store.js";
import * as APP from "./app.js";
import * as FX from "./fx.js";
import { BGM } from "./bgm.js"; BGM.useStore(FX);  
import { ART } from "./gen/art.js";
import { BODY, BG } from "./gen/body.js";
import { IC_IMG } from "./gen/ic.js";  
import * as CGX from "./gen/cg.js";  
import * as TX from "./engine/taxpro.js"; import * as RCU from "./rcpt_ui.js"; import * as YRU from "./year_ui.js";  
import * as TXU from "./taxpro_ui.js";  
const { CG, CG_NOPPL } = CGX;
 
function cgFor(files, g) { const G = CGX.CG_G || {}, me = g || S?.me?.gender || "F", L = []; for (const f of files || []) { const id = String(f).replace(/\.webp$/, ""), x = G[id]; if (!x || x === me) { L.push(f); continue; } const m = id.match(/^(.*)_(\d+)$/), a = m && `${m[1]}_${me === "M" ? "m" : "f"}_${m[2]}`; if (a && G[a] === me) L.push(`${a}.webp`);   } const U = [...new Set(L)]; return U.length ? U : files || []; }
const NOPPL = new Set(CG_NOPPL || []);  
import { MG, mgRun, mgKeys, mgPrefetch, mg2Init, mgSkipResult } from "./mg.js";  
import { mgChoose, mgCtx, mgSkillStat } from "./mg_pick.js";  
import * as REG from "./engine/reg.js";
import * as WV from "./engine/wave.js";
import * as PW from "./engine/prwave.js";
import { MAP as MAPD } from "./map_data.js";  
import * as XR from "./engine/extras.js";  
import * as XBK from "./engine/exback.js";  
import * as LVX from "./engine/love.js";  
import * as SPO from "./engine/spouse.js";  
import * as WED from "./engine/wed.js";  
import * as BMX from "./bm.js";  
import * as ADS from "./ads.js";  
import { setErr } from "./contact.js"; import * as STU from "./settings_ui.js";  
import * as SHOP from "./shop_ui.js";  
import * as ASKU from "./ask_ui.js";  
import * as KU from "./kids_ui.js";  
import { cineFocus } from "./cine_focus.js";  
import * as GOAL from "./goal_ui.js";  
import * as PLAT from "./engine/place_at.js"; import * as OBU from "./onboard_ui.js";  
import { VERSION as GAME_VER } from "./version.js";  
import * as UND from "./engine/und.js";  
import * as DESKU from "./cs_desk_ui.js";  
import * as CSMU from "./cs_mentee_ui.js";  
import * as UNDU from "./und_ui.js";  
import * as RD from "./engine/round.js";  
import { UI_PLUGINS } from "./jobs/index.js";
import * as DK from "./deco_ui.js";  
import * as DF from "./engine/decofx.js";  
import { rivalBox, RIVAL_CINE_TAG } from "./rival_ui.js";  
import * as CMR from "./engine/jobs/club_more.js";  
import * as RLU from "./shop_rule_ui.js";  
import * as NTU from "./note_ui.js";   import * as MKT from "./engine/prmkt.js"; import * as MKU from "./pr_mkt_ui.js"; import * as LTU from "./prlite_ui.js";     import * as F3 from "./engine/first3.js"; import * as F3U from "./first3_ui.js";   import * as QR from "./engine/qrule.js"; import * as QRU from "./qrule_ui.js";   import * as ODU from "./order_ui.js";  
import * as L3U from "./low3_ui.js";   import * as FDU from "./feed_ui.js";   import * as BIGU from "./bigev_ui.js";   import * as BETU from "./bet_ui.js"; import * as BET2U from "./bet2_ui.js"; import * as LFU from "./life_ui.js";     import * as F4U from "./fun4_ui.js";  
import * as TXMG from "./tax_mg_ui.js";  
import * as TSTU from "./taste_ui.js";  
import * as CMG from "./jobs/club_mg_ui.js";  
import * as MGPU from "./mg_phase.js";  
import * as SGU from "./saga_ui.js";  
import * as HU from "./hidden_ui.js";  
import * as H2U from "./hidden2_ui.js";  
import * as FIN from "./finale_ui.js";  
import * as TT from "./engine/titles.js";  
import * as PD from "./people_dex.js";  
import { rivalDemo as RV_DEMO } from "./engine/rival.js";
import { marketBox, skillLine } from "./market_ui.js";  
import * as CU from "./cards_ui.js";  
import * as TU from "./title_ui.js";  
import * as GC from "./engine/cards.js";
import * as IT_ from "./engine/items.js";
import * as JP from "./engine/jackpot.js";  
import * as FK from "./fork_ui.js";  
import { tycoonScene } from "./tycoon_ui.js";  
import * as SP from "./space_ui.js";  
import * as ABZU from "./jobs/abnb_biz_ui.js";   import * as ABSU from "./jobs/abnb_stage_ui.js";  
import * as UCSU from "./jobs/ucafe_stage_ui.js";  
import * as BZ2U from "./jobs/biz2_ui.js";  
import * as L45T from "./engine/life45.js"; import * as UCSH from "./jobs/ucafe_shelf_ui.js"; import * as R34 from "./engine/r34.js"; import * as AG from "./engine/again.js";    
const spc = () => ({ S, E, esc, won, meter, actRow, fold: (...a) => fold(...a) });  
const D = E.D;
 
const UJ = {}, PLUG_PAGES = {};
const $app = document.getElementById("app"), $modal = document.getElementById("modal"), $toast = document.getElementById("toast");
let S = null, SLOT = 1, META_C = {};
 
let NOSAVE = typeof location !== "undefined" && /^#(ob\d|jobflow|flow|auto|intro|wiz|gift|dexsample)/.test(location.hash) && !/^(localhost|127\.0\.0\.1|\[::1\])$|\.localhost$/.test(location.hostname);
const ui = { page: "home", region: null, filter: "all", prFlow: null, wiz: null, chain: [], sjf: "all", dir: 0, fold: {} };
const esc = (x) => XR.plain(String(x ?? "")).replace(/[&<>"]/g,   (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const won = E.won, jo = E.jo;
const r1 = (x) => Math.round(x * 10) / 10;
 
 
const fold = (key, sum, body, def = false, cls = "", side = "") => `<details class="tjx-fold ${cls}" data-fk="${esc(key)}" ${(ui.fold[key] ?? def) ? "open" : ""}><summary><span class="tjx-sum">${sum}</span>${side}<i class="tjx-arr">▾</i></summary>${body}</details>`;
document.addEventListener("click", (e) => { const sm = e.target.closest?.("summary"), d = sm?.parentElement; if (d?.dataset?.fk && !e.target.closest("button,select,a,input")) setTimeout(() => { ui.fold[d.dataset.fk] = d.open; }, 0); });
document.addEventListener("a6fold", (e) => { if (e.detail?.key) ui.fold[e.detail.key] = !!e.detail.open; });  
const more = (sum, body, cls = "") => body ? `<details class="more ${cls}"><summary>${sum} ▾</summary><div class="more-b">${body}</div></details>` : "";

window.addEventListener("error", (e) => showErr(e.message + "\n" + (e.error?.stack || "")));
window.addEventListener("unhandledrejection", (e) => showErr(String(e.reason?.stack || e.reason)));
function showErr(t) { let d = document.getElementById("err"); if (!d) { d = document.createElement("div"); d.id = "err"; document.body.appendChild(d); } setErr(t); d.textContent = "오류가 났어요. 알려 주시면 고칠게요.\n" + String(t).slice(0, 160);   const r = document.createElement("div"); r.className = "err-b"; for (const [n, f] of [["알려 주기", () => { d.remove(); STU.reportWin(stx(), "bug"); }], ["닫기", () => d.remove()]]) { const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.onclick = f; r.appendChild(b); } d.appendChild(r); }

 
const P = {
  home: '<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
  bed: '<path d="M3 18V8M3 14h18v4M21 18v-5a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="11" r="2"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  gym: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  chart: '<path d="M3 20h18M6 16v-5M11 16V8M16 16v-8M21 16V5"/>',
  door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="15" cy="12" r="1"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  msg: '<path d="M4 5h16v11H8l-4 4z"/>',
  cam: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7l2-3h4l2 3"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 6v12M15 9c0-1-1.3-1.8-3-1.8S9 8 9 9.3s1.3 1.8 3 2.2 3 1 3 2.3-1.3 2-3 2-3-.9-3-2"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  mega: '<path d="M3 11v2l13 5V6zM16 9a3 3 0 0 1 0 6M7 14l1 5h3l-1-4"/>',
  bld: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
  glass: '<path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8"/>',
  run: '<circle cx="14" cy="4" r="2"/><path d="M6 20l4-6 3 2 2 5M9 10l3-3 3 3 3 1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  wrench: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9z"/>',
  next: '<path d="M6 4l12 8-12 8z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  baby: '<circle cx="12" cy="7" r="4"/><path d="M6 21c0-4 3-7 6-7s6 3 6 7"/><path d="M10 7h.01M14 7h.01"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l2 2H4l2-2z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.5"/>',
};
const ic = (k, c = "currentColor") => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[k] || P.spark}</svg>`;
const ACT_IC = { fp_act: "spark", ls_skill: "heart", sj_visit: "pin", rest: "bed", study_home: "book", study: "book", course: "book", workout: "gym", pt: "gym", run_crew: "run", beauty: "spark", family_time: "heart", kids_play: "heart", visit_parents: "home", drink: "glass", drink_fancy: "glass", exhibit: "spark", trend_walk: "search", book_club: "book", dating_app: "heart", network_lunch: "users", cowork: "brief", cafe_work: "brief", univ_walk: "search", house_tour: "bld", house_search: "bld", work_hard: "brief", overtime: "brief", office_chat: "msg", company_dinner: "glass", pr_search: "search", pr_visit: "search", pr_landlord: "msg", pr_appcheck: "search", pr_setup: "wrench", pr_manage: "door", pr_promo: "cam", pr_post: "cam", cs_friend: "pen", cs_work: "pen", cs_blog: "pen", cs_insta: "cam", cs_youtube: "video", cs_kakao: "msg", cs_kmong: "coin", cs_soomgo: "coin", cs_flyer: "mega", cs_seminar: "mega", cs_lecture: "mega", cs_template: "pen", cs_group: "users", cs_c2up: "msg", cs_vod: "video", rejob: "brief", sj_youtube: "video", sj_report: "book", sj_seminar: "mega", sj_interview: "msg", hb_go: "music", co_lunch: "users", co_project: "chart", co_resume: "pen", pr_meetup: "users", pr_course: "book", pr_teach: "mega", pr_club: "glass", pr_review: "cam", in_post: "cam", in_reel: "video", in_engage: "msg", in_deal: "coin", in_gong: "coin", grad_apply: "book", grad_class: "book", pr_decor: "spark", cs_focus: "pen", ab_search: "search", ab_clean: "bed", ab_photo: "cam", ab_host: "msg", ab_cohost: "users", uc_search: "search", uc_check: "wrench", uc_promo: "mega", uc_agent: "users", bg_prcon: "chart", bg_brand: "bld", bg_vip: "coin", bg_ai: "wrench", tr_book: "book", tr_peer: "users", tr_draw: "pen"  , park_run: "run", picnic: "bed", flea_walk: "search", checkup: "heart", care_talk: "home", acad_visit: "book"   };

 
const icB = (k) => (IC_IMG.has(k) ? `<img class="a6ic" src="img/ic/${k}.webp" alt="" draggable="false">` : ic(k));  
function seededRng(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } let a = h >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const lookCache = {};
const genderOf = (id) => { const g = XR.who(id)?.gender; return g === "same" ? S?.me?.gender || "F" : g || "F"; };  
function lookOf(id) { const c = XR.who(id); if (c?.look?.hair) return c.look; const k = id + genderOf(id); if (!lookCache[k]) lookCache[k] = randomLook(seededRng(id), genderOf(id), { older: (c?.age || 30) >= 40 }); return lookCache[k]; }
 
const EXI = { neutral: 0, smile: 1, sad: 2, angry: 3, blush: 4, surprised: 5 };
const ART_CACHE = {}, ART_LOAD = {}, ART_FALL = new Map(), ART_THUMB = {};
 
 
function ghost(key, i, mode) {
  const [w, h] = mode === "full" ? [240, 540] : mode === "half" ? [240, 312] : [100, 100];
  const hx = w / 2, hr = mode === "face" ? 26 : 42, hy = mode === "face" ? 42 : 96, sy = mode === "face" ? 74 : 150;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><!--${key}${i}${mode}--><g fill="#9a90b8" fill-opacity=".28"><circle cx="${hx}" cy="${hy}" r="${hr}"/><path d="M${hx - hr * 1.9} ${h}C${hx - hr * 1.9} ${sy + hr * 0.6} ${hx - hr} ${sy} ${hx} ${sy}S${hx + hr * 1.9} ${sy + hr * 0.6} ${hx + hr * 1.9} ${h}Z"/></g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
 
const swapSrc = (el, src, done) => { el.setAttribute("src", src); el.classList.toggle("ld", !done); };
function sheetCut(im, i, cw0) { const cw = Math.floor(im.width / 3), ch = Math.floor(im.height / 2), c = document.createElement("canvas"); c.width = cw; c.height = ch; c.getContext("2d").drawImage(im, (i % 3) * cw, Math.floor(i / 3) * ch, cw, ch, 0, 0, cw, ch); return c.toDataURL("image/webp", 0.8); }
function artThumb(key) {
  if (ART_THUMB[key] || ART_CACHE[key]) return;
  ART_THUMB[key] = "ld";
  const im = new Image();
  im.onload = () => { if (ART_CACHE[key]) return; try { ART_THUMB[key] = [0, 1, 2, 3, 4, 5].map((j) => sheetCut(im, j)); } catch (e) { return; }
    document.querySelectorAll("img.face").forEach((el) => { const hit = ART_FALL.get(el.getAttribute("src")); if (hit && hit[0] === key) { const t = ART_THUMB[key][hit[1]]; ART_FALL.set(t, hit); swapSrc(el, t, false); } }); };
  im.src = "img/cs/" + key + ".webp";
}
function artLoad(key) {
  if (ART_CACHE[key] || ART_LOAD[key] || !ART.has(key)) return;
  ART_LOAD[key] = 1;
  const im = new Image();
  im.onload = () => {
    try {
      const cw = Math.floor(im.width / 3), chh = Math.floor(im.height / 2), c = document.createElement("canvas"); c.width = cw; c.height = chh; const g = c.getContext("2d");
      ART_CACHE[key] = [0, 1, 2, 3, 4, 5].map((j) => { g.clearRect(0, 0, cw, chh); g.drawImage(im, (j % 3) * cw, Math.floor(j / 3) * chh, cw, chh, 0, 0, cw, chh); return c.toDataURL("image/webp", 0.88); });
      if (ui.wiz && !S && ui.wiz.step === 1) renderWiz();
      document.querySelectorAll("img.face").forEach((el) => { const hit = ART_FALL.get(el.getAttribute("src")); if (hit && hit[0] === key) swapSrc(el, ART_CACHE[key][hit[1]], true); });
    } catch (e) {}
  };
  im.src = "img/ch/" + key + ".webp";
}
function artOr(key, expr, fallback) {
  if (!key || !ART.has(key)) return fallback();
  const i = EXI[expr] ?? 0;
  if (ART_CACHE[key]) return ART_CACHE[key][i];
  const t = Array.isArray(ART_THUMB[key]) ? ART_THUMB[key][i] : null;
  const fb = t || ghost(key, i, "face"); if (fb) ART_FALL.set(fb, [key, i]); artThumb(key); artLoad(key); return fb;
}
new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) (n.matches?.("img") ? [n] : n.querySelectorAll("img.face,img.body")).forEach((el) => { const src = el.getAttribute("src"); if (src && (BODY_WAIT.has(src) || ART_FALL.has(src))) el.classList.add("ld"); }); }).observe(document.body, { childList: true, subtree: true });
function artPreload(ids) { let k = 0; for (const id0 of ids) { const id = id0 === S?.me?.avatar ? agedKey(id0, meAge()) : agedKey(id0, chAge(id0)); setTimeout(() => (BODY[id] ? bodyLoad(id) : artLoad(id)), 40 * k++); } }  
 
 
const AGED_RE = /_(40|50|10)$/, AGE_STEPS = [50, 40];  
const chInfo = (id) => (E.CHAR && E.CHAR[id]) || XR.EXTRA[id] || null;  
function agedKey(key, age) { if (!key || !(age >= 40)) return key; const c = chInfo(key), a0 = c?.age || 0; if (a0 >= 40) return age >= a0 + 10 && BODY[key + "_10"] ? key + "_10" : key; for (const a of (c && !c.romance ? [50] : AGE_STEPS)) if (age >= a && BODY[key + "_" + a]) return key + "_" + a; return key; }  
const meAge = (s = S) => { try { return s ? E.ageNow(s) : 0; } catch (e) { return 0; } };
const chAge = (id) => { try { const c = S && chInfo(id); return c ? E.charAge(S, c) : 0; } catch (e) { return 0; } };
const BODY_IMG = {}, BODY_LD = {}, BODY_CUT = {}, BODY_WAIT = new Map(), BODY_TH = {};
for (const c of Object.values(E.CHAR)) if (c.img && BODY[c.img] && !BODY[c.id]) { BODY[c.id] = BODY[c.img]; PD.IMG_OF[c.id] = c.img; for (const k of ["_40", "_50", "_10"]) if (BODY[c.img + k] && !BODY[c.id + k]) { BODY[c.id + k] = BODY[c.img + k]; PD.IMG_OF[c.id + k] = c.img + k; }   }  
const modeOf = (el) => el.classList.contains("body") ? (el.closest(".sstage.half,.mestage") ? "half" : "full") : "face";
function bodyThumb(key) {
  if (BODY_TH[key] || BODY_IMG[key]) return;
  BODY_TH[key] = "ld";
  const im = new Image();
  im.onload = () => { if (BODY_IMG[key]) return; BODY_TH[key] = im;
    document.querySelectorAll("img.face,img.body").forEach((el) => { const h = BODY_WAIT.get(el.getAttribute("src")); if (h && h[0] === key) { try { const t = bodyCut(key, h[1], modeOf(el), im); BODY_WAIT.set(t, h); swapSrc(el, t, false); } catch (e) {} } }); };
  im.src = "img/bs/" + (PD.IMG_OF[key] || key) + ".webp";
}
function bodyLoad(key) {
  if (BODY_IMG[key] || BODY_LD[key] || !BODY[key]) return;
  BODY_LD[key] = 1;
  const im = new Image();
  im.onload = () => {
    BODY_IMG[key] = im;
    document.querySelectorAll("img.face,img.body").forEach((el) => { const h = BODY_WAIT.get(el.getAttribute("src")); if (h && h[0] === key) { try { swapSrc(el, bodyCut(key, h[1], modeOf(el)), true); } catch (e) {} } });
    if (ui.wiz && !S && ui.wiz.step === 1) renderWiz();
  };
  im.src = "img/body/" + (PD.IMG_OF[key] || key) + ".webp";
}
function bodyCut(key, i, mode, th) {
  const ck = key + i + mode + (th ? "s" : ""); if (BODY_CUT[ck]) return BODY_CUT[ck];
  const im = th || BODY_IMG[key], cw = im.width / 3, ch = im.height / 2, sx = (i % 3) * cw, sy = Math.floor(i / 3) * ch, k = cw / 240;
  let x = 0, y = 0, w = cw, h = ch;
  if (mode === "face") { const b = BODY[key][i]; x = b[0] * k; y = b[1] * k; w = h = b[2] * k; }
  else if (mode === "half") h = Math.round(cw * 1.3);
  const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h);
  c.getContext("2d").drawImage(im, sx + x, sy + y, w, h, 0, 0, c.width, c.height);
  return (BODY_CUT[ck] = c.toDataURL("image/webp", th ? 0.7 : 0.9));
}
 
function bodyOr(key, expr, mode, fallback) {
  if (!key || !BODY[key]) return null;
  const i = EXI[expr] ?? 0;
  if (BODY_IMG[key]) return bodyCut(key, i, mode);
  let fb = null; if (BODY_TH[key] instanceof Image) try { fb = bodyCut(key, i, mode, BODY_TH[key]); } catch (e) {}
  fb = fb || ghost(key, i, mode); if (fb) BODY_WAIT.set(fb, [key, i, mode]); bodyThumb(key); bodyLoad(key); return fb;
}
const pixFace = (id, expr) => () => { try { return portraitDataURL(lookOf(id), genderOf(id), expr, 4); } catch (e) { return ""; } };
const pixMe = (expr) => () => { try { return portraitDataURL(S.me.look, S.me.gender, expr, 5); } catch (e) { return ""; } };
function bodySrc(id, expr, mode) { return id === "me" ? bodyOr(agedKey(meAv(), meAge()), expr, mode, pixMe(expr)) : bodyOr(agedKey(id, chAge(id)), expr, mode, pixFace(id, expr)); }  
 
const SPOT_BG = { app: "online", chat: "online", market: "online", univ: "gate", runway: "riverside", lawn: "riverside", stage: "riverside", hosp: "hospital", care: "hospital", acad: "studyst" };  
const PAGE_BG = { pr: "partyroom", cs: "consult", airbnb: "airbnb", ucafe: "ucafe", co: "desk", insta: "home", grad: "library", family: "apt", hobby: "cafe" };
function bgUrl(k) { return k && BG.has(k) ? `img/bg/${k}.webp` : ""; }
const CO_IDS = new Set(D.CO_SPOT_IDS || []), coBg = (k) => (k && !BG.has(k) && CO_IDS.has(k) ? "desk" : k);  
function charSpot(id) { for (const [sp, ids] of Object.entries(S.spot || {})) if (ids.includes(id)) return coBg(SPOT_BG[sp] || sp); const c = E.CHAR[id]; if (c?.customer) return c.customer.board === "partyroom" ? "partyroom" : "consult"; return null; }
 
const LOC_BG = { home: "home", cafe: "cafe", office: "desk", realty: "realty", pub: "pub", parents: "parents", hospital: "hospital", newtown: "apt", academy: "studyst", online: "online", univ: "gate", seminar: "center", gym: "gym", park: "riverside", officest: "alley", hotplace: "popup", library: "library", club: "popup" };
function hangBg(id) { for (const h of E.CHAR[id]?.hangouts || []) if (h !== "home" && LOC_BG[h]) return LOC_BG[h]; return null; }
function ownBg(sc) { if (sc.who && E.CHAR[sc.who]?.mentor) return hangBg(sc.who); const L = PLAT.SC_AT[sc.id]; if (!L?.length) return null; const now = ui.lastSpot && Object.values(D.SPOTS).find((x) => x.id === ui.lastSpot); return now && L.includes(now.loc) ? null : LOC_BG[L[0]]; }
function offBg(sc) {  
  if (sc.where !== "office") return null; if (ui.lastSpot && CO_IDS.has(ui.lastSpot)) return coBg(ui.lastSpot);
  const L = [].concat(sc.at || PLAT.OFF_AT[sc.id] || []).map(coBg); return L.find((k) => BG.has(k)) || "desk";
}
function sceneBg(sc, lead) {  
  const fam = sc.who && (S.rel[sc.who]?.spouse || S.rel[sc.who]?.lover), last = !ui.lastSpot || (ui.lastSpot === "home" && sc.who && !fam) ? null : coBg(SPOT_BG[ui.lastSpot] || ui.lastSpot);
  const cands = [sc.kind === "wedding" ? "wedding" : null, sc.pt === "hbon" || /^hb_online/.test(sc.id || "") ? "online" : null  , sc.bg, !sc.who && lead ? XR.EXTRA[lead]?.bg : null, ownBg(sc), offBg(sc), PLAT.textBg(sc)  , sc.bgd  , sc.who && S.rel[sc.who]?.spouse ? "home" : null  , last, PAGE_BG[ui.page], sc.who ? charSpot(sc.who) || hangBg(sc.who) : null, "street", "alley"];
  for (const k of cands) if (k && BG.has(k)) return bgUrl(k);
  return "";
}
 
 
const HREF = 184, ME_H = { M: 176, F: 163 };
const heightOf = (id) => (id === "me" ? S?.me?.height || ME_H[S?.me?.gender] || 170 : XR.who(id)?.height || 0);
const hPct = (id, full = 100) => { const h = heightOf(id); return h ? Math.round(full * Math.max(0.8, Math.min(1.04, h / HREF)) * 10) / 10 : full; };
const bodyImg = (id, src, full) => img(src, "body", "").replace("<img ", `<img style="height:${hPct(id, full)}%" `);
function stageWho(id, expr, mode, bg, cap, noScale) {
  const src = bodySrc(id, expr, mode);
  if (!src) return null;
  return `<div class="sstage ${mode}" style="${bg ? `background-image:url(${bg})` : ""}">${noScale ? img(src, "body", "") : bodyImg(id, src, mode === "half" ? 96 : 100)}${cap ? `<div class="cap">${cap}</div>` : ""}</div>`;
}
 
const bitFace = (id) => { const f = XR.who(id)?.face; if (!f) return ""; const k = typeof f === "string" ? f : f[S?.me?.gender || "F"] || f.F; return k ? `img/bit/${k}.webp` : ""; };
function faceSrc(id, expr = "neutral") { return bitFace(id) || (bodyOr(agedKey(id, chAge(id)), expr, "face", pixFace(id, expr)) ?? artOr(id, expr, pixFace(id, expr))); }  
 
const meAv = () => S.me.avatar || AVATARS(S.me.gender || "F")[0] || null;
function meSrc(expr) { const a = meAv(); return bodyOr(agedKey(a, meAge()), expr, "face", pixMe(expr)) ?? artOr(a, expr, pixMe(expr)); }  
const AVATARS = (g) => [...new Set([...Object.keys(BODY), ...ART])].filter((k) => k.startsWith("p" + g) && !AGED_RE.test(k)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));  
const img = (src, cls = "face", alt = "") => src ? `<img class="${cls}" src="${src}" alt="${esc(alt)}">` : "";
function exprFor(id) { const x = S.rel[id]; if (!x) return "neutral"; if (x.lover || x.spouse) return "blush"; return x.aff >= 45 ? "smile" : "neutral"; }
 
const boPips = () => { const n = Math.min(3, S.burnouts || 0); return `<em class="tjx-bopip" aria-label="번아웃 ${n}/3">${[0, 1, 2].map((i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</em>`; };
function myExpr() { if (S.hp < 30 || S.mental < 25) return "sad"; if (S.mental >= 70) return "smile"; return "neutral"; }

 
 
function summary() { return { name: S.me.name, gender: S.me.gender, age: E.ageNow(S), ym: E.ymLabel(S), nw: Math.round(E.netWorth(S)), job: S.co.quit || S.co.fired ? "전업" : `${S.co.name} ${D.RANKS[S.co.rank].n}`, side: S.sj.active.map((k) => D.SIDEJOBS[k].n).join("·"), end: RD.atFork(S) ? null : S.over || S.ended || null }; }
function save(now) { if (S && !NOSAVE) { try { const m = meta(); if (PD.dexSync(S, m, E.CHAR)) setMeta(m); } catch (e) {} ST.save(SLOT, E.save(S), summary(), now); } }
 
function pplOpen(kind) { import("./people_ui.js").then((M) => M.open(kind, { S, E, D, esc, openWin, closeWin, charWin, meta, setMeta, toast, stage: (id) => stageWho(id, "smile", "half", bgUrl(PAGE_BG[{ pr: "pr", cs: "cs", co: "co" }[PD.groupOf(E.CHAR[id])]] || "cafe") || bgUrl("street")), face: (id) => faceSrc(id, "smile"), pix: (id) => pixFace(id, "neutral")(), meFace: () => meSrc("smile"), ak: (id) => (id === "me" ? agedKey(meAv(), meAge()) : agedKey(id, chAge(id)))  , lv: { hide: hideAff, aff: shownAff, sig: sigOf, short: sigShort, likes: (id) => knownLikes(id, E.CHAR[id]), album: lvAlbumHtml, albumBind: lvAlbumBind }   })).catch((e) => toast([], "도감을 불러오지 못했어요")); }
function meta() { return META_C; }
function setMeta(m) { META_C = m; if (!NOSAVE) ST.setMeta(m); }
function gcx() { return { ...dctx(), E, FX, meBody: () => bodySrc("me", myExpr(), "full") || meSrc(myExpr()) }; }  
function bagGo() { closeWin(); ui.meTab = "bag"; go("me"); window.scrollTo(0, 0); }  
function dctx() { return { S, save, render, toast, openWin, closeWin, meta, setMeta, esc, won }; }  

 
 
const toastKind = (x) => { const dn = /[−-]\s?\d/.test(x), up = /\+\s?\d/.test(x), money = /(현금|돈|자금|만\b|억)/.test(x); return dn ? "dn" : up ? (money ? "g" : "up") : ""; };
function toastHit(L) {
  const hit = (q) => { const e = document.querySelector(q); if (e) { e.classList.remove("tjt-hit"); void e.offsetWidth; e.classList.add("tjt-hit"); } };
  setTimeout(() => { const s = L.join(" "); if (/(현금|돈 [−+-]|자금)/.test(s)) hit(".top .assets > div:first-child .v"); if (/스태미너/.test(s)) hit(".top .apbar .hp b"); if (/행동력/.test(s)) hit(".top .apbar .num"); }, 40);
}
 
function placeToast() { $toast.style.top = ""; const h = $modal.innerHTML ? $modal.querySelector(".win h2, h2") : null; if (!h) return; const hb = h.getBoundingClientRect(), tb = $toast.getBoundingClientRect(); if (hb.height > 0 && hb.bottom > tb.top - 4 && hb.top < tb.bottom + 4) $toast.style.top = Math.round(hb.bottom + 8) + "px"; }
function toast(lines, msg, pic) {  
  const L = (lines || []).filter(Boolean).map(String); if (!msg && !L.length) return;
  const d = document.createElement("div"); d.className = "tjt" + (pic ? " a6pic" : "");
  d.innerHTML = (pic ? `<img class="a6pic-t" src="img/ig/${esc(pic)}.webp" alt="">` : "") + (msg ? `<div class="tjt-m">${esc(msg)}</div>` : "") + (L.length ? `<div class="tjt-c">${L.map((x) => `<span class="${toastKind(x)}">${esc(x)}</span>`).join("")}</div>` : "");
  const close = () => { if (d.isConnected) { d.classList.add("out"); setTimeout(() => d.remove(), 300); } };
  d.onclick = (e) => { e.stopPropagation(); close(); }; d._t0 = Date.now(); $toast.appendChild(d); placeToast(); setTimeout(close, (pic ? 1200 : 0) + Math.min(4000, Math.max(1800, 900 + ((msg || "").length + L.join("").length * 0.6) * 65 + L.length * 150)));  
  while ($toast.children.length > 2) { const f = $toast.firstChild; if (f._t0 && Date.now() - f._t0 < 1200 && $toast.children.length <= 3) { setTimeout(() => f.isConnected && f.remove(), 1200 - (Date.now() - f._t0)); break; } f.remove(); }  
  toastHit(L);
}

 
 
 
const actx = () => ({ S, esc, won, openWin, closeWin });
 
const ASK_OLD = {
  bg_brand: () => ({ title: "가맹 사업을 시작할까요?", cost: 1500, costNote: "정보공개서·매뉴얼", note: "시작하면 매달 가맹 문의가 들어와요.", loan: S.cash < 1500 ? `현금이 ${won(Math.round(1500 - S.cash))} 모자라요. 모자란 돈은 달 마감 때 신용대출이 돼요` : "", irreversible: true, yes: "시작하기" }),
  bg_ai: () => { const P = S.big?.plat; if (!P) return { title: "AI 자소서 플랫폼을 만들까요?", cost: 2000, costNote: "개발비", note: "행동을 여러 번 해야 완성돼요. 대박 확률은 10~20%, 아니면 소소하게 굴러가요.", yes: "개발 시작" }; if (P.live && P.prog >= 100) return { title: "플랫폼을 리뉴얼할까요?", cost: 1000, costNote: "리뉴얼비", note: "다시 개발해서 대박을 한 번 더 노려요.", yes: "리뉴얼 시작" }; return null; },
};
function askSpec(id, arg) { try { const P = REG.byAct(id), U = P && UJ[P.key]; return U?.ask ? U.ask(jctx(), id, arg) : ASK_OLD[id] ? ASK_OLD[id](arg) : null; } catch (e) { console.warn("[확인 창] 값을 못 읽음", id, e); return null; } }
const mkCtx = () => ({ S, PR, MKT, D, esc, won, openWin, closeWin, act: (id, arg) => doAct(id, arg), save, render, toast });  
function doAct(id, arg) {
  const a = D.ACTIONS[id];
  if (S.pending) return showScene();
  if (MKT.on() && id === "pr_post" && !MKT.POST[arg]) { const w = E.canAct(S, id); return w ? toast([], w) : MKU.postWin(mkCtx()); }
  if (MKT.on() && id === "pr_promo" && !/^\{/.test(String(arg ?? ""))) { const w = E.canAct(S, id, arg); return w ? toast([], w) : MKU.pageWin(mkCtx(), arg || defaultArg(id), true); }
  if (id === "hb_go" && !arg) return hobbyPick();
  if (!arg && !a.pick) arg = defaultArg(id);
  if (!ui.askOk && !(a.pick && arg === undefined) && !E.canAct(S, id, arg)) { const sp = askSpec(id, arg); if (ASKU.needAsk(sp)) return ASKU.bigAsk(actx(), { ...sp, onYes: () => { ui.askOk = 1; try { doAct(id, arg); } finally { ui.askOk = 0; } } }); }
  ui.lastSpot = (E.companySpots(S).find((sp) => sp.acts.includes(id)) || Object.values(D.SPOTS).find((sp) => sp.acts.includes(id)))?.id || null;  
  if (id === "drink" && D.BAR_ON && arg !== undefined) ui.lastSpot = E.BAR.spotOf(arg);  
  if (a.pick && arg === undefined) return pickFor(id);
  if (MGJ[id] && mgDue(MGJ[id][0]) && !E.canAct(S, id, arg) && mgKeys(MGJ[id][0]).some((k) => MG[k])) return mgOffer(id, arg);  
  let res = E.act(S, id, arg);
  if (!res.ok) { toast([], res.msg); return; }
  if (id === "pr_manage") { const rm = S.pr.rooms.find((x) => x.id === arg); let n = 1; while (rm && n < 12 && !S.pending && rm.status === "open" && rm.ap < PR.needAp(S, rm)) { const x = E.act(S, id, arg); if (!x.ok) break; n++; res = { ...x, lines: sumLines([...(res.lines || []), ...(x.lines || [])]) }; } }  
  OBU.note(S, id, arg, E);  
  afterRes(res); if (id === "pr_post" && !S.pending) MKU.askWin(mkCtx());
}
const sumLines = (L) => { const M = new Map(), R = /[+−]\d+(?:\.\d+)?/g, num = (t) => (t[0] === "−" ? -1 : 1) * +t.slice(1); for (const t0 of L) { const t = String(t0), k = t.replace(/[+−]?\d+(?:\.\d+)?/g, "#"), v = (t.match(R) || []).map(num), o = M.get(k); M.set(k, { t, v: o ? v.map((x, i) => x + (o.v[i] || 0)) : v }); } return [...M.values()].map(({ t, v }) => { let i = 0; return t.replace(R, () => { const x = Math.round(v[i++] * 10) / 10; return `${x < 0 ? "−" : "+"}${Math.abs(x)}`; }); }); };  
function talkTo(id) { const at = (ui.talkAt?.id === id ? ui.talkAt.sp : null) || E.PL.spotOfPerson(S, id); if (at) ui.lastSpot = atBg(at); const r = E.talkTo(S, id, at); if (r?.ok) OBU.note(S, "talk", id, E); return r; }
 
const f3Ctx = () => ({ S, F3, esc, openWin, closeWin, save, render, toast, fx: (k) => FX.play(k), sasu: E.CHAR[E.sasuOf(S)]?.name || "사수" }), qrCtx = () => ({ S, QR, esc, openWin, closeWin, side: (id) => ORD_SIDE(id) }), ORD_SIDE = (id) => /^(pr_|cs_|in_|ab_|uc_)/.test(id) || !!REG.byAct(id);  
const atBg = (sp) => (String(sp).startsWith("hb_") ? hbBg(sp.slice(3)) : sp);  
 
 
async function playStoryQ() {
  if (!S?.storyQ?.length || ui.storyFail) return false;
  let M = null; try { M = await import("./story_ui.js"); } catch (e) { ui.storyFail = true; console.warn("이야기 화면을 못 불러옴", e); return false; }
  if (typeof M?.playStoryQueue !== "function") { ui.storyFail = true; return false; }
  try { await M.playStoryQueue(S); } catch (e) { console.warn("이야기 재생 오류", e); ui.storyFail = true; }
  save(); return true;
}
const obx = () => ({ S, E, D, esc, won, ic, meter, openWin, closeWin, save, render, toast, go, goMap: (r, sp) => { if (D.TUT_ON && sp) return placeGo(sp, r); ui.page = "map"; ui.region = r || null; ui.spot = sp || null; render(); window.scrollTo(0, 0); } });
 
async function obAfter() {
  if (!S || !S.ob || ui.obBusy || S.over || S.ended || RD.atFork(S)) return;
  if (S.pending || S.sceneQ?.length || $modal.innerHTML || document.querySelector(".cine,.a6w,.sto-ov,.ob-tour") || S.sj?.tipNew?.length) return;
  ui.obBusy = true;
  try {
    if (S.storyQ?.length && await playStoryQ()) { render(); if (S.pending) return showScene(); }
    { const sc = E.tasteScene(S); if (sc) { E.openScene(S, sc); save(); return showScene(); } }  
    if (ui.q7 != null && !$modal.innerHTML && !S.pending) { const a = ui.q7; ui.q7 = null; try { FX.play("ok"); } catch (e) {} await OBU.firstCard(obx(), a); }  
    if (OBU.unlockDue(S)) {
      if (OBU.unlockHold(S)) {  
        if (ui.obChain === S.t && ui.obHoldT !== S.t) { ui.obHoldT = S.t; ui.obHoldAt = Date.now() + 1200; }
        if (ui.obHoldT === S.t && Date.now() < ui.obHoldAt) { clearTimeout(ui.obHoldTm); ui.obHoldTm = setTimeout(obAfter, ui.obHoldAt - Date.now() + 30); return; }
      }
      await OBU.unlockCard(obx());
    }
    if (OBU.rulesDue(S) && !$modal.innerHTML && !S.pending) OBU.rulesCard(obx());  
    if (F3.quizDue(S) && !$modal.innerHTML && !S.pending) { await F3U.quiz(f3Ctx()); save(); render(); }  
    if (QRU.due(S) && !$modal.innerHTML && !S.pending) { await QRU.open(qrCtx()); save(); render(); }  
    if (OBU.tourDue(S) && !$modal.innerHTML && !S.pending) { render(); OBU.tour(obx()); }
  } finally { ui.obBusy = false; }
}
 
async function obIntro() {
  if (!S?.ob) return showIntro();
  ui.obBusy = true; try { await playStoryQ(); } finally { ui.obBusy = false; }
  render();
  if ((S.ng?.n || 1) > 1) return showIntro();
  sasuFirstGo(); if (!S.pending) obAfter();
}
 
 
 
const MG_PER_YEAR = 2;
const mgMonths = () => { const k = S.year * 7 + (String(S.seed).length || 3); return [2 + (k % 4), 7 + ((k >> 1) % 4)]; };
const mgCnt = () => (S.mgYr === S.year ? S.mgN ?? 1 : 0);  
 
const mgStartT = (job) => [S.sj?.tipT?.[job], S.sj?.rp?.[job]?.t0, S.mk?.t0?.[job]].filter((v) => typeof v === "number" && v <= S.t);
const mgRest = (job) => !!job && mgStartT(job).some((t0) => S.t - t0 <= 1);
const mgDue = (job) => S.mgForce || (mgCnt() < MG_PER_YEAR && S.cal >= (mgMonths()[mgCnt()] ?? 13) && !Object.values(S.mgT || {}).includes(S.t) && !mgRest(job));  
const MG_EV = { pr: "올해 가장 큰 단체 예약이 들어왔다", cs: "공채 시즌, 의뢰가 한꺼번에 몰렸다", airbnb: "성수기 만실 주간이 시작됐다", ucafe: "1년에 한 번 하는 기계 전체 점검 날", insta: "올해의 콜라보 촬영 제안이 왔다", carwash: "토요일 아침, 같은 주차장에 세 대가 한꺼번에 잡혔다", petsit: "명절 연휴, 맡은 집 여섯 곳의 예약이 한꺼번에 잡혔다", pioneer: "클래스 모집 글에 문의가 한꺼번에 쏟아졌다" };
const MGJ = { pr_manage: ["pr", "hands"], cs_work: ["cs", "write"], ...(D.CS_MENTEE_ON ? { cs_c2up: ["cs", "talk"] } : {})  , ab_host: ["airbnb", "lang"], uc_check: ["ucafe", "sense"], in_post: ["insta", "sense"] };
const MG_SKIP_AT = 3;
 
function mgNext(job, plays = (meta().mgPlays || {})[job] || 0, arg) { const keys = mgKeys(job).filter((k) => MG[k]); return MGPU.forceKey(job)   || mgChoose(S, job, keys, plays, arg); }  
 
function mgWarm(page) { try { if (Object.values(MGJ).some(([j]) => j === page)) mgPrefetch(mgNext(page)); } catch (e) {} }
function mgOffer(id, arg) {
  const [job, stat0] = MGJ[id], stat = mgSkillStat(S, job, stat0), m = meta(), plays = (m.mgPlays || {})[job] || 0, skill = Math.round(S.st[stat] || 0);
   
  mgDoneMap();  
  const gk = mgNext(job, plays, arg), G = gk && MG[gk];
  if (!G) { const res = E.act(S, id, arg); if (!res.ok) return toast([], res.msg); return afterRes(res); }  
  mgPrefetch(gk);  
  const canSkip = plays >= MG_SKIP_AT,   normalB = +(0.9 + Math.min(200, skill) / 200 * 0.25).toFixed(2);
  const finish = (boost, lines) => { S.mgT = S.mgT || {}; S.mgT[job] = S.t; { const n = mgCnt(); S.mgYr = S.year; S.mgN = n + 1; S.mgK = n ? [...(S.mgK || []), gk] : [gk];   } S.mgBoost = boost; closeWin(); const res = E.act(S, id, arg); if (!res.ok) { S.mgBoost = 0; return toast([], res.msg); } OBU.note(S, id, arg, E); res.lines = [...lines, ...(res.lines || [])]; afterRes(res); };
  openWin(`<h2>${esc(G.n)} <span class="tag gold">${esc(MGPU.tag(S, gk)) || (S.cal >= 7 ? "하반기의 큰 일" : "상반기의 큰 일")}</span></h2><div class="small"><b class="gold">${esc(MGPU.head(S, job, gk)   || P5.sx(S, MG_EV[job]) || "큰 일이 왔다")}</b></div><div class="small muted">${esc(G.desc || "")}</div><div class="tiny muted" style="margin-top:4px">${esc(MGPU.note()) || "미니게임은 1년에 두 번, 큰 일이 왔을 때만 나와요. 잘하면 능력치가 오르고, 같이 일하는 사람의 믿음도 올라요."}</div>
    <div class="tiny muted" style="margin-top:6px">점수에 따라 이번 달 ${esc(D.ACTIONS[id].n)} 효과가 ×0.7~1.5. ${canSkip ? `건너뛰면 ${D.STATS[stat]} ${skill} 기준 보통 결과예요.` : `${MG_SKIP_AT}번 해 보면 건너뛰기가 생겨요(지금 ${plays}번).`} 하는 법은 시작 화면에서 알려 드려요.</div>
    <div class="row" style="margin-top:12px">${canSkip ? `<button class="btn grow" data-mgskip>건너뛰기 (보통 결과)</button>` : ""}<button class="btn gold grow" data-mgplay>미니게임 하기</button></div>${BMX.bmOn() && BMX.itemShow("mgSkip") ? (BMX.rankLocked("mgSkip", S) ? `<button class="btn" style="width:100%;margin-top:8px" disabled>🔒 ${esc(BMX.BM.slots.mgSkip.n)} · ${BMX.LOCK_BTN}</button>`   : `<button class="btn" style="width:100%;margin-top:8px" data-mgskipbest>${esc(BMX.label("mgSkip"))} · 안 하고 최고 결과</button>`) : ""}
    <button class="btn" style="width:100%;margin-top:8px" data-mgcancel data-close>취소 (이번엔 안 함)</button>`, (w) => {
    w.querySelector("[data-mgcancel]").onclick = () => closeWin();
    w.querySelector("[data-mgskip]")?.addEventListener("click", () => { const r = mgSkipResult(false, normalB); finish(r.boost, [r.line]); });  
    w.querySelector("[data-mgskipbest]")?.addEventListener("click", async () => { const pr = await BMX.pay("mgSkip", { S }); if (!pr.ok) return toast([], pr.msg); const r = mgSkipResult(true, normalB); finish(r.boost, [r.line, ...E.mgTrust(S, job), ...GC.mgReward(S, E.R(S), job), ...E.mgStat(S, job, r.grade)]); });  
    w.querySelector("[data-mgplay]").onclick = () => {
      openWin(`<div class="mghost"></div><button class="mgquit" data-mgquit>그만하기 (보통 결과)</button>`, async (w2) => {
         
        let bail; const bailP = new Promise((res) => { bail = res; });
        const onErr = (e) => { try { console.warn("미니게임 오류", gk, e?.error || e?.reason || e); } catch (e2) {} bail("err"); };
        window.addEventListener("error", onErr); window.addEventListener("unhandledrejection", onErr);
        w2.querySelector("[data-mgquit]").onclick = () => bail("quit");
        let r = null, err = false;
        try { r = await Promise.race([mgRun(gk, w2.querySelector(".mghost"), { skill, avatar: S.me.avatar || null, gender: S.me.gender || "F", plays: mgDoneMap()[gk]?.n || 0  , ctx: mgCtx(S, job, arg) }), bailP]); } catch (e) { r = null; err = true; try { console.warn("미니게임 오류", gk, e); } catch (e2) {} }
        window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onErr);
        if (r === "quit") return finish(normalB, [`미니게임 그만하기: 보통 결과(효과 ×${normalB})`]);
        if (r === "err") { r = null; err = true; }
        if (r && r.loadFail) return finish(normalB, [`미니게임을 불러오지 못했어요: 보통 결과(효과 ×${normalB})`]);  
        const mm = meta(); mm.mgPlays = { ...(mm.mgPlays || {}), [job]: plays + 1 }; setMeta(mm); S.mgC = { ...(S.mgC || {}), [gk]: ((S.mgC || {})[gk] || 0) + 1 };  
        if (err || !r || !Number.isFinite(+r.score)) return finish(normalB, [`미니게임을 끝까지 못 했어요: 보통 결과(효과 ×${normalB})`]);  
        mgRecord(gk, r); try { const m3 = meta(); m3.mgAv = { avatar: S.me.avatar || null, gender: S.me.gender || "F" }; setMeta(m3); } catch (e) {}  
        let sc = Math.max(0, Math.min(1, +r.score));
         
         
        const showR = ADS.show(), showB = BMX.itemShow("mgBest");  
        if (BMX.bmOn() && sc < 0.6 && (showR || showB)) { const lkR = BMX.rankLocked("mgRetry", S), lkB = BMX.rankLocked("mgBest", S), usedR = S.mgBmRetry === S.year, lk = (n) => `🔒 ${esc(n)} · ${BMX.LOCK_BTN}`;
          const pick = await new Promise((res) => openWin(`<h2>아쉬운 결과 <span class="tag red">${esc(r.grade || "보통")}</span></h2><div class="small muted">올해의 큰 일은 한 번뿐이에요. 어떻게 할까요?</div><div class="col" style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${showR ? `<button class="btn gold" data-bmp="mgRetry" ${lkR || usedR ? "disabled" : ""}>${lkR ? lk(BMX.BM.slots.mgRetry.n) : usedR ? `${esc(BMX.BM.slots.mgRetry.n)} · 올해 씀(해마다 1번)` : esc(ADS.label("mgRetry"))}</button>` : ""}${showB ? `<button class="btn" data-bmp="mgBest" ${lkB ? "disabled" : ""}>${lkB ? lk(BMX.BM.slots.mgBest.n) : esc(BMX.label("mgBest"))}</button>` : ""}${(showR && lkR) || (showB && lkB) ? `<div class="tiny muted">1회차 첫 3년은 순위를 겨루는 판이라 막아 둬요. 순위는 실력으로만!</div>` : ""}<button class="btn" data-bmp="">이대로 받기</button></div>`, (w3) => w3.querySelectorAll("[data-bmp]").forEach((bt) => bt.onclick = async () => { const k = bt.dataset.bmp; if (k) { if (bt.disabled) return; bt.disabled = true; const pr = k === "mgRetry" ? await ADS.rewarded("mgRetry") : await BMX.pay(k, { S }); bt.disabled = false; if (!pr.ok) return pr.msg && toast([], pr.msg); } res(k); }), true, true));
          if (pick === "mgRetry") { closeWin(); S.mgBmRetry = S.year; return mgOffer(id, arg); }
          if (pick === "mgBest") { sc = 1; r.grade = "대성공"; } }
        if (D.ORDER_ON) S.mgLs = { ...(S.mgLs || {}), [job]: Math.round(sc * 100) / 100 };  
        const b = +(0.7 + sc * 0.8).toFixed(2), trust = sc >= 0.6 ? E.mgTrust(S, job) : [];
        finish(b, [`미니게임 ${r.grade || "보통"} · 효과 ×${b}`, ...trust, ...(r.grade === "대성공" ? GC.mgReward(S, E.R(S), job) : []), ...E.mgStat(S, job, r.grade || (sc >= 0.85 ? "대성공" : sc >= 0.6 ? "성공" : "")), ...MGPU.poolDone(S, job, gk, sc, r.grade)  , ...(plays + 1 === MG_SKIP_AT ? ["이제 건너뛰기를 쓸 수 있어요"] : [])]);
      }, true, true);
    };
  }, true, true);
}
 
function mgAutoLine(id, arg) {
  if (!MGJ[id] || !mgDue(MGJ[id][0]) || E.canAct(S, id, arg) || !mgKeys(MGJ[id][0]).some((k) => MG[k])) return [];
  const [job, stat0] = MGJ[id], gk = mgNext(job, undefined, arg); if (!gk || !MG[gk]) return [];
  const v = S.mgLs?.[job], b = v != null ? +(0.7 + v * 0.9 * 0.8).toFixed(2) : +(0.9 + Math.min(200, Math.round(S.st[mgSkillStat(S, job, stat0)] || 0)) / 200 * 0.25).toFixed(2), n = mgCnt();
  S.mgT = S.mgT || {}; S.mgT[job] = S.t; S.mgYr = S.year; S.mgN = n + 1; S.mgK = n ? [...(S.mgK || []), gk] : [gk]; S.mgBoost = b; return [`큰 일 「${MG[gk].n}」도 손에 익은 대로 · 효과 ×${b}`];
}
function odCtx() { return { S, E, D, esc, won, toast, save, render, after: afterRes, show: showScene, ask: (id, arg) => { const a = D.ACTIONS[id]; return (a?.pick && arg === undefined) || ASKU.needAsk(askSpec(id, arg)); }, mgAuto: mgAutoLine, act: (id, arg) => { const r = E.act(S, id, arg === undefined ? defaultArg(id) : arg); if (r.ok) OBU.note(S, id, arg, E); return r; } }; }
  { const g = (S) => LFU.goOpts(S, won), h = (S) => TX.HRS.map(([t, d], i) => ({ t: `${t} · ${d}`, on: TX.hrsOf(S) === i, run: () => TX.setHrs(S, i) })); RCU.FIX["교통비"] = g; RCU.FIX["택시비"] = g; RCU.FIX["낮 응답이 늦어 놓친 손님"] = h; }
const f4Ctx = () => ({ ...odCtx(), goTo: (g) => todoGo(g), openWin, closeWin, go, ui, mgOn: (id) => !!(MGJ[id] && mgDue(MGJ[id][0]) && mgKeys(MGJ[id][0]).some((k) => MG[k])) });  
function deskOpenWin() { DESKU.deskWin(S, { openWin, closeWin, save, render, toast }); }  
function afterRes(res) {
  if (res.desk && D.CSDESK_ON) { save(); render(); if (S.pending) showScene(); else deskOpenWin(); return; }  
  if (res.lines?.length || res.msg) { if (S.pending) ui.preFx = { lines: res.lines || [], msg: res.msg, pic: res.pic }; else toast(res.lines, res.msg, res.pic); }
  if (res.open?.startsWith("listings:")) { ui.page = "pr"; ui.prFlow = { step: "list", dk: res.open.split(":")[1] }; }
  save(); render();
  if (res.lvCut && lvCutPlay(res.lvCut, () => { if (S.pending) showScene(); })) return;  
  if (S.pending) showScene();
}
 
function hobbyPick() {
  const J = S.hb.joined;
  if (!J.length) { toast([], "가입한 취미가 없어요. 취미 화면에서 먼저 가입해요"); return go("hobby"); }
  if (J.length === 1) return doAct("hb_go", J[0]);
  const left = J.filter((h) => S.hb.lastT[h] !== S.t).length;
  openWin(`<h2>어느 모임에 갈까요? <button class="x" data-close>✕</button></h2><div class="pick">${J.map((h) => { const H = D.HOBBIES[h], done = S.hb.lastT[h] === S.t; return `<button data-hb="${h}" ${done ? "disabled" : ""}><b>${esc(H.n)}</b><span class="tiny muted">${done ? "이번 달 모임은 다녀왔어요" : "⚡1 · " + (SJ.hbLv(S, h) >= SJ.HB_LEAD ? "운영진이라 회비 없음" : "회비 " + won(SJ.hbFee(S, h)))}</span></button>`; }).join("")}</div>${left ? "" : `<div class="small muted" style="margin-top:8px">이번 달 모임은 다 다녀왔어요.</div>`}`, (w) => w.querySelectorAll("[data-hb]").forEach((b) => b.onclick = () => { closeWin(); doAct("hb_go", b.dataset.hb); }));
}
function pickFor(id) {
  const a = D.ACTIONS[id];
  if (a.pick === "stat") {
    openWin(`<h2>${esc(a.n)} <button class="x" data-close>✕</button></h2><p class="muted small">공부형은 100%, 경험형은 30%만 올라요. 매력·체력은 몸과 생활로.</p><div class="pick">${D.STAT_KEYS.filter((k) => D.STAT_KIND_N[D.STAT_KIND[k]].study > 0).map((k) => `<button data-pick="${k}"><b>${D.STATS[k]} <span class="kindtag ${D.STAT_KIND[k]}">${D.STAT_KIND_N[D.STAT_KIND[k]].n}${D.STAT_KIND[k] === "exp" ? " 30%" : ""}</span></b><span class="muted">지금 ${Math.round(S.st[k])} · ${E.statZone(S.st[k]).n}${E.brkOn(S, k) ? " · 돌파 중" : ""}${E.statRoom(S, k) < 0.05 ? ' · <b class="bad">이번 달은 다 올랐어요</b>' : ""}</span><span class="tiny muted">${STAT_USE[k]}</span></button>`).join("")}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  } else if (a.pick === "beauty") {
    openWin(`<h2>꾸미기 · 매력 관리 <button class="x" data-close>✕</button></h2><div class="acts" style="padding:0">${D.BEAUTY.map((b) => `<button class="actrow" data-pick="${b.k}"><div class="ic">${ic("spark")}</div><div class="grow"><div class="t">${b.n} <span class="gold small">${won(-b.cash)}</span></div><div class="d">${b.desc}</div><div class="chips"><span class="p">매력 +${b.charm}</span>${b.talk ? `<span class="p">말빨 +${b.talk}</span>` : ""}</div></div><span class="ap">⚡1</span></button>`).join("")}</div><p class="muted small">지금 매력 ${Math.round(S.st.charm)} · 행동력 ${S.ap}/${S.apMax} · 현금 ${won(S.cash)}</p>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  } else if (a.pick === "bar") barWin(id);  
  else if (a.pick === "district") { ui.page = "pr"; ui.prFlow = { step: "district" }; render(); }
  else if (a.pick === "decor") { const rm = S.pr.rooms[0]; if (!rm) return toast([], "지점이 없어요"); ui.prFlow = { step: "decor", id: rm.id, picks: { ...rm.decor } }; go("pr"); }
  else if (a.pick === "quiz") quizWin(id);
  else if (a.pick === "ucarea") openWin(`<h2>어느 상권을 볼까요? <button class="x" data-close>✕</button></h2><div class="pick">${Object.entries(D.UC_AREAS).map(([k, A]) => `<button data-pick="${k}"><b>${esc(A.n)}</b><span class="tiny muted">유동인구 ${"●".repeat(Math.round(A.traffic * UC.weekendF(A) * 3))} · 월세 ${A.rent[0]}~${A.rent[1]}만(10평) · 경쟁 ${A.comp}곳</span><span class="tiny muted">${esc(A.tip)}</span>${A.risk ? `<span class="tiny bad">⚠ ${esc(A.risk)}</span>` : ""}</button>`).join("")}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  else if (a.pick === "abregion") openWin(`<h2>어느 지역을 볼까요? <button class="x" data-close>✕</button></h2><div class="pick">${Object.entries(D.AB_REGIONS).map(([k, R]) => `<button data-pick="${k}"><b>${esc(R.n)}</b><span class="tiny muted">외국인 ${Math.round(R.foreign * 100)}% · 1박 약 ${R.adr}만 · 월세 ${R.rent[0]}~${R.rent[1]}만</span><span class="tiny muted">${esc(R.tip)}</span><span class="tiny ${R.city ? "bad" : "good"}">${R.city ? "합법 등록이면 외국인만 받아요" : "합법 등록해도 누구나 받아요"}</span></button>`).join("")}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  else if (a.pick === "grad") {
    openWin(`<h2>대학원 고르기 <button class="x" data-close>✕</button></h2><p class="muted small">다니는 동안 매달 등록금이 나가고 행동력이 1 줄어요. 30개월 안에 수업 20번을 채우면 졸업해요.</p><div class="pick">${Object.entries(D.GRADS).map(([k, g]) => `<button data-pick="${k}"><b>${esc(g.n)}</b><span class="tiny muted">입학금 ${won(g.cash)} · 월 ${won(g.fee)}</span><span class="tiny muted">${esc(g.desc)}</span><span class="tiny good">졸업: ${Object.entries(g.done).map(([s, v]) => `${D.STATS[s]} +${v}`).join(", ")}</span></button>`).join("")}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  }
  else if (a.pick === "fp") {  
    const O = FPM.options(S);
    openWin(`<h2>${esc(a.n)} <button class="x" data-close>✕</button></h2><p class="muted small">본업 초반엔 평일 손님이 비어요. 투잡마다 달 한 번 · 같은 대책을 연달아 쓰면 효과 절반 · 쓰면 마케팅 +0.5${E.apCost(S, id) === 0 ? " · <b class=\"gold\">이번 달 한 번은 행동력 0</b>" : ""}</p>${O.map((o) => `<div class="small" style="margin-top:8px"><b>${esc(o.n)}</b> · 평일 수요 ${Math.round(o.wk * 100)}%${o.done ? " · 이번 달 세움" : ""}</div><div class="pick">${o.list.map((x) => `<button data-pick="${o.job}:${x.i}" ${x.why ? "disabled" : ""}><b>${esc(x.n)}${o.last === x.i ? " <span class=\"tiny muted\">(지난번과 같음)</span>" : ""}</b><span class="tiny muted">${esc(x.d)}</span><span class="tiny ${x.k === "money" ? "gold" : "good"}">${x.k === "money" ? `${x.cost}만 · 평일 수요 +${Math.round(FPM.FULLPREP.act.mgain * 100)}%p` : `${x.k === "mkt" ? "마케팅" : "말빨"} 판정 ${Math.round(x.p * 100)}% · 성공 +${Math.round(FPM.FULLPREP.act.gain[1] * 100)}%p / 실패 +${Math.round(FPM.FULLPREP.act.gain[0] * 100)}%p`}</span>${x.why ? `<span class="tiny bad">${esc(x.why)}</span>` : ""}</button>`).join("")}</div>`).join("") || '<div class="muted small">대책이 필요한 투잡이 없어요</div>'}`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  }
  else if (a.pick === "co") {  
    { const w0 = E.canAct(S, id); if (w0) return toast([], w0); }
    const L = MVJ.applyOptions(S);
    openWin(`<h2>${esc(a.n)} <button class="x" data-close>✕</button></h2><p class="muted small">아직 안 가 본 회사 ${L.length}곳. 고르면 서류는 통과, 다음 달 면접이에요. 한 판 이직은 두 번까지.</p><div class="pick">${L.map((x) => `<button data-pick="${esc(x.cid)}"><b>${esc(x.name)} <span class="tiny muted">${esc(x.kind)}</span></b><span class="tiny muted">${esc(x.mood)}</span>${x.whoN ? `<span class="tiny good">${esc(jo(x.whoN, "이", "가"))} 다니는 회사</span>` : ""}${x.wave ? `<span class="tiny bad">⚠ ${esc(x.wave)}</span>` : ""}${x.again ? `<span class="tiny muted">지난번에 떨어진 곳</span>` : ""}</button>`).join("") || '<div class="muted small">더 지원할 회사가 없어요</div>'}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  }
  else if (a.pick === "ls") {  
    const L = LSM.skills(S);
    openWin(`<h2>${esc(L[0]?.who || "배우자")}의 필살기 <button class="x" data-close>✕</button></h2><p class="muted small">${esc(a.desc)}</p><div class="pick">${L.map((x) => `<button data-pick="${x.job}" ${x.why ? "disabled" : ""}><b>${esc(x.who)}의 필살기: ${esc(x.n)}</b><span class="tiny muted">${esc(x.jn)} · ${esc(x.kn || LSM.KIND_N[x.k] || "")}</span>${x.why ? `<span class="tiny bad">${esc(x.why)}</span>` : ""}</button>`).join("")}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  }
  else if (a.pick === "sj") {
    const list = Object.entries(D.SIDEJOBS).filter(([k]) => SJ.mainPlay(k) && (id === "sj_report" ? !SJ.isFound(S, k) : !S.sj.know[k] && ((S.sj.int[k] || 0) >= 30 || SJ.isFound(S, k))));  
    openWin(`<h2>${esc(a.n)} <button class="x" data-close>✕</button></h2><p class="muted small">${esc(a.desc)}</p><div class="pick">${list.map(([k, j]) => `<button data-pick="${k}"><b>${esc(j.n)}</b><span class="tiny muted">관심 ${Math.round(S.sj.int[k] || 0)}${j.play ? "" : " · 준비 중"}</span></button>`).join("") || '<div class="muted small">고를 투잡이 없다</div>'}</div>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { closeWin(); doAct(id, b.dataset.pick); }));
  }
}
 
 
const barAway = (s, id) => E.HL.isAway(s, id);
const BAR_LB = { pub: "한잔하기", alley: "호프에서 한잔", gate: "대학가 술집에서 한잔", rooftop: "루프탑에서 한잔", home: "집에서 혼술" };
function barLock(x) { const rg = D.REGIONS.find((r) => r.id === x.rg); if (!OBU.pinOk(S, x.pin)) return "아직 지도에 없는 동네예요"; if (rg?.unlock && !rg.unlock(S)) return "아직 갈 수 없는 동네예요"; return ""; }
function barFaces(x) { const ids = (S.spot[x.spot] || []).filter((id) => E.CHAR[id] && !S.rel[id]?.spouse).slice(0, 3); if (x.k === "home" && S.fam.spouse && !barAway(S, S.fam.spouse) && E.CHAR[S.fam.spouse]) ids.unshift(S.fam.spouse); return ids.length ? `<span class="a6bar-fs">${ids.map((id) => `<span class="a6bar-f">${img(faceSrc(id, "neutral"))}</span>`).join("")}</span>` : ""; }
const barChips = (x) => `<span class="p">멘탈 +${x.mental}</span>${Object.entries(x.stat).map(([k, v]) => `<span class="p">${D.STATS[k]} +${v}</span>`).join("")}<span class="m">돈 ${won(x.cash)}</span>`;
function barWin(id) {
  { const w0 = E.canActBase(S, id); if (w0) return toast([], w0); }
  const L = E.BAR.rows(S, barAway), rgN = (x) => D.REGIONS.find((r) => r.id === x.rg)?.n || "";
  openWin(`<h2>어디로 갈까? <button class="x" data-close>✕</button></h2><div class="acts" style="padding:0">${L.map((x) => { const lk = barLock(x); return `<button class="actrow a6bar-r${lk ? " a6bar-lk" : ""}" data-pick="${x.k}" ${lk ? "disabled" : ""}><div class="ic">${ic(lk ? "lock" : "glass")}</div><div class="grow"><div class="t">${esc(x.n)} <span class="tiny muted">${esc(rgN(x))}</span> <span class="gold small">${won(-x.cash)}</span></div><div class="d">${esc(lk || x.d)}</div>${lk ? "" : `<div class="chips">${barChips(x)}</div>`}</div>${lk ? "" : barFaces(x)}<span class="ap">⚡1</span></button>`; }).join("")}</div><p class="muted small">행동력 ${S.ap}/${S.apMax} · 현금 ${won(S.cash)}</p>`, (el) => el.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { if (b.disabled) return; closeWin(); doAct(id, b.dataset.pick); }));
}
function barRow(k) { const x = E.BAR.rows(S, barAway).find((r) => r.k === k); if (!x || !OBU.actOk(S, "drink")) return ""; const why = E.canAct(S, "drink", k); return `<button class="actrow" data-act="drink" data-arg="${k}" ${why ? `data-why="${esc(why)}" style="opacity:.5"` : ""}><div class="ic">${ic("glass")}</div><div class="grow"><div class="t">${esc(BAR_LB[k] || x.n)}</div><div class="d">${esc(why || x.d)}</div><div class="chips">${barChips(x)}</div></div>${barFaces(x)}<span class="ap">⚡1</span></button>`; }
 
function spotActs(sp) { if (!D.BAR_ON) return sp.acts.filter(visibleAct).map((id) => actRow(id, defaultArg(id))).join(""); const bk = E.BAR.BAR.order.find((k) => E.BAR.BAR.places[k].spot === sp.id); return sp.acts.filter(visibleAct).filter((id) => id !== "drink" && id !== "drink_fancy").map((id) => actRow(id, defaultArg(id))).join("") + (bk ? barRow(bk) : ""); }
 
function quizWin(id) {
  const why = E.canAct(S, id, 0); if (why) return toast([], why);
   
  const seen = S.cs.qSeen || [], allI = D.CS_QUIZ.map((_, k) => k), fresh = allI.filter((k) => !seen.includes(k)), idx = shuffle(fresh.length >= 3 ? fresh : allI).slice(0, 3);
  S.cs.qSeen = [...seen, ...idx].slice(-18);
  const qs = idx.map((k) => D.CS_QUIZ[k]); let i = 0, score = 0;
  const show = (fb) => {
    if (i >= qs.length) return openWin(`<h2>집중 첨삭 끝 <button class="x" data-close>✕</button></h2><div class="quizres"><b class="gold">${score} / 3</b><div class="small muted">${score === 3 ? "완벽해요. 고객이 감동했어요." : score === 2 ? "꽤 잘 봤어요." : score === 1 ? "아쉬운 데가 많았어요." : "고객이 고개를 갸웃했어요."}</div></div><button class="btn gold" style="width:100%;margin-top:10px;padding:12px" data-qdone>결과 반영 (행동력 1)</button>`, (w) => w.querySelector("[data-qdone]").onclick = () => { closeWin(); doAct(id, score); }, true);
    const q = qs[i];
    openWin(`<h2>집중 첨삭 ${i + 1}/3 <span class="tag gold">${score}점</span></h2>${fb || ""}<div class="quizq">${esc(q.q)}</div><div class="choices">${q.opts.map((o, k) => `<button data-qa="${k}"><span>${esc(o)}</span></button>`).join("")}</div>`, (w) => w.querySelectorAll("[data-qa]").forEach((b) => b.onclick = () => { const ok = +b.dataset.qa === q.a; if (ok) score++; i++; show(`<div class="quizfb ${ok ? "ok" : "ng"}">${ok ? "맞아요!" : "아쉬워요."} ${esc(q.why)}</div>`); }), true);
  };
  show();
}
const STAT_USE = { talk: "상담·면접 코칭·설득", write: "자소서 첨삭·블로그", sense: "인테리어·사진·디자인 (나이 들면 떨어짐)", mkt: "유입·광고·SNS", hands: "수리·청소·셀프 공사", num: "입지·재무·협상", career: "직무 지식·승진(회사 다니면 저절로 조금씩)", charm: "첫인상·연애", body: "최대 스태미너·행동력", lang: "에어씨앤씨 외국인 응대·해외영업·구매" };

 
 
const bgmLove = (sc) => !!sc && (((sc.kind === "meet" || sc.kind === "arc") && !!E.CHAR[sc.who] && E.isRomanceable(S, E.CHAR[sc.who])) || sc.kind === "wedding" || sc.tag === "가족" || sc.onChoose === "baby" || sc.onChoose === "fam_oppose" || sc.cine === "lover" || sc.title === "아이가 태어났다");
function bgmSlot() {
  if (!S) return "title";
  if (S.over || S.ended) return S.over || (S.ended === "age" && !S.fireAt && !E.G45?.endsOf?.(S)?.length) ? "over" : "ending";  
  if (bgmLove(S.pending)) return "love";
  if (S.debtLate > 0 || S.pending?.warn) return "crisis";  
  if (ui.page === "sj" || D.SIDEJOBS[ui.page] || REG.get(ui.page)) return "board";
  return bgmHome(S);
}
 
function bgmHome(s) {
  const a = Math.floor(s.age || 27), era = a <= 31 ? 1 : a <= 39 ? 2 : a <= 44 ? 3 : 4, qt = s.fp?.o0;
  if ((s.co?.quit || s.co?.fired) && (s.sj?.active || []).length && qt != null && s.t - qt < 12) return "homef";
  return "home" + era + ((s.fam?.kids || []).some((k) => s.t - (k.born ?? -999) < 84) ? "k" : "");
}
let bgmQ = false;  
function bgmGo() { if (bgmQ) return; bgmQ = true; queueMicrotask(() => { bgmQ = false; try { BGM.play(bgmSlot()); } catch (e) {} }); }

 
const fkCtx = () => ({ S: () => S, E, D, RD, $app, esc, won, FX, ST, SLOT: () => SLOT, summary, save, render, shuffle, face: (id) => { try { return faceSrc(id, "smile"); } catch (e) { return null; } } });
function render() {
  bgmGo();
  if (!S) return renderTitle();
  if (endLeft()) { const idle = () => !$modal.innerHTML && !document.querySelector(".cine, .a6w"); if (idle()) setTimeout(() => { if (endLeft() && idle()) continueChain(); }, 0); return; }  
  if (RD.atFork(S)) { if (!S.finR1 && !FIN_ON && S.ob) return finPlay(true); return FK.render(fkCtx()); }  
  if (S.over || S.ended) return renderEnding();
  if (!unlocked(ui.page)) ui.page = "home";
  try { lvUnlockWatch(); } catch (e) {}
  const dk =(pg, d) => pg + "|" + (d.dataset.fk || d.querySelector("summary")?.textContent || "").replace(/[\d,.]+/g, "#"), oldPg = document.body.dataset.page, openK = new Set([...$app.querySelectorAll("details[open]")].map((d) => dk(oldPg, d)));  
  document.body.dataset.page = ui.page;  
  OBU.look(S, ui);   { const q = OBU.questTick(S, E); if (q) { if (q.n === 7) ui.q7 = OBU.firstSideAmt(S);   else { toast([q.done || "메인 퀘스트를 끝냈어요"], `퀘스트 ${"①②③④⑤⑥⑦⑧⑨"[q.n - 1]} ${q.title} 완료!`); try { FX.play("ok"); } catch (e) {} } } }  
  S.tileSeen = S.tileSeen || {}; if (!S.tileSeen[ui.page] && PAGE_TIP[ui.page] && S.t < 12 && !(OBU.firstMonth(S) && ui.page === "home") && !(ui.page === "map" && S.ob && OBU.cueNow(S, E))  ) ui.tip = ui.page; else if (ui.tip !== ui.page) ui.tip = null;  
  if (!(ui.page === "map" && S.ob && OBU.cueNow(S, E))) S.tileSeen[ui.page] = 1;
  const pages = { home: pgHome, map: pgMap, people: pgPeople, me: pgMe, sj: pgSJ, co: pgCo, hobby: pgHobby, family: pgFamily, pr: pgPR, cs: pgCS, insta: pgInsta, grad: pgGrad, airbnb: pgAirbnb, ucafe: pgUcafe, ...PLUG_PAGES };
  $app.innerHTML = top() + pager() + `<div class="page ${ui.dir > 0 ? "inR" : ui.dir < 0 ? "inL" : ""}">${ui.tip === ui.page ? `<div class="coach tjx-tip"><b>${ic("info")}${esc(PAGE_N[ui.page] || "")} 처음이죠?</b><div class="small" style="margin-top:4px;line-height:1.6;padding-right:4px">${(ui.page === "sj" && S.ob ? PAGE_TIP.sjOb : "") || PAGE_TIP[ui.page]}</div><button class="x" data-tipx>알겠어요</button></div>` : ""}${S.sj?.active?.includes(ui.page) ? QRU.strip(qrCtx()) : ""}${F4U.jobTop(f4Ctx(), ui.page)}${ODU.head(odCtx(), ui.page)  }${pages[ui.page]()}${RLU.card(S, ui.page, esc)}${["airbnb", "ucafe", "petsit", "carwash", "buying", "chicken", "tutoring"].includes(ui.page) ? GOAL.s2Card(S, ui.page, esc) : ""  }</div>` + nav();
  ODU.bind(odCtx(), ui.page); RLU.bind(S, { save, render, toast });  
  ui.dir = 0;
  if (openK.size) $app.querySelectorAll("details:not([data-fk])").forEach((d) => { if (openK.has(dk(ui.page, d))) d.open = true; });
  bind();
  try { OBU.cuePaint(S, E, ui, $app, !!($modal.innerHTML || S.pending || S.sceneQ?.length || S.storyQ?.length || ui.obBusy || OBU.unlockDue(S) || document.querySelector(".cine,.a6w,.sto-ov")), save); } catch (e) { console.warn(e); }  
  osFit();  
  mgWarm(ui.page);
  if (S.pending && !$modal.innerHTML) setTimeout(() => { if (S && S.pending && !S.over && !S.ended && !$modal.innerHTML && !document.querySelector(".cine, .trt-ov")) showScene(); }, 0);
  else if (S.sj?.tipNew?.length && !$modal.innerHTML) setTimeout(() => { if (S && S.sj.tipNew?.length && !S.pending && !S.over && !S.ended && !$modal.innerHTML && !document.querySelector(".cine")) { const k = S.sj.tipNew.shift(); save(); tipsWin(k, true); } }, 0);  
  else if (!$modal.innerHTML && wearNext()) setTimeout(wearShow, 60);  
  else if (S.ob && !ui.obBusy) setTimeout(obAfter, 60);  
}
 
const PAGE_TIP = {
  map: "동네를 누르면 장소와 그곳 사람들이 보여요. <b>'???'</b>에게 말을 걸면 인연이 돼요.",
  co: "평가는 해마다 12월(연말 결산 때), 대부분 B예요. 연봉은 천천히 오르고, 지방 발령이나 구조조정 같은 일도 생겨요.",
  sj: "정해진 투잡은 없어요. 회사 소문, 너튜브, 취미에서 발견하고 두 개까지 할 수 있어요. 안 해도 괜찮아요. 아래 칸을 누르면 그 투잡의 리포트·시작 단추가 나와요.",
  sjOb: "투잡 칸이 생겼어요. 시작은 <b>8개월 차부터</b>예요. 너튜브·리포트, 지도의 <b>투잡 골목</b>, 선배를 찾아가 이해도를 100%까지 채운 투잡만 시작할 수 있어요. 아래 칸을 누르면 리포트·준비·시작 단추가 나와요.",
  me: "<b>스태미너</b>는 행동을 하면 줄고, 많이 쓰면 다음 달 행동력도 줄어요. 운동과 취미로 체력을 키워 두면 나중에 편해요.",
  hobby: "취미에서 인연을 만나고 투잡 단서를 주워들어요. 회사·취미·투잡 화면은 오른쪽 위 <b>전체 메뉴</b>에 다 있고, 왼쪽 위 <b>뒤로</b>는 방금 본 화면으로 가요.",
};
 
const TILE = {
  people: { ic: "users", bg: "img/keyvisual.webp", lock: "첫 인연을 만나면" },
  map: { ic: "map", bg: "img/bg_insta.webp", lock: "" },
  home: { ic: "home", bg: "img/bg_office.webp", lock: "" },
  sj: { ic: "search", bg: "img/diorama.webp", lock: "첫 달이 지나면" },
  me: { ic: "user", bg: "img/bg_home.webp", lock: "" },
  co: { ic: "brief", bg: "img/bg_office.webp", lock: "" },
  hobby: { ic: "music", bg: "img/keyvisual.webp", lock: "" },
  family: { ic: "baby", bg: "img/bg_home.webp", lock: "결혼하면" },
  pr: { ic: "door", bg: "img/bg_partyroom.webp", lock: "투잡 탐색에서 파티룸 시작" },
  insta: { ic: "cam", bg: "img/bg_insta.webp", lock: "투잡 탐색에서 인별그램 시작" },
  airbnb: { ic: "bld", bg: "img/bg_home.webp", lock: "투잡 탐색에서 에어씨앤씨 시작" },
  ucafe: { ic: "glass", bg: "img/bg_office.webp", lock: "투잡 탐색에서 무인카페 시작" },
  grad: { ic: "book", bg: "img/bg_office.webp", lock: "스터디카페에서 대학원에 들어가면" },
  cs: { ic: "pen", bg: "img/bg_insta.webp", lock: "투잡 탐색에서 컨설팅 시작" },
  more: { ic: "lock", bg: "", lock: "다음 업데이트" },
};
function unlocked(k) {
  if (!OBU.pageOk(S, k)) return false;  
  if (["home", "map", "me", "co", "hobby"].includes(k)) return true;
  if (k === "people") return Object.keys(S.rel).length > 0;
  if (k === "sj") return S.sj.open;
  if (k === "family") return !!(S.fam.spouse || S.fam.kids.length);
  if (k === "pr" || k === "cs" || k === "insta" || k === "airbnb" || k === "ucafe") return SJ.isActive(S, k);
  if (k === "grad") return !!S.grad;
  if (REG.get(k)) return SJ.isActive(S, k);
  return false;
}
const PAGE_N = { ...Object.fromEntries(D.HUB.flat().map((x) => [x.k, x.n])), people: "사람들" };  
function order() { return D.HUB.flat().map((x) => x.k).filter(unlocked); }
function go(k, dir = 0) { if (!unlocked(k)) return; if (k !== ui.page) { ui.hist = (ui.hist || []).filter((x) => x !== k); if (ui.page) ui.hist.push(ui.page); ui.hist = ui.hist.slice(-12); } ui.page = k; ui.dir = dir; if (k === "map") { ui.region = null; ui.mapY = null; } if (k === "home") ui.stageY = 0; if (k === "pr" && dir) ui.prFlow = null; render(); window.scrollTo(0, 0); }
function step(d) { const o = order(); const i = o.indexOf(ui.page); const k = o[(i + d + o.length) % o.length]; go(k, d); }
 
 
 
const notiLogs = () => (S.log || []).filter((l) => l.kind);
const notiKey = (l) => (l ? l.t + "|" + l.text : "");
function notiNew() { const L = notiLogs(), top = S.notiTop; if (top === undefined) return Math.min(L.length, 9); const i = L.findIndex((l) => notiKey(l) === top); return i < 0 ? Math.min(L.length, 40) : i; }
function bellBtn() { const n = notiNew() + (S.sj?.tipNew?.length || 0); return `<button class="a6bell" data-noti aria-label="알림">${icB("bell")}${n ? `<i>${n > 9 ? "9+" : n}</i>` : ""}</button>`; }
function tipsHtml(job) { const T = job === "cs" && D.CSDESK_ON && DESKU.tips ? DESKU.tips(SJ.TIPS[job]) : job === "pioneer" ? P5.sxAll(S, SJ.tipsOf(S, job)) : SJ.tipsOf(S, job); if (!T) return ""; return `<div class="a6tip-lead">${esc(T.lead || "")}</div><ol class="a6tip">${(T.tips || []).map(([h, t]) => `<li><b>${esc(h)}</b><span>${esc(t)}</span></li>`).join("")}</ol>`; }
function tipsWin(job, first) {
  const j = D.SIDEJOBS[job]; if (!j || !SJ.TIPS[job]) return;
  openWin(`<h2>${esc(j.n)} · 조사 노트 <button class="x" data-close>✕</button></h2><div class="small muted">${first ? "지금까지 조사로 알게 된 것은 다음과 같다." : "시작할 때 정리해 둔 것."} 위쪽 종을 누르면 언제든 다시 볼 수 있어요.</div>${tipsHtml(job)}<div class="a6tip-foot">${esc((SJ.TIPS.common || "").replace("손님이 기대의 일부만 와요", job === "club" && D.CLUB1_ON ? "빈자리가 더 많아요" : "손님이 기대의 일부만 와요"))}</div><button class="btn gold" style="width:100%;margin-top:12px;padding:12px" data-close>${first ? "알겠다, 시작하자" : "닫기"}</button>`);
}
function notiWin() {
  const jobs = [...new Set([...(S.sj.active || []), ...Object.keys(S.sj.tipT || {})])].filter((k) => SJ.TIPS[k] && D.SIDEJOBS[k]);
  const L = notiLogs(), nNew = notiNew(), show = L.slice(0, 40);
  const tips = jobs.length ? jobs.map((k) => `<details class="a6noti-d"${jobs.length === 1 ? " open" : ""}><summary><b>${esc(D.SIDEJOBS[k].n)}</b><span>조사 노트 ${SJ.tipsOf(S, k).tips.length}가지</span></summary>${tipsHtml(k)}</details>`).join("") : `<div class="small muted">투잡을 시작하면 그 투잡의 조사 노트가 여기에 쌓여요.</div>`;
  const news = show.length ? `<div class="a6noti-l">${show.map((l, i) => `<div class="${i < nNew ? "new" : ""}"><span>${l.age}세 ${l.cal}월</span><p>${esc(l.text)}</p></div>`).join("")}</div>` : `<div class="small muted">아직 쌓인 소식이 없어요.</div>`;
  S.notiTop = notiKey(L[0]); S.sj.tipNew = []; save();
  openWin(`<h2>알림 <button class="x" data-close>✕</button></h2><div class="sec">투잡 정보</div>${tips}<div class="sec" style="margin-top:14px">소식 <small class="muted">새 소식 ${nNew}개</small></div>${news}`);
  document.querySelector(".a6bell i")?.remove();
}
 
function pager() {
  if (ui.page === "home") return "";  
  const home = ui.page === "home", anyNew = D.HUB.flat().some(({ k }) => unlocked(k) && !S.tileSeen?.[k]);
  const left = home ? `<span class="pdate"></span>` : `<button class="pback" data-back>${ic("back")}뒤로</button>`;
   
  const ex = ui.page === "people" ? `<button class="os-pgb" data-ppl="map">관계도</button><button class="os-pgb" data-ppl="dex">도감 <b>${PD.dexCount(meta(), E.CHAR)}</b></button>`
    : ui.page === "sj" && SJ.foundCount(S) && (!S.ob || S.t >= SJ.OB.prep) ? `<button class="os-pgb" data-fitcards>궁합 카드 <b>${SJ.foundCount(S)}</b></button>` : "";
  if (ex) return `<div class="pager os-pgr"><button class="pback" data-back aria-label="뒤로">${ic("back")}<span>뒤로</span></button><div class="cur">${esc(PAGE_N[ui.page] || "")}</div>${ex}<button class="pmenu os-pgm" data-hub aria-label="전체 메뉴">${ic("grid")}${anyNew ? '<span class="badge">N</span>' : ""}</button></div>`;
  return `<div class="pager">${left}<div class="cur">${ic(TILE[ui.page]?.ic || "home")}${esc(PAGE_N[ui.page] || "홈")}</div><button class="pmenu" data-hub>${ic("grid")}전체 메뉴${anyNew ? '<span class="badge">N</span>' : ""}</button></div>`;
}
function goBack() {
  if (D.TUT_ON && ui.page === "map" && ui.region) { ui.region = null; ui.spot = null; ui.dir = -1; render(); window.scrollTo(0, 0); return; }  
  const h = ui.hist || [];
  while (h.length) { const k = h.pop(); if (k !== ui.page && unlocked(k)) { ui.page = k; ui.dir = -1; if (k === "map") ui.region = null; render(); window.scrollTo(0, 0); return; } }
  ui.page = "home"; ui.dir = -1; render(); window.scrollTo(0, 0);
}
function tileInfo(k) {
  if (k === "home") return `${S.year}.${S.cal}`;
  if (k === "people") return `${Object.keys(S.rel).length}명`;
  if (k === "map") return `${Object.values(S.spot).flat().filter((id) => !S.rel[id]).length} 새 얼굴`;
  if (k === "sj") return `발견 ${sjFoundN()}/${sjAllN()}`;
  if (k === "me") { const g = g45I(); return g ? `${g.n} ${g.short}` : `파이어 ${Math.round(E.fireInfo(S).ratio * 100)}%`; }  
  if (k === "co") return S.co.quit || S.co.fired ? "퇴사" : D.RANKS[S.co.rank].n;
  if (k === "hobby") return S.hb.joined.length ? S.hb.joined.map((h) => D.HOBBIES[h].n.replace(/ (모임|클래스|동호회|스터디|크루)$/, "").split(" ").pop()).join("·") : "미가입";
  if (k === "family") return S.fam.kids.length ? `아이 ${S.fam.kids.length}` : "신혼";
  if (k === "pr") return `${S.pr.rooms.length}곳`;
  if (k === "cs") return S.cs.open ? `Lv${S.cs.lv}` : "준비 중";
  if (k === "insta") return `${(S.ins.f || 0).toLocaleString()}명`;
  if (k === "ucafe") return `${S.uc.stores.length}곳`;
  if (k === "airbnb") return `${S.ab.units.length}채${S.ab.super ? " ★" : ""}`;
  if (k === "grad") return S.grad?.done ? "졸업" : `수업 ${S.grad?.n || 0}`;
  if (REG.get(k)) { try { return UJ[k]?.tile ? String(UJ[k].tile(S)) : "하는 중"; } catch (e) { return ""; } }
  return "준비 중 18";
}
const TILE_NEW = { people: "cafe", map: "alley", home: "home", sj: "popup", me: "home", co: "desk", hobby: "rooftop", family: "apt", pr: "partyroom", insta: "online", airbnb: "airbnb", ucafe: "ucafe", grad: "library", cs: "consult" };
for (const [k, b] of Object.entries(TILE_NEW)) if (TILE[k] && BG.has(b)) TILE[k].bg = `img/bg/${b}.webp`;
function openHub() {
  const lockL = D.HUB.flat().filter(({ k }) => !unlocked(k));
  const rows = D.HUB.map((row) => row.filter(({ k }) => unlocked(k))).filter((row) => row.length).map((row) => `<div class="hrow">${row.map(({ k, n }) => {
    const on = unlocked(k), t = TILE[k], cur = k === ui.page, isNew = on && !S.tileSeen?.[k];
    return `<button class="tile ${on ? "" : "locked"} ${cur ? "cur" : ""}" ${on ? `data-hgo="${k}"` : `data-hlock="${k}"`}>
      <div class="tv" style="${on && t.bg ? `background-image:linear-gradient(180deg,#0e102055,#0e1020dd),url(${t.bg})` : ""}">${on ? `${ic(t.ic)}<span>${esc(tileInfo(k))}</span>` : ""}${isNew ? '<em class="nbadge">NEW</em>' : ""}</div>
      <div class="tl">${on ? "" : ic("lock", "#f5c04e")}${esc(PAGE_N[k] || n)}</div></button>`;
  }).join("")}</div>`).join("");
  $modal.innerHTML = `<div class="hub"><div class="hhead"><b>전체 메뉴</b><span class="muted small">누르면 그 화면으로 가요</span><button class="x" data-hclose>✕</button></div><button class="tjx-hset" data-hset>${ic("gear")}<b>설정</b><span>저장 · 소리 · 큰 글씨 · 안내</span><i>›</i></button><div class="hgrid">${rows}${lockL.length && !S.ob ? `<div class="tjx-hlock"><div class="tiny muted">아직 잠긴 곳 ${lockL.length}</div>${lockL.map(({ k, n }) => `<button data-hlock="${k}">${ic("lock", "#f5c04e")}<b>${esc(PAGE_N[k] || n)}</b><span>${esc(TILE[k]?.lock || "")}</span></button>`).join("")}</div>` : ""}</div></div>`;
  $modal.querySelector("[data-hset]").onclick = () => settingsWin();
  $modal.querySelector("[data-hclose]").onclick = closeWin;
  $modal.querySelectorAll("[data-hgo]").forEach((b) => b.onclick = () => { closeWin(); go(b.dataset.hgo); });
  $modal.querySelectorAll("[data-hlock]").forEach((b) => b.onclick = () => toast([], `🔒 ${PAGE_N[b.dataset.hlock]}: ${TILE[b.dataset.hlock]?.lock || "아직 잠겨 있어요"}`));
}
 
function sideScroll(el) { for (; el && el !== document.body; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; }
let touch = null;
document.addEventListener("touchstart", (e) => { if (!S || $modal.innerHTML || e.target.closest("input,select,.hscroll,.a6mp,.os-mapv,.a6sp-tabs") || sideScroll(e.target)) { touch = null; return; } const p = e.touches[0]; touch = { x: p.clientX, y: p.clientY, t: Date.now() }; }, { passive: true });
document.addEventListener("touchend", (e) => { if (!touch || !S || S.over || S.ended) return; const p = e.changedTouches[0]; const dx = p.clientX - touch.x, dy = p.clientY - touch.y; touch = null; if (Math.abs(dx) > 70 && Math.abs(dy) < 50) step(dx < 0 ? 1 : -1); }, { passive: true });
 
const wonS = (m) => { const a = Math.abs(Math.round(m)); if (a < 10000) return won(m); const v = Math.floor(a / 1000) / 10; return (m < 0 ? "−" : "") + (v % 1 ? v.toFixed(1) : String(v)) + "억"; };
 
function runwayInfo() {
  const rw = E.runway(S), used = S.loans.find((l) => l.n === "신용대출")?.amt || 0; if (!(rw.late || rw.months <= 12 || used > 0)) return null;
  const red = !!(rw.late || rw.months <= 3);
  const short = rw.late ? `연체 ${rw.late}` : rw.months === Infinity || rw.months > 12 ? "대출" : `${rw.months}달치`;  
  const long = rw.late ? `⚠ 카드값 연체 ${rw.late}개월째 · ${3 - rw.late}달 더 밀리면 개인회생` : `${rw.months === Infinity ? "흑자 중" : `버틸 수 있는 달 <b>${rw.months}개월</b>`} · 남은 신용 한도 <b>${won(rw.credit)}</b>${used ? ` · 신용대출 ${won(used)}` : ""}`;
  return { red, short, long };
}
function top() {
  const f = E.fireInfo(S), net = S.lastNet ?? 0, met = Object.keys(S.rel).length;
  const apPct = Math.round(S.ap / Math.max(1, S.apMax) * 100), rw = runwayInfo();
   
  const anyNew = ui.page === "home" && D.HUB.flat().some(({ k }) => unlocked(k) && !S.tileSeen?.[k]);
  return `<div class="top os-top"><div class="a6tb"><button class="assets" data-money>
    <div><div class="k${rw ? ` os-warn ${rw.red ? "bad" : "warn"}` : ""}">${rw ? `⚠ ${esc(rw.short)}` : "현금"}</div><div class="v">${wonS(S.cash)}</div></div>
    <div><div class="k">지난달</div><div class="v ${net >= 0 ? "good" : "bad"}">${net >= 0 ? "+" : ""}${wonS(net)}</div></div>
    <div><div class="k">순자산</div><div class="v gold">${wonS(f.nw)}</div></div>
    <div><div class="k">목표까지</div><div class="v ${f.ready || g45I()?.ok ? "good" : ""}">${g45I()?.short ?? Math.round(f.ratio * 100) + "%"}</div></div><span class="more">${ic("info")}</span></button>${bellBtn()}${ui.page === "home" ? `<button class="os-hub" data-hub aria-label="전체 메뉴">${ic("grid")}${anyNew ? '<span class="badge">N</span>' : ""}</button>` : ""}</div>
    ${ui.page === "family" ? relChips() : ""}<div class="apbar" data-apinfo><span class="lab">${ic("bolt")}이번 달 행동력</span><div class="bar"><i style="width:${apPct}%"></i></div><span class="num">${S.ap}/${S.apMax}</span>${BMX.qaOn() ? `<span class="tag red" style="margin-left:4px">QA</span>` : ""}${BMX.bmOn() && (ADS.show() || BMX.itemShow("apItem")) ? `<button class="a6ap-plus" data-bmap aria-label="행동력 채우기">+</button>` : ""}<span class="hp">스태미너 <b>${Math.round(S.hp)}</b></span></div></div>`;
}
 
function relChips() {
  const L = [];
  for (const [id, x] of Object.entries(S.rel)) if ((x.spouse || x.lover || x.affair) && E.CHAR[id]) L.push(`<button class="rchip${x.affair ? " sec" : ""}" data-char="${id}"><span class="rf">${img(faceSrc(id, exprFor(id)))}</span><span class="rt"><b>${esc(E.CHAR[id].name)}</b><i>${x.affair ? `비밀 · 의심 ${Math.round(S.fam.affair?.sus || 0)}` : `${x.spouse ? "배우자" : "연인"}${x.lover && !x.spouse && E.D.LOVE_TENSION_ON && !loveNum() ? "" : ` · ♥${Math.round(x.aff)}`}`}</i></span></button>`);
  if (S.fam.kids.length) L.push(`<button class="rchip kid" data-rkid><span class="rf">${((V) => V ? KU.face(V.face, V.si, "chip") : "👶")(E.KD.view(S).kids[0])}</span><span class="rt"><b>아이 ${S.fam.kids.length}</b><i>가족 행복 ${Math.round(S.fam.happy)}</i></span></button>`);
  return L.length ? `<div class="rchips">${L.join("")}</div>` : "";
}
 
 
function g45I() { try { return E.G45?.info?.(S) || null; } catch (e) { return null; } }
function moneyWin() {
  const f = E.fireInfo(S), net = S.lastNet ?? 0, left = Math.max(0, Math.ceil((RD.endAgeOf(S) - S.age) * 12)), FTG = E.fireTargets(S), KC = E.kidCut?.(S) || 0, goal = (S.fam.spouse ? FTG.married - KC : FTG.single) / 10000;  
  const row = (k, v, cls = "", sub = "") => `<tr><th>${k}</th><td class="${cls}">${v}${sub ? `<div class="tiny muted">${sub}</div>` : ""}</td></tr>`;
  const rwI = runwayInfo();  
  openWin(`<h2>내 돈 상황 <button class="x" data-close>✕</button></h2>${rwI ? `<div class="os-rw ${rwI.red ? "bad" : ""}" style="margin:0 0 8px">${rwI.long}</div>` : ""}<table class="mtab">
    ${row("현금", won(S.cash), "", "지금 바로 쓸 수 있는 돈")}
    ${row("지난달 손익", (net >= 0 ? "+" : "") + won(net), net >= 0 ? "good" : "bad", "월급·투잡 수입에서 생활비·이자를 뺀 돈")}
    ${row("투잡 월수익", won(S.hist.at(-1)?.side || 0))}
    ${row("대출", won(E.debt(S)), E.debt(S) ? "bad" : "")}
    ${row("순자산", won(f.nw), "gold", "현금 + 투자 + 집 − 대출")}
    ${row("목표까지", Math.round(f.ratio * 100) + "%", f.ready ? "good" : "", `목표: ${RD.isR1(S) ? (S.ob ? `먼저 3년(${RD.RD.r1End}세) 결산. 역량·자산·인연을 1회차 플레이어 안의 순위로 매겨 등급을 받고, 거기서 갈림길. 그 뒤로는 ` : `먼저 만 5년(${RD.RD.r1End5}세) 결산 등급(${RD.RD.grades.map(([g, v]) => `${v / 10000}억 ${g}`).join("·")}), 거기서 갈림길. 그 뒤로는 `) : ""}${RD.RD.end}세까지 순자산 ${goal}억${LFU.oldAdd(S, won)}${S.fam.spouse ? (KC ? ` (${FTG.married / 10000}억 − 아이 키운 몫 ${won(KC)})` : "") : ` (결혼하면 ${FTG.married / 10000}억)`}${f.need && f.need < f.target ? ` · 투잡이 생활비를 덮어 지금 목표는 ${won(f.need)}` : ""}`)}
    ${(() => { const g = g45I(); return g ? row("마지막 5년 목표", `${esc(g.n)} ${g.short}`, g.ok ? "good" : "", esc(g.conds.map((x) => `${x.ok ? "✓" : "·"} ${x.t}`).join(" / ") + " · 45세에 고른 목표(파이어 판정은 그대로)")) : ""; })()}
    ${row("게임 끝까지", left + "개월", "", `${RD.endAgeOf(S)}세에 ${RD.isR1(S) ? `첫 ${RD.r1Name(S)}을 결산하고 갈림길에 서요` : "인생을 결산해요"}`)}
    ${row("인물도감", `${Object.keys(S.rel).length} / ${PD.dexTotal(meta(), E.CHAR, S)}명`)}
  </table><button class="btn" style="width:100%;margin-top:10px;padding:11px" data-mgo="me">투자·대출 하러 가기 ›</button>`, (w) => w.querySelector("[data-mgo]").onclick = () => { closeWin(); ui.meTab = "money"; go("me"); });
}
function apWin() {
  openWin(`<h2><span class="a6apw-t">${ic("bolt", "#f5c04e")}행동력이 뭐예요?</span><button class="x" data-close>✕</button></h2><div class="intro a6apw">
    <p>한 달에 할 수 있는 <b class="gold">행동 횟수</b>예요. 이번 달 <b class="gold">${S.ap}번</b> 남았어요.</p>
    <p>버튼에 붙은 <b class="gold">⚡1</b>, <b class="gold">⚡2</b>는 그 행동에 드는 행동력이에요.</p>
    <p>다 쓰면 <b>다음 달</b>을 눌러요. 남겨도 괜찮지만 다음 달로 넘어가지는 않아요.</p>
    <p><b class="good">스태미너</b>는 행동할수록 줄고, 많이 줄면 다음 달 행동력도 줄어요. 매달 <b>최대 스태미너의 40%</b>가 저절로 차요(지금 약 ${Math.round(S.hpMax * 0.4)}). 운동으로 체력을 키우면 최대치와 회복량이 같이 늘어요. 2~3달에 한 번쯤 '푹 쉬기'.</p></div>`);
}
function nav() {
  const td = E.todos(S).filter((t) => t.lv >= 2).length;
  const sjOn = S.ob ? unlocked("sj") : S.sj.open;  
  const it = [["home", "홈", "home"], ["map", "지도", "map"], ["people", "사람들", "users"], [sjOn ? "sj" : "co", sjOn ? "투잡" : "회사", sjOn ? "search" : "brief"], ["me", "나·돈", "user"]];
  return `<div class="nav"><div class="in">${it.filter(([k]) => !S.ob || unlocked(k)).map(([k, n, i]) => `<button class="${ui.page === k ? "on" : ""} ${unlocked(k) ? "" : "off"}" data-go="${k}">${icB(i)}${n}${k === "home" && td ? `<span class="badge">${td}</span>` : ""}</button>`).join("")}</div></div>`;
}
function meter(v, max, color) { return `<div class="meter"><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%;background:${color}"></i></div>`; }
 
function relMark(id, aff) { if (hideAff(id)) return sigChip(sigOf(id), true);   const n = Math.max(0, Math.min(5, Math.round((aff || 0) / 20))); let m = { k: "heart" }; try { m = E.markOf(S, id); } catch (e) {} return m.k === "dia" ? `<span class="hearts a6dm">${"◆".repeat(n)}${"◇".repeat(5 - n)}<i>${esc(m.label)}</i></span>` : `<span class="hearts">${"♥".repeat(n)}${"♡".repeat(5 - n)}</span>`; }
const markDia = (id) => { try { return E.markOf(S, id).k === "dia"; } catch (e) { return false; } };
 
 
 
const LVT_N = ["관심 없음", "예의상", "궁금해함", "기다림", "설렘", "확신"], LVT_REP = [7, 22, 40, 57, 72, 88];  
const lvtOn = () => !!D.LOVE_TENSION_ON;
function loveNum() { try { return localStorage.getItem("a6_love_num") === "1"; } catch (e) { return false; } }
function lvtCall(fn, id) { if (!lvtOn() || typeof LVX[fn] !== "function") return null; try { return LVX[fn](S, id) ?? null; } catch (e) { console.warn(e); return null; } }
const sigOf = (id) => { const g = lvtCall("sigOf", id); return g && typeof g.lv === "number" ? g : null; };
const hideAff = (id) => !loveNum() && !!sigOf(id);  
const blurLover = (id) => lvtOn() && !loveNum() && !!S.rel[id]?.lover && !S.rel[id]?.spouse;  
const shownAff = (id) => { const g = hideAff(id) ? sigOf(id) : null; return g ? LVT_REP[Math.max(0, Math.min(5, g.lv))] : S.rel[id]?.aff || 0; };
function sigTxt(g) { if (!g.blur || !g.alt) return g.n || LVT_N[g.lv]; const a = LVT_N.indexOf(g.alt), pair = a >= 0 && a < g.lv ? [g.alt, g.n] : [g.n, g.alt]; return `${pair[0]}…? ${pair[1]}…?`; }  
const sigShort = (g) => (g.blur && g.alt ? sigTxt(g).replace(/…\? /, "·").replace(/…\?$/, "?") : sigTxt(g));  
function sigChip(g, mini) {
  if (!g) return "";
  if (mini) return g.luke ? `<span class="a6lv-sg mini lk">☕${esc(g.n)}</span>` : `<span class="a6lv-sg mini l${g.lv}${g.blur ? " bl" : ""}">💓${esc(sigShort(g))}</span>`;
  const a = g.blur && g.alt ? LVT_N.indexOf(g.alt) : -1;
  if (g.luke) return `<div class="a6lv-sig"><span class="a6lv-sg lk">☕ ${esc(g.n)}</span></div>${g.line ? `<div class="a6lv-cl"><i>이번 달</i>${esc(g.line)}</div>` : ""}`;  
  return `<div class="a6lv-sig"><span class="a6lv-sg l${g.lv}${g.blur ? " bl" : ""}">💓 ${esc(sigTxt(g))}</span><span class="a6lv-trk" aria-hidden="true">${LVT_N.map((n, i) => `<i class="${a >= 0 ? (i === g.lv || i === a ? "alt" : "") : i === g.lv ? "on" : ""}"></i>`).join("")}</span></div>${g.line ? `<div class="a6lv-cl"><i>이번 달</i>${esc(g.line)}</div>` : ""}`;
}
function knownLikes(id, c) {  
  const k = lvtCall("knownOf", id); if (!k) return null;
  const f = (all, kn) => (all || []).map((v) => ((kn || []).includes(v) ? esc(v) : "???")).join(", ");
  const N = (k.notes || []).slice(-3);
  return `<div class="tiny muted" style="margin-top:4px">좋아함: ${f(c.likes, k.likes) || "???"}${(c.dislikes || []).length ? ` · 싫어함: ${f(c.dislikes, k.dislikes)}` : ""}</div>${N.length ? `<div class="a6lv-kn">${N.map((t) => `<span>📝 ${esc(t)}</span>`).join("")}</div>` : ""}`;
}
const wedKnown = (id) => { const k = lvtCall("knownOf", id); return !k || !!k.wed; };  
const RV_HOW = { 인별: "인별 사진에 처음 보는 얼굴이 있었다", 친구: "친구가 슬쩍 알려 줬다", "친구 말": "친구가 슬쩍 알려 줬다", 소문: "회사에 소문이 돈다", 회사: "회사에 소문이 돈다" };
function lvtRival(id) {
  const r = lvtCall("rivalOf", id); if (!r) return "";
  const L = Math.max(0, Math.round(r.left ?? 0)), t = loveNum() ? `${L}달 남음` : L <= 1 ? "얼마 안 남은 것 같다" : L <= 2 ? "서둘러야 할 것 같다" : "아직은 시간이 있는 것 같다";
  return `<div class="a6lv-rv"><b>⚠ 경쟁자</b><span>${esc(RV_HOW[r.how] || r.how || "다른 사람이 곁에 있다")}</span><em class="${L <= 1 ? "hot" : ""}">${esc(t)}</em></div>`;
}
const CK_N = { bore: "권태기", misun: "오해", jeal: "질투", busy: "바쁨" };
function lvtCrisis(id) {
  const c = lvtCall("crisisOf", id); if (!c || !(c.lv > 0)) return "";
  const lv = Math.min(3, c.lv);
  return `<div class="a6lv-cr l${lv}"><b>${lv >= 2 ? "💔 이별 직전" : "⚡ 위기"}</b><span>${esc(CK_N[c.kind] || c.kind || "")} · 경고 ${Math.min(2, lv)}/2</span><span class="a6lv-pip" aria-label="경고 ${Math.min(2, lv)}/2">${[1, 2].map((i) => `<i class="${i <= lv ? "on" : ""}"></i>`).join("")}</span>${lv >= 2 ? `<em>한 번 더 어긋나면 정말 끝날 수도 있어요</em>` : `<em>잘 풀면 괜찮아져요. 잘못 넘기면 더 깊어져요</em>`}</div>`;
}
function lvtSore(id) { const n = lvtCall("soreOf", id); if (typeof n !== "number" || n < 1) return ""; return `<div class="a6lv-so">💭 마지막 데이트가 ${n}달 전이에요 ${n >= 2 ? " · 얼굴 본 지 좀 됐어요" : ""}</div>`; }
const GT_ST = { ok: ["통과", "✓"], wait: ["미뤄짐", "⏳"], fail: ["흔들림", "〰"], todo: ["아직", "·"] };
function lvtGates(id) {
  const G = lvtCall("gatesOf", id); if (!Array.isArray(G) || !G.length) return "";
  if (E.HL?.isAway?.(S, id)) return "";  
  const ok = G.filter((g) => g.st === "ok").length;
  return `<div class="a6lv-gt"><div class="a6lv-gh"><b>💍 프러포즈 관문</b><span>${ok}/${G.length}</span></div><div class="a6lv-gl">${G.map((g) => { const s = GT_ST[g.st] || GT_ST.todo; return `<span class="${GT_ST[g.st] ? g.st : "todo"}"><i>${s[1]}</i><b>${esc(g.n || "")}</b><em>${s[0]}</em></span>`; }).join("")}</div>${ok < G.length ? `<div class="tiny muted" style="margin-top:4px">셋을 다 지나야 프러포즈를 할 수 있어요. 관문은 때가 되면 장면으로 찾아와요.</div>` : ""}</div>`;
}
 
const TP_W = { patience: { high: "서운함 잘 참음", mid: "서운함 보통", low: "서운함 빨리 쌓임" }, jealous: { fast: "질투 빠름", mid: "질투 보통", slow: "질투 드묾" }, bore: { easy: "권태기 잘 옴", mid: "권태기 보통", rare: "권태기 드묾" }, forgive: { quick: "금방 풀림", mid: "화해 보통", grudge: "뒤끝 있음" } };
const tpWord = (k, v) => TP_W[k]?.[v] || null;  
function lvtTemper(id) {
  const t = lvtCall("temperOf", id); if (!t) return "";
  if (!t.known) return `<div class="a6lv-tp"><b>🌗 연애 기질</b><span class="q">아직 잘 모름 · 같이 지내다 보면 알게 돼요</span></div>`;
  const L = Object.keys(TP_W).map((k) => tpWord(k, t[k])).filter(Boolean);
  return `<div class="a6lv-tp"><b>🌗 연애 기질</b><div class="a6lv-tpl">${L.map((w) => `<span>${esc(w)}</span>`).join("")}</div>${t.note ? `<div class="a6lv-tpn">${esc(t.note)}</div>` : ""}</div>`;
}
 
function lvFuzz(lines, id) {
  if (!id || !Array.isArray(lines) || !hideAff(id)) return lines;
  const nm = E.CHAR[id]?.name || "\u0000";
  return lines.map((l) => { const s = String(l ?? ""); if (/팀장 호감|같이 간/.test(s) || !(/^호감/.test(s) || s.includes(nm))) return l;
    return s.replace(/호감 ([+−-])\s?(\d+(?:\.\d+)?)/, (m, sg, v) => { const n = (sg === "+" ? 1 : -1) * +v; return n >= 8 ? "♥ 눈이 반짝였다" : n >= 4 ? "♥ 반응이 좋다" : n > 0 ? "♥ 살짝 웃었다" : n === 0 ? "반응이 애매하다" : n > -4 ? "표정이 살짝 굳었다" : "분위기가 싸해졌다"; }); });
}
 
const LOVE_TAG = /고백|까톡|19금|연인|연애|인연|재회|선물|결혼|데이트|프러포즈|위기|경쟁자|상견례|관문|이별|서운/;
function loveSc(sc) {
  if (!lvtOn() || !sc) return false;
  if (LOVE_TAG.test(sc.tag || "") || /^(lv_|lt_|lvt_|hl_|fl_|wd_)/.test(sc.onChoose || "") || sc.kind === "wedding") return true;
  const w = sc.who, x = w && S.rel[w], c = w && E.CHAR[w]; if (!c) return false;
  if (x?.lover) return true;
  let rom = false; try { rom = E.heartOpen(S, w) && E.isRomanceable(S, c); } catch (e) {}
  return rom && (sc.kind === "arc" || sc.kind === "meet" || sc.onChoose === "talk_pick");
}
function hintsOf(sc) { if (loveSc(sc) || sc.pl   || ["case", "trio", "user", "again"].includes(sc.gu?.k) || sc.vw?.k === "ask") return [];   try { const h = E.choiceHints(S, sc).map((x, i) => (sc.choices[i]?.ag ? null : x));   return h.every(Boolean) ? [] : h;   } catch (e) { return []; } }

 
 
 
const sjFromTx = () => `${(S.ob ? SJ.OB.start : SJ.PICK.t) + 1}개월 차부터 시작`;  
function fitCardHtml(k, withStart) {
  const c = SJ.fitCard(S, k); if (!c) return "";
  const col = { S: "var(--gold)", A: "var(--green)", B: "var(--blue)", C: "var(--orange)", D: "var(--red)" }[c.g];
  return `<div class="a6fc" style="--fc:${col}"><div class="a6fc-h"><div class="a6fc-g">${c.g}</div><div class="grow"><b>${esc(c.n)}</b><div class="tiny muted">${esc(c.inc)} · ${esc(c.hours)} · 자본 ${esc(c.cap)}</div><div class="small" style="margin-top:2px">${esc(c.line)}</div>${D.SIDEJOBS[k]?.hard ? `<div class="tiny muted" style="margin-top:2px">들리는 말 · ${esc(D.SIDEJOBS[k].hard)}</div>` : ""}</div></div>
    <div class="a6fc-t">내 역량</div>${c.stats.map((x) => `<div class="a6fc-r"><span>${esc(x.n)} <i class="tiny muted">궁합의 ${x.w}%</i></span><b>${x.v}</b>${meter(x.v, 100, "var(--fc)")}</div>`).join("")}
    <div class="a6fc-t">내 특성</div>${c.links.length ? c.links.map((x) => `<div class="tiny">★ <b>${esc(x.n)}</b> · ${esc(x.t)}</div>`).join("") : `<div class="tiny muted">이 투잡과 이어지는 특성 카드는 없어요</div>`}
    <div class="a6fc-t">이 역량을 키우면 좋아요</div>${c.grow.length ? c.grow.map((x) => `<div class="tiny">▲ <b>${esc(x.n)}</b> ${x.cur} → ${x.to} <span class="muted">(${esc(x.why)})</span><br><span class="muted">방법: ${esc(x.how)}</span></div>`).join("") : `<div class="tiny good">지금 역량으로 충분해요</div>`}
    ${!withStart ? "" : SJ.startLock(S) ? `<div class="tiny muted" style="margin-top:10px;text-align:center">${sjFromTx()}</div>` : `<button class="btn gold" style="width:100%;margin-top:10px" data-sjstart="${k}" ${S.sj.active.length >= SJ.slots(S) ? "disabled" : ""}>${esc(c.n)} 시작하기</button>`}</div>`;
}
function fitCardsWin() {
  const ks = Object.keys(D.SIDEJOBS).filter((k) => (SJ.mainPlay(k) || SJ.hidOpen(S, k)) && SJ.isFound(S, k) && !SJ.isActive(S, k)).sort((a, b) => SJ.fit(S, b).v - SJ.fit(S, a).v);
  if (!ks.length) return toast([], "아직 이해도 100%인 투잡이 없어요");
  openWin(`<h2>궁합 카드 <button class="x" data-close>✕</button></h2><div class="small muted">이해도 100%가 된 투잡이에요. 내 역량과 특성에 얼마나 맞는지 보고 골라요. 궁합이 높은 순서예요.</div><div class="a6fcs hscroll">${ks.map((k) => fitCardHtml(k, true)).join("")}</div><div class="tiny muted" style="margin-top:6px">옆으로 밀면 다음 카드 · 더 알아본 뒤에 골라도 돼요</div>`, (w) => { w.querySelectorAll("[data-sjno]").forEach((b) => b.onclick = () => sjNo()); w.querySelectorAll("[data-sjstart]").forEach((b) => b.onclick = () => { const k = b.dataset.sjstart, r = SJ.start(S, k); closeWin(); toast(r.hid || [], r.msg); save(); if (r.ok) go(k); else render(); }); }, true);
}
function guideCard() {
  const Q = SJ.questInfo(S);
  if (Q.on) {
    const it = (ok, cur, go, t, sub) => `<button class="gd ${ok ? "ok" : ""} ${cur ? "cur" : ""}" data-go="${go}"><i>${ok ? "✓" : ""}</i><span><b>${t}</b><small>${sub}</small></span></button>`;
    return `<div class="guide"><div class="gh"><b>${ic("info")}초반 퀘스트 · 내 투잡 찾기</b><span>${Q.left ? `${S.t + 1}/${SJ.QUEST.months}개월` : "천천히 해도 돼요"}</span></div>
      ${it(Q.info >= SJ.QUEST.info, Q.step === 1, "co", `① 투잡 정보를 ${SJ.QUEST.info}개 모으세요`, `${Math.min(Q.info, SJ.QUEST.info)}/${SJ.QUEST.info} · 회사에도 있어요: 동료와 수다·동료와 점심·회식에서 소문이 들려요`)}
      ${Q.step === 1 ? `<div class="a6q-tip">어디로 가 볼까요? <button data-go="co">회사</button><button data-go="hobby">취미 모임</button><button data-go="map">지도 장소</button><button data-go="people">사람들</button><button data-go="sj">리포트·너튜브</button></div>` : ""}
      ${it(Q.cands >= SJ.NEED_CANDS, Q.step === 2, "sj", `② 그중 둘은 100%까지 파고드세요`, `${Math.min(Q.cands, SJ.NEED_CANDS)}/${SJ.NEED_CANDS} · 리포트 읽기·해 본 사람에게 묻기·선배 찾아가기가 빨라요`)}
      ${it(false, Q.step === 3, "sj", SJ.pickOpen(S) ? `③ 궁합 카드를 보고 고르세요` : `③ 궁합 카드를 보고, ${SJ.PICK.t}개월을 채운 달에 고르세요`, Q.step === 3 ? SJ.pickOpen(S) ? "카드가 준비됐어요. 내 역량·특성과 얼마나 맞는지 보여 드려요" : `카드는 지금 봐도 돼요. 고르는 날까지 ${SJ.PICK.t - S.t}달, 그동안은 회사와 취미에 집중해요` : "100%가 되면 내 역량·특성과 얼마나 맞는지 카드로 보여 드려요")}
      ${Q.step === 3 ? `<button class="btn gold" style="width:100%;margin-top:6px" data-fitcards>궁합 카드 보기</button>` : ""}
      ${Q.list.length ? `<div class="a6q-chips">${Q.list.map((x) => `<span class="${x.v >= 100 ? "full" : ""}">${esc(x.n)} ${x.v}%</span>`).join("")}</div>` : `<div class="tiny muted" style="margin-top:6px">아직 들은 투잡 얘기가 없어요</div>`}</div>`;
  }
  if (S.t >= SJ.PROBATION || S.flags.noProbation) return "";
  const fc = SJ.foundCount(S), know = Object.keys(S.sj.know || {}).length, co = S.flags.coActs || 0, hb = S.hb.joined.length;
  const it = (ok, go, t, sub) => `<button class="gd ${ok ? "ok" : ""}" data-go="${go}"><i>${ok ? "✓" : ""}</i><span><b>${t}</b><small>${sub}</small></span></button>`;
  return `<div class="guide"><div class="gh"><b>${ic("info")}첫 3개월, 이렇게 보내 보세요</b><span>${S.t + 1}/3개월</span></div>
    ${it(co >= 2, "co", "회사에도 관심을 가져 보세요~", `성과 내기·동료와 점심·동료와 수다 ${Math.min(co, 2)}/2 · 첫인상이 연말 평가로 가요`)}
    ${it(hb >= 1, "hobby", "취미도 가져 보세요~", `취미 모임 ${Math.min(hb, 1)}/1 · 모임에서 투잡 이야기를 주워들어요`)}
    ${it(know >= 2, "map", "발품 팔아 알아보세요~", `깊게 알아본 투잡 ${Math.min(know, 2)}/2 · 지도 장소·리포트·선배 찾아가기`)}
    ${it(fc >= SJ.NEED_CANDS, "sj", "투잡 후보를 모아 보세요~", `후보 ${Math.min(fc, SJ.NEED_CANDS)}/${SJ.NEED_CANDS} · 이해도 100%면 후보, 그때 궁합·특성 연계를 보고 골라요`)}
    <div class="gf">${S.ob ? "투잡은 8개월 차부터 시작해요. 이해도 100%인 투잡만 골라요." : `투잡은 ${SJ.PICK.t + 1}개월 차부터, 후보가 ${SJ.NEED_CANDS}개 이상일 때 고를 수 있어요.`} 정보는 발품을 팔아야 모여요.</div></div>`;
}
 
 
const g3Line = (g) => `<button class="ob-q ob-sg" data-obsg="${esc(g.j)}" aria-label="석 달 내기 ${esc(g.n)}. 지금 ${g.now}. ${g.left}달 남음"><span class="ob-q-n ob-sg-ic">${ic("flag") || "▸"}</span><b>석 달 내기</b><span class="ob-q-g">${esc(g.n)} (지금 ${g.now}${g.i === 1 ? "" : "만"}) · ${g.left}달 남음</span><i>›</i></button>`;
function homeGoal() {
  const gx = { esc, ic, E }; let ql = "";
  try { ql = S.ob ? OBU.questLine(S, E, esc) : ""; } catch (e) { ql = ""; }
  try { const g = L45T.g3Now(S); if (g) return ql + g3Line(g); } catch (e) { console.warn("석 달 내기 줄 오류", e); }  
  try { if (!ql) return GOAL.homeLine(S, gx, false); if (OBU.questStay(S, E) >= 6) return ql + GOAL.homeLine(S, gx, true); } catch (e) { console.warn("다음 목표 줄 오류", e); }
  return ql;
}
function pgHome() {
  const rk = D.RANKS[S.co.rank].n, job = S.co.quit || S.co.fired ? "전업 사장님" : `${S.co.name} ${rk}`;
  const bgk = S.co.quit || S.co.fired ? (SJ.isActive(S, "cs") && !SJ.isActive(S, "pr") ? "consult" : "partyroom") : S.fam.spouse ? "apt" : [12, 1, 2].includes(S.cal) ? "home" : "desk";
  const bg = bgUrl(bgk) || (S.co.quit || S.co.fired ? "img/bg_partyroom.webp" : S.fam.spouse || [12, 1, 2].includes(S.cal) ? "img/bg_home.webp" : "img/bg_office.webp");
  const heroB = bodySrc("me", myExpr(), "full");
  const ring = [];
  if (S.fam.spouse) ring.push(S.fam.spouse);
  for (const [id, x] of Object.entries(S.rel)) if (x.lover) ring.push(id);
   
  const ob = !!S.ob, m1 = OBU.firstMonth(S);  
  const coachOn = !ob && S.t < 3 && !S.coachOff, gd = coachOn || ob ? "" : guideCard();
  const tdAll = coachOn || m1 ? [] : E.todos(S).filter((t) => !gd || t.lv >= 2).filter((t) => !(ob && S.t < 3) || t.lv >= 2), urgent = tdAll.filter((t) => t.lv >= 2), td = [...urgent, ...tdAll.filter((t) => !(t.lv >= 2))].slice(0, Math.max(7, urgent.length));
  const { quick, locked } = quickActs();
   
   
  for (const [id, x] of Object.entries(S.rel)) if (x.affair && E.CHAR[id] && !ring.includes(id)) ring.push(id);  
  ui.osTodo = td;
  const tile = (id) => {
    if (id === "@etc") { const L2 = ui.qEtc || [], no = L2.every((x) => tileWhy(x)); return `<button data-qgrp="etc" class="${no ? "qno" : ""}" title="기타">${icB("grid")}<span class="os-an">기타</span><em class="os-ap">${L2.length}개</em></button>`; }
    if (id === "work_hard" && !m1) { const why = workIds().every((x) => tileWhy(x)); return `<button data-qgrp="work" class="${why ? "qno" : ""}" title="회사 업무">${icB(ACT_IC.work_hard)}<span class="os-an">회사 업무 ▾</span><em class="os-ap">${workIds().length}개</em></button>`; }  
    if (id === "@pplgrp") { const L3 = pplIds(), no = L3.every((x) => tileWhy(x)); return `<button data-qgrp="ppl" class="${no ? "qno" : ""}" title="인맥 활동">${icB(ACT_IC.drink || "glass")}<span class="os-an">인맥 활동 ▾</span><em class="os-ap">${L3.length}개</em></button>`; }  
    if (id === "@sjgrp") { const L3 = sjIds(), no = L3.every((x) => tileWhy(x)); return `<button data-qgrp="sj" class="${no ? "qno" : ""}" title="투잡 활동">${icB("spark")}<span class="os-an">투잡 활동 ▾</span><em class="os-ap">${L3.length}개</em></button>`; }  
    const a = D.ACTIONS[id]; const why = a.pick ? E.canActBase(S, id) : E.canAct(S, id, defaultArg(id)); return `<button data-act="${id}" class="${why ? "qno" : ""}" ${why ? `data-why="${esc(why)}"` : ""} title="${esc(a.n)}">${icB(ACT_IC[id])}<span class="os-an${F4U.face(S, id) ? " f4fn" : ""}">${esc(actSN(id))}</span>${why ? "" : `<em class="os-ap">⚡${a.apv ? a.apv(S) : a.ap}</em>`}${QRU.chip(qrCtx(), id)}</button>`; };
  const lk = quick.length + locked.length <= 8 ? locked : [];
  const t0 = td[0];
  return `${NTU.home(S)}${homeGoal()}${QRU.strip(qrCtx(), true)}${F4U.home(f4Ctx())}${BIGU.home(f4Ctx())}<div class="stage os-stage" style="height:${ui.osStageH || 240}px">
    <i class="os-pan-hint" aria-hidden="true">↕</i><div class="os-pan" data-ospan><div class="os-bg" style="background-image:url(${bg})"></div>${heroB ? img(heroB, "body hero2", "나") : img(meSrc(myExpr()), "face hero", "나")}</div>
    <div class="when"><b>${S.year}년 ${S.cal}월</b><span>${E.ageNow(S)}세 · ${esc(job)}</span></div>
    <div class="side">${[!S.sj.active.length ? `<span>투잡 없음 · 회사원</span>` : "", LFU.sleepTag(S), SJ.isActive(S, "pr") ? `<span>파티룸 ${S.pr.rooms.length}곳 · Lv${S.pr.lv}${UNDU.homeTag(S, "pr")}</span>` : "", SJ.isActive(S, "cs") ? `<span>컨설팅 Lv${S.cs.lv}${S.cs.open ? "" : " 준비 중"}${UNDU.homeTag(S, "cs")}</span>` : "", ...REG.JOBS.filter((P) => UJ[P.key]?.side && SJ.isActive(S, P.key)).map((P) => { try { return `<span>${esc(UJ[P.key].side(S))}${UNDU.homeTag(S, P.key)}</span>`; } catch (e) { return ""; } }), S.fam.kids.length ? `<span>아이 ${S.fam.kids.length}명</span>` : "", ...S.hb.joined.map((h) => `<span>${esc(D.HOBBIES[h].n)}</span>`), ...(D.UND_ON ? ["insta", "airbnb", "ucafe"].filter((k) => SJ.isActive(S, k)).map((k) => `<span>${esc(D.SIDEJOBS[k].n.split(" ")[0])}${UNDU.homeTag(S, k)}</span>`) : [])].filter(Boolean).slice(0, 2).join("")}</div>
    ${sjPhotos()}
    <div class="lovers">${ring.map((id) => `<button data-char="${id}" class="${S.rel[id]?.affair ? "os-sec" : ""}" aria-label="${esc(E.CHAR[id]?.name || "")}">${img(faceSrc(id, "blush"))}</button>`).join("")}${S.fam.kids.length ? `<button class="os-kid" data-rkid aria-label="아이 ${S.fam.kids.length}">👶<i>${S.fam.kids.length}</i></button>` : ""}</div>
    ${statMini() ? `<div class="os-hexmini"><button class="os-hex" data-oshex aria-label="능력치 크게 보기">${hexMini()}<span>능력치 ›</span></button><button class="os-fold" data-osfold="0" aria-label="능력치 펼치기">펼치기 ▴</button></div>` : `<div class="os-hexbig"><button class="os-hexb" data-go="me" data-gotab="stat" aria-label="능력치">${hexStats(12)}</button><button class="os-fold" data-osfold="1" aria-label="능력치 간략히">간략히 ▾</button></div><div class="os-hexmini os-hexauto"><button class="os-hex" data-oshex aria-label="능력치 크게 보기">${hexMini()}<span>능력치 ›</span></button></div>`}
    <div class="news os-news"><span class="src">투잡일보</span><span class="h">${esc(S.news)}</span>${S.invest > 0 && S.invPh && S.invPh.p !== "n" ? `<span class="mk">${S.invPh.p === "b" ? "📉 하락장" : "📈 회복장"} ${Math.max(1, S.t - (S.invPh.t ?? S.t) + 1)}개월째</span>` : ""}</div>
  </div>
  <div class="os-strip">${[[Math.round(S.hp), "스태미너", "var(--green)", S.hp / Math.max(1, S.hpMax)], [Math.round(S.mental), "멘탈", "var(--blue)", S.mental / 100], [Math.round(S.st.charm), "매력", "var(--pink)", S.st.charm / 100], [S.co.quit || S.co.fired ? "-" : Math.round(S.co.eye), "회사 눈치", "var(--orange)", (S.co.eye || 0) / 100], [S.fam.spouse ? Math.round(S.fam.happy) : Object.keys(S.rel).length, S.fam.spouse ? "가족" : "인맥", "var(--purple)", S.fam.spouse ? S.fam.happy / 100 : Object.keys(S.rel).length / 40]].map(([v, k, c, r]) => `<div${k === "멘탈" && D.TUT_ON ? " class=\"tjx-bo\" data-bo" : ""}><b style="color:${c}">${v}</b><span>${k}${k === "멘탈" && D.TUT_ON ? boPips() : ""}</span>${k === "멘탈" ? BETU.pips(S) : ""}<i><u style="width:${Math.max(0, Math.min(100, r * 100))}%;background:${c}"></u></i></div>`).join("")}</div>
  ${(() => { const ph = S.invPh; if (!(S.invest > 0) || !ph || ph.p === "n") return ""; const n = Math.max(1, S.t - (ph.t ?? S.t) + 1); return `<div class="a6mkt ${ph.p === "b" ? "bear" : "rec"}">${ph.p === "b" ? `📉 지금 시장: <b>하락장 ${n}개월째</b> · 계좌가 파래도 버티는 사람만 회복장을 탄다` : `📈 지금 시장: <b>회복장 ${n}개월째</b> · 천천히 돌아오는 중`}</div>`; })()}
  ${coachOn ? `<div class="coach"><b>${ic("info")}이렇게 하면 돼요</b><ol><li><b>바로 하기</b>나 <b>지도</b>에서 행동을 골라요. 행동마다 ${ic("bolt")}행동력이 줄어요.</li><li>그림 속 <b>사람을 누르면</b> 말을 걸어 인연이 돼요.</li><li>행동력을 다 쓰면 맨 아래 <b class="gold">다음 달</b>을 눌러요.</li></ol><button class="x" data-coach>알겠어요</button></div>` : ""}
  ${gd}
  ${t0 ? `<button class="os-todo l${t0.lv}" data-ostodo><span class="dot"></span><span class="grow">${esc(t0.text)}</span><span class="os-todo-n">${urgent.length ? `<b>급한 일 ${urgent.length}</b> · ` : ""}할 일 ${td.length} ›</span></button>` : ""}
  <div class="grid4 os-grid">${quick.map(tile).join("")}${lk.map(([id, why]) => `<button class="qlock" data-qlock="${esc(why)}" title="${esc(why)}">${ic("lock", "#f5c04e")}<span class="os-an">${esc(actSN(id))}</span></button>`).join("")}</div>
  ${((pb) => `<div class="next os-next${m1 ? " ob-next1" : ""}${pb ? " f4two" : ""}">${pb}`)(F4U.planBtn(f4Ctx()))}<button class="btn gold os-endb ${S.ap <= 0 ? "pulse" : ""}" data-end><span class="nt">다음 달 ${ic("next", "#2a1a00")}</span><small>${S.ap > 0 ? `행동력 ${S.ap} 남음` : "이번 달 끝! 넘어가요"}</small></button></div>`;
}
 
function statMini() { try { return localStorage.getItem("a6_stat_mini") === "1"; } catch (e) { return false; } }
 
function actSN(id) { const a = D.ACTIONS[id]; if (!a) return id; return F4U.face(S, id) || a.sn || D.ACT_SN?.[id] || String(a.n).replace(/\(.*?\)/g, "").split("·")[0].trim(); }
function hexMini() { return hexStats().replace(/<text[\s\S]*?<\/text>/g, "").replace(/viewBox="0 0 (\d+) \1" width="\1" height="\1"/, 'viewBox="34 34 108 108" width="60" height="60"'); }
function hexWin() { openWin(`<h2>능력치 <button class="x" data-close>✕</button></h2><div class="os-hexw">${hexStats()}</div><button class="btn" style="width:100%;margin-top:10px;padding:11px" data-osme>나 화면에서 자세히 ›</button>`, (w) => w.querySelector("[data-osme]").onclick = () => { closeWin(); ui.meTab = "stat"; go("me"); }); }
function todoWin() {
  const td = ui.osTodo || [];
  if (td.length === 1 && td[0].go) return todoGo(td[0].go, td[0]);
  openWin(`<h2>이번 달 할 일 <button class="x" data-close>✕</button></h2><div class="small muted" style="margin-bottom:8px">누르면 그곳으로 가요.</div><div class="todo">${td.map((t, i) => `<button class="l${t.lv}" data-osti="${i}" data-ostgo="${esc(t.go || "")}"><span class="dot"></span><span class="grow">${esc(t.text)}</span>${t.go ? '<span class="arr">›</span>' : ""}</button>`).join("")}</div>`, (w) => w.querySelectorAll("[data-ostgo]").forEach((b) => b.onclick = () => { if (!b.dataset.ostgo) return; closeWin(); todoGo(b.dataset.ostgo, td[+b.dataset.osti]); }));
}
const OS_MIN = 180, OS_MAX = 520;
function osFit() {
  if (!S || !$app || S.over || S.ended) return;
  const vh = window.innerHeight, pg = $app.querySelector(".page"); if (!pg || !vh) return;
  const need = () => pg.getBoundingClientRect().bottom + window.scrollY + (parseFloat(getComputedStyle($app).paddingBottom) || 0);
  if (ui.page === "home") {  
    const st = $app.querySelector(".os-stage"); if (!st) return; const side = st.querySelector(".side"), cb = side && side.children.length ? side.offsetTop + side.offsetHeight : 34, mini = statMini();
     
    const RQ = { big: 184, mini: 80, xs: 40 }, reqOf = (m) => Math.round(cb + 6 + RQ[m] + 34)  , cand = () => st.offsetHeight + vh - need();
    const gr = $app.querySelector(".os-grid"); gr?.classList.remove("os-g1", "hscroll");
    st.classList.remove("os-automini", "os-xs"); document.body.classList.remove("os-tight", "os-tight2"); let mode = mini ? "mini" : "big", c = cand();
    if (c < reqOf(mode)) { document.body.classList.add("os-tight"); c = cand(); }
    if (c < reqOf(mode) && mode === "big") { mode = "mini"; st.classList.add("os-automini"); }
    if (c < reqOf(mode)) { mode = "xs"; st.classList.add("os-xs"); if (!mini) st.classList.add("os-automini"); }
    if (c < reqOf(mode) && gr && gr.children.length > 4) { gr.classList.add("os-g1", "hscroll"); c = cand(); }  
    if (c < reqOf(mode)) { document.body.classList.add("os-tight2"); c = cand(); }  
    const req = reqOf(mode), h = Math.round(Math.max(req, Math.min(OS_MAX, c))); st.style.height = h + "px"; ui.osStageH = h;
    { const ph = st.querySelector(".os-sjph"); if (ph && ph.children.length > 1) { const lv = st.querySelector(".lovers"), lim = (lv && lv.children.length ? lv.offsetTop : h - 30) - ph.offsetTop - 2; for (const m of ["", "sm", "xs"]) { ph.className = "os-sjph col " + m; if (ph.offsetHeight <= lim) break; } } }  
    const hb = st.querySelector(".os-hexbig"); if (hb) hb.style.top = Math.round(Math.max(cb + 6, Math.min((h - 184) / 2, h - 34 - 184))) + "px";
    osPan(st, h, need() <= vh + 1); return; }  
  if (ui.page === "map") { const v = $app.querySelector("[data-osmapv]"), m = v?.querySelector(".a6mp.os-map"); if (!v || !m) return; v.style.height = ""; const h0 = m.offsetHeight; if (!h0) return; const bx = $app.querySelector(".os-bangs"), sx = $app.querySelector("[data-tjrsubs]"), ex = (bx ? bx.offsetHeight + 8 : 0) + (sx ? sx.offsetHeight + 8 : 0);     const H = Math.round(Math.max(Math.min(h0, 280), Math.min(h0, h0 + vh - need() + ex))); v.style.height = H + "px"; mapPan(v, m, h0, H); }  
}
addEventListener("resize", () => { clearTimeout(osFit.tm); osFit.tm = setTimeout(osFit, 120); });
 
 
const OS_HERO_TOP = 38;
function osPan(st, h, drag = true) {
  const pan = st.querySelector("[data-ospan]"), hero = pan?.querySelector(".hero2"); if (!pan) return;
  const heroH = Math.max(h + 20, 400); if (hero) { hero.style.height = heroH + "px"; hero.style.top = OS_HERO_TOP + "px"; }
  const ph = hero ? heroH + OS_HERO_TOP : h, dist = ph - h; pan.style.height = Math.max(h, ph) + "px";
  const can = dist > 30 && drag; st.classList.toggle("os-canpan", can); st.onpointerdown = st.onpointermove = st.onpointerup = st.onpointercancel = null;
  const set = (y) => { y = Math.max(-dist, Math.min(0, y)); pan.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : ""; ui.stageY = y; ui.stageYT = S.t; return y; };
  let y = set(can && ui.stageYT === S.t ? ui.stageY || 0 : 0); if (!can) return;
  let p0 = null, y0 = 0, on = false;
  if (!st._osClk) { st._osClk = 1; st.addEventListener("click", (e) => { if (performance.now() - (st._osDragT || 0) < 300) { e.stopPropagation(); e.preventDefault(); } }, true); }  
  st.onpointerdown = (e) => { if (e.button > 0) return; p0 = e.clientY; y0 = y; on = false; };
  st.onpointermove = (e) => { if (p0 == null) return; const dy = e.clientY - p0; if (!on && Math.abs(dy) > 7) { on = true; try { st.setPointerCapture(e.pointerId); } catch (er) {} } if (on) y = set(y0 + dy); };
  st.onpointerup = st.onpointercancel = () => { if (on) st._osDragT = performance.now(); p0 = null; on = false; };
}
 
 
function mapPan(v, m, natH, H) {
  const min = Math.min(0, H - natH), on = min < -1; v.classList.toggle("os-mvpan", on);
  const set = (y) => { y = Math.max(min, Math.min(0, y)); ui.mapY = y; m.style.transform = on ? `translate3d(0,${y.toFixed(1)}px,0)` : ""; v.classList.toggle("os-up", on && y < -1); v.classList.toggle("os-dn", on && y > min + 1); return y; };
  v.onpointerdown = v.onpointermove = v.onpointerup = v.onpointercancel = v.onwheel = null;
  if (!on) { set(0); ui.mapY = null; return; }
  let y = ui.mapY; if (y == null) { const hp = (m.querySelectorAll(".a6mp-pin.ob-cue").length === 1 && m.querySelector(".a6mp-pin.ob-cue")) || m.querySelector(".a6mp-pin.home"), py = hp ? parseFloat(hp.style.top) / 100 * natH : natH / 2; y = H / 2 - py; }
  y = set(y);
  let p0 = null, y0 = 0, drag = false, last = [], raf = 0, dragT = 0;
  v.onpointerdown = (e) => { if (e.button > 0) return; cancelAnimationFrame(raf); p0 = e.clientY; y0 = y; drag = false; last = [[e.clientY, performance.now()]]; };
  v.onpointermove = (e) => { if (p0 == null) return; const dy = e.clientY - p0; if (!drag && Math.abs(dy) > 7) { drag = true; try { v.setPointerCapture(e.pointerId); } catch (er) {} } if (!drag) return; y = set(y0 + dy); last.push([e.clientY, performance.now()]); if (last.length > 5) last.shift(); };
  v.onpointerup = v.onpointercancel = () => { if (p0 == null) return; p0 = null; if (!drag) return; dragT = v._osDragT = performance.now();
    const a = last[0], b = last[last.length - 1]; let vel = b && a && b[1] > a[1] ? (b[0] - a[0]) / (b[1] - a[1]) * 16 : 0;  
    const glide = () => { if (Math.abs(vel) < 0.4) return; y = set(y + vel); vel *= 0.92; if (y <= min || y >= 0) return; raf = requestAnimationFrame(glide); }; glide(); };
  if (!v._osClk) { v._osClk = 1; v.addEventListener("click", (e) => { if (performance.now() - (v._osDragT || 0) < 250) { e.stopPropagation(); e.preventDefault(); } }, true); }  
  v.onwheel = (e) => { const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; const ny = Math.max(min, Math.min(0, y - dy)); if (ny === y) return; e.preventDefault(); cancelAnimationFrame(raf); y = set(ny); };
}
try { document.fonts?.ready?.then(() => osFit()); } catch (e) {}
 
function quickActs() {
  const quit = S.co.quit || S.co.fired, nRel = Object.keys(S.rel).length;
  if (OBU.firstMonth(S)) return { quick: OBU.FIRST_ACTS.slice(), locked: [] };  
   
  const L = [
    [quit ? "rejob" : "work_hard", () => true, ""],
    [sjIds().length ? "@sjgrp" : null, () => true, ""],  
    [pplIds().length ? "@pplgrp" : null, () => true, ""],  
    ["beauty", () => S.t >= 2, "3달째부터"],
    ["rest", () => true, ""], ["study", () => true, ""],
    ["workout", () => S.t >= 1, "2달째부터"],
    [quit && !E.canAct(S, "fp_act") ? "fp_act" : null, () => true, ""], [S.fam.spouse && !E.canAct(S, "ls_skill") ? "ls_skill" : null, () => true, ""],  
    [S.grad && !S.grad.done ? "grad_class" : null, () => true, ""],
    ["hb_go", () => S.hb.joined.length > 0, "취미에 가입하면"],
    [OBU.ytDue(S, E) ? "sj_youtube" : null, () => true, ""],  
    ["cafe_work", () => S.sj.active.length > 0, "투잡을 시작하면"],
    ["co_resume", () => !quit && S.t >= 12, "1년이 지나면"],
    ["course", () => S.t >= 2, "3달째부터"],  
  ].filter(([id]) => id).filter(([id]) => id.startsWith("@") || OBU.actOk(S, id));  
  const quick = [], locked = [], okL = [];
  for (const [id, ok, why] of L) { if (ok()) okL.push(id); else if (locked.length < 1 && Math.min(8, okL.length) + locked.length < 10) locked.push([id, why]);   }
  const { main, etc } = mainSplit(okL);  
  quick.push(...main); if (etc.length > 1) quick.push("@etc"); else quick.push(...etc);
  ui.qEtc = etc;
  return { quick, locked: S.ob ? [] : locked };
}
 
 
const MAIN_KEYS = [["work", "회사 업무", "성과 내기·자진 야근·TF 지원(회사 밖이면 재취업 면접)"], ["rest", "푹 쉬기"], ["study", "스터디카페 공부"], ["workout", "운동"], ["@sj", "투잡 활동", "하고 있는 투잡마다 2~3개"], ["hb_go", "취미 모임 가기"], ["@ppl", "인맥 활동", "동료와 점심·한잔하기·소개팅 앱(결혼하면 가족과 시간)·부모님 뵙기"], ["beauty", "꾸미기"], ["cafe_work", "카페에서 작업"], ["co_resume", "경력기술서 업데이트"], ["course", "유료 강의 듣기"]];
 
const MAIN_DEF = { m: ["work", "@sj", "@ppl", "hb_go", "rest", "study", "workout"], x: ["beauty", "cafe_work", "co_resume"] };  
const MAIN_OLD = { co_lunch: "@ppl", love: "@ppl", drink: "@ppl", co_project: "work" };  
function mainCfg() { try { const v = JSON.parse(localStorage.getItem("a6_main_acts") || "null"); if (!v || !Array.isArray(v.m)) return null; v.m = v.m.map((k) => MAIN_OLD[k] || k); if (Array.isArray(v.x)) v.x = v.x.map((k) => MAIN_OLD[k] || k); const K = new Set(MAIN_KEYS.map((k) => k[0])), m = [...new Set(v.m)].filter((k) => K.has(k)).slice(0, 7), x = [...new Set(Array.isArray(v.x) ? v.x : [])].filter((k) => K.has(k) && !m.includes(k)).slice(0, 3); return { m, x }; } catch (e) { return null; } }  
function mainCfgSet(v) { try { if (v) localStorage.setItem("a6_main_acts", JSON.stringify({ m: v.m.slice(0, 7), x: v.x.slice(0, 3) })); else localStorage.removeItem("a6_main_acts"); } catch (e) {} }
const qKey = (id) => (id === "work_hard" || id === "rejob" ? "work" : id === "@sjgrp" ? "@sj" : id === "@pplgrp" ? "@ppl" : id === "dating_app" || id === "family_time" ? "love" : REG.byAct(id) || /^(pr|cs|in|ab|uc)_/.test(id) ? "@sj" : id);
function mainSplit(okL) {
  const cfg = mainCfg(), used = new Set(), main = [], etc = [];
   
  const SJ_STAND = ["sj_youtube", "course"];
  const take = (keys, n, out) => { for (const k of keys || []) { const n0 = out.length; for (const id of okL) if (out.length < n && !used.has(id) && qKey(id) === k) { out.push(id); used.add(id); }
    if (k === "@sj" && out.length === n0 && out.length < n) { const id = SJ_STAND.find((x) => okL.includes(x) && !used.has(x)); if (id) { out.push(id); used.add(id); } } } };
  const C = cfg || MAIN_DEF; take(C.m, 7, main); take(C.x, 3, etc);  
  const KS = new Set(MAIN_KEYS.map((k) => k[0])), offK = (id) => cfg && KS.has(qKey(id)), mainFill = (id) => !KS.has(qKey(id));  
  for (const id of okL) if (main.length < 7 && !used.has(id) && mainFill(id)) { main.push(id); used.add(id); }
   
  for (const id of etc.slice()) if (main.length < 7 && id !== "course" && !(!cfg && id === "beauty")) { main.push(id); etc.splice(etc.indexOf(id), 1); }  
  for (const id of okL) if (etc.length < 3 && !used.has(id) && !offK(id)) { etc.push(id); used.add(id); }
  return { main, etc };
}
const tileWhy = (id) => { const a = D.ACTIONS[id]; return a ? (a.pick ? E.canActBase(S, id) : E.canAct(S, id, defaultArg(id))) : "없는 행동"; };
 
 
const tfOk = () => !(S.co.quit || S.co.fired) && (S.co.rank >= 1 || S.t >= (S.ob ? 9 : 6)) && OBU.actOk(S, "co_project");
function workIds() { return ["work_hard", "overtime", ...(tfOk() ? ["co_project"] : [])]; }
 
const SJ_ACTS = { pr: () => (S.pr.rooms.some((r) => r.status === "open") ? ["pr_manage", MKT.on() && S.pr.mk?.ig.on ? "pr_post" : "pr_promo", "pr_review"] : ["pr_search"]), cs: () => [S.cs.queue.length ? "cs_work" : S.cs.open ? "cs_blog" : "cs_friend", ...(S.cs.open ? ["cs_kmong", "cs_insta"] : [])], insta: () => [...INS.quickIds(S)  , ...(S.ins.deals ? ["in_deal"] : [])], airbnb: () => (S.ab.units.length ? [S.ab.cohost ? null : "ab_clean", "ab_photo", "ab_reply"] : []), ucafe: () => (S.uc.stores.length ? [S.uc.agent ? null : "uc_check", "uc_promo", "uc_search"] : UCP.live(S) ? ["uc_dawn"] : []) };
function sjIds() {
  const out = [];
  for (const k of S.sj?.active || []) {
    let L = [];
    if (SJ_ACTS[k]) { try { L = SJ_ACTS[k](); } catch (e) { L = []; } }
    else { const P = REG.get(k), U = UJ[k]; let q = null; try { q = U?.quick ? U.quick(S) : null; } catch (e) {} if (q) L.push(q); if (P) for (const id of Object.keys(D.ACTIONS)) { if (L.length >= 3) break; if (!id.startsWith(P.prefix) || L.includes(id) || D.ACTIONS[id].pick || D.ACTIONS[id].hide) continue; { const w = E.canAct(S, id, defaultArg(id)); if (!w || /행동력|스태미너/.test(w)) L.push(id); } } }
    L = L.filter((id) => id && D.ACTIONS[id] && OBU.actOk(S, id)); L = L.filter((id, i) => { if (i === 0) return true; const w = E.canAct(S, id, defaultArg(id)); return !w || /행동력|스태미너|이번 달|장면/.test(w); }).slice(0, 3); out.push(...L);  
  }
  return out;
}
 
function pplIds() {
  const quit = S.co.quit || S.co.fired, nRel = Object.keys(S.rel).length, love = S.fam.spouse || S.fam.kids.length ? "family_time" : Object.values(S.rel).some((x) => x.lover) ? null : "dating_app";
  return [!quit && S.t >= 1 ? "co_lunch" : null, S.t >= 2 ? "drink" : null, love && (S.fam.spouse || S.t >= 3 || nRel >= 3) ? love : null, S.flags?.parentGone == null ? "visit_parents" : null  ].filter((id) => id && D.ACTIONS[id] && OBU.actOk(S, id));
}
function qGrpWin(k) { if (k === "ppl") return actPickWin("인맥 활동", pplIds()); if (k === "sj") return actPickWin("투잡 활동", sjIds(), "투잡마다 이번 달에 할 만한 것 2~3개예요. 나머지는 투잡 화면에서 할 수 있어요"); return actPickWin(k === "work" ? "회사 업무" : "기타", k === "work" ? workIds() : (ui.qEtc || []).flatMap((id) => (id === "work_hard" ? workIds() : id === "@sjgrp" ? sjIds() : id === "@pplgrp" ? pplIds() : [id]))  , k === "etc" ? "설정 › 메인 행동 설정에서 바꿀 수 있어요" : ""); }
function actPickWin(title, ids, note = "") {
  openWin(`<h2>${esc(title)} <button class="x" data-close>✕</button></h2><div class="pick">${ids.map((id) => { const a = D.ACTIONS[id], why = tileWhy(id); return `<button data-qg="${id}"${why ? ` data-why="${esc(why)}"` : ""}><b>${esc(F4U.face(S, id) || a.n)}</b><span class="tiny muted">${why ? esc(why) : `⚡${a.apv ? a.apv(S) : a.ap}${a.desc ? " · " + esc(a.desc) : ""}`}</span></button>`; }).join("")}</div>${note ? `<div class="tiny muted" style="margin-top:8px">${esc(note)}</div>` : ""}`,
    (w) => w.querySelectorAll("[data-qg]").forEach((b) => b.onclick = () => { if (b.dataset.why) return toast([], b.dataset.why); closeWin(); doAct(b.dataset.qg); }));
}
function defaultArg(id) {
  if (id === "hb_go") return S.hb.joined.find((h) => S.hb.lastT[h] !== S.t) || S.hb.joined[0];
  { const P = REG.byAct(id); if (P) return UJ[P.key]?.defaultArg ? UJ[P.key].defaultArg(S, id) : undefined; }
  if (id === "pr_manage" || id === "pr_promo") { const rm = S.pr.rooms.filter((r) => r.status === "open").sort((a, b) => (a.ap - PR.needAp(S, a)) - (b.ap - PR.needAp(S, b)))[0]; return rm?.id; }
  return undefined;
}

 
const REGION_BG0 = { town: "img/bg_home.webp", company: "img/bg_office.webp", univ: "img/keyvisual.webp", hot: "img/bg_insta.webp", officest: "img/bg_office.webp", club: "img/keyvisual.webp", online: "img/bg_insta.webp", newtown: "img/bg_home.webp", parents: "img/bg_home.webp", river: "img/map/river.webp", medi: "img/map/medi.webp" };
const REGION_NEW = { town: "cafe", company: "desk", univ: "gate", hot: "popup", officest: "alley", club: "pub", online: "online", newtown: "apt", parents: "parents", river: "lawn", medi: "hosp" };
const REGION_BG = new Proxy(REGION_BG0, { get: (o, k) => bgUrl(REGION_NEW[k]) || o[k] });
const REGION_TINT = { town: "#3b2a5a", company: "#22324f", univ: "#4a2b3e", hot: "#5a2a4a", officest: "#24304a", club: "#21413a", online: "#2c2a55", newtown: "#3a3a2a", parents: "#463225", river: "#24433f", medi: "#2c3550" };
function regionPeople(rg) { return rg.spots.flatMap((sp) => S.spot[sp.id] || []); }
 
const mapSeason = () => (S.cal === 12 ? "xmas" : S.cal <= 2 ? "winter" : S.cal <= 5 ? "spring" : S.cal <= 8 ? "summer" : "fall");
const SPOT_OF = Object.fromEntries(D.REGIONS.flatMap((rg) => rg.spots.map((sp) => [sp.id, { rg: rg.id, loc: sp.loc, n: sp.n }])));
const bangsAt = (f) => (S.bangs || []).filter((b) => OBU.bangOk(S, SPOT_OF[b.sp]) && f(SPOT_OF[b.sp] || {}, b));  
function bangCards(L) {
  if (!L.length) return "";
   
  const chipsOf = (b) => { const sc = SCN[b.sc]; const ks = new Set(); for (const c of sc?.choices || []) for (const e of [c.eff, c.ok?.eff, c.ng?.eff]) for (const k of Object.keys(e?.stat || {})) ks.add(k); const st = [...ks].slice(0, 3).map((k) => `<span>${esc(D.STATS[k] || k)} +</span>`).join(""), aff = (S.spot[b.sp] || []).length || (sc?.choices || []).some((c) => c.eff?.aff > 0) ? `<span class="p">호감 +</span>` : ""; return st || aff ? `<div class="chips">${st}${aff}</div>` : ""; };  
  const lockOf = (b) => b.after === "party" && !S.co.party?.done;  
  return `<div class="a6bg">${L.map((b) => b.party ? `<button class="a6bg-c party" data-bang="${b.id}"><i>!</i><span><b>${esc(b.title)}</b><small>${esc(b.spN || "")} · 이번 달에만 · 빠지면 ${E.SEAT.bossN(S)} 호감 −${-D.CO_PARTY.miss}</small><div class="chips">${actChips("company_dinner")}<span class="p">${E.SEAT.bossN(S)} 호감 +</span></div></span><em>⚡${b.ap || D.CO_PARTY.ap}</em></button>` : `<button class="a6bg-c${lockOf(b) ? " lk" : ""}" data-bang="${b.id}"><i>!</i><span><b>${esc(b.title)}</b><small>${esc(b.spN || "")} · ${lockOf(b) ? "회식에 다녀오면 열려요" : "이번 달에만"}${(S.spot[b.sp] || []).length ? " · 거기 있는 사람과도 인사해요" : ""}</small>${chipsOf(b)}</span><em>⚡${E.BANG.ap}</em></button>`).join("")}</div>`;
}
 
function pgParty() {
  const on = E.partyOn(S), ppl = S.spot.dinner || [];
  return `<div class="row"><button class="btn sm" data-region="">‹ 지도</button><b style="font-size:17px">회사 앞 · 회식</b><span class="tiny muted" style="margin-left:6px">이번 달에만 열려요</span></div>
  <div class="spot pl" data-spotbox="dinner">${placeStage("dinner", "회사 앞 · 회식", ppl, on ? esc(S.co.party.title) : "자리가 파했다")}${on ? bangCards(bangsAt((q, b) => b.party)) : `<div class="tiny muted" style="padding:10px 12px">이번 달 회식은 끝났어요. 사람들은 사무실로 돌아갔어요.</div>`}</div>`;
}
 
const HB_IC = { lingo: "🗣", run: "🏃", climb: "🧗", book: "📚", mentor: "🤝", photo: "📷", wine: "🍷", board: "🎲", cook: "☕", camp: "⛺", band: "🎸", travel: "✈️", tarot: "🔮", flower: "💐", soccer: "⚽", code: "💻", write: "✍️" };
function hbPinSub() {
  const J = (S.hb?.joined || []).filter((h) => D.HOBBIES[h]); if (!J.length) return `<small class="a6mp-hb">가입할 모임 보러 가기 ›</small>`;
  const left = J.filter((h) => S.hb.lastT?.[h] !== S.t), nm = (h) => `${HB_IC[h] || "•"} ${esc(D.HOBBIES[h].n)}`;
  const L = left.length ? left : J, shown = nm(L[0]) + (L.length > 1 ? " " + L.slice(1, 4).map((h) => HB_IC[h] || "•").join("") : "");  
  return `<small class="a6mp-hb ${left.length ? "on" : ""}">${shown}${left.length ? " · 이번 달 아직" : " · 다녀옴 ✓"}</small>`;
}
function cityMap() {
  const P = MAPD.pins || {}, file = MAPD.files?.[mapSeason()] || MAPD.files?.fall;
  const town = D.REGIONS.find((r) => r.id === "town"), nt = D.REGIONS.find((r) => r.id === "newtown"), ntLock = nt?.unlock && !nt.unlock(S);
  const facesAt = (ids) => ids.flatMap((sid) => S.spot[sid] || []);
  const face = (id) => (S.rel[id] ? img(faceSrc(id, exprFor(id)), shownAff(id) >= 70 ? (markDia(id) ? "face lv a6dmf" : "face lv") : "face") : `<u>?</u>`);  
  const pin = (key, label, attr, spotIds, bangs, lock, cls = "", sub = "") => { const xy = Array.isArray(key) ? key : P[key]; if (!xy) return ""; const ppl = lock ? [] : facesAt(spotIds), n = lock ? 0 : bangs.length;
    return `<button class="a6mp-pin ${xy[0] < 16 ? "lf " : ""}${lock ? "lock" : ""} ${n ? "has" : ""} ${cls}" style="left:${xy[0]}%;top:${xy[1]}%" ${attr} ${lock ? "disabled" : ""}>${n ? `<i class="bang">!${n > 1 ? `<small>${n}</small>` : ""}</i>` : ""}<span class="fc">${ppl.slice(0, 3).map(face).join("")}</span><b>${esc(label)}${sub}</b>${lock ? "" : regBadge(spotIds)}</button>`; };  
   
  const coOut = S.co.quit || S.co.fired, coXY = MAPD.coPins?.[S.co.type] || P.office, shopK = coOut ? (S.sj?.active || []).find((k) => unlocked(k)) : null;
  const ptyXY = !coOut && E.partyOn(S) ? MAPD.partySpots?.[S.co.type] || MAPD.partySpot : null;
  const pins = [
    ...town.spots.filter((sp) => OBU.pinOk(S, sp.loc)).map((sp) => pin(sp.loc, sp.n, `data-region="town" data-spot="${sp.id}"`, [sp.id], bangsAt((q, b) => b.sp === sp.id), false, sp.id === "home" ? "home" : "")),  
    coOut ? pin(coXY, "퇴사한 회사", "", [], [], true, "off") : pin(coXY, S.co.name || "회사", `data-go="co"`, E.companySpots(S).map((x) => x.id), bangsAt((q, b) => q.rg === "company" && !b.party)),
    ptyXY ? `<button class="a6mp-pin party" style="left:${ptyXY[0]}%;top:${ptyXY[1]}%" data-region="party"><span class="fc">${(S.spot.dinner || []).slice(0, 5).map(face).join("")}</span><b>회사 앞 · 회식<br>모이는 중 <em>!</em></b></button>` : "",
    shopK && MAPD.myShop ? pin(MAPD.myShop, D.SJ_SPACE.includes(shopK) ? "내 가게" : "내 작업실", `data-go="${shopK}"`, [], [], false, "shop") : "",
    ...["officest", "univ", "hot"].filter((rid) => OBU.pinOk(S, rid === "hot" ? "hotplace" : rid)).map((rid) => { const rg = D.REGIONS.find((r) => r.id === rid); return rg ? pin(rid === "hot" ? "hotplace" : rid, rg.n, `data-region="${rid}"`, rg.spots.map((x) => x.id), bangsAt((q) => q.rg === rid)) : ""; }),
    nt && !(S.ob && ntLock) ? pin("newtown", ntLock ? `${nt.n} · 31세부터` : nt.n, `data-region="newtown"`, nt.spots.map((x) => x.id), bangsAt((q) => q.rg === "newtown"), ntLock) : "",
    S.hb?.joined?.length || unlocked("hobby") ? pin("hobby", "호수 공원 · 취미 모임", `data-go="hobby"`, [], [], false, "", hbPinSub()) : "",
    S.ob && OBU.pinOk(S, "sjst") && P.sjst ? pin("sjst", "투잡 골목", `data-region="sjst"`, [], [], false, "ob-sjpin") : "",  
  ].join("");
  const all = bangsAt(() => true).length, can = Math.floor(S.ap / E.BANG.ap);
  const off = ["parents"].filter((rid) => OBU.pinOk(S, rid)).map((rid) => { const rg = D.REGIONS.find((r) => r.id === rid); if (!rg || (rg.unlock && !rg.unlock(S))) return ""; const n = bangsAt((q) => q.rg === rid).length; return `<button class="btn sm" data-region="${rid}">${esc(rg.n)}${n ? ` <b class="gold">!${n}</b>` : ""}</button>`; }).join("");
  const onlN = bangsAt((q) => q.rg === "online").length, onl = !OBU.pinOk(S, "online") ? "" : `<button class="a6mp-onl ${onlN ? "has" : ""}" data-region="online">온라인${onlN ? ` <b>!${onlN > 1 ? onlN : ""}</b>` : ""}</button>`;  
   
  const sjTxt = (S.sj?.active || []).filter((k) => D.SIDEJOBS[k]).map((k) => k === "pr" && S.pr.rooms.length ? `파티룸 ${S.pr.rooms.length}곳` : D.SIDEJOBS[k].n).join("·");
  const coLine = coOut ? (S.fullJob ? "투잡 전업" : "회사 밖") : `${esc(D.COMPANY_TYPES[S.co.type]?.n || "")} · ${esc(D.RANKS[S.co.rank]?.n || "")}`;
  const need = coOut ? 0 : E.workNeed(S), doneN = Math.min(S.co.workDone || 0, need);
  const sub2 = [coOut ? "" : E.partyOn(S) || S.co.party?.t === S.t ? `${esc(E.jo(S.co.party.title, "이", "가"))} 있는 달` : need ? `이번 달 회사 일 ${doneN}/${need}` : "이번 달 회사 일 없음", sjTxt ? `투잡 ${esc(sjTxt)}` : unlocked("sj") ? "투잡 탐색 중" : ""].filter(Boolean).join(" · ");
  const sum = `<div class="a6mp-sum os-msum"><div><b>${coLine}</b><span>${sub2}</span></div><em>느낌표 ${all}</em></div>`;
  const lk2 = (S.bangs || []).some((b) => b.after === "party") && !S.co.party?.done;
   
  const subs = D.REGIONS.filter((rg) => rg.sub && MAPD.subs?.[rg.id] && rg.unlock && rg.unlock(S)).map((rg) => { const M = MAPD.subs[rg.id], n = bangsAt((q) => q.rg === rg.id).length;
    return `<div class="tjr-sub"><div class="tjr-sub-h"><b>${esc(rg.n)}</b><span>${esc(rg.desc)}</span>${n ? `<em>느낌표 ${n}</em>` : ""}</div><div class="a6mp tjr-sub-m" style="aspect-ratio:${M.w}/${M.h};background-image:url(${M.file})">${rg.spots.map((sp) => pin(M.pins[sp.id], sp.n, `data-region="${rg.id}" data-spot="${sp.id}"`, [sp.id], bangsAt((q, b) => b.sp === sp.id))).join("")}</div></div>`; }).join("");
  const askL = E.regAvail(S);  
  return `${sum}<div class="os-mapv" data-osmapv><div class="a6mp os-map" style="aspect-ratio:${MAPD.w || 2}/${MAPD.h || 3};background-image:url(${file})">${ptyXY ? `<i class="a6mp-glow" style="left:${ptyXY[0]}%;top:${ptyXY[1]}%"></i>` : ""}${pins}</div>${onl}<div class="a6mp-top"><span><b>서울</b> ${S.year}년 ${S.cal}월 · ${E.ageNow(S)}세 · ${coOut ? "회사 밖" : `${Math.floor(S.co.years)}년 차`} · ${{ spring: "봄", summer: "여름", fall: "가을", winter: "겨울", xmas: "12월" }[mapSeason()]}</span></div><i class="os-mv-up" aria-hidden="true">▲</i><i class="os-mv-dn" aria-hidden="true">▼</i></div>
    <div class="a6mp-bar os-mbar"><span class="os-mb-t"><b class="gold">느낌표 ${all}</b>${askL.length ? ` · <b class="a6reg-n">단골 부탁 ${askL.length}</b>` : ""} · ${lk2 ? "회식 가면 +1" : `${Math.min(all, can)}곳쯤 갈 수 있어요`}</span>${off ? `<span class="os-mb-off"><span class="os-mb-lab">지도 밖</span>${off}</span>` : ""}${all ? `<button class="btn sm" data-osbangs>${ui.osBangs ? "접기 ▴" : "모두 보기 ▾"}</button>` : ""}${BMX.bmOn() && (ADS.show() || BMX.itemShow("apItem")) ? `<button class="btn sm" data-bmap>행동력 채우기</button>` : ""}<button class="os-mhelp" data-osmhelp aria-label="지도 도움말">${ic("info")}</button></div>
    ${(ui.osBangs && all) || (!all && askL.length) ? `<div class="os-bangs">${bangCards(bangsAt(() => true))}${askCards(askL)}</div>` : ""}${subs ? `<div class="tjr-subs" data-tjrsubs>${subs}</div>` : ""}`;  
}
function pgMap() {
  if (ui.region === "party") return pgParty();  
  if (ui.region === "sjst") return OBU.pinOk(S, "sjst") ? OBU.sjStreet(obx()) : (ui.region = null, cityMap());  
  if (ui.region) return pgRegion(D.REGIONS.find((r) => r.id === ui.region));
  if (MAPD.files && Object.keys(MAPD.pins || {}).length >= 6) return cityMap();
  return `<div class="sec">${ic("map")}어디로 갈까요? <span class="muted small">· 동네를 누르면 장소와 사람이 나와요</span></div><div class="regions">${D.REGIONS.filter((rg) => !rg.hub).map((rg) => {
    const lock = rg.unlock && !rg.unlock(S); const ppl = regionPeople(rg);
    return `<button class="region ${lock ? "lock" : ""}" data-region="${rg.id}" ${lock ? "disabled" : ""} style="background:linear-gradient(180deg,${REGION_TINT[rg.id]}55,#0b0c1ae6 78%),url(${REGION_BG[rg.id]}) center/cover">
      <div class="faces">${ppl.slice(0, 4).map((id) => S.rel[id] ? img(faceSrc(id, exprFor(id))) : `<i>?</i>`).join("")}</div>
      <div class="rn">${esc(rg.n)}</div><div class="rd">${lock ? "아직은 갈 일이 없는 곳"   : esc(rg.desc)}</div>
      <div class="rd">${ppl.length ? `인연 ${ppl.length}명${ppl.some((id) => !S.rel[id]) ? " · 새 얼굴" : ""}` : "&nbsp;"}</div></button>`;
  }).join("")}</div>`;
}
function actChips(id) {
  const a = D.ACTIONS[id], c = [];
  const sub = a.subs ? a.subs(S) : null, hp = sub ? sub.reduce((x, k) => x + E.hpCost(S, k), 0) : E.hpCost(S, id), mt = sub ? sub.reduce((x, k) => x + E.mGain(S, D.ACTIONS[k].mental || 0), 0) : E.mGain(S, a.mental || 0);     if (hp > 0) c.push(`<span class="m">스태미너 −${hp}</span>`); else if (hp < 0) c.push(`<span class="p">스태미너 +${-hp + (id === "rest" ? 10 : 0)}</span>`);
  if (mt) c.push(`<span class="${mt > 0 ? "p" : "m"}">멘탈 ${mt > 0 ? "+" : ""}${mt}</span>`);
  if (a.cash) c.push(`<span class="m">돈 ${won(a.cash)}</span>`);
  const gm = S.gainMemo?.[id];  
  if (gm) for (const [k, v] of Object.entries(gm)) c.push(`<span class="p">${D.STATS[k]} +${(+v).toFixed(1)}</span>`);
  else if (a.stat) for (const [k, v] of Object.entries(a.stat)) c.push(v > 0 ? `<span class="p">${D.STATS[k]} +${v}</span>` : `<span class="m">${D.STATS[k]} ${v}</span>`);
  else if ((a.ap || 0) >= 1 && !a.gain) c.push(`<span class="p">역량 +</span>`);
  if (a.gain) c.push(`<span class="p">능력치 +${a.gain}</span>`);
  return c.join("");
}
function actRow(id, arg, label, desc) {  
  if (SJ.slotLocked(S)) { label = noSlotTx(label); desc = noSlotTx(desc || D.ACTIONS[id]?.desc); }  
  if (!OBU.actOk(S, id)) return "";  
  const a = D.ACTIONS[id]; const why = a.pick && arg === undefined ? E.canActBase(S, id) : E.canAct(S, id, arg);  
  { const fn = F4U.face(S, id); if (fn) label = fn + (String(label || "").match(/\s*\([^()]*\)$/)?.[0] || ""); }  
  return `<button class="actrow" data-act="${id}" ${arg !== undefined ? `data-arg="${esc(arg)}"` : ""} ${why ? `data-why="${esc(why)}" style="opacity:.5"` : ""}><div class="ic">${ic(ACT_IC[id])}</div><div class="grow"><div class="t">${esc(label || a.n)}${QRU.chip(qrCtx(), id)}</div><div class="d">${esc(why || desc || a.desc)}</div><div class="chips">${actChips(id)}</div></div><span class="ap">⚡${a.apv ? a.apv(S) : a.ap}</span></button>`;
}
 
function noSlotTx(t) { return t == null ? t : String(t).replace(/\s*\(투잡 칸 \+1\)/g, "").replace(/, ?투잡 칸 \+1\)/g, ")").replace(/하고, 투잡 칸이 하나 줄어요/g, "해요").replace(/챙기고, 투잡 칸이 하나 줄어요/g, "챙겨요"); }
 
function lockWhy(id, arg) { const a = D.ACTIONS[id]; if (!a) return "없음"; if (a.pick && arg === undefined) return a.need && !a.need(S) ? "잠김" : null; try { return E.canAct({ ...S, ap: 999, hp: 9999, cash: 1e15, pending: null }, id, arg); } catch (e) { return null; } }
function actRows(L) { let shown = 0; return L.filter(Boolean).map((x) => { const [id, arg, label, desc] = [].concat(x); if (!lockWhy(id, arg)) return actRow(id, arg, label, desc); return shown++ ? "" : actRow(id, arg, label, desc); }).join(""); }
function visibleAct(id) { { const P = REG.byAct(id); if (P) return SJ.isActive(S, P.key); } if (/^pr_/.test(id)) return SJ.isActive(S, "pr"); if (/^cs_/.test(id)) return SJ.isActive(S, "cs"); if (/^in_/.test(id)) return SJ.isActive(S, "insta"); if (/^ab_/.test(id)) return SJ.isActive(S, "airbnb"); if (/^uc_/.test(id)) return SJ.isActive(S, "ucafe"); if (id === "grad_class") return !!(S.grad && !S.grad.done); if (/^co_|work_hard|overtime|office_chat|company_dinner/.test(id)) return !(S.co.quit || S.co.fired); return true; }
 
function personFig(id, i, n) {
  const c = E.CHAR[id], x = S.rel[id];
  const expr = x ? exprFor(id) : "neutral";
  const src = bodySrc(id, expr, "full");
  const tag = !x ? `<span class="say">말 걸기 ⚡1</span>` : x.spouse ? `<span class="say love">배우자</span>` : x.lover ? `<span class="say love">연인</span>` : hideAff(id) ? `<span class="say h a6lv-say2">${esc(sigShort(sigOf(id)))}</span>` : markDia(id) ? `<span class="say h a6dm">${((n) => "◆".repeat(n) + "◇".repeat(5 - n))(Math.max(0, Math.min(5, Math.round(x.aff / 20))))}</span>` : `<span class="say h">${"♥".repeat(Math.max(1, Math.round(x.aff / 20)))}</span>`;  
  const fig = src ? bodyImg(id, src, 100) : `<span class="pface">${img(faceSrc(id, expr), "face", "")}</span>`;
  const rt = coRoleTag(id);
  return `<button class="pfig ${!x ? "new" : ""} ${src ? "" : "noart"}" data-char="${id}" style="--i:${i};--n:${n}">${fig}${rt ? `<span class="a6rt">${esc(rt)}</span>` : ""}<span class="pn">${x ? esc(c.name) : "???"}</span>${tag}</button>`;
}
 
function jobNow(id, job) {  
  const j = String(job || ""); if (!(S.co?.quit || S.co?.fired || (S.co?.cid && S.co.cid !== "first")) || E.isMateNow(S, id)) return j;
  const c = E.CHAR[id]; if (!c || !(c.team || c.co || (c.hangouts || []).includes("office"))) return j; if (c.team && c.jobOut) return c.jobOut;
  const t = j.replace(/^(?:우리 회사 |회사 )?(?:같은 팀 |옆 팀 |우리 팀 |우리 지점 |우리 처 )?/, "").replace(/ · (?:내 사수|사수|옆자리|또래|후배|막내|팀장 몫|팀장)$/, "");
  return "옛 회사 " + t;
}
function coRoleTag(id) {
  const c = E.CHAR[id]; if (!c?.rank || !S.rel[id] || S.co.quit || S.co.fired || !(c.team || c.co || (c.hangouts || []).includes("office"))) return "";
  if (!E.isMateNow(S, id)) return ""; if (id === E.sasuNowOf(S)) return "내 사수"; if (c.rank === "boss") return E.bossTitleOf(c);  
  const j = String(c.job || ""), t = j.includes(" · ") ? j.split(" · ").pop() : j.replace(/^(우리 회사 |회사 )/, "");
  return t && t.length <= 12 ? t : "";
}
 
const REG_IC = ["", "◔", "◑", "◕", "●"];
function regBadge(spotIds) { const k = (spotIds || []).map((x) => E.PL.placeOf(x)).find(Boolean); if (!k) return ""; const g = E.PL.gradeOf(S, k); if (!g) return ""; const ask = E.regAvail(S).some((a) => a.k === k); return `<i class="a6reg g${g}${ask ? " ask" : ""}" title="${esc(E.PL.GR[g].n)}">${REG_IC[g]}</i>`; }
function askCards(L) { return L.length ? `<div class="a6bg a6reg-asks">${L.map((a) => `<button class="a6bg-c a6reg-ask" data-regask="${a.k}"><i>★</i><span><b>${esc(a.n)}</b><small>${esc(a.pn)} · 단골 부탁 · 이번 달 한 번</small><div class="a6reg-d">${esc(a.d || "")}</div></span><em>⚡1</em></button>`).join("")}</div>` : ""; }
function regLedger(spId) { const k = E.PL.placeOf(spId); if (!k) return ""; const nt = E.PL.tlNote(S, k); return `<div class="a6reg-l"><span>${esc(E.PL.lineOf(S, k))}</span>${nt ? `<small>${esc(nt)}</small>` : ""}</div>${askCards(E.regAvail(S).filter((a) => a.k === k))}`; }
function memWall() { const L = E.PL.ledger(S); if (!L.length) return ""; const M = E.PL.mems(S); return `<div class="a6reg-wall"><b>추억 벽</b>${M.length ? M.map((m) => `<div class="m">${esc(m.line)}</div>`).join("") : `<div class="m e">오래 다닌 곳이 생기면 여기 걸려요(오랜 단골 · 10년 차부터)</div>`}<div class="lg">${L.map((x) => `<span class="g${x.g}">${REG_IC[x.g] || "·"} ${esc(x.n)} · ${esc(x.gn)}</span>`).join("")}</div></div>`; }
const roleX = (id) => E.PL.roleAt(S, id) || XR.EXTRA[id]?.role || "";
 
const RESID = { parents: ["x04", "x05"] };
function residOf(k) {
  if (k === "parents" && !E.parentsOn(S)) return [];  
  if (RESID[k]) return RESID[k]; { const pr = E.PL.residAt(S, k); if (pr.length) return pr; }   if (S.co.quit || S.co.fired || (S.co.cid || "first") !== "first") return [];  
  const t = S.co.type; if (t === "startup") return k === "opendesk" ? ["x03"] : [];
  return k === (t === "big" ? "exec" : "meeting") ? ["x01"] : [];
}
function placeStage(bgKey, title, ppl, sub, extraCls = "") {
  const bg = bgUrl(coBg(SPOT_BG[bgKey] || bgKey));
   
  const CAP = E.PL.residAt(S, bgKey).length ? 3 : 4;   ui.stOff = ui.stOff || {}; const off = ppl.length > CAP ? (ui.stOff[bgKey] || 0) % ppl.length : 0;
  const show = ppl.length > CAP ? Array.from({ length: CAP }, (_, i) => ppl[(off + i) % ppl.length]) : ppl;
  const res = residOf(bgKey).filter((id) => XR.EXTRA[id] && BODY[id]), N = show.length + res.length;  
  return `<div class="pstage ${extraCls} ${N ? "" : "empty"}" style="${bg ? `background-image:url(${bg})` : ""}">
    <div class="ptop"><b>${title}</b><span>${sub ?? (ppl.length ? `${ppl.length}명 있음` : res.length ? (bgKey === "parents" ? "부모님이 계신다" : `${esc(jo(roleX(res[0]) || XR.EXTRA[res[0]].name, "이", "가"))} 있다`) : bgKey === "parents" && !E.parentsOn(S) ? "비어 있는 본가" : "오늘은 조용함")}</span></div>
    <div class="crowd ${/a6vd/.test(extraCls) ? ""   : N >= 2 ? (ppl.length > CAP && N % 2 ? "a6st a6so" : "a6st") : ""}">${res.map((id, i) => `<button class="pfig" data-xfig="${id}" style="--i:${i};--n:${N}">${bodyImg(id, bodySrc(id, bgKey === "parents" ? "smile" : "neutral", "full"), 100)}<span class="pn">${esc(XR.EXTRA[id].name)}</span>${roleX(id) ? `<span class="say">${esc(roleX(id))}</span>` : ""}</button>`).join("")}${show.map((id, i) => personFig(id, i + res.length, N)).join("")}</div>
    ${ppl.length > CAP ? `<button class="more tjx-stmore" data-stmore="${esc(bgKey)}" aria-label="다음 사람 보기">+${ppl.length - CAP}명 ›</button>` : ""}</div>`;
}
function spotBlock(sp, withBang) {  
  if (E.spotLocked(S, sp)) return `<div class="spot pl a6lk"><b>${esc(sp.n)}</b><span>${esc(D.RANKS[sp.lockRank]?.n || "")} 이상 자리</span></div>`;
  const ppl = S.spot[sp.id] || [], acts = sp.acts.filter(visibleAct);
  return `<div class="spot pl" data-spotbox="${sp.id}">${placeStage(sp.id, esc(sp.n), ppl)}${withBang ? bangCards(bangsAt((q, b) => b.sp === sp.id && !b.party)) : ""}<div class="acts">${acts.length ? `<div class="tiny muted">${esc(sp.n)}에서 언제든</div>` : ""}${acts.map((id) => actRow(id, defaultArg(id), sp.lb?.[id])).join("") || `<div class="tiny muted">${esc(sp.n)}에서는 느낌표가 뜬 달에만 할 일이 생겨요.</div>`}</div></div>`; }
function personCard(id) {
  const c = E.CHAR[id], x = S.rel[id];
  const role = !x ? "새 얼굴" : x.spouse ? "배우자" : x.lover ? "연인" : x.helper ? (c.helper?.role || "조력자") : E.HL.jobOf(S, id);  
  return `<button class="person ${!x ? "new" : x.lover || x.spouse ? "love" : ""}" data-char="${id}"><div class="pic">${img(faceSrc(id, x ? exprFor(id) : "neutral"))}</div><div class="nm">${x ? esc(c.name) : "???"}</div><div class="rl">${esc(role)}${x?.deja ? " · 전생 인연" : ""}</div>${x ? relMark(id, x.aff) : `<span class="tag gold">말 걸기 ⚡1</span>`}</button>`;
}
 
 
function placeOpen(sp, rg) {
  rg = rg || D.SPOTS[sp]?.region; if (!rg) return false; if (rg === "company") return !(S.co.quit || S.co.fired);
  const R = D.REGIONS.find((r) => r.id === rg); if (!R || (R.unlock && !R.unlock(S))) return false;
  if (rg === "town") { const x = R.spots.find((y) => y.id === sp); return !!x && OBU.pinOk(S, x.loc); }
  return OBU.pinOk(S, rg === "hot" ? "hotplace" : rg);
}
function placeGo(sp, rg) {
  const S0 = D.SPOTS[sp]; rg = rg || S0?.region; if (rg === "company") return go("co");
  if (!placeOpen(sp, rg)) { toast([], "아직 갈 수 없는 곳이에요"); return; }  
  if (ui.page !== "map") { ui.hist = (ui.hist || []).filter((x) => x !== "map"); ui.hist.push(ui.page); ui.hist = ui.hist.slice(-12); }
  ui.page = "map"; ui.region = rg || null; ui.spot = sp || null; render(); window.scrollTo(0, 0);
}
function placeChips(rgId, spId) {
  const coOut = S.co.quit || S.co.fired, chip = (on, attr, label, n, ppl) => `<button class="${on ? "on" : ""}" ${attr}>${esc(label)}${n ? `<b>!${n > 1 ? n : ""}</b>` : ""}${ppl ? "<i></i>" : ""}</button>`;
  const town = D.REGIONS.find((r) => r.id === "town"), L = [];
  for (const sp of town.spots.filter((x) => OBU.pinOk(S, x.loc))) L.push(chip(rgId === "town" && spId === sp.id, `data-region="town" data-spot="${sp.id}"`, sp.n, bangsAt((q, b) => b.sp === sp.id).length, (S.spot[sp.id] || []).length));
  if (!coOut) L.push(chip(false, `data-go="co"`, "회사", bangsAt((q, b) => q.rg === "company" && !b.party).length, 0));
  for (const rid of ["officest", "univ", "hot", "newtown", "river", "medi", "parents", "online"]) { const rg = D.REGIONS.find((r) => r.id === rid); if (!rg || !OBU.pinOk(S, rid === "hot" ? "hotplace" : rid) || (rg.unlock && !rg.unlock(S))) continue; L.push(chip(rgId === rid, `data-region="${rid}"`, rg.n, bangsAt((q) => q.rg === rid).length, rg.spots.some((x) => (S.spot[x.id] || []).length))); }
  if (S.hb?.joined?.length || unlocked("hobby")) L.push(chip(false, `data-go="hobby"`, "취미 모임", 0, 0));
  return `<div class="tjx-plc hscroll">${L.join("")}</div>`;
}
function pgRegion(rg) {
  const curSp = rg.spots.find((x) => x.id === ui.spot) || rg.spots.find((x) => (S.bangs || []).some((b) => b.sp === x.id)) || rg.spots[0];
  const tabs = rg.spots.length > 1 && rg.id !== "town" ? `<div class="a6sp-tabs">${rg.spots.map((x) => { const n = (S.bangs || []).filter((b) => b.sp === x.id).length, pp = (S.spot[x.id] || []).length; return `<button class="${x === curSp ? "on" : ""}" data-region="${rg.id}" data-spot="${x.id}">${esc(x.n)}${n ? ` <b>!${n > 1 ? n : ""}</b>` : ""}${pp ? ` <i>${pp}명</i>` : ""}</button>`; }).join("")}</div>` : "";
  return `${D.TUT_ON ? placeChips(rg.id, curSp.id) : ""}<div class="row"><button class="btn sm" data-region="">‹ 지도</button><b style="font-size:17px">${esc(curSp.n)}</b><span class="tiny muted" style="margin-left:6px">${esc(rg.n)}</span></div>${tabs}
  ${[curSp].map((sp) => { const ppl = S.spot[sp.id] || []; return `<div class="spot pl" data-spotbox="${sp.id}">${placeStage(sp.id, esc(sp.n), ppl)}${bangCards(bangsAt((q, b) => b.sp === sp.id))}${regLedger(sp.id)}${sp.id === "home" ? memWall() : ""}
    <div class="acts">${OBU.firstMonth(S) && OBU.LOOK_TX[sp.id] ? `<div class="small ob-looktx">${esc(OBU.LOOK_TX[sp.id])}</div>` : ""}${((a) => a ? `<div class="tiny muted">${esc(sp.n)}에서 언제든</div>${a}` : OBU.firstMonth(S) ? "" : '<div class="tiny muted">투잡을 시작하면 여기서 할 일이 생겨요</div>')(spotActs(sp))  }${sp.id === "home" ? actRow("beauty") : ""}${(S.co.quit || S.co.fired) && sp.id === "cowork" ? actRow("rejob") : ""}</div></div>`; }).join("")}`;
}

 
const SJ_BG = { pr: "partyroom", cs: "consult", insta: "online", ucafe: "ucafe", airbnb: "airbnb", coffee: "cafe", popup: "popup", shortstay: "airbnb", tutoring: "online", tistory: "home", realtyblog: "realty", chicken: "pub", bouquet: "wedding", goods: "popup", aivideo: "cowork", vibe: "cowork", webnovel: "library", thesis: "library", press: "cowork", tarot: "gallery", saju: "gallery" };
const bool = (b, y, n) => (b ? y : n);
function attrs(L, full, compact) {
  const undK = full ? [] : PR.PR_UND.see.filter((k) => !L.seen?.[k] && PR.undSeen(S, L, k)), sh = (k) => L.seen?.[k] || full || undK.includes(k);  
  const undT = undK.length ? `<div class="tiny gold" style="margin-top:3px"><span class="tag gold">업의 이해도 덕분</span> ${undK.map((k) => ({ sound: "방음", landlord: "건물주 성향" }[k])).join("·")}이 미리 보여요</div>` : "";
  const parts = [
    [`${L.size}평`], [L.floor === -1 ? "지하" : `${L.floor}층`], [`최대 ${PR.pplOf(L.size)}명`], [L.floor >= 2 ? bool(L.elevator, "엘리베이터 O", "엘리베이터 X") : "엘리베이터 -", L.floor >= 3 && !L.elevator ? "bad" : ""],
    [["주차 불가", "주차 1대", "주차 넉넉"][L.parking], L.parking === 0 ? "bad" : L.parking === 2 ? "good" : ""], [L.toilet === "in" ? "화장실 내부" : "화장실 외부(공용)", L.toilet === "out" ? "bad" : "good"], [L.heating, L.heating === "냉난방기만" ? "bad" : ""], [`역 도보 ${L.walk}분`, L.walk <= 5 ? "good" : L.walk > 10 ? "bad" : ""],
    sh("sound") ? [`방음 ${L.hid.sound}`, L.hid.sound === "나쁨" ? "bad" : L.hid.sound === "좋음" ? "good" : ""] : ["방음 ?", "q"],
    sh("access24") ? [L.hid.access24 ? "24시간 출입" : "심야 출입 불가", L.hid.access24 ? "good" : "bad"] : ["24시간 출입 ?", "q"],
    sh("ondolOk") ? [L.hid.ondolOk ? "온돌 시공 가능" : "온돌 불가", L.hid.ondolOk ? "good" : ""] : ["온돌 가능 ?", "q"],
    sh("landlord") ? [`건물주 ${L.hid.landlord}`, L.hid.landlord === "싫어함" ? "bad" : L.hid.landlord === "환영" ? "good" : ""] : ["건물주 ?", "q"],
    sh("comp") ? [`경쟁 ${L.hid.comp}곳`, L.hid.comp >= 6 ? "bad" : L.hid.comp <= 2 ? "good" : ""] : ["경쟁 ?", "q"],
  ];
  const sp = ([t, c]) => `<span class="${c || ""}">${esc(t)}</span>`;
  parts.splice(0, 3);  
  if (compact) { const hot = parts.filter(([, c]) => c === "bad" || c === "q"), rest = parts.filter(([, c]) => c !== "bad" && c !== "q"); return `${hot.length ? `<div class="attrs">${hot.map(sp).join("")}</div>` : ""}${rest.length ? more(`매물 정보 ${rest.length}개`, `<div class="attrs">${rest.map(sp).join("")}</div>`) : ""}${undT}`; }  
  return `<div class="attrs">${parts.map(sp).join("")}</div>${undT}`;
}
function pgPR() {
  const pr = S.pr, f = ui.prFlow;
  if (f?.step === "district") return prDistrict();
  if (f?.step === "list") return prList(f.dk);
  if (f?.step === "contract") return prContract(f);
  if (f?.step === "decor") return prDecor(f);
  const open = pr.rooms.filter((r) => r.status === "open");
  const last = pr.profitHist.at(-1) || 0;
  const avgR = open.length ? open.reduce((a, r) => a + r.rating, 0) / open.length : 0;
  const need = PR.totalNeed(S), have = pr.rooms.reduce((a, r) => a + (r.status === "open" ? Math.min(r.ap, PR.needAp(S, r)) : 0), 0);
  const lv = D.PR_LEVELS[pr.lv - 1];
   
  const pickSel = () => pr.rooms.find((x) => x.id === ui.prSel) || pr.rooms[0];
  let sel = pickSel(); ui.prSel = sel ? sel.id : null;
  const scene = tycoonScene(S, "pr", { sel: ui.prSel, onSel: (id) => { if (ui.prSel === id) return; ui.prSel = id; render(); }, onDeco: (rm) => DK.openDecoView(dctx(), "pr", rm) });
  if (!pr.rooms.includes(sel)) { sel = pickSel(); ui.prSel = sel ? sel.id : null; }  
  const tabs = pr.rooms.length ? `<div class="prtabs" role="tablist" aria-label="지점">${pr.rooms.map((x) => `<button type="button" role="tab" class="${x === sel ? "on" : ""}" aria-selected="${x === sel}" data-prsel="${esc(x.id)}">${esc(String(x.name || "").split(" ")[0] || x.id)}</button>`).join("")}</div>` : "";
  const G = PR.stageOf(S), NX = PR.STG_ON ? PR.stageNext(S) : null, nwT = (k) => (pr.stg?.nw?.[k] ? ` <span class="tag gold prx-new" data-prnew="${k}">새로</span>` : "");  
  const lackR = open.filter((r) => r.ap < PR.needAp(S, r)), allAp = lackR.reduce((a, r) => a + Math.ceil(PR.needAp(S, r) - r.ap), 0);  
  const allBtn = PR.STG_ON && G >= 3 && open.length >= 2 ? `<div class="row" style="margin-top:8px"><span class="small ${lackR.length ? "bad" : "muted"}">${lackR.length ? `관리 모자란 곳 ${lackR.length}곳` : "이번 달 관리 다 채움"}${nwT("all")}</span><span class="grow"></span><button class="btn sm ${lackR.length ? "gold" : ""}" data-prmanall ${lackR.length ? "" : "disabled"}>모두 관리 ⚡${allAp}</button></div>` : "";
  const nxT = NX?.next ? `<div class="tiny muted" style="margin-top:8px">다음 단계 「${esc(NX.next.name)}」까지: ${NX.next.items.map((x) => `${x.n} <b class="${x.now >= x.need ? "good" : ""}">${x.now}</b>/${x.need}${x.u || ""}`).join(" · ")}</div>` : "";
  return `${scene}${boardHead("pr")}<div class="card" data-aim="pr-top"><h3>파티룸 <small>Lv${pr.lv} 「${lv.n}」${PR.STG_ON ? ` · ${G}단계` : ""}</small></h3>${pr.rooms.length ? `<div class="kv">
    <div><div class="k">지난달 순이익</div><div class="v ${last >= 0 ? "good" : "bad"}">${last >= 0 ? "+" : ""}${won(last)}</div></div>
    <div><div class="k">평균 별점</div><div class="v gold">${avgR ? "★ " + avgR.toFixed(2) : "-"}</div></div>
    <div><div class="k">지점</div><div class="v">${pr.rooms.length}곳</div></div></div>
    ${more(`관리 행동력 ${r1(have)}/${r1(need)} · 노하우 ${Math.round(pr.know || 0)} · 지표 더 보기`, `<div class="kv">
    <div><div class="k">관리 행동력</div><div class="v ${have < need ? "bad" : ""}">${r1(have)}/${r1(need)}</div></div>
    <div><div class="k">운영 노하우</div><div class="v">${Math.round(pr.know || 0)}</div></div>${E.GU.count(S, "pr") ? `<div><div class="k">사정을 알아본 손님</div><div class="v">${E.GU.count(S, "pr")}팀</div></div>` : ""}
    <div><div class="k">규모의 경제</div><div class="v">×${D.scaleF(pr.rooms.length || 1)}</div></div>
    <div${PR.bundle(S).n >= 2 ? ' style="grid-column:span 2"' : ""}><div class="k">묶음 효과</div><div class="v ${PR.bundle(S).n >= 2 ? "good" : "muted"}">${PR.bundle(S).n >= 2 ? `예약 +${Math.round(PR.bundle(S).occ * 100)}% · 관리비 −${Math.round(PR.bundle(S).cost * 100)}%` : "2곳부터"}</div></div>
    <div><div class="k">물가</div><div class="v">×${(S.pi || 1).toFixed(2)}</div></div>
    ${pr.sold ? `<div><div class="k">매각 ${pr.sold}곳</div><div class="v good">${won(pr.soldSum)}</div></div>` : ""}</div>`)}` : ""}
    ${pr.listings.length ? `<div style="margin-top:8px"><button class="btn sm" data-prflow="list:${pr.listings[0].dk}">보던 매물 ${pr.listings.length}개 보기</button></div>` : ""}${allBtn}${pr.rooms.length ? nxT : ""}</div>
  ${(() => { if (G < 2) { if (MKT.on()) { const r2 = pr.rooms.length ? SP.prRulesS1(spc()) : ""; return r2 ? fold("pr-ops", `<span class="tjx-s1"><b>운영 규칙</b></span>`, `<div class="tjx-ops">${r2}</div>`, false, "tjx-opsbox") : ""; } const rl = pr.rooms.length ? SP.prRulesS1(spc()) : "";   return pr.rooms.length ? fold("pr-ops", `<span class="tjx-s1"><b>${rl ? "마케팅비 · 운영 규칙" : "마케팅비"}</b><span class="tiny muted">지점마다 월</span></span>`, `<div class="tjx-ops">${adCard("pr")}${rl}</div>`, false, "tjx-opsbox") : ""; }   const pn = SP.prPanels(spc()); return pr.rooms.length ? fold("pr-ops", `<span class="tjx-s1"><b>운영 설정</b>${nwT("ops") || nwT("scale")}<span class="tiny muted">가격표·후기${G >= 3 ? "·규모" : ""}</span></span><span class="tjx-s2">${SP.prOpsSum(spc())}</span>`, `<div class="tjx-ops">${MKT.on() ? "" : adCard("pr")}${pn || peakCard()}${G >= 3 ? scalePanel() : ""}</div>`, false, "tjx-opsbox") : ""; })()}
  ${GOAL.s2Card(S, "pr", esc)  }${tabs}${sel ? roomCard(sel) : ""}${open.length ? MKU.card({ ...mkCtx(), nw: nwT("mk") }, sel?.status === "open" ? sel : open[0]) : ""}
  ${LTU.again({ S, won })}<button class="card" style="border-style:dashed;text-align:center;padding:18px" data-prflow="district"><b class="gold" style="font-size:18px">+ ${pr.rooms.length ? "새 지점 열기" : "첫 파티룸 열기"}</b>${pr.rooms.length ? "" : `<div class="muted small">상권 고르기 → 매물 보기(행동 1) → 숨은 정보 확인 → 계약</div>`}</button>
  ${pr.rooms.length ? "" : more("컨셉·입지 안내 자세히", prGuide(), "card")}
  ${knowPanel(PR.STG_ON ? (pr.rooms.length ? G : 0) : 9, nwT("know"))}`;
}
 
 
function csAgencyCard(cs) {
  if (!cs.open && !cs.agency) return "";
  const A = CS.CS_AGENCY, cur = cs.agency, need = CS.agNeed(S), gc = (g) => (g === "S" ? "gold" : g === "A" ? "good" : g === "C" ? "bad" : "");
  return `<div class="card"><h3>마케팅 대행 <small>SEO · 블로그·인별 주 ${A.per}회 ${D.CSDESK_ON ? (need ? "· 브랜드 단계부터 꼭 필요" : "· 지금은 없어도 돼요") : need ? "· 표준 가격부터 꼭 필요" : "· 저가일 땐 없어도 돼요"}</small></h3>
  ${!cur && need ? `<div class="small bad">${D.CSDESK_ON ? "대행이 없어 문의가 반쯤 줄고 있어요." : "대행이 없어 표준 가격 문의가 반쯤 줄고 있어요."}</div>` : ""}
  <div class="a6ag">${Object.entries(A.list).map(([k, a]) => `<button class="${cur === k ? "on" : ""}" data-csag="${k}"><b>${esc(a.n)}</b><span>월 ${won(Math.round(a.fee * SYN.pi(S)))} · 취업 <i class="${gc(cur === k ? CS.agGrade(S, "newgrad") : a.job)}">${cur === k ? CS.agGrade(S, "newgrad") : a.job}</i> · 이직 <i class="${gc(a.move)}">${a.move}</i></span><small>${esc(a.d)}</small></button>`).join("")}</div>
  ${cur ? `<button class="btn sm" style="margin-top:6px" data-csag="">대행 해지</button>` : ""}
  <div class="tiny muted" style="margin-top:6px">등급은 그 분야 문의에 곱해요: S +25% · A +12% · B 그대로 · C −15%. 취업 등급은 신입 자소서·면접·공기업, 이직 등급은 경력 이직.</div></div>`;
}
function adCard(job) {
  const lv = (job === "pr" ? S.pr.ad : S.ab.ad) ?? 2, n = job === "pr" ? S.pr.rooms.length : S.ab.units.length, pi = SYN.pi(S), unit = job === "pr" ? "지점" : "숙소";
  return `<div class="card"><h3>마케팅비 <small>${unit}마다 월 · 지금 ${won(Math.round(D.PR_AD[lv].fee * pi) * n)}</small></h3><div class="row wrap" style="gap:6px">${D.PR_AD.map((a, i) => `<button class="btn sm ${i === lv ? "gold" : ""}" data-ad="${job}:${i}">${esc(a.n)} ${a.fee ? won(Math.round(a.fee * pi)) : "0"}</button>`).join("")}</div><div class="tiny muted" style="margin-top:6px">${esc(D.PR_AD[lv].d)} · 손님 ${D.PR_AD[lv].occ === 1 ? "기준" : `${D.PR_AD[lv].occ > 1 ? "+" : "−"}${Math.abs(Math.round((D.PR_AD[lv].occ - 1) * 100))}%`}${lv === 0 ? ` (그달 홍보를 하면 −${Math.round((1 - D.PR_AD_SELF) * 100)}%)` : ""}</div></div>`;
}
function peakCard() {
  const pr = S.pr, p = PR.peakSel(S), pAuto = S.pr.peak == null, mx = Math.max(...D.PR_SEASON.map((x) => x.we * 24 + x.wk * 22));
  return `<div class="card"><h3>성수기 가격 <small>12월 극성수기 · 1·7·8·11월 성수기</small></h3>
    <div class="season">${D.PR_SEASON.map((x, i) => `<i class="${i + 1 === S.cal ? "now" : ""} ${PR.isPeak(i + 1) ? "pk" : ""}" style="height:${Math.round((x.we * 24 + x.wk * 22) / mx * 100)}%"></i>`).join("")}</div><div class="season-l">${D.PR_SEASON.map((_, i) => `<span>${i + 1}</span>`).join("")}</div>
    <div class="tiny ${pAuto ? "gold" : "muted"}" style="margin-top:8px">${pAuto ? "지금: 동네 시세를 따라가요 (12월 +50% · 1·7·8·11월 +20% · 2월 +10%)" : `지금: 직접 고름 (12월 ${p === 1 ? "그대로" : `+${Math.round((p - 1) * 100)}%`} · 1·7·8·11월 +${Math.round((p - 1) * 50)}% · 2월 +10%)`}</div>
    <div class="seg" style="margin-top:4px">${D.PR_PEAK.map((v) => `<button class="${!pAuto && p === v ? "on" : ""}" data-peak="${v}">${v === 1 ? "그대로" : `+${Math.round((v - 1) * 100)}%`}</button>`).join("")}</div>
    ${more("성수기 가격 자세히", `<div class="tiny muted">12월엔 평일·주말 모두 값이 올라 동네가 평소의 1.5~2배를 받아요. 비싸도 손님이 오니 이때 가격을 올리는 게 핵심이에요(안 고르면 +50%). 2배까지는 거의 그대로 차요. 1·7·8·11월에는 동네가 20%쯤, 2월에는 10%쯤 올려 받아요. 안 고르면 내 가격도 동네를 따라가고, 고르면 1·7·8·11월에 고른 인상폭의 절반이 붙어요. 나머지 달은 지점별 기본 가격 그대로예요.${pr.rooms[0] ? ` 예) ${esc(pr.rooms[0].name)} 12월 1건 ${Math.round(pr.rooms[0].price * p)}만` : ""}</div>`)}</div>`;
}
function prDecor(f) {
  const rm = S.pr.rooms.find((x) => x.id === f.id); if (!rm) { ui.prFlow = null; return pgPR(); }
  const want = D.DECOR_WANT[rm.concept] || {}, TAG = { photo: "사진발", cozy: "아늑", party: "파티", game: "게임", work: "업무·강의", kids: "아이" };
  const fit = Math.round(PR.decorFit(rm.concept, f.picks) * 100), cost = PR.decorCost(S, rm, f.picks), sc = rm.size / 22 * (S.pi || 1) * D.scaleF(S.pr.rooms.length);
  const others = S.pr.rooms.filter((x) => x !== rm);
  const ds = DF.score(S, rm), how = rm.decoS == null ? "안 꾸밈" : rm.decoAuto ? "알아서 꾸밈" : "직접 꾸밈";  
  const tabs = PR.STG_ON ? `<div class="seg" style="margin:6px 0"><button class="on">컨셉 소품 <span class="tiny">궁합 ${fit}%</span></button><button data-deco="pr:${rm.id}">방 꾸미기 <span class="tiny">감성 ${ds} · ${how}</span></button></div><div class="tiny muted">컨셉 소품은 이 컨셉 손님이 찾는 물건 다섯 칸(사진·예약), 방 꾸미기는 가구를 직접 놓는 감성 점수(별점)예요.</div>` : "";
  return `<div class="row"><button class="btn sm" data-prflow="">‹ 파티룸</button><b>꾸미기 · ${esc(rm.name)}</b></div>
  ${tabs}
  ${others.length ? `<div class="row wrap">${others.map((x) => `<button class="btn sm" data-decor="${x.id}">${esc(x.name)}</button>`).join("")}</div>` : ""}
  <div class="card"><div class="small">컨셉 <b class="gold">${esc(D.CONCEPTS[rm.concept].n)}</b> · 손님이 원하는 것: ${Object.entries(want).sort((a, b) => b[1] - a[1]).map(([k]) => `<span class="tag">${TAG[k]}</span>`).join("")}</div>
    <div class="droom">${Object.entries(D.DECOR).map(([k, sl]) => { const i = f.picks[k]; const o = i !== undefined ? sl.opts[i] : null; const hit = o && o.tags.some((tg) => want[tg]); return `<div class="${!o ? "empty" : hit ? "hit" : "miss"}"><span class="e">${sl.ic}</span><span>${o ? esc(o.n) : `${sl.n} 비어 있음`}</span></div>`; }).join("")}</div>
    <div class="row small"><span>컨셉 궁합 <b class="${fit >= 80 ? "good" : fit < 50 ? "bad" : "gold"}">${fit}%</b></span><span class="grow">${meter(fit, 100, fit >= 80 ? "var(--green)" : "var(--gold)")}</span><span>비용 <b>${won(cost)}</b></span></div>
    <div class="tiny muted">궁합이 높을수록 별점이 오르고 손님이 인별에 더 올려요. 감각이 높으면 같은 물건도 더 예쁘게 놓아요. 세 칸 넘게 비어 있으면 사진에서 걸러져 예약이 줄어요.</div></div>
  ${Object.entries(D.DECOR).map(([k, sl]) => `<div class="sec">${sl.ic} ${sl.n}</div><div class="pick">${sl.opts.map((o, i) => { const hit = o.tags.filter((tg) => want[tg]); return `<button class="${f.picks[k] === i ? "on" : ""}" data-dpick="${k}:${i}"><b>${esc(o.n)}</b><span class="tiny muted">${won(Math.round(o.c * sc))}${rm.decor?.[k] === i ? " · 지금 것" : ""}</span><span class="tiny ${hit.length ? "good" : "muted"}">${o.tags.map((tg) => TAG[tg]).join("·") || "-"}</span></button>`; }).join("")}</div>`).join("")}
  <button class="btn gold" style="width:100%;margin-top:10px;padding:12px" data-decorgo>이대로 꾸미기 · ${won(cost)} · ⚡1</button>`;
}
function knowPanel(G = 9, nw = "") {  
  const pr = S.pr;
  if (G === 0) return `<div class="card"><h3>파티룸 사장 모임 <small>먼저 해 본 사람에게 듣기</small></h3><div class="acts" style="padding:6px 0 0">${actRows(["pr_meetup"])}</div></div>`;
  if (G < 4) return `<div class="card"><h3>노하우·교육 <small>노하우 ${Math.round(pr.know || 0)}/100</small></h3>${meter(pr.know || 0, 100, "var(--gold)")}<div class="tiny muted" style="margin-top:4px">노하우가 쌓이면 별점이 오르고 운영비·관리 행동력이 줄어요. 40까지는 운영하면서 저절로 올라요.</div>
    <div class="acts" style="padding:6px 0 0">${actRows(["pr_meetup", "pr_course", "pr_review", G >= 2 && SYN.on(S, "club") ? ["pr_club", undefined, `모임 대관 행사 · ${D.CLUB_HOBBY[S.hb.joined.find((h) => D.CLUB_HOBBY[h])]}`] : null])}</div></div>`;
  return `<div class="card"><h3>노하우·교육·엑시트${nw} <small>노하우 ${Math.round(pr.know || 0)}/100</small></h3>${meter(pr.know || 0, 100, "var(--gold)")}
    ${more("노하우·엑시트 자세히", `<div class="tiny muted">노하우가 쌓이면 별점이 오르고(최대 +0.25), 운영비가 줄고(최대 −20%), 관리 행동력도 줄어요. 운영하면서 40까지 저절로 오르고, 그 위는 사장 모임과 교육으로 올려요.</div><div class="tiny muted" style="margin-top:6px">장사가 잘되는 지점(별점 4.4·8개월 이상)에는 <b class="gold">권리금 제안</b>이 와요. 지점 4곳 이상에 매니저를 두면 공간 운영사가 <b class="gold">전부 인수</b>하겠다고 찾아오기도 해요. 그게 파티룸 엑시트예요.</div>`)}
    <div class="acts" style="padding:6px 0 0">${actRows(["pr_meetup", "pr_course", "pr_review", "bg_prcon", "bg_brand", SYN.on(S, "club") ? ["pr_club", undefined, `모임 대관 행사 · ${D.CLUB_HOBBY[S.hb.joined.find((h) => D.CLUB_HOBBY[h])]}`] : null, "pr_teach"])}${S.big.fran ? `<div class="tiny good">가맹점 ${S.big.fran.n}곳 · 로열티 월 ${won(S.big.fran.n * 90 * (S.pi || 1))}</div>` : ""}</div></div>`;
}
function prGuide() { return `<div class="card"><h3>컨셉은 매물 크기·층에 따라</h3><div class="small muted">${Object.values(D.CONCEPTS).map((c) => `<span class="tag">${esc(c.n)}</span>`).join(" ")}<br>홈파티는 30평 이하, 강의·세미나룸은 20평 이상, B2B 교육장은 28평 이상에 주차, 초대형은 40평 이상이에요. 2층 이상에서 엘리베이터가 없으면 키즈·교육장은 못 해요.</div></div>${prRentGuide()}<div class="card"><h3>입지가 전부예요</h3><div class="small muted">파티룸이 망하는 이유 1위는 무리한 입지와 비용 구조예요. 매물마다 <b class="gold">방음·24시간 출입·건물주·경쟁·온돌</b>이 숨어 있어요. 임장, 건물주 미팅, 앱 조사로 확인해 보세요. 확인하지 않고 계약하면 운영하다가 민원이나 계약 해지로 드러나요.</div></div>`; }
 
function prRentGuide() {
  const N = PR.rentNorm(S);
  return `<div class="card"><h3>월세는 평당 ${r1(N.lo)}만~${r1(N.hi)}만 원</h3><div class="small muted">매물은 2~5층과 지하만 나와요(1층은 월세만 비싸고 파티룸에 안 맞아요). ${N.capSize}평까지는 월세 ${won(Math.round(N.min))}~${won(Math.round(N.cap))} 안에서 잡아요. <b class="gold">첫 매물이 이 규칙 밖이면 계약하지 않아요.</b><br>17평이면 20명, 30평이면 40~50명, 50평이 넘으면 80명까지 받아요. 큰 방은 평소에 대형 단체가 드문드문 오고 12월에 몰려요. 작은 방은 평소 예약이 꾸준해요.</div></div>`;
}
function prRuleTag(L) {
  const R0 = PR.rentRule(S, L);
  return R0 ? `<span class="tag red">규칙 밖</span> <span class="tiny bad">${esc(R0.why)}</span>` : `<span class="tag green">규칙 안</span>`;
}
function roomCard(rm) {
  if (rm.lite) return LTU.card({ S, esc, won, r1, pageRow: (x) => MKU.pageRow(mkCtx(), x) }, rm);  
  const c = D.CONCEPTS[rm.concept], d = D.DISTRICTS[rm.dk], need = PR.needAp(S, rm), L = rm.last;
  const st = rm.status === "setup" ? `<span class="tag gold">${rm.self ? `셀프 공사 ${rm.self}번 남음` : "공사 중 · 다음 달 오픈"}</span>` : `<span class="tag green">영업 중 ${rm.months}개월</span>`;
   
  const pk = PR.isPeak(S.cal), lowAp = rm.status === "open" && rm.ap < need, unS = Math.round(rm.unrep || 0);
  const sum = `<span class="tjx-s1"><b>${esc(rm.name)}</b>${rm.status === "setup" ? `<span class="tag gold">${rm.self ? "셀프 공사 중" : "공사 중"}</span>` : `<span class="tag ${pk ? "gold" : ""}">${S.cal === 12 ? "12월 극성수기" : pk ? "성수기" : "비수기"}</span>`}${rm.notice ? `<span class="tag red">계약 해지 ${rm.notice - S.t}개월</span>` : ""}</span><span class="tjx-s2">${L ? `지난달 예약 <b>${L.bookings}건</b> · <span class="gold">★${rm.rating.toFixed(2)}</span> · <b class="${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</b>` : rm.status === "open" ? "첫 달 · 다음 정산부터 예약이 잡혀요" : "오픈 준비 중"}${lowAp ? ` · <b class="bad">관리 ${r1(rm.ap)}/${r1(need)}</b>` : ""}${unS > D.PR_REVIEW.unrep.max ? ` · <b class="bad">밀린 답글 ${unS}</b>` : ""}</span>`;
  return fold("pr-" + rm.id, sum, `<div class="art" style="background-image:linear-gradient(180deg,transparent,#0008),url(img/${rm.concept === "party" || rm.concept === "work" ? "diorama" : "bg_partyroom"}.webp)"><div class="st">${st}${rm.notice ? ` <span class="tag red">계약 해지 ${rm.notice - S.t}개월</span>` : ""}</div></div>
    <div class="body"><div class="row"><div class="grow"><div class="nm">${esc(rm.name)}</div><div class="muted small">${esc(c.n)} · ${D.INTERIORS[rm.interior].n} 인테리어${rm.ondol ? " · 온돌" : ""}</div></div>${rm.status === "open" ? `<div style="text-align:right"><div class="gold" style="font-weight:900">★ ${rm.rating.toFixed(2)}</div><div class="tiny muted">리뷰 ${rm.reviews}</div></div>` : ""}</div>
    ${L ? `<div class="kv"><div><div class="k">가동률</div><div class="v">${Math.round(L.occ * 100)}%</div></div><div><div class="k">예약${L.split ? ` <span class="tiny muted">대형 ${L.big}</span>` : ""}</div><div class="v">${L.bookings}건</div></div><div><div class="k">지난달 순익</div><div class="v ${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</div></div></div>` : ""}
    ${rm.status === "open" ? `<div class="row small"><span>입소문 ${Math.round(rm.buzz || 0)}</span><span class="grow">${meter(rm.buzz || 0, 100, "var(--pink)")}</span>${L?.ig != null ? `<span class="tiny muted">지난달 인별 ${L.ig} · 블로그 ${L.bl}</span>` : ""}</div>` : ""}
    <div class="tiny muted">주 고객: ${(c.seg || []).map(esc).join(", ")}</div>
    <div class="small">주변 경쟁 <b>${PR.mkt(S, rm.dk).comp}곳</b> · 시세 1건 ${Math.round(PR.refPrice(S, rm))}만 <span class="muted">(내 가격 ${rm.price}만)</span></div>
    ${PR.STG_ON ? (() => { const fp = Math.round(PR.decorFit(rm.concept, rm.decor) * 100), ds = DF.score(S, rm);   return `<div class="row small"><span>꾸미기 · 컨셉 궁합 <b class="${fp >= 80 ? "good" : fp < 50 ? "bad" : "gold"}">${fp}%</b> · 감성 <b class="${ds >= 75 ? "good" : ds < DF.DECO.pivot ? "bad" : "gold"}">${ds}</b></span><span class="grow"></span><button class="btn sm gold" data-decor="${rm.id}" style="white-space:nowrap">꾸미기</button></div>${PR.decorFilled(rm.decor) < 3 ? `<div class="tiny bad">소품 칸이 비어 사진에서 걸러져요(예약이 줄어요)</div>` : ""}`; })() : `<div class="row small"><span>컨셉 궁합 <b class="${PR.decorFit(rm.concept, rm.decor) >= 0.8 ? "good" : PR.decorFit(rm.concept, rm.decor) < 0.5 ? "bad" : "gold"}">${Math.round(PR.decorFit(rm.concept, rm.decor) * 100)}%</b></span><span class="grow"></span><button class="btn sm" data-decor="${rm.id}" style="white-space:nowrap">컨셉 소품</button></div>${PR.decorFilled(rm.decor) < 3 ? `<div class="tiny bad">소품 칸이 비어 사진에서 걸러져요(예약이 줄어요)</div>` : ""}
    ${DK.decoRow(dctx(), "pr", rm)}`}
    ${attrs(rm, false, true)}
    ${rm.status === "open" ? (() => { const RK = D.PR_REVIEW, top = (rm.reviews || 0) >= RK.top.n && rm.rating >= RK.top.star, un = Math.round(rm.unrep || 0); return `<div class="row small"><span>후기 <b>${rm.reviews}</b>/${RK.top.n}${top ? ' <span class="tag gold">상위 노출</span>' : ""} · <span class="${un > RK.unrep.max ? "bad" : "muted"}">답글 ${un}${un > RK.unrep.max ? " · 별점 깎이는 중" : ""}</span></span><span class="grow"></span><button class="btn sm" data-act="pr_reply" data-arg="${rm.id}" ${un >= 1 ? "" : "disabled"}>답글 ⚡1</button></div>`; })() : ""}
    <div class="tiny muted">${rm.size}평 · ${rm.floor === -1 ? "지하" : rm.floor + "층"} · 최대 <b>${PR.pplOf(rm.size)}명</b>${PR.capOf(rm.size) > 15 ? ` · 대형 단체 1건 ${rm.price}만 / 작은 모임 1건 ${Math.round(PR.smallPrice(S, rm))}만${PR.capOf(rm.size) >= 40 ? " · 대형 단체는 평소 드문드문, 12월에 몰려요" : ""}` : " · 작은 방은 평소 예약이 꾸준해요"}</div>
    <div class="row wrap"><span class="small">월세 ${won(rm.rent)} <span class="muted">(평당 ${r1(rm.rent / (rm.size || 20))}만)</span></span><span class="grow"></span><span class="small muted">${PR.capOf(rm.size) > 15 ? "대형 단체 1건" : "예약 1건"}</span><div class="stepper"><button data-price="${rm.id}:-1">−</button><b>${rm.price}만</b><button data-price="${rm.id}:1">+</button></div></div>
    ${rm.status === "open" ? `<div class="row"><span class="small">이번 달 관리 <b class="${rm.ap < need ? "bad" : "good"}">${r1(rm.ap)}/${r1(need)}</b></span><span class="grow"></span><button class="btn sm" data-act="pr_manage" data-arg="${rm.id}">관리 ⚡${Math.max(1, Math.ceil(PR.needAp(S, rm) - rm.ap))}</button><button class="btn sm" data-act="pr_promo" data-arg="${rm.id}">${MKT.on() ? "사진 다시 찍기" : "홍보 사진"} ⚡1</button></div>${MKU.pageRow(mkCtx(), rm)}` : rm.self ? `<button class="btn sm" data-act="pr_setup" data-arg="${rm.id}">셀프 공사 ⚡1</button>` : ""}
    ${rm.status === "open" && D.BIZ2_ON ? BZ2U.card(jctx(), "pr", rm)   : rm.status === "open" ? (() => { const I = PR.moveInfo(S, rm);   return `<div class="row wrap small"><span class="${I.bad || I.due ? "bad" : "muted"}">이 자리 ${rm.months < 12 ? `<b>${rm.months + 1}개월 차</b>` : `<b>${I.y}년 차</b> · ${esc(I.txt)}`}${I.stale ? ` · 식상함 예약 −${I.stale}%` : ""}${I.due ? " · 옮길 때가 됐어요" : ""}</span><span class="grow"></span>${I.why ? `<span class="bad">양도 안 됨: ${esc(I.why)} · 폐업하면 보증금−원상복구 <b>${won(I.total)}</b>뿐이에요</span><button class="btn sm" data-close-room="${rm.id}">폐업</button>` : `<span>지금 넘기면 약 <b>${won(I.total)}</b> <span class="muted">(보증금 ${won(I.dep)} + 권리금 ${won(I.key)})</span></span><button class="btn sm" data-close-room="${rm.id}">양도</button>`}</div>`; })() : ""}
    ${rm.status === "open" && D.BIZ2_ON ? "" : more(rm.status === "open" ? "컨셉 바꾸기" : "컨셉 바꾸기·양도", `<div class="row"><select data-concept="${rm.id}" class="btn sm">${Object.entries(D.CONCEPTS).map(([k, v]) => `<option value="${k}" ${k === rm.concept ? "selected" : ""}>${v.n}${k === rm.concept ? "" : " (변경 공사)"}</option>`).join("")}</select><span class="grow"></span>${rm.status === "open" ? "" : `<button class="btn sm danger" data-close-room="${rm.id}">양도(${won(PR.resale(S, rm))})</button>`}</div>`)}</div>`  , true  , "room", lowAp ? `<button class="btn sm" data-act="pr_manage" data-arg="${rm.id}">관리 ⚡${Math.max(1, Math.ceil(PR.needAp(S, rm) - rm.ap))}</button>` : "");
}
function scalePanel() {
  const pr = S.pr, n = pr.rooms.length, sys = pr.sys;
  const cl = D.SCALE.cleanCost(n, 1), cln = D.SCALE.cleanCost(n + 1, 1);
  const rows = Object.entries(D.SCALE.systems).map(([k, v]) => {
    const on = k === "smartlock" ? `${sys.smartlock.length}/${n}곳` : k === "bulk" ? (n >= 2 ? "적용 중" : "")   : sys[k] ? "사용 중" : "";
    const can = n >= v.need;
    return `<div class="row" style="background:var(--panel2);border-radius:10px;padding:8px 10px"><div class="grow"><b class="small">${v.n}</b> ${on ? `<span class="tag green">${on}</span>` : ""}<div class="tiny muted">${esc(v.desc)}</div></div>${k === "bulk" ? "" : `<button class="btn sm" data-sys="${k}" ${can ? "" : "disabled"}>${!can ? `${v.need}곳부터` : k === "smartlock" ? "설치" : sys[k] ? "중단" : "시작"}</button>`}</div>`;
  }).join("");
  return `<div class="card"><h3>규모의 경제 <small>지점이 늘수록 단가가 내려간다</small></h3>
    <div class="kv" style="margin-bottom:4px"><div><div class="k">청소 회당</div><div class="v">${r1(cl * (S.pi || 1))}만</div></div><div><div class="k">비품 회당</div><div class="v">${r1(D.SCALE.supply(n) * (S.pi || 1))}만</div></div></div>
    <div class="tiny muted" style="margin-bottom:8px">지점을 하나 더 열면 청소 회당 ${r1(cln * (S.pi || 1))}만(업체 계약 시) · 같은 상권 지점은 넘친 예약을 곳마다 +6% 나눠 받아요</div>
    ${more("규모의 경제 자세히", `<div class="tiny muted">단가 배율: 1호점 ×1 → 2호점 ×0.9 → 3호점 ×0.8 → 4호점부터 ×0.72(최대). 대신 물가가 해마다 2.5%씩 올라서 나중에 여는 지점은 월세·공사비가 더 비싸요.</div><div class="tiny muted" style="margin-top:6px">청소 조력자(인연)를 두면 계약보다 30% 싸고 관리 행동력도 준다. 매니저를 두면 파티룸 수익이 '일 안 해도 들어오는 돈'으로 잡혀 파이어 계산에 들어간다.</div>`)}
    <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">${rows}</div></div>`;
}
function prDistrict() {
  const sel = ui.prFlow.dk;
  return `<div class="row"><button class="btn sm" data-prflow="">‹ 파티룸</button><b>상권 고르기</b></div>
  <div class="dist">${Object.entries(D.DISTRICTS).map(([k, d]) => `<button class="${sel === k ? "on" : ""}" data-dk="${k}"><b>${d.n}</b><span>${esc(d.tip)}</span><span>평당 월세 ${r1(d.rate[0] * PR.rentNorm(S).lo / D.PR_RENT.per[0])}~${r1(d.rate[1] * PR.rentNorm(S).lo / D.PR_RENT.per[0])}만 · 주로 ${d.size[0]}~${d.size[1]}평(최대 ${PR.pplOf(d.size[0])}~${PR.pplOf(d.size[1])}명) · 권리금 ${d.key[0]}~${d.key[1]}만</span><span>경쟁 ${PR.mkt(S, k).comp}곳 · 시세 1건 ${Math.round(PR.mkt(S, k).price)}만</span><span>평일 ${"●".repeat(Math.round(d.wk * 5))} 주말 ${"●".repeat(Math.round(d.we * 5))}</span></button>`).join("")}</div>
  ${sel ? actRow("pr_search", sel, `${D.DISTRICTS[sel].n} 매물 보기 (부동산)`) : `<button class="actrow" data-act="pr_search" data-why="위에서 상권부터 골라요" style="opacity:.5"><div class="ic">${ic(ACT_IC.pr_search)}</div><div class="grow"><div class="t">상권을 먼저 고르세요</div><div class="d">${esc(D.ACTIONS.pr_search.desc)}</div></div><span class="ap">⚡${D.ACTIONS.pr_search.ap}</span></button>`  }`;
}
function prList(dk) {
  const ls = S.pr.listings.filter((l) => l.dk === dk);
  const other = [...new Set(S.pr.listings.map((l) => l.dk))].filter((k) => k !== dk);
  return `<div class="row"><button class="btn sm" data-prflow="">‹ 파티룸</button><b>${D.DISTRICTS[dk].n} 매물 ${ls.length}개</b><span class="grow"></span><button class="btn sm" data-prflow="district">상권 바꾸기</button></div>
  ${other.length ? `<div class="row wrap">${other.map((k) => `<button class="btn sm" data-prflow="list:${k}">${D.DISTRICTS[k].n} 매물</button>`).join("")}</div>` : ""}
  ${ls.length ? "" : `<div class="card muted">매물이 없다. 부동산에서 다시 보자.</div>${actRow("pr_search", dk)}`}
  ${ls.map((L) => `<div class="room"><div class="body"><div class="row"><div class="grow"><div class="nm">${esc(D.DISTRICTS[L.dk].n)} ${L.size}평 ${L.floor === -1 ? "지하" : L.floor + "층"}${L.by ? ` <span class="tag green">${esc(E.CHAR[L.by].name)} 건물</span>` : ""}${L.bad ? ` <span class="tag">사장님이 먼저 보여 준 물건</span>` : L.want ? ` <span class="tag green">말해 둔 조건</span>` : ""}</div><div class="small">보증금 ${won(L.dep)} · 월세 <b>${won(L.rent)}</b>(평당 ${r1(L.rent / L.size)}만) · 권리금 ${won(L.key)}</div><div class="tiny">최대 <b>${PR.pplOf(L.size)}명</b> · ${prRuleTag(L)}</div>${L.cond ? `<div class="tiny"><span class="tag ${L.cond === "turnkey" ? "gold" : ""}">${D.PR_COND[L.cond].n}</span> <span class="muted">${esc(D.PR_COND[L.cond].desc)}</span></div>` : ""}${L.far ? `<div class="tiny muted">집에서 멀어 관리 행동력 +${L.far * 0.5}</div>` : ""}</div></div>
    ${attrs(L)}
    <div class="row wrap">${L.seen.visit ? "" : `<button class="btn sm" data-act="pr_visit" data-arg="${L.id}">임장 ⚡1</button>`}${L.seen.meet ? "" : `<button class="btn sm" data-act="pr_landlord" data-arg="${L.id}">건물주 미팅 ⚡1</button>`}${L.seen.app ? "" : `<button class="btn sm" data-act="pr_appcheck" data-arg="${L.id}">앱으로 상권 조사 ⚡1</button>`}<span class="grow"></span><button class="btn sm gold" data-prflow="contract:${L.id}">계약 검토</button></div></div></div>`).join("")}`;
}
function prContract(f) {
  const L = S.pr.listings.find((x) => x.id === f.id); if (!L) { ui.prFlow = null; return pgPR(); }
  const d = D.DISTRICTS[L.dk];
  f.concept = f.concept || Object.entries(d.fit).sort((a, b) => b[1] - a[1])[0][0]; f.interior = f.interior ?? 1;
  if (PR.conceptOk(L, f.concept, S)) f.concept = Object.keys(D.CONCEPTS).filter((k) => !PR.conceptOk(L, k, S)).sort((a, b) => (d.fit[b] || 0) - (d.fit[a] || 0))[0];
  const it = D.INTERIORS[f.interior];
  const qt = PR.quote(S, L, f), interior = qt.interior, ondol = qt.ondol, total = qt.total;
  const fitOwn = L.seen.app || (S.pr.known[L.dk === "univ" ? "univ" : "x"] || 0) > 0, fitUnd = !fitOwn && PR.undSee(S), fitKnown = fitOwn || fitUnd;  
  const unseen = ["sound", "access24", "landlord", "comp", "ondolOk"].filter((k) => !PR.undSeen(S, L, k)).length;
  return `<div class="row"><button class="btn sm" data-prflow="list:${L.dk}">‹ 매물</button><b>계약 검토</b></div>
  <div class="card"><div class="nm"><b>${esc(d.n)} ${L.size}평 ${L.floor === -1 ? "지하" : L.floor + "층"}</b></div><div class="small">월세 <b>${won(L.rent)}</b>(평당 ${r1(L.rent / L.size)}만) · 최대 <b>${PR.pplOf(L.size)}명</b> · ${prRuleTag(L)}</div>${attrs(L)}</div>
  <div class="sec">컨셉 <span class="muted small">· 매물과 내 능력치에 따라 열려요</span></div>${fitUnd ? `<div class="tiny gold" style="margin-bottom:4px"><span class="tag gold">업의 이해도 덕분</span> 상권 궁합이 조사 없이 보여요</div>` : ""}<div class="pick">${Object.entries(D.CONCEPTS).map(([k, c]) => { const no = PR.conceptOk(L, k, S); return `<button class="${f.concept === k ? "on" : ""}" data-cc="${k}" ${no ? "disabled" : ""}><b>${c.n}${PW.sunk(S, k) ? ' <span class="tiny bad">침몰</span>' : ""}</b>${no ? `<span class="tiny bad">${esc(no)}</span>` : `<span class="tiny muted">상권 궁합 ${fitKnown ? "●".repeat(Math.round((d.fit[k] || 0.8) * 3.5)) : "? (앱 조사)"}</span><span class="tiny muted">${esc((c.seg || []).slice(0, 2).join("·"))}${c.kit ? ` · 장비 ${won(Math.round(c.kit * qt.pi * qt.sf))}` : ""}</span><span class="tiny muted">평일 ${"●".repeat(Math.round((c.wk ?? 1) * 3))} 주말 ${"●".repeat(Math.round((c.we ?? 1) * 3))} · 후기 ${"●".repeat(Math.round((c.sns ?? 1) * 3))}</span>`}</button>`; }).join("")}</div>
  <div class="sec">인테리어</div><div class="pick">${D.INTERIORS.map((x, i) => `<button class="${f.interior === i ? "on" : ""}" data-it="${i}"><b>${x.n}</b><span class="tiny muted">${won(PR.quote(S, L, { ...f, interior: i }).interior)  } · 첫 별점 ${x.star}</span></button>`).join("")}</div>
  <div class="pick"><button class="${f.self ? "on" : ""}" data-self><b>셀프 공사 ${f.self ? "O" : "X"}</b><span class="tiny muted">비용 −35%, 대신 공사 행동 3번(감각·손재주가 별점에 영향)</span></button>
  <button class="${f.ondol ? "on" : ""}" data-ondol ${L.seen.ondolOk && !L.hid.ondolOk ? "disabled" : ""}><b>온돌 시공 ${f.ondol ? "O" : "X"}</b><span class="tiny muted">${won(PR.quote(S, { ...L, hid: { ...L.hid, ondolOk: true } }, { ...f, ondol: true }).ondol)} · 겨울 예약 +, 난방비 −${L.seen.ondolOk ? "" : " · 가능 여부 ? (임장)"}</span></button></div>
  <div class="card"><div class="row"><span class="grow">보증금 ${won(L.dep)} + 권리금 ${won(L.key)} + 인테리어 ${won(interior)}${ondol ? ` + 온돌 ${won(ondol)}` : ""}${qt.kit ? ` + 장비 ${won(qt.kit)}` : ""} + 가구·비품 ${won(qt.furn)}</span></div>
  <div class="tiny muted">${qt.sf < 1 ? `${PR.ownRooms(S).length + 1}호점 규모의 경제로 공사·비품 ×${qt.sf}. ` : ""}물가 ×${jo(qt.pi.toFixed(2), "이", "가")} 이미 들어가 있어요.</div><div class="row" style="margin-top:6px"><b class="grow" style="font-size:17px">합계 ${won(total)}</b><span class="small muted">현금 ${won(S.cash)}</span></div>
  ${qt.carry ? `<div class="small good" style="margin-top:4px">${esc(qt.carry.name)}에서 쓰던 가구와 소품을 그대로 옮겨요: 인테리어·가구비 −${won(qt.carry.save)}(이미 뺀 값). 후기 ${qt.carry.reviews}개와 별점 ${qt.carry.rating.toFixed(2)}도 이어받아요.</div>` : PR.carryList(S).length ? `<div class="small muted" style="margin-top:4px">방금 넘긴 동네라 가구·후기를 들고 올 수 없어요(다른 동네에서만).</div>` : ""}
  ${total > S.cash ? `<div class="small bad">모자란 돈은 사업자대출(연 4.8%, 한도 6,000만)로 채운다.</div>` : ""}
  ${unseen ? `<div class="small gold">확인 안 한 정보 ${unseen}개. 그대로 계약하면 운영하다가 드러난다.</div>` : ""}
  ${(() => { const rb = PR.reserveNeed(S, L.rent), left = S.cash - total; return `<div class="small ${left < rb ? "bad" : "muted"}" style="margin-top:4px">${left < rb ? "⚠ " : ""}계약 뒤 남는 현금 ${won(Math.max(0, left))}${left < 0 ? `(대출 ${won(-left)})` : ""}. 비수기(2~6·9·10월)를 버티려면 월세 ${PR.RESERVE_MONTHS}달 치 + 생활비 2달 치, 약 ${won(rb)}은 남기세요.${left < rb && S.pr.rooms.length ? " 지점을 늘리다 비수기에 신용대출까지 다 쓰면 개인회생이에요." : ""}</div>`; })()}
  ${(() => { const R0 = PR.rentRule(S, L); return !R0 ? "" : PR.ownRooms(S).length ? `<div class="small gold" style="margin-top:4px">⚠ 내가 찾아본 규칙 밖 매물이에요. ${esc(R0.why)} 그래도 계약은 돼요.</div>` : `<div class="small bad" style="margin-top:4px">"내가 찾아본 규칙에 어긋난다." ${esc(R0.why)} 첫 매물은 규칙 안에서 잡아요. 이 매물은 계약하지 않아요.</div>`; })()}
  ${prNego(L)}</div>`;
}
 
function prNego(L) {
  const N = D.PR_NEGO, onKey = L.nego ? L.nego.on === "key" : L.key > 0, what = onKey ? "권리금" : "월세";
  if (L.nego) { const g = L.nego; return `<div class="card" style="margin-top:8px"><div class="small"><b>흥정 결과</b> · ${esc(N.ways[g.way].n)}</div><div class="small">${g.saved > 0 ? `${what} ${won(g.before)} → <b class="good">${won(g.after)}</b> (${won(g.saved)} 깎음)` : `${what} ${won(g.before)} 그대로. 이번엔 안 통했다`}${g.und ? ` <span class="tag gold">업의 이해도 덕분 · 확률 +</span>` : ""}</div></div>
    <button class="btn gold" style="width:100%;margin-top:8px;padding:12px" data-sign="${L.id}">계약하기</button>`; }
  return `<div class="sec">${what} 흥정 <span class="muted small">· 깎는 것도 기술이에요. 계약 전에 한 번은 꼭 해 봐요${onKey ? "" : " (권리금이 없는 자리라 월세를 조금 깎아 봐요)"}</span></div>${PR.undNego(S) ? `<div class="tiny gold" style="margin-bottom:4px"><span class="tag gold">업의 이해도 덕분</span> 장인의 흥정: 통할 확률 +${Math.round(PR.undNego(S) * 100)}%p</div>` : ""  }
  <div class="pick">${Object.entries(N.ways).map(([k, w]) => `<button data-nego="${L.id}:${k}"><b>${esc(w.n)}</b><span class="tiny muted">${esc(w.d)}</span><span class="tiny">${D.STATS[w.st]} ${Math.round(S.st[w.st] || 0)}</span></button>`).join("")}</div>
  <button class="btn" style="width:100%;margin-top:8px;padding:12px" disabled>흥정부터 해 봐요</button>`;
}

function pgCS() {
  const cs = S.cs, steps = CS.entrySteps(S);
  const nicheCards = D.CS2_ON && CS.c2NicheCards ? CS.c2NicheCards(S, esc)   : `<div class="pick">${Object.entries(D.NICHES).map(([k, n]) => { const on = cs.niches.includes(k); const req = `커리어 ${n.req.career}${n.req.years ? ` · 경력 ${n.req.years}년` : ""}`; return `<button class="${on ? "on" : ""}" data-niche="${k}"><b>${n.n}</b><span class="tiny muted">핵심 능력 ${D.STATS[n.stat]} · 단가 ×${n.priceF}</span><span class="tiny muted">조건 ${req}</span></button>`; }).join("")}</div>`;
  if (!cs.open) {
    return `${boardHead("cs")}<div class="card"><h3>취업컨설팅 개업 준비 <small>진입이 제일 어렵다</small></h3><div class="small muted" style="margin-bottom:8px">회사 경력과 직무 지식이 곧 신뢰예요. 첫 후기는 지인에게서, 첫 손님은 크멍이나 블로그에서 와요.</div>
      <div class="steps">${steps.map((x) => `<div class="${x.done ? "done" : ""}"><span class="ck">${x.done ? "✓" : ""}</span><span class="grow">${esc(x.n)}<div class="tiny muted">${esc(x.hint)}</div></span></div>`).join("")}</div></div>
    <div class="sec">포지션</div>${nicheCards}
    <div class="sec">활동명</div><div class="pick"><button class="${cs.nick === "nick" ? "on" : ""}" data-nick="nick"><b>닉네임</b><span class="tiny muted">회사에 덜 들킴</span></button><button class="${cs.nick === "real" ? "on" : ""}" data-nick="real"><b>실명·회사 공개</b><span class="tiny muted">신뢰 +6%p · 회사 눈치 ×1.4</span></button></div>${nickPick(cs)}
    <div class="acts" style="padding:0">${actRow("study", "career", "커리어 공부 (스터디카페)")}${actRow("cs_friend")}${actRow("cs_kmong", undefined, "크멍 입점")}${actRow("cs_blog")}</div>`;
  }
  if (D.CSDESK_ON && DESKU.board2) {  
    const nm = D.NICHES[cs.niche], mxS = Math.max(...nm.season);
    return DESKU.board2(S, { head: boardHead("cs", CS.deskStage(S) < 2, "고객 모으기에서 채널 하나를 골라 꾸준히 키워 보세요."), actRow, actRows, more, meter, nick: cs.nick === "nick" ? nickPick(cs) : "", nickN: cs.nick === "nick" ? (CS.nickName(S) || "닉네임을 골라 주세요") : "실명·회사 공개", niche: nicheCards, agency: csAgencyCard(cs), f30: CS.f30Box ? CS.f30Box(S, esc, won) : "", peak: nm.season.indexOf(mxS) + 1,
      ads: `<div class="tiny">광고비 월 ${won(cs.ads)}</div><input type="range" min="0" max="300" step="10" value="${cs.ads}" data-ads style="width:100%"><div class="tiny muted">돈으로 문의를 사요. 효율은 점점 떨어져요.</div>`,
      grow: actRows(["bg_vip", ["bg_ai", undefined, S.big.plat && S.big.plat.prog < 100 ? `AI 플랫폼 ${S.big.plat.renew ? "리뉴얼" : "개발"} 계속 (${S.big.plat.prog}%)` : S.big.plat?.live && S.big.plat.tier === "small" ? "AI 플랫폼 리뉴얼(1,000만, 대박 재도전)" : undefined]]) });
  }
  const units = cs.queue.reduce((a, q) => a + q.left, 0);
  const cap = (2 + Math.floor(S.st.write / 35) + Math.floor(cs.template));
  const lvc = D.CS_LEVELS[cs.lv] ? D.CS_LEVELS[cs.lv].c : "최고 레벨";
  const niche = D.NICHES[cs.niche];
  const maxS = Math.max(...niche.season);
  return `${boardHead("cs")}<div class="card"><h3>취업컨설팅 <small>Lv${cs.lv} 「${D.CS_LEVELS[cs.lv - 1].n}」</small></h3><div class="tiny muted">다음 레벨: ${esc(lvc)}</div>${cs.nick === "nick" ? more(`활동명 · ${CS.nickName(S) || "닉네임을 골라 주세요"} · 바꾸기`, nickPick(cs)) : `<div class="tiny muted" style="margin-top:4px">활동명 · 실명·회사 공개</div>`}
    <div class="funnel" style="margin-top:8px"><div><div class="v">${r1(cs.leads)}</div><div class="k">이번 달 문의</div></div><div><div class="v">${cs.newThisMonth}</div><div class="k">새 고객</div></div><div><div class="v ${cs.queue.length ? "gold" : ""}">${cs.queue.length}</div><div class="k">대기</div></div><div><div class="v good">${won(cs.monthRev)}</div><div class="k">이번 달 매출</div></div></div>
    ${more(`전환 ${Math.round(cs.conv * 100)}% · 합격 ${cs.passes} · 지표 더 보기`, `<div class="row wrap small">${Object.entries(cs.src).filter(([, v]) => v > 0.05).map(([k, v]) => `<span class="tag">${k} ${r1(v)}</span>`).join("") || `<span class="muted">유입 채널을 키우자</span>`}</div>
    <div class="kv" style="margin-top:8px"><div><div class="k">결제 전환</div><div class="v">${Math.round(cs.conv * 100)}%</div></div><div><div class="k">합격 누적</div><div class="v good">${cs.passes}</div></div><div><div class="k">후기</div><div class="v">${Math.floor(cs.reviews)}개</div></div><div><div class="k">신뢰</div><div class="v">${Math.round((cs.trust || 0) * 100)}</div></div><div><div class="k">처리 용량</div><div class="v">${cap}명/행동</div></div></div>`)}</div>
  ${D.CS2_ON && CS.c2UndHow ? UNDU.undCard(S, "cs", { foot: CS.c2UndFoot(S), how: CS.c2UndHow() }) : ""  }${D.CSDESK_ON ? DESKU.deskBoard(S) : ""  }${D.CS2_ON && CS.c2Top ? CS.c2Top(S, esc, won) : ""  }${cs.queue.length ? `<div class="card"><h3>대기 고객 ${cs.queue.length}명 <small>행동 ${Math.ceil(units / cap)}번 필요</small></h3><div style="display:flex;flex-direction:column;gap:4px">${cs.queue.slice(0, 8).map((q) => `<div class="row small" style="background:var(--panel2);border-radius:8px;padding:5px 8px">${q.who ? img(faceSrc(q.who, "smile"), "face mini", "") : ""}<span class="grow">${q.who ? esc(E.CHAR[q.who].name) : "고객 #" + q.id} · ${D.CS_PRODUCTS[q.prod].n} · ${D.NICHES[q.niche].n}</span><span>${q.price}만</span>${q.wait ? `<span class="tag red">취소 임박</span>` : ""}</div>`).join("")}</div><div style="margin-top:8px">${actRow("cs_focus")}${actRow("cs_work")}</div></div>` : ""}
  <div class="card" style="padding:8px 12px">${more(`<b>시즌</b> · 지금 ${S.cal}월 · 성수기 ${niche.season.indexOf(maxS) + 1}월 · ${esc(niche.n)}`, `<div class="season">${niche.season.map((v, i) => `<i class="${i + 1 === S.cal ? "now" : ""}" style="height:${Math.round(v / maxS * 100)}%"></i>`).join("")}</div><div class="season-l">${niche.season.map((_, i) => `<span>${i + 1}</span>`).join("")}</div>`)}</div>
  <div class="sec">마케팅 채널</div>
  <div class="chs">
    <div class="ch"><b>크멍</b><span class="v">${cs.ch.kmong.on ? `상세페이지 ${Math.round(cs.ch.kmong.q)} · 수수료 20%` : "입점 전"}</span><button class="btn sm" data-act="cs_kmong">${cs.ch.kmong.on ? "상세페이지 개선" : "입점"} ⚡1</button></div>
    <div class="ch"><b>네이바 블로그</b><span class="v">글 ${cs.ch.blog.posts}개 · 검색 지수 ${Math.round(cs.ch.blog.idx)}</span>${DESKU.chanNote(S, "blog")}<button class="btn sm" data-act="cs_blog">글쓰기 ⚡1</button></div>
    <div class="ch"><b>인별그램</b><span class="v">팔로워 ${cs.ch.insta.f.toLocaleString()}</span>${DESKU.chanNote(S, "insta")}<button class="btn sm" data-act="cs_insta">카드뉴스 ⚡1</button></div>
    <div class="ch"><b>너튜브</b><span class="v">구독자 ${cs.ch.youtube.subs.toLocaleString()} · 영상 ${cs.ch.youtube.videos}</span>${DESKU.chanNote(S, "yt")}<button class="btn sm" data-act="cs_youtube">영상 ⚡2</button></div>
    <div class="ch"><b>카카우 오픈채팅</b><span class="v">${cs.ch.kakao.m.toLocaleString()}명</span><button class="btn sm" data-act="cs_kakao">방 운영 ⚡1</button></div>
    <div class="ch"><b>숨꼬</b><span class="v">견적 보내면 바로 고객</span><button class="btn sm" data-act="cs_soomgo">견적 ⚡1</button></div>
  </div>
  <div class="card"><h3>판 키우기 <small>명성 ${Math.round(S.fame || 0)}${BIG.isFull(S) ? " · 전업" : ""}</small></h3>${more("판 키우기 자세히", `<div class="tiny muted">아주 잘되면 고액 상품과 AI 플랫폼까지 갈 수 있어요. 플랫폼은 전업(온잡)이어야 하고, 성공하면 크게 벌지만 실패하면 개발비를 날려요.</div>`)}
    <div class="acts" style="padding:0">${actRows(["bg_vip", ["bg_ai", undefined, S.big.plat && S.big.plat.prog < 100 ? `AI 플랫폼 ${S.big.plat.renew ? "리뉴얼" : "개발"} 계속 (${S.big.plat.prog}%)` : S.big.plat?.live && S.big.plat.tier === "small" ? "AI 플랫폼 리뉴얼(1,000만, 대박 재도전)" : undefined]])}</div>
    ${S.big.vip ? '<div class="tiny good">VIP 이직 패키지 판매 중</div>' : ""}${S.big.plat?.live && S.big.plat.last ? `<div class="tiny good">AI 플랫폼(${S.big.plat.tier === "big" ? "대박" : "소소하게 운영 중"}): 사용자 ${S.big.plat.last.users.toLocaleString()} · 유료 ${S.big.plat.last.paid.toLocaleString()} · 월 순익 ${won(S.big.plat.last.rev - S.big.plat.last.cost)}</div>` : ""}</div>
  ${CS.f30Box ? CS.f30Box(S, esc, won) : ""}<div class="card"><h3>실력과 가격 <small>${D.CS_PRICE[cs.price].n}</small></h3><div class="kv"><div><div class="k">내 실력</div><div class="v">${CS.skill(S)}</div></div><div><div class="k">이 가격이 요구하는 실력</div><div class="v ${CS.gap(S) > 0 ? "bad" : "good"}">${CS.priceNeed(S)}</div></div><div><div class="k">이번 달 환불</div><div class="v ${cs.refunds ? "bad" : ""}">${cs.refunds || 0}건</div></div></div>
    ${more("실력과 가격 자세히", `<div class="tiny muted">실력 = 핵심 능력과 커리어의 평균. 가격(레벨이 오르면 저절로 오르는 단가 포함)보다 실력이 낮으면 환불과 혹평이 나와요. 집중 첨삭(미니게임)으로 고치면 환불 위험이 줄어요.</div>`)}</div>
  <div class="card"><h3>광고비 <small>월 ${won(cs.ads)}</small></h3><input type="range" min="0" max="300" step="10" value="${cs.ads}" data-ads style="width:100%"><div class="tiny muted">돈으로 문의를 산다. 효율은 점점 떨어진다.</div></div>
  <div class="sec">상품·규모의 경제</div>
  <div class="card"><div class="row wrap">${Object.entries(D.CS_PRICE).map(([k, p]) => `<button class="btn sm ${cs.price === k ? "gold" : ""}" data-cprice="${k}">${p.n}${p.req ? ` (후기 ${p.req})` : ""}</button>`).join("")}</div>
    <div class="tiny muted" style="margin-top:6px">자소서 첨삭 ${D.CS_PRODUCTS.edit.price}만 · 면접 코칭 ${D.CS_PRODUCTS.coach.price}만 · 패키지 ${D.CS_PRODUCTS.pkg.price}만(후기 15개부터) × 포지션·가격·레벨 배수</div>
    <div class="acts" style="padding:8px 0 0">${actRows([["cs_template", undefined, `첨삭 템플릿 만들기 (${cs.template.toFixed(1)}/3)`], "cs_group", ["cs_vod", undefined, `VOD·전자책 제작 (${Math.round(cs.vod.prog)}%)`], "cs_seminar", cs.offers ? ["cs_lecture", undefined, `대학 강의 (섭외 ${cs.offers}건)`] : null])}</div>
    ${cs.vod.income ? `<div class="small good">VOD·전자책 자동 판매 월 ${won(CS.vodPay(S))}</div>` : ""}</div>
    ${csAgencyCard(cs)}
  <div class="sec">포지션 추가 (Lv3부터)</div>${nicheCards}`;
}
function coEval() {
  const co = S.co, rk = D.RANKS[co.rank], ct = D.COMPANY_TYPES[co.type], nx = D.RANKS[co.rank + 1];
  const yrs = ct.fast ? rk.fast : rk.years, top = co.rank >= ct.top;
  const g = (co.grades || []).slice(-6);
  return `<div class="evalbox"><div class="row"><b class="small">연말 평가</b><span class="grow"></span>${g.length ? g.map((x) => `<span class="gr g${x}">${x}</span>`).join("") : '<span class="tiny muted">첫 평가는 12월</span>'}</div>
    ${co.capC || co.pip || co.remote ? `<div class="tiny">${co.capC ? " <b class='bad'>올해는 C 이하</b>" : ""}${co.pip ? ` <b class="bad">개선 기간 ${co.pip}개월 · 성과 45 넘기기</b>` : ""}${co.remote ? ` <b class="gold">지방 근무 ${co.remote}개월 남음(행동력 −1)</b>` : ""}</div>` : ""}
    ${top ? `<div class="tiny">이 회사에서 오를 수 있는 끝(${rk.n})이에요.${rk.exec ? " 임원은 해마다 계약을 다시 해요. 평가가 나쁘면 퇴임해요." : ""}</div>` : `<div class="tiny">다음 직급 <b>${nx.n}</b>: ${rk.n} ${yrs}년(지금 ${co.yrsRank}년) · 평가 점수 ${co.pts}/${yrs + 1} · 커리어 ${Math.round(S.st.career)}/${Math.round(nx.career * 0.85)}${nx.exec ? " · 임원은 1년 계약" : ""}</div>`}${more("평가 규칙 자세히", `<div class="tiny muted">S·A·B·C·D 중 대부분 B가 나와요. B면 연봉 +2%, S면 +5%. 성과·${E.SEAT.bossN(S)} 호감·직급에 맞는 커리어가 높을수록 위로 나와요.</div>`)}</div>`;
}
function pgCo() {
  const co = S.co, q = E.quitReady(S);
  const spots = E.companySpots(S);  
  if (co.quit || co.fired) return `<div class="card"><h3>${co.retired ? "퇴임·퇴직" : co.fired ? "해고됨" : "퇴사함"}</h3><div class="small muted">${esc(FPM.apLine(S))}. 월급은 없어요. 나이가 많을수록 재취업은 어려워져요.</div>${MVJ.statusLine(S) ? `<div class="small" style="margin-top:6px">재취업 · ${esc(MVJ.statusLine(S))}</div>` : ""}${fpStatus()}<div class="acts" style="padding:8px 0 0">${actRow("rejob")}</div></div>`;
  const t = D.COMPANY_TYPES[co.type];
   
  const open = spots.filter((x) => !E.spotLocked(S, x)), cur = open.find((x) => x.id === ui.coSpot) || open.find((x) => (S.bangs || []).some((b) => b.sp === x.id && !b.party)) || open[0] || spots[0];
  const tabs = `<div class="a6sp-tabs">${open.map(   (x) => { const n = (S.bangs || []).filter((b) => b.sp === x.id && !b.party).length, pp = (S.spot[x.id] || []).length; return `<button class="${x === cur ? "on" : ""}" data-cospot="${x.id}">${esc(x.n)}${n ? ` <b>!${n > 1 ? n : ""}</b>` : ""}${pp ? ` <i>${pp}명</i>` : ""}</button>`; }).join("")}</div>`;
  return `${MAPD.office?.[co.type] ? `<div class="a6of" style="background-image:url(${MAPD.office[co.type]})"><span>${esc(co.name)} · ${t.n}</span></div>` : ""}${bangCards(bangsAt((q, b) => b.party))}${tabs}${spotBlock(cur, true)}<div class="card"><h3>${esc(co.name)} <small>${t.n} · ${D.RANKS[co.rank].n} · ${Math.floor(co.years)}년 차</small></h3>${H40M.waveTag(S, co.name) ? `<div class="tiny"><b class="bad">${H40M.waveTag(S, co.name)}</b> · 40세 넘은 과장 이상은 해마다 면담 대상이에요</div>` : ""}${H40M.waiting(S) ? `<div class="tiny"><b class="bad">대기발령 ${co.waitPost - S.t}달 남음</b> · 보직이 없어 회사 일 0 · 올해 평가 C 이하</div>` : ""}${E.leaveStat(S) ? `<div class="tiny"><b>${esc(E.leaveStat(S))}</b> · 회사 일은 쉬어요 · 이번 달 ${esc(E.leavePay(S)?.label || "육아휴직 급여")} ${won(E.leavePay(S)?.amt || 0)}</div>` : ""}
    <div class="kv"><div><div class="k">월급(실수령)</div><div class="v">${won(E.salary(S))}</div></div><div><div class="k">성과</div><div class="v">${Math.round(co.perf)}</div></div><div><div class="k">${E.SEAT.bossN(S)} 호감</div><div class="v">${Math.round(co.boss)}</div></div>${co.warns ? `<div><div class="k">겸업 경고</div><div class="v bad">${co.warns}회</div></div>` : ""}</div>
    <div style="margin-top:8px" class="small" data-coeye>회사 눈치 ${Math.round(co.eye)} ${meter(co.eye, 100, "var(--orange)")}</div>
    ${coEval()}
    ${(() => { const L = MVJ.statusLine(S), H = (S.cos?.hist || []).filter((h) => h.to != null).map((h) => h.name).filter(Boolean); return L || H.length ? `<div class="small" style="margin-top:6px">${L ? `이직 · ${esc(L)}` : ""}${H.length ? `<div class="tiny muted">거쳐 온 회사 · ${esc(H.join(" → "))}</div>` : ""}</div>` : ""; })()}
    ${more("눈치 50 넘으면 겸업이 들킬 수 있어요 · 자세히", `<div class="tiny muted">눈치가 50을 넘으면 겸업이 들킬 수 있어요(경고 → 감봉 → 해고). ${t.n}은 ×${t.eye}.</div><div class="tiny muted" style="margin-top:4px">투잡 없이 회사만 다녀도 돼요. 다만 연봉은 천천히 오르고 지방 발령, 구조조정 같은 일도 생겨서 회사만으로 30억은 쉽지 않아요.</div>`)}</div>
  ${(q.x || 0) >= 0.5 || (S.fame || 0) >= 30 ? `<div class="card"><h3>온잡(전업)으로 가면 <small>명성 ${Math.round(S.fame || 0)}</small></h3><div class="small muted">회사를 나오면 평일을 쓸 수 있어 행동력 +${FPM.FULLPREP.apOut}, 컨설팅 처리량 ×1.6·문의 ×1.3, 인별 성장 ×1.3, 파티룸 평일 영업 +15%. 명성이 높으면 파티룸 창업 컨설팅·가맹 사업·VIP 상품·AI 플랫폼이 열려요. 대신 월급이 끊기고 지역 건강보험이 나가요. 잘될 때 가면 크게, 빨리 벌어요.</div></div>` : ""}
  <div class="card"><details class="more qmore" ${q.ok ? "open" : ""}><summary><b>환승 퇴사</b> · 조건 ${(q.yearOk ? 1 : 0) + (q.emer ? 1 : 0)}/2 · 선퇴사 금지 ▾</summary>
    <div class="steps"><div class="${q.yearOk ? "done" : ""}"><span class="ck">${q.yearOk ? "✓" : ""}</span><span class="grow">연말 결산 투잡 이익 ≥ 연봉 (지난 결산 ${(q.x || 0).toFixed(1)}배 · 1.5배면 강력 추천, 2배면 나와라!)</span></div><div class="${q.emer ? "done" : ""}"><span class="ck">${q.emer ? "✓" : ""}</span><span class="grow">비상금 6개월 치(${won(E.monthlySpend(S) * 6)})</span></div></div>${fpPreview()}
    <button class="btn ${q.ok ? "gold" : "danger"}" style="width:100%;margin-top:8px" data-quit>${q.ok ? "환승 퇴사하기" : "그냥 사직서 내기(위험)"}</button></details></div>`;
}

 
 
const COACH0 = { vibe: "첫 달은 의뢰가 적어요. 영업(지인·동네)으로 첫 의뢰를 받아 납품하면 올라가요.", buying: "첫 달은 손님이 적어요. '비교 글 쓰기'로 아이템을 알려야 올라가요.", webnovel: "첫 달은 독자가 적어요. '독자 소통'과 꾸준한 연재가 먼저예요." };
function boardHead(k, lite, tip0, noUnd  ) { const j = D.SIDEJOBS[k] || { type: "", inc: "" }; const ri = lite ? null : SJ.rampInfo(S, k),   tip = ri && !ri.done && !S.sj.coachOff ? (S.sj.rp[k].tip || tip0 || COACH0[k] || "첫 달은 손님이 적어요. 홍보·후기 행동을 해야 올라가요.") : ""; return `<div class="row" style="margin-bottom:6px"><button class="btn sm" data-go="sj">‹ 투잡 탐색</button><span class="tag">${esc(j.type)}</span><span class="grow"></span><span class="tiny muted">${esc(j.inc)}</span></div>${ri && !ri.done ? `<div class="card" style="padding:8px 10px;margin-bottom:8px"><div class="tiny"><b class="gold">초반 고생 중</b> · ${k === "webnovel" ? "독자" : "손님"} 기대치의 ${ri.pct}%</div>${meter(ri.pct, 100, "var(--gold)")}${skillLine(S, k, true)}${tip ? `<div class="tiny muted" style="margin-top:4px">코치: ${esc(tip)}</div>` : ""}</div>${marketBox(S, k, true)}` : marketBox(S, k)}${fpLsBox(k)}${SGU.sagaBox(S, k)}${rivalBox(S, k)}${HU.hidBox(S, k)}${H2U.box(S, k)}${lite ? "" : BET2U.card(f4Ctx(), k)}${noUnd ? "" : UNDU.boardCard(S, k)}`; }

 
function fpLsBox(k) { const a = FPM.line(S, k), b = LSM.boardLine(S, k); if (!a && !b) return ""; const go = a && !E.canAct(S, "fp_act"); return `<div class="card" style="padding:8px 10px;margin-bottom:8px"><div class="tiny">${a ? `<b class="bad">${esc(a)}</b>` : ""}${a && b ? " · " : ""}${b ? `<b class="pink">${esc(b)}</b>` : ""}</div>${a ? `<div class="tiny muted">본업 초반 평일 손님이 비어요. 달마다 입소문으로 ${Math.round(FPM.FULLPREP.grow * 100)}%p씩 차고, '평일 수요 대책'으로 앞당길 수 있어요.</div>${go ? `<div class="acts" style="padding:6px 0 0">${actRow("fp_act")}</div>` : ""}` : ""}</div>`; }
function fpStatus() { const L = (S.sj?.active || []).map((k) => [k, FPM.line(S, k)]).filter((x) => x[1]); return L.length ? `<div class="small" style="margin-top:6px">${L.map(([k, l]) => `${esc(D.SIDEJOBS[k]?.n || k)} · <b class="bad">${esc(l)}</b>`).join("<br>")}</div>` : ""; }
 
function fpPreview() { const L = FPM.preview(S); if (!L.length) return ""; return `<div class="tiny" style="margin-top:8px"><b>${esc(FPM.quitLine(S))}</b>${L.map((x) => x.empty.length ? `<div class="muted">${esc(x.n)} 준비도 ${x.prep} · 빈 칸: ${x.empty.map((e) => `${esc(e.n)} ${e.v}/${e.max}(${esc(e.need)})`).join(" · ")}</div>` : `<div class="muted">${esc(x.n)} 준비도 ${x.prep} · 다 찼어요</div>`).join("")}<div class="muted">평일 수요가 낮으면 본업 첫 달 이익이 최대 ${Math.round((1 - FPM.FULLPREP.start) * Math.max(...L.map((x) => FPM.hitOf(x.job))) * 1000) / 10}% 깎여요(달마다 회복).</div></div>`; }
 
function lsCard(id) { const L = LSM.card(S, id); if (!L) return ""; return `<div class="a6hv"><b>잘 맞는 투잡</b> <span class="tiny muted">${esc(L.map((x) => x.jn).join("·"))}</span>${L.map((x) => `<div class="tiny" style="margin-top:4px"><b>${esc(x.jn)}</b>${x.why ? ` · ${esc(x.why)}` : ""}<div class="${x.on ? "pink" : "muted"}">${esc(x.now)}</div>${x.cheer ? `<div class="muted">${esc(x.cheer)}</div>` : ""}${x.skill ? `<div class="muted">필살기 ${x.skill.open ? `'${esc(x.skill.n)}'` : "(아직 모름)"  } · ${esc(x.skill.kn)}${x.skill.wait ? ` · ${x.skill.wait}달 뒤에 다시` : ""}</div>` : ""}</div>`).join("")}</div>`; }
 
 
function sjCard(k, inWin) {
  const sj = S.sj, act = sj.active;
  const j = D.SIDEJOBS[k], f = SJ.isFound(S, k), on = SJ.isActive(S, k), it = Math.round(sj.int[k] || 0);
  const fg = SJ.insight(S, k);  
  const btns = on ? `<button class="btn sm gold" data-go="${k}">보드 열기</button>`
    : f ? (j.play ? `${SJ.startLock(S) ? `<span class="tiny muted">${sjFromTx()}</span>` : `<button class="btn sm gold" data-sjstart="${k}" ${act.length >= SJ.slots(S) ? "disabled" : ""}>시작하기</button>`}` : `<span class="tiny muted">다음 업데이트에서 열림</span>`)
    : OBU.actOk(S, "sj_report") ? `<button class="btn sm" data-act="sj_report" data-arg="${k}">리포트 ⚡1</button>` : "";
  const ask = !sj.know[k] && (it >= 30 || f) && OBU.actOk(S, "sj_interview") ? `<button class="btn sm" data-act="sj_interview" data-arg="${k}">해 본 사람에게 묻기 ⚡1</button>` : "";
  if (!f && !on) {  
    const e = sjEntry(k, f, on, it), body = `<div class="tiny muted" style="margin-top:4px">단서: ${esc(j.hint)}${it >= 50 ? " · 100%가 되면 궁합·특성 연계가 보여요" : ""}</div>${e.html}${ask || e.btns ? `<div class="row wrap" style="margin-top:6px">${ask}${e.btns}</div>` : ""}`;
    const head = `<span class="ic">${ic(j.ic)}</span><div class="grow ellip"><b>${esc(j.n)}</b> <span class="tiny muted">이해도 ${it}%${j.play ? "" : " · 준비 중"}${inWin ? "" : " ▾"}</span>${meter(it, 100, "var(--gold)")}</div>${btns}`;
    return inWin ? `<div class="sjc sjline ${j.play ? "" : "soon"}"><div class="row">${head}</div>${body}</div>` : `<details class="sjc sjline ${j.play ? "" : "soon"}"><summary class="row">${head}</summary>${body}</details>`;
  }
  const ent = sjEntry(k, f, on, it);
  const ban = SJ_BG[k] && bgUrl(SJ_BG[k]);
  return `<div class="sjc ${f ? "found" : ""} ${on ? "on" : ""} ${j.play ? "" : "soon"}">${ban ? `<div class="sjban" style="background-image:url(${ban})"></div>` : ""}<div class="row"><span class="ic">${ic(j.ic)}</span><div class="grow"><b>${esc(j.n)}</b> <span class="tag">${esc(j.type)}</span>${j.play ? "" : ' <span class="tag">준비 중</span>'}${LSM.exploreTag(S, k) ? ` <span class="tag pink">${esc(LSM.exploreTag(S, k))}</span>` : ""}</div>${fg ? `<span class="fit g${fg.g}">궁합 ${fg.g}</span>` : ""}</div>
    ${f ? `<div class="tiny">${esc(j.inc)} · ${esc(j.hours)} · 자본 ${esc(j.cap)}</div><div class="tiny muted">"${esc(j.line)}"${j.hard ? ` · 들리는 말: ${esc(j.hard)}` : ""}</div>${(() => { const ins = fg ? `<div class="sjins"><span>궁합 ${fg.g} · ${fg.stats.map(esc).join(" · ")}</span>${fg.links.length ? fg.links.map((x) => `<span class="lk">★ ${esc(x)}</span>`).join("") : `<span class="muted">내 특성카드와 연계 없음</span>`}</div>` : ""; return on ? ins : more("궁합·필요 역량 자세히", ins + ent.html + pairHtml(k, act)); })()}` : `<div class="tiny muted">이해도 ${it}% · 단서: ${esc(j.hint)}${it >= 50 ? " · 100%가 되면 궁합·특성 연계가 보여요" : ""}</div>${meter(it, 100, "var(--gold)")}`}${on || !f ? ent.html : ""}<div class="row wrap" style="margin-top:6px">${btns}${ask}${ent.btns}</div>${on ? more("투잡 그만두기 · 더 보기", `<div class="row"><span class="grow tiny muted">쌓은 후기·능력치는 남고, 나중에 다시 시작할 수 있어요.</span><button class="btn sm danger" data-sjstop="${k}">투잡 그만두기</button></div>`) : ""}</div>`;
}
 
function sjCell(k) {
  const j = D.SIDEJOBS[k], f = SJ.isFound(S, k), on = SJ.isActive(S, k), it = Math.round(S.sj.int[k] || 0), fg = !on && SJ.insight(S, k);
  const sub = on ? "하는 중" : f ? (!j.play ? "준비 중" : SJ.startLock(S) || S.sj.active.length >= SJ.slots(S) ? "이해도 100%" : "시작 가능") : !j.play ? "준비 중" : it > 0 ? `이해도 ${it}%` : "단서 없음";
  const cls = on ? "on" : f ? "found" : j.play && it > 0 ? "prog" : j.play ? "unk" : "unk soon";
  const lt = LSM.exploreTag(S, k); return `<button class="os-sjc ${cls}" data-sjcell="${k}">${fg ? `<em class="fit g${fg.g}">${fg.g}</em>` : ""}<span class="ic">${ic(j.ic)}</span><b>${esc(j.n)}</b><span class="s">${sub}</span>${lt ? `<span class="s pink">${esc(lt)}</span>` : ""}${!f && !on && it > 0 ? `<i class="os-sjbarm"><u style="width:${Math.min(100, it)}%"></u></i>` : ""}</button>`;
}
 
 
const SJ_PH_N = { insta: "인별그램", chicken: "치킨집", buying: "구매대행", petsit: "펫시팅", carwash: "출장 세차", airbnb: "에어씨앤씨", ucafe: "무인카페", tutoring: "화상과외", webnovel: "웹소설" };
function sjPhotos() {
  const act = (S.sj?.active || []).filter((k) => D.SIDEJOBS[k] && unlocked(k)); if (!act.length) return "";
  return `<div class="os-sjph${act.length > 1 ? " col" : ""}">${act.map((k, i) => { const v = sjLast(k), src = bgUrl(SJ_BG[k]); return `<button class="ph" data-go="${k}" style="--r:${i % 2 ? 3 : -3}deg" aria-label="${esc(D.SIDEJOBS[k].n)} 보드 열기"><span class="im"${src ? ` style="background-image:url(${src})"` : ""}>${src ? "" : ic(D.SIDEJOBS[k].ic)}</span><b>${esc(SJ_PH_N[k] || D.SIDEJOBS[k].n)}</b>${v != null ? `<i class="${v >= 0 ? "good" : "bad"}">${v >= 0 ? "+" : ""}${won(v)}</i>` : ""}</button>`; }).join("")}</div>`;
}
function sjLast(k) { const h = S.hist.at(-1); if (!h) return null; if (k === "pr") return h.pr ?? null; if (k === "cs") return h.cs ?? null; if (k === "airbnb") return S.ab?.hist?.at(-1) ?? null; if (k === "ucafe") return S.uc?.hist?.at(-1) ?? null; return h.px?.[k] ?? null; }
function sjWin(k) {
  const j = D.SIDEJOBS[k]; if (!j) return;
  openWin(`<h2>${esc(j.n)} <button class="x" data-close>✕</button></h2><div class="os-sjw">${sjCard(k, true)}</div>`, (w) => {
    const on = (sel, fn) => w.querySelectorAll(sel).forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); fn(el); }));
    on("[data-act]", (el) => { if (el.dataset.why) return toast([], el.dataset.why); closeWin(); doAct(el.dataset.act, el.dataset.arg); if (!$modal.innerHTML && !S.pending && ui.page === "sj" && !document.querySelector(".cine")) sjWin(k); });  
    on("[data-sjstart]", (el) => { if (!el.disabled) sjStartAsk(el.dataset.sjstart); });
    on("[data-sjstop]", (el) => sjStopAsk(el.dataset.sjstop));
    on("[data-sjmemo]", (el) => sjMemoWin(el.dataset.sjmemo));
    on("[data-sjno]", () => { closeWin(); sjNo(); });
    on("[data-go]", (el) => { closeWin(); go(el.dataset.go); });
  });
}
 
const sjListKeys = () => Object.keys(D.SIDEJOBS).filter((k) => SJ.mainPlay(k) || SJ.isActive(S, k) || SJ.hidOpen(S, k));
const sjAllN = () => sjListKeys().length, sjFoundN = () => sjListKeys().filter((k) => SJ.isFound(S, k)).length;
function pgSJ() {
  const sj = S.sj, act = sj.active;
  const keys = Object.keys(D.SIDEJOBS).filter((k) => SJ.mainPlay(k) || SJ.isActive(S, k) || SJ.hidOpen(S, k)).sort((a, b) => (SJ.isActive(S, b) - SJ.isActive(S, a)) || ((SJ.isFound(S, b) ? 1 : 0) - (SJ.isFound(S, a) ? 1 : 0)) || ((D.SIDEJOBS[b].play ? 1 : 0) - (D.SIDEJOBS[a].play ? 1 : 0)) || (S.sj.int[b] || 0) - (S.sj.int[a] || 0));
  const F = { all: () => true, found: (k) => SJ.isFound(S, k) };  
  const L = keys.filter(F[ui.sjf] || F.all);
  const now = act.length ? `<div class="os-sjnow${act.length > 1 ? " two" : ""}">${act.map((k) => { const v = sjLast(k); return `<button class="os-now" data-go="${k}"><b>${ic(D.SIDEJOBS[k].ic)}<span>${esc(D.SIDEJOBS[k].n)}</span></b><span class="s">${esc(tileInfo(k))}${v != null ? ` · 지난달 <i class="${v >= 0 ? "good" : "bad"}">${v >= 0 ? "+" : ""}${won(v)}</i>` : ""}</span><em>보드 ›</em></button>`; }).join("")}</div>`
    : `<div class="card os-sjnone"><b>지금은 회사원 · 투잡 없음</b>${S.ob ? `<div class="ob-sjt">${S.t < SJ.OB.start ? `시작은 <b>8개월 차부터</b>(${SJ.OB.start - S.t}달 남음) · 이해도 100%인 투잡만` : "이해도 100%인 투잡을 지금 시작할 수 있어요"}${OBU.pinOk(S, "sjst") ? ` <button class="btn sm" data-obmap="sjst">투잡 골목 가기 ›</button>` : ""}</div>` : ""}</div>`;
  const info = ui.osInfo === "sj" ? `<div class="card os-info"><div class="small muted">투잡은 정해져 있지 않아요. 너튜브·리포트·세미나, 회사 소문, 그리고 <b class="gold">취미</b>에서 발견해요. 이해도가 100%가 되면 후보가 되고, 그때 내 능력치 궁합과 특성카드 연계가 보여요. 정보는 리서치뿐 아니라 회사·사람·취미·이벤트에서도 조금씩 모여요. 두 개까지 할 수 있고, 하나도 안 해도 괜찮아요. 투잡을 시작하면 성향 카드의 숨은 특성이 공개돼요. 아래 칸을 누르면 그 투잡의 리포트·준비·시작 단추가 나와요.</div></div>` : "";
  return `${now}<div class="os-sjbar"><span>발견 <b>${sjFoundN()}</b>/${sjAllN()} · 하는 중 <b>${act.length}</b>/${SJ.slots(S)}</span><span class="grow"></span><span class="tiny muted">이해도 100%면 후보</span><button class="os-ib${info ? " on" : ""}" data-osinfo="sj" aria-label="설명 보기">${ic("info")}</button></div>${info}
  <div class="acts os-acts1" style="padding:0">${actRow("sj_youtube")}${actRow("sj_seminar")}</div>${H2U.sjBox(S)}
  <div class="filters">${[["all", `전체 ${keys.length}`], ["found", "발견"]].map(([k, n]) => `<button class="${(ui.sjf || "all") === k ? "on" : ""}" data-sjf="${k}">${n}</button>`).join("")}</div>
  ${L.length ? `<div class="os-sjcat">${L.map(sjCell).join("")}</div>` : `<div class="card muted small">이 분류에 맞는 투잡이 아직 없어요.</div>`}`;
}

 
function sjEntry(k, f, on, it) {
  const N = SJ.need(S, k); if (!N || !D.SIDEJOBS[k].play || !(f || it >= 30)) return { html: "", btns: "" };
  const P = S.sj.rp?.[k] || { prep: 0, sen: 0 }, M = S.sj.memo?.[k] || [], ri = on ? SJ.rampInfo(S, k) : null, off = S.sj.coachOff;
  let html = `<div class="tiny ${N.ok ? "good" : "bad"}" style="margin-top:4px">필요 역량 ${esc(N.n)} ${N.need} (지금 ${N.cur})${on ? "" : ` · 준비 ${P.prep}/3`} · 선배 ${P.sen}/3</div>`;
  if (!on && !off) html += `<div class="tiny muted">코치: "${N.ok ? (P.prep < 3 ? k === "club" ? "준비하고 열면 첫 회원이 더 와요." : "역량은 충분해요. 준비를 마치고 들어가면 첫 달이 덜 힘들어요." : k === "club" ? "준비 끝. 이제 열어도 돼요. 처음 몇 달은 회원 모집이 일이에요." : "준비 끝. 이제 들어가도 돼요. 그래도 첫 석 달은 홍보가 일이에요.") : `이 투잡은 ${esc(N.n)} ${N.need} 이상은 돼야 덜 고생해요. 지금 ${N.cur}이니 ${esc(N.how)}로 먼저 올려 보세요.`}"</div>`;
  if (ri && !ri.done) html += `<div class="tiny muted">초반 고생 중 · 손님 기대치의 ${ri.pct}%${ri.tip && !off ? ` · 코치: ${esc(ri.tip)}` : ""}</div>`;
  const btns = (f && !on && P.prep < 3 && OBU.actOk(S, "sj_prep") ? `<button class="btn sm" data-act="sj_prep" data-arg="${k}">준비하기 ⚡1</button>` : "") + (SJ.senReady(S, k) && OBU.actOk(S, "sj_senior") ? `<button class="btn sm" data-act="sj_senior" data-arg="${k}">선배 찾아가기 ⚡1</button>` : "") + (M.length ? `<button class="btn sm" data-sjmemo="${k}">선배 메모 ${M.length}</button>` : "");
  return { html, btns };
}
function sjMemoWin(k) {
  const M = S.sj.memo?.[k] || [], j = D.SIDEJOBS[k], P = S.sj.rp?.[k], ri = SJ.rampInfo(S, k);
  openWin(`<h2>선배 메모 · ${esc(j.n)} <button class="x" data-close>✕</button></h2><div class="small muted">선배를 만나고 준비하며 받아 적은 것. 숫자는 투잡연구소 조사 기준이에요.</div><div class="intro" style="margin-top:8px">${M.map((x) => `<p>${x.tip ? "★ 꿀팁" : x.prep ? "· 준비" : `· 선배 ${x.st + 1}/3`} ${esc(x.txt)}</p>`).join("") || "<p>아직 없어요</p>"}</div>${ri ? `<div class="tiny muted" style="margin-top:8px">${ri.done ? "초반 고생 끝" : `초반 고생 중 · 손님 기대치의 ${ri.pct}%`}${P?.tip && !ri.done ? ` · 코치: ${esc(P.tip)}` : ""}</div>` : ""}<button class="btn gold" style="width:100%;margin-top:10px" data-close>확인</button>`);
}
 
const JOB_PAIR = { cs_room: ["cs", "pr"], insta_pr: ["insta", "pr"], insta_cs: ["insta", "cs"], pr_ab: ["pr", "airbnb"], insta_ab: ["insta", "airbnb"], season: ["pr", "cs"] };
const HOBBY_SYN = ["club", "insta_hobby", "travel_ab", "cook_uc"];  
function pairHtml(k, act) {
  const S2 = { ...S, sj: { ...S.sj, active: [...act, k] } };  
  const hob = D.SYNERGY.filter((x) => HOBBY_SYN.includes(x.id) && (() => { try { return !!x.test(S2); } catch (e) { return false; } })());
  const lk = SJ.slotLocked(S), L = [...hob, ...(lk ? [] : D.SYNERGY.filter((x) => JOB_PAIR[x.id] && JOB_PAIR[x.id].includes(k) && act.some((a) => a !== k && JOB_PAIR[x.id].includes(a))))];  
  if (!L.length && !act.length) return "";
  const rows = L.map((x) => `<div class="tiny ${x.kind === "good" ? "good" : "bad"}">${x.kind === "good" ? "＋" : "－"} ${esc(x.n)}: ${esc(x.desc)}</div>`);
  if (!lk && act.length === 1 && !act.includes(k)) rows.push(`<div class="tiny muted">－ 투잡 두 개 + 회사: 회사 눈치가 덜 빠져요</div>`);
  return `<div class="pairs" style="margin-top:4px">${rows.join("")}</div>`;
}
function synCard() {
  const L = SYN.list(S);
  return `<div class="card"><h3>투잡 궁합 <small>켜진 것 ${L.filter((x) => x.on).length}개</small></h3><div class="small muted" style="margin-bottom:6px">투잡끼리, 취미와 투잡이 서로 돕기도 하고 발목을 잡기도 해요.</div>
    <div class="syn">${L.map((x) => `<div class="${x.kind} ${x.on ? "on" : ""}"><b>${x.kind === "good" ? "＋" : "－"} ${esc(x.n)}</b>${x.on ? '<span class="tag gold">켜짐</span>' : ""}<div class="tiny muted">${esc(x.need)}</div><div class="tiny">${esc(x.desc)}</div></div>`).join("")}</div></div>`;
}
 
function pgInsta() { return IGA.board(igctx()); }  
function pgInstaOld() {
  const I = S.ins, lv = INS.lvOf(I.f), nx = D.INSTA_LV[lv];
  const h = I.hist.slice(-24); const mx = Math.max(10, ...h);
  return `${boardHead("insta")}<div class="card"><h3>인별그램 <small>${D.INSTA_LV[lv - 1].n} 계정</small></h3>
    <div class="kv"><div><div class="k">팔로워</div><div class="v gold">${I.f.toLocaleString()}</div></div><div><div class="k">참여율</div><div class="v">${(I.eng * 100).toFixed(1)}%</div></div><div><div class="k">협찬 대기</div><div class="v ${I.deals ? "good" : ""}">${I.deals}건</div></div><div><div class="k">협찬 1건</div><div class="v">${won(INS.dealPay(S))}</div></div></div>
    ${nx ? `<div class="tiny muted" style="margin-top:6px">다음 단계 ${nx.n}: 팔로워 ${nx.f.toLocaleString()}명</div>${meter(I.f, nx.f, "var(--pink)")}` : ""}
    ${h.length > 1 ? `<div class="season" style="margin-top:8px">${h.map((v) => `<i style="height:${Math.round(v / mx * 100)}%"></i>`).join("")}</div>` : ""}
    <div class="tiny muted" style="margin-top:6px">한 달이라도 안 올리면 팔로워가 3% 빠져요. 협찬은 팔로워 1천 명부터 들어오고, 공동구매는 1만 명부터 열 수 있어요.</div></div>
  <div class="sec">계정 주제 ${I.niche ? "" : '<span class="bad small">· 먼저 정해 주세요</span>'}</div>
  <div class="pick">${Object.entries(D.INSTA_NICHES).map(([k, n]) => `<button class="${I.niche === k ? "on" : ""}" data-inniche="${k}"><b>${n.n}</b><span class="tiny muted">${n.stat.map((s) => D.STATS[s]).join("·")} 중요</span>${n.hobby ? `<span class="tiny muted">취미 ${n.hobby.map((x) => D.HOBBIES[x].n).join("·")}면 +20%</span>` : ""}${n.job ? `<span class="tiny muted">${jo(D.SIDEJOBS[n.job].n, "을", "를")} 하면 +25%</span>` : ""}</button>`).join("")}</div>
  <div class="tiny muted">주제를 바꾸면 팔로워 30%가 떠나요.</div>
  <div class="pick" style="margin-top:6px"><button class="${!I.face ? "on" : ""}" data-inface="0"><b>얼굴 없는 계정</b><span class="tiny muted">천천히, 회사 모르게</span></button><button class="${I.face ? "on" : ""}" data-inface="1"><b>얼굴 공개 계정</b><span class="tiny muted">성장 +30% · 팔로워 3천부터 회사 눈치가 쌓여요</span></button></div>
  <div class="acts" style="padding:0;margin-top:8px">${actRow("in_post")}${actRow("in_reel")}${actRow("in_engage")}${actRow("in_deal", undefined, `협찬 콘텐츠 만들기 (${I.deals}건 대기)`)}${actRow("in_gong")}</div>`;
}
 
function pgAirbnb() {
  const A = S.ab, last = A.hist.at(-1) || 0;
  const unit = (u) => { const R = D.AB_REGIONS[u.rk], L = u.last, n = AB.needAp(S, u), lowAp = !A.cohost && u.ap < n && u.regT == null && !u.banned  , unS = Math.round(u.unrep || 0), sk = AB.seasonKind(u.rk, S.cal);
    const sum = `<span class="tjx-s1"><b>${esc(u.name)}</b>${u.reg === "legal" ? "" : '<span class="tag red">미등록</span>'}${u.banned ? `<span class="tag red">영업정지 ${u.banned}개월</span>` : ""}${sk === "peak" ? '<span class="tag gold">성수기</span>' : ""}</span><span class="tjx-s2">${L ? `예약률 <b>${Math.round(L.occ * 100)}%</b> · <span class="gold">★${u.rating.toFixed(2)}</span> · <b class="${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</b>` : `<span class="gold">★${u.rating.toFixed(2)}</span> · 다음 달부터 손님이 와요`}${lowAp ? ` · <b class="bad">청소 ${Math.round(u.ap * 10) / 10}/${n}</b>` : ""}${unS > D.PR_REVIEW.unrep.max ? ` · <b class="bad">밀린 답글 ${unS}</b>` : ""}</span>`;
    return fold("ab-" + u.id, sum, `<div class="body"><div class="row"><div class="grow"><div class="nm">${esc(u.name)}</div><div class="tiny"><span class="tag ${u.reg === "legal" ? "green" : "red"}">${u.reg === "legal" ? (R.city ? "도시민박업(외국인 위주)" : "농어촌민박 등록") : "미등록(단속 위험)"}</span>${D.AB_SEAS2_ON ? ` <span class="tag ${(u.gr ?? 1) === 2 ? "gold" : ""}">${AB.gradeOf(u).n}</span>${AB.perkOf(u).n ? ` <span class="tag">${AB.perkOf(u).n}</span>` : ""}` : ""}${u.banned ? ` <span class="tag red">영업정지 ${u.banned}개월</span>` : ""}</div></div><div style="text-align:right"><div class="gold" style="font-weight:900">★ ${u.rating.toFixed(2)}</div><div class="tiny muted">숙박 ${u.stays}건 · 후기 ${u.reviews || 0}</div></div></div>
    ${L ? `<div class="kv"><div><div class="k">예약률</div><div class="v">${Math.round(L.occ * 100)}%</div></div><div><div class="k">숙박</div><div class="v">${L.nights}박${L.regN >= 0.5 ? ` <span class="tiny good">단골 +${L.regN}</span>` : ""}</div></div><div><div class="k">외국인</div><div class="v">${L.foreign}%</div></div><div><div class="k">지난달 순익</div><div class="v ${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</div></div></div>` : '<div class="tiny muted">다음 달부터 손님이 와요</div>'}
    <div class="row wrap small"><span>월세 ${won(u.rent)} · 사진 ${Math.round(u.photo)}</span><span class="grow"></span><span class="muted">1박</span><div class="stepper"><button data-adr="${u.id}:-1">−</button><b>${u.adr}만</b><button data-adr="${u.id}:1">+</button></div></div>
    ${D.AB_SEAS2_ON ? `<div class="tiny muted">이 집 시세 1박 ${AB.fairAdr(S, u)}만 · 성수기 ${AB.fairAdr(S, u, "peak")}만 · 지금은 <b class="${sk === "peak" ? "gold" : sk === "off" ? "bad" : ""}">${sk === "peak" ? "성수기" : sk === "off" ? "비수기" : "평소"}</b>(자리 잡으면 예약률 ${Math.round(AB.capOf(u, sk) * 100)}%쯤)</div>` : ""}
    ${u.regT != null ? `<div class="tiny bad">전입·등록 기다리는 중 · ${Math.max(1, u.regT - S.t)}개월 남음(월세만 나가요)</div>` : AB.booming(u) ? `<div class="row wrap"><span class="tiny bad">후기 ${Math.round(u.reviews || 0)}/${AB.AB_ENTRY.boom.n} · 검색 노출 ${Math.round(AB.boomF(u) * 100)}%</span><span class="grow"></span><button class="btn sm ${u.half ? "gold" : ""}" data-abhalf="${u.id}:${u.half ? 0 : 1}">${u.half ? "반값 행사 중(끄기)" : "반값에 내놓기"}</button><button class="btn sm" data-abfriend="${u.id}" ${AB.friendCands(S).length && u.friendT !== S.t ? "" : "disabled"}>지인에게 묵어 달라고 ⚡1</button></div>` : ""}
    ${DK.decoRow(dctx(), "ab", u)}
    <div class="row"><span class="small">관리 <b class="${A.cohost || u.ap >= n ? "good" : "bad"}">${A.cohost ? "코호스트" : `${Math.round(u.ap * 10) / 10}/${n}`}</b></span><span class="grow"></span>${A.cohost ? "" : `<button class="btn sm" data-act="ab_clean" data-arg="${u.id}">청소 ⚡1</button>`}<button class="btn sm" data-act="ab_host" data-arg="${u.id}">응대 ⚡1</button><button class="btn sm" data-act="ab_photo" data-arg="${u.id}">사진 ⚡1</button></div>
    <div class="row"><span class="tiny ${(u.unrep || 0) > D.PR_REVIEW.unrep.max ? "bad" : "muted"}">밀린 답글 ${Math.round(u.unrep || 0)}${u.last?.newRev != null ? ` · 지난달 후기 +${u.last.newRev}` : ""}${AB.undPro(S) ? ` <span class="tag gold">업의 이해도 덕분 · 답글 별점 +${AB.AB_UND.reply.toFixed(2)}</span>` : ""  }</span><span class="grow"></span><button class="btn sm" data-act="ab_reply" data-arg="${u.id}" ${(u.unrep || 0) >= 1 ? "" : "disabled"}>답글 ⚡1</button></div>${ABZU.card({ S, esc, won }, u)  }${D.AB_BIZ_ON && u.regT == null ? "" : more("숙소 정리 · 더 보기", `<div class="row"><span class="grow tiny muted">정리하면 보증금 ${won(u.dep)}을 돌려받아요.</span><button class="btn sm danger" data-abclose="${u.id}">숙소 정리</button></div>`)}</div>`, true, "room", lowAp ? `<button class="btn sm" data-act="ab_clean" data-arg="${u.id}">청소 ⚡1</button>` : ""); };
   
  const pickSel = () => A.units.find((x) => x.id === ui.abSel) || A.units[0];
  let sel = pickSel(); ui.abSel = sel ? sel.id : null;
  const scene = tycoonScene(S, "airbnb", { sel: ui.abSel, onSel: (id) => { if (ui.abSel === id) return; ui.abSel = id; render(); }, onDeco: (u) => DK.openDecoView(dctx(), "ab", u) });
  if (!A.units.includes(sel)) { sel = pickSel(); ui.abSel = sel ? sel.id : null; }  
  const tabs = A.units.length ? `<div class="prtabs" role="tablist" aria-label="숙소">${A.units.map((x) => `<button type="button" role="tab" class="${x === sel ? "on" : ""}" aria-selected="${x === sel}" data-absel="${esc(x.id)}">${esc(String(x.name || "").split(" ")[0] || x.id)}</button>`).join("")}</div>` : "";
  const ls = A.listings.filter((l) => s0(l)).sort((a, b) => (b.t ?? 0) - (a.t ?? 0))  , GT = ABSU.gate(S), abNw = (k) => ABSU.nw(S, k);  
  return `${scene}${boardHead("airbnb")}<div class="card"><h3>에어씨앤씨 <small>${A.super ? "★ 슈퍼호스트" : `숙소 ${A.units.length}채`}</small></h3>
    <div class="kv"><div><div class="k">지난달 순이익</div><div class="v ${last >= 0 ? "good" : "bad"}">${won(last)}</div></div><div><div class="k">외국어</div><div class="v">${Math.round(S.st.lang)}</div></div>${A.cohost || A.units.length >= 2 ? `<div><div class="k">코호스트</div><div class="v">${A.cohost ? "고용 중" : "없음"}</div></div>` : ""}${A.fx ? `<div><div class="k">환율 급등</div><div class="v good">${A.fx}개월</div></div>` : ""}</div>
    ${more("합법·미등록·슈퍼호스트 자세히", `<div class="tiny muted">1박 장사예요. 서울 합법 숙소는 외국인 위주라 <b class="gold">외국어</b>가 곧 매출이에요(내국인은 일부만). 합법은 검색 <b class="gold">노출 +8%</b>. 미등록은 누구나 받지만 노출이 줄고, 단속되면 과태료 400~1,200만과 영업정지. 모든 숙소 별점 4.8 이상·후기 합계 ${D.PR_REVIEW.abSuperN}개면 슈퍼호스트(노출 +12%, 합법은 5% 더 · 요금 +8%).</div>`)}</div>
  <div class="acts" style="padding:0">${actRows(["ab_search", ...(A.cohost || A.units.length >= 2 ? [["ab_cohost", undefined, A.cohost ? "코호스트 해지" : "코호스트 고용(매출 20%, 투잡 칸 +1)", A.cohost ? "매출 20%를 아껴요. 청소·응대는 다시 내가 하고, 투잡 칸이 하나 줄어요" : undefined]] : []), ["study", "lang", "외국어 공부 (스터디카페)"]])}${A.units.length >= 2 ? abNw("cohost") : ""}</div>
  ${S.ab.units.length && GT.ad ? abNw("ad") + adCard("ab") : ""}
  ${SP.abLaw(spc())}
  ${(() => { const pn = GT.ops ? SP.abPanels(spc()) : ""; return pn ? fold("ab-ops", `<span class="tjx-s1"><b>운영 설정</b>${abNw("ops")}<span class="tiny muted">가격표·후기·청소·한 달 살기</span></span><span class="tjx-s2">${SP.abOpsSum(spc())}</span>`, `<div class="tjx-ops">${pn}</div>`, false, "tjx-opsbox") : ""; })()}
  ${ABSU.teamCard({ S, E, esc, won, meter, face: (id) => img(faceSrc(id, "smile")) })}
  ${ABSU.dayCard({ S, esc, AB })}
  ${GT.deck ? ABSU.deckCard({ S, esc, won }) : ""}${A.units.length >= 2 && abNw("tabs") ? `<div class="tiny">${abNw("tabs")}</div>` : ""}${tabs}${sel ? unit(sel) : ""}
  ${ls.length ? `<div class="sec">보던 매물 <span class="muted small">${ls.length}개</span></div>${((f) => ls.slice(0, 3).map(f).join("") + more(`보던 매물 더 보기 ${ls.length - 3}`, ls.length > 3 ? ls.slice(3).map(f).join("") : ""))((l) => { const R = D.AB_REGIONS[l.rk], T = D.AB_TYPES[l.ty]; return `<div class="room"><div class="body"><div class="nm">${esc(R.n)}${R.n.includes(T.n) ? "" : " " + esc(T.n)}</div><div class="small">보증금 ${won(l.dep)} · 월세 <b>${won(l.rent)}</b> · 세팅비 ${won(l.setup)}</div>${D.AB_SEAS2_ON ? `<div class="small"><span class="tag ${(l.gr ?? 1) === 2 ? "gold" : ""}">${AB.gradeOf(l).n}</span>${AB.perkOf(l).n ? ` <span class="tag">${AB.perkOf(l).n}</span>` : ""} 1박 <b>${AB.fairAdr(S, l)}만</b> · 성수기 <b class="gold">${AB.fairAdr(S, l, "peak")}만</b></div><div class="tiny muted">${AB.gradeOf(l).d}</div>` : ""}<div class="tiny muted">${l.house ? "주택(등록 가능)" : l.ty === "officetel" ? "오피스텔(등록 불가)" : "등록 요건이 안 되는 집"}${l.house ? ` · 집주인 동의 ${l.owner === true ? "<b class=\"good\">받음</b>" : "아직"} · 서류 ${l.doc ? (l.trap ? `<b class="bad">${esc(AB.AB_TRAPS[l.trap].n)}</b>` : "<b class=\"good\">이상 없음</b>") : "안 봄"}` : ""}</div>
      ${l.house ? `<div class="tiny muted">합법으로 열려면: ① 집주인 설득 ② 서류 확인 ③ 계약 ④ 전입·등록 한 달</div>` : ""}
      <div class="row wrap" style="margin-top:6px">${l.house && l.owner !== true ? `<button class="btn sm" data-abstep="${l.id}:ask">집주인 설득 ⚡1 (${Math.round(AB.askOwnerP(S, false) * 100)}%)</button><button class="btn sm" data-abstep="${l.id}:askp">월세 10% 올려 주고 설득 ⚡1 (${Math.round(AB.askOwnerP(S, true) * 100)}%)</button>` : ""}${l.house && !l.doc ? `<button class="btn sm" data-abstep="${l.id}:doc">서류 확인 ⚡1</button>` : ""}<button class="btn sm gold" data-abcon="${l.id}:legal" ${l.house && l.owner === true ? "" : "disabled"}>합법 등록으로 계약</button><button class="btn sm danger" data-abcon="${l.id}:illegal">미등록으로 계약</button></div></div></div>`; })}` : ""}${ABSU.nextCard({ S, esc, meter })}`;
}
const s0 = () => true;
 
function ucShow() { ui.fold["uc-" + ui.ucSel] = true; render(); document.querySelector(`#app [data-fk="uc-${ui.ucSel}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" }); }  
function pgUcafe() {
  const U = S.uc, last = U.hist.at(-1) || 0, GT = UCSU.gate(S), ucNw = (k) => UCSU.nw(S, k);  
  const store = (st) => { const L = st.last, n = UC.needAp(S, st), lowAp = !U.agent && st.ap < n;
    const sum = `<span class="tjx-s1"><b>${esc(st.name)}</b>${st.broken ? '<span class="tag red">머신 고장</span>' : ""}${st.night === false ? '<span class="tag">밤엔 닫음</span>' : ""}</span><span class="tjx-s2">${L ? `지난달 <b>${L.cups.toLocaleString()}잔</b> · 매출 ${won(L.rev)} · <b class="${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</b>${L.theft > 30 ? ` · <b class="bad">먹튀 ${L.theft}잔</b>` : ""}` : "다음 달부터 기계가 일해요"}${lowAp ? ` · <b class="bad">점검 ${Math.round(st.ap * 10) / 10}/${Math.round(n * 10) / 10}</b>` : ""}</span>`;
    return fold("uc-" + st.id, sum, `<div class="body"><div class="row"><div class="grow"><div class="nm">${esc(st.name)}</div><div class="tiny"><span class="tag">${st.machine === "buy" ? "머신 구매" : "머신 렌탈"}</span><span class="tag">${st.bean ? "스페셜티" : "가성비 원두"}</span>${st.cctv ? '<span class="tag green">CCTV</span>' : ""}${st.broken ? '<span class="tag red">머신 고장</span>' : ""}</div></div><div style="text-align:right"><div class="gold" style="font-weight:900">★ ${st.rating.toFixed(2)}</div><div class="tiny muted">${st.size}평 · 경쟁 ${st.comp}곳</div></div></div>
    ${L ? `<div class="kv"><div><div class="k">한 달 잔</div><div class="v">${L.cups.toLocaleString()}잔</div></div><div><div class="k">먹튀</div><div class="v ${L.theft > 30 ? "bad" : ""}">${L.theft}잔</div></div><div><div class="k">지난달 순익</div><div class="v ${L.rev - L.cost >= 0 ? "good" : "bad"}">${won(L.rev - L.cost)}</div></div></div>` : '<div class="tiny muted">다음 달부터 기계가 일해요</div>'}
    <div class="row wrap small"><span>월세 ${won(st.rent)}</span><span class="grow"></span><span class="muted">아메리카노</span><div class="stepper"><button data-ucprice="${st.id}:-0.01">−</button><b>${Math.round(st.price * 10000).toLocaleString()}원</b><button data-ucprice="${st.id}:0.01">+</button></div></div>${UCSU.priceLine({ S }, st)  }
    <div class="row wrap"><span class="small">점검 <b class="${U.agent || st.ap >= n ? "good" : "bad"}">${U.agent ? "대행" : `${Math.round(st.ap * 10) / 10}/${Math.round(n * 10) / 10}`}</b></span><span class="grow"></span>${D.UC_SHELF_ON ? UCSH.focusBtns({ S }, st)   : U.agent ? "" : `<button class="btn sm" data-act="uc_check" data-arg="${st.id}">점검 ⚡1</button>`}<button class="btn sm" data-act="uc_promo" data-arg="${st.id}">홍보 ⚡1</button>${GT.bean || st.bean ? `<button class="btn sm" data-ucbean="${st.id}">${st.bean ? "가성비로" : "스페셜티로"}</button>${ucNw("bean")}` : ""}</div>
    ${UCSH.shelfBox({ S, esc, won }, st)  }
    ${BZ2U.card(jctx(), "ucafe", st)  }${UC.chRows(S, st).map((x) => `<div class="row wrap tiny"><span class="muted">${esc(x.k)}</span><span class="${x.bad ? "bad" : ""}">${esc(x.v)}</span><span class="grow"></span>${x.btn ? `<button class="btn sm" data-${x.btn[0]}="${st.id}">${esc(x.btn[1])}</button>` : ""}</div>`).join("")  }
    ${D.BIZ2_ON ? "" : more("매장 양도 · 더 보기", `<div class="row"><span class="grow tiny muted">장사를 접고 매장을 넘겨요.</span><button class="btn sm danger" data-ucclose="${st.id}">양도</button></div>`)}</div>`, true  , "room", lowAp ? `<button class="btn sm" data-act="uc_check" data-arg="${st.id}">점검 ⚡1</button>` : ""); };
   
  const pickSel = () => U.stores.find((x) => x.id === ui.ucSel) || U.stores[0];
  let sel = pickSel(); ui.ucSel = sel ? sel.id : null;
  const scene = tycoonScene(S, "ucafe", { sel: ui.ucSel, onSel: (id) => { ui.ucSel = id; ucShow(); } });
  if (!U.stores.includes(sel)) { sel = pickSel(); ui.ucSel = sel ? sel.id : null; }  
  const tabs = U.stores.length > 1 ? `<div class="prtabs" role="tablist" aria-label="매장">${U.stores.map((x, i) => `<button type="button" role="tab" class="${x === sel ? "on" : ""}" aria-selected="${x === sel}" data-ucsel="${esc(x.id)}">${esc(String(x.name || "").split(" ")[0] || `${i + 1}호`)}</button>`).join("")}</div>` : "";
  return `${scene}${boardHead("ucafe")}<div class="card"><h3>무인카페 <small>${U.stores.length}곳</small></h3>
    <div class="kv"><div><div class="k">지난달 순이익</div><div class="v ${last >= 0 ? "good" : "bad"}">${won(last)}</div></div>${U.agent || U.stores.length >= 2 ? `<div><div class="k">관리 대행</div><div class="v">${U.agent ? "계약 중" : "없음"}</div></div>` : ""}${U.beanUp ? `<div><div class="k">원두값 급등</div><div class="v bad">${U.beanUp}개월</div></div>` : ""}</div>
    ${more("머신·원두·먹튀 자세히", `<div class="tiny muted">기계가 일하고 나는 새벽에 청소·재고를 채워요. 머신을 사면 처음에 비싸지만 매달 렌탈비가 없고 맛이 조금 더 좋아요. 렌탈은 고장 나도 수리가 공짜예요. 여름 아이스가 성수기, 겨울은 비수기. CCTV와 결제 경보는 개업할 때 같이 달려요. 한 잔 가격을 올리면 잔 수가 줄어요.</div>`)}</div>
  <div class="acts" style="padding:0">${actRows([...(UCP.live(S) ? ["uc_dawn"] : [])  , "uc_search", ...((U.agent || U.stores.length >= 2) && GT.agent ? [["uc_agent", undefined, U.agent ? "관리 대행 해지" : `관리 대행 계약(매장당 월 ${won(Math.round(40 * SYN.pi(S)))}, 투잡 칸 +1)`  , U.agent ? "대행비가 안 나가요. 청소·재고는 다시 내가 챙기고, 투잡 칸이 하나 줄어요" : undefined]] : [])]).replace("매장당 월 40만에", `매장당 월 ${won(Math.round(40 * SYN.pi(S)))}에`)  }${U.stores.length >= 2 && !U.agent ? ucNw("agent") : ""}</div>${UCSH.boardRow({ S, esc, won })  }
  ${(() => { const pn = GT.ops ? SP.ucPanels(spc()) : ""; return pn ? fold("uc-ops", `<span class="tjx-s1"><b>운영 설정</b>${ucNw("ops")}<span class="tiny muted">영업 시간·원두 재고</span></span><span class="tjx-s2">${SP.ucOpsSum(spc())}</span>`, `<div class="tjx-ops">${pn}</div>`, false, "tjx-opsbox") : ""; })()}
  ${UCSH.mapCard({ S, esc, won })  }${GT.deck ? UCSU.deckCard({ S, esc, won }) : ""}${U.stores.length > 1 && ucNw("tabs") ? `<div class="tiny">${ucNw("tabs")}</div>` : ""}${tabs}${sel ? store(sel) : ""}
  ${U.listings.length ? ((h) => (U.stores.length ? fold("uc-new", `<span class="tjx-s1"><b>새 매장 낼 자리</b><span class="tiny muted">${U.listings.length}곳 봐 뒀어요</span></span>`, `<div class="body">${h}</div>`, false, "room") : `<div class="sec">새 매장 낼 자리<span class="muted small">${U.listings.length}곳</span></div>${h}`))(`${((f) => U.listings.slice(0, 2).map(f).join("") + more(`자리 더 보기 ${U.listings.length - 2}`, U.listings.length > 2 ? U.listings.slice(2).map(f).join("") : ""))((l) => { const A = D.UC_AREAS[l.ak], qr = UC.quote(S, l, { machine: "rent" }), qb = UC.quote(S, l, { machine: "buy" }); return `<div class="room"><div class="body"><div class="nm">${esc(A.n)} ${l.size}평</div>${A.risk ? `<div class="tiny bad">⚠ ${esc(A.risk)}</div>` : ""}${UCSU.areaLine({ S }, l.ak)}<div class="small">보증금 ${won(l.dep)} · 월세 <b>${won(l.rent)}</b> · 권리금 ${won(l.key)} · 유동인구 ${"●".repeat(Math.round(l.traffic * 3))} · 경쟁 ${l.comp}곳${l.cnt ? ` · 세어 보니 하루 <b>${l.cnt}잔</b>쯤` : ""}</div>${((sv) => (sv ? `<div class="tiny gold"><span class="tag gold">업의 이해도 덕분</span> 유동 지수 <b>${sv.traffic.toFixed(2)}</b>(이 상권 평균 ${sv.vs >= 0 ? "+" : "−"}${Math.abs(sv.vs)}%) · 경쟁을 넣은 예상 약 <b>${sv.cups.toLocaleString()}잔</b>/월</div>` : ""))(UC.undSurvey(S, l))  }
      <div class="row wrap" style="margin-top:6px"><button class="btn sm" data-uccon="${l.id}:rent">새 매장 열기 · 머신 렌탈 (${won(qr.total)})</button><button class="btn sm gold" data-uccon="${l.id}:buy">새 매장 열기 · 머신 구매 (${won(qb.total)})</button></div></div></div>`; })}`) : ""}${UCSU.stageCard({ S, esc })}`;
}
 
function pgGrad() {
  const G = S.grad; if (!G) return '<div class="card muted">대학원에 다니지 않아요.</div>';
  const g = D.GRADS[G.k], left = Math.max(0, g.months - (S.t - G.t0));
  return `<div class="card"><h3>${esc(g.n)} <small>${G.done ? "졸업" : `${left}개월 남음`}</small></h3><div class="small muted">${esc(g.desc)}</div>
    <div class="kv" style="margin-top:8px"><div><div class="k">수업</div><div class="v">${G.n}/${g.need}</div></div><div><div class="k">등록금</div><div class="v">월 ${won(g.fee)}</div></div><div><div class="k">행동력</div><div class="v">${G.done ? "0" : "−1"}</div></div></div>
    ${meter(G.n, g.need, "var(--blue)")}
    <div class="tiny muted" style="margin-top:6px">${G.done ? "졸업했어요. 학위 효과가 계속 남아요." : `30개월 안에 수업 ${g.need}번을 채우면 졸업이에요. 졸업하면 ${Object.entries(g.done).map(([k, v]) => `${D.STATS[k]} +${v}`).join(", ")}. 모자라면 한 학기씩 늘어나요.`}</div></div>
  ${G.done ? "" : `<div class="acts" style="padding:0">${actRow("grad_class")}</div>`}`;
}
 
const HOBBY_BG = { run: "riverside", climb: "gym", book: "library", mentor: "center", photo: "popup", wine: "rooftop", board: "cafe", cook: "home", camp: "camp", band: "pub", travel: "airbnb", tarot: "gallery", flower: "gallery", soccer: "pub", code: "cowork", write: "cafe", lingo: "cafe" };  
const hbBg = (id) => (SJ.hbOnline(S) ? "online" : HOBBY_BG[id] || "cafe");  
function pgHobby() {
  const hb = S.hb, max = SJ.hbMax(S);
  const mine = hb.joined.map((id) => {
    const h = D.HOBBIES[id], lv = SJ.hbLv(S, id), nx = D.HOBBY_LV[lv + 1], ppl = S.spot["hb_" + id] || [], went = hb.lastT[id] === S.t;
    const jobs = h.jobs.filter((j) => !SJ.closed(S, j)).map((j) => SJ.isFound(S, j) ? `<b class="good">${esc(D.SIDEJOBS[j].n)}✓</b>` : `${esc(D.SIDEJOBS[j].n)} ${Math.round(S.sj.int[j] || 0)}%`).join(", ");
    return `<div class="spot pl" data-spotbox="hb_${id}">${placeStage(hbBg(id), `${esc(h.n)} <span class="tag gold">${D.HOBBY_LV[lv].n}</span>${SJ.hbOnline(S) ? ' <span class="tag">화상</span>' : ""}`, ppl, `출석 ${hb.cnt[id] || 0}${nx ? `/${nx.need}` : ""}${ppl.length && !SJ.hbOnline(S) ? ` · ${ppl.length}명 나옴` : ""}`, SJ.hbOnline(S) ? "short a6vd" : "short")}
      <div class="tiny muted">${esc(h.desc)} · ${lv >= SJ.HB_LEAD ? "운영진이라 회비 없음" : `회비 월 ${SJ.hbFee(S, id)}만`}</div><div class="tiny">발견할 수 있는 투잡: ${jobs}</div>

      <div class="acts">${went ? '<div class="tiny good">이번 달 모임 다녀옴</div>' : actRow("hb_go", id, SJ.hbOnline(S) ? "화상 모임 들어가기" : /모임$/.test(h.n) ? `${h.n} 가기` : `${h.n} 모임 가기`)}<div class="row"><span class="grow tiny muted">출석이 쌓이면 단골 → 고인물 → 운영진 → 모임장. 고인물은 모임에 나온 사람을 한 명씩 알게 되고, 운영진은 회비가 없고 운영진 일을 맡아요. 모임장은 나온 사람을 다 알고, 취미를 하나 더 할 수 있어요.${h.jobs.includes("pr") ? " 모임장이 되면 모임이 내 파티룸을 빌려요." : ""}</span><button class="btn sm danger" data-hbleave="${id}">탈퇴</button></div></div></div>`;
  }).join("");
  const others = Object.entries(D.HOBBIES).filter(([k]) => !hb.joined.includes(k));
  return `<div class="card"><h3>취미 <small>${hb.joined.length}/${max}개</small></h3><div class="small muted">취미에서 인연을 만나고, <b class="gold">투잡을 발견</b>하기도 해요. 갈 때마다 멘탈과 능력치가 오르고, 운동 계열은 체력이 붙어요. 회비는 안 가도 나가요.</div></div>
  ${mine || '<div class="card muted small">아직 다니는 취미가 없어요. 아래에서 골라 보세요.</div>'}
  ${((pk) => hb.joined.length >= max ? fold("hb-more", `<span class="tjx-s1"><b>다른 취미 ${others.length}개</b></span><span class="tjx-s2">지금은 ${hb.joined.length}/${max}개로 꽉 찼어요. 하나를 탈퇴하면 고를 수 있어요.</span>`, `<div class="tjx-ops">${pk}</div>`, false, "tjx-opsbox") : `<div class="sec">가입할 수 있는 취미</div>${pk}`)(`<div class="pick">${others.map(([k, h]) => `<button data-hbjoin="${k}" ${hb.joined.length >= max ? "disabled" : ""}><b>${esc(h.n)}</b><span class="tiny muted">월 ${h.fee}만 · ${Object.keys(h.stat).map((s) => `${D.STATS[s]}+`).join(" ") || ""}${h.hpMax ? " 체력+" : ""}</span><span class="tiny muted">투잡 단서: ${h.jobs.filter((j) => !SJ.closed(S, j)).map((j) => esc(D.SIDEJOBS[j].n)).join(", ")}</span><span class="tiny muted">회원 ${SJ.members(S, k).length}명</span></button>`).join("")}</div>`)}`;
}

 
function pgFamily() {
  const fam = S.fam, sp = fam.spouse && E.CHAR[fam.spouse];
  return `<div class="card"><h3>가족 <small>행복 ${Math.round(fam.happy)}</small></h3>${meter(fam.happy, 100, "var(--purple)")}
    ${sp ? `<div class="row" style="margin-top:8px"><button data-char="${fam.spouse}" class="fpic">${img(faceSrc(fam.spouse, "blush"))}</button><div class="grow"><b>${esc(sp.name)}</b> <span class="tag pink">${esc(fam.spouseType)}</span><div class="tiny muted">결혼 ${Math.floor((S.t - fam.marriedT) / 12)}년 차 · 배우자 수입 월 ${won(E.spouseIncome(S))}${E.spouseStat(S) ? " · " + esc(E.spouseStat(S)) : ""}</div></div></div>` : ""}${E.leaveStat(S) ? `<div class="tiny muted" style="margin-top:6px">나 · ${esc(E.leaveStat(S))}</div>` : ""}
    ${KU.famFrame(S)}${KU.planRow(S)}
    <div class="row wrap" style="margin-top:8px">${E.kidAid(S) ? `<span class="tag gold">나라 지원 달마다 ${E.kidAid(S)}만</span>` : ""}<span class="tag">부모님 건강 ${Math.round(fam.parents)}</span><span class="tag">${esc(D.HOUSING[S.house.type]?.n || "")}</span></div>
    <div class="tiny muted" style="margin-top:6px">아이는 행동력을 가져간다(0~1세 −3, ~6세 −2, ~12세 −1 · 모두 합쳐 −4까지). 아이 얼굴을 누르면 아이 창이 열려요. 가족 행복이 20 아래로 ${E.D.LOVE_TENSION_ON && fam.spouse ? `${E.famLimit(S)}개월 가면 이혼(그 전에 위기 장면이 두 번 온다)` : "8개월 가면 이혼"}.</div></div>
  <div class="acts" style="padding:0">${actRow("family_time")}${fam.kids.length ? actRow("kids_play") : ""}${actRow("visit_parents")}${actRow("house_search")}</div>`;
}

 
function pgPeople() {
  const known = Object.keys(S.rel).filter((id) => E.CHAR[id]);
  const F = { old: (id) => !!ALM.groupOf(S, id), all: () => true, love: (id) => S.rel[id].lover || S.rel[id].spouse || (E.heartOpen(S, id) && (S.rel[id].aff >= 50 || !!LVX.lukeOf(S, id))),   friend: (id) => S.rel[id].aff >= 45, helper: (id) => E.CHAR[id].helper && E.CHAR[id].helper.effect !== "none", client: (id) => S.rel[id].client || E.CHAR[id].customer };
  const list = known.filter(F[ui.filter] || F.all).sort((a, b) => (S.rel[b].spouse - S.rel[a].spouse) || (S.rel[b].lover - S.rel[a].lover) || S.rel[b].aff - S.rel[a].aff);
  const fam = S.fam;
   
  const info = ui.osInfo === "people" ? `<div class="card os-info">${lvtOn() ? `<div class="small muted">지도에서 사람을 만나 말을 걸면 인연이 돼요. 친해질수록 이야기가 열리고, 45 이상이면 투잡을 도와 달라고 부탁할 수 있어요(60 이상이면 확실). 설레는 사람의 마음은 숫자 대신 표정과 답장(신호)으로만 보여요. 가까워졌어도 오래 말을 안 하면 뜨뜻미지근해져요. 연인은 한 달만 못 만나도 서운해해요.</div>` : `<div class="small muted">지도에서 사람을 만나 말을 걸면 인연이 돼요. 호감 20·45·70에서 이야기가 열리고, 45 이상이면 투잡을 도와 달라고 부탁할 수 있어요(60 이상이면 확실). 연인은 두 달 넘게 데이트를 안 하면 멀어져요.</div>`}
    <div class="small" style="margin-top:6px">아는 사람 ${known.length}명 · 이번 판 등장 ${S.cast.length}명 · 인물 도감 ${PD.dexCount(meta(), E.CHAR)}/${PD.dexTotal(meta(), E.CHAR, S)}</div>
    ${fam.spouse || fam.kids.length ? `<div class="row wrap os-tags" style="margin-top:6px">${fam.spouse ? `<span class="tag pink">배우자 ${esc(E.CHAR[fam.spouse].name)} · ${esc(fam.spouseType)}</span>` : ""}${fam.kids.map((k) => `<span class="tag green">${esc(k.name)} ${Math.floor((S.t - k.born) / 12)}살</span>`).join("")}<span class="tag">가족 행복 ${Math.round(fam.happy)}</span>${E.kidAid(S) ? `<span class="tag gold">나라 지원 달마다 ${E.kidAid(S)}만</span>` : ""}<span class="tag">부모님 건강 ${Math.round(fam.parents)}</span></div>` : ""}</div>` : "";
  return `${FDU.strip({ ...f4Ctx(), face: (id) => img(faceSrc(id, "smile")) })}<div class="os-chiprow"><div class="filters hscroll">${[["all", `전체 ${known.length}`], ["love", "연애"], ["friend", "친한 사이"], ["helper", "조력 가능"], ["client", "손님"], ...(known.some((id) => ALM.groupOf(S, id)) ? [["old", "옛 회사"]] : [])].map(([k, n]) => `<button class="${(ui.filter || "all") === k ? "on" : ""}" data-filter="${k}">${n}</button>`).join("")}</div><button class="os-ib${info ? " on" : ""}" data-osinfo="people" aria-label="설명 보기">${ic("info")}</button></div>${info}
  ${list.length ? (() => { const h0 = (id) => Math.round(S.rel[id].aff / 20) <= 0 && !S.rel[id].lover && !S.rel[id].spouse, L1 = list.filter((id) => !h0(id)), L0 = list.filter(h0); return `${L1.length ? `<div class="os-plist">${L1.map(personRow).join("")}</div>` : ""}${L0.length ? `<details class="os-pfold"${L1.length ? "" : " open"}><summary>아직 인사만 한 ${L0.length}명 ▾</summary><div class="os-plist">${L0.map(personRow).join("")}</div></details>` : ""}`; })() : `<div class="card muted">${known.length ? "이 분류에 맞는 사람이 아직 없어요." : "아직 아는 사람이 없어요. 지도에서 '???'에게 말을 걸어 보세요."}</div>`}`;
}
 
function personRow(id) {
  const c = E.CHAR[id], x = S.rel[id] || {};
  const g = ALM.groupOf(S, id), job = c.team && c.jobOut && !CTM.isNowMate(S, id) ? c.jobOut : E.HL.jobOf(S, id);  
  const role = (x.spouse ? "배우자" : x.lover ? "연인" : x.helper ? (c.helper?.role || "조력자") : g ? job.replace(/^우리 (팀|회사) ?/, "") : job) + (g && !x.spouse ? ` · 옛 회사 ${g.name}${g.lost ? " · 연락 끊김" : ""}` : "");
  return `<button class="os-prow${x.lover || x.spouse ? " love" : ""}" data-char="${id}"><span class="os-pf">${img(faceSrc(id, exprFor(id)))}</span><span class="os-pt"><b>${esc(c.name)}</b><span class="os-pr">${esc(role)}${x.deja ? " · 전생 인연" : ""}</span><span class="os-pm">${relMark(id, x.aff)}</span></span></button>`;
}

 
 
function wearNext() {
  if (!S) return null; const W = IT_.WEAR;
  if (S.wearSeen === undefined) { S.wearSeen = {}; for (const id in W) if (IT_.owned(S, id)) S.wearSeen[id] = S.t; return null; }
  return Object.keys(W).find((id) => IT_.worn(S, id) && S.wearSeen[id] === undefined) || null;  
}
function wearShow() {
  const id = wearNext(); if (!id || S.pending || S.over || S.ended || $modal.innerHTML || document.querySelector(".cine, .a6w")) { if (S?.ob && !ui.obBusy) obAfter(); return; }  
  S.wearSeen[id] = S.t; save();
  const W = IT_.WEAR[id], av = S.me?.avatar, have = (GDATA.ME_PICS || {})[av] || [], k = [W.pic, "mirror", "ootd"].find((x) => have.includes(x));
  if (!k || E.ageNow(S) > 41) return toast([], W.line);
  showCine({ k: "wear", img: `img/me/${av}_${k}.webp`, cg: true, people: [], title: IT_.BY[id].n, line: W.line, when: `${E.ymLabel(S)} · ${E.ageNow(S)}세`, tag: "착용" }, () => render());
}
 
function wearRow() {
  const L = Object.keys(IT_.WEAR).filter((id) => IT_.worn(S, id)); if (!L.length) return "";  
  return `<span class="os-wear" style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;opacity:1"><i style="font-style:normal;font-size:12px;opacity:.8">착용 중</i>${L.map((id) => `<i style="font-style:normal;font-size:12px;font-weight:700;padding:1px 7px;border-radius:999px;background:#ffd25e33;border:1px solid #ffd25e77;color:#ffe9a8">${esc(IT_.BY[id].n)}</i>`).join("")}</span>`;
}

 
 
 
 
const ME_TABS = [["sum", "요약"], ["money", "돈"], ["stat", "능력치"], ["bag", "가방"], ["log", "기록"]];
function pgMe() {
  const tab = ME_TABS.some(([k]) => k === ui.meTab) ? ui.meTab : "sum";
  const seg = `<div class="os-seg" role="tablist">${ME_TABS.map(([k, n]) => `<button role="tab" aria-selected="${k === tab}" class="${k === tab ? "on" : ""}" data-metab="${k}">${n}</button>`).join("")}</div>`;
  return seg + ({ sum: meSum, money: meMoney, stat: meStat, bag: () => CU.bagTab(gcx()), log: meLog }[tab])();
}
function meSum() {
  const f = E.fireInfo(S), h = S.hist.at(-1), meB = bodySrc("me", myExpr(), "half"), job = S.co.quit || S.co.fired ? "전업 사장님" : `${S.co.name} ${D.RANKS[S.co.rank].n}`;
  const sgn = (v) => `${v >= 0 ? "+" : "−"}${won(Math.abs(Math.round(v)))}`, net = S.lastNet ?? 0;
  const pp = E.parentPay ? E.parentPay(S).amt : 0, live = E.livingCost(S) + E.housingCost(S) + pp, lp = Math.round(E.loanPay(S));
  const flow = [["월급", h ? sgn(h.sal || 0) : "-", "good"], ["투잡 순수익", h ? sgn(h.side || 0) : "-", h && h.side < 0 ? "bad" : h && h.side > 0 ? "good" : ""], [pp ? "생활비·집·부모님" : "생활비·집", "−" + won(live), "bad"], ["대출 이자·상환", lp ? "−" + won(lp) : "0만", lp ? "bad" : ""], ["투자 계좌", won(S.invest), ""], ["지난달 손익", sgn(net), net >= 0 ? "good" : "bad"]];
  return `<div class="os-meh" style="background-image:url(${bgUrl("home") || ""})">${meB ? img(meB, "body", "나") : img(meSrc(myExpr()), "face", "나")}<div class="cap"><b>${esc(S.me.name)}</b><span>${E.ageNow(S)}세 · ${esc(job)}</span><span>명성 ${Math.round(S.fame || 0)}</span>${wearRow()}</div></div>
  <div class="card os-fire"><div class="os-fh"><b>파이어 계산</b><b class="gold">${Math.round(f.ratio * 100)}%</b></div>${meter(f.ratio, 1, "linear-gradient(90deg,#f5a524,#5fe0a0)")}
    <div class="os-n4"><div><span>순자산</span><b class="gold">${wonS(f.nw)}</b></div><div><span>목표${S.fam.spouse ? "(결혼)" : ""}</span><b>${wonS(f.need ?? f.target)}</b></div><div><span>월 지출 전체</span><b>${wonS(f.spend)}</b></div><div><span>기한 ${RD.endAgeOf(S)}세</span><b>${Math.max(0, RD.endAgeOf(S) - E.ageNow(S))}년 남음</b></div></div>${f.cover > 0.005 ? `<div class="tiny muted" style="margin-top:6px">투잡 덕에 목표 ${wonS(f.target)} → <b class="gold">${wonS(f.need)}</b> (${Math.round(D.INV2.fire.cut * f.cover * 100)}% 낮아짐)<br>${[f.hands > f.spend * D.INV2.fire.lo ? `맡겨 둔 수입 월 ${won(f.hands)} · 생활비의 ${(f.hands / Math.max(1, f.spend)).toFixed(1)}배` : "", f.own > 0 ? `직접 뛰어 두 해 연속 남긴 돈 월 ${won(f.own)}` : ""].filter(Boolean).join(" + ")}</div>` : ""}
    ${f.ready ? `<button class="btn gold" style="width:100%;margin-top:8px;padding:10px" data-fire>파이어 선언하기 (${E.ageNow(S)}세)</button>` : ""}${S.fireAt ? `<div class="tag gold" style="margin-top:6px">${S.fireAt}세 파이어 달성 · ${RD.endAgeOf(S)}세까지 더 달리는 중</div>` : ""}</div>
  ${LFU.cards(f4Ctx())}
  <div class="os-mbtns"><button class="btn gold" data-metab="money">투자하기</button><button class="btn" data-metab="money">대출${E.debt(S) > 0 ? ` <b class="bad">${wonS(E.debt(S))}</b>` : ""}</button><button class="btn" data-money>가계부</button></div>
  <div class="card os-flow"><div class="os-fh"><b>한 달 흐름</b><span class="muted">월급·투잡은 지난달, 나머지는 매달</span></div><div class="os-fl">${flow.map(([k, v, c]) => `<div><span>${k}</span><b class="${c}">${v}</b></div>`).join("")}</div></div>`;
}
function meMoney() {
  return `<div class="card"><h3>투자·대출</h3><div class="kv a6c-kvw"><div><div class="k">투자(ETF)</div><div class="v">${won(S.invest)}</div></div>${E.debt(S) > 0 ? `<div><div class="k">대출 합계</div><div class="v bad">${won(E.debt(S))}</div></div><div><div class="k">월 이자·상환</div><div class="v">${won(Math.round(E.loanPay(S)))}</div></div>` : ""}</div>
    ${!E.investOpen(S) ? `<div class="tiny muted">아직은 통장만 들여다보는 중 · 모은 돈 ${won(Math.round(S.cash + S.invest))}</div>`   : `<div class="sec" style="margin-top:8px">투자 조절</div><div class="row wrap">${[1000, 5000, 10000].map((v) => `<button class="btn sm" data-inv="${v}">+${won(v)}</button>`).join("")}</div><div class="row wrap" style="margin-top:4px">${[1000, 5000, 10000].map((v) => `<button class="btn sm" data-inv="-${v}">−${won(v)}</button>`).join("")}<button class="btn sm" data-inv="all">전부 빼기</button></div><div class="row wrap" style="margin-top:4px;align-items:center;gap:4px"><input id="a6invN" type="number" inputmode="numeric" min="1" step="100" placeholder="금액(만 원)" aria-label="투자 금액, 만 원 단위" style="width:7.5em;padding:4px 6px;border-radius:8px;border:1px solid var(--line,#ccc);font:inherit"><button class="btn sm" data-invn="1">넣기</button><button class="btn sm" data-invn="-1">빼기</button></div>`}
    <div class="tiny muted" style="margin-top:4px">${D.INV2_ON ? `시장은 길게 보면 해마다 ${D.INV2.guide}%쯤, 새는 몫을 빼면 보통 ${D.INV2.net}%쯤.${S.invest > 0 ? ` 투자 버릇: ${(() => { const h = E.invHabitOf(S); return h <= 0.85 ? "차분한 편" : h < 1.1 ? "보통" : "자주 사고파는 편"; })()} · 잦은 매매로 새는 돈 연 ${E.invLeak(S)}%p.` : ""}` : "월 평균 +0.55%, 흔들림 큼."}${S.loans.length ? ` 대출: ${S.loans.map((l) => `${l.n} ${won(l.amt)}(${(l.rate * 100).toFixed(1)}%)`).join(", ")}` : ""}</div>
    <button class="btn" style="width:100%;margin-top:8px" data-money>가계부 · 내 돈 상황 자세히</button></div>
  <div class="card"><h3>파이어 조건</h3><div class="tiny muted">순자산이 목표(혼자 ${E.fireTargets(S).single / 10000}억, 결혼하면 ${E.fireTargets(S).married / 10000}억)에 닿으면 파이어를 선언할 수 있어요. ${LFU.oldLine(S, won)}${D.INV2_ON ? `투잡이 생활비를 덮어 주는 만큼 목표가 내려가요(가장 많이 ${Math.round(D.INV2.fire.cut * 100)}%). 매니저·대행처럼 맡겨 둔 수입은 생활비를 넘는 몫부터 치고, 생활비의 ${D.INV2.fire.hi}배면 가장 많이 내려가요. 직접 뛰어 번 돈은 손을 떼면 줄어드니 두 해 연속으로 남긴 만큼의 일부만 쳐요. 모두 가계부에 실제로 남은 돈으로 재요.` : "매니저가 굴리는 파티룸이나 VOD처럼 저절로 들어오는 사업 수입이 생활비를 넘으면 목표의 60%만 모아도 돼요."}</div></div>
  ${TXU.noteCard(S, esc, won)  }
  <div class="card"><h3>삶 <small>${esc(D.HOUSING[S.house.type]?.n || "")}${S.house.value ? " · " + won(S.house.value) : ""}</small></h3>
    <div class="acts" style="padding:0">${actRow("house_search")}</div></div>`;  
}
function meStat() {
  return `<div class="card"><h3>능력치 <small>최대 200 · ${esc(D.MAJORS[S.me.major]?.n || "")} · ${esc(D.JOBS[S.me.job]?.n || "")}</small></h3><div class="radarbox">${radar([{ v: S.st, c: "#f5c04e" }])}</div>${more("능력치 막대·구간 자세히", D.STAT_KEYS.map((k) => { const zi = D.STAT_CURVE.indexOf(E.statZone(S.st[k])), bk = E.brkOn(S, k); return `<div class="statrow stz"><span>${D.STATS[k]}</span>${meter(S.st[k], D.STAT_MAX, k === "body" ? "var(--green)" : "var(--blue)")}<b>${Math.round(S.st[k])}</b><i class="zb z${zi}${bk ? " bk" : ""}">${D.STAT_CURVE[zi].n}${bk ? "·돌파" : ""}</i></div>`; }).join(""))}<details class="stwhere"><summary>오르는 곳 자세히 ▾</summary>${D.STAT_KEYS.map((k) => `<div><b>${D.STATS[k]}</b> <span class="kindtag ${D.STAT_KIND[k]}">${D.STAT_KIND_N[D.STAT_KIND[k]].n}</span> ${D.STAT_WHERE[k]}${E.brkOn(S, k) ? ` <span class="gold">돌파 중(~${S.brk[k] - S.t + 1}달)</span>` : ""}</div>`).join("")}<div class="muted">100부터 더디고 150부터는 스승·큰 성공·아이템 같은 돌파 계기가 있어야 잘 올라요. 같은 방법만 석 달 하면 덜 올라요.</div></details>
    ${more("스태미너·행동력 계산 자세히", `<div class="tiny muted">스태미너는 매달 쓰는 기력이에요. 최대 스태미너 = 60 + 체력×0.6(지금 ${S.hpMax}). 행동력 = 4 + 스태미너÷13 + 체력÷50${D.RANKS[S.co.rank].ap ? ` ${D.RANKS[S.co.rank].ap}(직급)` : ""}${E.kidsAp(S) ? ` −${E.kidsAp(S)}(육아)` : ""}${E.spouseAp(S) ? ` ${E.spouseAp(S) > 0 ? "+" : "−"}${Math.abs(E.spouseAp(S))}(${E.spouseAp(S) > 0 ? "배우자 도움" : "배우자 반대"})` : ""}${E.kidMotiveAp(S) ? ` +${E.kidMotiveAp(S)}(아이 보며 힘내기)` : ""}${E.respAp?.(S) ? ` +${E.respAp(S)}(책임감)` : ""}${S.co.remote ? " −1(지방 근무)" : ""}. 체력과 감각은 30대 중반부터 조금씩 떨어지니 운동과 구경으로 챙겨 주세요.</div>`)}</div>
  ${(() => { const fd = `<div class="tiny muted">별점 높은 파티룸, 컨설팅 Lv4~5, 인별·너튜브 팔로워가 명성을 올려요. 명성이 높을수록 문의·협찬·강의료가 오르고, 큰 판(가맹·VIP·AI 플랫폼)이 열려요. ${BIG.isFull(S) ? "지금 전업(온잡)이라 명성이 30% 빨리 올라요." : "회사를 나와 전업하면 판이 더 커져요."}</div>`; return (S.fame || 0) < 10 ? `<div class="card" style="padding:6px 12px">${more(`<b>명성 ${Math.round(S.fame || 0)}</b> · 올리는 법`, fd)}</div>` : `<div class="card"><h3>명성·온잡 <small>명성 ${Math.round(S.fame || 0)}/100</small></h3>${meter(S.fame || 0, 100, "var(--purple)")}${more("올리는 법 자세히", fd)}</div>`; })()}
  ${UNDU.meCard(S)}
  <div class="card"><h3>성향 카드 <small>숨은 특성은 그 일을 시작하면 공개</small></h3><div style="display:flex;flex-direction:column;gap:6px">${S.me.traits.map((id) => traitCard(D.TRAITS.find((t) => t.id === id), true)).join("")}</div></div>
  <div class="card"><h3>특전 카드 <small>큰 일을 해내면 받아요 · 다음 인생에 1장 가져가기</small></h3>${(S.me.perks || []).length ? `<div style="display:flex;flex-direction:column;gap:6px">${S.me.perks.map((id) => traitCard(D.CARD(id), true)).join("")}</div>` : ""}${(() => { const L = D.PERKS.filter((p) => p.test && !(S.me.perks || []).includes(p.id)).map((p) => `<span class="chip">🔒 ${esc(p.got)}</span>`); return `<div class="chips" style="margin-top:6px">${L.slice(0, 3).join("")}</div>${more(`전체 보기 ${L.length - 3}`, L.length > 3 ? `<div class="chips">${L.slice(3).join("")}</div>` : "")}`; })()}</div>`;
}
function meLog() {
  const h = S.hist.slice(-60);
  const spark = (key, color) => { if (h.length < 2) return ""; const vs = h.map((x) => +x[key] || 0); const mn = Math.min(...vs, 0), mx = Math.max(...vs, 1); const pts = vs.map((v, i) => `${(i / (vs.length - 1) * 300).toFixed(1)},${(78 - (v - mn) / (mx - mn) * 74).toFixed(1)}`).join(" "); return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>`; };
  return `<div class="card"><h3>기록 <small>순자산(금색)·투잡 수익(초록)</small></h3><svg class="spark" viewBox="0 0 300 80" preserveAspectRatio="none">${spark("nw", "#f5c04e")}${spark("side", "#5fe0a0")}</svg>
    ${(() => { const lr = (l) => `<div><span>${l.age}세 ${l.cal}월</span><span class="lt" style="color:var(--fg)" title="${esc(l.text)}">${esc(l.text)}</span></div>`, L = S.log.slice(0, 40); return `<div class="logl">${L.slice(0, 6).map(lr).join("")}</div>${more(`더 보기 ${L.length - 6}`, L.length > 6 ? `<div class="logl">${L.slice(6).map(lr).join("")}</div>` : "")}`; })()}</div>
  <div class="row" style="flex-wrap:wrap;gap:6px"><button class="btn sm" style="white-space:nowrap" data-album>인생 앨범 ${(meta().album || []).length}장</button><span class="grow"></span><span class="tiny muted">${SLOT}번 칸 · 자동 저장${ST.isServer() ? "(계정)" : "(이 브라우저)"} · 저장 칸·새 인생은 설정에서</span></div>`;  
}

 
 
 
const SHY_RE = /시크|도도|수줍|무뚝뚝|차분|과묵|냉정|건조|덤덤|소심|예민|깐깐|원칙/, OPEN_RE = /유쾌|털털|낙천|엉뚱|발랄|호탕|솔직|허당|다정/;
function knowLv(id) {
  const x = S.rel[id] || {}, c = E.CHAR[id] || {}; if (S.rel[id]) x.mx = Math.max(x.mx || 0, Math.round(x.aff || 0));
  const v = x.spouse || x.lover ? 100 : Math.max(x.mx || 0, x.bond ? 40 : 0), p = (c.personality || []).join(" "), d = SHY_RE.test(p) ? 8 : OPEN_RE.test(p) ? -6 : 0;
  return { v, at: (n) => v >= n + d };
}
function ageTxt(c, K) { const a = E.charAge(S, c);   return K.at(20) ? `${a}세${c.height ? ` · ${c.height}cm` : ""}` : `${Math.floor(a / 10) * 10}대 ${a % 10 < 4 ? "초반" : a % 10 < 7 ? "중반" : "후반"}쯤`; }
function persTags(c, K) { const P = c.personality || [], n = K.at(35) ? P.length : K.at(20) ? 1 : 0; return P.slice(0, n).map((p) => `<span class="tag">${esc(p)}</span>`).join("") + (n < P.length ? `<span class="tag a6q">성격 ?</span>` : ""); }
function likeTxt(c, K) { const L = c.likes || [], n = K.at(40) ? L.length : K.at(25) ? 1 : 0, dis = K.at(45) && (c.dislikes || []).length ? ` · 싫어함: ${c.dislikes.map(esc).join(", ")}` : ""; return `<div class="tiny muted" style="margin-top:4px">좋아함: ${n ? L.slice(0, n).map(esc).join(", ") + (n < L.length ? " …" : "") : "아직 몰라요"}${dis}</div>`; }
function nickPick(cs) {
  if (cs.nick !== "nick") return ""; const cur = CS.nickOf(S);
  return `<div class="a6nk">${CS.NICKS.map((n) => `<button class="${cur?.k === n.k ? "on" : ""}" data-nickk="${n.k}"><b>${esc(n.n)}</b><span>${esc(n.tag)}</span></button>`).join("")}</div><div class="tiny muted" style="margin-top:4px">${cur ? `지금 활동명 <b class="gold">${esc(cur.n)}</b> · 효과는 같고, 닉네임마다 작은 이야기가 따라와요` : `<b class="bad">닉네임을 하나 골라 주세요</b>`}</div>`;
}
 
function helperHint(id) {
  const T = LVX.helperTiers(S, id); if (!T || !T.length) return "";
  const N = { small: "작은 호의", ap: "일손(행동력)", big: "큰 건" }, x = S.rel[id], hid = hideAff(id) || (!!x?.lover && !!D.LOVE_TENSION_ON && !loveNum());  
  return `<div class="a6hv"><b>친해지면 생기는 일</b> <span class="tiny muted">${esc(LVX.helperGate(E.CHAR[id]))}만</span><div>${T.map((t) => hid ? `<span class="${t.done ? "done" : ""}">${N[t.tier]}${t.done ? " ✓" : ""}</span>` : `<span class="${t.done ? "done" : x.aff >= t.aff ? "on" : ""}">호감 ${t.aff} · ${N[t.tier]}${t.done ? " ✓" : ""}</span>`).join("")}</div></div>`;
}
 
function wedLine(id, K) { const t = K.at(WED.WD.know) ? WED.viewLine(S, id) : ""; return t ? `<div class="tiny muted" style="margin-top:4px">결혼 생각: ${esc(t)}</div>` : ""; }
 
function loveWin(id) {
  const c = E.CHAR[id], x = S.rel[id], st = LVX.stageOf(S, id), love = st === "lover" || st === "spouse", Q = LVX.sinceInfo(S, id), LK = LVX.LV;
  const here = Object.values(S.spot).some((ids) => ids.includes(id)), months = x.lover ? S.t - x.loverSince : 0, hs = c.helper && c.helper.effect !== "none" && (knowLv(id).v >= 50 || !!x.helper);
  const b = (k, label, sub, dis, hot) => `<button class="a6lv-b ${hot ? "hot" : ""}" data-pa="${k}" ${dis ? "disabled" : ""}><b>${label}</b><span>${sub}</span></button>`;
  const done = (k) => x[k] === S.t;
  const VI = E.HL.visitInfo(S, id), far = E.HL.isAway(S, id), nowL = E.HL.nowOf(S, id), TI = E.HL.tripInfo(S, id);  
   
  const sg = st === "crush" || st === "luke" ? sigOf(id) : null, cool = sg ? +lvtCall("confessCool", id) || 0 : 0, cp = x.lover ? lvtCall("canPropose", id) : null;
  const propOk = x.lover && (cp !== null && typeof cp !== "undefined" ? !!cp : months >= 8 && x.aff >= 85);
  const hideN = !!sg && !loveNum(), fog = love && blurLover(id), DI = E.dashInfo(S, id);
  const acts = far ? [
    b("ping", "연락하기", "⚡0 · 한 달 1번", done("pingT")),
    VI ? b("hlvisit", VI.n, `⚡${VI.ap} · ${VI.cash}만`, VI.done, true) : "",
    st === "crush" && (sg ? true : x.aff >= 70) && !S.fam.spouse ? (RD.loveOpen(S) ? (cool > 0 ? b("confess", "고백하기", `${cool}달 뒤에 다시 · 아직은 친구로…`, true) : b("confess", x.cfBack != null ? "대답 기다리는 중" : "고백하기", "⚡1", x.cfBack != null, true)) : `<div class="a6lv-b lock"><b>고백</b><span>지금은 두근두근까지</span></div>`) : "",  
    love ? b("trip", "여행", TI?.wait ? `${TI.wait}개월 뒤에 다시` : `⚡3 · ${TI?.cash ?? 80}만${TI?.gap ? " · 1년에 한 번" : ""}`, !!TI?.wait) : "",
    x.anv && x.anv.t <= S.t ? b("anniv", `${x.anv.n} 챙기기`, `⚡1 · ${x.anv.n === "100일" ? LK.anniv.cash[0] : LK.anniv.cash[1]}만`, false, true) : "",
    propOk ? ((W) => b("propose", W?.label || "프러포즈", W?.sub || "⚡2 · 반지 300만", !!W?.dis, true))(WED.propInfo(S, id)) : "",  
    x.lover ? b("breakup", "헤어지기", "") : "",
  ].join("") : [
    here ? b("talk", "말 걸기", "⚡1") : "",
    love ? b("date", "데이트", "⚡1 · 10만", false, true) : b("meetup", "밥 먹기", "⚡1 · 4만", (x.talks?.[S.t] || 0) >= 2, true),
    love ? b("walk", "산책·집 데이트", "⚡1 · 1만") : "",
    b("drink", "술 한잔", `⚡1 · ${LK.drink.cash}만`, done("drinkT")),
    b("giftpick", "선물 고르기", "셋 중 하나", done("gift")),
    b("ping", "연락하기", "⚡0 · 한 달 1번", done("pingT")),
    love && S.sj.active.length ? b("showwork", "내 일 보여 주기", "⚡1 · 투잡 +30%", done("workT")) : "",
    love ? b("trip", "여행", "⚡3 · 80만") : "",
    x.anv && x.anv.t <= S.t ? b("anniv", `${x.anv.n} 챙기기`, `⚡1 · ${x.anv.n === "100일" ? LK.anniv.cash[0] : LK.anniv.cash[1]}만`, false, true) : "",
    DI ? (DI.lock ? `<div class="a6lv-b lock"><b>따로 보자고 하기</b><span>${esc(DI.lock)}</span></div>` : b("dash", "따로 보자고 하기", DI.ok ? "⚡1" : esc(DI.why), !DI.ok, true)) :  
    st === "crush" && (sg ? true : x.aff >= 70) && !S.fam.spouse ? (RD.loveOpen(S) ? (cool > 0 ? b("confess", "고백하기", `${cool}달 뒤에 다시 · 아직은 친구로…`, true) : b("confess", x.cfBack != null ? "대답 기다리는 중" : "고백하기", "⚡1", x.cfBack != null, true)) : `<div class="a6lv-b lock"><b>고백</b><span>지금은 두근두근까지</span></div>`) : "",  
    propOk ? ((W) => b("propose", W?.label || "프러포즈", W?.sub || "⚡2 · 반지 300만", !!W?.dis, true))(WED.propInfo(S, id)) : "",  
    hs ? b("helper", x.helper ? "조력 그만 부탁" : "투잡 도와 달라고", "⚡0") : "",
    x.lover ? b("breakup", "헤어지기", "") : "",
  ].join("");
  const top = love && Q ? Q.label : st === "crush" ? "두근두근" : LVX.STAGE_N[st];
  const anv = x.anv ? `<b class="bad">${x.anv.t <= S.t ? `이번 달이 ${x.anv.n}이에요` : `다음 달이 ${x.anv.n}이에요`}</b>` : love && Q ? `다음 기념일 ${Q.nextN} · ${Q.left}개월 뒤` : st === "crush" ? (sg || DI ? "" : x.aff >= 70 ? "마음이 닿은 것 같다" : `호감 70이면 고백할 수 있어요`) : "";  
  openWin(`<div class="a6lv"><button class="x a6lv-x" data-close>✕</button>
    <div class="a6lv-st">${stageWho(id, exprFor(id), "full", bgUrl(charSpot(id)) || bgUrl("street") || bgUrl("alley"), undefined, true) || `<div class="sstage full">${img(faceSrc(id, exprFor(id)), "body", "")}</div>`}
      <span class="a6lv-tag ${love ? "love" : ""}">${esc(top)}</span><div class="a6lv-say">${esc(E.helloOf(c, x, S) || "왔어요?")}</div>
      <div class="a6lv-nm"><b>${esc(c.name)}</b><span>${esc(E.HL.jobOf(S, id))} · ${E.charAge(S, c)}세${c.height ? ` · ${c.height}cm` : ""}</span></div></div>
    ${KU.famStrip(S, id, img(faceSrc(id, "smile")))}
    <div class="a6lv-in">${hideN ? `${sigChip(sg)}${anv ? `<div class="tiny muted" style="margin-top:4px">${anv}</div>` : ""}` : `<div class="row">${markDia(id) ? `<span class="a6dm" style="color:var(--blue)"><b>◆ ${Math.round(x.aff)}</b> <small>${esc(E.markOf(S, id).label || "")}</small></span>` : `<span class="pink"><b>♥${fog ? "" : ` ${Math.round(x.aff)}`}</b></span>`}<div class="grow${fog ? " a6lv-fog" : ""}">${meter(x.aff, 100, markDia(id) ? "var(--blue)" : "var(--pink)")  }</div><span class="tiny muted">${anv}</span></div>${sg ? sigChip(sg) : ""}`}${sg ? lvtRival(id) : ""}${x.lover ? lvtCrisis(id) + lvtSore(id) + lvtTemper(id) : ""}
      <div class="row wrap" style="margin-top:6px">${(c.personality || []).map((p) => `<span class="tag">${esc(p)}</span>`).join("")}${E.HL.bondLabel(S, id) ? `<span class="tag">${esc(E.HL.bondLabel(S, id))}</span>` : ""}${hs ? `<span class="tag green">${esc(c.helper.role)}</span>` : ""}</div>
      ${knownLikes(id, c) ?? `<div class="tiny muted" style="margin-top:4px">좋아함: ${(c.likes || []).map(esc).join(", ")}${(c.dislikes || []).length ? ` · 싫어함: ${c.dislikes.map(esc).join(", ")}` : ""}</div>`}${wedKnown(id) ? wedLine(id, knowLv(id)) : ""}${x.lover ? lvtGates(id) : ""}${lvAlbumHtml(id)}
      ${hs ? helperHint(id) : ""}${lsCard(id)}
      <div class="a6lv-g">${acts}</div>
      ${x.lastChat && x.lastChat.q < 2 && S.t - x.lastChat.t <= 1 && BMX.itemShow("chatRedo") ? `<button class="btn sm" style="width:100%;margin-top:8px" data-bmredo="${id}">지난 까톡 다시 답하기 · ${esc(BMX.label("chatRedo"))}</button>` : ""}
      ${nowL ? `<div class="small" style="margin-top:6px"><b>요즘</b> ${esc(nowL)}</div>` : ""}
      <div class="tiny muted" style="margin-top:6px">${st === "luke" ? "오래 말을 안 해서 까톡이 뜸해졌어요. 만나거나 연락을 이어 가면 다시 풀려요. " : "까톡은 찾아가지 않아도 와요(행동력 0). "}${love && far ? "멀리 있어요. 석 달 넘게 연락도 찾아가기도 없으면 서운해해요." : love && lvtOn() && !x.spouse ? "한 달 못 만나면 서운해하고, 두 달이면 위기가 와요. 연락하기는 데이트로 치지 않아요." : love ? "두 달 넘게 못 만나면 서운해해요. 바쁜 달엔 연락하기라도." : RD.loveOpen(S) ? "" : "지금은 두근두근까지예요. 마음만 쌓아 둬요."}</div></div></div>`,
    (el) => (lvAlbumBind(el, id), el.querySelectorAll("[data-pa]")).forEach((bt) => bt.onclick = () => { const k = bt.dataset.pa; if (S.pending) { closeWin(); return showScene(); } const res = k === "talk" ? talkTo(id) : E.personAct(S, id, k); if (!res.ok) return toast([], res.msg); res.lines = lvFuzz(res.lines, id); closeWin(); afterRes(res); }), false, true);
}
const PLC_SPOT = (id) => { for (const [sp, L] of Object.entries(S.spot || {})) if ((L || []).includes(id)) return sp; return null; };
document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-cwgo]"); if (!b || !S) return; closeWin(); placeGo(b.dataset.cwgo); });  
function charWin(id, at) {
  ui.talkAt = { id, sp: at || null };  
  const c = E.CHAR[id], x = S.rel[id];
  if (!x) { const res = talkTo(id); if (!res.ok) return toast([], res.msg); return afterRes(res); }
  if (x.gone != null) return openWin(`<h2>${esc(c.name)} <button class="x" data-close>✕</button></h2><div class="scene"><div class="who"><div class="pic">${img(faceSrc(id, "neutral"))}</div><div class="grow"><div><b>${esc(E.HL.jobOf(S, id))}</b></div><div class="tagline">${esc(c.tagline || "")}</div><div class="tiny muted" style="margin-top:6px">떠난 사람 · 이제 만날 수 없다</div></div></div></div>`);  
  if (LVX.isBig(S, id) && !x.affair) return loveWin(id);
  const romance = E.heartOpen(S, id), dia = markDia(id), DI = E.dashInfo(S, id);  
  const months = x.lover ? S.t - x.loverSince : 0;
  const here = Object.values(S.spot).some((ids) => ids.includes(id)), hereSp = here ? PLC_SPOT(id) : null;  
  const btn = (k, label, cost, dis) => `<button class="btn" data-pa="${k}" ${dis ? "disabled" : ""}>${label}${cost ? ` <span class="ap">⚡${cost}</span>` : ""}</button>`;
  const K = knowLv(id), hs = c.helper && c.helper.effect !== "none" && (K.v >= 50 || !!x.helper);  
  const st = c.stats || {}, sg = !x.lover && !x.spouse && !x.affair ? sigOf(id) : null, hideN = !!sg && !loveNum();  
  openWin(`<h2>${esc(c.name)} <button class="x" data-close>✕</button></h2>
    <div class="scene">${stageWho(id, exprFor(id), "half", (at && bgUrl(coBg(SPOT_BG[atBg(at)] || atBg(at)))) || bgUrl(charSpot(id)) || bgUrl("street") || bgUrl("alley")) || ""}<div class="who"><div class="pic" ${BODY[id] ? 'style="display:none"' : ""}>${img(faceSrc(id, exprFor(id)))}</div><div class="grow"><div><b>${esc(E.HL.jobOf(S, id))}</b> · ${ageTxt(c, K)}</div><div class="tagline">${K.at(10) ? esc(c.tagline || "") : "아직 잘 모르는 사이"}</div>
    <div class="row wrap" style="margin-top:4px">${persTags(c, K)}${E.HL.bondLabel(S, id) ? `<span class="tag">${esc(E.HL.bondLabel(S, id))}</span>` : ""}${romance && K.v >= 50 ? `<span class="tag pink">연애 가능</span>` : ""}${hs ? `<span class="tag green">${esc(c.helper.role)}</span>` : ""}${c.customer && K.v >= 50 ? `<span class="tag blue">${c.customer.board === "partyroom" ? "파티룸 손님" : "컨설팅 손님"}</span>` : ""}${x.affair ? `<span class="tag red">비밀 관계 · 의심 ${Math.round(S.fam.affair?.sus || 0)}</span>` : x.spouse ? `<span class="tag pink">배우자</span>` : x.lover ? `<span class="tag pink">연인 ${months}개월</span>` : ""}${x.helper ? `<span class="tag gold">조력 중</span>` : ""}</div>
    ${(sg && knownLikes(id, c)) || likeTxt(c, K)}${romance && wedKnown(id) ? wedLine(id, K) : ""}${E.HL.nowOf(S, id) && K.at(10) ? `<div class="tiny" style="margin-top:4px"><b>요즘</b> ${esc(E.HL.nowOf(S, id))}</div>` : ""}${x.pm && E.ptName(x.pm) ? `<div class="tiny" style="margin-top:4px"><b>만난 곳</b> ${esc(E.ptName(x.pm))}</div>` : ""}</div></div>
    ${D.TUT_ON && hereSp && hereSp !== at && D.SPOTS[hereSp] && placeOpen(hereSp) ? `<button class="btn sm tjx-cwgo" data-cwgo="${hereSp}">${esc(D.SPOTS[hereSp].n || "")}에 있어요 · 가기 ›</button>` : ""}${hideN ? `<div class="small">마음 신호${here ? " · 지금 지도에 있음" : ""}</div>${sigChip(sg)}` : `<div class="small">${dia ? "친분" : "호감도"} <b>${Math.round(x.aff)}</b> ${relMark(id, x.aff)} ${here ? "· 지금 지도에 있음" : ""}</div>${meter(x.aff, 100, dia ? "var(--a6dm)" : "var(--pink)")}${sg ? sigChip(sg) : ""}`}
    <div class="tiny muted" style="margin:2px 0 8px">친해질수록 이 사람을 더 알게 돼요 · 20 친해짐 · 45 속이야기 · ${sg ? "마음은 표정과 답장으로만 보여요" : `50 ${!dia && romance && K.v >= 50 ? "두근두근 · 70 고백 가능" : "더 깊은 사이 · 70 평생 친구"}`}</div>
    ${id === E.bossNow(S) && !(S.co.quit || S.co.fired) && !S.seat?.lead && !((S.co.waitPost ?? -1) > S.t) ? `<div class="tiny" style="margin:-4px 0 8px">회사 ${E.SEAT.bossN(S)} 호감 <b>${Math.round(S.co.boss)}</b> · 평가·승진에 쓰여요. 이 사람과 가까워지면 같이 올라요</div>` : ""}
    ${hs ? helperHint(id) : ""}${lsCard(id)}${lvAlbumHtml(id)}
    ${hs ? `<div class="tiny muted">조력 효과: ${esc(HELP_DESC[c.helper.effect] || "")} · 수고비 월 ${E.helperPay(S, id)}만 · 능력 ${Math.round(st[E.helperStat(c)] || 50)}</div>` : ""}
    <div class="row wrap" style="margin-top:10px">
      ${here ? btn("talk", "말 걸기", 1) : ""}${x.aff >= 15 ? btn("meetup", "약속 잡기(4만)", 1) : ""}
      ${CMR.ivInfo(S, id) ? btn("clinv", "모임 한번 나와요", 0, CMR.ivInfo(S, id).left <= 0) : ""  }${btn("giftpick", "선물 고르기", 0)}${x.aff >= LVX.LV.drink.min ? btn("drink", `술 한잔(${LVX.LV.drink.cash}만)`, 1) : ""}
      ${x.lover || x.spouse || x.affair ? btn("date", x.affair ? "몰래 만나기(10만)" : "데이트(10만)", 1) + btn("trip", x.affair ? "몰래 여행(80만)" : "여행(80만)", 3) : ""}
      ${romance && !x.lover && !x.spouse && x.aff >= 70 && !S.fam.spouse && !E.viaDash(S, id) ? (RD.loveOpen(S) ? btn("confess", x.cfBack != null ? "대답 기다리는 중" : "고백하기", 1) : `<span class="tiny muted" style="align-self:center">지금은 두근두근까지</span>`) : ""}
      ${DI?.ok ? btn("dash", "따로 보자고 하기", 1) : DI?.lock ? `<span class="tiny muted" style="align-self:center">${esc(DI.lock)}</span>` : DI && x.aff >= 30 ? `<span class="tiny muted" style="align-self:center">따로 보자고 하기: ${esc(DI.why)}</span>` : ""}
      ${x.lover && months >= 8 && x.aff >= 85 ? btn("propose", "프러포즈(반지 300만)", 2) : ""}
      ${hs ? btn("helper", x.helper ? "조력 그만 부탁" : "투잡 도와 달라고 부탁", 0) : ""}
      ${x.lover ? btn("breakup", "헤어지기", 0) : ""}
    </div></div>`, (el) => (lvAlbumBind(el, id), el.querySelectorAll("[data-pa]")).forEach((b) => b.onclick = () => {
    const k = b.dataset.pa; let res;
    if (S.pending) { closeWin(); return showScene(); }
    if (k === "talk") res = talkTo(id);
    else if (k === "clinv") res = CMR.invite(S, id);
    else if (/^gift\d+$/.test(k)) res = E.personAct(S, id, "gift", +k.slice(4));
    else res = E.personAct(S, id, k);
    if (!res.ok) return toast([], res.msg);
    res.lines = lvFuzz(res.lines, id); closeWin(); afterRes(res);
  }));
}
const HELP_DESC = { pr_clean: "파티룸 청소·관리(청소비 −30%, 관리 행동력 −)", pr_interior: "인테리어(비용 −12%, 별점 +)", pr_photo: "사진 촬영(예약 +6%)", pr_realty: "매물 정보(매물 +1, 숨은 정보 1개 공개)", pr_landlord: "자기 건물 매물(건물주 환영·권리금 0)", pr_repair: "수리(파손 비용 −50%)", cs_coach: "공동 코치(매달 고객 3명 자동 처리, 수익 40% 나눔)", cs_hr: "인사담당자 정보(합격률 +8%p)", cs_headhunter: "경력 이직 고객 소개", cs_design: "썸네일·상세페이지(크멍·인별 +30%)", cs_video: "영상 편집(너튜브 +50%)", cs_lecture: "강의 섭외", cs_writer: "블로그 글 대행(+30%)", tax: "세무(종합소득세 −20%)", invest: "재테크 조언(투자 수익 +)", health: "운동 코치(체력 회복 +3)", mental: "마음 상담(멘탈 회복 +3)", ps_bigdog: "대형견 훈련(펫시팅 까다로운 집 +1곳)" };

 
 
const CINE_BG = { lover: "rooftop", propose: "rooftop", wedding: "wedding", baby: "apt", breakup: "street", promo: "desk", fired: "desk", quit: "desk", burnout: "home", pr_open: "partyroom", pr_multi: "partyroom", cs_first: "consult", cs_pen: "consult", cs_name: "consult", ab_first: "airbnb", ab_super: "airbnb", ab_team: "airbnb", ab_teamday: "airbnb", ab_end_team: "airbnb", uc_open: "ucafe", uc_multi: "ucafe", in_10k: "home", in_deal: "home", house: "apt", seed: "home", fire: "rooftop", grad: "library", parents_bye: "parents" };
Object.assign(CINE_BG, { full_pr: "partyroom", full_cs: "consult", full_airbnb: "airbnb", full_ucafe: "ucafe", full_insta: "home" });
const CINE_TAG = { full_pr: "본잡 전환", full_cs: "본잡 전환", full_airbnb: "본잡 전환", full_ucafe: "본잡 전환", full_insta: "본잡 전환", lover: "연애", propose: "연애", wedding: "결혼", baby: "가족", breakup: "연애", parents_bye: "가족", promo: "회사", fired: "회사", quit: "회사", burnout: "나", pr_open: "파티룸", pr_multi: "파티룸", cs_first: "컨설팅", cs_pen: "컨설팅", cs_name: "컨설팅", ab_first: "숙소", ab_super: "숙소", ab_team: "숙소", ab_teamday: "숙소", ab_end_team: "숙소", uc_open: "무인카페", uc_multi: "무인카페", in_10k: "인별그램", in_deal: "인별그램", house: "인생", seed: "인생", fire: "인생", grad: "인생", arc3: "인연", ...RIVAL_CINE_TAG };
Object.assign(CINE_BG, IGA.CINE_BG); Object.assign(CINE_TAG, IGA.CINE_TAG); Object.assign(CINE_TAG, TXU.CINE_TAG);   Object.assign(CINE_BG, HU.CINE_BG, H2U.CINE_BG); Object.assign(CINE_TAG, HU.CINE_TAG, H2U.CINE_TAG);  
const COUPLE = new Set(["lover", "propose", "wedding", "baby"]);
function cineKey(sc) { return sc.cine || (sc.kind === "wedding" ? "propose" : sc.kind === "arc" && sc.stage === 3 ? "arc3" : D.TITLE_CINE[sc.title]) || null; }
function cineHtml(p) {
  const ppl = (p.people || []).filter(Boolean);
  const f = p.cg ? cineFocus(p.img) : null;  
  return `<div class="cine" role="dialog" aria-label="${esc(p.title)}">${f ? `<div class="cbk${f.s > .32 ? "" : " land"}" style="background-image:url(${p.img})"></div>` : ""}<div class="cimg ${p.cg ? "cg" : ""}${f ? ` fc${f.s > .28 ? " wide" : ""}${f.whole ? " whole" : ""}` : ""}" style="background-image:url(${p.img})${f ? `;--fc:${+f.c.toFixed(3)};--fs:${+f.s.toFixed(3)};--fk:${f.k}` : ""}"></div>
    ${ppl.length ? `<div class="cppl n${ppl.length}">${ppl.map((src) => `<img class="body" src="${src}" alt="">`).join("")}</div>` : ""}
    <div class="cbar t"></div><div class="cbar b"></div>
    <div class="ctag">화보 · ${esc(p.tag || "인생")}</div>
    <div class="ccap"><span>${esc(p.when)}</span><b>${esc(p.title)}</b>${p.line ? `<p>${esc(p.line)}</p>` : ""}${p.unl ? `<div class="a6cunl"><div class="a6cunl-h">${esc(String(p.unl.title).replace(/ 해금$/, ""))} <i>해금</i></div>${p.unl.L.slice(0, 3).map((x) => `<div>🔓 <b>${esc(x[0])}</b> · ${esc(x[1])}</div>`).join("")}</div>` : ""}</div>
    <div class="ctap">${p.tapText || "눌러서 계속"}</div></div>`;
}
 
const CG_ALIAS = { prs_open: "pr_open", css_open: "cs_pen", ins_1k: "in_10k", ucs_lv4: "uc_multi", abs_lv5: "ab_super", ab_end_team: "ab_teamday"   };
function cinePlay(sc, key, done) {
  const files = cgFor((sc.cineF?.length ? sc.cineF : null) || CG[key] || CG[CG_ALIAS[key]] || []), cgf = files.length ?   files[Math.floor(Math.random() * files.length)] : null;
  const who = sc.who && E.CHAR[sc.who] ? sc.who : null;
  const bgk = key === "arc3" && who ? charSpot(who) : CINE_BG[key];
  const imgU = cgf ? `img/cg/${cgf}` : bgUrl(bgk) || sceneBg(sc) || bgUrl("street");
  const expr = ["breakup", "fired", "burnout", "parents_bye"].includes(key) ? "sad" : COUPLE.has(key) ? "blush" : "smile";
  const meP = bodySrc("me", expr === "blush" ? "smile" : expr, "full");
  const people = cgf ? (NOPPL.has(cgf.replace(/\.webp$/, "")) ? [COUPLE.has(key) && who ? bodySrc(who, expr, "full") : null, meP] : []) : [who ? bodySrc(who, expr, "full") : null, (COUPLE.has(key) || !who || IGA.DUO.has(key)) && key !== "breakup" ? meP : null];  
  const p = { k: key, img: imgU, cg: !!cgf, people, title: sc.title.replace(/^특전 카드 · /, ""), line: sc.kind === "story" ? XR.plain(sc.text).split("\n")[0] : XR.plain(sc.text).split(/(?<=[.!?])\s/).slice(0, 2).join(" "), when: `${E.ymLabel(S)} · ${E.ageNow(S)}세`, tag: CINE_TAG[key], unl: sc.unl?.L?.length ? sc.unl : null };  
   
  try { const m = meta(); m.album = [{ rid: S.seed, k: key, img: imgU, cg: !!cgf, who, ppl: people.filter(Boolean), title: p.title, line: p.line, when: p.when, tag: p.tag, run: S.ng?.n || 1, name: S.me.name }, ...(m.album || [])].slice(0, 300); setMeta(m); } catch (e) {}
  showCine(p, done);
}
 
 
 
 
const CUT_K = ["date", "night", "wed", "preg1", "preg2", "preg3", "kid", "end50"], CUT_N = { date: "첫 데이트", night: "둘만의 밤", wed: "결혼식", preg1: "아기 소식", preg2: "초음파 보던 날", preg3: "만삭", kid: "아이와 함께", end50: "쉰 살의 우리" };  
function cutList(id) {
  const L = GDATA.LV_CUTS || LVX.LV_CUTS; if (!L || !id) return [];
  const a = Array.isArray(L) || L instanceof Set ? [...L].map(String).filter((q) => q.startsWith(id + "_")).map((q) => q.slice(id.length + 1)) : Array.isArray(L[id]) ? L[id] : L[id] ? Object.keys(L[id]) : [];
  return CUT_K.filter((k) => a.includes(k));
}
const cutSrc = (id, k) => `img/lv/${id}_${k}.webp`;
function cutNorm(c, id0) {
  if (!c) return null;
  if (typeof c === "string") { const m = c.match(/(c\d+|t[bfmps][ab]\d\d)_([a-z0-9]+)/); return m ? { id: m[1], k: m[2] } : id0 ? { id: id0, k: c } : null; }  
  const id = c.id || c.who || id0, k = c.k || c.cut || c.key; return id && k ? { id, k, src: c.src || c.img || null, title: c.title || null, line: c.line || c.text || null } : null;
}
function cutSeen(id) {
  const m = meta(), A = new Set((m.lvAlbum || {})[id] || []);
  for (const k of Object.keys(S?.lvSeen || {})) if (k.startsWith(id + "_")) A.add(k.slice(id.length + 1));
  return A;
}
function cutMark(id, k) { try { const m = meta(), A = (m.lvAlbum = m.lvAlbum || {}); A[id] = [...new Set([...(A[id] || []), k])]; setMeta(m); } catch (e) {} }
function lvCutHtml(c, p) {
  return `<div class="cine a6lv-cine" role="dialog" aria-label="${esc(p.title)}"><div class="a6lv-cbg" style="background-image:url(${p.img})"></div>
    <div class="ctag">${esc(p.tag)}</div>
    <div class="a6lv-cbox"><div class="a6lv-cimg"><img src="${p.img}" alt="" onerror="this.closest('.a6lv-cine')?.classList.add('noimg')"></div>
    <div class="a6lv-ccap"><span>${esc(p.when)}</span><b>${esc(p.title)}</b>${p.line ? `<p>${esc(p.line)}</p>` : ""}</div></div>
    <div class="ctap">눌러서 계속</div></div>`;
}
 
function lvCutPlay(c0, done, id0, replay) {
  const c = cutNorm(c0, id0); if (!c || !E.CHAR[c.id] || !cutList(c.id).includes(c.k)) { done && done(); return false; }
  const nm = E.CHAR[c.id].name, img = c.src || cutSrc(c.id, c.k);
  const p = { k: "lvcut", img, cg: true, people: [], title: c.title || `${nm} · ${CUT_N[c.k] || c.k}`, line: c.line || "", when: S ? `${E.ymLabel(S)} · ${E.ageNow(S)}세` : "", tag: "우리 장면 · " + nm };
  if (!replay) cutMark(c.id, c.k);
  if (!replay) try { const m = meta(); m.album = [{ k: "lvcut", img, cg: true, who: c.id, ppl: [], title: p.title, line: p.line, when: p.when, tag: "우리 장면", run: S?.ng?.n || 1, name: S?.me?.name }, ...(m.album || [])].slice(0, 300); setMeta(m); } catch (e) {}
  document.querySelector(".cine")?.remove();
  const wrap = document.createElement("div"); wrap.innerHTML = lvCutHtml(c, p); const el = wrap.firstElementChild; document.body.appendChild(el);
  try { FX.play("win"); } catch (e) {}
  let ready = false; setTimeout(() => { ready = true; el.classList.add("ready"); }, p.line || p.unl ? 2000 : 900);  
  el.onclick = () => { if (!ready) return; el.classList.add("out"); setTimeout(() => { el.remove(); done && done(); }, 260); };
  el._skip = () => { if (!el.isConnected) return; el.remove(); done && done(); };
  return true;
}
function lvAlbumBind(el, id) { el.querySelectorAll("[data-lvcut]").forEach((b) => b.onclick = (e) => { e.stopPropagation(); lvCutPlay({ id, k: b.dataset.lvcut }, null, id, true); }); }
 
 
 
function lvAlbumHtml(id) {
  const x = S?.rel?.[id]; if (!x || !(x.lover || x.spouse)) return "";
  const L = cutList(id); if (!L.length) return "";
  const seen = cutSeen(id), n = L.filter((k) => seen.has(k)).length, fresh = !!ui.lvNew?.[id]; if (fresh) delete ui.lvNew[id];
  return `<div class="a6lv-al${fresh ? " a6lv-new" : ""}"><div class="a6lv-gh"><b>📷 ${x.spouse ? "우리 앨범" : esc(E.jo(E.CHAR[id]?.name || "", "과", "와")) + "의 앨범"}</b>${fresh ? `<span class="a6lv-nt">새로 열림</span>` : ""}<span>${n}/${L.length}</span></div><div class="a6lv-alg">${L.map((k) => seen.has(k) ? `<button class="a6lv-alc" data-lvcut="${k}" style="background-image:url(${cutSrc(id, k)})"><em>${esc(CUT_N[k] || k)}</em></button>` : `<div class="a6lv-alc lock"><i>🔒</i><em>${esc(CUT_N[k] || k)}</em></div>`).join("")}</div>${n < L.length ? `<div class="tiny muted" style="margin-top:4px">사귀는 동안 둘만의 장면이 하나씩 열려요.</div>` : ""}</div>`;
}
 
function lvUnlockWatch() {
  if (!S?.rel) return;
  const now = new Set(Object.keys(S.rel).filter((id) => (S.rel[id].lover || S.rel[id].spouse) && E.CHAR[id] && cutList(id).length));
  const prev = ui.lvOn, same = ui.lvOnS === S; ui.lvOn = now; ui.lvOnS = S; if (!prev || !same) return;
  for (const id of now) if (!prev.has(id)) { ui.lvNew = { ...(ui.lvNew || {}), [id]: 1 }; toast([], `📷 ${E.jo(E.CHAR[id].name, "과", "와")}의 앨범이 ${cutSeen(id).size ? "다시 " : ""}열렸어요 · ${E.CHAR[id].name} 창 아래에서 볼 수 있어요`); }  
}
function showCine(p, done) {
  document.querySelector(".cine")?.remove();
  const wrap = document.createElement("div"); wrap.innerHTML = cineHtml(p); const el = wrap.firstElementChild; document.body.appendChild(el);
  try { FX.play("win"); } catch (e) {}
  let ready = false; setTimeout(() => { ready = true; el.classList.add("ready"); }, p.line || p.unl ? 2000 : 900);  
  el.onclick = () => { if (!ready) return; el.classList.add("out"); setTimeout(() => { el.remove(); done && done(); }, 260); };
  el._skip = () => { if (!el.isConnected) return; el.remove(); done && done(); };  
}
 
 
function mgDoneMap() {
  const m = meta();
  if (!m.mgDone) {  
    const d = {};
    try { for (const [job, p] of Object.entries(m.mgPlays || {})) { const ks = mgKeys(job).filter((k) => MG[k] && !E.MGP.isPhase(k)  ); for (let i = 0; i < p && ks.length; i++) { const k = ks[i % ks.length]; d[k] = d[k] || { n: 0, best: null, grade: "" }; d[k].n++; } } } catch (e) {}
    m.mgDone = d; setMeta(m);
  }
  return m.mgDone;
}
 
function mgRecord(key, r, practice = false) {
  if (!key || !r || !Number.isFinite(+r.score)) return;
  try {
    const d = { ...mgDoneMap() }, o = d[key] || { n: 0, best: null, grade: "" }, sc = Math.round(Math.max(0, Math.min(1, +r.score)) * 100), up = o.best == null || sc > o.best;
    d[key] = { n: o.n + (practice ? 0 : 1), best: up ? sc : o.best, grade: up ? r.grade || "" : o.grade };
    const m = meta(); m.mgDone = d; setMeta(m);
  } catch (e) {}
}
 
function mgAll() { mg2Init(); const dn = meta().mgDone || {}, ks = Object.keys(MG).filter((k) => !(["carwash", "buying"].includes(MG[k].base) && !D.SIDEJOBS[MG[k].base]) && !(k === "club1" && !D.CLUB_MG_ON) && !(D.SIDEJOBS[MG[k].base || k] && !D.openJob(MG[k].base || k) && !dn[k])   && !MGPU.hide(k, dn)  )  , bs = [...new Set(ks.map((k) => MG[k].base || k))]; return bs.flatMap((b) => ks.filter((k) => (MG[k].base || k) === b)); }
function tjxCss() {
  if (document.getElementById("tjxcss")) return;
  const s = document.createElement("style"); s.id = "tjxcss";
  s.textContent = `.tjx{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.tjx>button{display:flex;flex-direction:column;align-items:stretch;gap:3px;padding:9px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);color:var(--fg);text-align:left;min-width:0;font:inherit;cursor:pointer}
.tjx>button:active{transform:scale(.98)}
.tjx-th{display:flex;gap:4px;height:56px;margin-bottom:3px}
.tjx-th i{flex:1;min-width:0;border-radius:8px;background:#ffffff10 center/cover no-repeat}
.tjx-th i.e{display:flex;align-items:center;justify-content:center;font-style:normal;font-size:26px}
.tjx-ic{height:56px;margin-bottom:3px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:30px;background:linear-gradient(135deg,#ff8fc833,#7c9cff40)}
.tjx b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tjx span{font-size:12px;color:var(--gold);font-weight:700}
.tjr-h{margin:12px 0 6px;font-size:14px}
.tjr{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.tjr button{display:flex;flex-direction:column;gap:3px;text-align:left;padding:9px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);color:var(--fg);font:inherit;min-width:0;cursor:pointer}
.tjr button b{font-size:13px}
.tjr button span{font-size:11.5px;color:var(--muted);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tjr button em{font-style:normal;font-size:11.5px;color:var(--gold);font-weight:700}
.tjr-t{display:flex;align-items:center;gap:6px;min-width:0}
.tjr-ic{flex:none;width:26px;height:26px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;color:var(--gold);background:linear-gradient(135deg,#ff8fc833,#7c9cff40)}
.tjr-ic svg{width:16px;height:16px}
.tjr-ic.lk{background:#ffffff12;filter:grayscale(1);opacity:.55}
.tjr button.lock{cursor:default;border-style:dashed;background:transparent}
.tjr button.lock b{opacity:.85}
.tjr button.lock span{opacity:.8}
.tjr button.lock em{color:var(--muted);font-weight:600}`;
  document.head.appendChild(s);
}
function mgReplayWin() {
  tjxCss();
  const done = mgDoneMap(), all = mgAll(), n = all.filter((k) => done[k]).length, groups = {};
  for (const k of all) (groups[MG[k].base || k] = groups[MG[k].base || k] || []).push(k);
  const jn = (b) => (b === "tax" ? "5월 종합소득세" : D.SIDEJOBS[b]?.n || b);
   
  const head = (b, g, lk) => `<div class="tjr-t"><i class="tjr-ic${lk ? " lk" : ""}">${lk ? "🔒" : ic(TILE[b]?.ic || "spark")}</i><b>${esc(g.n)}</b></div><span>${esc(g.desc || "")}</span>`;
  openWin(`<h2>미니게임 다시 하기 <span class="tag gold">${n}/${all.length}</span> <button class="x" data-close>✕</button></h2><div class="small muted">해 본 미니게임은 여기서 연습할 수 있어요. 연습 판은 인생에 영향이 없고 최고 점수만 남아요. 잠긴 게임은 게임 속 투잡에서 처음 하면 열려요.</div>
    ${Object.entries(groups).map(([b, ks]) => `<h3 class="tjr-h">${esc(jn(b))}</h3><div class="tjr">${ks.map((k) => { const g = MG[k], d = done[k]; return d ? `<button data-mgp="${k}">${head(b, g)}<em>${d.best != null ? `최고 ${d.best}점 · ${esc(d.grade || "")}` : `${d.n}번 해 봄 · 점수 기록 없음`}</em></button>` : ""; }).join("")}</div>${(() => { const lk = ks.filter((k) => !done[k]); return lk.length ? `<div class="tjx-mglock">🔒 잠김 ${lk.length}개 <span>${lk.map((k) => esc(MG[k].n)).join(" · ")}</span><em>게임에서 ${esc(jn(b))} 투잡을 하면 열려요</em></div>` : ""; })()}`).join("")}`,
  (w) => w.querySelectorAll("[data-mgp]").forEach((b) => b.onclick = () => mgPractice(b.dataset.mgp)));
}
 
function mgPractice(key) {
  const av = meta().mgAv || {};
  openWin(`<div class="mghost"></div><button class="mgquit" data-mgquit>그만하기</button>`, async (w2) => {
    let bail; const bailP = new Promise((res) => { bail = res; });
    const onErr = (e) => { try { console.warn("미니게임 오류", key, e?.error || e?.reason || e); } catch (e2) {} bail("err"); };
    window.addEventListener("error", onErr); window.addEventListener("unhandledrejection", onErr);
    w2.querySelector("[data-mgquit]").onclick = () => bail("quit");
    let r = null;
    try { r = await Promise.race([mgRun(key, w2.querySelector(".mghost"), { skill: 40, avatar: av.avatar || null, gender: av.gender || "F", practice: true }), bailP]); } catch (e) { r = null; try { console.warn("미니게임 오류", key, e); } catch (e2) {} }
    window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onErr);
    if (r && typeof r === "object" && r.loadFail) toast([], "미니게임을 불러오지 못했어요. 인터넷 연결을 확인해 주세요");
    else if (r && typeof r === "object") mgRecord(key, r, true);
    else if (r === "err") toast([], "미니게임에 문제가 생겨 닫았어요");
    closeWin(); if (!S) renderTitle(); mgReplayWin();
  }, true, true);
}
 
 
function albPpl(a) { if (a.ppl?.length) return a.ppl; if (!a.cg && a.who && E.CHAR[a.who]) { try { return [bodyOr(a.who, "smile", "full", pixFace(a.who, "smile"))]; } catch (e) {} } return []; }
function albumWin() {
  const A = meta().album || [];
  const keys = new Set(A.map((a) => a.k));
  const RUNS = (meta().runs || []).map((r, i) => ({ ...r, n: i + 1 })).filter((r) => r.wv?.length);  
  const runWv = RUNS.length ? `<div class="sec" style="margin-top:12px">지난 인생에서 간 길</div>${RUNS.slice(-5).reverse().map((r) => `<div class="card" style="padding:8px 10px"><div class="tiny muted">${r.n}회차 · ${r.age}세 ${r.kind === "fire" ? "파이어" : r.kind === "over" ? (r.over === "bankrupt" ? "개인회생" : "번아웃") : "결산"}</div><div class="small">${r.wv.map(esc).join("<br>")}</div></div>`).join("")}` : "";
  openWin(`<h2>인생 앨범 <span class="tag gold">${A.length}장</span> <button class="x" data-close>✕</button></h2><div class="small muted">큰 순간을 맞을 때마다 한 장씩 쌓여요. 같은 순간도 그림이 여러 장이라 인생마다 달라요. 모은 순간 ${keys.size}/${Object.keys(CINE_TAG).length}가지.</div><div class="row" style="gap:6px;margin-top:8px"><button class="btn sm gold" data-alttl>칭호 도감 ${Object.keys(meta().titles?.got || {}).length}/${TT.all().length}</button>${(meta().fins || []).length ? `<button class="btn sm" data-alfin>피날레 다시 보기</button>` : ""}</div>
    ${A.length ? `<div class="album">${A.map((a, i) => `<button data-alb="${i}" style="background-image:linear-gradient(180deg,#0000 40%,#000c),url(${a.img})">${albPpl(a).map((src, j) => `<img class="albp p${j}" src="${src}" alt="" loading="lazy">`).join("")}<b>${esc(a.title)}</b><span>${a.run}회차 · ${esc(a.when)}</span></button>`).join("")}</div>` : `<div class="card small muted" style="margin-top:10px">아직 비어 있어요. 연애·결혼·투잡 첫 오픈 같은 큰 순간에 채워져요.</div>`}${runWv}`, (w) => { w.querySelectorAll("[data-alb]").forEach((b) => b.onclick = () => { const a = A[+b.dataset.alb]; showCine({ ...a, people: albPpl(a), tapText: "눌러서 닫기" }); }); const t1 = w.querySelector("[data-alttl]"); if (t1) t1.onclick = () => titleDexWin(); const t2 = w.querySelector("[data-alfin]"); if (t2) t2.onclick = () => finReplayWin(); });
}
 
 
 
 
function yearAdSlot(el, tip) {
  if (!el) return;
  el.innerHTML = `<div class="yr-tip"><span class="yr-k">투잡연구소 팁</span><p>${esc(tip || "")}</p></div>`;
}
function yrCss() {
  if (document.getElementById("yrcss")) return;
  const s = document.createElement("style"); s.id = "yrcss";
  s.textContent = `.yr{position:fixed;inset:0;z-index:60;background:#05060f;color:#eef0ff;display:flex;flex-direction:column;animation:yrIn .5s ease-out;overflow:hidden}
.yr::before,.yr::after{content:"";position:absolute;left:0;right:0;height:50%;background:#000;z-index:3;pointer-events:none}
.yr::before{top:0;animation:yrCt 1.3s ease-in-out forwards}.yr::after{bottom:0;animation:yrCb 1.3s ease-in-out forwards}
@keyframes yrIn{from{opacity:0}to{opacity:1}}@keyframes yrCt{0%{transform:translateY(-100%)}40%{transform:translateY(0)}100%{transform:translateY(-101%)}}@keyframes yrCb{0%{transform:translateY(100%)}40%{transform:translateY(0)}100%{transform:translateY(101%)}}
.yr-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 16px 6px;max-width:520px;width:100%;margin:0 auto;box-sizing:border-box}
.yr-dots{display:flex;gap:5px;flex:1}.yr-dots i{height:4px;flex:1;border-radius:3px;background:#ffffff22}.yr-dots i.on{background:var(--gold,#ffd25e)}
.yr-skip{background:none;border:1px solid #ffffff33;color:#cfd3ff;border-radius:999px;padding:5px 11px;font:inherit;font-size:12px;cursor:pointer}
.yr-body{flex:1;position:relative;max-width:520px;width:100%;margin:0 auto;overflow:hidden}
.yr-pg{position:absolute;inset:0;padding:8px 16px 16px;box-sizing:border-box;overflow:auto;opacity:0;transform:translateX(24px);transition:opacity .35s,transform .35s;pointer-events:none;display:flex;flex-direction:column}
.yr-pg.on{opacity:1;transform:none;pointer-events:auto}.yr-pg.past{transform:translateX(-24px)}
.yr-ttl{align-items:center;justify-content:center;text-align:center;gap:6px}
.yr-ttl .yr-sm{font-size:13px;color:#aab0dd;letter-spacing:.2em;opacity:0;animation:yrUp .7s .9s forwards}
.yr-ttl b{font-size:64px;line-height:1;font-weight:900;letter-spacing:.04em;background:linear-gradient(180deg,#fff,#ffd25e);-webkit-background-clip:text;background-clip:text;color:transparent;opacity:0;animation:yrUp .8s 1.1s forwards}
.yr-ttl .yr-k2{font-size:22px;font-weight:800;opacity:0;animation:yrUp .7s 1.3s forwards}.yr-ttl em{font-style:normal;font-size:12px;color:#8d93c4;opacity:0;animation:yrUp .7s 1.5s forwards}
@keyframes yrUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.yr-h{font-size:13px;color:#aab0dd;margin:6px 0 10px;letter-spacing:.06em}.yr-h b{color:#fff;font-size:20px;display:block;letter-spacing:0;margin-top:2px}
.yr-row{display:flex;align-items:baseline;gap:8px;padding:10px 0;border-bottom:1px solid #ffffff14}.yr-row span{font-size:13px;color:#b8bde6;flex:1}.yr-row>div{text-align:right}.yr-row b{font-size:17px}.yr-row small{font-size:11.5px;color:#8d93c4;display:block;text-align:right}
.yr-in{color:#7fe3a5}.yr-out{color:#ff8a8a}
.yr-meter{flex:none;position:relative;height:12px;border-radius:7px;background:#ffffff14;margin:6px 0 16px}.yr-meter>i{position:absolute;left:0;top:0;bottom:0;border-radius:7px;background:linear-gradient(90deg,#7c9cff,#ffd25e,#ff6b6b)}
.yr-meter u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#ffffff66;text-decoration:none}.yr-meter u::after{content:attr(data-l);position:absolute;top:16px;left:-10px;font-size:11px;color:#8d93c4;white-space:nowrap}
.yr-tip{margin:auto 0;border:1px dashed #ffffff33;border-radius:16px;padding:18px;background:#ffffff08}.yr-k{font-size:12px;color:var(--gold,#ffd25e);font-weight:800}.yr-tip p{font-size:15px;line-height:1.6;margin:8px 0 0}
.yr-ad{flex:1;display:flex;flex-direction:column;justify-content:center}
.yr-pics{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.yr-pics i{aspect-ratio:3/4;border-radius:10px;background:#ffffff10 center/cover no-repeat}
.yr-hi{display:flex;flex-direction:column;gap:7px}.yr-hi div{background:#ffffff0c;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45;word-break:keep-all}
.yr-tip p,.yr-sig p,.yr-warn{word-break:keep-all}.yr-past{margin-top:auto;padding-top:14px}.yr-past .yr-k{display:block;margin-bottom:6px}.yr-past div{display:flex;gap:8px;font-size:12.5px;color:#b8bde6;padding:5px 0;border-top:1px solid #ffffff10}.yr-past div b{color:#fff;min-width:38px}.yr-past div span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.yr-q{margin:auto 0;text-align:center;padding:0 4px}.yr-q .yr-k{display:block;margin-bottom:14px}
.yr-q b{display:block;font-size:27px;line-height:1.3;font-weight:900;word-break:keep-all;opacity:0}.yr-pg.on .yr-q b{animation:yrUp .8s .2s forwards}
.yr-q p{font-size:14.5px;line-height:1.65;color:#cfd3ff;margin:14px 0 0;word-break:keep-all;opacity:0}.yr-pg.on .yr-q p{animation:yrUp .8s .7s forwards}
.yr-sig{border-radius:18px;padding:16px;margin:6px 0 12px;background:#ffffff0c;border:1px solid #ffffff22}
.yr-sig .yr-lv{font-size:12px;font-weight:800;letter-spacing:.06em}.yr-sig h3{margin:4px 0 8px;font-size:24px;word-break:keep-all}.yr-sig p{font-size:14px;line-height:1.6;margin:0}
.yr-sig.soft{border-color:#7c9cff88}.yr-sig.soft .yr-lv{color:#9db3ff}
.yr-sig.strong{border-color:#ffb44d;background:#ffb44d14}.yr-sig.strong .yr-lv{color:#ffc46b}.yr-sig.strong h3{color:#ffd28a}
.yr-sig.go{border:2px solid #ff5c5c;background:radial-gradient(circle at 50% 0,#ff5c5c33,#ff5c5c08)}.yr-sig.go .yr-lv{color:#ff8a8a}.yr-sig.go h3{font-size:44px;color:#fff;text-shadow:0 0 18px #ff5c5c;text-align:center;margin:8px 0 10px}
.yr-pg.on .yr-sig.go h3{animation:yrShake .5s .3s 2}@keyframes yrShake{0%,100%{transform:none}25%{transform:translateX(-5px) rotate(-2deg) scale(1.06)}75%{transform:translateX(5px) rotate(2deg) scale(1.06)}}
.yr-warn{font-size:12.5px;color:#ffcf7a;background:#ffb44d14;border-radius:10px;padding:8px 10px;margin-top:10px;line-height:1.5}.yr-ok{font-size:12.5px;color:#9fe8b7;margin-top:10px}
.yr-ch{display:flex;flex-direction:column;gap:8px;margin-top:auto;padding-top:8px}.yr-ch button{font:inherit;font-size:15px;font-weight:800;padding:14px;border-radius:14px;border:1px solid #ffffff33;background:#ffffff10;color:#fff;cursor:pointer}
.yr-ch button.main{background:linear-gradient(180deg,#ffd25e,#f0a92e);color:#2a1a00;border:0}.yr-ch button.red{background:linear-gradient(180deg,#ff6b6b,#d93c3c);color:#fff;border:0}
.yr-nav{max-width:520px;width:100%;margin:0 auto;padding:6px 16px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;display:flex}
.yr-nav button{flex:1;font:inherit;font-size:15px;font-weight:800;padding:13px;border-radius:14px;border:0;background:#ffffff14;color:#fff;cursor:pointer}
.yr-row.yr-w{flex-wrap:wrap}.yr-row.yr-w span{flex:1 1 100%}.yr-row.yr-w>div{flex:1 1 100%;text-align:right}.yr-row.yr-w b{font-size:15.5px;word-break:keep-all}
.yr-nx{margin-top:14px;padding:10px 12px;border-radius:12px;background:#ffffff0c;font-size:13px;line-height:1.5;color:#cfd3ff;word-break:keep-all;text-align:left}.yr-nx .yr-k{display:block;margin-bottom:3px}
.yr-end{margin:6px 0 10px;padding:14px;border-radius:16px;border:1px solid #ffffff22;background:#ffffff0c}.yr-end h3{margin:2px 0 6px;font-size:21px;word-break:keep-all}.yr-end p{margin:0;font-size:13px;line-height:1.55;color:#b8bde6;word-break:keep-all}
.yr-end.alt{border-color:#ffb44d88;background:#ffb44d10}.yr-end.alt h3{color:#ffd28a}.yr-cd{display:flex;gap:8px;font-size:13.5px;padding:6px 0;border-top:1px solid #ffffff10;word-break:keep-all}.yr-cd i{font-style:normal;min-width:16px;color:#9fe8b7}.yr-cd.no i{color:#8d93c4}`;
  document.head.appendChild(s);
}
 
const yrNext = (sc) => (sc.cal?.next ? `<div class="yr-nx"><span class="yr-k">내년에 올 것</span>${esc(sc.cal.next)}</div>` : "");
function yrCalPages(sc) {
  const c = sc.cal || {}, P = [];
  if (c.ten) P.push(`<div class="yr-pg"><div class="yr-h">${c.ten.n}년 특별 쪽<b>${esc(c.ten.head)}</b></div>
      ${c.ten.rows.map((r) => `<div class="yr-row yr-w"><span>${esc(r.k)}</span><div><b>${esc(r.v)}</b>${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</div></div>`).join("")}
      ${c.ten.line ? `<div class="yr-hi" style="margin-top:14px"><div>${esc(c.ten.line)}</div></div>` : ""}</div>`);
  if (c.end) { const e = c.end; P.push(`<div class="yr-pg"><div class="yr-h">엔딩 예고<b>지금대로면 엔딩: 「${esc(e.curN)}」</b></div>
      <div class="yr-end"><span class="yr-k">지금 가는 길</span><h3>${esc(e.curN)}</h3><p>${esc(e.why)}</p></div>
      ${e.alt ? `<div class="yr-end alt"><span class="yr-k">바꿀 수 있는 엔딩</span><h3>${esc(e.altN)}</h3>${e.conds.map((x) => `<div class="yr-cd${x.ok ? "" : " no"}"><i>${x.ok ? "✓" : "○"}</i><span>${esc(x.t)}</span></div>`).join("")}<p style="margin-top:8px">내년부터 홈 목표 줄에 이 조건이 걸려요.</p></div>` : `<div class="yr-end alt"><span class="yr-k">바꿀 수 있는 엔딩</span><p>지금 손에 쥔 엔딩이 고를 수 있는 가장 높은 쪽이에요. 끝까지 지키면 돼요.</p></div>`}</div>`); }
  return P;
}
function yearShow(sc) {
  yrCss();
  const d = sc.year || {}, f = sc.full, L = sc.line || { head: "한 해 수고 많았어요", sub: "" };
  const pct = (v) => `${Math.round((v || 0) * 100)}%`, sg = (v) => (v >= 0 ? "+" : "") + won(v);
  const run = S.ng?.n || 1, pics = (meta().album || []).filter((a) => a.run === run && String(a.when || "").startsWith(`${d.year}년`)).slice(0, 3);
  const dx = Math.max(0, d.xs ?? (d.x || 0)), xw = Math.min(1, dx / 2.5) * 100;  
  const ev = d.ev, partial = d.months && d.months < 12 ? ` <small style="display:inline;color:#8d93c4;font-size:11.5px">(${d.months}개월)</small>` : "";
  const pages = [
    `<div class="yr-pg yr-ttl"><span class="yr-sm">한 해가 저물었습니다</span><b>${d.year}</b><span class="yr-k2">결산</span><em>${esc(S.me.name)} · ${d.age ?? E.ageNow(S)}세</em></div>`,
    `<div class="yr-pg"><div class="yr-h">① 올해 숫자${partial}<b>${d.year}년 가계부</b></div>
      ${d.work || d.salSum ? `<div class="yr-row"><span>월급 합${d.bon ? ` · 성과급 ${won(d.bon)}` : ""}</span><b>${won(d.salSum + (d.bon || 0))}</b></div>` : ""}
      <div class="yr-row"><span>${d.work ? "투잡 이익" : "내 일 이익"}</span><b class="${d.side >= 0 ? "yr-in" : "yr-out"}">${d.hasJob ? sg(d.side) : "아직 없음"}</b></div>${d.bet ? `<div class="yr-row"><span>${esc(d.betN)}</span><b class="${d.bet >= 0 ? "yr-in" : "yr-out"}">${sg(d.bet)}</b></div>` : ""}
      ${d.work && d.hasJob && d.annual && dx >= 0.05 ? `<div class="tiny" style="color:#b8bde6;margin-top:8px">연봉(${won(d.annual)}) 대비 <b style="color:#fff">${dx.toFixed(1)}배</b></div><div class="yr-meter"><i style="width:${xw}%"></i><u style="left:40%" data-l="1배"></u><u style="left:60%" data-l="1.5배"></u><u style="left:80%" data-l="2배"></u></div>` : ""}
      <div class="yr-row"><span>투자 손익</span><b class="${d.inv >= 0 ? "yr-in" : "yr-out"}">${sg(d.inv || 0)}</b></div>
      <div class="yr-row"><span>순자산</span><div><b>${won(d.nw)}</b><small>${won(d.nw0)}에서 ${sg(d.nw - d.nw0)}</small></div></div>
      <div class="yr-row"><span>파이어 목표(${won(d.target)})까지</span><div><b>${pct(d.fire)}</b><small>작년보다 ${d.fire - d.fire0 >= 0 ? "+" : "−"}${Math.abs(Math.round((d.fire - d.fire0) * 100))}%p${d.kcY ? ` · 올해 아이 키운 몫 −${won(d.kcY)}` : ""}</small></div></div>
      ${ev ? `<div class="yr-row"><span>연말 평가</span><div><b>${esc(ev.g)}${ev.promo ? ` · ${esc(ev.promo)} 승진!` : ""}</b><small>연봉 ${ev.raise ? `+${(ev.raise * 100).toFixed(1)}%` : "동결"}${ev.bonus ? ` · 성과급 ${won(ev.bonus)}` : ""}</small></div></div>` : d.lv ? `<div class="yr-row"><span>연말 평가</span><div><b>육아휴직</b><small>올해는 평가 없음</small></div></div>` : ""}
      ${d.hl ? `<div class="yr-past"><span class="yr-k">올해 그 사람</span><div><span>${esc(d.hl)}</span></div></div>` : ""}
      ${(d.place || []).length ? `<div class="yr-past"><span class="yr-k">오래 다닌 곳</span>${d.place.map((l) => `<div><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
      ${(d.alum || []).length ? `<div class="yr-past"><span class="yr-k">옛 동료</span>${d.alum.map((l) => `<div><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
      ${(d.past || []).length >= 2 || (d.past || []).some((p) => p.q || (+p.x) >= 0.05) ? `<div class="yr-past"><span class="yr-k">지난 결산</span>${d.past.map((p) => `<div><b>${p.y}</b><span>「${esc(p.line)}」</span><em style="font-style:normal">${(+p.x) >= 0.05 ? `연봉의 ${(+p.x).toFixed(1)}배` : p.q ? "전업" : p.side < 0 ? "투잡 적자" : p.side > 0 ? "투잡 첫걸음" : "투잡 없음"}</em></div>`).join("")}</div>` : ""}</div>`,
    ...YRU.pages(d, won),  
    `<div class="yr-pg"><div class="yr-h">잠깐 쉬어 가기<b>다음 장 넘기기 전에</b></div><div class="yr-ad" data-yrad></div></div>`,
    `<div class="yr-pg"><div class="yr-h">② 올해의 장면<b>${d.year}년을 기억하며</b></div>
      ${pics.length ? `<div class="yr-pics">${pics.map((a) => `<i style="background-image:url('${esc(a.img || "")}')"></i>`).join("")}</div>` : ""}
      <div class="yr-hi">${(d.hi || []).length ? d.hi.map((h) => `<div>${esc(h)}</div>`).join("") : `<div>큰 사건 없이 조용히 지나간 한 해. 이런 해가 쌓여야 큰 해가 와요.</div>`}</div></div>`,
    `<div class="yr-pg"><div class="yr-q"><span class="yr-k">${d.year}년, 한 줄 정리</span><b>「${esc(L.head)}」</b><p>${esc(L.sub)}</p></div></div>`,
    ...yrCalPages(sc),  
    f ? `<div class="yr-pg"><div class="yr-h">③ 본잡 전환 신호<b>${esc(f.jn)} · 연봉의 ${(d.x || 0).toFixed(1)}배</b></div>
      <div class="yr-sig ${f.lv}"><div class="yr-lv">${f.lv === "go" ? "강력 신호" : f.lv === "strong" ? "강하게 권유" : "가능성 신호"} · ${f.step}배 돌파</div><h3>${esc(f.head)}</h3><p>${esc(f.body)}</p>
      ${f.emer ? `<div class="yr-ok">비상금 6개월치(${won(f.need)}) 준비 완료</div>` : `<div class="yr-warn">⚠ 비상금 6개월치(${won(f.need)})가 아직이에요(지금 ${won(Math.max(0, f.have))}). 나가도 되지만, 첫 비수기에 흔들릴 수 있어요.</div>`}</div>
      ${yrNext(sc)}<div class="yr-ch"><button data-ch="0" class="${f.lv === "go" ? "red" : "main"}">${esc(sc.choices[0].t)}</button><button data-ch="1">${esc(sc.choices[1].t)}</button></div></div>`
      : `<div class="yr-pg"><div class="yr-q"><span class="yr-k">${d.year + 1}년</span><b>새해에도 퇴근 후 3시간</b><p>${d.work && d.hasJob && d.annual ? `투잡 이익이 연봉을 넘으면${dx >= 0.05 ? `(지금 ${dx.toFixed(1)}배)` : ""} 연말에 본잡 전환 신호가 와요.` : d.work ? "퇴근 후 시간을 무엇으로 채울지, 새해에 정해 봐요." : "내 일로 맞는 새해. 오늘도 사장님 출근!"}</p>${yrNext(sc)}</div><div class="yr-ch"><button data-ch="0" class="main">다음 해로</button></div></div>`,
  ];
  const N = pages.length;
  $modal.innerHTML = `<div class="yr" role="dialog" aria-label="${esc(sc.title)}"><div class="yr-top"><div class="yr-dots">${pages.map(() => "<i></i>").join("")}</div><button class="yr-skip" data-yrskip>건너뛰기 ››</button></div><div class="yr-body">${pages.join("")}</div><div class="yr-nav"><button data-yrnext>다음 ›</button></div></div>`;
  const root = $modal.querySelector(".yr"), P = [...root.querySelectorAll(".yr-pg")], dots = [...root.querySelectorAll(".yr-dots i")], nav = root.querySelector(".yr-nav"), skip = root.querySelector("[data-yrskip]");
  let at = -1, adDone = false, tmr = null;
  const go = (i) => {
    i = Math.max(0, Math.min(N - 1, i)); if (i === at) return; clearTimeout(tmr);
    P.forEach((p, k) => { p.classList.toggle("on", k === i); p.classList.toggle("past", k < i); });
    dots.forEach((x, k) => x.classList.toggle("on", k <= i));
    if (!adDone && P[i].querySelector("[data-yrad]")) { adDone = true; yearAdSlot(root.querySelector("[data-yrad]"), sc.tip); }
    nav.style.visibility = i === N - 1 ? "hidden" : ""; skip.style.visibility = i === N - 1 ? "hidden" : "";
    if (i === N - 1 && f) try { FX.play(f.lv === "go" ? "win" : "scene"); } catch (e) {}
    at = i;
    if (i === 0) tmr = setTimeout(() => { if (at === 0 && root.isConnected) go(1); }, 2400);
  };
  YRU.bind(root, d, won);
  root.querySelector("[data-yrnext]").onclick = () => go(at + 1);
  skip.onclick = () => go(N - 1);
  P.forEach((p, k) => p.addEventListener("click", (e) => { if (k < N - 1 && !e.target.closest("button")) go(at + 1); }));
  root.querySelectorAll("[data-ch]").forEach((b) => b.onclick = () => {
    clearTimeout(tmr);
    const i = +b.dataset.ch, res = E.choose(S, i); save(); FX.play("ok");
    if (!f) { closeWin(); return continueChain(); }
    const after = () => openWin(`<div class="scene"><h2>${i === 0 && (S.co.quit || S.co.fired) ? "본잡 전환" : esc(sc.title)}</h2><div class="result"><div class="txt">${esc(res.text || "")}</div>${res.lines.length ? `<div class="effs">${res.lines.map((l) => `<span>${esc(l)}</span>`).join("")}</div>` : ""}</div><button class="btn gold" style="width:100%;margin-top:12px;padding:12px" data-ok>확인</button></div>`, (el2) => el2.querySelector("[data-ok]").onclick = () => { closeWin(); continueChain(); }, true, true);
    closeWin();
    if (i === 0 && S.co.quit) cinePlay({ kind: "event", title: f.lv === "go" ? "나왔다!" : "본잡 전환", text: `${d.year}년 겨울, 사직서를 냈다. 내일부터 출근지는 ${jo(f.jn, "이다", "다")}.` }, "full_" + f.job, after);
    else after();
  });
  FX.play("scene");
  const jp = (location.hash.match(/yrp(\d)/) || [])[1];  
  go(jp ? +jp : 0);
}
 
function warnPlay(sc, done) {
  const w = sc.warn || {}, el = document.createElement("div"); el.className = "a6w";
  el.innerHTML = `<div class="a6w-st t"></div><div class="a6w-mid"><div class="a6w-w">WARNING</div><div class="a6w-h">${esc(w.head || sc.title)}</div>${w.sub ? `<div class="a6w-s">${esc(w.sub)}</div>` : ""}<div class="a6w-go">눌러서 계속</div></div><div class="a6w-st b"></div>`;
  document.body.appendChild(el); FX.play("bad"); setTimeout(() => { if (el.isConnected) FX.play("bad"); }, 450);
  let ok = false; setTimeout(() => { ok = true; el.classList.add("rdy"); }, 900);
  el.onclick = () => { if (!ok) return; el.remove(); done(); };
}
 
function burnPlay(sc, done) {
  const w = sc.burn || {}, el = document.createElement("div"); el.className = "a6w a6burn";
  el.innerHTML = `<div class="a6w-st t"></div><div class="a6w-mid"><div class="a6w-w">BURNING</div><div class="a6w-h">${esc(w.head || sc.title)}</div>${w.sub ? `<div class="a6w-s">${esc(w.sub)}</div>` : ""}<div class="a6burn-x">수입 ×2</div><div class="a6w-go">눌러서 계속</div></div><div class="a6w-st b"></div>`;
  document.body.appendChild(el); FX.play("win"); setTimeout(() => { if (el.isConnected) FX.play("ok"); }, 450);
  let ok = false; setTimeout(() => { ok = true; el.classList.add("rdy"); }, 900);
  el.onclick = () => { if (!ok) return; el.remove(); done(); };
}
 
function tblHtml(t) {
  return `<table class="sc-tbl"><thead><tr>${t.head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr${r.rec ? ' class="rec"' : ""}>${r.c.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>${t.why ? `<div class="sc-why"><b>추천</b> ${esc(t.why)}</div>` : ""}${t.more ? `<details class="sc-more"><summary>자세히 ▾</summary><div>${esc(t.more)}</div></details>` : ""}`;
}
let WHOJOB = null;  
 
function againWin(sc, i) {
  const pf = ui.preFx; ui.preFx = null; const L = pf ? [pf.msg, ...(pf.lines || [])].filter(Boolean) : [], c = sc.choices[i]; FX.play("scene");
  openWin(`<div class="scene"><h2>${esc(XR.plain(sc.title))} <span class="tag gold">지난 인생에서 본 일</span></h2>${L.length ? `<div class="small muted" style="margin:0 0 8px">${L.map(esc).join(" · ")}</div>` : ""}
    <div class="choices"><button data-ag="1"><span>${AG.older(S, sc) ? "예전처럼" : "지난번처럼"} 한다<small class="f4sub">${esc(XR.plain(c.t))}</small></span>${c.pct != null ? `<span class="pct">${D.STATS[c.check.stat]} ${c.pct}%</span>` : ""}</button><button data-ag="0"><span>이번에는 다르게 한다</span></button></div></div>`, (el) => el.querySelectorAll("[data-ag]").forEach((b) => b.onclick = () => {
    if (S.pending !== sc) return; if (b.dataset.ag === "0") { sc._agOpen = 1; save(); closeWin(); return showScene(); }
    const res = E.choose(S, i); save(); FX.play(res.ok === false ? "bad" : "ok"); closeWin(); toast([...(res.ok === false && c.ng?.text ? [XR.plain(c.ng.text).split(/(?<=[.!?])\s/)[0]] : []), ...(res.lines || [])], `${XR.plain(sc.title)} · ${res.check || (AG.older(S, sc) ? "예전처럼 했다" : "지난번처럼 했다")}`); continueChain();
  }), true, true);
}
function showScene() { WHOJOB = S.pending?.whoJob ? [S.pending.who, S.pending.whoJob] : null;
  const sc = S.pending; if (!sc) return;
  bgmGo();
  if (document.querySelector(".cine, .a6w, .trt-ov")) return;  
  { const ai = AG.pick(S, sc); if (ai >= 0) return againWin(sc, ai); }  
  if (sc.warn && !sc._warned) { sc._warned = 1; return warnPlay(sc, () => { if (S.pending === sc) showScene(); }); }  
  if (sc.burn && !sc._burned) { sc._burned = 1; return burnPlay(sc, () => { if (S.pending === sc) showScene(); }); }  
  if (sc.kind === "year") return yearShow(sc);  
  if (sc.obImg && !sc._obimg) { sc._obimg = 1; if (sc.obOnly) sc._cined = 1;   return showCine({ k: "ob", img: sc.obImg, cg: true, people: [], title: sc.title, line: XR.plain(sc.text).split("\n")[0], when: `${E.ymLabel(S)} · ${E.ageNow(S)}세`, tag: sc.tag || "인생" }, () => { if (S.pending === sc) showScene(); }); }  
  if (sc.lvCut && !sc._lvcut) { sc._lvcut = 1; const c = cutNorm(sc.lvCut, sc.who); if (c && lvCutPlay({ ...c, title: sc.title, line: sc.kind === "story" ? XR.plain(sc.text).split("\n")[0] : XR.plain(sc.text).split(/(?<=[.!?])\s/).slice(0, 2).join(" ") }, () => { if (S.pending !== sc) return; if (sc.kind === "story") { E.choose(S, 0); save(); closeWin(); continueChain(); } else showScene(); }, sc.who)) { sc._cined = 1; return; } }  
  { const ck = cineKey(sc); if (ck && !sc._cined) { sc._cined = 1; return cinePlay(sc, ck, () => { if (S.pending !== sc) return; if (sc.kind === "story") { E.choose(S, 0); save(); closeWin(); continueChain(); } else showScene(); }); } }
  if (sc.onChoose) for (const U of [...Object.values(UJ), IGT_UI.hook, CST_UI.hook]) if (U.scene?.(jctx(), sc, continueChain)) return FX.play("scene");  
  FX.play(sc.kind === "wedding" ? "win" : "scene");
  let segs = null; try { segs = XR.dialog(S, sc, sc.text); } catch (e) { console.warn(e); }
  const talk = !!segs && segs.some((x) => x.k !== "n");  
  let lead = sc.who; try { lead = sc.obImg ? null : XR.leadOf(S, sc, segs) || sc.who; } catch (e) {}  
  const who = lead && XR.who(lead);
  const pf = ui.preFx; ui.preFx = null;
  const pre = pf && (pf.msg || pf.lines.length) ? `<div class="prefx tjp">${pf.pic ? `<img class="a6pic-t" src="img/ig/${esc(pf.pic)}.webp" alt="">` : ""}${pf.msg ? `<div class="tjt-m">${esc(pf.msg)}</div>` : ""}${pf.lines.filter(Boolean).length ? `<div class="tjt-c">${pf.lines.filter(Boolean).map((l) => `<span class="${toastKind(String(l))}">${esc(l)}</span>`).join("")}</div>` : ""}</div>` : "";  
  const expr = sc.expr || (sc.kind === "meet" ? "neutral" : sc.kind === "wedding" ? "blush" : sc.kind === "arc" ? (sc.stage === 3 ? "blush" : "smile") : "neutral");
  if (sc.rooms) queueMicrotask(() => { if (S.pending === sc) L3U.bind($modal, sc); });
  const f3h = sc.onChoose === "f3" ? F3U.scene(sc, f3Ctx()) : null; if (f3h) queueMicrotask(() => { if (S.pending === sc) F3U.bind($modal, sc, f3Ctx()); });  
  openWin(f3h ? `<div class="scene"><h2>${esc(sc.title)}${sc.tag ? ` <span class="tag gold">${esc(sc.tag)}</span>` : ""}</h2>${pre}${f3h}</div>` : `<div class="scene"${sc.unl ? ' style="word-break:keep-all"' : ""  }><h2>${esc(String(sc.title).replace(/^선배 찾아가기 · (.+?) (\d+\/\d+)(?: · (질문 \d+\/\d+))?$/,(m, j, a, b) => `${j} 선배 ${a}${b ? ` · ${b}` : ""}`))}${sc.tag ? ` <span class="tag gold">${esc(sc.tag)}</span>` : ""}</h2>
    ${who ? stageWho(lead, expr, "full", sceneBg(sc, lead), `<b>${esc(who.name)}</b><span>${esc(XR.EXTRA[lead] ? XR.EXTRA[lead].role || (lead === "x05" && (S.age >= 38 || S.flags?.fe_p_retire !== undefined) ? "33년 일하고 퇴직"   : who.job) : lead === sc.who && sc.whoJob ? sc.whoJob : jobNow(lead, who.job))}</span>`) ?? `<div class="who${sc.mentor ? " big" : ""}"><div class="pic">${img(faceSrc(lead, expr))}</div><div><b>${esc(who.name)}</b><div class="tagline">${esc(jobNow(lead, who.job))} · ${esc(who.tagline || "")}</div></div></div>` : ""}
    ${KU.sceneHead(S, sc)}${sc.view && !who ? `<img src="img/bg/${esc(sc.view)}.webp" alt="" style="display:block;width:100%;height:clamp(96px,20vh,170px);object-fit:cover;object-position:50% 40%;border-radius:12px;margin:4px 0 10px${sc.dim ? ";filter:brightness(.5) saturate(.7)" : ""}">`   : ""}${sc.pic ? `<img class="a6pic-sc" src="img/ig/${esc(sc.pic)}.webp" alt="">` : ""}${talk ? dlgHtml(segs, expr) : `<div class="txt">${esc(XR.plain(sc.text))}</div>`}
    ${sc.letters ? BETU.letters(sc, esc) : ""}${sc.tbl ? tblHtml(sc.tbl) : ""}${pre}${KU.nameBox(sc)}${RLU.hint(S, sc, esc)}<div class="choices">${sc.rooms ? L3U.html(sc, esc) : ((H) => sc.choices.map((c, i) => { const short = (x) => x.cost > 0 && S.cash < x.cost, spare = short(c) && sc.choices.every(short) && i === sc.choices.reduce((a, x, j) => (x.cost < sc.choices[a].cost ? j : a), 0)  , lock = !!c.lock && sc.choices.some((x, j) => j !== i && !x.lock && !short(x))  , poor = (short(c) && !spare) || lock;   return `<button data-ch="${i}" class="${H[i] && !poor ? "a6rec" : ""}" ${poor ? "disabled" : ""}><span>${H[i] && !poor ? `<i class="a6rec-t ${/모 아니면 도/.test(H[i]) ? "g" : ""}">${H[i]}</i>` : ""}${esc(XR.plain(c.t))}${c.sub && sc.onChoose === "pn_way" ? `<br><small class="muted">${esc(c.sub)}</small>` : c.sub && F4U.on() ? `<small class="f4sub">${esc(c.sub)}</small>` : ""}${spare ? '<br><small class="muted">돈이 모자라요. 투자금에서 빼거나 마이너스로 남아요</small>' : ""}${lock ? `<br><small class="muted">${typeof c.lock === "string" ? esc(c.lock) : "지금은 고를 수 없어요"}</small>` : poor ? `<br><small class="bad">현금이 모자라요 · 지금 ${won(Math.max(0, Math.floor(S.cash)))}</small>` : ""}</span>${c.pct != null ? `<span class="pct">${D.STATS[c.check.stat]} ${c.pct}%</span>` : ""}</button>`; }).join(""))(hintsOf(sc))}</div>${S.t < E.HINT_T && !sc.rooms && hintsOf(sc).some(Boolean) ? `<div class="tiny muted" style="margin-top:4px;text-align:center">처음 2년 동안은 좋은 선택지에 추천 표시가 붙어요</div>` : ""}</div>`, (el) => el.querySelectorAll("[data-ch]").forEach((b) => b.onclick = () => {
    if (b.disabled) return;  
    if (!b._mg && MGPU.offer(S, sc, +b.dataset.ch, { openWin, closeWin, esc, meta, setMeta, record: mgRecord, go: () => { b._mg = 1; b.onclick(); } })) return;  
    if (!b._mg && TSTU.offer(S, sc, +b.dataset.ch, { openWin, closeWin, esc, record: mgRecord, stat: SJ.ENTRY[sc.job]?.st, go: () => { b._mg = 1; b.onclick(); } })) return;  
    if (!b._mg && TXMG.offer(S, sc, +b.dataset.ch, { openWin, closeWin, esc, record: mgRecord, go: () => { b._mg = 1; b.onclick(); } })) return;  
    if (!b._mg && CMG.offer(S, sc, +b.dataset.ch, { openWin, closeWin, esc, meta, setMeta, record: mgRecord, go: () => { b._mg = 1; b.onclick(); } })) return;  
    if (sc.kidName && sc.choices[+b.dataset.ch]?.custom) { const v = (el.querySelector("[data-a6kname]")?.value || "").trim(); if (!KU.nameOk(v)) return toast([], "이름은 한글 1~4자로 써 주세요"); if (S.fam.kids.some((k) => k.name === v && k.id !== sc.kidName.id)) return toast([], "형제와 다른 이름으로 지어 주세요"); S._kidName = v; }  
    const res = E.choose(S, +b.dataset.ch); save(); FX.play(res.ok === false ? "bad" : "ok"); if (sc.who && res.lines) res.lines = lvFuzz(res.lines, sc.who);  
    const next = () => { closeWin(); if (S._prBedRedo) return bedRedoAsk(); if (sc.onChoose) for (const U of [...Object.values(UJ), IGT_UI.hook, CST_UI.hook]) if (U.sceneEnd?.(jctx(), sc, continueChain)) return;   continueChain(); };
    if (!res.lines.length && !res.text && !res.check && !res.lvCut) return next();  
    openWin(`<div class="scene"><h2>${esc(sc.title)}</h2>${who ? stageWho(lead, res.ok === false ? "sad" : sc.kind === "wedding" || sc.kind === "arc" ? "blush" : "smile", "half", sceneBg(sc, lead)) ?? `<div class="who"><div class="pic">${img(faceSrc(lead, res.ok === false ? "sad" : "smile"))}</div></div>` : ""}
      <div class="result">${res.check ? `<div class="${res.ok ? "ok" : "ng"}">${esc(res.check)}</div>` : ""}${resTxt(sc, res, segs)}${res.lines.length ? `<div class="effs">${res.lines.map((l) => `<span>${esc(l)}</span>`).join("")}</div>` : ""}</div>
      <button class="btn gold" style="width:100%;margin-top:12px;padding:12px" data-ok>확인</button></div>`, (el2) => el2.querySelector("[data-ok]").onclick = next, true, true);
    if (res.lvCut) lvCutPlay(res.lvCut, null, sc.who);  
  }), true, true);
}
 
function bedRedoAsk() {
  const id = S._prBedRedo; S._prBedRedo = null; save(); const rm = S.pr?.rooms?.find((x) => x.id === id);
  if (!rm) return continueChain();
  openWin(`<div class="scene"><h2>빈자리를 채울까요?</h2><div class="txt">${esc(rm.name)}에서 침대를 뺀 자리가 비었어요. 침대 대신 다른 가구를 넣을까요? 밤샘 손님용으로는 펼치는 바닥 침구와 매트장이 괜찮아요.</div>
    <div class="choices"><button data-bedredo="1">꾸미기 열기</button><button data-bedredo="0">나중에</button></div></div>`, (el) => el.querySelectorAll("[data-bedredo]").forEach((b) => b.onclick = () => { closeWin(); if (b.dataset.bedredo === "1") DK.decoOpen(dctx(), "pr", id); else continueChain(); }), true, true);
}
 
const DL_IC = { chat: "💬", msg: "✉", mail: "📧", bell: "🔔" };
function dlgHtml(segs, expr = "neutral") {
  return `<div class="a6dl">${segs.map((x, i) => {
    const d = `style="animation-delay:${(Math.min(i, 7) * 0.13).toFixed(2)}s"`;
    if (x.k === "n") return `<p class="a6dl-n" ${d}>${esc(x.t)}</p>`;
    if (x.k === "p") return `<div class="a6dl-p" ${d}><span class="a6dl-ic">${DL_IC[x.ic] || "💬"}</span><div class="a6dl-b"><b>${esc(x.name)}</b><p>${esc(x.t)}</p></div></div>`;
    const me = x.id === "me", c = me ? null : XR.who(x.id), ex = XR.EXTRA[x.id];
    const sub = me ? "" : ex ? ex.role : c?.bit ? "" : WHOJOB && WHOJOB[0] === x.id ? WHOJOB[1] : jobNow(x.id, c?.job);
    return `<div class="a6dl-s ${me ? "me" : ""}" ${d}><span class="a6dl-f">${img(me ? meSrc("neutral") : faceSrc(x.id, expr))}</span><div class="a6dl-b"><b>${esc(me ? S.me.name : c?.name || "")}${sub ? `<i>${esc(sub)}</i>` : ""}${x.via ? `<em>${esc(x.via)}</em>` : ""}</b><p>${esc(x.t)}</p></div></div>`;
  }).join("")}</div>`;
}
function resTxt(sc, res, segs) {
  let g = null; try { g = XR.dialog(S, sc, res.text || "", XR.lastSpeaker(segs)); } catch (e) {}
  return g && g.some((x) => x.k !== "n") ? dlgHtml(g, res.ok === false ? "sad" : "smile") : `<div class="txt">${esc(XR.plain(res.text))}</div>`;
}
 
function sjNo() {
  const why = SJ.startLock(S); if (!why) return render();
  FX.play("bad");
  openWin(`<div class="scene"><h2>아직 이르다 <span class="tag gold">투잡 탐색</span></h2><div class="a6dl"><div class="a6dl-s"><span class="a6dl-f">${img(meSrc("neutral"))}</span><div class="a6dl-b"><b>${esc(S.me.name)}<i>속마음</i></b><p>${esc(why)}</p></div></div></div>
    <div class="row" style="margin-top:12px"><button class="btn grow" data-g="co">회사로</button><button class="btn grow" data-g="hobby">취미로</button><button class="btn gold grow" data-close>알겠어</button></div></div>`, (w) => w.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => { closeWin(); go(b.dataset.g); }), false, true);
}
 
 
const noteNeed = (sc) => !!cineKey(sc) || AG.pick(S, sc) >= 0;
function noteWin() {
  return NTU.open({ S, E, XR, esc, img, face: (id) => faceSrc(id, "neutral"), won, openWin, closeWin, save, FX, stat: (k) => D.STATS[k], hints: (sc) => (S.t < E.HINT_T ? hintsOf(sc) : []), fuzz: lvFuzz, needWin: noteNeed, toWindow: showScene, cont: continueChain, cut: (k, who) => lvCutPlay(k, null, who) });
}
function resumeChain() { if (S && (S.pending || S.sceneQ?.length || NTU.due(S))) continueChain(); else render(); }
 
const endKeep = (x) => !!x && (x.kind === "year" || x.kind === "story" || !!x.f3 || x.id === "life_30th"  );  
const endLeft = () => !!S && !S.over && !!S.ended && !FIN_ON && (endKeep(S.pending) || (S.sceneQ || []).some(endKeep));
function continueChain() {
  if (S.car?.shop && !S.pending && !S.over && !S.ended) { S.car.shop = 0; save(); return CU.carShop(gcx(), continueChain); }  
  if (S.over && (S.pending || S.sceneQ?.length)) { S.pending = null; S.sceneQ = []; save(); }  
  if (S.ended && !S.over) {  
    const keep = endKeep; const n0 = (S.pending ? 1 : 0) + (S.sceneQ?.length || 0);
    if (RD.isR1(S)) { const nm = S.cal % 12 + 1, L = [S.pending, ...(S.sceneQ || [])].filter((x) => x && !keep(x) && (x.pace === "keep" || (!x.onChoose && x.id && x.choices?.length > 1 && (!x.when?.months?.length || x.when.months.includes(nm))))); if (L.length) S.sceneLater = [...(S.sceneLater || []), ...L.map((x) => ({ ...x, _lt: x._lt ?? S.t }))]; }  
    if (S.pending && !keep(S.pending)) S.pending = null; S.sceneQ = (S.sceneQ || []).filter(keep);
    if (n0 !== (S.pending ? 1 : 0) + S.sceneQ.length) save();
  }
  render();
  if (S.pending) return showScene();
  if (NTU.due(S) && noteWin()) return;  
  const nx = E.nextQueuedScene(S); if (nx) return showScene();
  if (S.gc?.offers?.length && !S.over && !S.ended) return CU.pickWin(gcx(), continueChain);  
  if (S.over || S.ended) render();
  else if (S.ob) { ui.obChain = S.t; setTimeout(obAfter, 30); }  
}

 
 
 
const NOTE_UNL = /해금|🔓|열림:|열렸|(^|[\s·])Lv\d|\d단계 「/;
const NOTE_RANK = [/해금|🔓|열림:|열렸|(^|[\s·])Lv\d|\d단계|승진!/, /경고|⚠|징계|연체|바닥|대출|해고|감봉|정지|단속|폐점|폐업/, /계약|오픈|개업|양도/, /평가|연봉|승진|성과급|보너스/, /[+−-] ?[\d,.]+ ?(만|억|%)|매출|순이익|수익|소득세|세금/, /호감|믿음|인연|마음/];
const noteRank = (n) => { const i = NOTE_RANK.findIndex((rx) => rx.test(n)); return i < 0 ? NOTE_RANK.length : i; };
function receiptNotes(notes) {
  const N = (notes || []).filter((n) => !/회비만 냈다$/.test(n)); if (!N.length) return "";
  const row = (n) => `<div>${esc(n)}</div>`;
  if (N.length <= 2) return `<div class="notes">${N.map(row).join("")}</div>`;  
  let top = 0; N.forEach((n, i) => { if (noteRank(n) < noteRank(N[top])) top = i; });
  const pt = N.filter((n, i) => i !== top && /스킬 포인트 \+/.test(n));  
  const rest = N.filter((n, i) => i !== top && !pt.includes(n)), unl = N.filter((n) => NOTE_UNL.test(n)).length, unlRest = rest.filter((n) => NOTE_UNL.test(n)).length;
  if (!rest.length) return `<div class="notes">${row(N[top])}${pt.map(row).join("")}</div>`;
  return `<div class="notes">${row(N[top])}${pt.map(row).join("")}<details class="os-notes"><summary>이번 달 일 ${rest.length}개 더${unl >= 2 && unlRest ? ` · <b class="gold">새로 열린 것 ${unlRest}개 포함</b>` : ""} ▾</summary>${rest.map(row).join("")}</details></div>`;
}
 
function foldHtml(rc) { return rc.fold?.length ? `<div class="a6fold">${rc.fold.map((f, j) => `<button class="a6fold-l" data-fold="${j}"${E.canUnfold(S) ? "" : " disabled"}><span>${esc(f.line)}</span><i>다시 고르기 ›</i></button>`).join("")}</div>` : ""; }
function foldBind(el, rc, go) { el.querySelectorAll("[data-fold]").forEach((b) => b.onclick = () => { const f = rc.fold?.[+b.dataset.fold]; if (!f || !E.unfold(S, f.k)) { b.disabled = true; return toast([], "이미 지나간 일이에요"); } save(); go(); }); }
const etcLine = (rc, d) => rc.etc?.[d]?.length ? `<div class="tiny rc-sc">${rc.etc[d].map(([n, v]) => `${esc(n)} ${won(v)}`).join(" · ")}</div>` : "";  
 
function rcGoLater(g) { const s0 = S, t0 = S.t; RCU.after(() => !S.pending && !S.sceneQ?.length && !$modal.innerHTML && !document.querySelector(".cine, .a6w, .trt-ov"), () => S === s0 && S.t === t0 && !S.over && !S.ended, () => { if (["home", "map", "me"].includes(g)) go(g); else todoGo(g === "money" ? "act:money" : g); }); }
function endMonthFlow(force) {
  if (S.pending) return showScene();
  if (S.ob && !ui.obBusy && !$modal.innerHTML && OBU.unlockDue(S) && OBU.unlockHold(S)) { ui.obHoldT = S.t; ui.obHoldAt = 0; return void obAfter(); }  
  if (!force && S.ap > 0 && STU.askNextOn()) return openWin(`<h2>행동력이 ${S.ap} 남았어요 <button class="x" data-close>✕</button></h2><div class="small muted">남은 행동력은 다음 달로 넘어가지 않아요. ${QR.held(S) ? "마지막 1은 사람 만나는 데 쓰는 달이에요. 지도에서 말을 걸거나 한잔해요." : "쉬기라도 하면 스태미너가 차요."}</div><div class="todo" style="margin-top:10px">${(QR.held(S) ? [] : E.todos(S)).slice(0, 4).map((t, i) => `<button class="l${t.lv}" data-nti="${i}" ${t.go ? "" : "disabled"}><span class="dot"></span><span class="grow">${esc(t.text)}</span>${t.go ? `<span class="muted">›</span>` : ""}</button>`).join("")}</div>${((n) => (n ? `<button class="btn" style="width:100%;margin-top:10px;min-height:44px" data-f4pl>남은 저녁 넘기기 ⚡${n}</button>` : ""))(F4U.planAp(f4Ctx()))}<div class="row" style="margin-top:12px"><button class="btn grow" data-force>그래도 넘기기</button><button class="btn gold grow" data-close>더 하기</button></div>`, (el) => { el.querySelector("[data-f4pl]")?.addEventListener("click", () => { closeWin(); F4U.planWin(f4Ctx()); }); const td = E.todos(S).slice(0, 4); el.querySelectorAll("[data-nti]").forEach((b) => b.onclick = () => { const t = td[+b.dataset.nti]; if (!t?.go) return; closeWin(); todoGo(t.go, t); }); el.querySelector("[data-force]").onclick = () => { closeWin(); endMonthFlow(true); }; });  
  const prevYM = E.ymLabel(S); ui.lastSpot = null;  
  const rc = E.endMonth(S); if (!rc) return;
  const inc = Object.entries(rc.inc).filter(([, v]) => Math.round(v)), exp = Object.entries(rc.exp).filter(([, v]) => Math.round(v));
  const ti = inc.reduce((a, [, v]) => a + v, 0), te = exp.reduce((a, [, v]) => a + v, 0);
  S.lastNet = Math.round(ti - te); save(true); FX.play(ti - te >= 0 ? "coin" : "month");
  const rcBefore = RCU.keep(ui, S, rc); ui.rcGo = null;
  openWin(`<div class="receipt"><h4>${esc(prevYM)} 영수증</h4><div class="tiny" style="text-align:center;margin-bottom:6px">${esc(S.me.name)} · ${esc(S.co.quit || S.co.fired ? "전업" : S.co.name)}</div>
    ${inc.map(([k, v]) => `<div class="dl" data-rck="i:${esc(k)}"><span>${esc(k === "그 밖의 일" ? "그 밖의 수입" : k)}</span><span class="in">+${won(v)}</span></div>${k === "그 밖의 일" ? etcLine(rc, 1) : ""}`).join("")}
    ${exp.map(([k, v]) => `<div class="dl" data-rck="e:${esc(k)}"><span>${esc(k === "그 밖의 일" ? "그 밖의 지출" : k)}</span><span class="out">−${won(v)}</span></div>${k === "그 밖의 일" ? etcLine(rc, 0) : ""}${rc.sc?.[k]?.length ? `<div class="tiny rc-sc">${rc.sc[k].map(([n, a]) => `${esc(n)} ${won(a)}`).join(" · ")}</div>` : ""}`).join("")}
    <div class="tot"><span>이번 달</span><span class="${ti - te >= 0 ? "in" : "out"}">${ti - te >= 0 ? "+" : "−"}${won(Math.abs(ti - te))}</span></div>
    ${rc.jobs?.length > 1 ? rc.jobs.map(([n, v]) => `<div class="dl rc-jb" data-rck="j:${esc(n)}"><span>${esc(n)}</span><span class="${v < 0 ? "out" : ""}">${v < 0 ? "−" : ""}${won(Math.abs(v))}</span></div>`).join("") : ""}<div class="dl" data-rck="net"><span>투잡 순수익${rc.jobs?.length === 1 ? ` (${esc(rc.jobs[0][0])})` : ""}</span><span>${won(rc.side)}</span></div><div class="dl" data-rck="cash"><span>잔고</span><span>${won(rc.cash)}</span></div></div>
    ${receiptNotes(rc.fold ? rc.notes.filter((n) => !rc.fold.some((f) => f.line === n)) : rc.notes)}${foldHtml(rc)}
    ${!S.over && S.debtLate > 0 ? `<div class="danger-box"><b>⚠ 카드값 연체 ${S.debtLate}개월째</b><div>신용 한도까지 다 써서 잔고가 마이너스예요. <b>3개월 연속</b>이면 개인회생(이번 인생 끝)이에요. 남은 기회 <b>${3 - S.debtLate}번</b>.</div><div class="tiny">살릴 방법: 적자 지점 양도·매각 · 비싼 지출 줄이기 · 야근·성과로 월급 지키기 · 투잡 수입 올리기</div></div>` : (() => { const rw = E.runway(S); return !S.over && rw.months <= 3 ? `<div class="danger-box warn"><b>⚠ ${rw.months ? `이대로면 ${rw.months}달 뒤` : "다음 달이면"} 돈이 바닥나요</b><div>월 ${won(-rw.net)} 적자 · 남은 신용 한도 ${won(rw.credit)}. 한도를 다 쓰고 3달 연속 마이너스면 개인회생이에요.</div></div>` : ""; })()}
    <button class="btn gold" style="width:100%;margin-top:12px;padding:12px" data-ok>${S.sceneQ.length ? `다음 (${NTU.btnText(S)})` : "다음 달 시작"}</button>`, (el) => { const go = () => { const want = ui.rcGo; ui.rcGo = null; closeWin(); continueChain(); if (!S.over && !S.ended && !$modal.querySelector(".a6nt")  ) toast([`행동력 ${S.apMax}`, `스태미너 ${Math.round(S.hp)}`], `${S.year}년 ${S.cal}월`); if (want) rcGoLater(want); }; el.querySelector("[data-ok]").onclick = go; foldBind(el, rc, go); RCU.bind(el, { S, rc, prev: rcBefore, esc, save, onGo: (g) => { ui.rcGo = g; el.querySelector("[data-ok]").click(); } }); }, true);
}

 
function lvtDemo(h) {
  S.ng = { ...(S.ng || {}), n: 2 }; S.ap = 9;
  const LP = GDATA.LOVE_P || {}, rom = (q) => E.CHAR[q] && E.isRomanceable(S, E.CHAR[q]) && !E.CHAR[q].rank, sc0 = /-lv(ask|story)/.test(h);
  const id = (sc0 || h.includes("-lvtemp") ? Object.keys(LP).find(rom) : null) || S.cast.find(rom) || Object.keys(E.CHAR).find(rom); if (!id) return;
  const x = E.ensureRel(S, id), c = E.CHAR[id], T = (x.tn = x.tn || {}), lover = /-lv(crisis|gate|temp|story)/.test(h);
  if (lover) Object.assign(x, { lover: true, loverSince: S.t - (h.includes("-lvgate") ? 11 : h.includes("-lvtemp") ? 7 : 14), aff: 80, dateT: S.t - (h.includes("-lvcrisis") ? 2 : 0), stage: 3 });
  else Object.assign(x, { aff: h.includes("-lvrival") ? 66 : h.includes("-lvlate") ? 70 : 52, stage: 2 });
  T.kn = { l: (c.likes || []).slice(0, 1), d: [], n: LP[id]?.ask?.[0]?.learn ? [LP[id].ask[0].learn] : [] };
  if (h.includes("-lvrival")) S.lvt = { ...(S.lvt || {}), rv: { id, t0: S.t - 3, end: S.t + 1, how: "인별" } };
  if (h.includes("-lvcool")) T.cool = S.t + 2;
  if (h.includes("-lvlate")) T.late = S.t - 1;
  if (h.includes("-lvluke")) { T.wm = 1; T.lk = { t: S.t - 1, a: 62, p: h.includes("-lvluke2") ? 1 : 0 }; x.aff = 44; x.last = S.t - 7; }  
  if (h.includes("-lvlukesc")) { render(); E.openScene(S, LVX.lukeScene(S, id)); showScene(); return; }
  if (h.includes("-lvcrisis")) T.cr = { lv: 2, kind: "jeal", t: S.t };
  if (h.includes("-lvgate")) T.g = h.includes("-lvgateok") ? { parents: { st: "ok", t: S.t - 3 }, money: { st: "ok", t: S.t - 2 }, life: { st: "ok", t: S.t - 1 } } : { parents: { st: "ok", t: S.t - 3 }, money: { st: "wait", t: S.t - 1 }, life: { st: "fail", t: S.t } };
  if (sc0) {  
    const P = LP[id], F = (t) => LVX.lvtFill(S, id, t), n = +((h.match(/-lv(?:ask|story)(\d+)/) || [])[1] || 1) - 1;
    let sc = null;
    if (h.includes("-lvask")) { const A = (P.ask || [])[n] || (P.ask || [])[0]; if (A) sc = { kind: "event", who: id, expr: "smile", tag: "질문", best: [], title: `${c.name} · ${A.stage === "lover" ? "갑자기 묻는 말" : "궁금한 게 있어요"}`, text: `{${id}}"${F(A.q)}"`, onChoose: "lv_ask", lvt: { q: A.id, learn: A.learn || null }, choices: (A.choices || []).map((q) => ({ t: F(q.t), key: q.key, eff: {}, text: F(q.re ?? q.text ?? "") })) }; }
    else { const B = (P.story || [])[n] || (P.story || [])[0]; if (B) sc = { kind: "event", who: id, expr: "smile", tag: "우리 이야기", best: [], title: `${c.name} · ${F(B.title || "")}`, text: F(B.text), onChoose: "lv_story", lvt: { k: B.k }, choices: (B.choices || []).map((q) => ({ t: F(q.t), key: q.key, eff: {}, text: F(q.text || "") })) }; }
    render(); if (sc) { E.openScene(S, sc); showScene(); } else toast([], "이 인물의 글이 아직 없어요"); return;
  }
  render(); charWin(id);
}

 
function xbDemo(h) {
  S.ng = { ...(S.ng || {}), n: 2 }; const [, st, want] = h.match(/-xback-(solo|two|ask|wed)(?:-([a-z]_[a-z]+))?/), L = S.cast.filter((q) => E.CHAR[q] && E.isRomanceable(S, E.CHAR[q]) && !E.CHAR[q].rank && !E.HL.DEF[q]), [id, o] = L; if (!o) return;
  const hot = h.includes("-xbhot"), x = E.ensureRel(S, id), y = E.ensureRel(S, o), n = hot ? 7 : 31; Object.assign(x, { aff: 30, lover: false, loverSince: S.t - 14 - n, exT: S.t - 14, exKind: "crisis", xb: { n, k: hot ? "hot" : "long", at: S.t, b: 1 } });
  if (st === "two" || st === "ask") Object.assign(y, { lover: true, loverSince: S.t - 5, aff: 75, dateT: S.t });
  if (st === "wed") { y.spouse = true; S.fam.spouse = o; S.fam.spouseType = "응원형"; S.fam.marriedT = S.t - 10; }
  render(); const sc = XBK.backScene(S, id, st, want); if (sc) { E.openScene(S, sc); showScene(); }
}

 
function cwDemo(h) {
  const [, id, k] = h.match(/-igcrew-([a-z]\d+|list)(?:-([a-z]+))?/) || []; S.ng = { ...(S.ng || {}), n: 2 }; S.sj.active = ["insta"]; INS.ens(S); S.ins.on = true; INS.setConcept(S, { topic: "food", tone: "film", fmt: "photo", face: "hand" }); S.ins.f = Math.max(S.ins.f, 12000); S.ins.dealsDone = 2; S.pending = null; S.sceneQ = [];
  if (id === "list" || h.includes("-ally")) { const st = { s009: "friend", s008: "live", s011: "cold", s014: "met", s013: "beef" }; for (const [q, v] of Object.entries(st)) { INS.CREW.testScene(S, E.R(S), INS.crewH(S), q, "live"); S.ins.cw.p[q].st = v; S.rel[q].aff = { friend: 62, live: 41, cold: 12, met: 14, beef: 36 }[v]; } }
  render(); if (id === "list") { S.ap = Math.max(S.ap, 6); IGA.openInsta(igctx(), "dm"); return; }
  const sc = ["heart", "pub", "couple", "split"].includes(k) ? INS.CREW.testLove(S, INS.crewH(S), id, k) : INS.CREW.testScene(S, E.R(S), INS.crewH(S), id, k); if (sc) { E.openScene(S, sc); showScene(); }  
}

 
 
function coDemo(h) {
  const k = (h.match(/-codemo_([a-z]+)/) || [])[1]; CTM.initCos(S); S.storyQ = []; S.sceneQ = []; S.pending = null;
  const mates = CTM.teamNow(S); for (const id of mates) { const x = E.ensureRel(S, id); x.aff = Math.max(x.aff || 0, 55); x.last = S.t - 1; }
  const open = (sc) => { if (!sc) return render(); E.openScene(S, sc); render(); showScene(); };
  if (k === "mvint" || k === "fail") { MVJ.start(S, "hh", CTM.offerFor(S, "demo")); const v = S.co.mv; v.st = "int"; v.t = S.t; const n = [], sc = []; if (k === "fail") { v.st = "doc"; MVJ.MV.docT.b = 999; } MVJ.month(S, n, sc); return open(sc.find((x) => /^mv_/.test(x.onChoose || "")) || sc[0]); }
  if (k === "bye" || k === "hold") { if (k === "hold") S.co.boss = 85; const to = CTM.offerFor(S, "demo"); S.co.move = { to, at: S.t + 1, why: "move" }; const n = [], sc = []; ALM.month(S, n, sc); return open(sc.find((x) => x.onChoose === (k === "bye" ? "al_bye" : "al_boss"))); }
  if (k === "old" || k === "card") { const to = CTM.offerFor(S, "demo"); S.co.move = { to, at: S.t, why: "move" }; S.co.mv = { st: null, tryN: 1, fails: 0, exp: 0 }; S.co.mvN = 1; const n = [], sc = []; ALM.month(S, n, sc); S.sceneQ = []; S.pending = null;
    if (k === "card") { MVJ.start(S, "hh", CTM.offerFor(S, "demo2")); }
    ui.page = k === "old" ? "people" : "co"; if (k === "old") ui.filter = "old"; return render(); }
  if (/^(wave|wavecard|wait|waitcard)$/.test(k)) {  
    S.age = k.startsWith("wait") ? 46 : 42; S.co.rank = k.startsWith("wait") ? 3 : 2; S.co.years = Math.max(S.co.years, 15); S.cal = 11; S.co.type = "big"; S.co.name = Object.keys(H40M.waveCos(S))[0]; S.sceneQ = []; S.pending = null; S.storyQ = [];
    if (k === "wave") { const n = [], sc = []; H40M.month(S, n, sc); return open(sc[0]); }
    if (k.startsWith("wait")) { H40M.earlyRefuse(S); const q = S.sceneQ.shift(); S.sceneQ = []; if (k === "wait") return open(q); }
    ui.page = "co"; return render(); }
  if (/^(lspick|lstag|fppick)$/.test(k)) {  
    S.sceneQ = []; S.pending = null; S.storyQ = []; S.ap = Math.max(S.ap, 6); S.hp = Math.max(S.hp, 60); S.cash = Math.max(S.cash, 3000); S.sj.open = true;
    const EASY = ["tarot", "webnovel", "vibe", "club", "petsit", "tutoring", "buying", "carwash"], g = S.me.gender;
    const id = Object.keys(E.CHAR).find((i) => E.CHAR[i].gender !== g && LSM.synOf(i).length === 2 && LSM.synOf(i).every((x) => EASY.includes(x.job)));
    const start = (j) => { if (!S.sj.active.includes(j)) { SJ.found(S, j); if (!SJ.start(S, j).ok) S.sj.active.push(j); } };
    if (k === "fppick") { start("carwash"); start("buying"); S.co.quit = true; FPM.onQuit(S, 0); FPM.month(S, [], []); S.sceneQ = []; S.pending = null; S.ap = Math.max(S.ap, 6); ui.page = "co"; render(); return doAct("fp_act"); }
    if (!id) return render();
    const x = E.ensureRel(S, id); x.aff = 85; if (k === "lspick") { x.spouse = true; S.fam.spouse = id; S.fam.marriedT = S.t - 1; for (const y of LSM.synOf(id)) start(y.job); ui.page = "co"; render(); return doAct("ls_skill"); }
    for (const y of Object.values(S.rel)) if (y !== x) { y.lover = false; y.spouse = false; } S.fam.spouse = null; x.lover = true; x.loverSince = S.t - 3; for (const y of LSM.synOf(id)) { S.sj.active = S.sj.active.filter((j) => j !== y.job); SJ.found(S, y.job); } return go("sj"); }
  if (k === "apply") { S.ap = Math.max(S.ap, 5); S.hp = Math.max(S.hp, 60); const id0 = CTM.teamIds("startup", "B")[2]; if (id0) { const x = E.ensureRel(S, id0); x.aff = 45; } ui.page = "co"; render(); return doAct("apply_job"); }  
  if (k === "fpout") { S.co.quit = true; FPM.onQuit(S, 1); S.t += 1; S.sceneQ = []; S.pending = null; S.storyQ = []; ui.page = "co"; return render(); }  
  if (/^fp(week|board|quit)$/.test(k)) {  
    if (!S.sj.active.length) { S.sj.open = true; SJ.found(S, "carwash"); SJ.start(S, "carwash"); } S.sceneQ = []; S.pending = null; S.storyQ = [];
    if (k === "fpquit") { ui.page = "co"; render(); return document.querySelector("[data-quit]")?.click(); }
    S.co.quit = true; const sc = []; FPM.month(S, [], sc); const j = S.sj.active.find((x) => S.fp?.wk?.[x] != null);
    if (k === "fpweek") return open(sc[0] || (j && FPM.weekScene(S, j)));
    if (j) { S.fp.loss[j] = 120; ui.page = j; } return render(); }
  if (k === "rejobno" || k === "rejobok") { S.co.mvN = 2; S.co.mv = { st: null, tryN: 2, fails: 0, exp: 0 }; delete S.co.move; if (k === "rejobno") E.quitCompany(S); else S.co.fired = true; S.sceneQ = []; S.pending = null; S.storyQ = []; ui.page = "co"; return render(); }  
}
function lvCutDemo(h) {
  const m = h.match(/-lvcut-(c\d+|t[bfmps][ab]\d\d)-?([a-z0-9]*)/) || [], id = m[1], k = m[2] || "date"; if (!id || !E.CHAR[id]) return;  
  S.ng = { ...(S.ng || {}), n: 2 }; const x = E.ensureRel(S, id); Object.assign(x, { lover: true, loverSince: S.t - 14, aff: 82, dateT: S.t, stage: 3 });
  if (k === "album") { S.lvSeen = { ...(S.lvSeen || {}), [id + "_date"]: S.t - 10, [id + "_night"]: S.t - 2 }; render(); return charWin(id); }
  if (k === "wsc") { const p = `img/lv/${id}_wed.webp`; E.openScene(S, { kind: "event", who: id, lvCut: p, tag: "결혼", title: `프러포즈 · ${E.CHAR[id].name}`, text: "반지를 내밀었다. 대답 대신 눈물이 먼저 떨어졌다. 결혼식은 어떻게 할까?", choices: [{ t: "스몰 웨딩", eff: {}, text: "가족끼리 조촐하게." }, { t: "평범한 예식장", eff: {}, text: "정신없었지만 행복했다." }] }); render(); return showScene(); }
  if (k === "end") { Object.assign(x, { lover: false, spouse: true }); S.fam.spouse = id; S.fam.spouseType = S.fam.spouseType || "응원형"; S.fam.marriedT = S.t - 120; S.ended = "age"; S.fireAt = S.fireAt || 0; return render(); }
  render(); lvCutPlay(`img/lv/${id}_${k}.webp`, null, id);
}

 
 
 
function settingsWin(slots) { STU.settingsWin(stx(slots), slots); }
function stx(slots) {
  return { S, SLOT, FX, BGM, ST, E, esc, toast, openWin, closeWin, save, meta, setMeta, render: () => { if (S) render(); }, renderTitle, startWizard,
    shop: () => bmShopWin(), newLife: () => newLifeAsk(), toSlots: () => { closeWin(); save(true); S = null; renderTitle(); }, login: () => SHOP.loginWin(shx()),
    loadCode: (n, s) => { SLOT = n; S = s; closeWin(); save(true); artPreload([S.me.avatar, ...Object.keys(S.rel), ...(S.cast || [])].filter(Boolean)); toast([], `${n}번 칸으로 불러왔어요`); resumeChain(); },
    mainActs: { keys: MAIN_KEYS, get: mainCfg, set: mainCfgSet, def: () => ({ m: MAIN_DEF.m.slice(), x: MAIN_DEF.x.slice() }) },  
    lvtOn: lvtOn(), loveNum, guideAgain: S && D.TUT_ON ? () => { closeWin(); ui.page = "home"; render(); window.scrollTo(0, 0); setTimeout(() => OBU.tour(obx()), 120); } : null,   version: GAME_VER, round: S ? RD.roundOf(S) : 1, coName: S ? D.COMPANY_TYPES[S.co?.type]?.n || "" : "", page: ui.page, owned: BMX.owned, qa: BMX.qaOn() };
}
STU.bindSettings(() => stx());  

 
function openWin(html, onBind, lock, center) {
  const isScene = /class="scene/.test(html);
  $modal.innerHTML = `<div class="bg ${center ? "center" : ""}" ${lock ? "" : "data-bgclose"}><div class="win${isScene ? " scwin" : ""}">${html}</div></div>`;
  const bg = $modal.querySelector(".bg");
  bg.addEventListener("click", (e) => { if (e.target === bg && !lock) closeWin(); });
  $modal.querySelectorAll("[data-close]").forEach((b) => b.onclick = closeWin);
  const t0 = performance.now();  
  $modal.querySelector(".win").addEventListener("click", (e) => { if (e.isTrusted && performance.now() - t0 < 400 && e.target.closest("[data-ch],[data-ok],[data-force],[data-close],[data-fold],[data-ag],[data-ntc],[data-ntw],[data-ntx]")) { e.stopPropagation(); e.preventDefault(); } }, true);
  onBind && onBind($modal);
}
function closeWin() { $modal.innerHTML = ""; }

 
function newLifeAsk() { openWin(`<h2>이 칸에서 새 인생을 시작할까요? <button class="x" data-close>✕</button></h2><div class="small">지금 ${SLOT}번 칸의 인생은 지워져요. 다른 칸에서 시작하려면 '저장 칸으로' 버튼을 눌러 주세요.</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn gold grow" data-yes>새 인생</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { closeWin();  
    openWin(`<h2>정말 지울까요? <button class="x" data-close>✕</button></h2><div class="small">마지막 확인이에요. <b>${SLOT}번 칸 · ${esc(S?.me?.name || "")}</b>의 인생이 완전히 사라지고 되돌릴 수 없어요.</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn danger grow" data-yes2>네, 정말 지워요</button></div>`, (w2) => w2.querySelector("[data-yes2]").onclick = async () => { closeWin(); S = null; await ST.remove(SLOT); ui.wiz = null; startWizard(SLOT); }); }); }
 
 
 
function aimSel(at) { if (/^[.\[#]/.test(at)) return [at]; const i = at.indexOf(":"), id = i < 0 ? at : at.slice(0, i), arg = i < 0 ? null : at.slice(i + 1); return [...(arg != null ? [`[data-act="${id}"][data-arg="${CSS.escape(arg)}"]`] : []), `[data-act="${id}"]:not([data-why])`, `[data-act="${id}"]`]; }
function aimAt(at, n = 0) {
  let el = null; for (const a of [].concat(at)) { for (const q of aimSel(a)) { el = [...$app.querySelectorAll(q)].find((x) => !x.closest(".nav,.a6od")); if (el) break; } if (el) break; }
  if (!el) return n < 8 ? void setTimeout(() => aimAt(at, n + 1), 80) : void 0;  
  for (let d = el.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true;
  el.scrollIntoView({ block: "center", inline: "nearest" }); $app.querySelectorAll(".a6aim").forEach((x) => x.classList.remove("a6aim")); void el.offsetWidth; el.classList.add("a6aim"); setTimeout(() => el.classList.remove("a6aim"), 2600);
}
function todoGo(g, t) { if (t?.pre) Object.assign(ui, t.pre); todoGo0(g); if (t?.at) aimAt(t.at); }
function todoGo0(g) { if (g.startsWith("people:")) return charWin(g.slice(7));
  if (g === "act:family") return actPickWin("가족 챙기기", ["family_time", ...(S.fam.kids.length ? ["kids_play"] : [])]);
  if (g === "act:time") return LFU.timeWin(f4Ctx()); if (g === "act:rm") return LFU.rmWin(f4Ctx()); if (g === "people") return go("people"); if (g === "parents") return actPickWin("부모님 뵙기", ["visit_parents"]); if (g === "map") { ui.page = "map"; ui.region = null; render(); return window.scrollTo(0, 0); }
  if (g === "act:money") { ui.meTab = "money"; return go("me"); }  
  if (g === "act:rest" || g === "act:mental") return actPickWin(g === "act:rest" ? "쉬어 가기" : "멘탈 챙기기", g === "act:rest" ? ["rest"] : ["rest", "drink", "hb_go"].filter((id) => id !== "hb_go" || S.hb.joined.length));  
  if (["pr", "cs", "sj", "hobby", "family", "co", "insta", "grad", "airbnb", "ucafe"].includes(g) || REG.get(g)) { ui.prFlow = null; return go(g); } if (D.SPOTS[g]) { if (D.SPOTS[g].region === "company") return go("co"); if (D.TUT_ON) return placeGo(g); ui.page = "map"; ui.region = D.SPOTS[g].region; } else if (g === "parents") { ui.page = "map"; ui.region = "parents"; } render(); window.scrollTo(0, 0); }
 
function sjStartAsk(k) { const j = D.SIDEJOBS[k]; openWin(`<h2>${esc(j.n)} 시작할까? <button class="x" data-close>✕</button></h2>${fitCardHtml(k, false)}<div class="small" style="line-height:1.8;margin-top:8px">· 수익: ${esc(j.inc)}<br>· 시간: ${esc(j.hours)} · 시작 자본 ${esc(j.cap)}<br>· 궁합: ${SJ.fit(S, k).g} (${j.fit.map((x) => D.STATS[x]).join("·")})${(() => { const N = SJ.need(S, k), P = S.sj.rp?.[k]; return N ? `<br>· 필요 역량: ${esc(N.n)} ${N.need} (지금 <b class="${N.ok ? "good" : "bad"}">${N.cur}</b>) · 준비 ${P?.prep || 0}/3${N.ok ? "" : "<br>· 코치: 역량이 모자라면 첫 몇 달은 손님이 훨씬 적어요. 홍보·후기로 버텨야 해요."}` : ""; })()}<br>· 회사에 들키면 경고 → 감봉 → 해고. ${k === "cs" ? "실명으로 하면 더 잘 들킨다." : "지점이 늘수록 눈치가 쌓인다."}</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>조금 더 고민</button><button class="btn gold grow" data-yes>시작하기</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = SJ.start(S, k); closeWin(); toast([], r.msg); save(); if (r.ok) { go(k); if (r.hid?.length) openWin(`<h2>숨은 특성 공개 <button class="x" data-close>✕</button></h2><div class="small muted">${esc(jo(j.n, "을", "를"))} 시작하니 내 성향이 이렇게 드러나요.</div><div class="intro" style="margin-top:8px">${r.hid.map((x) => `<p>★ ${esc(x)}</p>`).join("")}</div><button class="btn gold" style="width:100%;margin-top:10px" data-close>확인</button>`, null, false, true); } else render(); }); }
function sjStopAsk(k) { const note = (SJ.stopNote && SJ.stopNote(S, k)) || "";   openWin(`<h2>${esc(D.SIDEJOBS[k].n)} 그만둘까요? <button class="x" data-close>✕</button></h2><div class="small">쌓은 후기·능력치는 남아요. 나중에 다시 시작할 수 있어요.</div>${note ? `<div class="small" style="margin-top:6px"><b class="bad">${esc(note)}</b></div>` : ""}<div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn danger grow" data-yes>접기</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = SJ.stop(S, k); closeWin(); toast([], r.msg); save(); render(); }); }
function bind() {
  const q = (sel, fn) => $app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); fn(el, e); }));
  q("[data-go]", (el) => { const k = el.dataset.go; if (el.dataset.gotab) ui.meTab = el.dataset.gotab;   if (!unlocked(k)) return toast([], `🔒 ${PAGE_N[k]}: ${TILE[k]?.lock || "아직 잠겨 있어요"}`); go(k); });
  q("[data-hub]", () => openHub());
  q("[data-back]", () => goBack());
  { const sw = $app.querySelector("[data-sw2]"), hb = $app.querySelector("[data-sw2go]");
    if (sw && hb) { const dots = hb.querySelectorAll("i"), lab = hb.querySelector("span");
      const upd = () => { const p = sw.scrollLeft > sw.clientWidth / 2 ? 1 : 0; dots.forEach((d, i) => d.classList.toggle("on", i === p)); lab.textContent = p ? "옆으로 밀면 상태" : "옆으로 밀면 능력치"; };
      sw.addEventListener("scroll", upd, { passive: true });
      hb.onclick = () => sw.scrollTo({ left: sw.scrollLeft > sw.clientWidth / 2 ? 0 : sw.clientWidth, behavior: "smooth" }); } }
  q("[data-stmore]", (el) => { const k = el.dataset.stmore; ui.stOff = ui.stOff || {}; ui.stOff[k] = (ui.stOff[k] || 0) + 4; render(); });
  q("[data-tipx]", () => { ui.tip = null; render(); });
  q("[data-money]", () => moneyWin());
  q("[data-apinfo]", () => apWin());
  q("[data-rkid]", () => go(unlocked("family") ? "family" : "me"));
  q("[data-coach]", () => { S.coachOff = 1; save(); render(); });
  q("[data-obq]", () => OBU.questWin(obx()));  
  q("[data-obsg]", (el) => { ui.prFlow = null; go(el.dataset.obsg); window.scrollTo(0, 0); });  
  q("[data-obmap]", (el) => obx().goMap(el.dataset.obmap));  
  q("[data-swipe]", (el) => step(+el.dataset.swipe));
  q("[data-fitcards]", () => fitCardsWin());
  q("[data-sjno]", () => sjNo());
  q("[data-noti]", () => notiWin());  
  q("[data-xfig]", (el) => { const id = el.dataset.xfig, c = XR.EXTRA[id]; if (id === "x04" || id === "x05") return doAct("visit_parents"); { const sb = el.closest("[data-spotbox]")?.dataset.spotbox, pk = sb && E.PL.placeOf(sb); toast([], `${c.name} ${roleX(id)} · ${c.tagline || ""}${pk ? ` · ${E.PL.lineOf(S, pk)}` : ""}`); } });  
  q("[data-sjstart]", (el) => sjStartAsk(el.dataset.sjstart));
  q("[data-sjstop]", (el) => sjStopAsk(el.dataset.sjstop));
  q("[data-sjcell]", (el) => sjWin(el.dataset.sjcell));  
  q("[data-osinfo]", (el) => { ui.osInfo = ui.osInfo === el.dataset.osinfo ? null : el.dataset.osinfo; render(); });  
  q("[data-metab]", (el) => { ui.meTab = el.dataset.metab; render(); window.scrollTo(0, 0); });  
  q("[data-txhrs]", (b) => { const i = +(b?.dataset ? b : b.currentTarget).dataset.txhrs; TX.setHrs(S, i); save(); render(); toast([], TX.HRS[i].join(" · ")); });  
  q("[data-txshare]", () => { const v = TXU.cycleShare(S); if (v != null) { save(); render(); toast([], `생활비로 꺼내는 몫 ${Math.round(v * 100)}%`); } });  
  q("[data-sjf]", (el) => { ui.sjf = el.dataset.sjf; render(); });
  q("[data-hbjoin]", (el) => { const r = SJ.hbJoin(S, el.dataset.hbjoin); toast([], r.msg); save(); render(); });
  q("[data-hbleave]", (el) => { const r = SJ.hbLeave(S, el.dataset.hbleave); toast([], r.msg); save(); render(); });
  q("[data-sjmemo]", (el) => sjMemoWin(el.dataset.sjmemo));
  q("[data-act]", (el) => { if (S.pending) return showScene(); if (el.dataset.why) return toast([], el.dataset.why); if (F4U.manyRun(f4Ctx(), el.dataset.act, el.dataset.arg)) return;   doAct(el.dataset.act, el.dataset.arg); });
  LFU.wire(f4Ctx(), $app); F4U.bind(f4Ctx(), q); BIGU.bind(f4Ctx(), q); BETU.bind(f4Ctx(), q); BET2U.bind(f4Ctx(), q);  
  q("[data-end]", () => endMonthFlow(false));
  q("[data-csag]", (el) => { const r = CS.setAgency(S, el.dataset.csag || null); toast([], r.msg); save(); render(); });
  q("[data-ad]", (el) => { const [job, v] = el.dataset.ad.split(":"); (job === "pr" ? S.pr : S.ab).ad = +v; toast([], `마케팅: ${D.PR_AD[+v].n}`); save(); render(); });
  q("[data-cospot]", (el) => { ui.coSpot = el.dataset.cospot; render(); });
  q("[data-region]", (el) => { ui.region = el.dataset.region || null; ui.spot = el.dataset.spot || null; render(); window.scrollTo(0, 0); });
  q("[data-bang]", (el) => { const b0 = (S.bangs || []).find((b) => b.id === el.dataset.bang), res = E.doBang(S, el.dataset.bang); if (!res.ok) return toast([], res.msg); if (b0?.sp) ui.lastSpot = b0.sp;   afterRes(res); });
  q("[data-regask]", (el) => { const res = E.regAsk(S, el.dataset.regask); if (!res.ok) return toast([], res.msg); afterRes(res); });  
  q("[data-char]", (el) => charWin(el.dataset.char, el.closest("[data-spotbox]")?.dataset.spotbox));
  q("[data-ppl]", (el) => pplOpen(el.dataset.ppl));
  q("[data-todo]", (el) => todoGo(el.dataset.todo));
  q("[data-nthome]", () => { if (NTU.reopen(S)) continueChain(); }); q("[data-qrw]", () => QRU.open(qrCtx()));  
  q("[data-ostodo]", () => todoWin());  
  q("[data-oshex]", () => hexWin());  
  q("[data-bo]", () => { const n = S.burnouts || 0; toast([], (n >= 2 ? "🔥 번아웃 2번 · 한 번 더 오면 이번 인생은 끝나요. 멘탈 30 밑이면 쉬기부터!" : n === 1 ? "🔥 번아웃 1번 · 두 번 남았어요. 멘탈 30 밑이면 위험해요" : "번아웃 0번 · 세 번 오면 이번 인생은 끝나요. 멘탈 30 밑이면 위험해요") + BETU.ezWord(S)); });  
  q("[data-osfold]", (el) => { try { if (el.dataset.osfold === "1") localStorage.setItem("a6_stat_mini", "1"); else localStorage.removeItem("a6_stat_mini"); } catch (e) {} render(); });  
  q("[data-osbangs]", () => { ui.osBangs = !ui.osBangs; render(); });  
  q("[data-osmhelp]", () => toast([`느낌표는 이번 달에만 뜨는 일이에요. 하나에 행동력 ${E.BANG.ap}. 다 할 수는 없으니 골라서 가요.`, "건물을 누르면 그곳에서 늘 할 수 있는 일도 나와요."], "지도 보는 법"));  
  q("[data-prflow]", (el) => { const v = el.dataset.prflow; if (!v) ui.prFlow = null; else if (v === "district") ui.prFlow = { step: "district", dk: ui.prFlow?.dk }; else if (v.startsWith("list:")) ui.prFlow = { step: "list", dk: v.slice(5) }; else if (v.startsWith("contract:")) ui.prFlow = { step: "contract", id: v.slice(9) }; ui.page = "pr"; render(); });
  q("[data-dk]", (el) => { ui.prFlow.dk = el.dataset.dk; render(); });
  q("[data-cc]", (el) => { ui.prFlow.concept = el.dataset.cc; render(); });
  q("[data-it]", (el) => { ui.prFlow.interior = +el.dataset.it; render(); });
  q("[data-self]", () => { ui.prFlow.self = !ui.prFlow.self; render(); });
  q("[data-ondol]", () => { ui.prFlow.ondol = !ui.prFlow.ondol; render(); });
  q("[data-nego]", (el) => { const [id, way] = el.dataset.nego.split(":"); const r = PR.nego(S, E.R(S), id, way); toast([], r.msg); save(); render(); });
  q("[data-absel]", (el) => { ui.abSel = el.dataset.absel; render(); });  
  if (ui.page === "airbnb") ABSU.bind({ S, save });  
  if (ui.page === "airbnb") ABZU.bind({ S, save, render, toast, openWin, closeWin, won, esc });  
  if (ui.page === "ucafe") UCSU.bind({ S, save });  
  if (ui.page === "ucafe") UCSH.bind({ S, E, save, render, toast, openWin, closeWin, esc, won, doAct, after: afterRes });  
  q("[data-prsel]", (el) => { ui.prSel = el.dataset.prsel; render(); });  
  q("[data-sign]", (el) => { const f = ui.prFlow; const r = PR.contract(S, el.dataset.sign, { concept: f.concept, interior: f.interior, self: !!f.self, ondol: !!f.ondol }); toast([], r.msg); if (r.ok) { ui.prFlow = null; if (r.room) ui.prSel = r.room.id; } save(); render(); if (r.ok && r.room) DK.decoAsk(dctx(), "pr", r.room.id); });
  q("[data-price]", (el) => { const [id, d] = el.dataset.price.split(":"); const rm = S.pr.rooms.find((x) => x.id === id); PR.setPrice(S, id, rm.price + +d); save(); render(); });
  q("[data-sys]", (el) => { const r = PR.buySystem(S, el.dataset.sys); toast([], r.msg); save(); render(); });
  q("[data-close-room]", (el) => { const rmC = S.pr.rooms.find((x) => x.id === el.dataset.closeRoom), shut = !!(rmC && rmC.status === "open" && PR.moveInfo(S, rmC).why);   openWin(`<h2>${shut ? "지점 폐업" : "지점 양도"} <button class="x" data-close>✕</button></h2><div class="small">${(() => { const rm0 = rmC, I = rm0 && rm0.status === "open" ? PR.moveInfo(S, rm0) : null, C = PR.PR_MV.carry; return I && I.why ? `<b class="bad">지금은 넘길 수 없어요.</b> ${esc(I.why)}.<br>그래도 정리하려면 <b>폐업</b>이에요. 보증금 ${won(I.dep)}에서 원상복구비 ${won(I.rc || 0)}을 빼고 <b>${won(I.total)}</b>을 돌려받아요. 권리금은 없어요.` : I ? `보증금 ${won(I.dep)} + 권리금 ${won(I.key)} = <b>${won(I.total)}</b>을 받고 넘겨요. 파티룸 권리금은 낮아요(이익·별점·후기가 좋을수록 위쪽, 많아야 ${won(Math.round(PR.PR_MV.key.hi * SYN.pi(S)))}). 제안이 오면 조금 더 받을 수도 있어요.<br><span class="muted">넘기고 ${C.mo}달 안에 <b>다른 동네</b>에 새 지점을 열면 쓰던 가구·소품을 옮겨 인테리어·가구비가 ${Math.round(Math.min(0.8, C.cost * PR.PR_MV.ck) * 100)}% 줄고, 후기 ${Math.round(Math.min(0.9, C.rev * PR.PR_MV.ck) * 100)}%와 별점을 이어받아요. 새 자리는 그때 시세로 새 계약이고 식상함도 0에서 시작해요. 같은 동네에 다시 열면 이 혜택이 없어요.</span>` : `보증금과 권리금을 받고 넘겨요. 지금 시세 ${won(rm0 ? PR.resale(S, rm0) : 0)}.`; })()}</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn gold grow" data-yes>${shut ? "폐업하기" : "양도하기"}</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = PR.closeRoom(S, el.dataset.closeRoom); closeWin(); toast([], r.msg); save(); render(); }); });
  $app.querySelectorAll("[data-concept]").forEach((el) => el.addEventListener("change", () => { const r = PR.setConcept(S, el.dataset.concept, el.value); if (r.msg) toast([], r.msg); save(); render(); }));
  q("[data-niche]", (el) => { const r = CS.setNiche(S, el.dataset.niche); toast([], r.msg || ""); save(); render(); });
  q("[data-nick]", (el) => { const r = CS.setNick(S, el.dataset.nick); toast([], r.msg); save(); render(); });
  q("[data-nickk]", (el) => { const r = CS.setNick(S, "nick", el.dataset.nickk); toast([], r.msg); save(); render(); });
  q("[data-cprice]", (el) => { const r = CS.setPrice(S, el.dataset.cprice); toast([], r.msg); save(); render(); });
  q("[data-deskopen]", () => deskOpenWin());
  q("[data-csm]", (el) => CSMU.click(S, el.dataset.csm, { openWin, closeWin, save, render, toast, doAct }));  
  if (D.CSDESK_ON) q("[data-adopen]", () => DESKU.adWin(S, { openWin, closeWin, save, render, toast }));  
  if (D.CSDESK_ON) q("[data-vodopen]", () => DESKU.vodWin(S, { openWin, closeWin, doAct }));  
  if (D.CSDESK_ON) {  
    $app.querySelectorAll("[data-a6new]").forEach((el) => el.addEventListener("pointerdown", () => { CS.setPolicy(S, "desk:seen:" + el.dataset.a6new); el.querySelector(".a6cs-new")?.remove(); save(); }, { once: true }));
    if (CS.rpgLive(S)) $app.querySelectorAll('[data-trtopen="cs"]').forEach((el) => el.addEventListener("click", () => CST_UI.open(jctx())));  
    $app.querySelectorAll("[data-a6more]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); el.closest(".a6cs-edit, .a6cs-fold")?.classList.toggle("a6cs-more"); }));
    $app.querySelectorAll("details[data-a6keep]").forEach((d) => d.addEventListener("toggle", () => DESKU.keep(d.dataset.a6keep, d.open)));
    if ($app.querySelector("[data-a6fxw]") && !ui.a6fxT) { const go = () => { ui.a6fxT = 0; const els = $app.querySelectorAll("[data-a6fxw]"); if (!els.length) return; if ($modal.innerHTML || S.pending || document.querySelector(".cine")) { ui.a6fxT = setTimeout(go, 400); return; } els.forEach((el) => { el.removeAttribute("data-a6fxw"); el.setAttribute("data-a6fx", "1"); }); try { FX.play("win"); } catch (e) {} CS.setPolicy(S, "desk:fx"); save(); }; ui.a6fxT = setTimeout(go, 450); }  
  }  
  q("[data-cspol]", (el) => { const v = el.dataset.cspol, go2 = () => { const r = CS.setPolicy(S, v); if (r.msg) toast([], r.msg); save(); render(); };  
    const m = /^c2:chopen:(.+)$/.exec(v), CH = m && CS.C2D?.CHANNELS?.[m[1]], c = CH ? Math.round((CH.cost || 0) * SYN.pi(S)) : 0;  
    if (!CH || S.cash < c || (S.ap || 0) < (CH.ap || 0) || S.cs?.c2?.ch?.[m[1]]) return go2(); ASKU.bigAsk(actx(), { title: `${jo(CH.n, "을", "를")} 시작할까요?`, cost: c, costNote: "여는 비용", yes: "시작하기", onYes: go2 }); });
  $app.querySelectorAll("[data-ads]").forEach((el) => el.addEventListener("change", () => { CS.setAds(S, +el.value); save(); render(); }));
  q("[data-quit]", () => openWin(`<h2>정말 퇴사할까? <button class="x" data-close>✕</button></h2><div class="small">${E.quitReady(S).ok ? `환승 조건을 채웠다. ${esc(FPM.apQuitLine())}, 월급은 끊긴다.` : `조건을 못 채웠다. 대표님 철학: 선퇴사 금지. 그래도? (${esc(FPM.apQuitLine())})`}</div>${fpPreview()}<div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn gold grow" data-yes>사직서 제출</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = E.quitCompany(S); closeWin(); toast([], r.msg); save(); render(); }));
  q("[data-filter]", (el) => { ui.filter = el.dataset.filter; render(); });
  q("[data-inv]", (el) => { if (!E.investOpen(S)) return toast([], "투자는 아직 잠겨 있어요"); const v = el.dataset.inv; if (v === "all") { S.cash += S.invest; S.invest = 0; S.invHold = 0; } else { const n = +v; if (n > 0 && S.cash >= n) { S.cash -= n; S.invest += n; } else if (n < 0) { const m = Math.min(S.invest, -n); S.invest -= m; S.cash += m; S.invHold = 0; } else return toast([], "현금이 부족해요"); } save(); render(); });
   
  q("[data-invn]", (el) => { if (!E.investOpen(S)) return toast([], "투자는 아직 잠겨 있어요"); const n = Math.floor(+(document.getElementById("a6invN")?.value || 0)); if (!(n > 0)) return toast([], "금액을 만 원 단위로 써 주세요"); if (+el.dataset.invn > 0) { if (S.cash < n) return toast([], `현금이 부족해요 · 지금 현금 ${won(Math.max(0, Math.floor(S.cash)))}`); S.cash -= n; S.invest += n; } else { if (!(S.invest > 0)) return toast([], "뺄 투자금이 없어요"); const m = Math.min(S.invest, n); S.invest -= m; S.cash += m; S.invHold = 0; } save(); render(); });  
  q("[data-igopen]", (el) => IGA.openInsta(igctx(), el.dataset.igopen));
  q("[data-inniche]", (el) => { const r = INS.setNiche(S, el.dataset.inniche); toast([], r.msg || ""); save(); render(); });
  q("[data-inface]", (el) => { const r = INS.setFace(S, el.dataset.inface === "1"); toast([], r.msg); save(); render(); });
  q("[data-uccon]", (el) => { const [id, m] = el.dataset.uccon.split(":"), go2 = () => { const r = UC.contract(S, id, { machine: m, bean: 0 }); toast([], r.msg); if (r.ok && r.store) ui.ucSel = r.store.id; save(); render(); };
     
    const L = S.uc.listings.find((x) => x.id === id), Q = L && UC.quote(S, L, { machine: m });
    if (!L || Q.total - S.cash > E.creditRoom(S) * 0.6 + 4000 || UC.leftWait(S, L.ak)) return go2();
    ASKU.bigAsk(actx(), { title: `${D.UC_AREAS[L.ak].n} 매장을 계약할까요?`, cost: Q.total, costNote: `보증금 ${won(L.dep)} · 권리금 ${won(L.key)} · 인테리어 ${won(Q.fit)} · ${m === "buy" ? "머신 구매" : "머신 설치"} ${won(Q.mach)} · CCTV ${won(Q.cctv)}${Q.gate ? ` · 출입 인증기 ${won(Q.gate)}` : ""}`,
      monthly: `월세 ${won(L.rent)}${m === "rent" ? ` + 머신 렌탈 ${won(Math.round(UC.UC_BAL.rental * SYN.pi(S)))}` : ""}`, loan: ASKU.loanText(actx(), Q.total), yes: "계약하기", onYes: go2 }); });
  q("[data-ucsel]", (el) => { ui.ucSel = el.dataset.ucsel; ucShow(); });  
  q("[data-ucprice]", (el) => { const [id, d] = el.dataset.ucprice.split(":"); const st = S.uc.stores.find((x) => x.id === id); UC.setPrice(S, id, st.price + +d); save(); render(); });
  q("[data-ucbean]", (el) => { const st = S.uc.stores.find((x) => x.id === el.dataset.ucbean); UC.setBean(S, st.id, !st.bean); toast([], st.bean ? "스페셜티 원두: 맛·별점 +, 원가 +" : "가성비 원두: 원가 −"); save(); render(); });
   
  const ucSt = (id) => S.uc.stores.find((x) => x.id === id);
  q("[data-ucgate]", (el) => { const st = ucSt(el.dataset.ucgate), go2 = () => { const r = UC.buyGate(S, el.dataset.ucgate); toast([], r.msg); save(); render(); }; if (!st || st.gate) return go2(); ASKU.bigAsk(actx(), { title: `${st.name}에 출입 인증기를 달까요?`, cost: UC.gateCost(S), note: "달면 밤에도 열 수 있어요.", yes: "설치하기", onYes: go2 }); });  
  q("[data-ucswap]", (el) => { const st = ucSt(el.dataset.ucswap), go2 = () => { const r = UC.swapMachine(S, el.dataset.ucswap); toast([], r.msg); save(); render(); }; const c = st ? UC.swapCost(S, st) : 0; if (!st || c <= 0 || S.cash < c) return go2(); ASKU.bigAsk(actx(), { title: `${st.name} 기계를 바꿀까요?`, cost: c, costNote: st.machine === "buy" ? "새 기계값" : "설치비", yes: "바꾸기", onYes: go2 }); });  
  q("[data-ucclose]", (el) => openWin(`<h2>매장을 넘길까요? <button class="x" data-close>✕</button></h2><div class="small">${((st) => { if (!st) return ""; const q = UC.saleQuote(S, st); return `<b>${esc(st.name)}</b> · 보증금 ${won(q.dep)}${q.mach ? ` + 머신 중고값 ${won(q.mach)}` : ""} ${q.key >= 0 ? `+ 권리금 ${won(q.key)}(최근 6달 평균 이익 ${won(q.avg)} × ${q.mo}달 치${q.und ? ` + 협상 ${won(q.und)}` : ""})${q.und ? ` <span class="tag gold">업의 이해도 덕분</span>` : ""}` : `− 철거비 ${won(-q.key)}(적자 매장은 권리금이 없어요)`} = <b>${won(q.total)}</b><div class="tiny muted" style="margin-top:6px">권리금은 장사가 잘될 때 높고, 주변 경쟁이 늘고 기계가 낡을수록 깎여요. 넘긴 상권에는 ${UC.UC_CH.sale.block}달 동안 다시 못 열어요.</div>`; })(S.uc.stores.find((x) => x.id === el.dataset.ucclose))  }</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn danger grow" data-yes>양도</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = UC.close(S, el.dataset.ucclose); closeWin(); toast([], r.msg); save(); render(); }));
  q("[data-abstep]", (el) => { const [id, k] = el.dataset.abstep.split(":"); const r = k === "doc" ? AB.docs(S, E.R(S), id) : AB.persuade(S, E.R(S), id, k === "askp"); toast(r.lines || [], r.msg); save(); render(); });
  q("[data-abhalf]", (el) => { const [id, v] = el.dataset.abhalf.split(":"); const r = AB.setHalf(S, id, v === "1"); toast([], r.msg); save(); render(); });
  q("[data-abfriend]", (el) => { const r = AB.friendStay(S, E.R(S), el.dataset.abfriend); toast(r.lines || [], r.msg); save(); render(); });
  q("[data-abcon]", (el) => { const [id, reg] = el.dataset.abcon.split(":"), go2 = () => { const r = AB.contract(S, id, reg); toast([], r.msg); if (r.ok && r.unit) ui.abSel = r.unit.id; save(); render(); if (r.ok && r.unit) DK.decoAsk(dctx(), "ab", r.unit.id); };
     
    const L = S.ab.listings.find((x) => x.id === id), legal = reg === "legal", fee = legal ? Math.round(80 * SYN.pi(S)) : 0, tot = L ? L.dep + L.setup + fee : 0;
    if (!L || tot - S.cash > E.creditRoom(S) * 0.6 + 2000 || (legal && (!L.house || L.owner !== true || (AB.lawOn?.(S) && AB.legalCount?.(S) >= AB.legalSlots?.(S))))) return go2();
    ASKU.bigAsk(actx(), { title: legal ? "합법 등록으로 계약할까요?" : "미등록으로 계약할까요?", cost: tot, costNote: `보증금 ${won(L.dep)} · 세팅 ${won(L.setup)}${fee ? ` · 등록비 ${won(fee)}` : ""}`, monthly: `월세 ${won(L.rent)}`, loan: ASKU.loanText(actx(), tot),
      note: legal ? "" : "미등록 숙소는 신고·단속에 걸리면 벌금을 물고 문을 닫을 수 있어요.", yes: "계약하기", danger: !legal, onYes: go2 }); });
  q("[data-deco]", (el) => { const [k, id] = el.dataset.deco.split(":"); DK.decoOpen(dctx(), k, id); });
  q("[data-abclose]", (el) => openWin(`<h2>숙소를 정리할까요? <button class="x" data-close>✕</button></h2><div class="small">보증금만 돌려받아요. 세팅비는 못 돌려받아요.</div><div class="row" style="margin-top:12px"><button class="btn grow" data-close>취소</button><button class="btn danger grow" data-yes>정리</button></div>`, (w) => w.querySelector("[data-yes]").onclick = () => { const r = AB.close(S, el.dataset.abclose); closeWin(); toast([], r.msg); save(); render(); }));
  q("[data-adr]", (el) => { const [id, d] = el.dataset.adr.split(":"); const u = S.ab.units.find((x) => x.id === id); AB.setAdr(S, id, u.adr + +d); save(); render(); });
  q("[data-peak]", (el) => { const r = PR.setPeak(S, +el.dataset.peak); toast([], r.msg); save(); render(); });
  q("[data-revev]", (el) => { const [j, k] = el.dataset.revev.split(":"); const r = (j === "pr" ? PR : AB).setRevEv(S, k); toast([], r.msg); save(); render(); });  
  q("[data-abpeak]", (el) => { const r = AB.setPeak(S, +el.dataset.abpeak); toast([], r.msg); save(); render(); });
  q("[data-abfee]", (el) => { const r = AB.setFeeAuto(S, el.dataset.abfee === "1"); toast([], r.msg); save(); render(); });
  q("[data-abpay]", (el) => { const r = AB.payFees(S); toast([], r.msg); save(); render(); });
  q("[data-sp]", (el) => { const r = SP.spAct(S, el.dataset.sp); if (r?.msg) toast([], r.msg); save(); render(); });  
  q("[data-prmanall]", () => {  
    if (S.pending) return showScene(); const lack = () => S.pr.rooms.filter((r) => r.status === "open" && r.ap < PR.needAp(S, r));
    if (mgDue("pr") && lack()[0]) return doAct("pr_manage", lack()[0].id);
    const lines = []; let last = null, k = 0;
    while (k++ < 40 && !S.pending) { const rm = lack()[0]; if (!rm) break; const r = E.act(S, "pr_manage", rm.id); if (!r.ok) { if (!last) return toast([], r.msg); break; } last = r; lines.push(...(r.lines || [])); }
    if (last) afterRes({ ...last, lines: lines.length > 4 ? [...lines.slice(0, 3), `외 ${lines.length - 3}번`] : lines, msg: lack().length ? "행동력이 모자라 다 못 채웠어요" : "모자란 지점 관리를 다 채웠어요" });
  });
  MKU.bind(mkCtx(), q);  
  LTU.bind({ ...mkCtx(), sel: (id) => { ui.prSel = id; }, next: () => { if (!S.pending) E.nextQueuedScene(S); if (S.pending) showScene(); } });  
  q("[data-prnew]", (el) => { PR.stageSeen(S, el.dataset.prnew); save(); el.remove(); });
  q("[data-decor]", (el) => { const rm = S.pr.rooms.find((x) => x.id === el.dataset.decor); ui.prFlow = { step: "decor", id: rm.id, picks: { ...rm.decor } }; render(); window.scrollTo(0, 0); });
  q("[data-dpick]", (el) => { const [k, i] = el.dataset.dpick.split(":"); ui.prFlow.picks[k] = +i; render(); });
  q("[data-decorgo]", () => { const f = ui.prFlow, rm = S.pr.rooms.find((x) => x.id === f.id); const ch = Object.fromEntries(Object.entries(f.picks).filter(([k, i]) => rm.decor?.[k] !== i)); if (!Object.keys(ch).length) return toast([], "바뀐 게 없어요"); const res = E.act(S, "pr_decor", JSON.stringify({ id: f.id, picks: ch })); if (!res.ok) return toast([], res.msg); ui.prFlow = null; afterRes(res); });
  q("[data-bag]", () => bagGo()); q("[data-bagpack]", () => bagGo());  
  { const bp = $app.querySelector("[data-bagpane]"); if (bp) CU.bagBind(bp, gcx(), () => render()); }  
  q("[data-item]", (el) => { const r = E.buyItem(S, el.dataset.item); toast(r.lines || [], r.msg); save(); render(); });
  q("[data-qgrp]", (el) => { if (S.pending) return showScene(); qGrpWin(el.dataset.qgrp); });  
  q("[data-qlock]", (el) => toast([], `🔒 ${el.dataset.qlock} 열려요`));
  q("[data-album]", () => albumWin());
  q("[data-toslots]", () => { save(true); S = null; renderTitle(); });
  if (UJ[ui.page]?.bind) UJ[ui.page].bind(jctx(q));  
  q("[data-fire]", () => openWin(`<h2>파이어 달성! <button class="x" data-close>✕</button></h2><div class="small">순자산 ${won(E.fireInfo(S).nw)}. 지금 은퇴할 수도 있고, ${RD.endAgeOf(S)}세까지 더 달려서 명예의 전당을 노릴 수도 있어요. 기록에는 ${E.ageNow(S)}세 파이어가 남아요.</div><div class="row" style="margin-top:12px"><button class="btn grow" data-keep>계속 달린다</button><button class="btn gold grow" data-yes>지금 은퇴</button></div>`, (w) => { w.querySelector("[data-yes]").onclick = () => { closeWin(); E.declareFire(S, false); save(true); render(); }; w.querySelector("[data-keep]").onclick = () => { closeWin(); E.declareFire(S, true); save(true); toast([], `${S.fireAt}세 파이어 기록! 계속 달려요`); render(); }; }));
  q("[data-newlife]", () => newLifeAsk());
}

 
 
function hexStats(fs = 10.5) {  
  const K = D.STAT_KEYS, n = K.length, W = 176, cx = W / 2, cy = W / 2, R = 50, it = {};
  for (const id of Object.keys(S.items || {})) for (const [k, v] of Object.entries(D.ITEMS[id]?.stat || {})) it[k] = (it[k] || 0) + v;
  const scale = Math.min(D.STAT_MAX * 1.1, Math.max(60, Math.ceil(Math.max(...K.map((k) => S.st[k] || 0)) * 1.35 / 20) * 20));  
  const pt = (i, v) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2, rr = R * Math.min(1, v / scale); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
  const poly = (f) => K.map((k, i) => pt(i, f(k)).map((x) => x.toFixed(1)).join(",")).join(" ");
  const star = (off) => K.filter((_, i) => i % 2 === off).map((k) => pt(K.indexOf(k), scale).map((x) => x.toFixed(1)).join(",")).join(" ");
  const big = fs >= 12, NUDGE = { 3: [5, 0], 4: [9, 5], 6: [-9, 5], 7: [-5, 0] }  , labels = K.map((k, i) => { const [x0, y0] = pt(i, scale * (big ? 1.5 : 1.42)), [dx, dy] = big ? NUDGE[i] || [0, 0] : [0, 0], x = x0 + dx, y = y0 + dy, v = Math.round(S.st[k] || 0), b = Math.min(v, Math.round(it[k] || 0)); return `<text x="${x.toFixed(1)}" y="${(y - 1).toFixed(1)}" text-anchor="middle" font-size="${fs}" fill="#cfd2ea">${D.STATS[k]}</text><text x="${x.toFixed(1)}" y="${(y + fs * 0.86).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#f5c04e">${b ? `${v - b}<tspan fill="#7fe0a2">+${b}</tspan>` : v}</text>`; }).join("");
  return `<svg viewBox="${big ? "-6 -4 188 184" : `0 0 ${W} ${W}`}" width="${big ? 188 : W}" height="${big ? 184 : W}"><polygon points="${star(0)}" fill="none" stroke="#ffffff30"/><polygon points="${star(1)}" fill="none" stroke="#ffffff30"/><polygon points="${poly(() => scale * 0.5)}" fill="none" stroke="#ffffff18"/><polygon points="${poly((k) => S.st[k] || 0)}" fill="#f5c04e44" stroke="#f5c04e" stroke-width="1.6"/>${labels}</svg>`;
}
function radar(layers, size = 240) {
  const K = D.STAT_KEYS, n = K.length, cx = size / 2, cy = size / 2 + 4, R = size / 2 - 34;
  const top = Math.max(...layers.flatMap((l) => K.map((k) => l.v[k] || 0)), 40);
  const scale = Math.min(D.STAT_MAX * 1.1, Math.ceil(top * 1.15 / 20) * 20);  
  const pt = (i, v) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2, rr = R * Math.min(1, v / scale); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
  const poly = (f) => K.map((k, i) => pt(i, f(k)).map((x) => x.toFixed(1)).join(",")).join(" ");
  const rings = [0.25, 0.5, 0.75, 1].map((q) => `<polygon points="${poly(() => scale * q)}" fill="none" stroke="#ffffff22"/>`).join("");
  const axes = K.map((k, i) => { const [x, y] = pt(i, scale); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#ffffff1a"/>`; }).join("");
  const last = layers[layers.length - 1].v;
  const labels = K.map((k, i) => { const [x, y] = pt(i, scale * 1.22); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="12.5" fill="#cfd2ea">${D.STATS[k]} <tspan fill="#f5c04e" font-weight="700">${Math.round(last[k] || 0)}</tspan></text>`; }).join("");
  const shapes = layers.map((l) => `<polygon points="${poly((k) => l.v[k] || 0)}" fill="${l.c}${l.fill ?? "33"}" stroke="${l.c}" stroke-width="2"/>`).join("");
  return `<svg class="radar" viewBox="0 0 ${size} ${size + 8}" width="100%" style="max-width:${size + 40}px">${rings}${axes}${shapes}${labels}<text x="${size - 4}" y="${size + 4}" text-anchor="end" font-size="12" fill="#8a8fb5">눈금 0~${scale}</text></svg>`;
}
const LAYER = { base: "#8a8fb5", now: "#f5c04e" };
function diffChips(a, b) { return D.STAT_KEYS.filter((k) => Math.round(b[k]) !== Math.round(a[k])).map((k) => { const d = Math.round(b[k] - a[k]); return `<span class="${d > 0 ? "p" : "m"}">${D.STATS[k]} ${d > 0 ? "+" : ""}${d}</span>`; }).join(""); }

 
const lateRdy = async () => { if (GDATA.lateOk) return true; const n = setTimeout(() => toast([], "첫 장면을 가져오는 중이에요"), 700); try { await GDATA.late(); return true; } catch (e) { toast([], "인터넷이 끊겨 글을 못 가져왔어요. 연결을 확인하고 다시 눌러 주세요"); return false; } finally { clearTimeout(n); } };
let titleC = null;  
 
async function renderTitle() {
  bgmGo();
  ST.setAllow(1 + BMX.extraSlots() + (BMX.qaOn() ? 2 : 0));  
  const slots = await ST.list(), u = ST.who(), m = meta(), hall = await ST.hallList();
  const mgCount = () => { const el = $app.querySelector(".title.a6t [data-mgre] em"), d2 = mgDoneMap(), a2 = mgAll(); if (!titleC || a2.length === titleC.n.mgAll) return; titleC.n.mgAll = a2.length; titleC.n.mg = a2.filter((k) => d2[k]).length; if (el) { el.textContent = titleC.n.mg + "/" + titleC.n.mgAll; TU.saveShell(titleC); } }; MGPU.settled().then(mgCount); setTimeout(mgCount, 1500);  
  const done = mgDoneMap(), all = mgAll();
  const loadSlot = async (n) => {
    if (!(await lateRdy())) return;
    let s = null;
    try { const t = await ST.load(n); s = t ? E.load(t) : null; } catch (e) { s = null; }
    if (!s) return toast([], "이 칸을 불러오지 못했어요");
    if (NOSAVE) { NOSAVE = false; META_C = await ST.getMeta(); }  
    SLOT = n; S = s; try { const m4 = meta(); m4.mgAv = { avatar: S.me.avatar || null, gender: S.me.gender || "F" }; setMeta(m4); } catch (e) {} artPreload([S.me.avatar, ...Object.keys(S.rel), ...(S.cast || [])].filter(Boolean)); if (u?.nick) S.me.name = u.nick; resumeChain();
  };
   
  const peek = async (n) => {
    await GDATA.late(); const t = await ST.load(n), s = t ? E.load(t) : null; if (!s?.me) return null;
    const f = E.fireInfo(s), pw = () => { try { return portraitDataURL(s.me.look, s.me.gender, "smile", 5); } catch (e) { return ""; } };
    const av = s.me.avatar || AVATARS(s.me.gender || "F")[0] || null;  
    return { nw: f.nw, target: f.need ?? f.target, avatar: av, gender: s.me.gender, face: img(bodyOr(agedKey(av, meAge(s)), "smile", "face", pw) ?? artOr(av, "smile", pw)) };  
  };
  const hallWin = () => { const h = hallBox(hall, m, "순위표"); openWin(`<h2>명예의 전당 <button class="x" data-close>✕</button></h2>${h || `<div class="card small muted" style="margin-top:10px">아직 기록이 없어요. 인생을 하나 끝내면 여기에 올라요.</div>`}${UNDU.hallCard(m)}${m.runs?.length ? `<div class="card" style="margin-top:10px;text-align:center"><div class="small">다음 인생은 <b class="gold">${ngNext(m)}회차</b> · 기억 포인트 <b class="gold">${ngPoints(m)}</b> · 최고 파이어 ${m.best ? m.best + "세" : "아직"}</div>${ngCollection(m)}</div>` : ""}`, (w) => hallTabs(w)); };
  TU.draw($app, titleC = { ttl: TT.text(m.titles?.eq), slots, u, m, hall, D, CHAR: E.CHAR, BODY, IMG_OF: PD.IMG_OF, esc, won, openWin, closeWin, toast, app: APP, peek, endings: endShow(m), collection: ngCollection(m),
    n: { album: (m.album || []).length, mg: all.filter((k) => done[k]).length, mgAll: all.length, dex: PD.dexCount(m, E.CHAR), dexAll: PD.dexTotal(m, E.CHAR), end: (m.endings || []).length, endAll: endShow(m).length, next: ngNext(m), pts: ngPoints(m) },
    act: { set: async () => { if (await lateRdy()) settingsWin(slots); }, album: () => albumWin(), mg: () => mgReplayWin(), dex: () => pplOpen("dex"), hall: hallWin, load: loadSlot, remove: async (n) => { await ST.remove(n); renderTitle(); }, wizard: (n) => startWizard(n), quick: (n, o) => quickStart(n, o) } });
  if (!m.dexInit) (async () => { if (!(await GDATA.late().catch(() => false))) return;   const st = []; for (const sl of slots) if (!sl.empty) try { const t = await ST.load(sl.slot); if (t) st.push(E.load(t)); } catch (e) {} const m2 = meta(); PD.dexFill(m2, st, E.CHAR); setMeta(m2); if (!S) TU.setDex($app, PD.dexCount(m2, E.CHAR)); })();  
}
 
async function quickStart(slot, o) {
  if (!(await lateRdy())) return;
  const u = ST.who(), g = o?.gender === "F" ? "F" : "M", age = g === "F" ? 25 : 27, one = (a) => a[Math.floor(Math.random() * a.length)];
  const w = { gender: g, age, gifts: {}, hard: false }, avs = AVATARS(g), major = one(Object.keys(D.MAJORS)), company = "big", kind = D.COMPANY_TYPES[company].kind;
  const jobs = Object.keys(D.JOBS).filter((k) => D.JOBS[k].co.includes(kind)), fitJ = jobs.filter((k) => E.jobFit(major, k) > 0), okJ = jobs.filter((k) => E.jobFit(major, k) >= 0);
  SLOT = slot || SLOT || 1; ui.wiz = null;
  S = E.newGame({ quest: true, seed: String(Date.now()), gender: g, name: u?.nick || o?.name || "", age, look: randomLook(Math.random, g), base: E.rollStats(Math.random, wizYr(w)), major, company, companyName: D.COMPANY_TYPES[company].names[0], job: one(fitJ.length ? fitJ : okJ.length ? okJ : jobs), traits: drawPool([]).slice(0, 2), carry: null, ng: ngGiftsToStart(w) });
  S.me.avatar = avs.length ? one(avs) : null; artPreload([S.me.avatar, ...(S.cast || [])].filter(Boolean));
  ui.page = "home"; save(true); render();
  obIntro(); titleSaveNote();
}
 
function titleSaveNote() {
  try { if (localStorage.getItem("after6pm_savenote")) return; localStorage.setItem("after6pm_savenote", "1"); } catch (e) { return; }
  toast([], ST.who() ? "인생은 달마다 저절로 저장돼요" : ST.hasApi() ? "인생은 저절로 저장돼요. 로그인하지 않으면 이 브라우저에만 남아요" : "인생은 이 브라우저에 저절로 저장돼요. 다른 기기로 옮길 땐 설정의 인생 코드를 쓰세요");
}
 
const fireM = (x) => x.fireM ?? x.fireAt * 12;
const fireSort = (a, b) => fireM(a) - fireM(b) || b.nw - a.nw;
const fireTxt = (x) => { const m = fireM(x); return `${Math.floor(m / 12)}세${m % 12 ? ` ${m % 12}개월` : ""}`; };
function hallFireList(server, mine) {
  const seen = new Set(), all = [];
  for (const x of [...(server || []), ...(mine || [])]) { if (!x?.fireAt) continue; const k = `${x.name}|${x.t}|${x.nw}`; if (seen.has(k)) continue; seen.add(k); all.push(x); }
  return all.sort(fireSort).slice(0, 10);
}
const HALL_D = [];  
function hallBox(server, m, title) {
  const byNw = server || m.hall || [], mine = m.hallFire || (m.hall || []).filter((x) => x.fireAt);
  if (!byNw.length && !mine.length) return "";
  const pool = [...byNw, ...mine], jobs = [...new Set(pool.flatMap((x) => String(x.path || "회사원").split("·")))].filter(Boolean).sort((x, y) => (x === "회사원") - (y === "회사원") || x.localeCompare(y));
  const id = HALL_D.push({ byNw, server, mine, tab: "nw", job: "" }) - 1;
  return `<div class="card hallbox" style="margin-top:10px" data-hid="${id}"><h3>${title || "명예의 전당"} <small>${server ? "전체 회원" : "내 기록"}</small></h3>
    <div class="halltabs"><button class="on" data-hallt="nw">순자산 순위</button><button data-hallt="age">파이어 나이 순위</button></div>
    ${jobs.length > 1 ? `<div class="halljobs hscroll"><button class="on" data-hallj="">전체</button>${jobs.map((j) => `<button data-hallj="${esc(j)}">${esc(j)}</button>`).join("")}</div>` : ""}
    <div data-hallp>${hallPanel(HALL_D[id])}</div></div>`;
}
function hallPanel(d) {
  const has = (x) => !d.job || String(x.path || "회사원").split("·").includes(d.job);
  if (d.tab === "nw") { const L = d.byNw.filter(has).sort((a, b) => b.nw - a.nw).slice(0, 10); return L.length ? hallList(L) : '<div class="muted small">이 투잡으로 남긴 기록이 아직 없어요</div>'; }
  const L = hallFireList(d.server?.filter(has), d.mine.filter(has));
  return L.length ? hallList(L) : '<div class="muted small">아직 파이어한 기록이 없어요</div>';
}
function hallTabs(root) {
  root.querySelectorAll(".hallbox").forEach((box) => {
    const d = HALL_D[+box.dataset.hid]; if (!d) return;
    const draw = () => { box.querySelector("[data-hallp]").innerHTML = hallPanel(d); };
    box.querySelectorAll("[data-hallt]").forEach((b) => b.onclick = () => { d.tab = b.dataset.hallt; box.querySelectorAll("[data-hallt]").forEach((x) => x.classList.toggle("on", x === b)); draw(); });
    box.querySelectorAll("[data-hallj]").forEach((b) => b.onclick = () => { d.job = b.dataset.hallj; box.querySelectorAll("[data-hallj]").forEach((x) => x.classList.toggle("on", x === b)); draw(); });
  });
}
function hallList(h) { return `<div class="hall">${(h || []).map((x, i) => `<div><b>${i + 1}</b><span class="grow">${esc(x.name)} · ${esc(x.path)}${x.full ? " · 전업" : ""}${x.hid?.length ? " · 🗝 히든 길" : ""}</span><span>${x.fireAt ? `${fireTxt(x)} 파이어` : `${x.age}세`}</span><b class="gold">${won(x.nw)}</b></div>`).join("") || '<div class="muted small">아직 없어요</div>'}</div>`; }
 
const WSTEPS = ["나", "능력치", "전공", "회사·직무", "성향"];
 
 
const GIFTS = [
  { id: "cash", n: "비상금", d: "시작 자금 +300만", cost: 1, max: 3 },
  { id: "roll", n: "전생의 감", d: "능력치 룰렛 +1번", cost: 2, max: 2 },
  { id: "tr", n: "카드 감각", d: "성향 카드 다시 뽑기 +2번", cost: 1, max: 2 },
  { id: "stat", n: "몸이 기억해", d: "모든 능력치 +3", cost: 3, max: 2 },
  { id: "know", n: "해 본 투잡", d: "지난 인생에서 발견한 투잡을 발견한 채로 시작", cost: 2, max: 2, need: (m) => (m.knownJobs || []).some((k) => D.openJob(k)) },
  { id: "friend", n: "다시 만난 인연", d: "지난 인생에서 가까웠던 사람과 아는 사이로 시작(호감 30)", cost: 2, max: 2, need: (m) => (m.pastFriends || []).length > 0 },
];
const ENDINGS = [
  ["fire40", "40세 전 파이어"], ["fire", "파이어"], ["keepgo", "파이어 뒤에도 달린 인생"], ["full", "전업으로 끝까지"],
  ["family", "결혼하고 파이어"], ["agefail", "결산까지 버틴 인생"], ["bankrupt", "개인회생"], ["burnout", "번아웃"], ["hard", "어려움 모드 파이어"],
  ["half", "반파이어로 맞은 쉰"], ["boss", "투잡 사장으로 끝"], ["famtime", "가족과 보낸 다섯 해"], ["fireplus", "파이어 뒤 한 번 더"],  
   
  ...REG.ENDS.map((e) => [e.key, `${D.SIDEJOBS[e.job].n} · ${e.title}`]),
];
const endShow = (m) => ENDINGS.filter(([k]) => { const e = REG.ENDS.find((x) => x.key === k); return !e || D.openJob(e.job) || (m.endings || []).includes(k); });  
const jobShow = (m) => [...new Set([...D.openList(), ...(m.knownJobs || []).filter((k) => D.SIDEJOBS[k] && D.openJob(k))])];
const ngNext = (m) => (m.runs?.length || 0) + 1;
function ngPoints(m) { return m.ngPts || 0; }
function ngSpent(w) { return Object.entries(w.gifts || {}).reduce((a, [k, v]) => a + (GIFTS.find((g) => g.id === k)?.cost || 0) * (Array.isArray(v) ? v.length : v), 0); }
function ngCollection(m) {
  const playable = jobShow(m).length;
  return `<div class="chips" style="justify-content:center;margin-top:6px"><span class="chip">엔딩 도감 ${(m.endings || []).length}/${endShow(m).length}</span><span class="chip">만난 인연 ${(m.metAll || []).length}/${PD.dexTotal(m, E.CHAR)}</span><span class="chip">발견한 투잡 ${(m.knownJobs || []).filter((k) => D.openJob(k)).length}/${playable}</span></div>`;
}
function renderGift() {
  const w = ui.wiz, m = meta(), pts = ngPoints(m), left = pts - ngSpent(w), n = ngNext(m);
  const g = w.gifts;
  const cnt = (id) => Array.isArray(g[id]) ? g[id].length : (g[id] || 0);
  const row = (x) => {
    const ok = !x.need || x.need(m), c = cnt(x.id), canAdd = ok && c < x.max && left >= x.cost;
    let extra = "";
    if (x.id === "know" && ok) extra = `<div class="chips">${m.knownJobs.filter((j) => D.SIDEJOBS[j] && D.openJob(j)).map((j) => `<button class="chip ${(g.know || []).includes(j) ? "on" : ""}" data-gknow="${j}">${esc(D.SIDEJOBS[j].n)}</button>`).join("")}</div>`;
    if (x.id === "friend" && ok) extra = `<div class="chips">${m.pastFriends.filter((id) => E.CHAR[id]).slice(0, 10).map((id) => `<button class="chip ${(g.friend || []).includes(id) ? "on" : ""}" data-gfr="${id}">${esc(E.CHAR[id].name)} · ${esc(E.CHAR[id].job.split("(")[0])}</button>`).join("")}</div>`;
    const btns = x.id === "know" || x.id === "friend" ? "" : `<div class="row"><button class="btn sm" data-gm="${x.id}" ${c ? "" : "disabled"}>－</button><b style="min-width:2em;text-align:center">${c}</b><button class="btn sm gold" data-gp="${x.id}" ${canAdd ? "" : "disabled"}>＋</button></div>`;
    return `<div class="card gift ${ok ? "" : "lock"}"><div class="row"><div class="grow"><b>${esc(x.n)}</b> <span class="tag gold">${x.cost}점</span><div class="small muted">${esc(x.d)} · 최대 ${x.max}번${ok ? "" : " · 지난 인생 기록이 있어야 해요"}</div></div>${btns}</div>${extra}</div>`;
  };
  const hardOk = (m.runs?.length || 0) >= 2;
  return `<h2>${n}회차 인생</h2><div class="small muted">지난 인생에서 얻은 <b class="gold">기억 포인트</b>로 선물을 골라요. 안 쓴 포인트는 다음 회차로 넘어가요.</div>
    <div class="card" style="text-align:center"><div class="tiny muted">남은 기억 포인트</div><div class="gold" style="font-size:26px;font-weight:900">${left} / ${pts}</div>${BMX.bmOn() && (BMX.shopOn() || BMX.qaOn()) ? `<button class="btn sm" style="margin-top:6px" data-bmpts>기억 포인트 +${BMX.BM.slots.giftSlot.pts} · ${esc(BMX.label("giftSlot"))}</button>` : ""}</div>
    ${GIFTS.map(row).join("")}
    <div class="card gift ${hardOk ? "" : "lock"}"><div class="row"><div class="grow"><b>어려움 모드</b> <span class="tag red">3회차부터</span><div class="small muted">연말 평가가 더 짜고 파이어 목표가 25% 높아요. 대신 끝날 때 기억 포인트가 2배예요.</div></div><button class="btn sm ${w.hard ? "gold" : ""}" data-ghard ${hardOk ? "" : "disabled"}>${w.hard ? "켜짐" : "꺼짐"}</button></div></div>
    ${n >= 3 ? `<div class="card gift"><div class="grow"><b>이번 회차에 따라오는 것</b> <span class="tag gold">${n}회차</span><div class="small muted" style="line-height:1.7">${RD.perkList(n).map(([a, b]) => `<b>${esc(a)}</b> · ${esc(b)}`).join("<br>")}</div></div></div>` : ""}
    ${undGiftCard(w, m, n)}
    ${ngCollection(m)}`;
}
function undPicked(w, m, n) { const L = UND.options(m.und, n); if (!L.length) return null; return L.find((o) => o.k === w.und) || (w.und === "none" ? null : L[0]); }  
function undGiftCard(w, m, n) {
  const L = UND.options(m.und, n); if (!L.length) return "";
  const cur = undPicked(w, m, n), pct = Math.round(UND.rateOf(n) * 100), same = L.filter((o) => !o.cross), cross = L.filter((o) => o.cross);  
  const chip = (o) => `<button class="chip ${cur && cur.k === o.k ? "on" : ""}" data-gund="${o.k}">${esc(UND.nameOf(o.k))} +${o.v.toLocaleString()}${o.cross ? " (옮김)" : ""}</button>`;
  const line = cur ? (cur.cross ? `${esc(UND.nameOf(cur.from))}에서 쌓은 ${cur.src.toLocaleString()}점의 ${pct}%를 절반으로 줄여 ${esc(E.jo(UND.nameOf(cur.k), "으로", "로"))} 옮겨요.` : `${esc(UND.nameOf(cur.k))}에서 쌓은 ${cur.src.toLocaleString()}점의 ${pct}%를 그대로 가져가요.`) : "이번에는 가져가지 않아요.";
  return `<div class="card gift"><div class="grow"><b>업의 이해도 이어 가기</b> <span class="tag gold">${n}회차 ${pct}%</span><div class="small muted">지난 인생에서 몸에 밴 감이에요. 투잡 하나만 골라요. 같은 투잡이면 그대로, 다른 투잡으로 옮기면 절반이에요. 포인트는 안 들어요.</div></div><div class="chips">${same.map(chip).join("")}<button class="chip ${cur ? "" : "on"}" data-gund="none">안 가져감</button></div>${cross.length ? `<details class="more" style="margin-top:6px"${cur?.cross || !same.length ? " open" : ""}><summary>다른 투잡으로 옮기기 (절반) <i class="tjx-arr" style="display:inline-block;vertical-align:-1px">▾</i></summary><div class="chips" style="margin-top:4px">${cross.map(chip).join("")}</div></details>` : ""}<div class="tiny muted" style="margin-top:4px">${line}</div></div>`;
}
function ngGiftsToStart(w) {
  const g = w.gifts || {}, M0 = meta(), n0 = ngNext(M0), r5 = M0.r5?.reward && !M0.r5.used ? M0.r5 : null, pk = r5 ? RD.pickOf(r5.grade) : null, rw = r5 ? { cash: r5.reward === "cash" ? pk.cash : 0, statUp: 0 } : n0 === 2 && M0.r1Grade && !M0.r5 ? RD.rewardOf(M0.r1Grade) : { cash: 0, statUp: 0 };  
  const fr = [...(g.friend || [])]; if (n0 >= 3 && !fr.length && (M0.pastFriends || []).length) fr.push(M0.pastFriends[0]);  
  if (r5?.memP && !fr.includes(r5.memP)) fr.push(r5.memP);  
  const kn = [...(g.know || [])]; if (r5?.memJ && !kn.includes(r5.memJ)) kn.push(r5.memJ);  
  return { stat3: r5?.reward === "stat" ? { keys: r5.statKeys || [], v: pk.stat3 } : null, trait: r5?.reward === "trait" ? r5.trait : null, r5: r5 ? { text: r5Text(r5) } : null, f3b: M0.f3b || null  , agn: M0.agn || null  , n: n0, hard: !!w.hard, cash: (g.cash || 0) * 300 + (rw.cash || 0), statUp: (g.stat || 0) * 3 + (rw.statUp || 0), know: kn, friends: fr, past: (meta().hidPast || []).slice(-2), hl: E.HL.ngIn(M0), wvGone: M0.wvGone || [], csPt: M0.csPt || null, led: M0.led || null, invDy: M0.invDy || null  , psSp: M0.psSp || null  , igCb: M0.igCb || null  , wnCb: M0.wnCb || null  , vbCb: M0.vbCb || null  , trCb: M0.trCb || null  , und: (() => { const o = undPicked(w, M0, n0); return o ? { [o.k]: o.v } : {}; })(), gifts: Object.keys(g).filter((k) => (Array.isArray(g[k]) ? g[k].length : g[k])) };
}
function ngGiftsToStart_old(w) {
  const g = w.gifts || {};
  return { n: ngNext(meta()), hard: !!w.hard, cash: (g.cash || 0) * 300, statUp: (g.stat || 0) * 3, know: g.know || [], friends: g.friend || [], past: (meta().hidPast || []).slice(-2), gifts: Object.keys(g).filter((k) => (Array.isArray(g[k]) ? g[k].length : g[k])) };
}
function ngEndRecord(m, f) {
   
  const got = [];
  const add = (p, why) => got.push([p, why]);
  add(1, "인생 하나를 끝까지 살았다");
  if (S.fireAt) add(2, `${S.fireAt}세 파이어`);
  if (f.nw >= 100000) add(1, "순자산 10억");
  if (f.nw >= 400000) add(1, "순자산 40억");
  if (S.fam.spouse) add(1, "결혼");
  if (Object.keys(S.rel).length >= 25) add(1, "인연 25명");
  const ends = [];
  if (S.fireAt && S.fireAt < 40) ends.push("fire40");
  if (S.fireAt) ends.push("fire");
  if (S.fireAt && S.ended === "age") ends.push("keepgo");
  if (BIG.isFull(S) && !S.over) ends.push("full");
  if (S.fireAt && S.fam.spouse) ends.push("family");
  if (!S.fireAt && S.ended === "age") ends.push("agefail");
  if (S.over === "bankrupt") ends.push("bankrupt");
  if (S.over === "burnout") ends.push("burnout");
  if (S.fireAt && S.ng?.hard) ends.push("hard");
  for (const e of REG.endsOf(S)) ends.push(e.key);  
  try { for (const e of E.G45?.endsOf?.(S) || []) ends.push(e); } catch (e) { console.warn(e); }  
  const newEnds = ends.filter((e) => !(m.endings || []).includes(e));
   
  if (newEnds.length) { const nJob = newEnds.filter((e) => REG.ENDS.some((x) => x.key === e)).length; add(newEnds.length - nJob + (nJob ? 1 : 0), "새 엔딩 " + newEnds.map((e) => ENDINGS.find((x) => x[0] === e)?.[1] || e).join("·")); }
  let pts = got.reduce((a, b) => a + b[0], 0);
  if (S.ng?.hard) { got.push([pts, "어려움 모드 2배"]); pts *= 2; }
  m.ngPts = (m.ngPts || 0) + pts;
  m.endings = [...new Set([...(m.endings || []), ...ends])];
  m.metAll = [...new Set([...(m.metAll || []), ...Object.keys(S.rel)])];
  m.knownJobs = [...new Set([...(m.knownJobs || []), ...Object.keys(S.sj.found).filter((j) => D.SIDEJOBS[j]?.play)])];
  const close = Object.entries(S.rel).filter(([, x]) => x.spouse || x.lover || x.aff >= 50).sort((a, b) => (b[1].spouse ? 999 : b[1].aff) - (a[1].spouse ? 999 : a[1].aff)).map(([id]) => id);
  m.pastFriends = [...new Set([...close, ...(m.pastFriends || [])])].slice(0, 12);
  m.carry = [...new Set([...S.me.traits, ...(S.me.perks || []).filter((p) => !/^yr/.test(p))])];
  try { E.KD.albumOut(S, m); } catch (e) { console.warn(e); }  
  try { E.HL.metaOut(S, m); } catch (e) { console.warn(e); }  
  S.ngGot = { pts, got, newEnds, ends };
}
function startWizard(slot) {
  SLOT = slot || SLOT || 1; S = null;
  const u = ST.who();
  ui.wiz = { step: 1, gender: "M", name: u?.nick || "", age: 27, look: randomLook(Math.random, "M"), rolls: [], pick: -1, major: null, company: "big", companyName: D.COMPANY_TYPES.big.names[0], job: null, pool: drawPool([]), traits: [], reroll: 2, undo: 1, prevPool: null, gifts: {}, hard: false };
  if ((meta().runs?.length || 0) > 0) ui.wiz.step = 0;
  renderWiz();
}
function drawPool(not) { return shuffle(D.TRAITS.map((t) => t.id).filter((x) => !not.includes(x))).slice(0, 4); }
function wizStats(w, upto) {
  const base = w.rolls[w.pick] || {};
  return E.startStats(base, { major: upto >= 3 ? w.major : null, company: upto >= 4 ? w.company : null, job: upto >= 4 ? w.job : null, traits: upto >= 5 ? [...w.traits, ...(w.carry && isTrait(w.carry) ? [w.carry] : [])] : [] });
}
function traitCard(t, inGame) {
  if (!t) return "";
  if (t.g === "특전") return `<div class="trait perk"><div class="tn">${esc(t.n)} <span class="tag gold">특전</span></div><div class="muted">“${esc(t.line)}”</div><div class="pro">＋ ${esc(t.pro)}</div><div class="hoff">받은 이유: ${esc(t.got)}</div></div>`;
  const domN = (d) => (d === "co" ? "회사" : D.SIDEJOBS[d]?.n || d);
  const hids = t.hid.filter((h) => h.d === "co" || D.openJob(h.d) || S?.sj?.active?.includes(h.d));  
  const hid = inGame
    ? hids.map((h) => S.me.revealed?.[h.d] !== undefined ? `<div class="hon">★ ${esc(domN(h.d))} · ${esc(h.t)}</div>` : `<div class="hoff">🔒 ${h.d !== "co" && D.SIDEJOBS[h.d]?.play ? esc(jo(domN(h.d), "을", "를")) : esc(domN(h.d))}${h.d === "co" ? "에서 첫 평가를 받으면" : D.SIDEJOBS[h.d]?.play ? " 시작하면" : " (다음 업데이트)"} 공개</div>`).join("")
    : `<div class="hoff">숨은 특성 ${hids.length}개 · 단서: ${t.hint.map(esc).join(" · ")}</div>`;
  if (inGame) return `<details class="trait tmore"><summary><div class="tn">${esc(t.n)} <span class="tag">${esc(t.g)}</span> <span class="tiny muted">효과 ▾</span></div><div class="muted">“${esc(t.line)}”</div></summary><div class="pro">＋ ${esc(t.pro)}</div><div class="con">－ ${esc(t.con)}</div>${hid}</details>`;  
  return `<div class="trait"><div class="tn">${esc(t.n)} <span class="tag">${esc(t.g)}</span></div><div class="muted">“${esc(t.line)}”</div><div class="pro">＋ ${esc(t.pro)}</div><div class="con">－ ${esc(t.con)}</div>${hid}</div>`;
}
const wizYr = (w) => 1;  
const isTrait = (id) => D.TRAITS.some((t) => t.id === id);
function renderWiz() {
  const w = ui.wiz, u = ST.who();
  const prog = w.step === 0 ? "" : `<div class="wsteps">${WSTEPS.map((n, i) => `<span class="${i + 1 === w.step ? "on" : i + 1 < w.step ? "done" : ""}">${i + 1}. ${n}</span>`).join("")}</div>`;
  let body = "", canNext = true;
  const rollMax = 2 + ((w.gifts || {}).roll || 0);
  if (w.step === 0) {
    body = renderGift();
  } else if (w.step === 1) {
    const avs = AVATARS(w.gender); if (!w.avatar?.startsWith("p" + w.gender)) w.avatar = avs[0] || null;  
    const pw = () => { try { return portraitDataURL(w.look, w.gender, "smile", 5); } catch (e) { return ""; } };
    let src = bodyOr(w.avatar, "smile", "half", pw) ?? artOr(w.avatar, "smile", pw);
    body = `<h2>나는 누구일까요?</h2><div class="small muted">성별과 얼굴을 정해 주세요. 능력치는 다음 장에서 룰렛으로 정합니다.</div>
      <div class="seg"><button class="${w.gender === "M" ? "on" : ""}" data-g="M">남자 · 27세</button><button class="${w.gender === "F" ? "on" : ""}" data-g="F">여자 · 27세</button></div>
      <div class="card small">${ngNext(meta()) <= 1 ? "<b class=\"gold\">먼저, 서른까지 3년간 게임을 맛봐 봅시다.</b> 3년 결산에서 역량, 자산, 인연 순위로 성적표를 받습니다. 그리고 50세까지 갈지, 보상을 챙겨 2회차를 다시 시작할지 정합니다." : `<b class="gold">${ngNext(meta())}회차 · 27세부터 50세까지 23년.</b> 연애와 결혼, 판이 바뀌는 큰 사건이 열려요.`}<div class="tiny muted" style="margin-top:4px">${w.gender === "F" ? "입사 1년 4개월, 드디어 학자금을 다 갚았습니다. 독하게 아끼며 살아왔어요. 이제부터 버는 것은 다 내 돈, 이제부터 진짜 시작이랍니다." : "군대를 다녀와서 복학을 하고, 27살에 대학을 졸업했습니다. 넉넉지 않은 집안 사정 탓에 빠르게 취업하겠다는 일념으로 취업 준비에 매진하여 막 취업에 성공했어요. 장밋빛 인생이 기다릴 줄 알았겠죠? 하지만 이제 시작이에요."}</div></div>
      ${u?.nick ? `<div class="card small">닉네임 <b class="gold">${esc(u.nick)}</b>${((w) => { w = String(w ?? ""); const ch = w.charCodeAt(w.length - 1); if (ch < 0xac00 || ch > 0xd7a3) return "로"; const f = (ch - 0xac00) % 28; return f && f !== 8 ? "으로" : "로"; })(u.nick)} 살아요. 닉네임은 사이트 계정에서 바꿀 수 있어요.</div>` : `<input placeholder="이름 (비우면 아무 이름)" value="${esc(w.name)}" data-name maxlength="8">`}
      <div class="seg agepick" hidden>${(w.gender === "F" ? [25, 26, 27] : [27, 28, 29]).map((a, i) => `<button class="${w.age === a ? "on" : ""}" data-age="${a}"><b>${a}세 · ${i + 1}년 차</b><span class="tiny">${["기본", "능력치↑ · 특전 1장", "능력치↑↑ · 특전 1장"][i]}</span></button>`).join("")}</div>
      <div class="tiny muted" hidden>나이가 많을수록 시작 돈·경력·룰렛 능력치가 더 좋고 특전 카드도 받아요. 대신 파이어까지 남은 시간은 줄어요. 젊을 때만 좋은 점도 있다는 소문이 있어요. (${w.gender === "F" ? 48 : 50}세까지 ${(w.gender === "F" ? 48 : 50) - w.age}년)</div>
      <div class="avatar"><div class="pic">${img(src)}</div><div class="grow">${avs.length ? `<div class="small muted">마음에 드는 얼굴을 골라요.</div><div class="avpick">${avs.map((k) => `<button class="${w.avatar === k ? "on" : ""}" data-av="${k}">${img(bodyOr(k, "neutral", "face", () => artOr(k, "neutral", () => "")) ?? artOr(k, "neutral", () => ""))}</button>`).join("")}</div>` : `<div class="small muted">얼굴은 판마다 달라져요.</div>`}</div></div>`;
  } else if (w.step === 2) {
    const cur = w.rolls[w.pick];
    canNext = !!cur;
    body = `<h2>타고난 능력치 룰렛</h2><div class="small muted">인생은 운발, ${rollMax === 2 ? "두 번" : rollMax + "번"}의 기회${rollMax > 2 ? "(전생의 감)" : ""}로 좋은 능력치를 뽑아 봅시다. 만약 앞의 능력치가 아까우면 한 번 무르기도 가능합니다. 너무 낮게 나온다고 실망하지 마세요, 여러분은 고작 신입사원에 불과합니다.</div>
      <div class="radarbox" data-radar>${radar([{ v: cur || Object.fromEntries(D.STAT_KEYS.map((k) => [k, 0])), c: LAYER.now }])}</div>
      <div class="row">${w.rolls.length < rollMax ? `<button class="btn gold grow" data-roll>${!w.rolls.length ? "룰렛 돌리기" : w.rolls.length === rollMax - 1 ? "한 번 더 돌리기 (마지막)" : `한 번 더 돌리기 (${rollMax - w.rolls.length}번 남음)`}</button>` : ""}</div>
      ${w.rolls.length >= 2 && w.rolls.length >= rollMax ? `<div class="row" style="flex-wrap:wrap">${w.rolls.map((r0, i) => i === w.pick ? "" : `<button class="btn grow" data-rpick="${i}">${i < w.pick ? "무르기: " : "다시 "}${i + 1}번째 결과로 (합 ${Object.values(r0).reduce((a, b) => a + b, 0)})</button>`).join("")}</div><div class="tiny muted">지금 쓰는 결과: ${w.pick + 1}번째 · 합 ${Object.values(w.rolls[w.pick]).reduce((a, b) => a + b, 0)}</div>` : ""}`;
  } else if (w.step === 3) {
    const prev = wizStats(w, 2), now = wizStats(w, 3);
    canNext = !!w.major;
    const grp = (g) => `<div class="sec">${g}</div><div class="pick">${Object.entries(D.MAJORS).filter(([, m]) => m.g === g).map(([k, m]) => `<button class="${w.major === k ? "on" : ""}" data-major="${k}"><b>${m.n}</b><span class="tiny muted">${Object.entries(m.stat).map(([s, v]) => `${D.STATS[s]} +${v}`).join(", ")}</span></button>`).join("")}</div>`;
    body = `<h2>전공</h2><div class="small muted">전공에 따라 능력치가 바뀌며, 나중에 고를 직무와 궁합도 생깁니다. 우리의 인생과 비슷하죠? 한번 정해진 것들이 잊을 만하면 따라붙으며 인생을 좌지우지하잖아요?</div>
      <div class="radarbox">${radar([{ v: prev, c: LAYER.base, fill: "22" }, { v: now, c: LAYER.now }])}</div><div class="chips" style="justify-content:center">${diffChips(prev, now)}</div>
      ${grp("문과")}${grp("이공")}${grp("예체")}`;
  } else if (w.step === 4) {
    const kind = D.COMPANY_TYPES[w.company].kind;
    if (w.job && !D.JOBS[w.job].co.includes(kind)) w.job = null;
    const prev = wizStats(w, 3), now = wizStats(w, 4);
    canNext = !!w.job;
    body = `<h2>첫 회사와 직무</h2><div class="small muted">회사가 먼저, 직무는 그다음에 정합니다. 둘 다 능력치와 연관이 있어요. 전공과 맞는 직무는 가점, 먼 직무는 감점을 받아요. 냉정하죠? 대학 4년간 쌓인 경험과 마인드셋을 무시하지 말자고요!</div>
      <div class="radarbox">${radar([{ v: prev, c: LAYER.base, fill: "22" }, { v: now, c: LAYER.now }])}</div><div class="chips" style="justify-content:center">${diffChips(prev, now)}</div>
      <div class="sec">회사</div><div class="pick">${Object.entries(D.COMPANY_TYPES).map(([k, c]) => `<button class="${w.company === k ? "on" : ""}" data-co="${k}"><b>${c.n}</b><span class="tiny muted">월급 ${c.pay}만 · 겸업 눈치 ×${c.eye}</span><span class="tiny muted">최고 ${D.RANKS[c.top].n}까지 · 구조조정 ${c.layoff >= 1.5 ? "잦음" : c.layoff <= 0.2 ? "거의 없음" : "보통"}</span></button>`).join("")}</div>
      <select class="btn" data-coname style="width:100%">${D.COMPANY_TYPES[w.company].names.map((n) => `<option ${w.companyName === n ? "selected" : ""}>${n}</option>`).join("")}</select>
      <div class="sec">직무 ${kind === "fin" ? "· 금융권" : kind === "pub" ? "· 공기업" : ""}</div><div class="pick">${Object.entries(D.JOBS).filter(([, j]) => j.co.includes(kind)).map(([k, j]) => { const f = E.jobFit(w.major, k); return `<button class="${w.job === k ? "on" : ""}" data-job="${k}"><b>${j.n}</b><span class="tiny muted">${Object.entries(j.stat).map(([s, v]) => `${D.STATS[s]} +${v}`).join(", ")}</span>${f > 0 ? '<span class="tiny good">전공과 잘 맞아요 · 능력치 1.5배</span>' : f < 0 ? '<span class="tiny bad">전공과 거리가 멀어요 · 능력치 절반, 커리어 −3</span>' : ""}</button>`; }).join("")}</div>`;
  } else {
    const prev = wizStats(w, 4), now = wizStats(w, 5);
    canNext = w.traits.length === 2;
    body = `<h2>성향 카드</h2><div class="small">${D.TRAITS.length}장 중 4장이 나와요. 2장을 고르세요.</div>
      <div class="small muted">겉에 보이는 것은 역량뿐입니다. <b class="gold">숨은 특성</b>이 더 있는데, 이것은 일해 보고 굴러 봐야 제대로 알게 됩니다. 인생 역시 그렇잖아요. 대신 단서를 단어로 드리니 한번 유추해 보세요.</div>
      <div class="radarbox">${radar([{ v: prev, c: LAYER.base, fill: "22" }, { v: now, c: LAYER.now }])}</div>
      <div class="tcards">${w.pool.map((id) => `<button class="${w.traits.includes(id) ? "on" : ""}" data-tr="${id}">${traitCard(D.TRAITS.find((t) => t.id === id))}</button>`).join("")}</div>
      <div class="row"><button class="btn grow" data-reroll-tr ${w.reroll ? "" : "disabled"}>다시 뽑기 (${w.reroll}번 남음)</button><button class="btn grow" data-undo-tr ${w.undo && w.prevPool ? "" : "disabled"}>무르기 (${w.undo}번 남음)</button></div>
      ${(meta().carry || []).filter((id) => D.CARD(id)).length ? `<div class="sec">지난 인생에서 가져갈 카드 <span class="muted small">· 1장 고르면 카드 3장으로 시작</span></div><div class="tcards">${meta().carry.filter((id) => D.CARD(id) && !w.traits.includes(id)).map((id) => `<button class="${w.carry === id ? "on" : ""}" data-carry="${id}">${traitCard(D.CARD(id))}</button>`).join("")}</div>` : ""}`;
  }
  $app.innerHTML = `<div class="wiz">${prog}${body}<div class="row tjx-wiznav"><button class="btn" data-back>${w.step === 0 || (w.step === 1 && !((meta().runs?.length || 0) > 0)) ? "처음으로" : "이전"}</button><span class="grow"></span><button class="btn gold" data-nextw ${canNext ? "" : "disabled"}>${w.step === 5 ? "인생 시작" : w.step === 0 ? "이 선물로 시작" : "다음"}</button></div></div>`;
  const q = (sel, fn) => $app.querySelectorAll(sel).forEach((el) => el.onclick = () => fn(el));
  q("[data-g]", (el) => { w.gender = el.dataset.g; w.look = randomLook(Math.random, w.gender); w.age = 27; w.rolls = []; w.pick = -1; renderWiz(); });
  q("[data-age]", (el) => { w.age = +el.dataset.age; w.rolls = []; w.pick = -1; renderWiz(); });
  q("[data-av]", (el) => { w.avatar = el.dataset.av || null; renderWiz(); });
  const nm = $app.querySelector("[data-name]"); if (nm) nm.oninput = () => (w.name = nm.value.trim());
  q("[data-roll]", (el) => {
    el.disabled = true; const box = $app.querySelector("[data-radar]"); let f = 0;
    const yr = wizYr(w), final = E.rollStats(Math.random, yr);
    const tick = () => { f++; if (f < 14) { box.innerHTML = radar([{ v: E.rollStats(Math.random, yr), c: LAYER.now }]); setTimeout(tick, 55 + f * 6); } else { w.rolls.push(final); w.pick = w.rolls.length - 1; renderWiz(); } };
    tick();
  });
  q("[data-rpick]", (el) => { w.pick = +el.dataset.rpick; renderWiz(); });
  q("[data-major]", (el) => { w.major = el.dataset.major; renderWiz(); });
  q("[data-co]", (el) => { w.company = el.dataset.co; w.companyName = D.COMPANY_TYPES[w.company].names[0]; renderWiz(); });
  q("[data-job]", (el) => { w.job = el.dataset.job; renderWiz(); });
  const cn = $app.querySelector("[data-coname]"); if (cn) cn.onchange = () => (w.companyName = cn.value);
  q("[data-carry]", (el) => { w.carry = w.carry === el.dataset.carry ? null : el.dataset.carry; renderWiz(); });
  q("[data-tr]", (el) => { const id = el.dataset.tr; if (w.traits.includes(id)) w.traits = w.traits.filter((x) => x !== id); else if (w.traits.length < 2) w.traits.push(id); renderWiz(); });
  q("[data-reroll-tr]", () => { if (!w.reroll) return; w.reroll--; w.prevPool = w.pool; w.pool = drawPool(w.pool); w.traits = []; renderWiz(); });
  q("[data-undo-tr]", () => { if (!w.undo || !w.prevPool) return; w.undo--; w.pool = w.prevPool; w.prevPool = null; w.traits = []; renderWiz(); });
  q("[data-gp]", (el) => { const x = GIFTS.find((g) => g.id === el.dataset.gp); w.gifts[x.id] = (w.gifts[x.id] || 0) + 1; renderWiz(); });
  q("[data-gm]", (el) => { const id = el.dataset.gm; w.gifts[id] = Math.max(0, (w.gifts[id] || 0) - 1); renderWiz(); });
  const togg = (key, v, cost, max) => { const a = w.gifts[key] || []; if (a.includes(v)) w.gifts[key] = a.filter((x) => x !== v); else if (a.length < max && ngPoints(meta()) - ngSpent(w) >= cost) w.gifts[key] = a.concat(v); else toast([], "포인트가 모자라거나 최대 개수예요"); renderWiz(); };
  q("[data-gknow]", (el) => togg("know", el.dataset.gknow, 2, 2));
  q("[data-gfr]", (el) => togg("friend", el.dataset.gfr, 2, 2));
  q("[data-gund]", (el) => { w.und = el.dataset.gund; renderWiz(); });
  q("[data-ghard]", () => { w.hard = !w.hard; renderWiz(); });
  q("[data-back]", () => { if (w.step === 0 || (w.step === 1 && !((meta().runs?.length || 0) > 0))) { ui.wiz = null; renderTitle(); } else { w.step--; renderWiz(); } });
  q("[data-nextw]", async () => {
    if (w.step === 0) { w.reroll = 2 + (w.gifts.tr || 0) * 2; }
    if (w.step < 5) { w.step++; window.scrollTo(0, 0); return renderWiz(); }
    if (w.go9) return; w.go9 = 1; if (!GDATA.lateOk && !(await lateRdy())) { w.go9 = 0; return; }  
    const m = meta();
    S = E.newGame({ quest: true, seed: String(Date.now()), gender: w.gender, name: u?.nick || w.name || "", age: w.age, look: w.look, base: w.rolls[w.pick], major: w.major, company: w.company, companyName: w.companyName, job: w.job, traits: w.traits, carry: w.traits.includes(w.carry) ? null : w.carry || null, ng: ngGiftsToStart(w) });
    S.me.avatar = w.avatar || null; artPreload([S.me.avatar, ...(S.cast || [])].filter(Boolean));
    { const sp = ngSpent(w); if (sp) { m.ngPts = Math.max(0, (m.ngPts || 0) - sp); setMeta(m); } }
    if (m.f3b) { m.f3b = null; setMeta(m); }  
    if (m.r5 && !m.r5.used) { m.r5.used = 1; setMeta(m); }  
    ui.page = "home"; save(true); render();
    obIntro(); titleSaveNote();  
  });
}
function showIntro() {
  const ea = RD.endAgeOf(S), r1 = RD.isR1(S);
  openWin(`<h2>${E.ageNow(S)}세 ${S.cal}월, 퇴근 후 새로운 인생이 시작됩니다. <button class="x" data-close>✕</button></h2><div class="intro">
    ${E.startMono(S.ng?.n || 1) ? `<p class="muted" style="font-style:italic">${esc(E.startMono(S.ng.n))}</p>` : ""}<p><b class="gold">행동력</b> 한 달에 할 수 있는 일의 횟수입니다. 행동을 하나 고를 때마다 줄어듭니다. 아껴 씁시다.</p>
    <p><b>다음 달</b> 행동력을 다 썼을 때, 맨 아래 <b>다음 달</b>을 누릅시다. 월급이 들어오고, 한 달이 지나갑니다.</p>
    <p><b class="gold">목표</b> ${r1 ? (S.ob ? `${ea}살에 3년 결산이 있습니다. 역량, 자산, 인연을 1회차 플레이어 안의 순위들로 매겨 등급을 받습니다. 그리고 50세까지 이어서 해 볼지, 아니면 보상을 받고 2회차 인생을 시작할지를 정합니다.` : `${ea}세 결산에서 순자산 ${RD.RD.grades.map(([g, v]) => `${v / 10000}억 ${g}`).join(" · ")}. 그때 50세까지 이어 갈지, 특전을 받고 다시 시작할지 골라요.`) : `${ea}세까지 순자산 ${E.fireTargets(S).single / 10000}억(결혼하면 ${E.fireTargets(S).married / 10000}억).`} 게임이 실패하는 규칙은 단순합니다. 파산하거나, 번아웃을 세 번 이상 경험할 때. 이것만 조심합시다.</p>${S.ob ? `<p><b class="gold">투잡</b> 아무거나 덥석 하지 말고, 충분히 다른 투잡들도 알아본 다음에 골라 봅시다.</p>` : ""}
    ${(S.ng?.n || 1) >= 3 ? `<p><b class="gold">이번 생에 따라온 것</b> ${RD.perkList(S.ng.n).map((x) => esc(x[0])).join(" · ")}</p>` : ""}
    <p class="tiny muted" style="margin-top:10px">지도, 회사, 투잡에 대한 이야기는 순서대로 차근히 알려 드리도록 하겠습니다.</p></div>
    <button class="btn gold" style="width:100%;margin-top:12px;padding:12px" data-close>시작하기</button>`, (el) => el.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => { closeWin(); if ((S.ng?.n === 2 || S.ng?.r5) && !S.unlockSeen) { S.unlockSeen = 1; save(); return FK.unlock(fkCtx(), { btn: "시작한다", line: `${S.ng.n}회차는 처음부터 전부 열려 있습니다.${S.ng.r5?.text ? `<br>들고 온 것: <b style="color:#f6cf6b">${S.ng.r5.text}</b>` : ""}`, done: sasuFirstGo }); } sasuFirstGo(); }), false, true);
}
 
function sasuFirstGo() { if (!S || S.pending || S.t !== 0) return; let sc = null; try { sc = E.sasuFirstScene(S); } catch (e) { console.warn(e); } if (!sc) return; E.openScene(S, sc); save(); showScene(); }

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

 
 
 
 
function kidWinOpen(id) { const h = KU.kidWin(S, id); if (!h) return; openWin(h); }
document.addEventListener("click", (e) => {
  const t = e.target.closest?.("[data-a6kid],[data-a6kplay],[data-a6kplan]"); if (!t || !S) return; e.stopPropagation();
  if (S.pending) { closeWin(); return showScene(); }
  if (t.dataset.a6kid) return kidWinOpen(t.dataset.a6kid);
  if (t.dataset.a6kplay) { const res = E.KD.play(S, t.dataset.a6kplay); if (!res.ok) return toast([], res.msg); save(); render(); kidWinOpen(t.dataset.a6kplay); return toast(res.lines, res.msg); }
  if (t.dataset.a6kplan) { const res = E.KD.setPlan(S, t.dataset.a6kplan); save(); if (res.sc) { closeWin(); E.openScene(S, res.sc); render(); return showScene(); } render(); if (res.msg) toast([], res.msg); }
});
document.addEventListener("click", async (e) => { const t = e.target.closest?.("[data-bmap],[data-bmgrade],[data-bmshop],[data-bmpts],[data-bmredo]"); if (!t) return; if (t.hasAttribute("data-bmshop")) { e.stopPropagation(); return bmShopWin(); } if (t.hasAttribute("data-bmpts")) { e.stopPropagation(); const pr = await BMX.pay("giftSlot"); toast([], pr.msg); if (pr.ok) { const m = meta(); m.ngPts = (m.ngPts || 0) + BMX.BM.slots.giftSlot.pts; setMeta(m); render(); } return; } if (!S) return; e.stopPropagation(); if (t.hasAttribute("data-bmredo")) { const pr = await BMX.pay("chatRedo"); if (!pr.ok) return toast([], pr.msg); const sc = LVX.chatRedo(S, t.dataset.bmredo); if (!sc) return toast([], "다시 답할 까톡이 없어요"); closeWin(); E.openScene(S, sc); save(); return showScene(); } if (t.hasAttribute("data-bmap")) return bmApWin(); const pr = await BMX.pay("gradeUp"); if (!pr.ok) return toast([], pr.msg); const m = meta(); m.r1Grade = "S"; m.r1GradeUp = true; if (m.r5) m.r5.grade = "S"; setMeta(m); S.gradeUp = true; toast(["2회차 시작 보상이 S등급으로 바뀌었어요"], pr.msg); save(); render();  if ($modal.innerHTML) closeWin(); }, true);
 
function shx() { return { S, esc, toast, openWin, closeWin, save, render, renderTitle, openBag: () => bagGo(), who: ST.who }; }  
function bmShopWin() { SHOP.shopWin(shx()); }
function bmApWin() { SHOP.apWin(shx()); }  
 
function r5Text(p, grade) {
  if (!p || !p.reward) return "없음"; const pk = RD.pickOf(grade || p.grade), tn = (id) => D.TRAITS.find((x) => x.id === id)?.n || "";
  const a = p.reward === "cash" ? `종잣돈 +${won(pk.cash)}` : p.reward === "stat" ? `${(p.statKeys || []).map((k) => D.STATS[k]).join("·")} +${pk.stat3}` : `특성 “${tn(p.trait)}”`;
  const b = p.memP ? `${E.CHAR[p.memP]?.name || ""}의 기억` : p.memJ ? `${D.SIDEJOBS[p.memJ]?.n || ""}의 감` : "";
  return esc(a + (b ? ` · ${b}` : ""));
}
function gradeCard() {
  if (S.ob && S.rk) return gradeCard3();
  const g = S.gradeUp ? "S" : S.grade, rw = RD.pickOf(S.grade), nwv = Math.round(E.netWorth(S)), next = RD.RD.grades.slice().reverse().find(([k, v]) => v > nwv);
  const col = { S: "var(--gold)", A: "var(--blue)", B: "var(--green)", C: "var(--muted)" }[g];
  return `<div class="card"><div class="row"><div style="font-size:44px;font-weight:900;line-height:1;color:${col}">${g}</div><div class="grow" style="margin-left:12px"><b>첫 5년 결산</b><div class="tiny muted">순자산 ${won(nwv)} · ${RD.RD.grades.map(([k, v]) => `${k} ${v / 10000}억`).join(" · ")}${next ? ` · ${next[0]}까지 ${won(next[1] - nwv)}` : ""}</div></div></div>
    <div class="small" style="margin-top:8px">스물일곱으로 돌아갑니다. <b class="gold">2회차는 50세까지</b>, 연애와 결혼, 판이 바뀌는 큰 사건이 처음부터 열려 있어요.</div>
    <div class="small" style="margin-top:6px">${rw.rescued ? `<b class="gold">구원의 손길</b> · C등급이지만 B등급 보상으로 올려 드려요.<br>` : ""}2회차에 들고 가는 것: ${r5Text(S.forkBack, g)}</div>
    ${g !== "S" && S.forkBack?.reward !== "trait" ? (S.gradeUp ? `<div class="tiny gold" style="margin-top:6px">S등급 크기로 바꿨어요(종잣돈 ${won(RD.RD.pick.S.cash)} · 능력치 셋 +${RD.RD.pick.S.stat3})</div>` : BMX.bmOn() && (BMX.shopOn() || BMX.qaOn()) ? `<button class="btn" style="width:100%;margin-top:8px" data-bmgrade>고른 보상을 S등급 크기로 받기 (종잣돈 ${won(RD.RD.pick.S.cash)} · 능력치 셋 +${RD.RD.pick.S.stat3}) · ${BMX.priceText("gradeUp")}${BMX.qaOn() ? "" : " · 준비 중"}</button>` : "") : ""}</div>`;
}
 
function gradeCard3() {
  const g = S.gradeUp ? "S" : S.grade, rk = S.rk, rw = RD.pickOf(S.grade), col = { S: "var(--gold)", A: "var(--blue)", B: "var(--green)", C: "var(--muted)" }[g];
  const bar = (k) => { const tp = rk.top?.[k] ?? 50; return `<div class="ob-rk"><span>${esc(RD.AXIS_N[k] || k)}</span><div class="meter"><i style="width:${Math.max(4, 100 - tp)}%;background:${col}"></i></div><b>상위 ${tp}%</b></div>`; };
  return `<div class="card"><b>3년 결산</b><div class="small" style="margin-top:6px">기준 인생 100개 중 <b class="gold">상위 ${rk.top?.tot ?? "-"}%</b></div>${["cap", "nw", "ppl"].map(bar).join("")}
    <div class="row" style="margin-top:8px"><div style="font-size:40px;font-weight:900;line-height:1;color:${col}">${g}</div><div class="grow tiny muted" style="margin-left:12px">S 상위 5% · A 30% · B 60% · C 나머지(B 보상)</div></div>
    <div class="small" style="margin-top:8px">스물일곱으로 돌아갑니다. <b class="gold">2회차는 50세까지</b>, 연애와 결혼, 판이 바뀌는 큰 사건이 처음부터 열려 있어요.</div>
    <div class="small" style="margin-top:6px">${rw.rescued ? `<b class="gold">구원의 손길</b> · C등급이지만 B등급 보상으로 올려 드려요.<br>` : ""}2회차에 들고 가는 것: ${r5Text(S.forkBack, g)}</div>
    ${g !== "S" && S.forkBack?.reward !== "trait" ? (S.gradeUp ? `<div class="tiny gold" style="margin-top:6px">S등급 크기로 바꿨어요(종잣돈 ${won(RD.RD.pick.S.cash)} · 능력치 셋 +${RD.RD.pick.S.stat3})</div>` : BMX.bmOn() && (BMX.shopOn() || BMX.qaOn()) ? `<button class="btn" style="width:100%;margin-top:8px" data-bmgrade>고른 보상을 S등급 크기로 받기 (종잣돈 ${won(RD.RD.pick.S.cash)} · 능력치 셋 +${RD.RD.pick.S.stat3}) · ${BMX.priceText("gradeUp")}${BMX.qaOn() ? "" : " · 준비 중"}</button>` : "") : ""}</div>`;
}
 
 
 
 
function finMainEnd() {
  const ends = S.ngGot?.ends || [], ord = FIN.endOrder();
  return ord.find((k) => ends.includes(k)) || (S.over === "bankrupt" ? "bankrupt" : S.over === "burnout" ? "burnout" : S.fireAt ? "fire" : "agefail");
}
function finRecord(m, f) {
  const jobs = endJobs(), playable = D.openList();  
  m.playedJobs = [...new Set([...(m.playedJobs || []), ...jobs])];
  const mainEnd = finMainEnd(), jobEnds = REG.endsOf(S), run = S.ng?.n || 1;
  let hid = 0; try { hid = HU.hidNames(S).length + H2U.names(S).length; } catch (e) {}
  let g45 = 0; try { g45 = (E.G45?.endsOf?.(S) || []).length; } catch (e) {}
  const runs = m.runs || [], prev = runs.length >= 2 ? runs[runs.length - 2] : null;
  const a = TT.award({ S, n: run, ends: S.ngGot?.ends || [], mainEnd, jobs, jobEnds, seenEnds: new Set(m.endings || []), goodEndsOf: (j) => REG.ENDS.filter((e) => e.job === j && e.kind !== "bad").map((e) => e.key), played: new Set(m.playedJobs), playable, allEnds: endShow(m).length, endCount: (m.endings || []).length, hid, nw: f.nw, hallRank: S.hallRank || 0, hallN: (m.hall || []).length, album: (m.album || []).length, prevRun: prev, g45, full: BIG.isFull(S) });
  const last = TT.record(m, a, run);
  const fit = (j) => (D.SIDEJOBS[j].fit || []).reduce((x, k) => x + (S.st?.[k] || 0), 0);  
  const untried = playable.filter((j) => !m.playedJobs.includes(j)).sort((x, y) => fit(y) - fit(x)).slice(0, 3);
  S.finT = { mainEnd, ttl: { got: last.got, fresh: last.fresh, feats: last.feats, mainMod: last.mainMod, mainNoun: last.mainNoun, mainFeat: last.mainFeat }, untried, allDone: !untried.length };
}
function finCtx() {
  const f = E.fireInfo(S), m = meta(), run = S.ng?.n || 1, T = S.finT || {};
  const e = (GEN_FIN().ends || []).find((x) => x.k === T.mainEnd);
  const kindW = S.fireAt ? `${S.fireAt}세 파이어` : S.over === "bankrupt" ? "개인회생" : S.over === "burnout" ? "번아웃" : `${RD.endAgeOf ? RD.endAgeOf(S) : E.ageNow(S)}세 결산`;
  return {
    S, E, D, REG, CG, cgFor, ALIAS: CG_ALIAS, esc, fi: f, wonS, meta, setMeta, cutList, cutSrc, END_JOB, jobs: endJobs(), jobEnds: REG.endsOf(S),
    bgUrl, cineBg: (k) => bgUrl(CINE_BG[k]), fx: (k) => FX.play(k), mainEnd: T.mainEnd,
    bigSub: `${kindW} · ${S.me.name}의 ${E.nthLife(run)} 인생`, epi: (() => { try { return epilogue(); } catch (x) { return []; } })(),
    albumRun: (m.album || []).filter((a) => a.run === run && a.name === S.me.name).length,
    ttl: T.ttl || null, ttlText: TT.text(m.titles?.eq), loggedIn: !!ST.isServer?.(), who: ST.who()?.nick || "",
    untried: (T.untried || []).map((j) => ({ n: D.SIDEJOBS[j].n, line: D.SIDEJOBS[j].line || "", img: cgFor(CG[`full_${j}`])[0] ? `img/cg/${cgFor(CG[`full_${j}`])[0]}` : bgUrl("street") })),
    pts: S.ngGot?.pts || 0, nextN: ngNext(m),
  };
}
const GEN_FIN = () => GDATA.FINALE || {};
let FIN_ON = false;  
function finPlay(short) {
  FIN_ON = true; closeWin?.();
  const c = finCtx(), m0 = meta();
  const onlyT = !short && !!S.forkBack;  
  FIN.play(c, {
    short, only: onlyT,
    onSnap: (snap) => { if (short) return; const m = meta(); snap.rid = S.seed; m.fins = [snap, ...(m.fins || []).filter((x) => !x.rid || x.rid !== snap.rid)].slice(0, 5); setMeta(m); },  
    onDone: () => { FIN_ON = false; if (short) S.finR1 = 1; else S.finDone = 1; save(); render(); },
    onGo: (k) => {
      FIN_ON = false; S.finDone = 1; save();
      if (k === "again") { closeWin(); ST.flush(); S = null; startWizard(SLOT); } else if (k === "slots") { ST.flush(); S = null; renderTitle(); } else render();
    },
  });
}
function titleDexWin() {
  const c = { meta, setMeta, esc, D, loggedIn: !!ST.isServer?.(), who: ST.who()?.nick || "" };
  openWin(`<h2>칭호 도감 <button class="x" data-close>✕</button></h2>${FIN.dexHtml(c)}`, (w) => FIN.dexBind(c, w, titleDexWin));
}
function finReplayWin() {
  const L = meta().fins || [];
  openWin(`<h2>피날레 다시 보기 <button class="x" data-close>✕</button></h2><div class="small muted">최근 인생 다섯 개까지 남아요.</div>${L.map((x, i) => `<button class="card" style="display:block;width:100%;text-align:left;margin-top:8px" data-fin="${i}"><b>${esc(x.big?.name || "")}</b><div class="tiny muted">${esc(x.name || "")} · ${x.run}회차 · ${esc(x.big?.sub || "")}</div></button>`).join("")}`,
    (w) => w.querySelectorAll("[data-fin]").forEach((b) => (b.onclick = () => { const x = L[+b.dataset.fin]; closeWin(); FIN.play({ S: { me: { name: x.name }, ng: { n: x.run } }, esc, fx: (k) => FX.play(k) }, { snap: x }); })));
}
function renderEnding() {
  const f = E.fireInfo(S), m = meta();
  const age = E.ageNow(S);
  const kind = S.over ? "over" : S.ended;
  if (!S.recorded) {
    FX.play(S.over ? "bad" : "win");
    m.runs = m.runs || []; m.runs.push({ n: S.ng?.n || 1, age, kind, over: S.over || null, nw: Math.round(f.nw), t: Date.now(), fireAt: S.fireAt || null, wv: WV.tookList(S) });  
    if (S.fireAt && (!m.best || S.fireAt < m.best)) m.best = S.fireAt;
    ngEndRecord(m, f);
    if (S.forkBack) m.r5 = { ...S.forkBack, grade: S.gradeUp ? "S" : S.grade };  
    if (S.grade) m.r1Grade = S.gradeUp ? "S" : S.grade;  
    m.hidPast = [...(m.hidPast || []), { ...H2U.runRec(S), wv: WV.tookList(S) }].slice(-5);  
    { const cb = INS.cbEndRec(S, m.igCb); if (cb) m.igCb = cb; }
    { const P = REG.get("webnovel"), cb = P?.cbEndRec ? P.cbEndRec(S, m.wnCb) : null; if (cb) m.wnCb = cb; }  
    { const cb = TRE.cbEndRec(S, m.trCb); if (cb) m.trCb = cb; }  
    { const cb = VBE.cbEndRec(S, m.vbCb); if (cb) m.vbCb = cb; }  
    { const P = REG.get("petsit"), sp = P?.spEndRec ? P.spEndRec(S) : null; if (sp) m.psSp = sp; }  
    try { const L = R34.ledEnd(S, m.led); if (L) m.led = L; const dy = R34.diaryEnd(S, m.invDy); if (dy) m.invDy = dy; const ag = AG.endRec(S, m.agn); if (ag) m.agn = ag;   } catch (e) { console.warn(e); }  
    if (CS.ptEndRec) { const pt = CS.ptEndRec(S); if (pt) m.csPt = pt; }  
    if (UND.jobs().length) m.und = UND.endRec(S);  
    if (S.f3?.back) m.f3b = S.f3.back;  
    UNDU.bestUpdate(m, S);  
    m.wvGone = [...new Set([...(m.wvGone || []), ...WV.goneOut(S)])];  
    const rec = { name: S.me.name, nw: Math.round(f.nw), fireAt: S.fireAt || null, fireM: S.fireAtM || (S.fireAt ? S.fireAt * 12 : null), age, path: S.sj.active.map((k) => D.SIDEJOBS[k].n).join("·") || "회사원", full: BIG.isFull(S), t: Date.now(), kind, hid: [...HU.hidNames(S), ...H2U.names(S)] };
     
    if (S.over !== "bankrupt") { m.hall = (m.hall || []).concat(rec).sort((a, b) => b.nw - a.nw).slice(0, 10); S.hallRank = m.hall.indexOf(rec) + 1; if (rec.fireAt) { m.hallFire = (m.hallFire || []).concat(rec).sort(fireSort).slice(0, 10); S.hallFireRank = m.hallFire.indexOf(rec) + 1; } if (!NOSAVE) ST.hallSubmit(rec); }
    else S.hallRank = 0;
    try { finRecord(m, f); } catch (e) { console.warn(e); }  
    setMeta(m); S.recorded = true; save();
  }
  if (S.recorded && !S.finT && !S.finDone) S.finDone = 1;  
  if (!S.finDone && !FIN_ON) return finPlay();  
  const title = kind === "fire" ? `${age}세 파이어` : kind === "age" ? (S.grade ? `${RD.endAgeOf(S)}세 결산 · ${S.grade}등급` : S.fireAt ? `${S.fireAt}세 파이어 · ${RD.endAgeOf(S)}세 결산` : `${RD.endAgeOf(S)}세 결산 · ${(() => { try { return E.G45?.endTitle?.(S) || ""; } catch (e) { return ""; } })() || "파이어 실패"}`) : kind === "over" && S.over === "bankrupt" ? "개인회생" : "번아웃";  
  const g45C = (() => { try { return E.G45?.endCard?.(S) || null; } catch (e) { return null; } })();  
  $app.innerHTML = `<div class="ending"><div class="px gold">THE END · ${esc(S.me.name)}의 ${esc(E.nthLife(S.ng?.n || 1))} 인생</div><div class="big">${esc(title)}</div>
    <div class="card"><div class="kv tjx-endkv"><div><div class="k">순자산</div><div class="v gold">${won(f.nw)}</div></div>${endJobs().map((j) => `<div><div class="k">${esc(END_JOB[j].n)}</div><div class="v">${esc(END_JOB[j].kv())}</div></div>`).join("") || `<div><div class="k">투잡</div><div class="v">회사만 다님</div></div>`}<div><div class="k">인연</div><div class="v">${Object.keys(S.rel).length}명</div></div></div></div>
    ${endCutCard()}${SGU.endCard(S)}${g45C ? `<div class="card"><h3>마지막 5년 목표 · ${esc(g45C.n)} <small class="${g45C.hit ? "good" : "muted"}">${g45C.hit ? "닿았다" : "조금 모자랐다"}</small></h3><div class="small">${esc(g45C.line)}</div><div class="tiny muted" style="margin-top:4px">${g45C.conds.map((x) => `${x.ok ? "✓" : "·"} ${esc(x.t)}`).join("<br>")}</div></div>` : ""}${S.grade ? gradeCard() : ""}${jobEndCard()}${UNDU.endCard(S, ngNext(m))}
    ${(() => { const L = WV.tookList(S); return L.length ? `<div class="card"><h3>이번 판에 간 길</h3><div class="small" style="line-height:1.8">${L.map(esc).join("<br>")}</div></div>` : ""; })()}
    <div class="card"><h3>그 뒤의 이야기</h3><div class="small" style="line-height:1.8">${epilogue().map(esc).join("<br>")}</div></div>
    ${S.hallRank ? hallBox(null, m, `명예의 전당 ${S.hallRank}위 등록!${S.hallFireRank ? ` · 파이어 나이 ${S.hallFireRank}위` : ""}`) : ""}${UNDU.hallCard(m)}
    <div class="card"><h3>기억 포인트 +${S.ngGot?.pts || 0} <small>다음은 ${ngNext(m)}회차 · 모은 포인트 ${ngPoints(m)}</small></h3><div class="small">${(S.ngGot?.got || []).map(([p, why]) => `+${p} ${esc(why)}`).join("<br>")}</div>${S.ngGot?.newEnds?.length ? `<div class="small gold" style="margin-top:6px">새 엔딩을 도감에 올렸어요!</div>` : ""}${ngCollection(m)}<div class="tiny muted" style="margin-top:6px">지금까지 ${(m.runs || []).length}판 · 최고 파이어 ${m.best ? m.best + "세" : "아직 없음"}</div></div>
    <button class="btn gold" style="padding:14px" data-again>이 칸에서 ${ngNext(m)}회차 인생</button><button class="btn" style="padding:12px" data-slots>저장 칸으로</button></div>`;
  hallTabs($app);
  $app.querySelector("[data-again]").onclick = () => { closeWin(); S = null; startWizard(SLOT); };
  $app.querySelector("[data-slots]").onclick = () => { ST.flush(); S = null; renderTitle(); };
}
 
const endCutName = () => { const a = Math.floor((S.startAge ?? 27) + S.t / 12), n = ["", "하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"][a % 10]; return a >= 50 ? "쉰 살의 우리" : a >= 30 ? `${a >= 40 ? "마흔" : "서른"}${a % 10 ? n.replace("하나", "한").replace("둘", "두").replace("셋", "세").replace("넷", "네") : ""} 살의 우리` : "우리"; };  
function endCutCard() {
  const id = S.fam?.spouse; if (S.over || !id || !E.CHAR[id] || !cutList(id).includes("end50")) return "";
  let c = null; try { c = cutNorm(typeof LVX.endCut === "function" ? LVX.endCut(S) : null, id); } catch (e) {}  
  cutMark(id, "end50");
  const yrs = S.fam.marriedT != null ? Math.max(1, Math.round((S.t - S.fam.marriedT) / 12)) : 0;
  return `<div class="card a6lv-end"><div class="a6lv-endi"><img src="${(c && c.k === "end50" && c.src) || cutSrc(id, "end50")}" alt="" onerror="this.closest('.a6lv-end')?.remove()"></div><div class="a6lv-endc"><b>${esc((c && c.k === "end50" && c.title) || endCutName())}</b><span>${esc(E.CHAR[id].name)}${yrs ? ` · 함께한 지 ${yrs}년` : ""}</span>${c && c.k === "end50" && c.line ? `<p>${esc(c.line)}</p>` : ""}</div></div>`;
}
 
function jobEndCard() {
  const es = REG.endsOf(S); if (!es.length) return "";
  return `<div class="card"><h3>투잡 엔딩 <small>${es.length}개</small></h3><div class="chips">${es.map((e) => `<span class="chip ${e.kind === "bad" ? "" : "on"}">${esc(D.SIDEJOBS[e.job].n)} · ${esc(e.title)}${e.kind === "bad" ? " (쓴맛)" : ""}</span>`).join("")}</div></div>`;
}
 
function endJobs() {
  const a = (S.sj.active || []).filter((k) => END_JOB[k]), rp = S.sj.rp || {};
  for (const j of Object.keys(rp)) if (rp[j].t0 !== undefined && END_JOB[j] && !a.includes(j)) a.push(j);
  if (!a.includes("pr") && (S.pr.rooms.length || S.pr.sold)) a.push("pr");  
  if (!a.includes("cs") && S.cs.passes > 0) a.push("cs");
  return a;
}
const endOn = (j) => (S.sj.active || []).includes(j);
 
const endKid = (a, b) => ((S.fam?.kids || []).length ? a : b);  
const END_JOB = {
  pr: { n: "파티룸", kv: () => `${S.pr.rooms.length}곳 · Lv${S.pr.lv}`,
    epi: () => (S.pr.rooms.length ? `파티룸 ${S.pr.rooms.length}곳은 ${S.pr.sys.manager ? "매니저가 맡아 지금도 돌아간다" : "하나씩 양도하고 마지막 한 곳만 남겼다"}.` : "파티룸은 모두 정리했다. 지금도 빈 상가를 보면 평수부터 센다."),
    fin: () => (S.pr.rooms.length ? `70세, ${endKid("손주", "조카네")} 돌잔치를 내가 만든 파티룸에서 했다.` : `70세, ${endKid("손주", "조카네")} 돌잔치 장소를 고르다가 예약 화면 사진부터 꼼꼼히 봤다.`) },
  cs: { n: "컨설팅", kv: () => `Lv${S.cs.lv} · 합격\u00A0${S.cs.passes}`,
    epi: () => (S.moments?.cs_end_mentor !== undefined ? null : S.cs.lv >= 3 ? `취업컨설팅으로 ${S.cs.passes}명이 합격했다. 가끔 "선생님 덕분에" 하는 연락이 온다.` : S.cs.passes > 0 ? `취업컨설팅은 ${S.cs.passes}명을 합격시키고 접었다. 그 사람들 이름은 아직 기억한다.` : "취업컨설팅은 오래 못 갔다. 그래도 자소서 보는 눈은 남았다."),
    fin: () => "70세, 예전 수강생이 임원이 됐다며 밥을 샀다." },
  insta: { n: "인별그램", kv: () => `팔로워 ${Math.round(S.ins?.f || 0).toLocaleString()}`,
    epi: () => (endOn("insta") ? `인별그램 계정은 팔로워 ${Math.round(S.ins?.f || 0).toLocaleString()}명으로 남았다. 요즘은 올리고 싶은 날에만 올린다.` : "인별그램 계정은 비공개로 돌렸다. 가끔 예전 게시물에 '저장' 알림이 뜬다."),
    fin: () => `70세, ${endKid("손주", "조카")}가 내 옛 계정을 찾아냈다. 한참 넘겨 보더니 팔로우를 눌렀다.` },
  airbnb: { n: "에어씨앤씨", kv: () => `숙소 ${(S.ab?.units || []).length}채`,
    epi: () => ((S.ab?.units || []).length ? `숙소 ${S.ab.units.length}채에는 지금도 후기가 달린다. 답글은 여전히 내가 쓴다.` : "숙소는 모두 정리했다. 여행을 가면 아직도 침구 상태부터 본다."),
    fin: () => "70세, 첫 숙소에 묵었던 손님이 가족을 데리고 다시 왔다." },
  ucafe: { n: "무인카페", kv: () => `매장 ${(S.uc?.stores || []).length}곳`,
    epi: () => ((S.uc?.stores || []).length ? `무인카페 ${S.uc.stores.length}곳은 지금도 새벽에 불이 켜져 있다. 원두는 여전히 내가 고른다.` : "무인카페는 넘겼다. 남의 카페에 가도 얼음통부터 들여다본다."),
    fin: () => "70세, 아침마다 내 카페의 첫 손님은 나다." },
  tarot: { n: "타로", kv: () => `Lv${S.tarot?.lv || 0} · 평판\u00A0${Math.round(S.tarot?.rep || 0)}`,
    epi: () => (endOn("tarot") ? "타로 상담은 지금도 한 달에 몇 번 받는다. 카드를 읽는 시간보다 들어 주는 시간이 길어졌다." : "타로 덱은 서랍에 넣었다. 친구들 연말 모임 때만 꺼낸다."),
    fin: () => `70세, ${endKid("손주", "조카")}가 카드를 뽑아 달라고 했다. 좋은 카드만 나왔다고 말해 줬다.` },
  webnovel: { n: "웹소설", kv: () => `완결 ${S.webnovel?.done || 0}편`,
    epi: () => ((S.webnovel?.done || 0) > 0 ? `웹소설은 ${S.webnovel.done}편을 완결했다. 지금도 새벽에 댓글 알림이 온다.` : "웹소설은 완결을 내지 못했다. 그 원고 폴더는 아직 지우지 않았다."),
    fin: () => `70세, 서점에서 내 필명이 적힌 책을 ${endKid("손주", "조카")}가 먼저 찾아냈다.` },
  tutoring: { n: "화상과외", kv: () => `Lv${S.tutoring?.lv || 0} · 학생\u00A0${(S.tutoring?.studs || []).length}`,
    epi: () => (endOn("tutoring") ? "화상과외는 한 반만 남겼다. 수능 날 아침이면 옛 학생들 연락이 온다." : "화상과외는 그만뒀다. 수능 날 아침이면 아직도 일찍 눈이 떠진다."),
    fin: () => "70세, 첫 학생이 자기 아이 과외를 부탁해 왔다." },
  petsit: { n: "방문 펫시팅", kv: () => (S.petsit?.g?.staff ? `돌봄 회사 · 직원 ${S.petsit.staff || 0}명` : `단골 ${(S.petsit?.homes || []).filter((h) => h.trust >= 70).length}가구`), epi: () => (endOn("petsit") ? "펫시팅은 지금도 명절마다 바쁘다. 보고서에는 여전히 본 것만 쓴다." : "펫시팅은 그만뒀다. 남의 집 현관 앞에 서면 아직도 발소리부터 죽인다."), fin: () => "70세, 첫 단골 집 고양이의 손주 고양이가 내 무릎에서 잔다." },  
  carwash: { n: "출장 세차", kv: () => (S.carwash?.g?.site && S.carwash.g.bid && S.carwash.g.crew && S.carwash.g.ins ? `세차 회사 · 거점 ${(S.carwash?.bases || []).length}곳` : `거점 ${(S.carwash?.bases || []).length}곳 · 정기 ${(S.carwash?.bases || []).reduce((a, b) => a + (b.cust || 0), 0)}명`), epi: () => (endOn("carwash") ? "출장 세차는 지금도 토요일 6시 반에 시작한다. 작업 전 사진은 여전히 네 면이다." : "출장 세차는 그만뒀다. 남의 차를 보면 아직도 타월 자국부터 보인다."), fin: () => `70세, 내 차는 ${endKid("손주", "조카")}가 닦는다. 휠은 맨 마지막에 닦으라고 일러 줬다.` },  
  buying: { n: "해외 구매대행", kv: () => ((S.buying?.mode || 1) >= 4 ? `수입 유통사 · 거래처 ${S.buying.dl || 0}곳` : `${["", "소개형", "주문 대행형", "직접 매입형"][S.buying?.mode || 1]} · 누적 ${S.buying?.done || 0}건`), epi: () => (endOn("buying") ? "구매대행은 지금도 밤 11시에 주문을 넣는다. 통관 번호는 여전히 이름과 하나씩 맞춰 본다." : "구매대행은 접었다. 해외 상점의 반품 조건은 아직도 원문으로 읽는다."), fin: () => "70세, 첫 손님이 손주에게 줄 만년필을 찾아 달라고 연락했다." },
  chicken: { n: "치킨집", kv: () => `매장 ${(S.chicken?.stores || []).length}곳`,
    epi: () => ((S.chicken?.stores || []).length ? `치킨집 ${S.chicken.stores.length}곳은 지금도 금요일 밤이 제일 바쁘다. 튀김기 앞에는 이제 점장이 선다.` : "치킨집은 넘겼다. 지금도 치킨을 시키면 기름 색부터 본다."),
    fin: () => `70세, ${endKid("손주", "조카네 아이")} 생일상에는 내 가게 치킨이 올라갔다.` },
  club: { n: "취미 모임", kv: () => `Lv${S.club?.lv || 0} · 회원\u00A0${S.club?.members || 0}명`,  
    epi: () => (endOn("club") ? "취미 모임은 지금도 한 달에 한 번 모인다. 첫 모임 사진은 아직 단톡방 맨 위에 있다." : "취미 모임은 다른 사람에게 넘겼다. 그래도 그 단톡방은 나가지 않았다."),
    fin: () => `70세, 첫 모임 사람들과 같은 자리에서 또 만났다. 이번엔 다들 ${endKid("손주", "조카")} 사진부터 꺼냈다.` },
  vibe: { n: "바이브코딩", kv: () => { const L = S.vibe?.appLog || []; return `Lv${S.vibe?.lv || 0} · 납품 ${S.vibe?.delivered || 0}${L.length ? ` · 낸 앱 ${L.length}개 · 대박 ${L.filter((x) => x.vd === "hit").length}개` : ""}`; },  
    epi: () => (endOn("vibe") && (S.vibe?.delivered || 0) > 0 ? `바이브코딩으로 만든 앱 ${S.vibe.delivered}개는 지금도 어딘가에서 돌아간다. 가끔 고쳐 달라는 연락이 온다.` : "바이브코딩 외주는 접었다. 그래도 불편한 게 보이면 직접 만들어 쓴다."),
    fin: () => `70세, ${endKid("손주", "조카네 아이")} 숙제 앱을 하루 만에 만들어 줬다.` },
  pioneer: { n: "취미 개척", kv: () => { const T = S.pioneer || {}; return `${T.g ? `${T.g}단계 · ` : ""}${P5.sx(S, "수강생")}\u00A0${Math.floor(T.studs || 0).toLocaleString()}명`; },  
    epi: () => P5.sx(S, endOn("pioneer") ? "내가 처음 연 취미 모임은 지금도 열린다. 처음 온 사람의 첫 시간은 여전히 내가 맡는다." : "취미 모임은 다음 사람에게 맡겼다. 공지 글 맨 아래에는 내가 쓴 첫 줄이 아직 남아 있다."),
    fin: () => `70세, ${endKid("손주", "조카네 아이")}${P5.sx(S, "에게 그 취미의 첫 시간을 가르쳤다. 준비물은 예전 그대로였다.")}` },
};
function epilogue() {
  const L = [], sp = S.fam.spouse && E.CHAR[S.fam.spouse], jobs = endJobs(), ended = new Set(REG.endsOf(S).map((e) => e.job));
  if (S.ended === "fire") L.push(S.co.quit || S.co.fired ? `${E.ageNow(S)}세 봄, 파이어를 선언했다. 출근은 진작 그만뒀지만, 이제는 돈 걱정도 그만둔다.` : `${E.ageNow(S)}세 봄, 마지막 출근을 했다. 아니, 처음으로 출근하지 않는 아침이 왔다.`);  
  if (S.over === "bankrupt") L.push(`법원 서류를 정리하며 생각했다. ${jobs.some((j) => ["pr", "airbnb", "ucafe", "chicken"].includes(j)) ? "입지가" : "운이"} 아니라 욕심이 문제였다.`);
  if (S.over === "burnout") L.push("몸이 먼저 멈췄다. 다음 인생에서는 쉬는 것도 일정에 넣기로 했다.");
  if (sp) L.push(`${jo(sp.name, "과", "와")}는 ${Math.floor((S.t - S.fam.marriedT) / 12) >= 1 ? `${Math.floor((S.t - S.fam.marriedT) / 12)}년을 함께했다` : "결혼한 지 아직 한 해가 안 됐다"}. ${S.fam.happy >= 60 ? "주말 아침 커피는 여전히 둘이 마신다." : "대화가 줄었지만, 아직 같은 집에 산다."}`);
  else L.push(S.fam.marriedT != null ? "결혼은 한 번 했고, 한 번 끝났다. 대신 오래 볼 친구들이 생겼다." : "결혼은 하지 않았다. 대신 오래 볼 친구들이 생겼다.");  
  for (const l of E.KD.endLines(S)) L.push(l);  
  for (const j of jobs) { if (ended.has(j)) continue; const t = END_JOB[j].epi(); if (t) L.push(t); }  
  for (const e of REG.endsOf(S)) L.push(e.epi || `${D.SIDEJOBS[e.job].n}: ${e.title}`);  
  L.push(...H2U.epi(S));  
  try { L.push(...E.HL.epis(S)); } catch (e) { console.warn(e); }  
  try { L.push(...E.PL.epis(S)); } catch (e) { console.warn(e); }  
  const held = { pr: () => S.pr.rooms.length, airbnb: () => (S.ab?.units || []).length, ucafe: () => (S.uc?.stores || []).length, chicken: () => (S.chicken?.stores || []).length };  
  const now = jobs.filter((j) => endOn(j) && (!held[j] || held[j]() > 0));
  if (now.length >= 2) L.push(`퇴근 후에 시작한 ${jo(D.SIDEJOBS[now[0]].n, "과", "와")} ${D.SIDEJOBS[now[1]].n}. 둘 다 끝까지 내 이름으로 남았다.`);
  L.push(S.ended === "fire" ? (jobs[0] ? END_JOB[jobs[0]].fin() : "70세, 처음으로 평일 낮에 영화를 봤다. 옛 회사 사람들에게는 자랑하지 않았다.") : S.over === "bankrupt" ? "60세, 후배가 투잡을 묻자 말했다. \"퇴근 후 두 시간은 좋아. 빚만 무리해서 지지 마.\"" : S.over === "burnout" ? "60세, 후배가 투잡을 묻자 말했다. \"퇴근 후 두 시간도 좋지만, 잠부터 자.\"" : S.over ? "60세, 후배가 투잡을 묻자 말했다. \"퇴근 후 두 시간은, 월급이 있을 때 시작해.\"" : S.co.quit || S.co.fired ? "60세, 은퇴식은 없었다. 찾아온 후배에게 말했다. \"퇴근 후 두 시간이 인생을 바꿔.\"" : "60세, 은퇴식에서 후배에게 말했다. \"퇴근 후 두 시간이 인생을 바꿔.\"");  
  return L;
}

 
 
 
function obTest(n) {
  const h = location.hash; SLOT = 1;
  S = E.newGame({ quest: true, seed: "obtest", gender: /-f(?=-|$)/.test(h) ? "F" : "M", name: "시험", company: (h.match(/-cot_(big|fin|mid|public|startup)/) || [])[1] || "big" });
  S.me.avatar = AVATARS(S.me.gender)[0] || null; ui.page = "home";
  if (n <= 0) { if (/-noq/.test(h)) S.storyQ = []; save(true); render(); return obIntro(); }
  S.storyQ = []; S.obTour = 1; S.flags.sasuFirst = 0;
  const drain = (keep) => { let k = 0; while ((S.pending || S.sceneQ.length) && k++ < 80) { if (!S.pending) E.nextQueuedScene(S); if (!S.pending) break; if (keep && ["sj_pick", "sj_obx"].includes(S.pending.onChoose)) return; E.choose(S, 0); } };
  for (let m = 0; m < n; m++) {
    for (let g = 0; g < 3; g++) for (const k of ["carwash", "petsit"]) for (const id of ["sj_interview", "sj_visit", "sj_report"]) if (!E.canAct(S, id, k)) { E.act(S, id, k); drain(); }
    while (S.ap > 0 && !E.canAct(S, "work_hard")) { E.act(S, "work_hard"); drain(); }
    E.endMonth(S); const last = m === n - 1; drain(last);
    if (!last) { S.storyQ = []; S.obU = S.t; }
  }
  if (/-noq/.test(h)) S.storyQ = [];
  save(true); render(); if (S.pending) showScene();
}
function autoTest(n) {
  S = E.newGame({ seed: "auto", gender: /-male/.test(location.hash) ? "M" : "F"  , name: "시험", major: "sw", company: (location.hash.match(/-cot_(big|fin|mid|public|startup)/) || [])[1] || "fin"  , job: "dfin", traits: ["insider", "cfo"], look: randomLook(Math.random, /-male/.test(location.hash) ? "M" : "F") });
  if (location.hash.includes("-life")) S.rdCont = true;  
  S.flags.noProbation = true; SJ.hbJoin(S, "wine"); SJ.hbJoin(S, "book"); S.sj.open = true; SJ.found(S, "pr"); SJ.found(S, "cs"); SJ.found(S, "insta"); SJ.start(S, "pr"); if (location.hash.includes("ucf")) { SJ.found(S, "ucafe"); SJ.start(S, "ucafe"); UC.search(S, E.R(S), "apt"); UC.contract(S, S.uc.listings[0].id, { machine: "buy" }); UC.search(S, E.R(S), "academy"); } if (location.hash.includes("abnb")) { SJ.found(S, "airbnb"); SJ.start(S, "airbnb"); S.st.lang = 55; for (const rk of ["hongdae", "jongno"]) { AB.search(S, E.R(S), rk); const L = S.ab.listings.find((l) => l.rk === rk && l.house && l.owner) || S.ab.listings.find((l) => l.rk === rk); AB.contract(S, L.id, L.house && L.owner ? "legal" : "illegal"); } AB.search(S, E.R(S), "jeju"); } if (location.hash.includes("ins")) { SJ.start(S, "insta"); INS.setNiche(S, "space"); INS.setFace(S, true); S.ins.f = 4200; } else SJ.start(S, "cs"); if (location.hash.includes("grad")) { S.grad = { k: "mba", t0: 0, n: 0, done: false }; } S.cash += 20000;
  if (D.CSDESK_ON && /-stage[1-4]|desktest/.test(location.hash)) { SJ.stop(S, "pr"); S.sj.tipNew = []; }  
  if ((D.CW_STAGE_ON || D.TU_STAGE_ON || D.VB_STAGE_ON || D.WN_STAGE_ON || D.CH_STAGE_ON || D.BY_STAGE_ON || D.BY_COPY_ON || D.PS_STAGE_ON   || D.TR_STAGE_ON   || D.CB_STAGE_ON   || D.PIONEER_ON  ) && /-(cwstg|tustg|vbstg|wnstg|chstg|bystg|bycopy|carwash|tutoring|vibe|webnovel|chicken|buying|petsit|trst\d|club|pioneer)(?=-|$)/i.test(location.hash) && !/-pr(?=-|$)/.test(location.hash)) { SJ.stop(S, "pr"); S.sj.tipNew = []; }  
  for (const P of REG.JOBS) if (new RegExp(`[-_]${P.key}(\\b|$)`).test(location.hash)) { if (S.sj.active.length >= SJ.slots(S)) S.sj.active.pop(); SJ.found(S, P.key); SJ.start(S, P.key); if (UJ[P.key]?.auto) UJ[P.key].auto(jctx()); }  
  if (location.hash.includes("rooms")) for (const dk of ["univ", "under", "office", "hot"]) { S.ap = 99; S.hp = S.hpMax; E.act(S, "pr_search", dk); while (S.pending) E.choose(S, 0); const L = S.pr.listings.find((l) => l.dk === dk && !PR.rentRule(S, l)) || S.pr.listings.find((l) => l.dk === dk); if (L) { const c = Object.keys(D.CONCEPTS).filter((k) => !PR.conceptOk(L, k)).sort((x, y) => (D.DISTRICTS[dk].fit[y] || 0) - (D.DISTRICTS[dk].fit[x] || 0))[0]; PR.contract(S, L.id, { concept: c, interior: 1 }); } S.pr.sys.cleanContract = true; }
  { const pn = /-prone(?=-|$)/.test(location.hash) ? 1 : +((/-prn([2-4])(?=-|$)/.exec(location.hash) || [])[1] || 0), DK4 = ["univ", "office", "hot", "home"]; for (let k = 0; k < 6 * pn && S.pr.rooms.length < pn; k++) { const dk = DK4[S.pr.rooms.length]; S.ap = 99; S.hp = S.hpMax; S.cash = Math.max(S.cash, 12000); E.act(S, "pr_search", dk); while (S.pending) E.choose(S, 0); const L = S.pr.listings.find((l) => l.dk === dk && (S.pr.rooms.length || !PR.rentRule(S, l))); if (L) { const c = Object.keys(D.CONCEPTS).filter((k2) => !PR.conceptOk(L, k2, S)).sort((x, y) => (D.DISTRICTS[dk].fit[y] || 0) - (D.DISTRICTS[dk].fit[x] || 0))[0]; PR.contract(S, L.id, { concept: c, interior: 1 }); } S.pr.listings = []; } }  
   
  const lifeT = location.hash.includes("-life"), holdW = decodeURIComponent((location.hash.match(/-hold_([^-]+)/) || [])[1] || ""); let held = false;
  for (let m = 0; m < n && !S.over && !S.ended && !held; m++) {
    if (lifeT) { S.cash = Math.max(S.cash, 3000); S.hp = Math.max(S.hp, 60); S.mental = Math.max(S.mental, 60); }
    let g = 0;
    while (S.ap > 0 && g++ < 30) {
      const ids = Object.keys(D.ACTIONS).filter((id) => !D.ACTIONS[id].pick && !/_(odd|inv)$/.test(id)   && !E.canAct(S, id, defaultArg(id)));
      if (!ids.length) break;
      const id = ids[(m * 7 + g * 3) % ids.length]; const r = E.act(S, id, defaultArg(id)); while (S.pending) E.choose(S, 0); if (D.CSDESK_ON && S.cs?.dk?.ses && CS.deskBot) CS.deskBot(S, () => ((m * 7 + g * 3) % 10) / 10);  
      const sp = Object.values(S.spot).flat()[g % 5]; if (sp) { E.talkTo(S, sp); while (S.pending) E.choose(S, 0); }
      if (!S.cs.niche) { CS.setNiche(S, "newgrad"); CS.setNick(S, "nick"); }
    }
    E.endMonth(S); while (S.pending || S.sceneQ.length) { if (!S.pending) E.nextQueuedScene(S); if (S.pending) { if (holdW && `${S.pending.title || ""} ${S.pending.tag || ""} ${S.pending.onChoose || ""}`.includes(holdW)) { held = true; break; } E.choose(S, 0); } }
  }
  { const m2 = /-prst([1-4])(?=-|$)/.exec(location.hash); if (m2 && PR.STG_ON) { PR.stageTest(S, +m2[1]); if (/-prul(?=-|$)/.test(location.hash)) { S.pr.stg.sn = +m2[1] - 1; const sc = []; PR.stageTick(S, [], sc); if (sc[0]) E.openScene(S, sc[0]); } } }  
  if (held) { ui.page = "home"; render(); showScene(); return; }
  const h = location.hash; ui.page = ["map", "people", "sj", "hobby", "co", "pr", "cs", "insta", "airbnb", "ucafe", "grad", "family", "me", ...REG.JOBS.map((P) => P.key)].find((k) => h.replace(/-(cs2on|tu2on|cwon|byon|undon)(?=-|$)/gi, "").includes("-" + k)) || "home";  
  if (h.includes("region")) ui.region = "town";
  if (h.includes("coquit")) E.quitCompany(S); if (h.includes("-partyspot") && E.partyOn(S)) { ui.page = "map"; ui.region = "party"; }  
  { const av = h.match(/av=(p[FM]\d+)/); if (av) { S.me.avatar = av[1]; S.me.gender = av[1][1]; } const wh = h.match(/who=(c[0-9]+)/); if (wh) { S.cast.unshift(wh[1]); E.talkTo(S, wh[1]); while (S.pending) E.choose(S, 0); S.rel[wh[1]] = S.rel[wh[1]] || {}; const o = S.rel; S.rel = { [wh[1]]: o[wh[1]], ...o }; } const sp = h.match(/spot=([a-z]+)/); if (sp) ui.lastSpot = sp[1]; }
  if (h.includes("-guide")) { S.flags.noProbation = false; S.sj.active = []; S.flags.coActs = 2; }
  if (h.includes("-wed") || h.includes("-lover")) { const ids = Object.keys(E.CHAR).filter((k) => E.isRomanceable(S, E.CHAR[k])); const id = (h.match(/-sp_(c\d{3})/) || [])[1] || ids[0];   E.ensureRel(S, id); if (h.includes("-wed")) { Object.assign(S.rel[id], { spouse: true, aff: 72 }); S.fam.spouse = id; S.fam.spouseType = "응원형"; S.fam.marriedT = S.t; if (h.includes("kid") && !h.includes("-kid_")) { S.fam.kids.push({ born: S.t - 3, name: "하린" }); E.KD.fix(S); } } else Object.assign(S.rel[id], { lover: true, loverSince: S.t, aff: 66 }); if (h.includes("-aff")) { E.ensureRel(S, ids[2]); Object.assign(S.rel[ids[2]], { affair: true, aff: 64 }); S.fam.affair = { who: ids[2], t: S.t, sus: 42, crisisT: S.t, used: [], asked: false }; } if (h.includes("two")) { E.ensureRel(S, ids[1]); Object.assign(S.rel[ids[1]], { lover: true, loverSince: S.t, aff: 55 }); } S.apMax = E.calcApMax(S); S.ap = S.apMax; }
  render();
  if (/-jf_sit/.test(h) && /-jfj_/.test(h) && E.JF.on()) { const j = /-jfj_([a-z]+)/.exec(h)[1], m = /-jf_sit_([a-z0-9]+)/.exec(h); E.JF.start(S); if (m && S.jf?.[j]) S.jf[j].c = { id: m[1], v: 0, t: S.t, sg: "" }; if (/-jf_late/.test(h) && S.jf?.[j]) { S.age = 45; S.jf[j].t0 = S.t - 170; S.cal = 7; for (const x of (E.JF.txt(j).inv || []).slice(0, 3)) { S.jf[j].f[x.of] = S.t - 60; S.jf[j].p[x.of] = x.g; } } ui.page = j; ui.win = null; render(); }
  else if (/-jf_sit/.test(h) && E.JF.on()) { for (const u of S.ab?.units || []) u.months = Math.max(u.months || 0, 6); E.JF.start(S); { const m = /-jf_sit_([a-z0-9]+)/.exec(h); if (m) S.jf.airbnb.c = { id: m[1], v: 0, t: S.t, sg: "" }; } if (/-jf_late/.test(h)) { S.age = 45; S.ab.t0 = S.t - 170; S.cal = 7; for (const o of ["af_pot", "af_two", "bf_rain"]) { S.jf.airbnb.f[o] = S.t - 60; S.jf.airbnb.p[o] = 1; } }   if (/-jf_sithome/.test(h)) ui.page = "home"; else ui.page = "airbnb"; ui.win = null; render(); }  
  { const m = /-pl_(play|name|wound|back)(?:_([a-z0-9]+))?(?=-|$)/.exec(h); if (m) { const j = (/-(?:plj|wdj)_([a-z]+)/.exec(h) || [])[1]; if (j && E.PLAY) { S.pending = null; S.sceneQ = []; const sc = E.PLAY.demo(S, j, m[1], m[2]); if (sc) { E.openScene(S, sc); render(); showScene(); } } } }  
  { const m = /-q3_(pick|mid|end)(?:_(q\d+))?(?:\.(\d))?/.exec(h); if (m) { S.pending = null; S.sceneQ = []; const sc = E.Q3.demo(S, m[1], m[2], m[3], h.includes("-airbnb") ? "airbnb" : "cs"); if (sc) { E.openScene(S, sc); save(); render(); showScene(); } } }  
  { const m = /-l3_(hire|hl|thawlose|thaw|item2|item|shelf|story|roomold|room|turn|call)(?:_([a-z0-9]+))?(?=-|$)/.exec(h); if (m) { S.pending = null; S.sceneQ = []; const j = /^(hire|hl|thaw)/.test(m[1]) ? "cs" : /^(item|shelf|story)/.test(m[1]) ? "buying" : "petsit", sc = E.L3.demo(S, j, m[1], m[2]); if (sc) { E.openScene(S, sc); render(); showScene(); } } }  
  { const m = /-jf_(first|back|own|team|inv|visit|play|fall|fmid|fback)(?:_([a-z0-9_.]+))?(-miss)?(?=-|$)/.exec(h); if (m && E.JF.on()) { S.pending = null; S.sceneQ = []; const sc = E.JF.demo(S, (/-jfj_([a-z]+)/.exec(h) || [])[1] || "airbnb", m[1], m[2], m[3]); if (sc) { E.openScene(S, sc); render(); showScene(); } } }  
  { const m = /-gu_([a-z]+(?:_[a-z0-9]+)?)(?:\.(\d))?(?:\.(\d))?(?=-|$)/.exec(h), j = h.includes("-carwash") ? "carwash" : h.includes("-airbnb") ? "airbnb" : h.includes("-tarot") ? "tarot" : h.includes("-webnovel") ? "webnovel" : ["insta", "petsit", "ucafe", "club", "pioneer", "chicken", "tutoring", "cs"].find((k) => new RegExp(`-${k}(?=-|$)`).test(h)) || "pr"; if (m) { S.pending = null; S.sceneQ = []; const sc = E.GU.demo(S, j, m[1], +(m[2] || 0), +(m[3] || 0)); if (sc) { E.openScene(S, sc); render(); showScene(); } } }  
  if (h.includes("desktest") && D.CSDESK_ON && CS.deskTest) { CS.deskTest(S); S.ap = Math.max(S.ap, 6); S.mgT = { ...(S.mgT || {}), cs: S.t }; render(); }  
  { const m = D.CSDESK_ON && CS.deskTestStage && h.match(/-stage([1-4])/); if (m) { const sc = CS.deskTestStage(S, +m[1], h.includes("-unlock")); if (sc) { S.pending = sc; render(); showScene(); } else render(); } }  
  { const m = D.CSDESK_ON && CS.adInfo && h.match(/-ad(self|ag|no)(free)?(mk)?(up)?/); if (m && S.cs?.open) { if (m[3]) S.cs.agency = S.cs.agency || "tb"; else if (m[1] === "ag") S.cs.agency = null; if (m[1] === "self") { S.st.mkt = Math.max(S.st.mkt || 0, 75); S.cs.ch.insta.f = Math.max(S.cs.ch.insta.f || 0, 500); } else S.st.mkt = Math.min(S.st.mkt || 0, 30); if (m[1] !== "no") { CS.setPolicy(S, `desk:ad:${m[1]}:${m[4] ? 30 : m[2] ? 50 : 100}`); for (let i = 0; i < (m[4] ? 9 : 3); i++) { S.ap = 0; if (m[2] && S.cs.c2) { S.cs.c2.cases = []; S.cs.c2.wait = []; } E.endMonth(S); let k = 0; while ((S.pending || S.sceneQ?.length) && k++ < 80) { if (!S.pending) E.nextQueuedScene(S); if (S.pending) E.choose(S, 0); } } S.sj.tipNew = []; } ui.page = "cs"; render(); } }  
  if (h.includes("hub")) openHub();
  if (h.includes("-talk")) { const id = S.cast[1]; E.ensureRel(S, id); S.rel[id].stage = 99; S.ap = 5; const res = E.talkTo(S, id); if (res.ok && S.pending) showScene(); }
  if (h.includes("-fork")) { S.ended = "age"; S.grade = RD.gradeOf(Math.round(E.netWorth(S))); if (h.includes("-forkfull")) S.forkSlot = 2; render(); return; }  
  if (h.includes("-unlock")) FK.unlock(fkCtx(), { btn: "시작한다", line: "2회차는 처음부터 전부 열려 있습니다." });  
  if (h.includes("ending")) { S.fireAt = 41; S.cash += 280000; S.ended = h.includes("endfire") ? "fire" : "age"; if (h.includes("solo")) { const keep = (k) => h.includes("-" + k + "-") || h.endsWith("-" + k); S.sj.active = S.sj.active.filter(keep); for (const j of Object.keys(S.sj.rp || {})) if (!keep(j)) delete S.sj.rp[j].t0; if (!keep("pr")) { S.pr.rooms = []; S.pr.sold = 0; } if (!keep("cs")) S.cs.passes = 0; }   if (h.includes("jobend")) { S.moments = S.moments || {}; for (const e of REG.ENDS.filter((x, i) => i % 7 === 0)) S.moments[e.key] = S.t; } render(); }  
  if (h.includes("decor") && S.pr.rooms[0]) { const rm = S.pr.rooms[0]; ui.page = "pr"; ui.prFlow = { step: "decor", id: rm.id, picks: { ...rm.decor, light: 3, seat: 1, zone: 3 } }; render(); }
  if (/-dk(pr|ab)/.test(h)) DK.decoTest(dctx(), h);  
  if (h.includes("quiz")) { S.cs.queue.push({ id: 999, prod: "edit", niche: "newgrad", left: 1, units: 1, price: 7, wait: 0 }); S.ap = 5; quizWin("cs_focus"); }
  { const M = [...location.hash.matchAll(/-place_([a-z]+)_([0-4])/g)]; if (M.length) { for (const m of M) E.PL.demoSet(S, m[1], +m[2]); const L = M[M.length - 1]; if (+L[2] >= 1 && !location.hash.includes("-placeno")) { const sc = E.PL.gradeScene(S, L[1], +L[2]); if (sc) { E.openScene(S, sc); showScene(); } } } }  
  if (location.hash.includes("scene")) { const id = S.cast[0]; E.openScene(S, E.meetScene(S, id)); showScene(); }
  if (location.hash.includes("char")) { const id = Object.keys(S.rel)[0]; if (id) charWin(id); }
  if (location.hash.includes("hbpick")) { doAct("hb_go"); }
  if (location.hash.includes("pttest")) {   if (!S.hb.joined.includes("run")) S.hb.joined.push("run"); S.hb.cnt.run = 25; const id = "c091"; if (!S.cast.includes(id)) S.cast.push(id); E.ensureRel(S, id); S.rel[id].aff = 30; S.rel[id].stage = 99; S.spot.hb_run = [id, ...(S.spot.hb_run || []).filter((x) => x !== id)].slice(0, 3); ui.lastSpot = "desk"; save(); go("hobby"); }
  if (location.hash.includes("stdemo")) { Object.assign(S.st, { write: 162, num: 118, career: 84, talk: 47, lang: 185, mkt: 102, sense: 70, hands: 33, charm: 55, body: 61 }); E.giveBrk(S, "write"); E.giveBrk(S, "lang"); render(); }  
  if (location.hash.includes("stpick")) { S.ap = Math.max(S.ap, 3); doAct("course"); }  
  if (location.hash.includes("cine")) { const id = E.CHARS ? "c002" : "c002"; const ck = (location.hash.match(/cinek=([a-z0-9_]+)/) || [])[1];   E.openScene(S, { kind: "story", title: ck ? "화보 시험 · " + ck : "연인이 됐다", text: "돌아오는 길, 손이 먼저 닿았다. 둘 다 아무 말도 안 했다.", cine: ck || "lover", who: ck ? null : id, choices: [{ t: "계속", eff: {}, text: "" }] }); showScene(); }
  if (location.hash.includes("mgoff")) mgOffer("in_post");
  if (location.hash.includes("broke")) { const lim = E.creditRoom(S); E.addLoan(S, "신용대출", lim, 0.065); S.cash = -300; S.debtLate = 1; S.hist.push({ side: -900 }, { side: -900 }, { side: -900 }); render(); }  
  if (/-be_/.test(location.hash)) setTimeout(() => { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; BIGU.demo(S, location.hash); ui.page = "home"; save(); render(); if (S.sceneQ.length && E.nextQueuedScene(S)) render(); }, 900);
  if (/-lf_/.test(location.hash)) setTimeout(() => { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; LFU.demo(E, S, location.hash); ui.page = /-me(-|$)/.test(location.hash) ? "me" : "home"; save(); render(); if (S.sceneQ.length && E.nextQueuedScene(S)) { render(); showScene(); } }, 900);  
  if (/-bet_/.test(location.hash)) setTimeout(() => { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; BETU.demo(S, location.hash); ui.page = (/pg_([a-z]+)/.exec(location.hash) || [])[1] || "home"; save(); render(); if (S.sceneQ.length && E.nextQueuedScene(S)) render(); }, 900);  
  if (/-yb_/.test(location.hash)) setTimeout(function yb(n) { if (!BET2U.ready() && !(n > 40)) return setTimeout(yb, 400, (n || 0) + 1);   try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.sj.tipNew = []; BET2U.demo(S, location.hash); ui.page = (/pg_([a-z]+)/.exec(location.hash) || [])[1] || "home"; save(); render(); if (S.sceneQ.length && E.nextQueuedScene(S)) render(); }, 900);  
  if (/-l45_/.test(location.hash)) setTimeout(function l4(n) { if (!L45T.ready() && !(n > 40)) return setTimeout(l4, 400, (n || 0) + 1); try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.sj.tipNew = []; const sc = L45T.demo(S, location.hash); ui.page = "home"; save(); render(); if (sc) { E.openScene(S, sc); render(); showScene(); } }, 900);  
  if (/-pgood_/.test(location.hash)) setTimeout(() => { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; BIGU.demoFam(S, location.hash); ui.page = "home"; save(); render(); if (E.nextQueuedScene(S)) render(); }, 900);  
  { const m = /-b4_(dawn|ucp|ask|echo|lj_[a-z]+_[a-z]+)/.exec(location.hash); if (m) setTimeout(() => { S.sj.tipNew = []; try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; const sc = /^lj_/.test(m[1]) ? LJB.demo(S, m[1]) : UCP.demo(S, m[1]); save(); render(); if (sc) { E.openScene(S, sc); showScene(); } }, 900); }  
  if (/-f4(demo|sit|night|way|prom)/.test(location.hash)) setTimeout(() => { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.sj.tipNew = []; if (/-f4form_tu_/.test(location.hash) && !S.sj.active.includes("tutoring")) { S.sj.active = []; SJ.found(S, "tutoring"); SJ.start(S, "tutoring"); }   F4U.demo(S, location.hash); save(); render(); { const m = /-f4form_(tu_[a-z]+)/.exec(location.hash); if (m) { E.act(S, m[1]); render(); } } }, 900);  
  { const pm = location.hash.match(/pg_([a-z]+)/); if (pm) setTimeout(() => { if (D.SIDEJOBS[pm[1]] && !S.sj.active.includes(pm[1])) S.sj.active.push(pm[1]); if (location.hash.includes("oddemo")) { const n = {}; for (const [k, j] of Object.entries(MGJ)) n[j[0]] = k; const A = Object.keys(D.ACTIONS).filter((k) => !E.canAct(S, k, defaultArg(k)) && REG.byAct(k)?.key === pm[1]); ODU.demo(S, pm[1], A.length ? A.slice(0, 3) : [n[pm[1]], n[pm[1]]].filter(Boolean)); } ui.page = pm[1]; render(); }, 400); }
   
  { const ym = location.hash.match(/-yr(\d+)/), st = ym ? { 0: 0, 1: 1, 15: 1.5, 2: 2, 3: 3 }[ym[1]] ?? 1 : location.hash.includes("full") ? 1 : null;
    if (st !== null) { const ann = E.salary(S) * 12, H = S.hist.slice(-12); S.yr0 = { ...(S.yr0 || {}), t: H[0]?.t ?? S.t, nw: Math.round(E.netWorth(S) * 0.8), fire: Math.max(0, E.fireInfo(S).ratio - 0.05), burn: S.burnouts || 0 }; H.forEach((h) => { h.side = Math.round(ann * (st ? st + 0.2 : 0.4) / H.length); h.inv = 60; }); S.fullAsk = 0; S.cash = Math.max(S.cash, E.monthlySpend(S) * (location.hash.includes("poor") ? 1 : 7)); if (location.hash.includes("poor")) S.invest = 0; E.openScene(S, E.yearScene(S, E.R(S))); showScene(); } }
   
  { const gm = location.hash.match(/gc(pick|pack|bag)(?:_([a-z]+))?/); if (gm) setTimeout(() => { GC.ensure(S); const r = E.R(S); S.cash += 20000; if (gm[1] !== "pick") S.gc.offers = [];
    if (gm[1] === "pick") { GC.yearOffer(S, r, { fire: 0.3, fire0: 0.2, ev: { g: "S" }, nw: 2, nw0: 1 }); CU.pickWin(gcx(), continueChain); }
    else if (gm[1] === "pack") { GC.openPack(S, r, { free: true }); CU.pickWin(gcx(), () => bagGo()); }
    else { for (const id of ["pr_beam", "pr_karaoke", "cs_tpl", "m_kid", "m_letter", "perfume", "suit"]) IT_.grant(S, id, "ev", { now: true });   IT_.grant(S, "c_drink", "mg"); IT_.grant(S, "c_drink", "mg"); IT_.grant(S, "c_vac", "gift"); for (const [id, lv] of [["h_shield", 1], ["r_pr", 2], ["c_ap", 1], ["l_fans", 1]]) S.gc.own[id] = lv; S.gc.shards = 3; if (gm[2] === "win") CU.bagWin(gcx()); else bagGo(); }
  }, 700); }
  if (location.hash.includes("hire")) { S.co.hired = S.co.hired || []; S.co.hired.push("c107"); const sc = E.meetScene(S, "c107"); sc.title = "새 사람이 왔다 · 봉다온"; E.openScene(S, sc); showScene(); }
  if (location.hash.includes("sw2")) { const sw = $app.querySelector("[data-sw2]"); if (sw) sw.scrollLeft = 9999; }
  if (h.includes("instatest")) setTimeout(() => IGA.selfTest(igctx()), 300);  
  { const ig = h.match(/igtab_([a-z]+)/); if (ig) setTimeout(() => { S.ap = Math.max(S.ap, 6); if (ig[1] === "inboxplay" || ig[1] === "inboxdone") INS.testInbox(S, E.R(S)); if (h.includes("igdm")) { S.ins.dm = []; for (const k of ["celeb", "fan", "scam", "deal"]) INS.testDm(S, E.R(S), k); } if (h.includes("igedit")) { IGA.openInsta(igctx(), "feed"); document.querySelector("[data-igedit]")?.click(); return; } IGA.openInsta(igctx(), ig[1] === "inboxdone" ? "inboxplay" : ig[1]); if (ig[1] === "inboxdone") { document.querySelectorAll("[data-igpick]").forEach((b, i) => { if (i % 3 === 0) b.click(); }); document.querySelector("[data-igdone]")?.click(); } }, 500); }  
  { const ig = h.match(/ig_post((?:_[a-z]+)*)/); if (ig) { SJ.found(S, "insta"); if (!SJ.isActive(S, "insta")) { if (S.sj.active.length >= SJ.slots(S)) S.sj.active.pop(); SJ.start(S, "insta"); } const w = ig[1].split("_").filter(Boolean), md = w.find((x) => ["feed", "res", "old", "lv", "reel", "me"].includes(x)), ws = w.filter((x) => x !== md); setTimeout(() => IGA.postDemo(igctx(), ws[0], ws[1], md), 500); } }  
  HU.demo({ S, E, showScene, render, save }, h);  
  TXU.demo({ S, getS: () => S, E, showScene, render, go, ui, closeWin }, h);  
  { const m = h.match(/-sl15(open|swap|pick)/); if (m) { const sc = E.SL.demo(S, m[1]); if (sc) { E.openScene(S, sc); render(); showScene(); } } }  
  H2U.demo({ S, E, showScene, render, save, go }, h);  
  if (h.includes("lvtest")) { S.ng = { ...(S.ng || {}), n: 2 }; const tp = (h.match(/lvtest-([a-z]+)/) || [])[1] || "shy", id = S.cast.find((x) => E.CHAR[x] && E.isRomanceable(S, E.CHAR[x]) && !E.CHAR[x].rank && E.confessType(E.CHAR[x]) === tp); if (id) { const x = E.ensureRel(S, id); x.aff = 95; x.stage = 2; S.st.charm = 190; S.ap = 9; const r = E.personAct(S, id, "confess"); if (r.scene) showScene(); } }  
  if (h.includes("abtrap")) { const sc = AB.trapDemo(S, (h.match(/abtrap-([a-z]+)/) || [])[1]); if (sc) { E.openScene(S, sc); showScene(); } }  
  { const m = h.match(/-abtm([0-9])/); if (m) { const sc = ABSU.teamDemo(S, +m[1], E, (rk) => { S.cash += 5000; AB.search(S, E.R(S), rk); const L = S.ab.listings.find((l) => l.rk === rk); if (L) AB.contract(S, L.id, "illegal"); }); render(); if (sc) { E.openScene(S, sc); showScene(); } } }  
  { const m = h.match(/-spbon([01])-([a-z]+)/); if (m) import("./engine/spouse.js").then((SPO) => { const L = S.cast.filter((x) => E.CHAR[x] && E.isRomanceable(S, E.CHAR[x])), id = L.find((x) => SPO.bonusKind(x) === m[2]) || L[0]; E.ensureRel(S, id).spouse = true; S.fam.spouse = id; S.fam.sp = null; E.openScene(S, SPO.bonusScene(S, +m[1])); showScene(); }); }  
  { const m = h.match(/-abst([1-4])/); if (m) { const sc = ABSU.demo(S, +m[1], h.includes("-abul"), (rk) => { S.cash += 5000; AB.search(S, E.R(S), rk); const L = S.ab.listings.find((l) => l.rk === rk); if (L) AB.contract(S, L.id, "illegal"); }); render(); if (sc) { E.openScene(S, sc); showScene(); } } }  
  if (h.includes("-abzdemo")) { const sc = ABZU.demo(S, h.includes("-abzoffer"), (rk) => { S.cash += 5000; AB.search(S, E.R(S), rk); const L = S.ab.listings.find((l) => l.rk === rk); if (L) AB.contract(S, L.id, "illegal"); }); render(); if (sc) { E.openScene(S, sc); showScene(); } }  
  { const m = h.match(/-ucst([1-5])/); if (m) { const sc = UCSU.demo(S, +m[1], h.includes("-ucul"), () => { S.cash += 5000; const ak = ["academy", "newtown", "univ"][S.uc.stores.length % 3]; UC.search(S, E.R(S), ak); const L = S.uc.listings.find((l) => l.ak === ak); if (L) UC.contract(S, L.id, { machine: "rent" }); }); render(); if (sc) { E.openScene(S, sc); showScene(); } } }   if (h.includes("-bz2demo")) { const sc = BZ2U.demo(S, h); render(); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("gradetest")) openWin(`<h2>결산 등급 시험 <button class="x" data-close>✕</button></h2>${(S.grade = (h.match(/gradetest-([SABC])/) || [])[1] || "C", gradeCard())}`);  
  if (h.includes("questtest")) { S.flags.quest = true; S.flags.noProbation = false; delete S.sj.pickT; S.ng = { ...(S.ng || {}), n: 1 }; S.sj.active = []; S.t = Math.max(S.t, 4); const st = (h.match(/questtest-(\d)/) || [])[1] || "3"; S.sj.found = {}; S.sj.int = {}; const ks = Object.keys(D.SIDEJOBS).filter((k) => D.SIDEJOBS[k].play); ks.slice(0, st === "1" ? 3 : 6).forEach((k, i) => { S.sj.int[k] = 20 + i * 13; }); if (st !== "1") SJ.found(S, ks[0]); if (st === "3") { SJ.found(S, ks[1]); SJ.found(S, ks[3]); } ui.page = "home"; render(); if (h.includes("cards")) fitCardsWin(); }  
  if (h.includes("invopen")) { E.openScene(S, E.investOpenScene(S)); showScene(); }  
  { const nk = (h.match(/-csn-([a-z]+)/) || [])[1]; if (nk && D.NICHES[nk] && S.cs.niche) { S.cs.niche = nk; S.cs.niches = [nk]; if (!S.cs.queue.length) S.cs.queue.push({ id: 999, prod: "coach", niche: nk, left: 1, units: 1, price: 12, wait: 0 }); } }  
  if (h.includes("mgdue")) S.mgForce = true;  
  if (h.includes("chrenew") || h.includes("charea")) import("./engine/jobs/chbrand.js").then((BR) => { const C = S.chicken; if (!C?.stores?.length) return; if (h.includes("charea")) { C.ctT = S.t + 2; BR.survey(S, E.R(S)); ui.page = "chicken"; render(); return; } const sc = h.includes("chrenew2") ? BR.renewScene(S, E.R(S)) : BR.renewWarn(S); E.openScene(S, sc); showScene(); });  
  if (h.includes("lovewin")) { S.ng = { ...(S.ng || {}), n: 2 }; const id = S.cast.find((x) => E.CHAR[x] && E.isRomanceable(S, E.CHAR[x]) && !E.CHAR[x].rank && E.CHAR[x].helper?.effect && E.CHAR[x].helper.effect !== "none"); const x = E.ensureRel(S, id); x.aff = 78; if (h.includes("lovewin-lover")) { x.lover = true; x.loverSince = S.t - 11; x.dateT = S.t; x.anv = { t: S.t + 1, n: "1주년" }; } S.ap = 9; charWin(id); }  
  if (h.includes("-igcrew-")) cwDemo(h);
  if (/-lv(some|rival|cool|crisis|gate|temp|ask|story|late|luke)/.test(h)) lvtDemo(h); if (/-xback-(solo|two|ask|wed)/.test(h)) xbDemo(h);
  if (/-lvcut-(c\d+|t[bfmps][ab]\d\d)/.test(h)) lvCutDemo(h); if (/-codemo_[a-z]+/.test(h)) coDemo(h);    
  if (h.includes("hltest")) { const m = h.match(/hltest-(c\d+)-([A-Za-z0-9]+)/) || [], r = m[1] ? E.HL.demo(S, m[1], m[2]) : null;   if (r?.choices) { E.openScene(S, r); showScene(); } else if (r?.visit) { render(); charWin(m[1]); } else { render(); if (r?.note) toast([], r.note); else if (m[1] && E.CHAR[m[1]]) charWin(m[1]); } }
  if (h.includes("reltest")) { const m = h.match(/reltest-([a-z0-9]+)(?:-(c\d+))?/) || []; const r = E.relDemo(S, m[1], m[2], { male: h.includes("-relm") }); if (m[1] === "dashlock" && r) { render(); charWin(r); } else if (r) showScene(); else render(); }  
  { const m = h.match(/-f3_(quiz|letter|trial|rcpt|m3|y30|y40)/); if (m) { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; ui.page = "home"; render(); if (m[1] === "quiz") F3U.quiz(f3Ctx()).then(() => { save(); render(); }); else { E.openScene(S, F3.demo(S, m[1])); showScene(); } } }  
  { const m = h.match(/-prlt_(offer|card|learn[1-5]|ask|again|no)/); if (m && S.pr) { try { closeWin(); } catch (e) {} S.rd = S.rd || 1; S.rdCont = false; S.ng = { ...(S.ng || {}), n: 1 }; if (!SJ.isActive(S, "pr")) S.sj.active.push("pr"); Object.assign(S.pr, { rooms: [], listings: [], sold: 0, lt: null }); S.cash = 1240; S.pending = null; S.sceneQ = []; ui.page = "pr";
    let sc = null; if (m[1] === "offer") sc = PR.liteOffer(S); else if (m[1] === "no") S.pr.lt = { ask: S.t, no: S.t }; else { PR.liteStart(S); const rm = S.pr.rooms[0], n = m[1] === "card" ? 3 : m[1] === "ask" ? 6 : m[1] === "again" ? 12 : +m[1].slice(5); S.sceneQ = []; for (let i = 0; i < n; i++) { rm.ap = 9; const Q = []; PR.month(S, E.R(S), [], Q); S.t++; const x = Q.find((y) => y.onChoose === "pr_lite"); if (i < n - 1 || m[1] === "card") { if (x?.step === "learn") PR.PR_CHOOSE.pr_lite(S, null, 1, null, x); } else sc = x; } S.cash = Math.max(S.cash, 900); }
    save(); render(); if (sc) { E.openScene(S, sc); showScene(); } } }  
  { const m = h.match(/-prmk_([a-z]+)/); if (m && MKT.on() && S.pr) { if (!S.pr.rooms.some((x) => x.status === "open")) { S.pr.rooms = [{ id: "r1", name: "1호점 새벽공방", dk: "univ", concept: "party", interior: 1, size: 20, floor: 2, walk: 3, far: 1, parking: 1, toilet: "in", heating: "개별보일러", ondol: false, hid: { sound: "보통", landlord: "환영", access24: true }, seen: {}, rent: 110, dep: 1000, key: 300, price: 16, rv: 1, buzz: 10, decor: { light: 1, seat: 1, wall: 1 }, self: 0, selfQ: 0, status: "open", rating: 4.6, reviews: 24, complaints: 0, months: 8, ap: 0, promo: 0, invested: 3000, notice: null, last: null, hist: [] }]; PR.fill(S); const R1 = S.pr.rooms[0], N = [], Q = []; R1.pg = { ph: "room", ti: "mood", gu: "ask", t: S.t }; R1.ap = 9; PR.month(S, E.R(S), N, Q); R1.notice = null; } try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; const g = S.pr.mk.ig; if (m[1] !== "ig") { S.pr.mk.ask = 1; if (!g.on) MKT.openIg(S, 0); g.f = Math.max(g.f, 640); } if (m[1] === "board") { ui.page = "pr"; render(); } else { const sc = MKT.testScene(S, m[1]); if (sc) { E.openScene(S, sc); ui.page = "pr"; render(); showScene(); } } } }  
  { const m = h.match(/-qr_([a-z]+)/); if (m && QR.RULES[m[1]]) { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.qr = { ...(S.qr || {}), t: S.t, id: m[1], top: ["work_hard"], did: ["work_hard"] }; ui.page = "home"; render(); QRU.open(qrCtx()).then(() => { save(); render(); }); } }  
  if (h.includes("chattest")) { const sc = LVX.chatDemo(S, h.includes("chattest-lover") ? "lover" : h.includes("chattest-spouse") ? "spouse" : "crush"); if (sc) { E.openScene(S, sc); showScene(); } }  
  { const m = h.match(/-saga_([A-Za-z0-9_]+)/); if (m) { S.ng = { ...(S.ng || {}), n: Math.max(2, S.ng?.n || 1) }; S.rdCont = true; try { closeWin(); } catch (e) {} S.pending = null; S.cash += 40000; const sc = E.SAGA.demo(S, m[1]); S.co.years = Math.max(S.co.years || 0, S.t / 12); if (/^end/.test(m[1])) { const ye = (E.RD?.endAgeOf?.(S) ?? 50) - S.startAge; S.t = ye * 12; S.age = S.startAge + ye; S.ended = "age"; render(); } else if (sc) { E.openScene(S, sc); render(); showScene(); } else { ui.page = S.saga?.job || "sj"; render(); } } }  
   
  { const m = h.match(/-s2_([a-z0-9]+)/); if (m && E.S2G) { const k = ["club", "tarot", "pr", "cs", "airbnb", "ucafe", "petsit", "carwash", "buying", "chicken", "tutoring"].find((j) => new RegExp(`[-_]${j}(?=-|$)`).test(h)) || (S.sj.active || []).find((j) => E.S2G.def(j)); if (k) { S.ng = { ...(S.ng || {}), n: Math.max(2, S.ng?.n || 1) }; S.rdCont = true; try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.cash += 40000; const rm = (h.match(/-run_[a-z]+/) || [""])[0]; const sc = E.S2G.demo(S, k, m[1] + rm.replace("-", "_")); ui.page = k; save(); render(); if (sc) { E.openScene(S, sc); showScene(); } } } }
  { const m = h.match(/-cstree_(fam|dir|doc|itv|move|lab)(_c2)?/); if (m && CS.rpgLive(S)) { const sc = CS.treeTest(S, m[1], !!m[2]); if (sc) { S.pending = sc; showScene(); } else render(); } }  
  if (CSMU.ON && h.includes("-csmt")) { if (h.includes("-csmtdemo")) { CS.MT.demo(S); save(); render(); } CSMU.demoWin(S, h, { openWin, closeWin, save, render, toast, doAct }); }  
  MGPU.demoWhen(h, () => { const m1 = MGPU.demo(S, h); if (m1?.sc) { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; save(); render(); E.openScene(S, m1.sc); showScene(); } });  
  { const c1 = CMG.demo(S, h); if (c1) { S.ng = { ...(S.ng || {}), n: Math.max(2, S.ng?.n || 1) }; S.rdCont = true; try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.cash += 3000; ui.page = "club"; save(); render(); const c2 = CMG.demo(S, h); if (c2?.sc) { E.openScene(S, c2.sc); showScene(); if (c2.i != null) setTimeout(() => document.querySelector(`#modal [data-ch="${c2.i}"]`)?.click(), 900); } } }  
   
  { const g4 = /-goal45/.test(h), cm = h.match(/-c40_(\d+)/); if (g4 || cm) { const yt = cm ? (+cm[1] - 1) * 12 + 3 : 216; S.ng = { ...(S.ng || {}), n: Math.max(2, S.ng?.n || 1) }; S.rdCont = true; S.year += Math.floor(Math.max(0, yt - S.t) / 12); S.t = Math.max(S.t, yt); S.age = S.startAge + S.t / 12; S.co.years = Math.max(S.co.years || 0, S.t / 12); S.cash += 40000;
    if (g4) { try { closeWin(); } catch (e) {} S.pending = null;   if (/-goal45fired/.test(h)) S.fireAt = 44; delete S.g45; S.g45 = { sh: S.t }; const sc = E.G45.scene(S), pk = (h.match(/-goal45pick_([a-z]+)/) || [])[1]; E.openScene(S, sc); if (pk) { E.choose(S, Math.max(0, sc.choices.findIndex((c) => c.key === pk))); S.pending = null; if (/-goal45end/.test(h)) { const ye = (E.RD?.endAgeOf?.(S) ?? 50) - S.startAge; S.year += Math.max(0, ye - Math.floor(S.t / 12)); S.t = ye * 12; S.age = S.startAge + ye; S.ended = "age"; } render(); }   else { render(); showScene(); } }
    else { const sc = E.C40.demo(S, +cm[1]); render(); if (sc) { E.openScene(S, sc); showScene(); } } } }
   
  { const sm = h.match(/-seat_([a-z]+(?:_[a-z]+\d?)?)/); if (sm && E.SEAT) { const yt = 15 * 12 + 3; S.ng = { ...(S.ng || {}), n: Math.max(2, S.ng?.n || 1) }; S.rdCont = true; S.year += Math.floor(Math.max(0, yt - S.t) / 12); S.t = Math.max(S.t, yt); S.age = S.startAge + S.t / 12; S.co.years = Math.max(S.co.years || 0, 4); S.co.rank = Math.max(S.co.rank || 0, 2); S.co.yrsRank = Math.max(S.co.yrsRank || 0, 3); S.cash += 40000; try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; const sc = E.SEAT.demo(S, sm[1]); save(); render(); if (sc) { E.openScene(S, sc); showScene(); } } }
   
  { const bm = h.match(/-bar(?:_([a-z]+)(?:_(\d+))?)?(?![a-z])/); if (bm && D.BAR_ON) { try { closeWin(); } catch (e) {} S.pending = null; S.sceneQ = []; S.cash += 500; S.apMax = Math.max(S.apMax, 6); S.ap = Math.max(S.ap, 6); const ag = (h.match(/-bage_(\d+)/) || [])[1]; if (ag) S.age = +ag; if (bm[1] && /-wed-kid/.test(h) && S.fam.kids[0]) S.fam.kids[0].born = S.t - 12 * (+((h.match(/-bkid_(\d+)/) || [])[1] || 6));
    if (!bm[1]) { save(); render(); barWin("drink"); } else { const sc = E.BAR.demo(S, bm[1], +(bm[2] || 1), E.jo, E.CHAR); ui.lastSpot = E.BAR.spotOf(bm[1]); save(); render(); if (sc) { E.openScene(S, sc); showScene(); } } } }
  if (h.includes("xdemo")) { const k = (h.match(/xdemo-([a-z0-9]+)/) || [])[1]; if (/^(why|gag|boss)$/.test(k)) { if (!S.cs.niche) CS.setNiche(S, "newgrad"); CS.setNick(S, "nick", (h.match(/-nk-([a-z]+)/) || [])[1]); } const sc = XR.demo(S, k); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("dlgtest")) { const id = (h.match(/dlgtest-([a-z0-9_]+)/) || [])[1]; import("./gen/data.js").then((G) => { const x = G.SCENES.find((q) => q.id === id); if (x) { E.openScene(S, { kind: "event", ...x }); showScene(); } }); }  
  if (h.includes("picktest")) { const sc = SJ.pickScene(S, (h.match(/picktest-([a-z]+)/) || [])[1] || "first"); if (sc) { E.openScene(S, sc); showScene(); } }  
  { const m = h.match(/-kid_([a-z0-9_]+?)(?=-kwin|-sp_|$)/); if (m && S.fam.spouse) {  
    const x = E.KD.demo(S, m[1]), L = (Array.isArray(x) ? x : [x]).filter(Boolean); S.apMax = E.calcApMax(S); S.ap = S.apMax; save(); render();
    if (h.includes("-kwin") && S.fam.kids.length) kidWinOpen(S.fam.kids[0].id); else if (L.length) { E.openScene(S, L[0]); S.sceneQ = [...(S.sceneQ || []), ...L.slice(1)]; showScene(); } } }
  if (h.includes("sptest")) {  
    const m = h.match(/sptest-(c\d+)-([a-z0-9]+)/); if (m && E.CHAR[m[1]]) { const id = m[1], k = m[2]; S.rel[id] = S.rel[id] || { aff: 90, talks: {}, stage: 3 }; Object.assign(S.rel[id], { aff: 90, spouse: true, lover: false }); S.fam.spouse = id; S.fam.marriedT = S.t - 30; S.fam.spouseType = S.fam.spouseType || "응원형"; S.fam.kids = [{ born: S.t - 28, name: "하린" }, { born: S.t - 3, name: "도윤" }];
      const sc = k === "save" ? WED.saveScene(S, id, WED.saveOf(S, id)) : k === "kid2" ? E.kidAidScene(S, D.KID_AID.birth[1]) : SPO.demo(S, k); if (sc) { E.openScene(S, sc); showScene(); } } }
  if (h.includes("wdtest")) { const m = h.match(/wdtest-(c\d+)-([a-z0-9]+)/), sc = m && WED.demo(S, m[1], m[2]); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("hevtest")) { const sc = LVX.helperDemo(S, (h.match(/hevtest-([a-z]+)/) || [])[1] || "big"); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("pwtest")) { const sc = PW.crisisScene(S); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("wvtest")) { const j = (h.match(/wvtest-([a-z]+)/) || [])[1] || S.sj.active[0] || "cs"; const sc = WV.waveScene(S, j, h.includes("wvlate"), h.includes("wvtwo") ? 2 : 1, h.includes("hitb") ? "b" : "a", h.includes("patha") ? "a" : h.includes("pathb") ? "b" : null); if (sc) { E.openScene(S, sc); showScene(); } }  
  if (h.includes("jptest")) setTimeout(jpTest, 300);  
  { const fm = h.match(/-f30([a-z]+)/), jk = ["tutoring", "tarot"].find((k) => h.includes("-" + k)); if (fm && (jk || h.includes("-cs-"))) setTimeout(async () => { const r = E.R(S), sc = jk ? (await import(`./engine/jobs/${jk}.js`)).f30Test?.(S, r, fm[1]) : CS.f30Scene(S, r, fm[1]); if (sc) { E.openScene(S, sc); showScene(); } }, 400); }  
  { const pm = h.match(/-ppl(many|few|dex|map)/); if (pm) import("./people_ui.js").then((M) => { if (pm[1] !== "few") M.demo(S, E, pm[1] !== "few", RV_DEMO); save(); render(); pplOpen(pm[1] === "dex" ? "dex" : "map"); }); }  
}

 
function jpTest() {
  const say = (ok, lines) => { const er = document.getElementById("err"); if (er) { ok = false; lines = [er.textContent, ...lines]; } const d = document.createElement("pre"); d.id = "jptest"; d.style.cssText = "position:fixed;left:0;right:0;bottom:80px;z-index:70;background:#000c;color:#9f9;font-size:10px;max-height:40vh;overflow:auto;margin:0;padding:6px"; d.textContent = [ok ? "JP TEST OK" : "JP TEST FAIL", ...lines].join(String.fromCharCode(10)); document.body.appendChild(d); };
  try {
     
    S.sj.active = S.sj.active.filter((k) => ["cs", "tarot", "webnovel"].includes(k));
    for (const k of ["cs", "tarot", "webnovel"]) { SJ.found(S, k); if (!S.sj.active.includes(k)) { const res = SJ.start(S, k); if (!res.ok) S.sj.active.push(k); } }
    S.cash += 60000; S.flags.noProbation = true;
    const tiers = ["big", "meh", "mid", "small", "bust"];
    let opened = 0, picked = 0, results = 0, asks = 0;
    const clickAll = () => { let g = 0; while (g++ < 30) { const b = document.querySelector(".scene [data-ch]"); if (b) { const sc = S.pending; if (sc?.kind !== "event" || sc?.onChoose !== "jp_offer") { if (/^한방 결과/.test(sc?.title || "")) results++; if (sc?.onChoose === "jp_ask") asks++; } b.click(); picked++; continue; } const ok = document.querySelector("[data-ok]"); if (ok) { ok.click(); continue; } break; } };
    const flush = () => { let g = 0; while ((S.pending || S.sceneQ?.length) && g++ < 40) { if (!S.pending) E.nextQueuedScene(S); if (!S.pending) break; if (S.pending.kind === "year") { E.choose(S, 0); continue; } showScene(); clickAll(); if (S.pending && document.querySelector(".cine")) { E.choose(S, 0); closeWin(); } } closeWin(); };
     
    JP.JP_DEF.forEach((d, di) => tiers.forEach((tr) => { const sc = JP.jpScene(S, d.id, tr); E.openScene(S, sc); opened++; showScene(); clickAll(); if (S.pending) throw new Error(`제안 장면이 안 닫힘: ${d.id}`); }));
     
    for (const d of JP.JP_DEF) { E.openScene(S, JP.jpScene(S, d.id, "mid")); E.choose(S, 1); E.openScene(S, JP.jpScene(S, d.id)); E.choose(S, d.ch.length); }
     
    for (const g of JP.JP_GOOD) { E.openScene(S, JP.jpGoodScene(S, E.R(S), g.id)); opened++; showScene(); clickAll(); }
    const runs = S.jp.runs.length;
     
    for (let m = 0; m < 16 && !S.over && !S.ended; m++) { JP.jpRush(S); E.endMonth(S); flush(); }
    const V = S.jp, left = V.runs.length + V.folQ.length;
    const ok = !left && results >= 40 && asks >= 1;
    say(ok, [`제안·좋은 일 장면 ${opened}개 · 도전 ${runs}판 · 결과 장면 ${results}개 · 물음 장면 ${asks}개 · 남은 진행 ${left}`, `갈래 ${JSON.stringify(V.stat.tier)}`, `한방 수입 ${E.won(V.stat.inc)} · 지출 ${E.won(V.stat.exp)} · 흐름 ${V.flows.length}개`, `기록: ${S.log.filter((x) => /^\[(한방|좋은 일)\]/.test(x.text)).length}줄 · 클릭 ${picked}번`]);
    render();
  } catch (e) { console.error(e); say(false, [String(e && e.stack || e)]); }
}


 
function flowTest(months) {
  const $ = (sel, root = document) => root.querySelector(sel);
  const click = (sel, root) => { const el = $(sel, root); if (el && !el.disabled) { el.click(); return true; } return false; };
  const skipCine = () => { const cn = $(".cine"); if (!cn) return false; if (cn._skip) cn._skip(); else cn.remove(); return true; };
  const clearModal = () => { for (let g = 0; g < 60 && ($modal.innerHTML || $(".cine")); g++) { if (skipCine()) continue; if (click("[data-ch]", $modal) || click("[data-ok]", $modal) || click("[data-force]", $modal) || click("[data-pick]", $modal) || click("[data-pa]", $modal) || click("[data-close]", $modal)) continue; closeWin(); } };
  startWizard(1); click('[data-g="F"]'); click('[data-age="28"]'); click("[data-nextw]");
  { const w = ui.wiz; w.rolls.push(E.rollStats(Math.random), E.rollStats(Math.random)); w.pick = 1; renderWiz(); click('[data-rpick="0"]'); click("[data-nextw]"); }
  click('[data-major="math"]'); click("[data-nextw]"); click('[data-co="fin"]'); click('[data-job="risk"]'); click("[data-nextw]");
  click("[data-reroll-tr]"); click("[data-undo-tr]"); $app.querySelectorAll("[data-tr]")[0].click(); $app.querySelectorAll("[data-tr]")[1].click(); click("[data-nextw]"); clearModal();
  const log = []; let stuck = 0, stuckAt = null;
  go("hobby"); click('[data-hbjoin="mentor"]'); click('[data-hbjoin="wine"]');
  let done = 0; const startT = S.t;
  for (let m = 0; m < months && S && !S.over && !S.ended; m++) {
    const t0 = S.t;
    if (m) { if (S.t === ui._flowT) { stuck++; if (stuck >= 3) { stuckAt = { age: S.age.toFixed(1), modal: ($modal.textContent || "").slice(0, 120), cine: !!$(".cine"), pending: S.pending?.title || null }; break; } } else stuck = 0; }
    ui._flowT = t0;
     
    go("home"); click("[data-hub]"); click("[data-hgo]", $modal); go("map"); click("[data-back]"); click("[data-money]"); clearModal();
     
    go("hobby"); click('[data-act="hb_go"]'); clearModal();
     
    if (S.sj.open) { go("sj");   const c1 = $(".os-sjc.found:not(.soon)") || $(".os-sjc.prog, .os-sjc.unk:not(.soon)"); if (c1) { c1.click(); if (click("[data-sjstart]", $modal)) click("[data-yes]", $modal); else click('[data-act="sj_report"]', $modal); } clearModal(); }
    go("hobby"); { const pc = $app.querySelector(".spot [data-char]"); if (pc) { pc.click(); clearModal(); } }
    go("co"); { const pc = $app.querySelector(".spot [data-char]"); if (pc) { pc.click(); clearModal(); } }
    if (!SJ.isActive(S, "cs")) { go("co"); click('[data-act="co_lunch"]'); clearModal(); go("home"); click("[data-end]"); clearModal(); clearModal(); log.push(`${S.age.toFixed(1)}세 탐색 중 발견 ${Object.keys(S.sj.found).join(",")}`); continue; }
     
    go("cs"); click('[data-niche="newgrad"]'); click('[data-nick="nick"]'); clearModal();
    for (let k = 0; k < 2; k++) { go("cs"); click('[data-act="cs_friend"]') || click('[data-act="cs_work"]') || click('[data-act="cs_kmong"]') || click('[data-act="cs_blog"]'); clearModal(); }
     
    if (m >= 3 && S.pr.rooms.length < 2 && SJ.isActive(S, "pr")) {
      ui.prFlow = null; go("pr");
      if (!S.pr.listings.length) { click('[data-prflow="district"]'); click('[data-dk="univ"]'); click('[data-act="pr_search"]'); clearModal(); }
      else { if (!click('[data-act="pr_visit"]') && !click('[data-act="pr_landlord"]') && !click('[data-act="pr_appcheck"]')) { const okL = S.pr.listings.find((l) => !PR.rentRule(S, l)); const c = (okL && $app.querySelector('[data-prflow="contract:' + okL.id + '"]')) || $app.querySelector('[data-prflow^="contract:"]'); if (c) { c.click(); click("[data-self]"); click("[data-sign]"); } } clearModal(); }
    }
     
    if (SJ.isActive(S, "pr")) for (let k = 0; k < 4; k++) { ui.prFlow = null; go("pr"); click('[data-act="pr_manage"]'); clearModal(); }
     
    ui.page = "map"; ui.region = D.REGIONS.filter((r) => !r.hub)[m % 6].id; render(); const pc = $app.querySelector("[data-char]"); if (pc) { pc.click(); clearModal(); }
    ui.page = "people"; render(); const p2 = $app.querySelector("[data-char]"); if (p2) { p2.click(); clearModal(); }
     
    ui.page = "home"; render(); for (const b of [...$app.querySelectorAll(".grid4 [data-act]")].slice(0, 4)) { b.click(); clearModal(); ui.page = "home"; render(); }
     
    ui.page = "me"; ui.meTab = "money"; render(); click('[data-inv="1000"]');  
    ui.page = "home"; render(); click("[data-end]"); clearModal(); clearModal();
    log.push(`${S.age.toFixed(1)}세 현금 ${Math.round(S.cash)} 투잡 ${S.sj.active.join("+")} 지점 ${S.pr.rooms.length} 컨설팅 ${S.cs.open ? "O" : "X"} 인연 ${Object.keys(S.rel).length} 취미 ${S.hb.joined.map((h) => S.hb.cnt[h]).join("/")}`);
  }
  done = S ? S.t - startT : 0;
  if (!stuckAt && S && !S.over && !S.ended && done < months) stuckAt = { age: S.age.toFixed(1), modal: ($modal.textContent || "").slice(0, 120), cine: !!$(".cine"), pending: S.pending?.title || null };
  ui.page = "home"; render();
   
  const head = stuckAt ? `FLOW STUCK ${done}/${months}개월 · ${stuckAt.age}세에서 멈춤 · 창:${stuckAt.modal || "없음"} · 화보:${stuckAt.cine ? "있음" : "없음"} · 장면:${stuckAt.pending || "없음"}` : S.over || S.ended ? `FLOW OK (끝남: ${S.over || S.ended}) ${done}개월` : `FLOW OK ${done}/${months}개월 · ${S.age.toFixed(1)}세`;
  const d = document.createElement("pre"); d.id = "flow"; d.style.cssText = "position:fixed;left:0;right:0;bottom:80px;z-index:70;background:#000c;color:" + (stuckAt ? "#f99" : "#9f9") + ";font-size:10px;max-height:40vh;overflow:auto;margin:0;padding:6px"; d.textContent = [head, ...log.slice(-12)].join(String.fromCharCode(10)); document.body.appendChild(d);
}

 
function jobFlowTest(key, months) {
  const P = REG.get(key), $ = (sel, root = document) => root.querySelector(sel), log = [];
  const say = (ok, t) => { const er = document.getElementById("err"); if (er) { ok = false; t = [er.textContent, ...t]; } const d = document.createElement("pre"); d.id = "jobflow"; d.style.cssText = "position:fixed;left:0;right:0;bottom:80px;z-index:70;background:#000c;color:#9f9;font-size:10px;max-height:40vh;overflow:auto;margin:0;padding:6px"; d.textContent = [ok ? `JOB FLOW OK ${key}` : `JOB FLOW FAIL ${key}`, ...t].join(String.fromCharCode(10)); document.body.appendChild(d); };
  if (!P) return say(false, ["엔진 플러그인이 등록되지 않음(engine/jobs/" + key + ".js 가 null 이거나 규약 오류, 콘솔 경고 확인)"]);
  const clear = () => { for (let g = 0; g < 80; g++) { const cn = $(".cine"); if (cn) { if (cn._skip) cn._skip(); else { cn.remove(); showScene(); } continue; } if (!$modal.innerHTML) break; const b = $("[data-ch]", $modal) || $("[data-ok]", $modal) || $("[data-force]", $modal) || $("[data-pick]", $modal) || $("[data-pa]", $modal) || $("[data-close]", $modal); if (b && !b.disabled) b.click(); else closeWin(); } };
  try {
    S = E.newGame({ seed: "jobflow-" + key, gender: "F", name: "시험", traits: ["insider", "cfo"], look: randomLook(Math.random, "F") }); S.cash += 30000; S.flags.noProbation = true;
    S.sj.open = true; SJ.found(S, key); ui.page = "sj"; ui.sjf = "all"; render();
    $(`[data-sjcell="${key}"]`)?.click(); const st = $(`[data-sjstart="${key}"]`, $modal);  
    if (!st) throw new Error("투잡 탐색에 시작하기 버튼이 없음");
    st.click(); $("[data-yes]", $modal).click(); clear();
    if (!SJ.isActive(S, key)) throw new Error("시작 안 됨");
    if (ui.page !== key) go(key);
    if (!$app.querySelector(".page")?.innerHTML.trim()) throw new Error("보드가 비어 있음");
    log.push(`시작 OK · 칸 ${S.sj.active.join(",")} · 보드 글자 ${$app.innerText.length}`);
    let acts = 0, scenes = 0;
    for (let m = 0; m < months && !S.over; m++) {
      for (let k = 0; k < 6 && S.ap > 0; k++) {
        if (ui.page !== key) go(key);
        const bs = [...$app.querySelectorAll(`[data-act^="${P.prefix}"]`)].filter((b) => !b.dataset.why);
        if (!bs.length) break;
        const before = S.stat.actions; bs[(m + k) % bs.length].click(); clear(); if (S.stat.actions > before) acts++;
      }
      go("home"); S.ap = 0; const sc0 = S.stat.scenes; $("[data-end]").click(); clear(); clear(); scenes += S.stat.scenes - sc0;
      log.push(`${E.ymLabel(S)} 현금 ${Math.round(S.cash)} 순자산 ${Math.round(E.netWorth(S))} 이 투잡 ${S.hist.at(-1)?.px?.[key] ?? "-"}`);
    }
    const L = E.load(E.save(S)); if (!L || !L[key] || !L.sj.active.includes(key)) throw new Error("저장/불러오기에서 상태가 사라짐");
    S = L; go(key);
    log.unshift(`행동 ${acts}번 · 장면 ${scenes}개 · 저장/불러오기 OK · 할 일 ${E.todos(S).filter((t) => t.go === key).length}개`);
    say(true, log);
  } catch (e) { say(false, [String(e.stack || e), ...log]); }
}

 
 
 
function igctx() { return { ...jctx(), faceSrc, meSrc, bodySrc, meta }; }
function jctx(q) {
  return { S, D, E, SJ, SYN, REG, ui, esc, won, jo, r1, toast, save, render, go, openWin, closeWin, actRow, boardHead, meter, ic, img, bgUrl, doAct, afterRes, defaultArg, FX, fold, face: (id, ex) => faceSrc(id, ex),  
    q: q || ((sel, fn) => $app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); fn(el, e); }))) };
}
 
function plugPageBasic(P) {
  const j = D.SIDEJOBS[P.key];
  return `${boardHead(P.key)}<div class="card"><h3>${esc(j.n)}</h3><div class="tiny muted">"${esc(j.line)}"</div></div><div class="acts" style="padding:0">${Object.keys(P.actions || {}).filter((id) => D.ACTIONS[id]).map((id) => actRow(id, defaultArg(id))).join("")}</div>`;
}
function regUiPlugins() {
  for (const U of UI_PLUGINS) { if (U?.key && REG.get(U.key)) UJ[U.key] = U; else console.warn("[투잡 등록표] 화면 플러그인 건너뜀(엔진 플러그인 없음)", U?.key); }
  for (const P of REG.JOBS) {
    const k = P.key, U = UJ[k] || {}, j = D.SIDEJOBS[k], bgk = U.bg || SJ_BG[k] || "alley";
    PLUG_PAGES[k] = () => { try { const h = U.page ? U.page(jctx()) : plugPageBasic(P), uc = UNDU.boardCard(S, k); const gs = UNDU.shelfCard(S, k); return uc && !h.includes(`data-a6und="${k}"`) && !h.includes("data-a6und-off") ? uc + h : gs && !h.includes("data-gushelf") ? h + gs   : h;     } catch (e) { showErr(e.stack || String(e)); return plugPageBasic(P); } };
    TILE[k] = { ic: U.ic || j.ic || "spark", bg: BG.has(bgk) ? `img/bg/${bgk}.webp` : "img/bg_office.webp", lock: U.lock || `투잡 탐색에서 ${j.n} 시작` };
    PAGE_BG[k] = bgk; SJ_BG[k] = U.sjBg || bgk;
    Object.assign(ACT_IC, U.icons || {});
    for (const [id, stat] of Object.entries(P.mg || {})) if (D.ACTIONS[id]) MGJ[id] = [k, stat];  
    CINE_BG["full_" + k] = U.fullBg || bgk; CINE_TAG["full_" + k] = "본잡 전환";
    for (const [ck, v] of Object.entries(U.cine || {})) { const [b, t] = Array.isArray(v) ? v : [v, j.n]; CINE_BG[ck] = b; CINE_TAG[ck] = t || j.n; }
  }
   
  const OLD_BG = { pr: "partyroom", cs: "consult", insta: "home", airbnb: "airbnb", ucafe: "ucafe" };
  for (const X of REG.STORY) for (const m of X.milestones || []) if (!m.end && !CINE_BG[m.key]) { CINE_BG[m.key] = OLD_BG[X.key] || "alley"; CINE_TAG[m.key] = D.SIDEJOBS[X.key].n; }  
  for (const e of REG.ENDS) { if (!CINE_BG[e.key]) CINE_BG[e.key] = OLD_BG[e.job] || PAGE_BG[e.job] || "alley"; CINE_TAG[e.key] = `${D.SIDEJOBS[e.job].n} 엔딩`; }
}
regUiPlugins();

APP.initApp({ onBack: () => {
  if (treeBack()) return true;  
  const bg = $modal.querySelector(".bg");
  if (bg) { if (bg.hasAttribute("data-bgclose")) closeWin(); return true; }
  if (S && ui.page && ui.page !== "home") { go("home"); return true; }
  if (!S && ui.wiz) { ui.wiz = null; renderTitle(); return true; }
  return false;
} });
document.addEventListener("a6-installable", () => { const b = document.querySelector("[data-install]"); if (b) b.hidden = false; });
 
function shellNow() {
  if (!S || NOSAVE || S.over || !titleC || ST.isServer()) return; try {
    const slots = titleC.slots.map((x) => (+x.slot === +SLOT ? { slot: SLOT, summary: summary(), updatedAt: new Date().toISOString() } : x)), f = E.fireInfo(S), av = S.me.avatar || AVATARS(S.me.gender || "F")[0] || null;
    const m5 = meta(), d5 = mgDoneMap(), a5 = mgAll(), n5 = { ...titleC.n, album: (m5.album || []).length, dex: PD.dexCount(m5, E.CHAR), mg: a5.filter((k) => d5[k]).length, mgAll: a5.length };
    TU.saveShell({ ...titleC, slots, m: m5, n: n5 }, { nw: f.nw, target: f.need ?? f.target, avatar: av, gender: S.me.gender, face: img(bodyOr(agedKey(av, meAge(S)), "smile", "face", () => "") ?? artOr(av, "smile", () => "")) });
  } catch (e) { console.warn("[시작 화면 적기]", e); }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") shellNow(); });
{ let t0 = 0; ST.onFail.fn = () => { if (Date.now() - t0 < 180000) return; t0 = Date.now(); toast(["저장이 안 됐어요"], "브라우저 저장 공간이 꽉 찼거나 막혀 있어요. 이 창을 닫으면 여기까지가 사라질 수 있어요."); }; }  
ST.init().then(async () => {
  META_C = await ST.getMeta();
  if (location.hash.length > 1) await GDATA.late(); else setTimeout(() => GDATA.late().catch(() => {}), 0);  
  if (/^#ob\d/.test(location.hash)) obTest(+(location.hash.match(/\d+/) || [0])[0]);  
  else if (location.hash.startsWith("#jobflow")) jobFlowTest((location.hash.match(/-([a-z]+)/) || [])[1], +(location.hash.match(/\d+/) || [12])[0]);
  else if (location.hash.startsWith("#flow")) flowTest(+(location.hash.match(/\d+/) || [24])[0]);
  else if (location.hash.startsWith("#auto")) autoTest(+(location.hash.match(/\d+/) || [18])[0]);
  else if (location.hash.startsWith("#wiz")) { startWizard(1); const w = ui.wiz; const n = +(location.hash.match(/\d/) || [1])[0]; if (n >= 2) { w.step = 2; w.rolls.push(E.rollStats(Math.random)); w.pick = 0; } if (n >= 3) { w.step = 3; w.major = "elec"; } if (n >= 4) { w.step = 4; w.company = "fin"; w.companyName = "신안은행"; w.job = "dfin"; } if (n >= 5) { w.step = 5; w.traits = w.pool.slice(0, 2); } renderWiz(); }
  else if (location.hash.startsWith("#intro")) { autoTest(1); showIntro(); }
  else if (location.hash.startsWith("#dexsample")) { const ids = Object.keys(E.CHAR); META_C = Object.assign({}, META_C, { dexInit: 1, album: [], dex: Object.fromEntries(ids.filter((k, i) => i % 3 === 0).map((k, i) => [k, [1 + (i % 3), (i * 23) % 100, i % 4, [0, 1, 3, 5, 17, 33, 65][i % 7]]])) }); renderTitle(); if (location.hash.includes("open")) setTimeout(() => pplOpen(location.hash.includes("det") ? "dex:" + ids[0] : location.hash.includes("lock") ? "dex:" + ids[1] : "dex"), 300); }  
  else if (location.hash.startsWith("#gift")) { META_C = Object.assign({}, META_C, { runs: [{}, {}], ngPts: 9, knownJobs: ["pr", "cs", "airbnb"], pastFriends: ["c001", "c005", "c064"], endings: ["fire", "agefail"], metAll: ["c001", "c002", "c005"] }, /-und/.test(location.hash) ? { und: { carwash: 2000, cs: 900 } } : {}); startWizard(1); ui.wiz.gifts = { cash: 1, know: ["pr"], friend: ["c001"] }; renderWiz(); }
  else renderTitle();
});
