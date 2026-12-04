# 🌴 나트랑 가족여행 앱

2026.12.24 ~ 12.29 나트랑 3가족 8명 여행 일정 앱 (휴대폰 전용).

## 시작하기
1. 이 폴더를 VS Code로 엽니다.
2. `images/` 폴더에 홈 사진 `nha-trang-itinerary-1-1.jpeg`를 넣습니다.
3. 터미널에서 `claude` 를 실행하면 Claude Code가 `CLAUDE.md`를 읽고 이 프로젝트 규칙대로 작업합니다.
   - 예: "Day2 점심 식당을 ○○로 정했어", "Day3에 15:00 카페 일정 추가해줘"
4. 미리보기: `python3 -m http.server 8000` → 브라우저에서 `http://localhost:8000`

## 폰에 설치하기
GitHub Pages나 Netlify에 올려 https 주소로 연 뒤 "홈 화면에 추가"하면 앱처럼 쓸 수 있고, 한 번 열어두면 인터넷 없이도 열립니다.

## 주로 고치는 파일
- `js/data.js` — 일정·장소·비용·준비물 (내용)
- `css/app.css` — 색상·디자인
