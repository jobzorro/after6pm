// 12-23 구매대행 스킬 트리: 공통 화면(tree_ui.js)에 구매대행 자료를 끼운다. 그림은 web/img/byt(칸 id 의 번호가 그림 번호, 목록 docs/design/by_tree_icons.md)
import * as BT from "../engine/by_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "buying", def: BT.BY_TREE, img: "img/byt", glow: { hand: "#ffb347", team: "#5aa9ff" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["hand", 13], base: [["hand", 14], ["hand", 15], ["team", 13]], grp: [["hand", 15], ["team", 13], ["team", 14], ["team", 15], ["hand", 14], ["hand", 4]] },
  root: "밤 열한 시의 상자", title: "구매대행 스킬 트리", ask: "명함 뒷면 한 줄을 고른다", ask1: "명함 뒷면에 적을 한 줄을 고른다", gate: "명함을 새로 팠다", gateBan: "새 명함", pick: BT.CLS_TXT.pick,
  st: (S) => BT.stOf(S.buying), free: BT.treeFree, full: BT.treeFull, take: BT.treeTake,
});
export const { css, card, open, dirScene } = T;
