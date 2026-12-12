/* ==========================================================
   sw.js — 오프라인 캐시
   한 번 열어두면 해외에서 인터넷이 끊겨도 앱이 열립니다.
   ★ 파일을 수정해서 다시 배포할 때는 아래 VERSION 숫자를 올려주세요.
   ========================================================== */
const VERSION = "v10";
const CACHE = "nhatrang-" + VERSION;
const FONT_CACHE = "nhatrang-fonts";   // 글씨체는 버전과 상관없이 계속 보관
const FILES = [
  "./", "./index.html", "./css/app.css", "./js/data.js", "./js/app.js",
  "./manifest.webmanifest", "./images/icon-192.png", "./images/icon-512.png", "./images/icon-180.png",
  "./images/nha-trang-itinerary-1-1.jpeg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null)))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = e.request.url;
  // 구글 글씨체: 저장된 것 먼저, 없으면 받아서 저장
  if (url.startsWith("https://fonts.googleapis.com") || url.startsWith("https://fonts.gstatic.com")) {
    e.respondWith(caches.open(FONT_CACHE).then(c => c.match(e.request).then(hit => hit ||
      fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
    return;
  }
  if (!url.startsWith(self.location.origin)) return;
  // 앱 파일: 인터넷 먼저 시도 → 실패하면 저장된 것 (항상 최신 일정을 보도록)
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })   // 브라우저에 남은 옛 파일 말고 서버의 새 파일 확인
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
