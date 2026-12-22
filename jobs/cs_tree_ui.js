// 컨설팅 스킬 트리: 공통 화면(tree_ui.js)에 컨설팅 자료를 끼운다. 그림은 web/img/cst(art/tools/make_tree_ic.py)
import * as CS from "../engine/cs.js";
import * as CT from "../engine/cs_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "cs", def: CT.CS_TREE, img: "img/cst", glow: { doc: "#ff5a4a", itv: "#b169ff", move: "#3fd084", lab: "#ffc23d" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["lab", 13], base: [13, 14, 15].map((i) => ["doc", i]), grp: [["itv", 13], ["itv", 14], ["itv", 15], ["move", 13], ["move", 14], ["move", 15]] },
  root: "상담실", title: "컨설팅 스킬 트리", ask: "문패를 고른다", ask1: "상담실 문패를 고른다", gate: "상담실 문패를 새로 걸었다", gateBan: "새 문패", pick: CT.CLS_TXT.pick,
  st: (S) => S.cs?.rpg?.tr, free: CS.treeFree, full: CS.treeFull, take: CS.treeTake,
});
export const { css, card, open, dirScene } = T;
// 장면 이어 주기(ui.js 가 투잡 화면과 함께 부른다)
export const hook = {
  scene: (c, sc, done) => sc.onChoose === "cs_cls" && sc.cls === 1 && CS.rpgLive(c.S) && dirScene(c, sc, done),
  sceneEnd: (c, sc, done) => sc.onChoose === "cs_cls" && sc.cls === 2 && CS.rpgLive(c.S) && open(c, { lit: "cls2", done }),
};
