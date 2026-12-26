// 12-26 첫 석 달 묶음 화면(규칙 engine/first3.js, 글 engine/first3_data.js)
// quiz(c): 첫날 퇴근길 유형 딱지. c = { S, F3, esc, openWin, closeWin, save, render, fx, sasu }. 끝나면 resolve(유형 키 또는 "none")
// scene(sc, c): 장면(sc.f3)의 글·선택지 자리에 넣을 HTML(모르는 장면이면 null). 단추 규칙은 원래대로 data-ch="번호"
// bind(el, sc, c): 창이 뜬 뒤 부른다(영수증 조각 누르기)
const CSS = `
.a6f3-top{display:flex;align-items:center;gap:8px;min-height:44px}
.a6f3-top b{flex:1;font-size:14px;text-align:center}.a6f3-top b small{display:block;font-size:12px;font-weight:600;color:var(--muted)}
.a6f3-nav{min-width:72px;min-height:44px;padding:0 8px;font-size:13px;color:var(--muted)}
.a6f3-line{display:flex;align-items:center;margin:2px 6px 14px}
.a6f3-line i{width:12px;height:12px;border-radius:50%;border:2px solid var(--line);background:var(--panel);flex:none}
.a6f3-line i.on{border-color:var(--green);background:var(--green)}.a6f3-line i.now{box-shadow:0 0 0 4px rgba(95,224,160,.25)}
.a6f3-line s{flex:1;height:3px;background:var(--line)}.a6f3-line s.on{background:var(--green)}
.a6f3-q{font-size:17px;font-weight:800;line-height:1.6;margin:0 0 14px;white-space:pre-wrap;min-height:54px}
.a6f3-as{display:flex;flex-direction:column;gap:8px}
.a6f3-as button{min-height:48px;padding:11px 14px;border:1px solid var(--line);border-radius:12px;background:var(--panel2);text-align:left;font-size:14px;line-height:1.5}
.a6f3-as button[aria-pressed=true]{border-color:var(--gold)}
.a6f3-card{border:1px solid var(--gold);border-radius:16px;background:var(--panel2);padding:16px 14px;text-align:center}
.a6f3-card .ic{font-size:56px;line-height:1.2}.a6f3-card h3{margin:4px 0;font-size:22px;color:var(--gold)}
.a6f3-card .ln{font-weight:700;margin:0 0 10px}.a6f3-card .ds{font-size:14px;line-height:1.7;text-align:left;margin:0}
.a6f3-say{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line);text-align:left}
.a6f3-say small{display:block;font-size:12px;color:var(--muted);margin-bottom:4px}.a6f3-say b{font-size:13px}.a6f3-say p{margin:4px 0 0;font-size:14px;line-height:1.6}
.a6f3-bt{display:flex;gap:8px;margin-top:12px}.a6f3-bt .btn{flex:1;min-height:48px}
.scwin .scene .choices.a6f3-ch{position:static;box-shadow:none}
.a6f3-chat{display:flex;flex-direction:column;gap:10px;padding:12px 10px;border-radius:14px;background:var(--bg);border:1px solid var(--line)}
.a6f3-msg{max-width:88%}.a6f3-msg small{display:block;font-size:12px;color:var(--muted);margin:0 0 2px 4px}
.a6f3-msg p{margin:0;padding:9px 12px;border-radius:4px 14px 14px 14px;background:var(--panel2);font-size:14px;line-height:1.6;white-space:pre-wrap}
.a6f3-msg.pro p{border:1px solid var(--red)}
.a6f3-rcp{align-self:center;min-width:180px;padding:9px 16px;border:1px dashed var(--muted);background:var(--panel);text-align:center;font-size:13px}
.a6f3-rcp b{display:block;font-size:18px;color:var(--gold)}
.a6f3-h{margin:0;font-size:13px;color:var(--muted);font-weight:700}
.a6f3-vd{display:flex;gap:8px;justify-content:center;margin:6px 0 14px}
.a6f3-st{flex:1;max-width:110px;text-align:center}
.a6f3-st small{display:block;font-size:12px;color:var(--muted);margin-bottom:4px}
.a6f3-st b{display:flex;align-items:center;justify-content:center;aspect-ratio:1;border:3px double currentColor;border-radius:50%;font-size:15px;transform:rotate(-10deg);word-break:keep-all}
.a6f3-st.g b{color:var(--green)}.a6f3-st.y b{color:var(--gold)}.a6f3-st.r b{color:var(--red)}
.a6f3-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.a6f3-grid button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:88px;padding:8px 4px;border:0;border-bottom:2px dashed var(--muted);border-radius:4px;background:var(--panel2);font-size:12px;line-height:1.4;text-align:center;word-break:keep-all;overflow-wrap:anywhere}
.a6f3-grid button small{font-size:12px;color:var(--muted)}.a6f3-grid button b{font-size:13px;color:var(--gold)}
.a6f3-grid button.read{opacity:.62}
.a6f3-grid button[aria-pressed=true]{opacity:1;outline:2px solid var(--gold);background:var(--panel3)}
.a6f3-story{margin-top:12px;font-size:15px;line-height:1.7;white-space:pre-wrap}
.scwin .scene .choices.a6f3-pick{margin-top:8px}
.a6f3-pick button.a6f3-go{justify-content:center;min-height:48px;border-color:var(--gold);color:var(--gold);font-weight:800}
.a6f3-pick[hidden],.a6f3-go[hidden]{display:none!important}
.a6f3-paper{padding:4px 14px 30px;border-radius:6px;border:1px solid var(--line);background:var(--panel2) repeating-linear-gradient(180deg,transparent 0 29px,var(--line) 29px 30px) 0 4px;font-size:15px;line-height:30px;white-space:pre-wrap}
`;
let put = false;
const css = () => { if (put || typeof document === "undefined") return; put = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
const sfx = (c, k) => { try { (typeof c.fx === "function" ? c.fx : c.fx?.play)?.(k); } catch (e) {} };
const won = (v) => `${Math.round(v).toLocaleString("ko-KR")}원`;
const desc = (d) => [].concat(d || []).join(" ");

export function quiz(c) {
  const { S, F3, esc, openWin, closeWin, save, render } = c, Q = F3.QUIZ; css();
  return new Promise((done) => {
    const ans = []; let i = 0, at = 0, over = false;
    const finish = (k) => { if (over) return; over = true; closeWin(); render?.(); done(k); };
    openWin(`<div class="a6f3-quiz" aria-live="polite"></div>`, (el) => {
      const box = el.querySelector(".a6f3-quiz");
      const ask = () => {
        const x = Q[i], opts = x.a.map((a) => (Array.isArray(a) ? a[0] : a.t));
        box.innerHTML = `<div class="a6f3-top"><button type="button" class="a6f3-nav" data-a6back aria-label="앞 질문으로"${i ? "" : ' style="visibility:hidden"'}>‹ 뒤로</button><b><small>첫날 퇴근길</small>${i + 1} / ${Q.length}</b><button type="button" class="a6f3-nav" data-a6skip aria-label="질문 건너뛰기">건너뛰기</button></div>
    <div class="a6f3-line" aria-hidden="true">${Q.map((_, j) => `${j ? `<s class="${j <= i ? "on" : ""}"></s>` : ""}<i class="${j <= i ? "on" : ""}${j === i ? " now" : ""}"></i>`).join("")}</div>
    <p class="a6f3-q">${esc(x.q ?? x.t)}</p><div class="a6f3-as">${opts.map((t, j) => `<button type="button" data-a6a="${j}" aria-pressed="${ans[i] === j}">${esc(t)}</button>`).join("")}</div>`;
        at = performance.now();
        box.querySelector("[data-a6back]").onclick = () => { if (i) { i--; ask(); } };
        box.querySelector("[data-a6skip]").onclick = () => { F3.setType(S, "none"); save(); finish("none"); };
        box.querySelectorAll("[data-a6a]").forEach((b) => (b.onclick = (e) => {
          if (e.isTrusted && performance.now() - at < 250) return; // 빠른 두 번 누름이 다음 질문까지 고르지 않게
          ans[i] = +b.dataset.a6a; sfx(c, "ok");
          if (++i < Q.length) return ask();
          const k = F3.typeOf(ans), v = F3.setType(S, k); save(); if (!v) return finish("none"); card(v);
        }));
      };
      const card = (v) => {
        const say = String(v.say || "");
        box.innerHTML = `<div class="a6f3-card"><div class="ic" aria-hidden="true">${v.ic}</div><h3>${esc(v.n)}</h3><p class="ln">${esc(v.s)}</p><p class="ds">${esc(desc(v.d))}</p>
    <div class="a6f3-say"><small>다음 날 아침</small><b>${esc(c.sasu || "사수")}</b><p>${esc(say)}</p></div></div>
    <div class="a6f3-bt"><button type="button" class="btn" data-a6save>사진으로 저장</button><button type="button" class="btn gold" data-ok>좋아요</button></div>`;
        box.closest(".win").scrollTop = 0; sfx(c, "win");
        box.querySelector("[data-a6save]").onclick = () => photo(v, c.sasu || "사수", esc);
        box.querySelector("[data-ok]").onclick = () => finish(v.k);
      };
      ask();
    }, true, true);
  });
}

// ── 딱지 카드 사진(1080×1350). 그림 · 글꼴을 밖에서 불러오지 않는다 ──
function photo(v, sasu, esc) {
  const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d"), css = getComputedStyle(document.documentElement), col = (n, d) => css.getPropertyValue(n).trim() || d, font = col("--sans", "sans-serif");
  const fg = col("--fg", "#f2f1fb"), muted = col("--muted", "#9ea3c0"), gold = col("--gold", "#f5c04e");
  const plain = (t) => { const d = document.createElement("textarea"); d.innerHTML = esc(t); return d.value; };
  const lines = (t, max) => { const out = []; let l = ""; for (const w of plain(t).split(/\s+/)) { const n = l ? `${l} ${w}` : w; if (g.measureText(n).width <= max) { l = n; continue; } if (l) out.push(l); l = ""; for (const ch of w) { if (g.measureText(l + ch).width > max) { out.push(l); l = ""; } l += ch; } } if (l) out.push(l); return out; };
  const text = (t, y, size, color, weight = 400, lh = 1.5) => { g.font = `${weight} ${size}px ${font}`; g.fillStyle = color; for (const l of lines(t, 860)) { g.fillText(l, W / 2, y); y += size * lh; } return y; };
  g.fillStyle = col("--bg", "#0e1020"); g.fillRect(0, 0, W, H);
  g.fillStyle = col("--panel", "#171a2e"); g.fillRect(48, 48, W - 96, H - 96);
  g.strokeStyle = gold; g.lineWidth = 4; g.strokeRect(48, 48, W - 96, H - 96);
  g.textAlign = "center"; g.textBaseline = "top";
  text("첫날 퇴근길 유형", 110, 34, muted, 700);
  g.font = `200px ${font}`; g.fillStyle = fg; g.fillText(v.ic, W / 2, 190);
  let y = text(v.n, 450, 72, gold, 900, 1.3) + 12;
  y = text(v.s, y, 40, fg, 700) + 28;
  y = text(desc(v.d), y, 34, fg, 400, 1.65) + 40;
  y = text(`다음 날 아침 · ${sasu}`, y, 30, muted, 700) + 6;
  text(v.say || "", y, 34, fg);
  text("After 6PM", H - 170, 36, gold, 900);
  text("game.jobzorro.kr", H - 118, 28, muted);
  cv.toBlob(async (blob) => {
    if (!blob) return;
    const name = "After6PM_퇴근유형.png", file = typeof File === "function" ? new File([blob], name, { type: "image/png" }) : null;
    if (file && matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e?.name === "AbortError") return; } }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}

// ── 장면 ──
const choices = (sc, esc, cls = "a6f3-ch", head = "") => `<div class="choices ${cls}">${head}${sc.choices.map((x, i) => `<button type="button" data-ch="${i}"><span>${esc(x.t)}</span></button>`).join("")}</div>`;
const msg = (who, t, esc, cls = "") => `<div class="a6f3-msg ${cls}"><small>${who}</small><p>${esc(t)}</p></div>`;
const paper = (sc, esc) => `<div class="a6f3-paper">${esc(sc.text)}</div>`;
const STAMP = { 무죄: "g", 집행유예: "y", 유죄: "r" };

export function scene(sc, c) {
  const f = sc?.f3; if (!f) return null; const { esc } = c;
  if (f === "t" && sc.cs) { css(); return `${sc.cs.open ? `<div class="txt" style="margin-bottom:10px">${esc(sc.cs.open)}</div>` : ""}<div class="a6f3-chat"><div class="a6f3-rcp">${esc(sc.cs.n)}<b>${won(sc.cs.amt)}</b></div>${msg("검사", String(sc.cs.w).replace(/^검사:\s*/, ""), esc, "pro") /* 말풍선 이름표가 있어 글 머리의 '검사:'는 뗀다 */}</div>${choices(sc, esc, "", '<p class="a6f3-h">변명을 고르세요</p>')}`; /* 재판은 선택지를 아래에 붙여 둔다(원래 장면 창 규칙) */ }
  if (f === "te") { css(); return `<div class="a6f3-vd">${(sc.tv || []).map((v, i) => `<div class="a6f3-st ${STAMP[v] || "y"}"><small>사건 ${i + 1}</small><b>${esc(v)}</b></div>`).join("")}</div><div class="txt">${esc(sc.text)}</div>${choices(sc, esc)}`; }
  if (f === "r" && sc.rc) {
    css();
    return `<div class="txt">${esc(sc.text)}</div><div class="a6f3-grid">${sc.rc.map((x, i) => `<button type="button" data-a6f3r="${i}" aria-pressed="false" aria-label="${esc(`${x[0]} ${x[1]} ${won(x[2])} 영수증 펼치기`)}"><small>${esc(x[0])}</small><span>${esc(x[1])}</span><b>${won(x[2])}</b></button>`).join("")}</div>
    <div class="a6f3-story" aria-live="polite"></div><div class="choices a6f3-pick" hidden><button type="button" class="a6f3-go" data-ch="0" hidden>이 한 장을 지갑에 넣는다</button></div>`;
  }
  if (sc.let || f === "w" || f === "b") { css(); return paper(sc, esc) + choices(sc, esc); }
  return null;
}
export function bind(el, sc, c) {
  if (sc?.f3 !== "r" || !sc.rc) return;
  const tiles = el.querySelectorAll("[data-a6f3r]"), story = el.querySelector(".a6f3-story"), wrap = el.querySelector(".a6f3-pick"), go = el.querySelector(".a6f3-go");
  tiles.forEach((b) => (b.onclick = () => {
    const i = +b.dataset.a6f3r;
    tiles.forEach((x) => { if (x.getAttribute("aria-pressed") === "true") x.classList.add("read"); x.setAttribute("aria-pressed", String(x === b)); });
    b.classList.remove("read"); story.textContent = ""; story.insertAdjacentHTML("afterbegin", c.esc(sc.rc[i][3]));
    go.dataset.ch = String(i); go.hidden = false; wrap.hidden = false; sfx(c, "tick");
    story.scrollIntoView({ block: "nearest" });
  }));
}
