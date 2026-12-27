 
 

export const isApp = () => {
  try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true || /source=(twa|pwa|app)/.test(location.search); } catch (e) { return false; }
};

 
function swAllowed() {
  try {
    if (!("serviceWorker" in navigator)) return false;
    if (window.top !== window.self) return false;
    if (!/^https:$/.test(location.protocol) && location.hostname !== "localhost") return false;
    if (/claude\.ai|claudeusercontent|anthropic/.test(location.hostname)) return false;
    return true;
  } catch (e) { return false; }
}

export function initApp({ onBack } = {}) {
  if (swAllowed()) {
     
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").then((reg) => { try { reg.update().catch(() => {}); } catch (e) {} }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!had || document.getElementById("a6upd")) return;
      const b = document.createElement("button"); b.id = "a6upd"; b.textContent = "새 버전이 나왔어요 · 눌러서 새로 고침";
      b.style.cssText = "position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:99999;font:700 13px/1.2 inherit;padding:9px 16px;border-radius:99px;border:0;background:#ffce5a;color:#14152b;box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:pointer";
      b.onclick = () => location.reload(); document.body.appendChild(b);
    });
  }
  try { if (isApp()) document.documentElement.classList.add("app"); } catch (e) {}
   
  if (isApp() && onBack) {
    try {
      history.replaceState({ a6: 0 }, "");
      history.pushState({ a6: 1 }, "");
      addEventListener("popstate", () => {
        const stay = onBack();
        if (stay) history.pushState({ a6: 1 }, "");
      });
    } catch (e) {}
  }
}

 
let deferred = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; document.dispatchEvent(new Event("a6-installable")); });
export const canInstall = () => !!deferred && !isApp();
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent || "") && !isApp();
export async function install() {
  if (!deferred) return false;
  deferred.prompt();
  const r = await deferred.userChoice.catch(() => null);
  deferred = null;
  return r?.outcome === "accepted";
}
