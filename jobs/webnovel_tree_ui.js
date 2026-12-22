// 웹소설 스킬 트리: 공통 화면(tree_ui.js)에 웹소설 자료를 끼운다. 그림은 web/img/wnt(art/tools/make_tree_ic.py)
import * as WN from "../engine/jobs/webnovel.js";
import * as WT from "../engine/wn_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "webnovel", def: WT.WN_TREE, img: "img/wnt", glow: { plan: "#4f9dff", write: "#ff8a3d", read: "#ff6fb0" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["write", 0], base: [13, 14, 15].map((i) => ["plan", i]), grp: [["write", 13], ["write", 14], ["write", 15], ["read", 13], ["read", 14], ["read", 15]] },
  root: "웹소설 작가", title: "웹소설 스킬 트리", ask: "작가 소개를 고른다", ask1: "작가 소개 한 줄을 고른다", gate: "작가 소개를 새로 썼다", gateBan: "새 소개", pick: WT.CLS_TXT.pick,
  st: (S) => S.webnovel?.rpg?.tr, free: WN.treeFree, full: WN.treeFull, take: WN.treeTake,
});
export const { css, card, open, dirScene } = T;
