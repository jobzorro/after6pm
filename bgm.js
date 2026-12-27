 
 
 
 
 
import { isApp } from "./app.js";
const KEY = "after6pm_set", DEF_VOL = 0.35, JSON_URL = "audio/bgm.json";
let DEF_ON = false; try { DEF_ON = !!isApp(); } catch (e) {}
const TICK = 40, KEEP = 4;  

let store = null;           
let cfg = null, cfgP = null;  
let want = null;            
let chans = [];             
let unlocked = false, hidden = false, seq = 0, timer = 0;
let ctx = null, duckTo = 1, duckLv = 1, duckEnd = 0;
const blobs = new Map();    
const rot = {};             

const clamp = (v) => Math.max(0, Math.min(1, +v || 0));
function rd() { if (store) { try { return store.get() || {}; } catch (e) { return {}; } } try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
function wr(k, v) {
  if (store) { try { store.put(k, v); } catch (e) {} return; }
  try { const s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; s[k] = v; localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
}
const isOn = () => { const v = rd().music; return v === undefined ? DEF_ON : !!v; };
const vol = () => { const v = rd().musicVol; return typeof v === "number" ? clamp(v) : DEF_VOL; };
const fadeSec = () => (cfg && cfg.fade > 0 ? cfg.fade : 0.8);

function load() {
  if (cfg) return Promise.resolve(cfg);
  if (!cfgP) cfgP = fetch(JSON_URL, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("bgm.json " + r.status); return r.json(); }).then((j) => (cfg = j)).catch((e) => { cfgP = null; throw e; });
  return cfgP;
}
function fileUrl(t) { return (cfg.base || "audio/") + t.file; }
 
const getting = new Map();  
function fetchTrack(id) {
  if (blobs.has(id)) { const u = blobs.get(id); blobs.delete(id); blobs.set(id, u); return Promise.resolve(u); }
  if (!getting.has(id)) getting.set(id, fetchTrack0(id).finally(() => getting.delete(id)));
  return getting.get(id);
}
async function fetchTrack0(id) {
  const t = cfg.tracks[id]; if (!t) throw new Error("없는 곡 " + id);
  const r = await fetch(fileUrl(t)); if (!r.ok) throw new Error(t.file + " " + r.status);
  const u = URL.createObjectURL(await r.blob());
  blobs.set(id, u);
  for (const k of [...blobs.keys()]) { if (blobs.size <= KEEP) break; if (!chans.some((c) => c.id === k)) { URL.revokeObjectURL(blobs.get(k)); blobs.delete(k); } }
  return u;
}

function audioCtx() {
  if (ctx) return ctx;
  try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); } catch (e) { ctx = null; }
  return ctx;
}
function mkChan(id, slot, url) {
  const el = new Audio(); el.preload = "auto"; el.src = url;
  const c = { id, slot, el, node: null, lv: 0, to: 1, gain: (cfg.tracks[id] && cfg.tracks[id].gain) || 1, dead: false };
   
  try { const a = audioCtx(); if (a) { const src = a.createMediaElementSource(el); c.node = a.createGain(); c.node.gain.value = 0; src.connect(c.node).connect(a.destination); } } catch (e) { c.node = null; }
  return c;
}
function setOut(c) {
  const v = clamp(c.lv * vol() * c.gain * duckLv);
  try { if (c.node) c.node.gain.value = v; else c.el.volume = v; } catch (e) {}
}
function kill(c) { c.dead = true; try { c.el.pause(); c.el.removeAttribute("src"); c.el.load(); } catch (e) {} try { c.node && c.node.disconnect(); } catch (e) {} }
function tick() {
  const step = TICK / 1000 / fadeSec(), now = Date.now();
  duckTo = now < duckEnd ? duckTo : 1;
  if (duckLv !== duckTo) duckLv = duckLv < duckTo ? Math.min(duckTo, duckLv + TICK / 400) : Math.max(duckTo, duckLv - TICK / 120);
  for (const c of chans) {
    if (c.lv !== c.to) c.lv = c.lv < c.to ? Math.min(c.to, c.lv + step) : Math.max(c.to, c.lv - step);
    setOut(c);
    if (c.to === 0 && c.lv === 0) kill(c);
  }
  chans = chans.filter((c) => !c.dead);
  if (!chans.some((c) => c.lv !== c.to) && duckLv === 1 && now >= duckEnd) { clearInterval(timer); timer = 0; }
}
function run() { if (!timer) timer = setInterval(tick, TICK); }
function fadeOutAll() { for (const c of chans) c.to = 0; run(); }

function pickId(slot) {
  const s = cfg.slots && cfg.slots[slot]; if (!s) return null;
  const list = (s.list && s.list.length ? s.list : [s.use]).filter((id) => cfg.tracks[id]);
  if (s.mode === "rotate" && list.length > 1) { const i0 = Math.max(0, list.indexOf(s.use)); const n = rot[slot] || 0; return list[(i0 + n) % list.length]; }
  return cfg.tracks[s.use] ? s.use : list[0] || null;
}
async function start(slot, id, my) {
  const u = await fetchTrack(id);
  if (my !== seq || !unlocked || hidden || !isOn()) return;  
  const c = mkChan(id, slot, u), s = cfg.slots[slot] || {};
  const rotate = s.mode === "rotate" && (s.list || []).length > 1;
  c.el.loop = !rotate;
  if (rotate) c.el.addEventListener("ended", () => { if (c.dead || !want || want.id !== id) return; const sl = want.slot; rot[sl] = (rot[sl] || 0) + 1; c.to = 0; c.lv = 0; want = null; play(sl);   });
  try { if (ctx && ctx.state === "suspended") await ctx.resume(); await c.el.play(); } catch (e) { kill(c); if (e && e.name === "NotAllowedError") unlocked = false; return; }
  if (my !== seq) { kill(c); return; }
  for (const o of chans) o.to = 0;
  chans.push(c); run();
}
 
function play(slot) {
  if (!slot) return stop();
  load().then(() => {
    if (want && want.slot !== slot && cfg.slots[want.slot]?.mode === "rotate") { const c0 = chans.find((c) => c.id === want.id && c.to > 0); if (c0 && c0.el.currentTime > 40 && pickId(slot) !== want.id) rot[want.slot] = (rot[want.slot] || 0) + 1; }  
    const id = pickId(slot);
    if (!id) return;  
    if (want && want.id === id && chans.some((c) => c.id === id && c.to > 0)) { want.slot = slot; return; }
    want = { slot, id };
    const my = ++seq;
    if (!unlocked || hidden || !isOn()) return;  
    return start(slot, id, my);
  }).catch(() => {});
}
function playTrack(id) {  
  load().then(() => { if (!cfg.tracks[id]) return; cfg.slots = cfg.slots || {}; cfg.slots["_test"] = { use: id, mode: "loop", list: [id] }; want = null; play("_test"); }).catch(() => {});
}
function stop() { want = null; seq++; fadeOutAll(); }
function resume() { if (want && unlocked && !hidden && isOn() && !chans.some((c) => c.id === want.id && c.to > 0)) { const w = want; want = null; play(w.slot); } }
function setVolume(v) { wr("musicVol", clamp(v)); for (const c of chans) setOut(c); }
function setOn(on) { wr("music", !!on); if (on) resume(); else { seq++; fadeOutAll(); } }
 
function duck(ms = 500, to = 0.45) { if (!chans.length) return; duckTo = clamp(to); duckEnd = Date.now() + ms; run(); }
function useStore(s) { if (s && typeof s.get === "function" && typeof s.put === "function") store = s; }
function state() { const c = chans.find((x) => x.to > 0); return { on: isOn(), volume: vol(), slot: want ? want.slot : null, id: want ? want.id : null, playing: !!c && !c.el.paused, unlocked, time: c ? c.el.currentTime : 0 }; }

try {
  const unlock = () => { if (unlocked) return; unlocked = true; try { const a = audioCtx(); if (a && a.state === "suspended") a.resume(); } catch (e) {} resume(); };
  for (const ev of ["pointerdown", "keydown", "touchend"]) document.addEventListener(ev, unlock, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
    if (hidden) { for (const c of chans) { try { c.el.pause(); } catch (e) {} } }
    else { let live = false; for (const c of chans) { if (c.to > 0 && isOn()) { live = true; c.el.play().catch(() => {}); } } if (!live) resume(); }
  });
  hidden = document.hidden;
} catch (e) {}

export const BGM = { play, playTrack, stop, setVolume, setOn, duck, useStore, load, state, isOn, volume: vol };
export { play, stop, setVolume, setOn, duck, useStore, load, state };
try { window.BGM = BGM; } catch (e) {}
