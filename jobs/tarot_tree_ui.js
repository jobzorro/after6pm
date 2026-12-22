// 타로 스킬 트리: 공통 화면(tree_ui.js)에 타로 자료를 끼운다. 그림은 web/img/tr(art/tools/make_tr.py)
import * as TR from "../engine/jobs/tarot.js";
import * as TT from "../engine/tr_tree.js";
import { make, isOpen as anyOpen, back as anyBack } from "./tree_ui.js";
const T = make({
  key: "tarot", def: TT.TR_TREE, img: "img/tr", glow: { couns: "#4fc3e8", proph: "#b169ff", cont: "#ff8038", shop: "#3fd084" },
  ic: { root: ["shop", 13], base: [13, 14, 15].map((i) => ["couns", i]), grp: [["proph", 13], ["proph", 14], ["proph", 15], ["cont", 13], ["cont", 14], ["cont", 15]] },
  root: "타로 리더", title: "타로 스킬 트리", ask: "간판을 고른다", ask1: "간판에 적을 한 줄을 고른다", gate: "새 간판을 달았다", gateBan: "새 간판", pick: TT.CLS_TXT.pick,
  st: (S) => S.tarot?.rpg?.tr, free: TR.treeFree, full: TR.treeFull, take: TR.treeTake,
});
export const css = T.css, card = T.card, open = T.open, dirScene = T.dirScene, iconCss = T.iconCss, hasIcon = T.hasIcon, isOpen = anyOpen, back = anyBack;
