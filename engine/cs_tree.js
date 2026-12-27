 
 
 
 
export const KEYS = {
  light: "lightX 가벼운 첨삭 합격 확률", doc: "rpgLvC 전략 고객 서류 통과", int: "c2Eval 면접 통과", eff: "rpgLvC 전략 효율", famX: "rpgLvC 주력 직군 전략 효율",
  lead: "rpgLeadX 문의", ref: "c2Resolve 불합격 환불 확률", refer: "referGain 합격 뒤 소개(책상·전략 모두)", und: "c2Resolve·c2Month 합격 뒤 업의 이해도",
  lect: "lectFeeBase·lectAgMonth 강의료", lectP: "lectAgMonth 강의 섭외", fee: "c2Fee 전략 상품 값", per: "c2PerP 설득 확률", slots: "deskSlots 첨삭 책상 칸", vod: "cs_vod.js pay VOD·전자책 수입", xp: "rpgXp 주력 직군 경험치",
};
const N = (id, n, d, fx, end) => ({ id, n, d, fx, ...(end ? { end: 1 } : {}) });
export const CS_MAIN = { eff: 0.03, c2w: 1.5, other: 0.3 };  

export const CS_TREE = {
  extra: { n: "밤늦은 상담실 불빛", d: "문의 +1%", fx: { lead: 0.01 }, max: 5 },  
  id: "cs", cost: { base: 1, grp: 2, s1: 2, s2: 3, half: 2 }, sub: 0, pairs: 1,
  base: [
    N("b1", "공고 열 장 해부", "주력 직군 경험치 +15%", { xp: 0.15 }),
    N("b2", "첫 줄만 읽기", "가벼운 첨삭 합격 확률 +3%", { light: 0.03 }),
    N("b3", "합격 문자 보관함", "눈높이 설득 확률 +3%p", { per: 0.03 }),
  ],
  groups: {
    desk: { n: "상담실 살림", nodes: [
      N("g1", "신청서 한 장", "문의 +3%", { lead: 0.03 }),
      N("g2", "안부 문자", "합격한 사람의 소개 +15%", { refer: 0.15 }),
      N("g3", "환불 규정 세 줄", "전략 고객이 떨어졌을 때 환불 확률 −12%", { ref: -0.12 }),
      N("g4", "합격 후기 벽", "전략 상품에서 받는 돈 +2%", { fee: 0.02 }),
      N("g5", "녹화해 둔 설명", "VOD·전자책 수입 +10%", { vod: 0.1 }),
      N("g6", "오래된 멘티", "합격 뒤 쌓이는 업의 이해도 +15% · 문의 +2%", { und: 0.15, lead: 0.02 }, 1),
    ] },
  },
  dirs: {
    doc: { n: "서류", c1: "첨삭 장인", c2: "합격 서류 편집장", s1: [
      N("d1", "빨간 펜", "가벼운 첨삭 합격 확률 +4%", { light: 0.04 }),
      N("d2", "1:1:1 배치", "전략 고객 서류 통과 +3%", { doc: 0.03 }),
      N("d3", "숫자 캐내기", "전략 효율 +2%", { eff: 0.02 }),
      N("d4", "의자 하나 더", "첨삭 책상 +1칸", { slots: 1 }),
      N("d5", "AI 문체 감별", "가벼운 첨삭 합격 확률 +5%", { light: 0.05 }),
      N("d6", "양치기 일정표", "문의 +4%", { lead: 0.04 }, 1),
    ], s2: [
      N("d7", "합격 문장 창고", "가벼운 첨삭 합격 확률 +5%", { light: 0.05 }),
      N("d8", "인사팀의 눈", "전략 고객 서류 통과 +4%", { doc: 0.04 }),
      N("d9", "직무 도장", "주력 직군 전략 효율 +4%", { famX: 0.04 }),
      N("d10", "첨삭 조교", "첨삭 책상 +1칸", { slots: 1 }),
      N("d11", "서류 통과 공식", "전략 고객 서류 통과 +4%", { doc: 0.04 }),
      N("d12", "편집장의 책상", "문의 +5%", { lead: 0.05 }, 1),
    ] },
    itv: { n: "면접", c1: "모의면접 코치", c2: "마지막 면접관", s1: [
      N("i1", "의도부터 묻기", "전략 고객 면접 통과 +3%", { int: 0.03 }),
      N("i2", "마주 앉는 의자", "눈높이 설득 확률 +4%p", { per: 0.04 }),
      N("i3", "꼬리질문 세 개", "전략 고객 면접 통과 +3%", { int: 0.03 }),
      N("i4", "긴장 푸는 말", "전략 고객이 떨어졌을 때 환불 확률 −15%", { ref: -0.15 }),
      N("i5", "녹화해서 다시 보기", "전략 효율 +2%", { eff: 0.02 }),
      N("i6", "면접관의 고개", "전략 고객 면접 통과 +4%", { int: 0.04 }, 1),
    ], s2: [
      N("i7", "1분 자기소개", "전략 고객 면접 통과 +4%", { int: 0.04 }),
      N("i8", "떨어진 날의 전화", "합격한 사람의 소개 +20%", { refer: 0.2 }),
      N("i9", "직무 질문지", "주력 직군 전략 효율 +4%", { famX: 0.04 }),
      N("i10", "압박 면접", "전략 고객 면접 통과 +4%", { int: 0.04 }),
      N("i11", "마지막 한마디", "전략 효율 +4%", { eff: 0.04 }),
      N("i12", "문 여는 사람", "전략 고객 면접 통과 +5%", { int: 0.05 }, 1),
    ] },
    move: { n: "이직", c1: "이직 설계자", c2: "커리어 파트너", s1: [
      N("m1", "경력기술서 뼈대", "전략 고객 서류 통과 +3%", { doc: 0.03 }),
      N("m2", "헤드헌터 명함첩", "문의 +3%", { lead: 0.03 }),
      N("m3", "퇴사 말리기", "전략 고객이 떨어졌을 때 환불 확률 −15%", { ref: -0.15 }),
      N("m4", "연봉 협상 문장", "전략 상품에서 받는 돈 +2%", { fee: 0.02 }),
      N("m5", "성과 숫자표", "전략 효율 +2%", { eff: 0.02 }),
      N("m6", "환승 이직", "전략 고객 서류 통과 +4%", { doc: 0.04 }, 1),
    ], s2: [
      N("m7", "직소싱 프로필", "문의 +5%", { lead: 0.05 }),
      N("m8", "눈높이 설득", "눈높이 설득 확률 +6%p", { per: 0.06 }),
      N("m9", "업계 지도", "주력 직군 전략 효율 +4%", { famX: 0.04 }),
      N("m10", "처우 협의표", "전략 상품에서 받는 돈 +3%", { fee: 0.03 }),
      N("m11", "몇 해 뒤에 온 전화", "합격한 사람의 소개 +25%", { refer: 0.25 }),
      N("m12", "같이 오른 산", "전략 상품에서 받는 돈 +3%", { fee: 0.03 }, 1),
    ] },
    lab: { n: "강의", c1: "강단의 컨설턴트", c2: "연구소장", s1: [
      N("l1", "다시 쓴 강의안", "강의료 +6%", { lect: 0.06 }),
      N("l2", "앞줄의 질문", "강의 섭외 +10%", { lectP: 0.1 }),
      N("l3", "밤샘 촬영 조명", "VOD·전자책 수입 +15%", { vod: 0.15 }),
      N("l4", "강의 후기함", "문의 +4%", { lead: 0.04 }),
      N("l5", "출강 달력", "강의 섭외 +12%", { lectP: 0.12 }),
      N("l6", "마이크 체질", "강의료 +8%", { lect: 0.08 }, 1),
    ], s2: [
      N("l7", "토크콘서트", "강의료 +10%", { lect: 0.1 }),
      N("l8", "강의 듣고 온 손님", "문의 +5%", { lead: 0.05 }),
      N("l9", "직군 전문 강의", "주력 직군 전략 효율 +4%", { famX: 0.04 }),
      N("l10", "강의 묶음 상품", "VOD·전자책 수입 +20%", { vod: 0.2 }),
      N("l11", "강사 소개서", "강의 섭외 +15%", { lectP: 0.15 }),
      N("l12", "연구소 간판", "문의 +5%", { lead: 0.05 }, 1),
    ] },
  },
};
export const DIRS = Object.keys(CS_TREE.dirs);
const ENV = typeof process !== "undefined" ? process.env : null, DIR_ENV = ENV?.CSTREE_DIR;  
if (ENV?.CSTREE_X) { const x = +ENV.CSTREE_X; for (const L of [CS_TREE.base, CS_TREE.groups.desk.nodes, ...Object.values(CS_TREE.dirs).flatMap((d) => [d.s1, d.s2])]) for (const n of L) for (const k of Object.keys(n.fx)) if (k !== "slots") n.fx[k] *= x; }  
export const CS_PT = 6;  
 
export const REC = { write: 160, talk: 113, career: 130, charm: 109, sp: 50, mini: 6, mv: 2, spMove: 10, lect: 195 };
export function recOf(s) {
  const cs = s.cs, st = s.st || {}, sp = cs.c2?.sp || {}, nc = cs.niches || [], mini = Object.entries(cs.c2?.notes || {}).reduce((a, [k, n]) => a + (k.startsWith("mini:") ? n.win || 0 : 0), 0), mv = Math.max(0, (s.cos?.hist?.length || 1) - 1), R = REC;
  return {
    doc: 0.5 * (st.write || 0) / R.write + 0.5 * ((sp.total || 0) + (sp.public || 0)) / R.sp,
    itv: 0.5 * (st.talk || 0) / R.talk + 0.5 * (((sp.total || 0) + (sp.public || 0)) / R.sp * 0.5 + 0.5) + 0.5 * mini / R.mini + (nc.includes("interview") ? 0.15 : 0),
    move: 0.5 * (st.career || 0) / R.career + 0.25 * mv / R.mv + 0.25 + 0.5 * (sp.move || 0) / R.spMove + (nc.includes("career") ? 0.1 : 0),
    lab: 0.5 * (st.charm || 0) / R.charm + 0.5 * (cs.lectN || 0) / R.lect,
  };
}
export function recDir(s) { if (CS_TREE.dirs[DIR_ENV]) return DIR_ENV; const v = recOf(s); return DIRS.slice().sort((a, b) => v[b] - v[a])[0]; }
export const CLS_TXT = {
  fam: "상담 전화를 받았는데 상대가 먼저 물었다. \"선생님은 어느 직군을 제일 잘 보세요?\" 다 봅니다, 하려다 말을 삼켰다. 다 본다는 사람한테 내 이력서를 맡기고 싶을까. 전화를 끊고 장부를 폈다. 손님이 몰린 직군이 눈에 띄었다.",
  c1: "직군은 정했다. 이번엔 상담실 문패다. 빨간 펜을 쥐고 밤을 새운 날, 모의면접을 하다 손님이 울다 웃은 날, 이직한 사람이 첫 월급날 전화를 준 날, 강의실 앞줄에서 누가 고개를 끄덕인 날. 다 내 일인데 하루는 스물네 시간이다.",
  pick: { doc: "빨간 펜을 놓지 않는다", itv: "면접장 문 앞까지 같이 간다", move: "옮겨 갈 자리까지 같이 본다", lab: "강단에서 여럿을 한 번에 돕는다" },
  c2: {
    doc: "인사팀에 다닌다는 사람이 물었다. \"혹시 이거 선생님이 보신 거예요? 요즘 눈에 들어오는 서류는 숫자부터 나오더라고요.\" 웃으면서 커피를 한 모금 마셨다.",
    itv: "\"면접관이 선생님이랑 똑같은 걸 물어봤어요.\" 문자가 하루에 세 통 왔다. 회사도 다르고 사람도 달랐다.",
    move: "이직을 세 번 같이 한 사람이 팀장이 됐다. 이번엔 자기 팀에 올 사람을 소개해 달란다.",
    lab: "강의가 끝났는데 아무도 안 일어났다. 질문 줄이 복도까지 이어졌다. 담당자가 다음 학기 날짜부터 물었다.",
  },
};
