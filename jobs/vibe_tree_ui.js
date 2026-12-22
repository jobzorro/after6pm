// 바이브코딩 스킬 트리: 공통 화면(tree_ui.js)에 바이브 자료를 끼운다. 그림은 web/img/vbt(art/tools/make_tree_ic.py)
import * as VB from "../engine/jobs/vibe.js";
import * as VT from "../engine/vb_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "vibe", def: VT.VB_TREE, img: "img/vbt", glow: { out: "#ffab3d", prod: "#4f9dff", auto: "#35d6b0", game: "#ff5a5a" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["game", 13], base: [13, 14, 15].map((i) => ["out", i]), grp: [["prod", 13], ["prod", 14], ["prod", 15], ["auto", 13], ["auto", 14], ["auto", 15]] },
  root: "바이브코더", title: "바이브코딩 스킬 트리", ask: "소개 첫 줄을 고른다", ask1: "소개 사이트에 적을 한 줄을 고른다", gate: "소개 첫 줄을 새로 썼다", gateBan: "새 소개", pick: VT.CLS_TXT.pick,
  st: (S) => S.vibe?.rpg?.tr, free: VB.treeFree, full: VB.treeFull, take: VB.treeTake,
});
export const { css, card, open, dirScene } = T;
