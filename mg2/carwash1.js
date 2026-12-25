// 미니게임 1탄(carwash1) "토요일 아침 세 대": 지하 주차장에서 세 대를 닦는다. 한 대에 18·21·24초(차가 클수록 길고, 능력치가 높으면 더 길다).
// 얼룩을 톡 누르면 닦인다. 규칙은 셋.
//   1) 위에서 아래로: 지붕 → 유리 → 옆면 → 아랫단 → 휠. 위가 남았는데 아래를 누르면 물이 흘러 순서 실수.
//   2) 타월은 따로: 도장은 도장 타월, 휠은 휠 타월. 휠 타월로 도장을 닦으면 흠집. 도장 타월로 휠을 닦으면 그 타월이 더러워진다.
//   3) 도장 타월은 여섯 번 쓰면 간다(타월 갈기). 더러운 타월로 닦으면 흠집.
// 점수 = 닦은 곳 50% + 흠집 없이 30% + 순서 20%. 차는 사진 세 장(web/img/mg/cw_*.webp, 2:3 세로, 12-25 대표 "진짜 차로"). 사진을 못 받으면 같은 자리에 CSS 차를 그린다(.nop).
// mg.js 와 서로 불러 쓰므로, 맨 위에서는 불러온 것을 바로 쓰지 않는다(함수 안에서만).
import { frame, SFX, tone, vib, rnd, pick, shuffle, clamp, RM } from "../mg.js";

const PER = [18, 21, 24], HIT = 20, FRESH = 6, SWAP = 0.5; // 차마다 시간(초. 11-28 QA: 30초는 헐거워 보통 솜씨로 2~5초 남게 줄임), 얼룩을 잡는 반지름(px), 도장 타월 한 장으로 닦는 횟수, 타월 가는 시간(초)
const ZN = ["지붕", "유리", "옆면", "아랫단", "휠"];
// 구역 자리: 사진 원본(1024×1536) 픽셀. zb = 지붕 · 유리 · 옆면 · 아랫단 [x, y, 너비, 높이], wh = 바퀴 가운데 [x, y], r = 바퀴 반지름, xs · ys = 구역마다 얼룩 자리(이웃 구역 얼룩과 엇갈리게 놓았다)
const PX = 10.24, PY = 15.36;
const CARS = [
  { n: "경차", own: "302호", img: "cw_mini", c: "#a9dcc8", g: "#54615f", sp: [2, 2, 3, 2, 2], zb: [[400, 506, 470, 30], [250, 540, 600, 140], [50, 690, 920, 180], [270, 880, 500, 44]], wh: [[163, 902], [873, 902]], r: 88, xs: [[545, 745], [455, 690], [330, 600, 860], [400, 640]], ys: [522, 610, 765, 900] },
  { n: "세단", own: "1104호", img: "cw_sedan", c: "#e9ebee", g: "#4b5257", sp: [3, 2, 4, 2, 2], zb: [[425, 586, 350, 26], [330, 612, 450, 84], [40, 700, 940, 130], [285, 844, 435, 38]], wh: [[200, 843], [805, 843]], r: 72, xs: [[470, 600, 730], [530, 665], [130, 390, 630, 900], [400, 610]], ys: [599, 658, 748, 862] },
  { n: "수입 SUV", own: "2001호", img: "cw_suv", c: "#1c2f63", g: "#3c4650", sp: [3, 3, 4, 3, 2], zb: [[450, 516, 440, 28], [320, 546, 580, 92], [20, 648, 980, 150], [295, 808, 410, 38]], wh: [[172, 825], [822, 825]], r: 88, xs: [[530, 670, 800], [455, 605, 855], [100, 370, 610, 940], [365, 500, 635]], ys: [530, 596, 712, 829] },
];
const PIC = (k) => `img/mg/${k}.webp`;
const GOODM = ["\"작업 전 사진까지 보내 주셨네요. 다음 달도 같은 주에 부탁드려요.\"", "\"유리에 물자국이 하나도 없네요. 옆집에도 말해 둘게요.\"", "\"휠이 새 차 같아요. 토요일 아침에 이걸 다 하셨다고요?\""];
const BADM = ["\"보닛에 잔흠집이 보이는데요… 원래 있던 건가요?\"", "\"아랫단에 물자국이 남았네요. 다음에는 신경 써 주세요.\"", "\"한 대는 덜 닦인 것 같아요. 시간이 모자라셨나 봐요.\""];

export const GAME = {
  key: "carwash1", base: "carwash", jc: "#6fc3ff", n: "토요일 아침 세 대", desc: "지하 주차장에 세 대! 위에서 아래로, 휠은 맨 마지막에 닦아요",
  how: [
    "처음엔 <b>리허설</b>로 한 번 해 보고 시작해요. <b>얼룩을 톡</b> 누르면 닦여요. 세 대예요. 한 대에 18~24초, 큰 차일수록 조금 더 줘요.",
    "<b>위에서 아래로</b> 닦아요. 지붕 → 유리 → 옆면 → 아랫단 → 휠. 위가 남았는데 아래를 누르면 물이 흘러요.",
    "<b>휠은 휠 타월</b>로, 나머지는 <b>도장 타월</b>로 닦아요. 도장 타월은 여섯 번 쓰면 <b>타월 갈기</b>. 더러운 타월은 흠집을 내요.",
  ],
  steps: () => [["⬇️", "위에서 아래로"], ["🧽", "타월은 따로"], ["✨", "흠집 없이"]],
  css: `
.mg-carwash1 .cw-st{background:linear-gradient(#3a3d40 0 50%,#6b7073 50% 100%)!important;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
.mg-carwash1 .cw-tag{position:absolute;left:8px;top:8px;z-index:6;background:#000a;color:#f2efe6;border-radius:9px;padding:4px 9px;font-size:12px;font-weight:800;pointer-events:none}
.mg-carwash1 .cw-tag b{color:#6fc3ff}
.mg-carwash1 .cw-car{position:absolute;left:0;right:0;top:50%;aspect-ratio:2/3;transform:translateY(-49%);transition:transform .45s ease,opacity .3s}
.mg-carwash1 .cw-car.out{transform:translate(100%,-49%);opacity:0}.mg-carwash1 .cw-car.in{transform:translate(-100%,-49%);opacity:0;transition:none}
.mg-carwash1 .cw-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none;filter:saturate(calc(.62 + .4*var(--q,0))) brightness(calc(.78 + .24*var(--q,0)));transition:filter .4s}
.mg-carwash1 .cw-z,.mg-carwash1 .cw-wh{position:absolute;border-radius:12px}
.mg-carwash1 .cw-wh{aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);z-index:2}
.mg-carwash1 .cw-z.cur,.mg-carwash1 .cw-wh.cur{outline:2px dashed #fffc;outline-offset:3px;background:#fff1}
.mg-carwash1 .nop .cw-ph{display:none}.mg-carwash1 .nop .cw-z{background:var(--c)}.mg-carwash1 .nop .cw-z.z1{background:var(--g)}.mg-carwash1 .nop .cw-z.z3{background:#20242b}
.mg-carwash1 .nop .cw-wh{background:radial-gradient(circle,#cfd6de 0 26%,#6b7480 27% 38%,#15181c 39% 100%)}
.mg-carwash1 .cw-z.shine::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(100deg,#fff0 30%,#fffb 50%,#fff0 70%) no-repeat -120% 0/60% 100%;animation:cwgl .7s ease-out forwards}
.mg-carwash1 .cw-z.shine::after,.mg-carwash1 .cw-wh.shine::after{content:"✨";position:absolute;right:4px;top:-6px;font-size:14px;animation:cwtw .8s ease-out forwards}
.mg-carwash1 .cw-scr{position:absolute;width:26px;height:2px;background:#fff;opacity:.85;transform:rotate(-24deg);box-shadow:5px 5px 0 #fff9;z-index:3;pointer-events:none}
.mg-carwash1 .cw-sp{position:absolute;z-index:4;width:36px;height:36px;margin:-18px 0 0 -18px;background:url(data:image/webp;base64,UklGRqgFAABXRUJQVlA4WAoAAAAQAAAAVwAAVwAAQUxQSPwDAAABoIVt29nY+pZt27Zt27ZtG9u2bdveezyr7Wo4bYppU6VIp0n9H89q2vzN9klETAD8e/6bZhWM1CpYRJONtMnsE7hGmuSMxj1FmmQLS/wHmvSIxUaBRteH/xqOvTJemz50+N2MRrSfvWPLlBG7P9MV3Ldh9YM2CSX52dpwSGckCYI2W61mhja5Ewh5r2rCiALGarfZnUIwKPB2u0dKSo7DmnCGtHkEwR+OpZKyKHh8IdHLHe2pAa2/MblFSY6lEUIoJVeJYsDNfbJr1mCAYwT5ZB4NN1gDcaQ0FY/4nSbjBw+tnGMwmY15tJjiZZRtNMBztOHpTd+R1OtYrVRUb/oTliDKPhH22ln9+i69AGs9QzTIUHPCVcLiT+cApSWfjdgPmBMcewQA6s9ZvuLY14wjhHJcxdPncNtPGtsDwPlyI8la3RLKdUIwXcMNFm0FgGMk53D5QjGU+7DtGeygf4d2J2hHQIqnkZpJ/gdFG5xem3p1V515nXGE00jtAK3IixCqVG3I/bfoylAaqS5bmihYIyOE/KqNedHI+eIIQ/c9Cs6GEEK8aq1vEpUiwlFkFXQ2+8NuUH826ZSwSNgWZcKW4GNYINeT2P3uwkQgu+JWwkfxEJllmA0kHBE8wuxmzE4abf4EFiFmchZl5aPV6X5ZX+EMpXHw/ApZGvRLcvGILtOQ3W8QJqeIQcK2Kos9hguQw2EUq6/WoN+0Vfvueo80exLqBRlQ/rVBB7lsQNA6AGjW6wxT8cPrH5ZW8JJqccepLKaXN8sJwCyoPtEuSj6OYTi3rJq/YmQWKjd8QEIICXabM5BQq8puaIVRr3lWhBCSBV9AQionXdTRBvi0X3e3NYUQSoSr5JRaYfPajs3q18Wlx5aHjAJCaTkSTSG1PY8BdBw5ohUm0Gfqpk+cgt8fklSTLZsABkwbBBg3f5e1OtzBqFreoqk1G/QfDFgPLCdYq1tMqiNZD3YDaFoXL1j4kZ62esJJNVIeekcLyMN+N3W01R2IxHOWFDjDIcjPPeUEa3X6xHhuZA9HFM3LE4DRl/Q05/BFsonHEzHRZTL+tA/yeNRzt2nOKSqSBd7J8/aK2y/vgrye99i3pbQ9mM4U4c0UQZKE/tVt7RUdx695lxGLrxqtQvxOERf76IpZy/aePbawHSgu/AO3lgAAHVe8ZfbGqsk+7v2BAADNu9QB5WMB8wbtqgHUOW7yyalERKhk7m1bDRpBftesfSeAJ81uv+C2m4i35nZs0aH/2BF5prS+jjGbWdKo++LwqrU7jxxZWlcroNe7t7578sm3Xjw2d/yM5WuXDwINbTZ88uhuteDf0ha/aEtBYab6GjOrINNf7AKtOl24QaP+twpWUDgghgEAABANAJ0BKlgAWAA+lUCZSKWxIiEvGHmyIBKJZwZwLwB/ZpT/yoP9msHETw/c+NALhJ8pfDTua/qEcNzmXpv4nmoG4bnvA+B1ikw5kOFepzdQ+gFvIn87OU6EBXQ9lw4dGED3IKy6dJdBtFEkP6IQJ56AAP7tmCEb8G5G30c/dJ+p/gvtgn5USkjLIWiZ5eOSBF5+JGRrmvp7lYHz/lt+3P4sn4ZH3v6jR+OUCHhjYrwTN3MB/wroutNRpm13Y6W6qCkYBhG1SuRDEnadHPNNscXOhVYg+QMHDpiPXqVruov2+hzanMC0ggeHRZr7A4OwoZ6NiuA3uXeXcuj7hiSD1GYPnnh3dDP30y64W16izhkIfKQmVm08v+sbCVXal26rr4Fn1f5F9W0yssbOFY5Kv+fNOmCZ3QStrSBse84QapHDL0MA94g8PlDXddBsnD6jlbvNbhI1/kh3iyOAa9Gq1qxUNiNYLIFvwxAO0hTZqfXJOaJMBPBuwZ0mkmQL9fZin7MNAAAAAA==) center/contain no-repeat;filter:drop-shadow(0 0 .7px #fff9) drop-shadow(0 1px 1px #0007);cursor:pointer}
.mg-carwash1 .cw-sp:nth-of-type(3n){background-image:url(data:image/webp;base64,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)}
.mg-carwash1 .cw-sp:nth-of-type(3n+1){background-image:url(data:image/webp;base64,UklGRrwFAABXRUJQVlA4WAoAAAAQAAAAVwAAVwAAQUxQSOwDAAABoEZt2xlJeqfP2Obatm3btm3btr07tm2zJqmw4qQ6KbsrXfX9rnTX99VX691zImIC4G/s7nUc8vTRTeJU2TJf79QiUVnTHOQMQqWELY3pQEyWEvc3g9G6j2rzxiFBmo+Q2QxAzgWgNB8kFVDFaAqXa+lqTaaDMVrcgSZ5q51FqGhdHNRUj5AsK7ILNOOr7msBvH1p67orYB6yfh1Vg1h+Bi5Yt5amfqIbU/ar47Ctm4LovtHIF52r69jMhprBAUoyrUOdx2/d3AzgfTnyST1/IJ9mm5XjjiXWFWDMqacOajSp2O6RGXXsVQ8+8tzYbdvmvnjOsEbaoxWhvEigx2uLNm1nw0JE1RSZD71/amcGHk/m9laEChF8RzCiqhtW1Euk06mEa4jbPziug22aId5LApRMwQvjanlbjiZz+UKpHQX6OdeQw8tuqemjpPNueBSJ4yWF3xXXT0YG1etn47a87WgA6KdlS3HhQhIAAwH3ZVYbwljNt/JXAgCELVcPHYFt4wYgeIvjI7xZ9fwaeJNdeDHgHrt1M56euxx/7zQtiXC32xcHkF1/F54xzzBq3Ef44180AO6jGDOPSOYlam5Tcoior99CyywPEba/G0FHfzlPypl+Sl8qHrOqhCrWjCsO6AowYJ9GYzxEuKCNvXAXgP1ZicG1ehWek6Q0qaT04SEAcDyv8bhWvY/nE6ONlMs9NRgAYEX4U1yYd+ZiiHDFYW8CGq+L5ElVHeZCKt4xyqQq9tZDaRgxwa6Q8o1vulIw+upN0SqpvHINNPpFt9/25A+ih0gn+D0bbcTTX34zPaxnSFXsed0aDa58ZSwb8XxSWeUJqH9VL0JXfxaSnTwiHReuqu/o1avIXDKOkaxUlVTV5R/fpS7SvSaHRCNWQqTbHO7Xi4c31tEbmYiTbieW0Zhf7zxpny6NdMrPIckmV3a4b26/+JQDujbQqP1PfJfVYkVSnnBtLxg6qis0cA8A+JA3E21kMpGLgMpe83nNK5Eo2xOA0p0/DknRAoGEeDYtAGPuCJt5bAVjItDc7zM9i8mPi7tTBXCnnsdSzpgM0LphXQDMsIv1VNpy6ZjFP0vNxgVBd/JOttKZaikbd3SJ/RWo7QbBJ33L6W46XyxXa8qFtGeKM2/ZCSjdnRXm7BrQdYcTHpgvqFbUS2YLhXwm6VnSitOB1r6yG7fY02sAoNcxr2xjBVmzXc9zo4bMfn0gNbOdkp+SX+4AYPjlL349nxEimq4rArP0RXoWOsVyQry0E9B370NOue+3UJjnmHUv33zhGGp2kKKtyqvQ6RYAuPDjWcvmPL8/QG+gd8Scqb2h/i7nXH3BQfA/rFZQOCCqAQAAkA4AnQEqWABYAD6RPJJIJaOhoTR3qnCwEglnBnAvEv9VlP/KAv1Wv3Dsofy1v/3cWVHVnIlsozGSw9KZ4KJRYh3GTx+wMU87Q3VdZk1vLJBk7/qkIgOVYaZMWBdCznuLzLBnfMkwZd+3zcfCqdhQQrdBdtbQfI3f3e3+CWAA/u3Yorfr1S25aN7pP1QIATv9IocXUrcfXrhS2IwioJGGcYCDAUUJkuWhmAo0WOmvTppzQPbYSBTXIEUR0kgBEykXhVcOr8IrUxGY8fXTweNn3xilpo9NvNQc6U3PXFYB+sDiM9Jv9JkFyvFFo3wrkRTrI/KW/9/RBnlllQiA+vnIDMWMvdjJQuBbUYailhUvMXl4hUsHK1zgmvnv/j79cYd+2e3tFbM4KEP7zjqjMC7cSbvxsOSatFLMMTsvm0OcY2S/nzXuLUbym7cfn8TO16X3Lv1qpe+RaYtCj5PmJNPH3nLo4fS29tXDhXGsEM93sqC8M9daGvgMK5HISECihv/JabgyiG0kVDnqWbSmc0GHZhTgKoMnMtu/dwqs+BdKTdCx1v7G0eAAAAAA)}
.mg-carwash1 .cw-sp::after{content:"";position:absolute;inset:-2px}
.mg-carwash1 .cw-sp.w{background-image:url(data:image/webp;base64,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);filter:drop-shadow(0 0 1.5px #ffb347) drop-shadow(0 0 1px #ffb347)}
.mg-carwash1 .cw-sp.off{animation:cwwipe .28s ease-out forwards;pointer-events:none}
.mg-carwash1 .cw-drip{position:absolute;z-index:3;width:5px;border-radius:3px;background:#9fd4ff;opacity:.85;animation:cwdrip .7s ease-in forwards;pointer-events:none}
.mg-carwash1 .mg-msg{top:42px}
.mg-carwash1 .cw-ban{position:absolute;left:50%;top:22%;z-index:12;transform:translate(-50%,-50%);opacity:0;font-weight:900;font-size:25px;white-space:nowrap;pointer-events:none;color:#fff;text-align:center;text-shadow:0 0 2px #000,0 3px 0 #0008}
.mg-carwash1 .cw-ban.on{animation:cwban 1.3s ease-out forwards}
.mg-carwash1 .cw-ban small{display:block;font-size:13px;margin-top:2px}
.mg-carwash1 .cw-pm{position:absolute;left:10px;right:10px;top:10%;z-index:14;background:#fffdf8;color:#2a1e2e;border-radius:12px;padding:8px 11px;box-shadow:0 4px 0 #0006;font-size:12.5px;line-height:1.45;font-weight:600;word-break:keep-all;animation:cwpop .35s cubic-bezier(.3,1.8,.5,1)}
.mg-carwash1 .cw-pm small{display:block;font-size:11px;color:#7a6f80;font-weight:700}
.mg-carwash1 .cw-pm.sad{box-shadow:0 4px 0 #0006,0 0 0 2px #ff5a6a}
.mg-carwash1 .cw-tut{position:absolute;left:8px;right:8px;bottom:8px;z-index:20;pointer-events:none;transition:opacity .3s}
.mg-carwash1 .cw-tut.off{opacity:0;visibility:hidden}
.mg-carwash1 .cw-tc{pointer-events:auto;background:#fffdf8;color:#2a1e2e;border-radius:12px;padding:8px 10px 7px;box-shadow:0 4px 0 #0006,0 0 0 2px #6fc3ff;font-size:12.5px;line-height:1.45;text-align:center;font-weight:600;word-break:keep-all;display:flex;flex-direction:column}
.mg-carwash1 .cw-tut.pop .cw-tc{animation:cwpop .35s cubic-bezier(.3,1.8,.5,1)}
.mg-carwash1 .cw-tc em{font-style:normal;align-self:center;background:#2a7fc0;color:#fff;font-size:11px;font-weight:900;padding:1px 8px;border-radius:6px;margin-bottom:3px}
.mg-carwash1 .cw-tc p{margin:0}.mg-carwash1 .cw-tc b{color:#1f6fb0}.mg-carwash1 .cw-tc b.rd{color:#d23b4b}
.mg-carwash1 .cw-tb{display:flex;justify-content:center;gap:8px;margin-top:6px}
.mg-carwash1 .cw-tb button{border:0;border-radius:9px;padding:7px 14px;font-weight:900;font-size:13px;min-height:36px;cursor:pointer}
.mg-carwash1 .cw-go{background:#2a7fc0;color:#fff;box-shadow:0 3px 0 #17507c}.mg-carwash1 .cw-skip{background:#e7e2ea;color:#5b5163}
.mg-carwash1 .cw-hand{position:absolute;z-index:21;font-size:26px;pointer-events:none;display:none;animation:cwhand .7s infinite alternate}
.mg-carwash1 .cw-hand.on{display:block}
.mg-carwash1 .mg-foot{display:flex;gap:6px}
.mg-carwash1 .mg-foot .mg-btn{flex:1;min-height:44px;font-size:12.5px;line-height:1.25;padding:5px 4px;word-break:keep-all}
.mg-carwash1 .mg-foot .mg-btn small{display:block;font-size:10.5px;font-weight:700;opacity:.85}
.mg-carwash1 .mg-foot .mg-btn.bad{box-shadow:0 0 0 2px #ff5a6a inset;animation:cwbad .5s infinite alternate}
@keyframes cwgl{to{background-position:220% 0}}
@keyframes cwwipe{to{transform:scale(1.7);opacity:0}}
@keyframes cwdrip{from{height:6px;opacity:.9}to{height:44px;opacity:0}}
@keyframes cwban{0%{opacity:0;transform:translate(-50%,-30%) scale(.8)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.06)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-70%)}}
@keyframes cwpop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
@keyframes cwhand{from{transform:translateY(0)}to{transform:translateY(7px)}}
@keyframes cwtw{from{transform:scale(.4);opacity:0}40%{transform:scale(1.3);opacity:1}to{transform:scale(1);opacity:0}}
@keyframes cwbad{from{opacity:1}to{opacity:.65}}
@media (prefers-reduced-motion:reduce){.mg-carwash1 .cw-car,.mg-carwash1 .cw-ph{transition:none}.mg-carwash1 .cw-z.shine::before{animation:none}.mg-carwash1 .cw-hand,.mg-carwash1 .mg-foot .mg-btn.bad{animation:none}}
`,
  run(host, ez, finish, skill, opts = {}) {
    const T = () => PER[ci] * ez, dbg = typeof window !== "undefined" && window.__mgdbg;
    const F = frame(host, "carwash1", "토요일 아침 세 대", "cw-st", "",
      `<button class="mg-btn on" data-tw="p">도장 타월<small></small></button><button class="mg-btn" data-tw="w">휠 타월<small>휠만 닦아요</small></button><button class="mg-btn" data-tw="x">타월 갈기<small>새 도장 타월</small></button>`);
    F.stage.insertAdjacentHTML("beforeend", `<div class="cw-car"></div><div class="cw-tag"></div><div class="cw-ban"></div>
      <div class="cw-tut off"><div class="cw-tc"><em>리허설</em><p></p><div class="cw-tb"></div></div></div><div class="cw-hand">👆</div>`);
    const st = F.stage, $ = (q) => st.querySelector(q);
    const carEl = $(".cw-car"), tag = $(".cw-tag"), ban = $(".cw-ban"), tutEl = $(".cw-tut"), tutP = $(".cw-tc p"), tutB = $(".cw-tb"), hand = $(".cw-hand");
    const bP = F.foot.querySelector('[data-tw="p"]'), bW = F.foot.querySelector('[data-tw="w"]'), bX = F.foot.querySelector('[data-tw="x"]');
    // ── 상태 ──  ph: tut 리허설 / run / gap(다음 차로) / over
    let ph = "tut", tutN = 0, ci = 0, t = 0, phT = 0, lock = 0, done = false, raf = 0, last = 0;
    let tool = "p", pUse = 0, pBad = false, spots = [], frz = false; // frz: 시험용 시계 멈춤(__mgdbg 로만 켠다)
    const S = { tot: CARS.reduce((a, c) => a + c.sp.reduce((x, y) => x + y, 0), 0), wiped: 0, scr: 0, ord: 0, cars: 0 };
    const noPic = {}; CARS.forEach((c) => { const im = new Image(); im.onerror = () => { noPic[c.img] = 1; }; im.src = PIC(c.img); }); // 다음 차 사진도 미리 받는다
    const banner = (h) => { ban.innerHTML = h; ban.classList.remove("on"); void ban.offsetWidth; ban.classList.add("on"); };
    const left = (z) => spots.filter((p) => p.z === z && !p.done).length;
    const curZ = () => { for (let z = 0; z < 5; z++) if (left(z)) return z; return -1; };
    const zEls = (z) => (z < 4 ? [carEl.querySelector(".z" + z)] : [...carEl.querySelectorAll(".cw-wh")]);
    function buildCar(i) {
      const C = CARS[i]; spots = [];
      carEl.style.setProperty("--c", C.c); carEl.style.setProperty("--g", C.g);
      const at = (x, y) => `left:${(x / PX).toFixed(2)}%;top:${(y / PY).toFixed(2)}%`;
      carEl.classList.toggle("nop", !!noPic[C.img]);
      let h = `<img class="cw-ph" alt="" draggable="false" src="${PIC(C.img)}">` + C.zb.map((b, z) => `<div class="cw-z z${z}" style="${at(b[0], b[1])};width:${(b[2] / PX).toFixed(2)}%;height:${(b[3] / PY).toFixed(2)}%"></div>`).join("") + C.wh.map(([x, y]) => `<div class="cw-wh" style="${at(x, y)};width:${(C.r * 2 / PX).toFixed(2)}%"></div>`).join("");
      C.sp.forEach((n, z) => {
        for (let k = 0; k < n; k++) {
          const [x, y] = z === 4 ? C.wh[k % 2] : [C.xs[z][k] + (rnd() - 0.5) * (z === 2 ? 44 : 16), C.ys[z] + (rnd() - 0.5) * (z === 2 ? 34 : 6)];
          spots.push({ z, x: x / PX, y: y / PY, done: false });
        }
      });
      h += spots.map((p, k) => `<i class="cw-sp${p.z === 4 ? " w" : ""}" data-k="${k}" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%"></i>`).join("");
      carEl.innerHTML = h; carEl.querySelector(".cw-ph").onerror = () => { noPic[C.img] = 1; carEl.classList.add("nop"); }; spots.forEach((p, k) => { p.el = carEl.querySelector(`[data-k="${k}"]`); });
      updHud();
    }
    function updHud() {
      const C = CARS[ci], z = curZ();
      carEl.style.setProperty("--q", spots.length ? (spots.filter((p) => p.done).length / spots.length).toFixed(2) : 0); // 닦을수록 차가 밝아진다
      tag.innerHTML = `<b>${ci + 1}/3대</b> · ${C.own} ${C.n}${z >= 0 ? ` · 지금은 ${ZN[z]}` : ""}`;
      F.sc.textContent = `흠집 ${S.scr}`;
      F.bar.style.transform = `scaleX(${ph === "run" ? clamp(1 - t / T(), 0, 1) : 1})`;
      const dirty = pBad || pUse >= FRESH;
      bP.querySelector("small").textContent = pBad ? "휠 가루가 묻었어요" : dirty ? "더러워요 · 갈아요" : `${FRESH - pUse}번 남음`;
      bP.classList.toggle("on", tool === "p"); bW.classList.toggle("on", tool === "w"); bP.classList.toggle("bad", dirty); bX.classList.toggle("on", false);
      carEl.querySelectorAll(".cur").forEach((e) => e.classList.remove("cur"));
      if (z >= 0 && ph !== "over") zEls(z).forEach((e) => e.classList.add("cur"));
    }
    function scratch(p, why) {
      S.scr++; F.miss(p.el); F.float(p.el, "흠집!", "bad"); F.msg(why);
      const m = document.createElement("i"); m.className = "cw-scr"; m.style.left = `calc(${p.x.toFixed(1)}% - 8px)`; m.style.top = `calc(${p.y.toFixed(1)}% + 14px)`; carEl.appendChild(m);
      try { SFX.scratch(0.2); } catch (e) {}
    }
    function tapSpot(k) {
      const p = spots[k]; if (!p || p.done || done || (ph !== "run" && ph !== "tut") || lock > 0) return;
      if (ph === "tut") { if (tutN !== 1) return; if (p.z !== 0) { F.msg("먼저 지붕의 얼룩을 눌러 봐요"); return; } }
      const cz = curZ();
      if (p.z > cz) { // 위가 남았다: 물이 흘러 순서 실수
        S.ord++; F.miss(null); F.float(p.el, "위부터!", "bad"); F.msg(`${ZN[cz]}부터 닦아요 · 위에서 아래로`);
        const d = document.createElement("i"); d.className = "cw-drip"; d.style.left = `${p.x.toFixed(1)}%`; d.style.top = `${p.y.toFixed(1)}%`; carEl.appendChild(d); setTimeout(() => d.remove(), 720);
        updHud(); return;
      }
      if (p.z < 4) {
        if (tool === "w") { scratch(p, "휠 타월로 도장을 닦았어요"); updHud(); return; }
        if (pBad || pUse >= FRESH) { scratch(p, "더러운 타월이에요 · 타월 갈기"); updHud(); return; }
        pUse++;
      } else if (tool === "p") { pBad = true; F.msg("도장 타월에 휠 가루가 묻었어요 · 타월 갈기"); vib([20, 30, 20]); }
      p.done = true; p.el.classList.add("off"); S.wiped++; lock = 0.12; F.hit(p.el, 1, p.z === 4 ? "#cfd6de" : "#9fd4ff");
      if (!left(p.z)) { zEls(p.z).forEach((e) => { e.classList.remove("shine"); void e.offsetWidth; e.classList.add("shine"); }); try { SFX.sweep(); } catch (e) {} }
      if (ph === "tut") { tutNext(2); updHud(); return; }
      if (curZ() < 0) carDone(true); else updHud();
    }
    function setTool(k) {
      if (done || ph === "over") return;
      if (k === "x") { if (lock > 0) return; pUse = 0; pBad = false; tool = "p"; lock = SWAP; SFX.snap(); F.msg("새 도장 타월을 꺼냈어요"); }
      else { tool = k; SFX.tok(); }
      updHud();
    }
    function carDone(clean) {
      if (ph !== "run") return; ph = "gap"; phT = 0; if (clean) S.cars++;
      banner(clean ? `${ci + 1}대 끝!<small>${CARS[ci].own} 완료</small>` : `시간 끝!<small>${CARS[ci].own}는 여기까지</small>`);
      if (clean) { SFX.ding(2 + ci); F.burst(carEl, "#9fd4ff", 14); } else SFX.fail();
      updHud();
    }
    function nextCar() {
      if (ci >= CARS.length - 1) return over();
      carEl.classList.add("out");
      setTimeout(() => {
        if (done) return; ci++; t = 0; buildCar(ci); carEl.classList.remove("out"); carEl.classList.add("in"); void carEl.offsetWidth; carEl.classList.remove("in");
        ph = "run"; phT = 0; SFX.go(); updHud();
      }, RM() ? 60 : 420);
      ph = "wait";
    }
    function over() {
      if (ph === "over") return; ph = "over"; updHud();
      const cleanR = S.tot ? S.wiped / S.tot : 0, scrN = clamp(1 - S.scr / 5, 0, 1), ordN = clamp(1 - S.ord / 5, 0, 1);
      const score = cleanR * 0.5 + scrN * 0.3 + ordN * 0.2, good = score >= 0.8, bad = S.scr >= 2 ? 0 : S.ord >= 3 ? 1 : cleanR < 0.85 ? 2 : -1;
      banner(`세 대 끝!<small>토요일 아침 9시</small>`); [784, 988, 1175].forEach((f, i) => tone(f, 0.14, "triangle", 0.08, 0, i * 0.1));
      setTimeout(() => {
        if (done) return; const pm = document.createElement("div"); pm.className = "cw-pm" + (bad >= 0 && !good ? " sad" : "");
        pm.innerHTML = `<small>고객 문자 · ${pick(CARS).own} · 방금</small>${bad >= 0 && !good ? BADM[bad] : pick(GOODM)}`; st.appendChild(pm);
        if (good) { SFX.ding(3); vib([15, 40, 15]); } else if (bad >= 0) SFX.fail();
      }, 900);
      setTimeout(() => {
        if (done) return; done = true; cancelAnimationFrame(raf);
        finish(score, `닦은 곳 <b>${S.wiped}/${S.tot}</b> · 흠집 ${S.scr} · 순서 실수 ${S.ord}`, "", [["닦은 곳", cleanR], ["흠집 없이", scrN], ["위에서 아래로", ordN]]);
      }, 3200);
    }
    // ── 리허설 ──
    const SKIP = `<button class="cw-skip" data-skip>건너뛰기</button>`;
    const handAt = (p) => { if (!p) { hand.classList.remove("on"); return; } const a = p.el.getBoundingClientRect(), b = st.getBoundingClientRect(); hand.style.left = a.left - b.left + 6 + "px"; hand.style.top = a.top - b.top + 14 + "px"; hand.classList.add("on"); };
    const tutNext = (n) => {
      tutN = n; tutEl.classList.remove("off", "pop"); void tutEl.offsetWidth; tutEl.classList.add("pop");
      if (n === 1) { tutP.innerHTML = `토요일 아침, 지하 주차장에 세 대가 기다려요.<br><b>지붕의 얼룩</b>을 톡! 위에서 아래로 닦아요.`; tutB.innerHTML = SKIP; handAt(spots.find((p) => p.z === 0)); }
      else { handAt(null); tutP.innerHTML = `좋아요! 휠은 맨 마지막에, <b>휠 타월</b>로 바꿔서 닦아요.<br>도장 타월은 여섯 번 쓰면 <b>타월 갈기</b>. <b class="rd">더러운 타월은 흠집</b>을 내요.`; tutB.innerHTML = `<button class="cw-go" data-go>첫 차 시작!</button>`; }
    };
    const startGame = () => {
      if (ph !== "tut") return; tutEl.classList.add("off"); handAt(null);
      ci = 0; t = 0; tool = "p"; pUse = 0; pBad = false; S.wiped = 0; S.scr = 0; S.ord = 0; S.cars = 0; buildCar(0);
      ph = "run"; phT = 0; banner(`1대째<small>${CARS[0].own} ${CARS[0].n} · 위에서 아래로</small>`); SFX.go(); updHud();
    };
    tutEl.addEventListener("pointerdown", (e) => { if (e.target.closest("[data-skip],[data-go]")) { e.preventDefault(); e.stopPropagation(); startGame(); } });
    // 누른 자리에서 반지름 HIT 안의 얼룩을 고른다. 이웃 구역과 겹치는 자리에서는 지금 닦을 구역의 얼룩이 먼저다(11-28 QA: 지붕을 눌렀는데 유리가 잡히던 것)
    const pickAt = (cx, cy) => {
      const cz = curZ(); let best = -1, bd = 1e9, bz = false;
      spots.forEach((p, k) => { if (p.done) return; const q = p.el.getBoundingClientRect(), d = Math.hypot(cx - (q.left + q.width / 2), cy - (q.top + q.height / 2)); if (d > HIT) return; const inz = p.z === cz; if ((inz && !bz) || (inz === bz && d < bd)) { best = k; bd = d; bz = inz; } });
      return best;
    };
    carEl.addEventListener("pointerdown", (e) => { const k = pickAt(e.clientX, e.clientY); if (k < 0) return; e.preventDefault(); tapSpot(k); });
    F.foot.addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-tw]"); if (!b) return; e.preventDefault(); if (ph === "tut") { F.msg("리허설이 끝나면 쓸 수 있어요"); return; } setTool(b.dataset.tw); });
    // ── 매 프레임 ──
    const loop = (now) => {
      if (done) return;
      if (!last) last = now;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; phT += dt; if (lock > 0) lock -= dt;
      if (ph === "tut") { if (tutN === 0 && (opts.retry || phT > 0.4)) { if (opts.retry) startGame(); else tutNext(1); } }
      else if (ph === "run") { if (!frz) t += dt; F.bar.style.transform = `scaleX(${clamp(1 - t / T(), 0, 1)})`; if (t >= T()) carDone(false); }
      else if (ph === "gap") { if (phT > 1.0) nextCar(); }
      raf = requestAnimationFrame(loop);
    };
    if (dbg) dbg.carwash1 = {
      S, st: () => ({ ph, ci, t: +t.toFixed(2), tool, pUse, pBad, left: spots.filter((p) => !p.done).length, wiped: S.wiped, scr: S.scr, ord: S.ord }),
      tap: (k) => { lock = 0; tapSpot(k); }, tool: (k) => { lock = 0; setTool(k); }, start: startGame, freeze: (v) => { frz = !!v; }, spots: () => spots.map((p) => ({ z: p.z, done: p.done })),
      // 시험용: 지금 차를 규칙대로 다 닦는다
      auto: () => {
        if (ph === "tut") startGame();
        for (let z = 0; z < 5; z++) spots.forEach((p, k) => { if (p.z !== z || p.done || ph !== "run") return; lock = 0; if (z < 4) { if (pBad || pUse >= FRESH) setTool("x"); else if (tool !== "p") setTool("p"); } else if (tool !== "w") setTool("w"); lock = 0; tapSpot(k); });
      },
    };
    buildCar(0);
    raf = requestAnimationFrame(loop);
  },
};
