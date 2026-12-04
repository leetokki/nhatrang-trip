/* ==========================================================
   data.js — 여행 내용 전부 (일정 · 장소 · 비용 · 준비물)
   ----------------------------------------------------------
   ★ 일정이나 장소가 바뀌면 이 파일만 고치면 됩니다.
   ★ 고친 뒤 배포할 때는 sw.js 의 VERSION 숫자를 하나 올려주세요.
   ========================================================== */

/* ---------- 1) 기본 정보 (홈 화면) ---------- */
const CONFIG = {
  title: "나트랑 가족여행",
  dateLabel: "2026. 12",
  members: ["동호", "혜숙", "영준", "은주", "용준", "다영", "경민", "새봄"],
  heroImg: "images/nha-trang-itinerary-1-1.jpeg"
};

/* ---------- 2) 일정 (TIMETABLE) ----------
   kind: meal 식사 / see 관광 / move 이동 / rest 휴식 / fly 비행
   tbd: true 이면 "미정" 표시
   note: 회색 설명 한 줄 (없으면 생략) */
const DAYS = [
  {
    id: "d1", date: "12.24", dow: "THU",
    title: "인천 출국", sub: "인천공항 집결 · 밤 비행기",
    items: [
      { t: "19:00", title: "인천공항 집결", note: "출국장 체크인 카운터 앞", kind: "move" },
      { t: "19:15", title: "탑승수속 · 수하물 · 출국심사", kind: "move" },
      { t: "20:15", title: "공항 저녁", note: "메뉴는 아직 정하지 않았어요", kind: "meal", tbd: true },
      { t: "21:00", title: "면세점 · 게이트 이동", kind: "move" },
      { t: "21:25", title: "탑승", kind: "fly" },
      { t: "21:55", title: "ZE563 출발", note: "8명 함께 · 비행 5시간 15분", kind: "fly" }
    ]
  },
  {
    id: "d2", date: "12.25", dow: "FRI",
    title: "나트랑 시내와 리조트 입실", sub: "포나가르 사원 · 대성당 · 크리스마스 뷔페",
    items: [
      { t: "01:10", title: "깜란 공항 도착 · 입국", kind: "fly" },
      { t: "02:00", title: "숙소로 출발", kind: "move", tbd: true },
      { t: "02:40", title: "사타 호텔 도착", note: "시내", kind: "rest" },
      { t: "09:00", title: "사타 호텔 조식", kind: "meal" },
      { t: "10:00", title: "체크아웃", kind: "rest" },
      { t: "10:20", title: "포나가르 사원", kind: "see" },
      { t: "11:40", title: "나트랑 대성당", kind: "see" },
      { t: "12:30", title: "점심 · 씀모이가든", kind: "meal" },
      { t: "14:00", title: "리조트로 이동", note: "약 1시간", kind: "move", tbd: true },
      { t: "15:00", title: "모벤픽 리조트 체크인", kind: "rest" },
      { t: "15:30", title: "휴식 · 수영장", kind: "rest" },
      { t: "18:30", title: "크리스마스 뷔페", note: "리조트 안", kind: "meal" },
      { t: "19:30", title: "휴식", kind: "rest" }
    ]
  },
  {
    id: "d3", date: "12.26", dow: "SAT",
    title: "빈원더스", sub: "케이블카 · 아쿠아리움 · 동물원 · 시내 저녁",
    items: [
      { t: "07:30", title: "리조트 조식", kind: "meal" },
      { t: "08:30", title: "케이블카 터미널로 이동", kind: "move", tbd: true },
      { t: "09:20", title: "케이블카 타고 입장", kind: "see" },
      { t: "09:45", title: "페어리랜드 · 킹스가든", kind: "see" },
      { t: "10:45", title: "어드벤처랜드", kind: "see" },
      { t: "12:00", title: "점심 · 원더스 피스트", note: "파크 안 푸드홀", kind: "meal" },
      { t: "13:00", title: "씨월드 아쿠아리움", kind: "see" },
      { t: "14:30", title: "동물원", note: "약 2시간", kind: "see" },
      { t: "16:30", title: "파크 퇴장 · 케이블카 하행", kind: "move" },
      { t: "17:00", title: "저녁 식당으로 이동", kind: "move", tbd: true },
      { t: "18:00", title: "저녁 · 라이씨푸드", note: "시내", kind: "meal" },
      { t: "19:30", title: "리조트 복귀", note: "20:10쯤 도착", kind: "move", tbd: true },
      { t: "20:30", title: "휴식", kind: "rest" }
    ]
  },
  {
    id: "d4", date: "12.27", dow: "SUN",
    title: "리조트와 시내에서 보내는 하루", sub: "마사지 · 담시장 · 쿠우쿠우 · 야시장",
    items: [
      { t: "08:00", title: "리조트 조식", kind: "meal" },
      { t: "09:30", title: "리조트 프로그램 · 수영장", kind: "rest", tbd: true },
      { t: "11:30", title: "시내로 이동", kind: "move", tbd: true },
      { t: "12:30", title: "점심 · 퍼틴 쌀국수", note: "Gold Coast Mall 1층", kind: "meal" },
      { t: "14:00", title: "마사지", note: "샵 · 코스는 아직 정하지 않았어요", kind: "rest", tbd: true },
      { t: "16:00", title: "담시장", kind: "see" },
      { t: "17:00", title: "롯데마트", kind: "see" },
      { t: "18:30", title: "저녁 · 쿠우쿠우 나트랑점", note: "Gold Coast Mall", kind: "meal" },
      { t: "19:30", title: "야시장", kind: "see" },
      { t: "21:00", title: "리조트 복귀", note: "약 40분 · 21:45쯤 도착", kind: "move", tbd: true },
      { t: "22:00", title: "휴식", kind: "rest" }
    ]
  },
  {
    id: "d5", date: "12.28", dow: "MON",
    title: "판랑 투어와 귀국", sub: "사막 · 양떼목장 · 밤 비행기",
    items: [
      { t: "08:30", title: "리조트 조식", kind: "meal" },
      { t: "11:30", title: "짐 정리 · 체크아웃 준비", kind: "rest" },
      { t: "12:00", title: "체크아웃 · 짐 보관", kind: "rest" },
      { t: "12:30", title: "판랑 투어 출발", note: "이동 약 1시간 30분", kind: "move", tbd: true },
      { t: "13:30", title: "점심", kind: "meal", tbd: true },
      { t: "14:00", title: "양떼목장", kind: "see" },
      { t: "14:30", title: "사막 지프 · 모래썰매", kind: "see" },
      { t: "16:00", title: "공항으로 출발", note: "이동 약 1시간 30분~2시간", kind: "move" },
      { t: "18:00", title: "깜란 공항 도착", kind: "move" },
      { t: "18:30", title: "탑승수속 · 수하물", kind: "move" },
      { t: "19:00", title: "공항 저녁", kind: "meal", tbd: true },
      { t: "21:40", title: "BX104 출발", note: "영준 · 은주", kind: "fly" },
      { t: "22:45", title: "VJ834 출발", note: "나머지 6명", kind: "fly" },
      { t: "다음날 05:05", title: "인천 도착 · BX104", note: "영준 · 은주", kind: "fly" },
      { t: "다음날 05:35", title: "인천 도착 · VJ834", note: "나머지 6명", kind: "fly" }
    ]
  }
];

/* ---------- 3) 장소 (PLACES) ----------
   cat: 식당 / 관광 / 쇼핑 / 숙소 / 대안
   vn: 베트남어·영문 이름 (기사님 화면에 크게 나옴)
   addr: 베트남어 주소 (있으면 기사님 화면에 크게 나옴) */
const PLACES = [
  { cat: "식당", name: "씀모이가든", vn: "Xóm Mới Garden", day: "12.25 점심", note: "나트랑 시내" },
  { cat: "식당", name: "크리스마스 디너 뷔페", vn: "Mövenpick Resort Cam Ranh", day: "12.25 저녁", note: "리조트 안" },
  { cat: "식당", name: "원더스 피스트", vn: "VinWonders Nha Trang", day: "12.26 점심", note: "빈원더스 안 푸드홀" },
  { cat: "식당", name: "라이씨푸드", vn: "Lai Seafood", day: "12.26 저녁", note: "시내 해산물" },
  { cat: "식당", name: "퍼틴 쌀국수", vn: "Phở Thìn Hà Nội", day: "12.27 점심", note: "Gold Coast Mall 1층 · 쿠우쿠우와 같은 몰",
    addr: "Gold Coast Mall, 10 Đường 02 Lý Tự Trọng, Nha Trang, Khánh Hòa" },
  { cat: "식당", name: "쿠우쿠우 나트랑점", vn: "Gold Coast Mall", day: "12.27 저녁", note: "",
    addr: "01 Đ. Trần Hưng Đạo, Nha Trang, Khánh Hòa" },

  { cat: "관광", name: "포나가르 사원", vn: "Tháp Bà Ponagar", day: "12.25", note: "오전 관광 · 어깨 · 무릎 가리는 옷" },
  { cat: "관광", name: "나트랑 대성당", vn: "Nhà thờ Núi Nha Trang", day: "12.25", note: "포나가르 사원 다음" },
  { cat: "관광", name: "빈원더스", vn: "VinWonders Nha Trang", day: "12.26", note: "케이블카로 입장 · 아쿠아리움 · 동물원" },
  { cat: "관광", name: "판랑 양떼목장 · 사막", vn: "Phan Rang", day: "12.28", note: "투어 패키지 예정" },

  { cat: "쇼핑", name: "담시장", vn: "Chợ Đầm", day: "12.27", note: "" },
  { cat: "쇼핑", name: "롯데마트", vn: "Lotte Mart Nha Trang", day: "12.27", note: "장보기 · 기념품" },
  { cat: "쇼핑", name: "야시장", vn: "Chợ đêm Nha Trang", day: "12.27 밤", note: "",
    addr: "02 Nguyễn Thị Minh Khai, Nha Trang, Khánh Hòa" },

  { cat: "숙소", name: "사타 호텔", vn: "Sata Hotel", day: "12.25 새벽", note: "도착 첫날 1박 · 시내" },
  { cat: "숙소", name: "모벤픽 리조트 깜란", vn: "Mövenpick Resort Cam Ranh", day: "12.25 — 12.28", note: "3박 · 체크인 15:00" },

  /* 대안: 고르지 않은 후보들 (나중에 같이 정리 예정) */
  { cat: "대안", name: "피자 포피스", vn: "Pizza 4P's", day: "식당 후보", note: "시내 쩐푸 거리" },
  { cat: "대안", name: "랑응온", vn: "", day: "식당 후보", note: "83 Nguyễn Thị Minh Khai" },
  { cat: "대안", name: "해산물 탄선승 2호점", vn: "Hải sản Thanh Sương 2", day: "식당 후보", note: "9A Trần Phú" }
];

/* ---------- 4) 비용 (EXPENSES) ----------
   세 가족 합계로만 보여줍니다. (가족별 금액은 엑셀 시트에서 관리)
   type: 항공 / 숙박 / 기타  → "숙박 · 항공 제외" 금액 계산에 사용 */
const COSTS = [
  { t: "왕복 항공권", s: "8명 · 인천 — 깜란", amount: 4541600, type: "항공" },
  { t: "모벤픽 리조트 3박", s: "12.25 — 12.28", amount: 3445009, type: "숙박" },
  { t: "사타 호텔 1박", s: "12.24 — 12.25", amount: 110000, type: "숙박" },
  { t: "빈원더스 입장권", s: "8명 · 예상 금액", amount: 392200, type: "기타" }
];
/* 금액이 아직 없는 항목 (정해지면 위 COSTS 로 옮기기) */
const COSTS_LATER = ["식사 · 쿠우쿠우 등", "이동 · 밴, 택시", "판랑 투어", "마사지"];
/* 기본 환율: 1,000동 = 53원 (앱에서 각자 바꿀 수 있음) */
const DEFAULT_RATE = 53;

/* ---------- 5) 준비물 (PACKING) ---------- */
const PACK_GROUPS = ["서류 · 결제", "전자기기", "의류", "음식", "잡화", "기타"];
const DEFAULT_BAGS = ["캐리어", "백팩", "보조가방"];
/* id 는 바꾸지 마세요 (폰에 저장된 체크가 id로 연결됩니다) */
const PACK_ITEMS = [
  { id: "p-passport", t: "여권 8개", g: "서류 · 결제", note: "남은 기간 6개월 이상" },
  { id: "p-eticket", t: "항공권 e-티켓", g: "서류 · 결제", note: "폰에 저장" },
  { id: "p-hotel", t: "숙소 예약 확인서", g: "서류 · 결제" },
  { id: "p-money", t: "해외결제 카드 · 현금(동)", g: "서류 · 결제" },
  { id: "p-insure", t: "여행자보험", g: "서류 · 결제" },
  { id: "p-charger", t: "충전기 · 보조배터리", g: "전자기기", note: "보조배터리는 기내에" },
  { id: "p-esim", t: "eSIM 또는 유심", g: "전자기기" },
  { id: "p-adapter", t: "멀티어댑터", g: "전자기기" },
  { id: "p-grab", t: "그랩(Grab) 앱 설치", g: "전자기기" },
  { id: "p-clothes", t: "반팔 + 얇은 긴팔 겉옷", g: "의류" },
  { id: "p-shoes", t: "샌들 + 운동화", g: "의류" },
  { id: "p-swim", t: "수영복 · 래시가드", g: "의류" },
  { id: "p-temple", t: "사원용 긴 옷", g: "의류", note: "어깨 · 무릎 가리기" },
  { id: "p-snack", t: "아이 간식", g: "음식" },
  { id: "p-umbrella", t: "우산 · 우비", g: "잡화" },
  { id: "p-sun", t: "선크림 · 모자 · 선글라스", g: "잡화" },
  { id: "p-medicine", t: "상비약", g: "잡화", note: "아이 · 부모님" },
  { id: "p-tube", t: "튜브 · 물놀이용품", g: "잡화" },
  { id: "p-stroller", t: "새봄 유모차 · 아기띠", g: "잡화" }
];
/* 준비물 이름으로 묶음을 미리 골라주는 단어 목록 (반자동) */
const GROUP_HINTS = {
  "서류 · 결제": ["여권", "티켓", "비자", "카드", "현금", "보험", "예약", "서류", "지갑", "달러", "동"],
  "전자기기": ["충전", "배터리", "어댑터", "케이블", "선풍기", "폰", "유심", "esim", "이어폰", "카메라", "드라이기", "고데기", "노트북", "태블릿"],
  "의류": ["옷", "바지", "치마", "셔츠", "티", "속옷", "양말", "잠옷", "수영복", "래시", "모자", "신발", "샌들", "운동화", "슬리퍼", "겉옷", "원피스"],
  "음식": ["라면", "컵라면", "간식", "과자", "김", "햇반", "반찬", "커피", "차", "음료", "고추장", "김치", "분유", "이유식"],
  "잡화": ["약", "선크림", "선글라스", "우산", "우비", "튜브", "칫솔", "치약", "화장품", "물티슈", "휴지", "파우치", "빗", "수건", "유모차", "아기띠", "인형"]
};
