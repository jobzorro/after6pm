 
 
import tarot from "./tarot.js";
import webnovel from "./webnovel.js";
import tutoring from "./tutoring.js";
import chicken from "./chicken.js";
import vibe from "./vibe.js";
import club from "./club.js";  
import petsit from "./petsit.js";  
import carwash from "./carwash.js";  
import buying from "./buying.js";  
import pioneer from "./pioneer.js";  
import { CLUB1_ON, PETSIT_ON, CARWASH_ON, BUYING_ON, PIONEER_ON, SIDEJOBS, HOBBIES, SIDE_ITEMS } from "../defs.js";
if (!CARWASH_ON || !carwash) delete SIDEJOBS.carwash;
else for (const k of ["camp", "run"]) if (HOBBIES[k]?.jobs && !HOBBIES[k].jobs.includes("carwash")) HOBBIES[k].jobs.push("carwash");  
if (!BUYING_ON || !buying) delete SIDEJOBS.buying;
if (!PIONEER_ON || !pioneer) { delete SIDEJOBS.pioneer; if (SIDE_ITEMS) delete SIDE_ITEMS.pioneer; }
else if (!CLUB1_ON) for (const k of ["board", "code", "write", "flower"]) if (HOBBIES[k]?.jobs && !HOBBIES[k].jobs.includes("pioneer")) HOBBIES[k].jobs.push("pioneer");  
if (CLUB1_ON) {  
  for (const k of ["wine", "board", "book", "photo"]) if (HOBBIES[k]?.jobs && !HOBBIES[k].jobs.includes("club")) HOBBIES[k].jobs.push("club");
  Object.assign(SIDEJOBS.club, { inc: "첫해엔 적자도 흔하다 · 회원 20명이면 월 0~30만", hint: "와인·보드게임·독서·사진 모임에서, 모임을 직접 여는 사람들에게서" });
}
if (!PETSIT_ON) { delete SIDEJOBS.petsit; for (const h of Object.values(HOBBIES)) if (h.jobs) h.jobs = h.jobs.filter((j) => j !== "petsit"); }  
export const PLUGINS = [tarot, webnovel, tutoring, chicken, vibe, club, PETSIT_ON ? petsit : null, CARWASH_ON ? carwash : null, BUYING_ON ? buying : null, PIONEER_ON ? pioneer : null].filter(Boolean);
