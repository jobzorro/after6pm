 
 
 
 
 
 
 

export const SLOTS = 3;
let allow = 1;  
export function setAllow(n) { allow = Math.max(1, Math.min(SLOTS, n | 0)); }
export const allowed = () => allow;  
const LS = "after6pm_v4_slot_";  
let mode = "local", user = null, API = "";
const pend = {}; let timer = null;

export async function init() {
  API = (window.AFTER6PM_API || "").replace(/\/$/, "");
  const u = window.AFTER6PM_USER;
  if (u && u.id) { user = { id: String(u.id), nick: String(u.nick || "") }; mode = API ? "server" : "local"; }
  else if (API) {
    try { const r = await fetch(API + "/me", { credentials: "include" }); if (r.ok) { const j = await r.json(); if (j && j.id) { user = { id: String(j.id), nick: String(j.nick || "") }; mode = "server"; } } } catch (e) {}
  }
  try { navigator.storage?.persist?.()?.catch?.(() => {}); } catch (e) {}  
  if (typeof window !== "undefined") window.addEventListener("pagehide", () => flush(true));
  return { mode, user };
}
export const who = () => user;  
export const hasApi = () => !!API;  
export const isServer = () => mode === "server";

async function call(method, path, body, keepalive) {
  const r = await fetch(API + path, { method, credentials: "include", keepalive: !!keepalive, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`저장 서버 ${r.status}`);
  return r.status === 204 ? {} : r.json();
}
const lsKey = (n) => LS + (user && mode === "local" ? user.id + "_" : "") + n;
function lsGet(n) { try { const t = localStorage.getItem(lsKey(n)); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
function lsSet(n, v) { try { if (v === null) localStorage.removeItem(lsKey(n)); else localStorage.setItem(lsKey(n), JSON.stringify(v)); return true; } catch (e) { if (v !== null) onFail.fn?.(); return false; } }
export const onFail = { fn: null };  

 
export async function list() {
  let rows = [];
  if (mode === "server") { try { rows = (await call("GET", "/slots"))?.slots || []; } catch (e) { rows = []; } }
  else for (let n = 1; n <= SLOTS; n++) { const v = lsGet(n); if (v) rows.push({ slot: n, summary: v.summary, updatedAt: v.updatedAt }); }
  const all = Array.from({ length: SLOTS }, (_, i) => rows.find((x) => +x.slot === i + 1) || { slot: i + 1, empty: true });
  let room = Math.max(0, allow - all.filter((x) => !x.empty).length);  
  return all.filter((x) => !x.empty || room-- > 0);
}
 
export async function load(n) {
  if (pend[n]) return pend[n].data;
  if (mode === "server") { const j = await call("GET", "/slots/" + n); return j?.data ?? null; }
  return lsGet(n)?.data ?? null;
}
 
export function save(n, data, summary, now) {
  const v = { data, summary, updatedAt: new Date().toISOString() };
  if (mode !== "server") return lsSet(n, v);
  pend[n] = v; clearTimeout(timer);
  if (now) return flush(); timer = setTimeout(flush, 4000);
}
export async function flush(keepalive) {
  clearTimeout(timer);
  for (const n of Object.keys(pend)) { const v = pend[n]; delete pend[n]; try { await call("PUT", "/slots/" + n, { data: v.data, summary: v.summary }, keepalive); } catch (e) { pend[n] = pend[n] || v; } }
}
export async function remove(n) {
  delete pend[n];
  if (mode === "server") { await call("DELETE", "/slots/" + n); return; }
  lsSet(n, null);
}
 
 
 
 
const RSK = "a6_restart_used";
let RS = null, lastMeta = null;
const rsDev = () => { try { return localStorage.getItem(RSK) === "1"; } catch (e) { return false; } };
export async function getMeta() { let m = {}; try { const t = await load(0); m = t ? JSON.parse(t) : {}; } catch (e) { m = {}; } if (m && m.rsUsed) RS = m.rsUsed; lastMeta = m; return m; }
export function setMeta(m) { if (m && RS && !m.rsUsed) m.rsUsed = RS; lastMeta = m; save(0, JSON.stringify(m), { kind: "meta" }, true); }
 
export function restartUsed() { return !!RS || (!user && rsDev()); }
 
export function markRestart(info) {
  RS = { at: new Date().toISOString(), ...(info || {}) };
  if (!user) { try { localStorage.setItem(RSK, "1"); } catch (e) {} }
  if (lastMeta) setMeta(lastMeta); else getMeta().then((m) => setMeta(m)).catch(() => {});
}

 
export async function hallList() {
  if (mode !== "server") return null;
  try { return (await call("GET", "/hall"))?.hall || null; } catch (e) { return null; }
}
export async function hallSubmit(rec) {
  if (mode !== "server") return;
  try { await call("POST", "/hall", rec); } catch (e) {}
}
