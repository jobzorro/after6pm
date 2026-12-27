 
 
 
 
 
 
export const BIG = 100;  
export const needAsk = (o) => !!o && (!!o.irreversible || !!o.must || (o.cost || 0) >= BIG);  
 
export const lackOf = (S, cost) => Math.max(0, Math.round((cost || 0) - (S?.cash || 0)));
 
export const loanText = (c, cost, name = "사업자대출") => { const l = lackOf(c.S, cost); return l > 0 ? `현금이 ${c.won(l)} 모자라요. ${name} ${c.won(l + 100)}이 생겨요(연 4.8%)` : ""; };
 
 
export function bigAsk(c, o) {
  if (!needAsk(o)) return o.onYes();
  const { esc, won } = c, R = [];
  if (o.cost > 0) R.push(["나가는 돈", `−${won(Math.round(o.cost))}${o.costNote ? ` <small>(${esc(o.costNote)})</small>` : ""}`, "out", 1]);
  if (o.monthly) R.push(["달마다", o.monthly]);
  for (const r of o.rows || []) R.push(r);
  if (o.back) R.push(["돌려받는 것", o.back]);
  if (o.lose) R.push(["잃는 것", o.lose, "out"]);
  if (o.loan) R.push(["대출", o.loan, "loan"]);
  const note = [o.note, o.irreversible ? "되돌릴 수 없어요." : ""].filter(Boolean).join(" ");
  c.openWin(`<h2>${esc(o.title)} <button class="x" data-close>✕</button></h2>${o.desc ? `<div class="small">${esc(o.desc)}</div>` : ""}
    ${R.length ? `<div class="a6ask-l">${R.map(([k, v, cls, raw]) => `<div class="${cls || ""}"><span>${esc(k)}</span><b>${raw ? v : esc(v)}</b></div>`).join("")}</div>` : ""}
    ${note ? `<div class="a6ask-n">${esc(note)}</div>` : ""}
    <div class="row a6ask-r" style="margin-top:12px"><button class="btn grow" data-close>${esc(o.no || "취소")}</button><button class="btn ${o.danger ? "danger" : "gold"} grow" data-yes>${esc(o.yes || "확인")}</button></div>`,
  (w) => { w.querySelector("[data-yes]").onclick = () => { c.closeWin(); o.onYes(); }; });
}
