 
 
 
 
 
 
 
import * as D from "./defs.js";
import * as SYN from "./syn.js";
import { addMoney, won, txPick } from "./core.js";  
import { deskStage } from "./cs.js";  

export const scOn = (job) => !!D.SIDECOST_ON && !!D.SIDE_ITEMS?.[job];
export const scLabels = () => Object.values(D.SIDE_ITEMS || {}).map((x) => x.label);
export const scSum = (M) => (D.SIDECOST_ON ? scLabels().reduce((a, k) => a + (M.exp?.[k] || 0), 0) : 0);  
const S = (s) => { if (!s.mk) s.mk = { evT: -99, seen: {}, list: [] }; return (s.mk.sc ||= { eq: {}, eqW: {} }); };
const r1 = (x) => Math.round(x * 10) / 10;
export const fixAt = (f, stage) => (Array.isArray(f) ? f[Math.max(0, Math.min(f.length, stage || f.length) - 1)] : f);  

const inc = (s, k) => s.month?.inc?.[k] || 0;
function delta(s, k, now) { const N = (S(s).n ||= {}), prev = N[k] ?? now; N[k] = Math.max(prev, now); return Math.max(0, now - prev); }  
 
const COUNT = {
  cs(s) {
    const cs = s.cs, V = S(s); if (!cs) return null;
    const now = Math.floor(cs.reviews || 0), prev = V.rv ?? now; V.rv = Math.max(prev, now);  
    if (!cs.open) return null;
    const free = SYN.on(s, "cs_room");  
    return { stage: D.CSDESK_ON ? deskStage(s) : 0, cases: cs.c2?.cases?.length || 0, rooms: free ? 0 : (cs.groupT === s.t ? 1 : 0) + (cs.seminarT === s.t ? 1 : 0), mocks: cs.mMock || 0,
      reviews: Math.max(0, now - prev), direct: Math.max(0, (s.month?.inc?.["컨설팅"] || 0) - (cs.mKm || 0)) };
  },
  tutoring(s) { const T = s.tutoring, n = T?.studs?.length || 0; return T && (n || T.reviews) ? { studs: n } : null; },
  insta(s) { const I = s.ins; if (!I) return null; const n = (I.posts || 0) + (I.reels || 0); return n ? { posts: delta(s, "ig", n), rev: inc(s, "인별 수익") } : null; },
  vibe(s) { const V = s.vibe; if (!V || !(V.delivered || V.apps?.length)) return null; return { appRev: inc(s, "바이브코딩 구독 매출"), hasApp: V.apps?.length ? 1 : 0, newApps: delta(s, "vb", V.appMade || 0) }; },
  tarot(s) { const T = s.tarot; return T && T.lv >= 3 && T.started >= 0 ? { booths: inc(s, "타로 부스") > 0 ? 1 : 0, lease: T.room === "lease" ? 1 : 0 } : null; },  
  webnovel(s) { const W = s.webnovel; return W && (W.work || W.works?.length) ? {} : null; },
  pr(s) { const n = (s.pr?.rooms || []).filter((x) => x.status === "open").length; return n ? { rooms: n, rev: inc(s, "파티룸 매출") } : null; },
  airbnb(s) { const L = (s.ab?.units || []).filter((u) => u.last); return L.length ? { units: L.length, stays: L.reduce((a, u) => a + (u.last.stays || 0), 0), rev: inc(s, "에어씨앤씨 매출") } : null; },
  ucafe(s) { const n = s.uc?.stores?.length || 0; return n ? { stores: n } : null; },
  chicken(s) { const n = s.chicken?.stores?.length || 0; return n ? { stores: n } : null; },
  petsit(s) { const C = s.petsit; return C && (C.homes?.length || C.g?.place) ? { visits: (C.homes || []).reduce((a, h) => a + (h.done || 0), 0), site: C.g?.place ? 1 : 0 } : null; },
  buying(s) { const B = s.buying; return B && B.mode >= 2 ? { orders: B.last?.ord || 0 } : null; },  
  carwash(s) { const C = s.carwash, L = C?.last; return C && (C.bases?.length || C.place) ? { runs: C.runs || 0, cars: (L?.mine || 0) + (L?.staffCars || 0) } : null; },
  pioneer(s) { const T = s.pioneer, g = T?.groups?.[0]; return g?.made ? { stage: T.g || 1, meets: T.last?.meets || 0, rev: ["참가비", "체험비", "소품", "클래스", "키트", "워크숍·강연", "책·영상·자문", "작품", "구독", "의뢰", "지도"].reduce((a, k) => a + inc(s, "취미 개척 " + k), 0) } : null; },  
  club(s) { const C = s.club; return C?.kind && C.members ? { runs: C.last?.hosted || 0, members: C.members, helps: C.members > 20 ? (C.last?.hosted || 0) * Math.ceil((C.members - 20) / 10) : 0, rev: inc(s, "모임 회비") } : null; },
};

 
export function sideItems(s, job) {
  const T = D.SIDE_ITEMS?.[job], C = T && COUNT[job]?.(s); if (!C) return [];
  const pi = SYN.pi(s), out = [];
  for (const it of T.items) {
    const v = it.fix !== undefined ? fixAt(it.fix, C.stage) * pi : it.per ? (C[it.per] || 0) * it.v * pi : it.rate ? (C[it.of] || 0) * it.rate : 0;  
    if (v >= 0.05) out.push([it.n5 && s.pioneer?.wy && s.pioneer.wy.k !== "teach" ? it.n5 : it.n, r1(v)]);  
  }
  return out;
}

 
export function charge(s, job, disc) {  
  if (!scOn(job)) return 0;
  const V = S(s), L = sideItems(s, job).map(([n, v]) => [n, disc ? r1(v * (1 - disc)) : v]), tot = r1(L.reduce((a, [, v]) => a + v, 0));
  (V.last ||= {})[job] = [...L, ...(V.add?.[job] || [])]; if (V.add) delete V.add[job];  
  if (tot > 0) { s.cash -= tot; addMoney(s, "exp", D.SIDE_ITEMS[job].label, tot); }
  return tot;
}

 
export function noteOwn(s, label, L) { const V = S(s); (V.own ||= {})[label] = (L || []).filter(([, v]) => v >= 0.05).map(([n, v]) => [n, r1(v)]); }
export function ownRows(s, M, receipt) { for (const [k, L] of Object.entries(s.mk?.sc?.own || {})) if (M.exp[k] && L.length) (receipt.sc ||= {})[k] = L; }

 
export const EQ_TEXT = {
  cs: {
    ask: ["노트북이 버벅인다", "화상 상담 중에 화면이 멈췄다. 멘티 얼굴이 굳은 채로 10초. 다시 접속하니 채팅창에 \"선생님, 끊겼어요\"가 세 줄 올라와 있다.\n\n자소서 파일 스무 개를 띄우면 팬이 비행기 소리를 낸다."],
    askV: [["팬 소리가 상담을 덮는다", "멘티가 말을 멈추고 물었다. \"선생님, 뒤에 청소기 돌리세요?\" 노트북 팬 소리였다.\n\n자소서 파일 하나를 여는 데 한참이 걸린다."], ["배터리가 20분을 못 간다", "카페에서 첨삭을 하다 화면이 어두워졌다. 충전기를 꽂을 자리를 찾아 세 번 자리를 옮겼다.\n\n산 지 몇 해 된 노트북이다."]],
    dead: ["노트북이 안 켜진다", "전원 버튼을 눌러도 화면이 까맣다. 충전기를 바꿔 꽂아도 그대로다.\n\n오늘 저녁 상담이 세 건이다."],
    new: "새 노트북은 조용하다. 충전기는 집에 두고 다닌다. 파일 스무 개가 한 번에 열린다. 카드 명세서도 한 번에 열렸다.",
    newV: { 1: "이번 것은 소리가 없다. 켜진 줄 모르고 전원을 두 번 눌렀다. 멘티가 오늘은 청소 안 하시냐고 묻는다.", 2: "충전기를 집에 두고 카페에 갔다. 상담 네 건이 끝났는데 반이 남았다. 커피는 네 잔을 시켰다.", dead: "3초 만에 켜졌다. 저녁 상담 세 건은 휴대폰으로 했다. 멘티 셋이 내 턱만 보고 갔다." },
    used: "전 주인이 붙여 둔 스티커 자국이 남아 있다. 그래도 상담 한 번은 끝까지 버틴다.",
    usedV: { 1: "팬이 돌기는 도는데 선풍기쯤이다. 청소기에서 선풍기면 많이 왔다. 뚜껑에 전 주인 이름표가 붙어 있다.", 2: "배터리가 두 시간은 간다. 화면 구석에 까만 점이 하나 있다. 첨삭하다가 자꾸 마침표인 줄 안다.", dead: "켜진다. 그거면 됐다. 바탕화면에 '이력서_최종' 폴더가 남아 있다. 안 열어 보고 지우려다 열어 봤다. 고칠 데가 세 군데 있다." },
    wait: "받침대에 손선풍기를 붙이고 충전기를 꽂아 뒀다. 이제 상담 중에는 노트북도 나도 못 움직인다.",
    waitV: { 1: "상담 전에 노트북을 창가에서 20분 식힌다. 멘티한테는 준비 시간이라고 했다. 준비는 노트북이 한다.", 2: "콘센트 있는 자리만 찾아다닌다. 동네 카페 아홉 곳의 콘센트 자리를 다 외웠다. 메뉴는 아직 모른다." },
  },
  tutoring: {
    ask: ["펜이 반 박자 늦다", "화면에 그은 선이 손보다 반 박자 늦게 따라온다. 학생이 물었다. \"쌤, 그거 6이에요 0이에요?\"\n\n태블릿을 산 지 벌써 몇 해다."],
    askV: [["화면에 금이 갔다", "필기하던 펜 끝이 금 위에서 자꾸 미끄러진다. 학생이 물었다. \"쌤, 화면에 거미줄 있어요.\""], ["충전이 반만 된다", "수업 두 개를 하고 나면 태블릿이 뜨끈하게 식어 간다. 세 번째 수업은 충전기에 묶인 채로 했다."]],
    dead: ["태블릿이 꺼졌다", "수업 시작 5분 전. 태블릿 화면에 세로줄이 가더니 꺼졌다. 다시 켜지지 않는다.\n\n오늘은 공책을 카메라에 비추며 버텼다."],
    new: "선이 손끝에 붙는다. 학생이 먼저 알아봤다. \"오, 쌤 글씨 예뻐졌다.\"",
    newV: { 1: "화면이 매끈하다. 학생이 거미는 어디 갔냐고 묻는다. 이사 갔다고 했다.", 2: "수업 세 개를 하고도 배터리가 반이나 남았다. 학생이 먼저 방전됐다.", dead: "켜자마자 첫 수업을 했다. 학생이 공책 때가 더 좋았단다. 그때는 답이 비쳐 보였단다." },
    used: "모서리가 조금 찍혀 있다. 그래도 6은 6으로 써진다.",
    usedV: { 1: "금은 없는데 스티커 자국이 있다. 별 모양이다. 학생이 자꾸 그 별 옆에 답을 써 달라고 한다.", 2: "충전은 끝까지 된다. 끝까지 되는 데 다섯 시간 걸린다. 자기 전에 꽂으면 된다.", dead: "켜진다. 배경 화면이 공룡인데 바꾸는 데를 못 찾았다. 오늘도 공룡 배 위에 식을 썼다. 학생 집중력이 좋아졌다." },
    wait: "숫자를 크게 쓰기로 했다. 한 화면에 세 줄밖에 안 들어간다.",
    waitV: { 1: "금이 안 간 구석에만 쓰기로 했다. 한 화면에 두 줄 들어간다.", 2: "콘센트 옆에 붙어 앉아 수업한다. 학생이 내 뒤 벽지 무늬를 다 외웠다." },
  },
  insta: {
    ask: ["사진이 뿌옇다", "카페 창가에서 찍은 컷이 전부 뿌옇다. 렌즈를 닦아도 그대로다. 옆자리 사람은 같은 커피를 찍고 있는데 김까지 선명하다."],
    askV: [["초점이 자꾸 엇나간다", "음식 사진의 초점이 접시 뒤 벽지에 맞는다. 다섯 장을 찍으면 한 장이 겨우 쓸 만하다.\n\n협찬사가 원본 파일을 달라고 했다."], ["셔터가 한 박자 늦다", "웃는 얼굴을 찍으려는데 셔터가 늦게 눌린다. 사진 속 친구는 늘 웃기 직전이거나 웃은 직후다."]],
    dead: ["카메라가 떨어졌다", "셔터를 누르는데 소리가 이상했다. 렌즈가 들어간 채 나오지 않는다.\n\n협찬 촬영이 이틀 뒤다."],
    new: "첫 컷으로 앞에 있던 커피를 찍었다. 김이 한 올씩 보인다. 계정보다 커피가 더 잘 나왔다.",
    newV: { 1: "첫 컷은 김밥이다. 초점이 김밥에 맞는다. 뒤가 흐려지니 쌓아 둔 설거지도 분위기가 난다.", 2: "친구를 다시 불러 찍었다. 웃는 순간이 그대로 찍혔다. 친구는 웃기 직전 사진이 더 나았단다.", dead: "켜자마자 렌즈가 쑥 나왔다. 손목에 끈부터 채웠다. 첫 사진은 지난번에 떨어뜨린 그 바닥이다." },
    used: "전 주인이 찍은 고양이 사진 세 장이 남아 있었다. 잘 찍혀 있어서 믿음이 갔다.",
    usedV: { 1: "모서리가 까져 있다. 초점은 바로 맞는다. 내 엄지에도 바로 맞는다.", 2: "셔터가 제때 눌린다. 날짜는 고쳐도 자꾸 몇 해 전으로 돌아간다. 사진으로만 보면 내가 젊다.", dead: "렌즈가 천천히 나온다. 상자에 쪽지가 있다. '안 나오면 살살 두드려 주세요.'" },
    wait: "잘못 나온 사진에 필터를 씌웠다. '감성'이라고 적었다.",
    waitV: { 1: "음식을 벽지에 바짝 붙여 놓고 찍었다. 둘 다 또렷하다. 벽지 어디 거냐는 댓글이 달렸다.", 2: "셋을 세고 넷에 웃으라고 했다. 친구는 다섯에 웃었다." },
  },
  vibe: {
    ask: ["빌드가 안 끝난다", "버튼을 누르고 커피를 내려 왔는데 막대가 절반이다. 마셔도 절반이다. 노트북 바닥은 계란을 익힐 만큼 뜨겁다."],
    askV: [["팬이 이륙한다", "에디터 창 두 개에 브라우저 하나. 노트북 팬이 비행기처럼 돈다. 옆자리 사람이 이어폰을 꼈다."], ["저장할 때마다 멈춘다", "저장을 누르면 화면이 3초씩 얼어붙는다. 그 3초 동안 무엇을 고치려 했는지 잊는다."]],
    dead: ["노트북이 안 켜진다", "새벽에 저장을 누른 순간 화면이 꺼졌다. 전원을 눌러도 까맣다.\n\n납품은 모레다."],
    new: "막대가 한 번에 끝까지 찼다. 커피를 내릴 시간이 없어졌다.",
    newV: { 1: "팬이 안 돈다. 옆자리 사람이 이어폰을 뺐다. 이번에는 내 자판 소리가 크단다.", 2: "저장을 누르자마자 끝났다. 3초가 남아서 무엇을 고치려 했는지 다 기억났다. 고칠 게 많다.", dead: "까만 화면 대신 바탕화면이 떴다. 새벽에 저장한 줄 알았던 것은 저장이 안 돼 있다." },
    used: "키보드 한 줄이 닳아 글자가 안 보인다. 어차피 안 보고 친다.",
    usedV: { 1: "팬이 도는데 비행기는 아니고 마을버스쯤이다. 옆자리 사람이 이어폰을 한쪽만 뺐다.", 2: "저장은 바로 된다. 그 대신 켤 때마다 전 주인 이름으로 인사한다. 고치는 데를 못 찾아서 나도 같이 인사한다.", dead: "또 까말까 봐 켜 놓고 등을 돌렸다. 시동 소리가 나서 돌아봤다. 화면이 까맣다. 전 주인이 배경을 까맣게 해 놨다." },
    wait: "창을 절반 닫고 다시 눌렀다. 막대가 조금 더 성실해졌다.",
    waitV: { 1: "에디터 창을 하나로 줄였다. 팬이 조금 낮게 난다. 옆자리 사람은 아직 이어폰을 안 뺐다.", 2: "저장하기 전에 고칠 것을 손등에 적기로 했다. 손등이 모자라서 저장을 덜 한다." },
  },
  webnovel: {
    ask: ["'ㅇ'이 안 눌린다", "키보드의 'ㅇ'이 두 번에 한 번만 눌린다. 주인공이 \"아니\"라고 해야 할 자리에 \"ㅏ니\"라고 했다.\n\n이 노트북으로 쓴 글자가 백만 자가 넘는다."],
    askV: [["화면이 깜빡인다", "원고 창이 1초에 한 번씩 깜빡인다. 오래 보면 문장도 같이 깜빡이는 것 같다.\n\n이 노트북으로 쓴 화가 수백 화다."], ["자판이 끈적하다", "커피를 한 번 쏟은 뒤로 스페이스바가 끈적하게 올라온다. 띄어쓰기가 한 박자씩 늦는다."]],
    dead: ["노트북이 안 켜진다", "마감 세 시간 전, 화면이 꺼졌다. 원고는 다행히 올려 둔 데까지 남아 있다.\n\n나머지는 휴대폰으로 썼다. 엄지가 저리다."],
    new: "모든 자음이 제 몫을 한다. 첫 문장이 조용히 들어갔다.",
    newV: { 1: "화면이 가만히 있다. 깜빡이는 건 커서뿐이다. 다음 문장을 기다리는 눈치다.", 2: "스페이스바가 제때 올라온다. 띄어쓰기가 맞으니 문장이 숨을 쉰다. 커피는 딴 방에서 마신다.", dead: "켜지는 데 4초 걸렸다. 휴대폰으로 쓴 화를 큰 화면에 띄웠다. 오타가 서른 개다. 전부 엄지가 했다." },
    used: "중고 노트북의 바탕화면에 '퇴사 계획'이라는 빈 폴더가 남아 있었다.",
    usedV: { 1: "화면은 안 깜빡이는데 조금 누렇다. 원고가 다 오래된 책처럼 보인다. 1화부터 명작 같다.", 2: "스페이스바가 잘 올라온다. 이번에는 'ㅋ' 자판만 반들반들하다. 전 주인은 즐겁게 산 모양이다.", dead: "켜지는 데 1분이 걸린다. 그 1분 동안 첫 문장을 생각한다. 켜지면 잊는다." },
    wait: "'ㅇ'이 적은 문장을 쓰기 시작했다. 문체가 바뀌었다는 댓글이 달렸다.",
    waitV: { 1: "눈을 감고 쓰기로 했다. 안 보면 안 깜빡인다. 그날 화에는 오타가 열한 개다.", 2: "스페이스바를 주먹으로 누르기로 했다. 붙어 버린 문장을 두고 숨 가쁜 문체라는 댓글이 달렸다." },
  },
  carwash: {
    ask: ["물줄기가 가늘다", "고압 세척기 물줄기가 예전만 못하다. 휠에 붙은 흙이 그대로 있다. 옆에서 보던 손님이 말했다. \"그거 물총이에요?\""],
    askV: [["호스에서 물이 샌다", "고압 호스 이음새에서 물이 새어 신발이 다 젖었다. 테이프를 감았더니 테이프도 젖었다.\n\n손님 차 옆에 물웅덩이가 생겼다."], ["모터가 쉬었다 돈다", "세척기 모터가 돌다 멈추고, 쉬었다 다시 돈다. 그 사이 거품이 차 위에서 말라 간다.\n\n오늘 예약은 아직 네 대다."]],
    dead: ["세척기가 멈췄다", "지하 주차장에서 세척기가 큰 소리를 내고 멈췄다. 호스 끝에서 물이 한 방울 떨어졌다.\n\n예약이 두 대 더 남았다."],
    new: "첫 물줄기에 흙이 벽까지 날아갔다. 벽도 닦았다.",
    newV: { 1: "이음새가 말라 있다. 신발도 말라 있다. 손님이 오늘은 왜 장화를 안 신었냐고 묻는다.", 2: "모터가 한 번도 안 쉰다. 거품이 마르기 전에 다 헹궜다. 쉬는 건 이제 나 혼자다.", dead: "두 대를 다음 날로 미루고 새것으로 닦았다. 소리가 안 나서 손님이 고장 난 줄 알고 내려왔다." },
    used: "소리는 크지만 물은 세다. 동네가 다 내가 온 걸 안다.",
    usedV: { 1: "호스에 새는 데가 없다. 전 주인이 감아 둔 테이프가 여덟 겹이다. 그 위에 날짜가 적혀 있다.", 2: "모터가 안 쉬고 돈다. 떨림이 커서 조금씩 앞으로 간다. 발로 막고 닦는다.", dead: "물이 나온다. 옆구리에 '살살'이라고 적혀 있다. 누구한테 하는 말인지 몰라서 나도 살살 한다." },
    wait: "솔질을 두 배로 했다. 팔도 두 배로 아프다.",
    waitV: { 1: "새는 데 밑에 양동이를 받쳤다. 받은 물로 바퀴를 닦는다. 세 대에 한 대꼴로 공짜다.", 2: "모터가 쉴 때 나도 쉬기로 했다. 모터가 나보다 자주 쉰다. 마른 거품은 손으로 다시 불렸다." },
  },
};
const askOf = (s, job, T) => { const L = [T.ask, ...(T.askV || [])].map((x, i) => ({ id: String(i), x })), v = L.length > 1 ? txPick(s, "eq_" + job, L) : L[0]; return [v.x, v.id]; };  
export function equipMonth(s, r, scenes) {
  if (!D.SIDECOST_ON) return;
  const V = S(s);
  for (const job of s.sj?.active || []) {
    const Q = D.SIDE_EQUIP?.[job], T = EQ_TEXT[job]; if (!Q || !T || !scOn(job) || !COUNT[job]?.(s)) continue;
    if (V.eq[job] === undefined) { V.eq[job] = s.t + r.int(Q.every[0], Q.every[1]); continue; }
    if (s.t < V.eq[job] || s.pending?.onChoose === "mk_equip" || s.sceneQ?.some((x) => x.onChoose === "mk_equip")) continue;
    const pi = SYN.pi(s), c1 = Math.round(Q.cost * pi / 10) * 10, c2 = Math.round(Q.used * pi / 10) * 10, dead = (V.eqW[job] || 0) >= Q.waitMax, label = D.SIDE_ITEMS[job].label;
    const nv = 1 + (T.askV || []).length; if (!dead && ((V.eqN ||= {})[job] || 0) >= nv) { s.cash -= c1; addMoney(s, "exp", label, c1); V.eqW[job] = 0; V.eq[job] = s.t + r.int(Q.every[0], Q.every[1]); ((V.add ||= {})[job] ||= []).push([`${Q.n} 교체`, c1]); continue; }  
    if (!dead) V.eqN[job] = (V.eqN[job] || 0) + 1;
    const [[title, text], q] = dead ? [T.dead, "dead"] : askOf(s, job, T), say = (k) => T[k + "V"]?.[q] || T[k];    
    V.eq[job] = s.t + 1;  
    scenes.push({ kind: "event", tag: D.SIDEJOBS[job]?.n || job, title, text, onChoose: "mk_equip", eqJob: job, choices: [
      { key: "new", t: `새 ${Q.n}${((Q.n.charCodeAt(Q.n.length - 1) - 0xac00) % 28) % 8 ? "으로" : "로"} 바꾼다 (−${won(c1)})`, eff: { cash: -c1, cashAs: label, mental: 2 }, text: say("new") },
      { key: "used", t: `중고로 바꾼다 (−${won(c2)})`, eff: { cash: -c2, cashAs: label }, text: say("used") },
      ...(dead ? [] : [{ key: "wait", t: "조금 더 버틴다", eff: { mental: -3 }, text: say("wait") }]),
    ] });
  }
}
export const SC_CHOOSE = {
  mk_equip(s, r, i, okv, sc) {
    const job = sc.eqJob, Q = D.SIDE_EQUIP?.[job], ch = sc.choices[i]; if (!Q || !ch) return [];
    const V = S(s), k = ch.key;
    if (k === "wait") { V.eqW[job] = (V.eqW[job] || 0) + 1; V.eq[job] = s.t + Q.wait; return []; }
    V.eqW[job] = 0; V.eq[job] = s.t + (k === "new" ? r.int(Q.every[0], Q.every[1]) : r.int(Q.usedEvery[0], Q.usedEvery[1]));
    ((V.add ||= {})[job] ||= []).push([`${Q.n} 교체`, -(ch.eff?.cash || 0)]);
    return [];
  },
};
