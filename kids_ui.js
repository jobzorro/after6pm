 
 
 
 
 
 
 
import * as E from "./engine/core.js";
import * as GEN from "./gen/data.js";
const KD = () => E.KD;
const POS = ["2% 2%", "98% 2%", "2% 98%", "98% 98%"];  
const SIL = ["👶", "🧒", "🧒", "🧑"];
const e0 = (x) => String(x ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
 
export function face(key, si, cls = "") {
  if (!key) return `<span class="a6k-av sil ${cls}" aria-hidden="true">${SIL[si] || "👶"}</span>`;
  return `<span class="a6k-av ${cls}" style="background-image:url(img/kid/${key}.webp);background-position:${POS[si] || POS[0]}" aria-hidden="true"></span>`;
}
const quote = (st, t) => (st === "baby" ? t : `“${t}”`);  
 
export function famStrip(S, spId, spFace) {
  const V = KD().view(S), kids = V.kids.filter((x) => x.k.sp === spId), isSp = S.fam.spouse === spId;
  if (!isSp && !kids.length) return "";
  const first = kids.find((x) => x.k.named !== false) || null;
  const say = first ? `<b>${e0(first.name)}</b> ${e0(quote(first.stage.k, first.say))}` : isSp && V.preg ? `아기가 오기까지 ${V.preg.left}달${V.preg.twin ? " · 쌍둥이래요" : ""}` : isSp && V.wish ? e0(KD().WISH_N[V.wish] || "") : "";
  return `<div class="a6k-fam"><div class="a6k-lbl">우리 가족</div><div class="a6k-row">
    ${isSp ? `<div class="a6k-fc sp"><span class="a6k-av sp">${spFace || ""}</span><small>${e0(E.CHAR[spId]?.name || "")}<i>배우자</i></small></div>` : ""}
    ${kids.map((x) => `<button class="a6k-fc" data-a6kid="${x.id}">${face(x.face, x.si)}<small>${e0(x.name)}<i>${x.age}살 · ${x.stage.n}</i></small></button>`).join("")}
    ${isSp && V.preg ? `<div class="a6k-fc wait"><span class="a6k-av sil">🤍</span><small>${V.preg.left}달 뒤<i>${V.preg.twin ? "쌍둥이" : V.preg.known ? (V.preg.g?.[0] === "M" ? "아들" : "딸") : "기다리는 중"}</i></small></div>` : ""}
  </div>${say ? `<div class="a6k-say">${say}</div>` : ""}</div>`;
}
 
export function kidWin(S, id) {
  const K = KD(), k = K.kidById(S, id); if (!k) return "";
  const x = K.view(S).kids.find((q) => q.id === id), si = x.si, key = x.face, T = x.type;
  const album = K.STAGES.map((st, i) => `<div class="${i > si ? "lock" : ""}">${key ? face(key, i, "sq") : `<span class="a6k-av sil sq">${SIL[i]}</span>`}<em>${i > si ? "" : st.n}</em></div>`).join("");
  const L = K.logOf(S, k).slice().reverse().slice(0, 14);
  const played = k.playT === S.t, mom = k.sp !== S.fam.spouse ? (k.sp === "ex" ? "예전 배우자와의 아이" : `${E.jo(E.CHAR[k.sp]?.name || "", "과", "와")}의 아이`) : "";
  return `<div class="a6k-win"><button class="x a6k-x" data-close aria-label="닫기">✕</button>
    <div class="a6k-top">${face(key, si, "big")}<div><h3>${e0(k.name)} <small>${x.age}살 · ${x.stage.n}</small></h3>
      <div class="a6k-chips"><span>${T.emoji} ${e0(T.name)}</span><span>${k.g === "M" ? "아들" : "딸"}</span>${mom ? `<span>${e0(mom)}</span>` : ""}</div>
      <div class="tiny muted">입버릇 · “${e0(x.habit)}”</div></div></div>
    <div class="a6k-say">${e0(quote(x.stage.k, x.say))}</div>
    <div class="a6k-h">성장 앨범 <small>${si + 1}/4</small></div><div class="a6k-album">${album}</div>
    <div class="a6k-h">자란 기록</div><div class="a6k-log">${L.map((q) => `<div><b>${q.age}살</b> ${e0(q.text)}</div>`).join("") || `<div class="muted">아직 기록이 없어요</div>`}</div>
    <button class="btn gold a6k-play" data-a6kplay="${k.id}" ${played ? "disabled" : ""}>${played ? "이번 달은 같이 놀았어요" : "같이 놀기 · ⚡1"}</button>
    <div class="tiny muted" style="margin-top:6px">같이 놀면 가족 행복 +4 · 멘탈 +2 · 가족과 보낸 달이 돼요(아이 보며 힘내기 +1).</div></div>`;
}
 
export function famFrame(S, spFace) {
  const V = KD().view(S); if (!V.kids.length && !V.preg) return "";
  return `<div class="a6k-row" style="margin-top:8px">${V.kids.map((x) => `<button class="a6k-fc" data-a6kid="${x.id}">${face(x.face, x.si)}<small>${e0(x.name)}<i>${x.age}살 · ${x.type.emoji}${e0(x.type.name)}</i></small></button>`).join("")}${V.preg ? `<div class="a6k-fc wait"><span class="a6k-av sil">🤍</span><small>${V.preg.left}달 뒤<i>${V.preg.twin ? "쌍둥이" : "기다리는 중"}</i></small></div>` : ""}</div>`;
}
const PLAN_N = { now: "아이를 기다리는 중", later: "조금 뒤에 다시 이야기하기로 함", none: "지금 이대로가 좋다고 정함", done: "우리 가족은 이걸로 충분" };
export function planRow(S) {
  const V = KD().view(S); if (!V.spouse) return "";
  const n = V.kids.length, nm = E.CHAR[V.spouse]?.name || "배우자";
  const st = V.preg ? `아기가 오기까지 ${V.preg.left}달` : V.plan === "done" || n >= KD().KID.max ? PLAN_N.done : V.trying ? PLAN_N.now : V.plan ? PLAN_N[V.plan] || "" : n ? "다음 이야기는 아직" : "아직 이야기 전";
  const can = V.canPlan && !V.preg;
  return `<div class="a6k-plan"><div><b>아이 계획</b> <span class="tiny muted">${e0(nm)} · ${e0(KD().WISH_N[V.wish] || "")}</span><div class="small">${e0(st)}${n ? ` · 아이 ${n}/${KD().KID.max}` : ""}</div></div>
    ${can ? `<div class="a6k-pb">${V.trying ? "" : `<button class="btn sm" data-a6kplan="now">${n ? "한 명 더 갖자" : "아이를 갖자"}</button>`}<button class="btn sm" data-a6kplan="later">조금 뒤에</button><button class="btn sm" data-a6kplan="none">우리 이대로</button></div>` : S.age >= KD().KID.ageMax && V.plan !== "done" && n < KD().KID.max ? `<div class="tiny muted">임신은 ${KD().KID.ageMax}세 전까지만 시작할 수 있어요</div>` : ""}</div>`;
}
 
export function nameBox(sc) { return sc?.kidName ? `<div class="a6k-name"><input type="text" maxlength="4" placeholder="직접 지을 이름(한글 1~4자)" data-a6kname autocomplete="off"><div class="tiny muted">이름을 쓰고 맨 아래 '내가 직접 지을래'를 누르면 그 이름으로 정해져요</div></div>` : ""; }
export const nameOk = (v) => /^[가-힣]{1,4}$/.test(String(v || "").trim());
 
export function dexHtml(meta) {
  const A = meta?.kidAlbum || {}, I = new Set(GEN.KID_IMG?.kid || []), L = [];
  for (const [sp, o] of Object.entries(A)) for (const [sl, v] of Object.entries(o || {})) L.push({ sp, sl, ...v });
  if (!L.length) return "";
  return `<div class="a6k-dex"><h4>우리 아이 <small>${L.length}명</small></h4><div class="a6k-row wrap">${L.map((v) => { const si = Math.max(0, ...KD().STAGES.map((st, i) => ((v.s || []).includes(st.k) ? i : 0))); const T = KD().typeInfo(v.t); return `<div class="a6k-fc">${face(I.has(v.f) ? v.f : null, si)}<small>${e0(v.n)}<i>${T.emoji}${e0(T.name)} · ${e0(E.CHAR[v.sp]?.name || "")}</i></small></div>`; }).join("")}</div></div>`;
}
 
export function sceneHead(S, sc) {
  const id = sc?.kid || sc?.kidChat; if (!id) return "";
  const x = KD().view(S).kids.find((q) => q.id === id); if (!x) return "";
  return `<div class="a6k-sh">${face(x.face, x.si)}<div><b>${e0(x.name)}</b> <span class="tiny muted">${x.age}살 · ${x.stage.n} · ${x.type.emoji}${e0(x.type.name)}</span>${sc.kidChat ? "" : `<div class="tiny muted">${e0(quote(x.stage.k, x.habit))}</div>`}</div></div>`;
}
