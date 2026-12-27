 
import * as INS from "../engine/insta.js";
import * as IGT from "../engine/ig_tree.js";
import { make } from "./tree_ui.js";
const T = make({
  key: "insta", def: IGT.IG_TREE, img: "img/igt", glow: { info: "#4fc3e8", mood: "#ff6fb0", deal: "#b169ff", com: "#3fd084" }, ix: (id) => +id.slice(1) - 1,
  ic: { root: ["com", 13], base: [13, 14, 15].map((i) => ["info", i]), grp: [["mood", 13], ["mood", 14], ["mood", 15], ["deal", 13], ["deal", 14], ["deal", 15]] },
  root: "인별 계정", title: "인별 스킬 트리", ask: "소개 첫 줄을 고른다", ask1: "프로필에 적을 한 줄을 고른다", gate: "소개 첫 줄을 새로 썼다", gateBan: "새 소개", pick: IGT.CLS_TXT.pick,
  st: (S) => S.ins?.rpg?.tr, free: INS.treeFree, full: INS.treeFull, take: INS.treeTake,
});
export const { css, card, open, dirScene } = T;
 
export const hook = {
  scene: (c, sc, done) => sc.onChoose === "ig_cls" && sc.cls === 1 && INS.rpgOn(c.S) && dirScene(c, sc, done),
  sceneEnd: (c, sc, done) => sc.onChoose === "ig_cls" && sc.cls === 2 && INS.rpgOn(c.S) && open(c, { lit: "cls2", done }),
};
