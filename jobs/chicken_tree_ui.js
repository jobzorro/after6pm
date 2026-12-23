// 12-23 치킨집 스킬 트리: 공통 화면(tree_ui.js)에 치킨 자료를 끼운다. 그림은 web/img/ckt(목록 docs/design/ck_tree_icons.md)
import * as CH from "../engine/jobs/chicken.js";
import * as CKT from "../engine/ck_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "chicken", def: CKT.CK_TREE, img: "img/ckt", glow: { taste: "#ffb13d", quick: "#ff5a4d", chain: "#4fa8ff" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["taste", 0], base: [13, 14, 15].map((i) => ["taste", i]), grp: [["quick", 13], ["quick", 14], ["quick", 15], ["chain", 13], ["chain", 14], ["chain", 15]] },
  root: "치킨집 사장", title: "치킨집 스킬 트리", ask: "수첩 첫 줄을 고른다", ask1: "수첩에 적을 한 줄을 고른다", gate: "명함을 새로 찍었다", gateBan: "새 명함", pick: CKT.CLS_TXT.pick,
  st: (S) => (CKT.ON ? S.chicken?.tr : null), free: CH.treeFree, full: CH.treeFull, take: CH.treeTake,
});
export const { css, card, open, dirScene } = T;
