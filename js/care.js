'use strict';
/* 방로그 — 생활 관리 방법(CARE): 공식 출처로 조사한 팁 데이터와 조회 함수 */
const CARE = [
  {
    id: "room-floor-care", zone: "room", pins: [6], months: [], photoFirst: false,
    title: "장판 긁힘과 얼룩, 생활하면서 줄여요",
    when: "의자를 자주 끌거나 음식·음료를 흘렸을 때",
    need: [
      "부드러운 빗자루나 청소기",
      "극세사 걸레나 부드러운 천",
      "중성세제",
      "투명 또는 흰색 가구 다리 패드",
    ],
    steps: [
      "바닥의 모래와 먼지를 먼저 쓸어 내요. 알갱이가 긁힘의 원인이에요.",
      "의자와 책상 다리에는 투명하거나 흰색인 패드를 붙여요.",
      "무거운 가구는 끌지 말고 들어서 옮겨요.",
      "흘린 물이나 음료는 바로 닦아요.",
      "물로 안 지워지는 얼룩은 중성세제를 푼 물에 천을 적셔 살살 닦아요.",
      "마지막에 마른 천으로 물기를 없애요.",
    ],
    dont: [
      "고무나 라텍스 바닥이 달린 매트, 색 있는 패드를 한자리에 오래 두지 않아요.",
      "가루 연마 세제, 강한 알칼리 세제, 아세톤으로 닦지 않아요.",
      "스팀을 한곳에만 오래 쏘지 않아요.",
      "물을 흥건하게 뿌려 닦지 않아요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "장판 제품 안내(엑스컴포트 장판) — 사용·관리 시 주의사항", url: "https://www.lxzin.com/zin/product/12127", approx: true, checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "LX Maintenance Guide (바닥재 관리 가이드, 영문 PDF)", url: "https://img.lxhausys.com/2024/content/files/202408021413/LX%20MAINTENANCE%20GUIDE.pdf", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "바닥재 A to Z (장판 관리 요약)", url: "https://www.lxzin.com/styling/style-guide/detail/6619", approx: true, checked: '2026-12-01' },
    ],
  },
  {
    id: "room-wallpaper-handprints", zone: "room", pins: [3, 5, 9], months: [], photoFirst: false,
    title: "벽지 손때와 얼룩, 살살 닦아요",
    when: "스위치나 문 주변, 침대 옆 벽에 손때가 보일 때",
    need: [
      "마른 부드러운 천",
      "중성세제를 푼 물",
      "마른 수건",
    ],
    steps: [
      "마른 천으로 위에서 아래로 먼지를 가볍게 털어요.",
      "벽지가 비닐(실크)인지 종이(합지)인지 먼저 살펴봐요.",
      "비닐 벽지는 중성세제 푼 물에 천을 적셔 꼭 짜서 얼룩을 닦아요.",
      "종이 벽지는 물을 쓰지 말고 마른 천으로만 털어요.",
      "마른 천으로 한 번 더 닦아 물기를 없애요.",
    ],
    dont: [
      "세게 문지르지 않아요.",
      "종이 벽지를 젖은 걸레로 닦지 않아요. 종이가 벗겨질 수 있어요.",
      "풀이나 접착제가 묻으면 문지르지 말고 젖은 휴지로 톡톡 눌러요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "[고급] 벽지", url: "https://www.lxzin.com/styling/style-guide/detail/5959", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "벽지 보수 안내(이음새·긁힘 보수 글)", url: "https://www.lxzin.com/styling/style-guide/detail/6270", approx: true, checked: '2026-12-01' },
    ],
  },
  {
    id: "room-outlet-dust", zone: "room", pins: [10], months: [], photoFirst: true,
    title: "콘센트 주변은 물 없이 살펴봐요",
    when: "콘센트 주변에 먼지나 그을음이 보일 때",
    need: [
    ],
    steps: [
      "콘센트와 플러그 주변에 먼지가 쌓였는지 눈으로 살펴봐요.",
      "먼지가 쌓이지 않게 건조하고 깨끗한 상태를 유지해요. 물을 뿌리거나 젖은 천은 쓰지 않아요.",
      "플러그가 콘센트에 끝까지 꽂혀 있는지 확인해요.",
      "콘센트나 플러그 색이 변했거나 너무 뜨거우면 바로 쓰지 말아요.",
      "이상한 흔적은 사진으로 남겨 두세요.",
      "그을음이나 변색이 있거나 뜨거우면 그 콘센트는 쓰지 말고 집주인에게 알려요. 다시 찍기의 수리 요청으로 기록해 두세요.",
    ],
    dont: [
      "콘센트에 물을 뿌리거나 젖은 걸레로 닦지 않아요. 닦기 전에는 꼭 전원을 꺼요.",
      "젖은 손으로 플러그나 콘센트를 만지지 않아요.",
      "전력이 큰 기기를 한 콘센트에 여러 개 몰아 꽂지 않아요.",
    ],
    src: [
      { name: "한국전기안전공사", title: "번개맨과 함께 알아보는 전기 안전수칙 (정책브리핑 게재)", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148809531", checked: '2026-12-01' },
      { name: "행정안전부 국민재난안전포털", title: "전기·가스 사고 행동요령", url: "https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=electircGasAccident&actsHeaderTitle=%EC%A0%84%EA%B8%B0%C2%B7%EA%B0%80%EC%8A%A4+%EC%82%AC%EA%B3%A0&menuSn=4", checked: '2026-12-01' },
      { name: "행정안전부 국민재난안전포털", title: "국민행동요령 — 가정에서 전기안전 요령(트래킹 설명)", url: "https://mepv2.safekorea.go.kr/safety_guide/safeGuide/showDetail_02019_18.html", approx: true, checked: '2026-12-01' },
    ],
  },
  {
    id: "room-closet-humidity", zone: "room", pins: [12], months: [6, 7, 8], photoFirst: false,
    title: "붙박이장 습기, 문 열고 바람 통해요",
    when: "장마철에 옷장 안이 눅눅하거나 냄새가 날 때",
    need: [
      "선풍기",
      "시판 제습제(라벨대로 사용)",
    ],
    steps: [
      "날씨 좋은 날 붙박이장 문을 활짝 열어 바람을 통하게 해요. 일주일에 한 번쯤이 좋아요.",
      "옷은 벽에 바짝 붙여 빽빽하게 넣지 말고 사이를 띄워요.",
      "비 오는 날에는 문을 열고 선풍기로 안쪽을 말려요.",
      "제습제를 두었다면 라벨의 교체 시기를 지켜요.",
      "곰팡이나 얼룩이 보이면 사진으로 남겨요.",
    ],
    dont: [
      "옷을 한쪽에 몰아 넣고 문을 닫은 채 오래 두지 않아요.",
      "제습제 물이 새지 않게 하고, 아이나 반려동물 손이 닿지 않게 둬요.",
    ],
    src: [
      { name: "국토교통부", title: "결로 저감 위한 공동주택 생활환경 홍보물", url: "https://www.molit.go.kr/USR/policyData/m_34681/dtl.jsp?id=4099", checked: '2026-12-01' },
      { name: "서울시(내 손안에 서울 서울톡톡)", title: "눅눅한 여름철 습기 제거법", url: "https://mediahub.seoul.go.kr/archives/190960", checked: '2026-12-01' },
      { name: "하이닥(정책브리핑 게재) — 보조 근거", title: "장마철 불청객, 곰팡이 종류와 제거방법", url: "https://www.korea.kr/news/healthView.do?newsId=148817512", checked: '2026-12-01' },
    ],
  },
  {
    id: "room-wall-ceiling-mold", zone: "room", pins: [2, 11], months: [12, 1, 2], photoFirst: true,
    title: "벽·천장 모서리 곰팡이, 사진부터 남겨요",
    when: "창가 벽이나 천장 모서리에 물방울이나 검은 점이 보일 때",
    need: [
      "고무장갑과 마스크",
      "마른 수건",
      "선풍기",
      "곰팡이 제거제(라벨 확인)",
    ],
    steps: [
      "먼저 방로그에 사진을 남겨요. 닦으면 흔적이 사라져요.",
      "창문을 열어 환기하고 장갑과 마스크를 껴요.",
      "물방울은 마른 수건으로 닦고 선풍기로 말려요.",
      "곰팡이 제거제는 라벨의 사용법과 방치 시간을 지켜 발라요.",
      "시간이 지나면 닦아 내고 마른 천으로 물기를 없애요.",
      "앞으로는 하루 2~3번 환기하고 가구는 벽에서 띄워요.",
    ],
    dont: [
      "락스 같은 염소계 제거제는 산성 세제, 식초, 구연산, 암모니아와 섞지 않아요. 유독가스가 생겨요.",
      "곰팡이 위에 페인트나 실리콘을 덧바르지 않아요.",
      "제거제는 눈에 안 띄는 곳에 먼저 발라 봐요. 벽지가 변색될 수 있어요. 합지 벽지는 젖은 걸레로 닦지 않아요.",
      "넓게 번졌거나 벽지 속까지 퍼졌다면 혼자 무리해서 닦지 말고 기록해 두세요.",
    ],
    src: [
      { name: "국토교통부", title: "결로 저감 위한 공동주택 생활환경 홍보물", url: "https://www.molit.go.kr/USR/policyData/m_34681/dtl.jsp?id=4099", checked: '2026-12-01' },
      { name: "한국소비자원", title: "[비교공감 제2022-19호] 욕실세정제", url: "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1079413", checked: '2026-12-01' },
      { name: "미국 환경보호청(EPA)", title: "Mold Cleanup in Your Home", url: "https://www.epa.gov/mold/mold-cleanup-your-home", checked: '2026-12-01' },
      { name: "정책브리핑(공정거래위원회)", title: "곰팡이 제거 꿀팁은?", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148904353", checked: '2026-12-01' },
    ],
  },
  {
    id: "kitchen-grease", zone: "kitchen", pins: [4], months: [], photoFirst: false,
    title: "가스레인지 주변 기름때, 바로 닦아요",
    when: "요리 뒤 가스레인지나 싱크대 주변이 끈적할 때",
    need: [
      "키친타월",
      "부드러운 천",
      "중성세제",
      "주방용 분무 세정제(선택, 라벨 확인)",
    ],
    steps: [
      "불을 끄고 충분히 식은 뒤에 시작해요.",
      "흘린 기름과 소스는 키친타월로 먼저 닦아요.",
      "부드러운 천에 중성세제를 조금 묻혀 닦아요.",
      "찌든 때에 분무 세정제를 쓴다면 라벨의 방치 시간을 지켜요.",
      "물을 적신 천으로 세제를 닦고 마른 천으로 마무리해요.",
    ],
    dont: [
      "눈높이보다 높은 곳에 세정제를 뿌리지 않아요. 흘러내려 눈에 들어갈 수 있어요.",
      "장갑과 마스크 없이 분무 세정제를 쓰지 않아요.",
      "다른 세정제와 섞지 않아요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "[초급] 주방 청결을 유지하는 비법! 셀프 관리 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/6538", checked: '2026-12-01' },
      { name: "한국소비자원", title: "주방용 다목적 세정제 비교하니, 세척성능·가격 제각각 (소비자시대 2021.12)", url: "https://www.kca.go.kr/webzine/board/view?menuId=MENU00307&linkId=365&div=kca_2112", checked: '2026-12-01' },
    ],
  },
  {
    id: "kitchen-countertop", zone: "kitchen", pins: [4], months: [], photoFirst: false,
    title: "주방 상판 얼룩과 열 자국, 미리 막아요",
    when: "상판에 국물이나 양념이 묻었거나 뜨거운 냄비를 올릴 때",
    need: [
      "부드러운 천",
      "중성 주방세제",
      "냄비 받침",
    ],
    steps: [
      "흘린 것은 마르기 전에 바로 닦아요.",
      "세제는 상판에 붓지 말고 천에 묻혀서 닦아요.",
      "굳은 얼룩은 물로 먼저 불린 뒤 가장자리에서 가운데로 닦아요.",
      "카레, 김치, 고추장처럼 색이 진한 음식은 특히 바로 닦아요.",
      "뜨거운 냄비와 프라이팬은 꼭 받침 위에 올려요.",
      "남은 얼룩은 세게 문지르지 말고 2~3일 지켜봐요. 색소 얼룩은 옅어질 수 있어요.",
    ],
    dont: [
      "거친 수세미나 연마 세제로 문지르지 않아요. 상판이 긁히거나 광택이 변할 수 있어요.",
      "락스, 강산성, 강알칼리 세제는 상판에 쓰지 않아요. 락스는 산성 세제나 암모니아와 섞으면 위험해요.",
      "뜨거운 냄비를 상판에 바로 올리지 않아요.",
      "아세톤, 유성펜이 닿지 않게 해요.",
      "상판 재질이 인조대리석이 아니면 제품 안내를 먼저 확인해요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "[중급] 인조대리석/이스톤 유지 관리 방법", url: "https://www.lxzin.com/styling/style-guide/detail/6682", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "[초급] 주방 청결을 유지하는 비법! 셀프 관리 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/6538", checked: '2026-12-01' },
    ],
  },
  {
    id: "kitchen-sink-drain", zone: "kitchen", pins: [4], months: [6, 7, 8], photoFirst: false,
    title: "싱크대 배수구 냄새와 물때",
    when: "싱크대 배수구에서 냄새가 나거나 끈적일 때",
    need: [
      "고무장갑",
      "베이킹소다",
      "식초",
      "뜨거운 물",
    ],
    steps: [
      "장갑을 끼고 거름망의 음식물을 버려요.",
      "거름망과 배수구 뚜껑을 솔로 닦아요.",
      "베이킹소다를 뿌리고 식초를 부어 거품이 나게 해요.",
      "거품이 가라앉으면 뜨거운 물을 흘려 보내요.",
      "평소에도 가끔 뜨거운 물을 흘려 배수구를 씻어 내요.",
    ],
    dont: [
      "락스를 쓴 날에는 같은 배수구에 식초나 산성 세정제를 붓지 않아요. 락스는 산성 세제나 암모니아와 섞으면 위험해요.",
      "뜨거운 물을 급하게 부어 데지 않게 조심해요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "[초급] 주방 청결을 유지하는 비법! 셀프 관리 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/6538", checked: '2026-12-01' },
      { name: "정책브리핑(공정거래위원회)", title: "곰팡이 제거 꿀팁은?", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148904353", checked: '2026-12-01' },
    ],
  },
  {
    id: "bath-ventilation-dry", zone: "bath", pins: [7, 13], months: [6, 7, 8], photoFirst: false,
    title: "샤워 뒤 환기와 물기 닦기",
    when: "샤워나 목욕을 끝냈을 때",
    need: [
      "마른 수건이나 스퀴지",
      "환풍기",
    ],
    steps: [
      "샤워 뒤에 문을 닫고 환풍기를 켜요. 20분 이상 돌리면 수증기가 방으로 덜 퍼져요.",
      "창이 있으면 함께 열어요.",
      "거울, 타일, 수전의 물기를 마른 수건으로 닦아요.",
      "환풍기는 몇 달에 한 번 먼지를 닦아요.",
      "같은 자리에 검은 얼룩이 계속 생기면 사진으로 남겨요.",
    ],
    dont: [
      "환풍기를 끄고 문을 활짝 열어 습기가 방으로 퍼지게 두지 않아요.",
      "환풍기를 청소할 때는 전원을 끄고, 물을 직접 뿌리지 않아요.",
    ],
    src: [
      { name: "국토교통부", title: "결로 저감 위한 공동주택 생활환경 홍보물", url: "https://www.molit.go.kr/USR/policyData/m_34681/dtl.jsp?id=4099", checked: '2026-12-01' },
      { name: "미국 환경보호청(EPA)", title: "A Brief Guide to Mold, Moisture, and Your Home", url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "욕실 물때 관리법", url: "https://www.lxzin.com/styling/style-guide/detail/6875", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "[고급] 욕실 관리 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/568", checked: '2026-12-01' },
    ],
  },
  {
    id: "bath-mold-silicone", zone: "bath", pins: [13], months: [], photoFirst: false,
    title: "실리콘과 줄눈 곰팡이 닦기",
    when: "욕실 실리콘이나 타일 줄눈이 까맣게 변했을 때",
    need: [
      "고무장갑과 마스크",
      "곰팡이 제거제(라벨 확인)",
      "키친타월이나 휴지",
      "쓰지 않는 칫솔",
      "마른 수건",
    ],
    steps: [
      "라벨에서 성분, 주의사항, 방치 시간을 먼저 읽어요.",
      "문을 열고 환풍기를 켠 뒤 장갑과 마스크를 껴요.",
      "제거제를 바르고, 실리콘은 휴지를 덮어 라벨 시간만큼 두어요.",
      "줄눈은 칫솔로 가볍게 닦아요.",
      "물로 충분히 헹구고 마른 수건으로 물기를 닦아요.",
    ],
    dont: [
      "락스 성분 제품은 산성 욕실세정제, 식초, 구연산, 암모니아와 섞지 않아요. 유독가스가 생겨요.",
      "분무형 제품은 눈높이보다 높게 뿌리지 않아요.",
      "곰팡이 위에 새 실리콘을 덧바르지 않아요.",
    ],
    src: [
      { name: "한국소비자원", title: "[비교공감 제2022-19호] 욕실세정제", url: "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1079413", checked: '2026-12-01' },
      { name: "한국소비자원", title: "[비교공감 제2019-3호] 욕실세정제", url: "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/80/selectInfoCmprDetail.do?infoId=A1077844", checked: '2026-12-01' },
      { name: "미국 환경보호청(EPA)", title: "Mold Cleanup in Your Home", url: "https://www.epa.gov/mold/mold-cleanup-your-home", checked: '2026-12-01' },
      { name: "하이닥(정책브리핑 게재) — 보조 근거", title: "장마철 불청객, 곰팡이 종류와 제거방법", url: "https://www.korea.kr/news/healthView.do?newsId=148817512", checked: '2026-12-01' },
    ],
  },
  {
    id: "bath-limescale-mirror", zone: "bath", pins: [7], months: [], photoFirst: false,
    title: "거울과 수전의 하얀 물때",
    when: "거울이나 수전에 하얀 얼룩이 생겼을 때",
    need: [
      "구연산",
      "분무기",
      "부드러운 천",
      "마른걸레",
      "고무장갑과 마스크",
    ],
    steps: [
      "하얀 물때는 수돗물의 칼슘 같은 성분이 굳은 거예요. 자주 닦을수록 쉬워요.",
      "장갑과 마스크를 끼고 환기해요.",
      "샤워기로 거울과 유리를 적셔요.",
      "물 1리터에 구연산 한 숟갈을 섞어 넓게 뿌려요.",
      "10분 뒤 부드러운 천으로 닦아요.",
      "깨끗한 물로 헹구고 마른걸레로 물기를 없애요.",
    ],
    dont: [
      "구연산이나 산성 세정제를 락스, 염소계 제품과 섞지 않아요. 암모니아와도 섞지 않아요.",
      "거친 철 수세미로 거울이나 수전을 문지르지 않아요.",
      "분무형 세정제는 눈높이보다 높게 뿌리지 않아요.",
    ],
    src: [
      { name: "LX Z:IN(LX하우시스)", title: "욕실 물때 관리법", url: "https://www.lxzin.com/styling/style-guide/detail/6875", checked: '2026-12-01' },
      { name: "한국소비자원", title: "[비교공감 제2019-3호] 욕실세정제", url: "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/80/selectInfoCmprDetail.do?infoId=A1077844", checked: '2026-12-01' },
    ],
  },
  {
    id: "bath-drain-hair", zone: "bath", pins: [13], months: [6, 7, 8], photoFirst: false,
    title: "욕실 배수구 머리카락과 냄새",
    when: "배수구에 머리카락이 쌓였거나 냄새가 올라올 때",
    need: [
      "고무장갑",
      "쓰지 않는 솔",
      "베이킹소다",
      "식초",
      "뜨거운 물",
    ],
    steps: [
      "장갑을 끼고 배수구 뚜껑을 들어 머리카락과 찌꺼기를 걷어 내요.",
      "뚜껑은 솔로 깨끗이 닦아요.",
      "베이킹소다를 뿌리고 식초를 부어 거품을 내요.",
      "뜨거운 물로 흘려 보내요.",
      "오래 안 쓴 세면대나 배수구에서 냄새가 나면 30초쯤 물을 흘려 보내요.",
    ],
    dont: [
      "락스를 쓴 날에는 같은 배수구에 식초나 산성 세정제를 붓지 않아요. 락스는 산성 세제나 암모니아와 섞으면 위험해요.",
      "뜨거운 물을 급하게 부어 데지 않게 조심해요.",
    ],
    src: [
      { name: "정책브리핑(식품의약품안전처)", title: "욕실·주방 곰팡이 제거 꿀팁!", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148877022", checked: '2026-12-01' },
      { name: "문화체육관광부 K-공감", title: "안쪽에서 바깥쪽 높은 곳에서 낮은 곳으로 (청소 순서 안내)", url: "https://gonggam.korea.kr/newsView.do?newsId=01JCGE998DGJM000", approx: true, checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "[고급] 욕실 관리 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/568", checked: '2026-12-01' },
    ],
  },
  {
    id: "balcony-condensation-reduce", zone: "balcony", pins: [8], months: [12, 1, 2], photoFirst: false,
    title: "베란다 결로 줄이기",
    when: "겨울에 베란다 유리와 벽에 물방울이 맺힐 때",
    need: [
      "마른 수건",
      "선풍기나 제습기",
    ],
    steps: [
      "겨울에도 하루 2번 이상 충분한 시간 동안 환기해요.",
      "창문에 환기구가 있으면 열어 둬요.",
      "맺힌 물방울은 마른 수건으로 바로 닦아요.",
      "짐은 벽에 바짝 붙이지 말고 간격을 두고 과하게 쌓지 않아요.",
      "세탁기를 돌리거나 빨래를 널 때는 함께 환기해요.",
      "집 안 습도는 50% 이하를 목표로 해요.",
    ],
    dont: [
      "물방울을 그대로 두지 않아요. 곰팡이로 이어질 수 있어요.",
      "환기구를 막거나 짐으로 가리지 않아요.",
    ],
    src: [
      { name: "국토교통부", title: "결로 저감 위한 공동주택 생활환경 홍보물", url: "https://www.molit.go.kr/USR/policyData/m_34681/dtl.jsp?id=4099", checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "결로 현상이란? - 발생 원인과 방지 노하우", url: "https://www.lxzin.com/styling/style-guide/detail/2464", checked: '2026-12-01' },
      { name: "미국 환경보호청(EPA) — 보조 근거", title: "A Brief Guide to Mold, Moisture, and Your Home", url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home", checked: '2026-12-01' },
    ],
  },
  {
    id: "balcony-mold-wipe", zone: "balcony", pins: [8], months: [12, 1, 2], photoFirst: true,
    title: "베란다 결로 곰팡이 닦기",
    when: "베란다 창틀 실리콘이나 벽에 검은 곰팡이가 보일 때",
    need: [
      "고무장갑과 마스크",
      "마른 수건",
      "선풍기",
      "곰팡이 제거제 또는 구연산",
    ],
    steps: [
      "먼저 방로그에 사진을 남겨요.",
      "창문을 열고 장갑과 마스크를 껴요.",
      "물방울은 닦고 선풍기로 말려요.",
      "곰팡이 제거제는 라벨대로 쓰거나, 구연산은 물과 1대 10으로 묽혀 써요.",
      "닦아 낸 뒤 물기를 없애고 한동안 환기해요.",
    ],
    dont: [
      "락스 같은 염소계 제거제는 산성 세제, 식초, 구연산, 암모니아와 섞지 않아요. 유독가스가 생겨요.",
      "암모니아가 든 표백제는 쓰지 않아요.",
      "세탁기와 콘센트 근처에는 물을 뿌리지 않아요.",
    ],
    src: [
      { name: "국토교통부", title: "결로 저감 위한 공동주택 생활환경 홍보물", url: "https://www.molit.go.kr/USR/policyData/m_34681/dtl.jsp?id=4099", checked: '2026-12-01' },
      { name: "한국소비자원", title: "[비교공감 제2022-19호] 욕실세정제", url: "https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1079413", checked: '2026-12-01' },
      { name: "미국 환경보호청(EPA)", title: "Mold Cleanup in Your Home", url: "https://www.epa.gov/mold/mold-cleanup-your-home", checked: '2026-12-01' },
      { name: "하이닥(정책브리핑 게재) — 보조 근거", title: "장마철 불청객, 곰팡이 종류와 제거방법", url: "https://www.korea.kr/news/healthView.do?newsId=148817512", checked: '2026-12-01' },
    ],
  },
  {
    id: "balcony-window-frame-drainhole", zone: "balcony", pins: [8], months: [3, 4, 5, 9, 10, 11], photoFirst: false,
    title: "창틀 먼지와 물구멍 청소",
    when: "봄이나 가을, 창틀과 방충망에 먼지가 쌓였을 때",
    need: [
      "부드러운 솔이나 청소기",
      "청소용 베이킹소다",
      "식초",
      "분무기 2개",
      "마른 천",
    ],
    steps: [
      "솔이나 청소기로 창틀과 방충망의 마른 먼지를 먼저 털어요.",
      "청소용 베이킹소다를 물에 묽혀 뿌리고 잠시 뒤 닦아요.",
      "식초를 물에 묽힌 분무기로 따로 한 번 더 닦아요.",
      "창틀 아래 물구멍의 먼지를 빼내 물이 잘 빠지게 해요.",
      "마른 천으로 물기를 닦아요.",
      "방충망은 봄에 한두 번 정도 닦아요.",
    ],
    dont: [
      "베이킹소다와 식초를 섞어서 한 번에 뿌리지 않아요. 섞으면 세정력이 떨어져요. 따로 쓰면 돼요.",
      "식용 베이킹파우더는 청소용으로 쓰지 않아요.",
    ],
    src: [
      { name: "강남구", title: "창문 열기 두려운 봄, 천연세제로 완성하는 (강남라이프 368호)", url: "https://www.gangnam.go.kr/gangnamlife/2026/html/vol368/sub01_08.html", approx: true, checked: '2026-12-01' },
      { name: "LX Z:IN(LX하우시스)", title: "[초급] 창호의 세계 ⑩ - 부자재 2", url: "https://www.lxzin.com/styling/style-guide/detail/821", checked: '2026-12-01' },
    ],
  },
];

const careTip = id => CARE.find(t => t.id === id);
const careOfPin = pid => CARE.filter(t => t.pins.includes(pid)).slice(0, 3);
const careOfZone = z => CARE.filter(t => t.zone === z);
// 지금 달에 맞는 팁: 구역 순서(ZONES 키 순서) → CARE 순서로 정렬해 최대 2개
function careOfMonth(m = new Date(Date.now()).getMonth() + 1) {
  const zi = z => Object.keys(ZONES).indexOf(z);
  return CARE.filter(t => t.months.includes(m))
    .sort((a, b) => zi(a.zone) - zi(b.zone) || CARE.indexOf(a) - CARE.indexOf(b))
    .slice(0, 2);
}
