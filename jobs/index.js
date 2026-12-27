 
 
import tarot from "./tarot_ui.js";
import webnovel from "./webnovel_ui.js";
import tutoring from "./tutoring_ui.js";
import chicken from "./chicken_ui.js";
import vibe from "./vibe_ui.js";
import club from "./club_ui.js";  
import petsit from "./petsit_ui.js";  
import carwash from "./carwash_ui.js";  
import buying from "./buying_ui.js";  
import pioneer from "./pioneer_ui.js";  
import { PETSIT_ON, CARWASH_ON, BUYING_ON, PIONEER_ON } from "../engine/defs.js";
export const UI_PLUGINS = [tarot, webnovel, tutoring, chicken, vibe, club, PETSIT_ON ? petsit : null, CARWASH_ON ? carwash : null, BUYING_ON ? buying : null, PIONEER_ON ? pioneer : null].filter(Boolean);
