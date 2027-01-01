 
const UP = "#7fe3a5", DOWN = "#ff8a8a", NW = "#ffd25e", INK = "#b8bde6";
const W = 320;

function css() {
  if (document.getElementById("yrgcss")) return;
  const s = document.createElement("style"); s.id = "yrgcss";
  s.textContent = `.yr-g{margin-bottom:14px}.yr-g h4{margin:0 0 4px;font-size:13px;color:${INK};font-weight:700}.yr-g svg{display:block;width:100%;height:auto;overflow:visible}
.yr-g text{fill:${INK};font-size:12px;font-variant-numeric:tabular-nums}.yr-g text.v{fill:#fff;font-weight:800}.yr-g .hit{fill:transparent;cursor:pointer}.yr-g .hit:focus{outline:none}.yr-g .hit:focus-visible{stroke:#fff;stroke-width:1}
.yr-read{font-size:13.5px;text-align:center;padding:6px 8px;border-radius:10px;background:#ffffff0c;margin-top:6px}.yr-read b{color:#fff}
.yr-tb{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums}.yr-tb th{font-weight:600;color:#8d93c4;font-size:12px;text-align:right;padding:4px 0 4px 6px;border-bottom:1px solid #ffffff22}.yr-tb th:first-child,.yr-tb td:first-child{text-align:left;padding-left:0}
.yr-tb td{text-align:right;padding:8px 0 8px 6px;border-bottom:1px solid #ffffff14;word-break:keep-all}.yr-tb .up{color:${UP}}.yr-tb .dn{color:${DOWN}}`;
  document.head.appendChild(s);
}

const money = (won, v) => `${v < 0 ? "−" : ""}${won(Math.abs(v))}`;
const signed = (won, v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${won(Math.abs(v))}`;
const readTxt = (won, M, i) => {
  const [m, v] = M[i];
  return `<b>${m}월 ${signed(won, v)}</b>${i > 0 ? (v === M[i - 1][1] ? " · 전달과 같음" : ` · 전달보다 ${signed(won, v - M[i - 1][1])}`) : ""}`;
};

 
function bars(G, won) {
  const M = G.M, top = 34, bot = 118, max = Math.max(0, ...M.map((x) => x[1])), min = Math.min(0, ...M.map((x) => x[1]));
  const k = (bot - top) / (max - min || 1), y0 = top + max * k, sw = W / 12, cx = (m) => sw * (m - 0.5);
  const best = M.reduce((a, x, i) => (x[1] > M[a][1] ? i : a), 0), last = M.length - 1;
  const bar = ([m, v]) => {
    if (!v) return "";
    const x = cx(m) - 8, h = Math.max(2, Math.abs(v) * k), r = Math.min(4, h), d = v > 0 ? -1 : 1, end = y0 + d * h;
    return `<path d="M${x},${y0}V${end - d * r}Q${x},${end} ${x + r},${end}H${x + 16 - r}Q${x + 16},${end} ${x + 16},${end - d * r}V${y0}Z" fill="${v > 0 ? UP : DOWN}"/>`;
  };
  const label = (i, lift) => {
    const [m, v] = M[i], x = cx(m), y = v >= 0 ? y0 - Math.max(0, v * k) - 5 - lift : y0 - v * k + 13 + lift;
    const a = x > W - 34 ? "end" : x < 34 ? "start" : "middle";
    return `<text class="v" x="${a === "end" ? Math.min(W, x + 10) : a === "start" ? Math.max(0, x - 10) : x}" y="${y}" text-anchor="${a}">${signed(won, v)}</text>`;
  };
  const near = best !== last && Math.abs(M[best][0] - M[last][0]) <= 2 && M[best][1] >= 0 === M[last][1] >= 0;
  return `<svg viewBox="0 0 ${W} 156" role="img" aria-label="달마다 투잡 순이익">
    <line x1="0" x2="${W}" y1="${y0}" y2="${y0}" stroke="#ffffff33"/>
    ${M.map(bar).join("")}
    ${label(last, 0)}${M[best][1] > M[last][1] && M[best][1] > 0 ? label(best, near ? 15 : 0) : ""}
    ${Array.from({ length: 12 }, (_, i) => `<text x="${cx(i + 1)}" y="152" text-anchor="middle">${i + 1}</text>`).join("")}
    ${M.map(([m, v], i) => `<rect class="hit" data-bar="${i}" x="${sw * (m - 1)}" y="0" width="${sw}" height="156" tabindex="0" role="button" aria-label="${m}월 ${signed(won, v)}"/>`).join("")}
  </svg>`;
}

 
function line(G, won) {
  const P = [["시작", G.first], ...G.nw], vs = P.map((p) => p[1]), lo = Math.min(...vs), hi = Math.max(...vs);
  const top = 30, bot = 92,   k = (bot - top) / (hi - lo || 1), x = (i) => 6 + (i * (W - 12)) / (P.length - 1 || 1), y = (v) => (hi === lo ? (top + bot) / 2 : bot - (v - lo) * k);
  const n = P.length - 1, mid = Math.round(n / 2);
  return `<svg viewBox="0 0 ${W} 114" role="img" aria-label="해마다 순자산">
    ${lo < 0 && hi > 0 ? `<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="#ffffff33" stroke-dasharray="3 3"/>` : `<line x1="0" x2="${W}" y1="${bot + 4}" y2="${bot + 4}" stroke="#ffffff22"/>`}
    <polyline points="${P.map((p, i) => `${x(i)},${y(p[1])}`).join(" ")}" fill="none" stroke="${NW}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(n)}" cy="${y(P[n][1])}" r="4.5" fill="${NW}" stroke="#05060f" stroke-width="2"/>
    <text class="v" x="${W}" y="13" text-anchor="end">지금 ${money(won, P[n][1])}</text>
    <text x="0" y="112">시작</text>${n >= 4 ? `<text x="${x(mid)}" y="112" text-anchor="middle">${P[mid][0]}</text>` : ""}<text x="${W}" y="112" text-anchor="end">${P[n][0]}</text>
  </svg>`;
}

function table(G, won) {
  const a = G.last, b = G.cur; if (!a) return "";
  const rows = [["투잡 이익", "side"], ["월급", "sal"], ["투자 손익", "inv"], ["순자산", "nw"]].filter(([, k]) => Math.round(a[k]) || Math.round(b[k]));
  const diff = (p, c) => { const d = c - p, t = p > 0 ? `${d > 0 ? "+" : d < 0 ? "−" : ""}${Math.abs(Math.round((d / p) * 100))}%` : signed(won, d); return `<td class="${d > 0 ? "up" : d < 0 ? "dn" : ""}">${t}</td>`; };
  return `<div class="yr-g"><h4>작년과 견주면${a.n < 12 ? ` (같은 ${a.n}달끼리)` : ""}</h4><table class="yr-tb"><thead><tr><th></th><th>작년</th><th>올해</th><th>차이</th></tr></thead><tbody>${rows.map(([n, k]) => `<tr><td>${n}</td><td>${money(won, a[k])}</td><td>${money(won, b[k])}</td>${diff(a[k], b[k])}</tr>`).join("")}</tbody></table></div>`;
}

 
export function pages(d, won) {
  const G = d.gr; if (!G || !G.M?.length) return [];
  css();
  const any = G.M.some((x) => x[1]);
  return [`<div class="yr-pg" data-yrgr><div class="yr-h">한눈에 보기<b>그래프로 보는 한 해</b></div>
    <div class="yr-g" data-gr><h4>${d.work ? "투잡" : "내 일"} 순이익 (월)</h4>${any ? `${bars(G, won)}<div class="yr-read" aria-live="polite">${readTxt(won, G.M, G.M.length - 1)}</div>` : `<div class="yr-read">올해는 투잡으로 오간 돈이 없어요</div>`}</div>
    <div class="yr-g"><h4>순자산</h4>${line(G, won)}</div>
    ${table(G, won)}</div>`];
}

 
export function bind(root, d, won) {
  const box = root.querySelector("[data-yrgr] [data-gr]"), read = box?.querySelector(".yr-read"); if (!box) return;
  box.addEventListener("click", (e) => e.stopPropagation());
  box.querySelectorAll("[data-bar]").forEach((r) => {
    const show = () => { read.innerHTML = readTxt(won, d.gr.M, +r.dataset.bar); };
    r.addEventListener("click", show);
    r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
  });
}
