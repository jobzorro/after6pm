 
 
export const MAIL = "zorro0382@gmail.com", chat = "";  
export const KINDS = [["bug", "오류"], ["idea", "건의"], ["etc", "그 밖"]];
 
let last = "", at = 0; export const setErr = (t) => { last = String(t || "").slice(0, 700); at = Date.now(); }, lastErr = () => (Date.now() - at < 600000 ? last : "");  
const kn = (k) => (KINDS.find((x) => x[0] === k) || KINDS[2])[1];
export const subject = (k) => `[After 6PM ${kn(k)}] 문의`;
export function bodyOf({ kind, text, ver, where, err }) {
  return [String(text || "").trim(), "", "----", `버전 ${ver || "-"} · ${where || "-"}`, ...(kind === "bug" && err ? [`오류 기록: ${err}`] : []), ...(typeof navigator !== "undefined" ? [`기기 ${navigator.userAgent}`] : [])].join("\n");
}
 
export function mailUrl(kind, body, win = typeof navigator !== "undefined" && /Windows/i.test(navigator.userAgent)) {
  const safe = (t) => t.replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, ""),   u = (b) => `mailto:${MAIL}?subject=${encodeURIComponent(subject(kind))}&body=${encodeURIComponent(safe(b))}`, full = u(body);
  return full.length <= (win ? 1900 : 7000) ? { url: full, cut: false } : { url: u("글이 길어서 복사해 두었어요. 여기에 붙여 넣어 주세요."), cut: true };
}
