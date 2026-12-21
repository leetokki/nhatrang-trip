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
   booked: true 이면 "예약" 표시 (예약을 마친 일정)
   tbd: true 이면 "미정" 표시
   note: 회색 설명 한 줄 (없으면 생략) */
const DAYS = [
  {
    id: "d1", date: "12.24", dow: "THU",
    title: "나트랑 출발", sub: "인천공항 만나기 · 비행기 21:55",
    items: [
      { t: "19:00", title: "인천공항 만나기", note: "출국장 체크인 카운터 앞", kind: "move" },
      { t: "19:15", title: "탑승수속 · 수하물 · 출국심사", kind: "move" },
      { t: "20:15", title: "공항 저녁", note: "메뉴는 아직 정하지 않았어요", kind: "meal", tbd: true },
      { t: "21:00", title: "면세점 · 게이트 이동", kind: "rest" },
      { t: "21:25", title: "탑승", kind: "fly" },
      { t: "21:55", title: "비행기 ZE563 출발", note: "8명 함께 · 비행 5시간 15분", kind: "fly" }
    ]
  },
  {
    id: "d2", date: "12.25", dow: "FRI",
    title: "나트랑 시내 관광", sub: "포나가르 사원 · 나트랑 대성당",
    items: [
      { t: "01:10", title: "깜란 공항 도착 · 입국", note: "패스트트랙", kind: "fly", booked: true },
      { t: "02:00", title: "Sata 호텔로 이동", note: "공항 픽업 차량", kind: "move", booked: true },
      { t: "02:40", title: "Sata 호텔 도착", note: "시내 · 1박", kind: "rest" },
      { t: "09:00", title: "Sata 호텔 조식", note: "06:30 ~ 10:00", kind: "meal" },
      { t: "10:00", title: "체크아웃 · 대절 밴 출발", note: "16인승 밴 6시간 (10:00 ~ 16:00)", kind: "move", booked: true },
      { t: "10:20", title: "포나가르 사원", note: "어깨 · 무릎 가리는 옷", kind: "see" },
      { t: "11:40", title: "나트랑 대성당", kind: "see" },
      { t: "12:30", title: "점심 · 씀모이가든", kind: "meal" },
      { t: "13:30", title: "65번 과일가게", note: "약 10분", kind: "see" },
      { t: "14:00", title: "리조트로 이동", note: "대절 밴 · 약 1시간", kind: "move" },
      { t: "15:00", title: "모벤픽 체크인", note: "풀빌라", kind: "rest" },
      { t: "18:30", title: "크리스마스 뷔페", note: "리조트 안", kind: "meal", booked: true }
    ]
  },
  {
    id: "d3", date: "12.26", dow: "SAT",
    title: "빈원더스", sub: "케이블카 · 아쿠아리움 · 동물원",
    items: [
      { t: "08:00", title: "리조트 조식", note: "08:00 ~ 09:00", kind: "meal" },
      { t: "09:30", title: "케이블카 승강장으로 이동 · 빈버스", note: "모벤픽 출발 08:45 / 09:30 (유력) · 무료 · 약 50분", kind: "move" },
      { t: "10:00", title: "케이블카 타고 입장", note: "빈원더스 입장권", kind: "see", booked: true },
      { t: "10:30", title: "페어리랜드 · 어드벤처랜드", kind: "see" },
      { t: "12:00", title: "점심 · 원더스 피스트", note: "파크 안", kind: "meal" },
      { t: "13:00", title: "씨월드 아쿠아리움", kind: "see" },
      { t: "14:30", title: "동물원", note: "약 2시간", kind: "see" },
      { t: "16:30", title: "파크 퇴장 · 케이블카 하행", kind: "move" },
      { t: "17:00", title: "탄쓰엉 2호점으로 걸어서", note: "케이블카 승강장에서 도보", kind: "move" },
      { t: "18:00", title: "저녁 · 탄쓰엉 2호점", note: "해산물", kind: "meal" },
      { t: "19:45", title: "리조트 복귀 · 빈버스", note: "탄쓰엉 근처 '주유소 맞은편 19번' 정류장 · 버스 19:00 / 19:45 (유력) / 20:30", kind: "move" }
    ]
  },
  {
    id: "d4", date: "12.27", dow: "SUN",
    title: "휴식 · 쇼핑 · 마사지", sub: "담시장 · 아트 스파 · 야시장",
    items: [
      { t: "08:00", title: "리조트 조식", note: "08:00 ~ 09:00", kind: "meal" },
      { t: "09:30", title: "리조트 휴식 · 산책", note: "11:30 샤워 · 출발 준비", kind: "rest" },
      { t: "12:00", title: "시내로 이동", note: "그랩 2대 · 약 40분", kind: "move" },
      { t: "13:00", title: "점심 · 퍼틴 쌀국수", note: "Gold Coast Mall 1층", kind: "meal" },
      { t: "14:00", title: "담시장 이동 · 구경", kind: "see" },
      { t: "15:00", title: "카페 · La Viet Coffee", note: "담시장 옆 · 16:15쯤 Gold Coast Mall로 이동", kind: "meal" },
      { t: "16:30", title: "마사지 · 아트 스파", note: "Gold Coast Mall 5층 · 1시간 코스 + 여유", kind: "see", booked: true },
      { t: "18:00", title: "롯데마트 쇼핑 · 이동", note: "같은 건물", kind: "see" },
      { t: "18:30", title: "저녁 · 쿠우쿠우", note: "같은 건물 · 2시간", kind: "meal", booked: true },
      { t: "20:30", title: "야시장", note: "약 1시간", kind: "see" },
      { t: "21:30", title: "리조트 복귀", note: "그랩 2대 · 22:10쯤 도착", kind: "move" }
    ]
  },
  {
    id: "d5", date: "12.28", dow: "MON",
    title: "리조트 휴식과 귀국", sub: "레이트 체크아웃 · 밤 비행기",
    items: [
      { t: "08:00", title: "리조트 조식", note: "08:00 ~ 09:00", kind: "meal" },
      { t: "09:30", title: "리조트 휴식 · 산책", note: "수영 · 액티비티", kind: "rest" },
      { t: "12:00", title: "점심", note: "리조트 안", kind: "meal", tbd: true },
      { t: "13:00", title: "짐 정리 · 샤워", kind: "rest" },
      { t: "14:00", title: "레이트 체크아웃 · 짐 보관", kind: "rest" },
      { t: "14:30", title: "리조트에서 놀기", note: "수영장 · 해변", kind: "see" },
      { t: "17:30", title: "공항으로 출발", note: "약 10분", kind: "move", tbd: true },
      { t: "18:00", title: "깜란 공항 도착 · 수속", kind: "move" },
      { t: "19:00", title: "공항 저녁", kind: "meal", tbd: true },
      { t: "21:40", title: "비행기 BX104 출발", note: "영준 · 은주", kind: "fly" },
      { t: "22:45", title: "비행기 VJ834 출발", note: "나머지 6명", kind: "fly" },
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
  { cat: "식당", name: "씀모이가든", vn: "Xóm Mới Garden", day: "12.25 점심", note: "반쎄오 · 분짜 · 넴느엉",
    addr: "144 Võ Trứ, Nha Trang, Khánh Hòa" },
  { cat: "식당", name: "크리스마스 디너 뷔페", vn: "Mövenpick Resort Cam Ranh", day: "12.25 저녁", note: "뷔페 음식" },
  { cat: "식당", name: "원더스 피스트", vn: "VinWonders Nha Trang", day: "12.26 점심", note: "베트남식 덮밥 · 해산물 볶음면" },
  { cat: "식당", name: "탄쓰엉 2호점", vn: "Hải sản Thanh Sương 2", day: "12.26 저녁", note: "게 · 새우 마늘버터구이 · 소라 파기름구이",
    addr: "9A Trần Phú, Nha Trang, Khánh Hòa" },
  { cat: "식당", name: "퍼틴 쌀국수", vn: "Phở Thìn Hà Nội", day: "12.27 13:00", note: "곱창 쌀국수 · 우대갈비 쌀국수 · 반쎄오",
    addr: "Gold Coast Mall, 10 Đường 02 Lý Tự Trọng, Nha Trang, Khánh Hòa" },
  { cat: "식당", name: "La Viet Coffee", vn: "La Viet Coffee", day: "12.27 15:00", note: "코코넛 커피 · 담시장 바로 옆",
    addr: "8 Lê Lợi, Nha Trang, Khánh Hòa" },
  { cat: "식당", name: "쿠우쿠우 나트랑점", vn: "Gold Coast Mall", day: "12.27 저녁", note: "머드크랩 · 자이언트 새우 무제한 뷔페",
    addr: "01 Đ. Trần Hưng Đạo, Nha Trang, Khánh Hòa" },

  { cat: "관광", name: "포나가르 사원", vn: "Tháp Bà Ponagar", day: "12.25 오전", note: "어깨 · 무릎 가리는 옷" },
  { cat: "관광", name: "나트랑 대성당", vn: "Nhà thờ Núi Nha Trang", day: "12.25 오전", note: "포나가르 사원 다음" },
  { cat: "관광", name: "빈원더스", vn: "VinWonders Nha Trang", day: "12.26 종일", note: "케이블카로 입장 · 아쿠아리움 · 동물원" },
  { cat: "관광", name: "아트 스파", vn: "Art Spa", day: "12.27 16:30", note: "Gold Coast Mall 5층 · 1시간 코스",
    addr: "Gold Coast Mall, 01 Trần Hưng Đạo, Nha Trang, Khánh Hòa" },

  { cat: "쇼핑", name: "65번 과일가게", vn: "65 Đ. Võ Trứ", day: "12.25 오후", note: "씀모이가든 근처 · 약 10분",
    addr: "65 Đ. Võ Trứ, Nha Trang, Khánh Hòa" },
  { cat: "쇼핑", name: "롯데마트", vn: "Lotte Mart Gold Coast", day: "12.27 18:00", note: "Gold Coast Mall" },
  { cat: "쇼핑", name: "담시장", vn: "Chợ Đầm", day: "12.27 14:00", note: "퍼틴에서 이동" },
  { cat: "쇼핑", name: "야시장", vn: "Chợ đêm Nha Trang", day: "12.27 20:30", note: "약 1시간",
    addr: "02 Nguyễn Thị Minh Khai, Nha Trang, Khánh Hòa" },

  { cat: "숙소", name: "Sata 호텔", vn: "Sata Hotel", day: "12.25 새벽", note: "도착 첫날 1박 · 시내",
    addr: "24E Nguyễn Thiện Thuật, Nha Trang, Khánh Hòa" },
  { cat: "숙소", name: "모벤픽 리조트 깜란", vn: "Mövenpick Resort Cam Ranh", day: "12.25 — 12.28", note: "풀빌라 3박 · 체크인 15:00",
    addr: "Plot D12 Abc, Cam Lâm, Khánh Hòa" },

  /* 대안: 고르지 않은 후보들 */
  { cat: "대안", name: "피자 포피스", vn: "Pizza 4P's", day: "식당 후보", note: "시내 쩐푸 거리" },
  { cat: "대안", name: "랑응온", vn: "", day: "식당 후보", note: "83 Nguyễn Thị Minh Khai" },
  { cat: "대안", name: "라이씨푸드", vn: "Lai Seafood", day: "식당 후보", note: "시내 해산물" }
];

/* ---------- 4) 비용 (EXPENSES) ----------
   세 가족 합계로만 보여줍니다. (가족별 금액은 엑셀 시트에서 관리)
   cat: 묶음 이름 (화면에서 묶음별 소계로 보여줌)
   "숙박 · 항공 제외" 금액은 항공 · 숙소 묶음을 뺀 합계 */
const COST_GROUPS = ["항공", "숙소", "이동", "식사", "관광 · 체험", "기타"];
const COSTS = [
  { cat: "항공", t: "왕복 항공권", s: "8명 · 인천 — 깜란", amount: 4541600 },
  { cat: "숙소", t: "모벤픽 리조트 3박", s: "12.25 — 12.28 · 풀빌라", amount: 3445009 },
  { cat: "숙소", t: "Sata 호텔 1박", s: "12.25 새벽 · 조식 포함", amount: 113251 },
  { cat: "이동", t: "공항 → Sata 호텔 픽업", s: "12.25 새벽 · 선입금", amount: 65500 },
  { cat: "이동", t: "대절 밴 6시간", s: "12.25 시내 → 리조트 · 예약 완료", amount: 72000 },
  { cat: "이동", t: "그랩 2대 왕복", s: "12.27 리조트 ↔ 시내 · 추정", amount: 84800 },
  { cat: "식사", t: "크리스마스 뷔페", s: "12.25 저녁", amount: 410000 },
  { cat: "식사", t: "쿠우쿠우", s: "12.27 저녁 · 8명", amount: 210000 },
  { cat: "관광 · 체험", t: "빈원더스 입장권", s: "8명 합계 · 선결제", amount: 338165 },
  { cat: "관광 · 체험", t: "아트 스파 마사지", s: "12.27 · 1시간 코스", amount: 172800 },
  { cat: "기타", t: "입국 패스트트랙", s: "12.25 깜란 공항 · 예약 완료", amount: 135200 },
  { cat: "기타", t: "여행자보험", s: "추정", amount: 100000 },
  { cat: "기타", t: "eSIM", s: "4개", amount: 33000 }
];
/* 금액이 아직 없는 항목 (정해지면 위 COSTS 로 옮기기) */
const COSTS_LATER = ["리조트 → 공항 이동", "공항 저녁 (12.24 · 12.28)", "12.27 카페"];
/* 기본 환율: 1,000동 = 53원 (앱에서 각자 바꿀 수 있음) */
const DEFAULT_RATE = 53;

/* ---------- 5) 준비물 (PACKING) ---------- */
const PACK_GROUPS = ["서류 · 결제", "전자기기", "의류", "음식", "잡화", "기타"];
const DEFAULT_BAGS = ["캐리어", "백팩", "보조가방"];
/* id 는 바꾸지 마세요 (폰에 저장된 체크가 id로 연결됩니다)
   기본 항목도 앱에서 이름 · 묶음을 고치거나 뺄 수 있어요 */
const PACK_ITEMS = [
  { id: "p-passport", t: "여권", g: "서류 · 결제", note: "남은 유효기간 6개월 이상" },
  { id: "p-eticket", t: "항공권 e-티켓", g: "서류 · 결제", note: "폰 저장 + 캡처" },
  { id: "p-hotel", t: "숙소 예약 확인서", g: "서류 · 결제", note: "Sata 호텔 · 모벤픽" },
  { id: "p-voucher", t: "마이리얼트립 밴 바우처", g: "서류 · 결제", note: "기사 연락처 캡처" },
  { id: "p-vinticket", t: "빈원더스 티켓 · 연계 밴 예약", g: "서류 · 결제", note: "QR 캡처" },
  { id: "p-card", t: "해외결제 카드", g: "서류 · 결제" },
  { id: "p-cash", t: "현금 (동)", g: "서류 · 결제", note: "팁 · 시장 · 그랩" },
  { id: "p-insure", t: "여행자보험 증서", g: "서류 · 결제", note: "보험사 앱 · 콜센터 번호 저장" },
  { id: "p-passcopy", t: "여권 사본 · 사진", g: "서류 · 결제", note: "분실 대비" },
  { id: "p-charger", t: "휴대폰 충전기 · 케이블", g: "전자기기" },
  { id: "p-battery", t: "보조배터리", g: "전자기기", note: "기내 반입 (위탁 불가)" },
  { id: "p-esim", t: "eSIM 설치 완료", g: "전자기기", note: "출발 전 와이파이에서" },
  { id: "p-clothes", t: "반팔 · 얇은 긴팔 겉옷", g: "의류" },
  { id: "p-swim", t: "수영복 · 래시가드 · 수모", g: "의류" },
  { id: "p-temple", t: "사원 · 성당용 긴 옷", g: "의류", note: "어깨 · 무릎 가림" },
  { id: "p-shoes", t: "샌들 + 편한 운동화", g: "의류" },
  { id: "p-sleep", t: "잠옷 · 속옷 · 양말", g: "의류" },
  { id: "p-flightwear", t: "비행기용 가벼운 겉옷", g: "의류", note: "기내 · 새벽 도착" },
  { id: "p-ramen", t: "컵라면", g: "음식", note: "리조트 간식용" },
  { id: "p-wipes", t: "물티슈", g: "잡화" },
  { id: "p-sunscreen", t: "선크림", g: "잡화" },
  { id: "p-hat", t: "모자", g: "잡화" },
  { id: "p-sunglass", t: "선글라스", g: "잡화" },
  { id: "p-umbrella", t: "우산 · 우비", g: "잡화" },
  { id: "p-medicine", t: "상비약", g: "잡화", note: "소화제 · 지사제 · 해열제 · 밴드" },
  { id: "p-mosquito", t: "모기기피제 · 벌레물림 약", g: "잡화" },
  { id: "p-tube", t: "튜브 · 물놀이용품", g: "잡화" },
  { id: "p-toiletry", t: "세면도구", g: "잡화", note: "리조트 기본 제공 외 개인 것" },
  { id: "p-ziplock", t: "지퍼백 · 비닐봉지", g: "잡화" },
  { id: "p-foldbag", t: "접이식 간이 가방", g: "기타", note: "귀국 짐 늘어날 때" }
];
/* 준비물 이름으로 묶음을 미리 골라주는 단어 목록 (반자동) */
const GROUP_HINTS = {
  "서류 · 결제": ["여권", "티켓", "비자", "카드", "현금", "보험", "예약", "서류", "지갑", "달러", "동"],
  "전자기기": ["충전", "배터리", "어댑터", "케이블", "선풍기", "폰", "유심", "esim", "이어폰", "카메라", "드라이기", "고데기", "노트북", "태블릿"],
  "의류": ["옷", "바지", "치마", "셔츠", "티", "속옷", "양말", "잠옷", "수영복", "래시", "모자", "신발", "샌들", "운동화", "슬리퍼", "겉옷", "원피스"],
  "음식": ["라면", "컵라면", "간식", "과자", "김", "햇반", "반찬", "커피", "차", "음료", "고추장", "김치", "분유", "이유식"],
  "잡화": ["약", "선크림", "선글라스", "우산", "우비", "튜브", "칫솔", "치약", "화장품", "물티슈", "휴지", "파우치", "빗", "수건", "유모차", "아기띠", "인형"]
};

/* ---------- 6) 준비물 공지 (NOTICES) ----------
   홈 화면 왼쪽 위 "공지" 버튼을 누르면 보이는 안내.
   rows: 맨 위 안내 · steps: 헷갈릴만한 내용(번호) · rowsAfter: 그 아래 안내
   link: 누르면 휴대폰 기본 브라우저로 열리는 주소  ·  copy: true(내용) 또는 복사할 글자 */
const NOTICES = [
  {
    title: "입국신고서 작성하기",
    rows: [
      { k: "작성 시기", v: "출국 72시간(3일) 전부터 · 12/22쯤부터 가능" },
      { k: "공식 사이트", v: "prearrival.immigration.gov.vn", link: "https://prearrival.immigration.gov.vn", copy: "https://prearrival.immigration.gov.vn" }
    ],
    steps: [
      { k: "여권 유형", v: "P - Popular Passport (일반 여권)" },
      { k: "비자 정보", v: "\"저는 이 정보를 읽고 이해했습니다.\" 에 V 체크" },
      { k: "비자 종류", v: "단방향 면제" },
      { k: "항공편 코드", v: "ZE563 (가는 비행기)", copy: "ZE563" },
      { k: "호텔 - 주", v: "Khanh Hoa Province" },
      { k: "호텔 - 구역", v: "Nha Trang Ward" },
      { k: "호텔 - 주소", v: "Other 고르고 모벤픽 주소 입력", copy: "Plot D 12 Abc, Cam Hai Dong, Cam Ranh 57615, Vietnam" },
      { k: "메일 인증", v: "메일로 온 인증번호 입력" },
      { k: "마지막", v: "나온 QR코드 캡처" }
    ],
    rowsAfter: [
      { k: "Sata 호텔 (12/25 첫날)", v: "24E Nguyen Thien Thuat street, Tan Lap Ward, Nha Trang, Khanh Hoa, Vietnam", copy: true },
      { k: "모벤픽 (12/25 ~ 12/28)", v: "Plot D 12 Abc, Cam Hai Dong, Cam Ranh 57615, Vietnam", copy: true }
    ],
    tips: [
      "무료예요. 돈을 받는 대행 사이트는 쓰지 마세요.",
      "대표 1명이 '승객 추가'로 가족을 한 번에 등록할 수 있어요.",
      "제출하면 나오는 QR코드를 캡처해 두세요."
    ]
  },
  {
    title: "예약 현황",
    rows: [
      { k: "12/25 01:10 · 깜란 공항", v: "입국 패스트트랙 — 예약 완료 (135,200원)" },
      { k: "12/25 02:00 · 깜란 공항 → Sata 호텔", v: "공항 픽업 — 선입금 (65,500원)" },
      { k: "12/25 10:00 · Sata 호텔 출발", v: "16인승 밴 6시간 대절 (10:00 ~ 16:00) — 예약 완료 (72,000원)" },
      { k: "12/25 18:30 · 모벤픽 리조트", v: "크리스마스 뷔페 — 선입금 (결제 완료)" },
      { k: "12/26 · 빈원더스", v: "입장권 (왕복 케이블카 포함) — 선결제 (338,165원)" },
      { k: "12/27 16:30 · Gold Coast Mall 5층", v: "아트 스파 마사지 (1시간 코스) — 예약 완료 (172,800원)" },
      { k: "12/27 18:30 · Gold Coast Mall", v: "쿠우쿠우 — 후입금 (현장 결제)" }
    ]
  }
];

