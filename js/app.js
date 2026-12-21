/* ==========================================================
   app.js — 화면 그리기 · 동작
   여행 내용은 data.js 에 있고, 이 파일은 그것을 화면에 보여줍니다.
   폰에 저장하는 값(체크, 가방, 환율 등)은 localStorage "nt3_state" 하나에 모아 둡니다.
   ========================================================== */

/* ---------- 공통 도구 ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
// 사용자가 입력한 글자를 화면에 안전하게 넣기 위한 변환
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const won = n => Math.round(n).toLocaleString("ko-KR");

/* ---------- 폰에 저장되는 값 ---------- */
const STORE_KEY = "nt3_state";
const state = Object.assign({
  tab: "home",
  day: null,                 // TIMETABLE 에서 고른 날짜 id
  placeCat: "식당",
  rate: DEFAULT_RATE,        // 1,000동 = ?원
  dong: "500000",            // 계산기에 마지막으로 넣은 동 금액
  pack: { done: {}, bag: {}, group: {}, name: {}, custom: [], hide: [], bags: [] }
}, load());
state.pack = Object.assign({ done: {}, bag: {}, group: {}, name: {}, custom: [], hide: [], bags: [] }, state.pack);

// 폰에서 직접 추가한 항목이 기본 목록과 이름이 같으면 기본 항목으로 합칩니다.
// (예: 예전에 기본 "여권"을 빼고 직접 "여권"을 다시 넣었으면 → 기본 자리(맨 위)로 돌아감, 체크·가방은 그대로)
(function mergeDuplicates() {
  const P = state.pack;
  const norm = t => String(t).replace(/[\s·]/g, "").replace(/\d+개$/, "");
  P.custom = P.custom.filter(c => {
    const b = PACK_ITEMS.find(x => norm(P.name[x.id] || x.t) === norm(c.t));
    if (!b) return true;
    P.hide = P.hide.filter(h => h !== b.id);
    if (P.done[c.id]) P.done[b.id] = true;
    if (P.bag[c.id] && !P.bag[b.id]) P.bag[b.id] = P.bag[c.id];
    delete P.done[c.id]; delete P.bag[c.id];
    return false;
  });
  // 기본 목록에서 뺀 유모차가 직접 추가 항목으로 남아 있으면 한 번만 지움
  if (!P.cleanV5) {
    P.custom.filter(c => c.t.includes("유모차")).forEach(c => { delete P.done[c.id]; delete P.bag[c.id]; });
    P.custom = P.custom.filter(c => !c.t.includes("유모차"));
    P.cleanV5 = true;
  }
  save();
})();

function load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 저장 못 해도 앱은 동작 */ } }

/* ---------- 아이콘 (선으로 그린 SVG, 이모지 없음) ---------- */
const ICON = {
  x: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#B7A98F" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>',
  check: '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#E7CFA0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.4 2.4 4.6-5"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#E7CFA0" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M10 3v14M3 10h14"/></svg>',
  share: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9"/></svg>',
  bell: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11V7.5a4 4 0 0 1 8 0V11l1.2 1.5H2.8zM6.5 14a1.6 1.6 0 0 0 3 0"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#E7CFA0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h12M10 4l4 4-4 4"/></svg>'
};

/* ==========================================================
   1) 홈
   ========================================================== */
function renderHome() {
  $("#view-home").innerHTML = `
    ${NOTICES.length ? `<button type="button" class="notice-btn" aria-label="공지 보기">${ICON.bell}<span>공지</span></button>` : ""}
    <div class="home-head">
      <div class="home-date">${esc(CONFIG.dateLabel)}</div>
      <h1 class="home-title">${esc(CONFIG.title)}</h1>
      <div class="home-orn"><span></span><i></i><span></span></div>
      <div class="home-names">${CONFIG.members.map(m => `<span>${esc(m)}</span>`).join("")}</div>
    </div>
    <div class="card home-card">
      <div class="eyebrow">FIVE DAYS</div>
      <div class="scroll">
        ${DAYS.map(d => `
          <button type="button" class="day-row" data-day="${d.id}">
            <span class="badge"><b>${d.date.slice(3)}</b><small>${d.dow}</small></span>
            <span><span class="t" style="display:block">${esc(d.title)}</span><span class="s" style="display:block">${esc(d.sub)}</span></span>
          </button>`).join("")}
      </div>
    </div>`;
  const nb = $("#view-home .notice-btn");
  if (nb) nb.addEventListener("click", openNotice);
  // 날짜를 누르면 그날 TIMETABLE 로 이동
  $("#view-home").querySelectorAll(".day-row").forEach(b =>
    b.addEventListener("click", () => { state.day = b.dataset.day; go("timetable"); }));
}

/* ==========================================================
   2) TIMETABLE
   ========================================================== */
// 여행 기간 중이면 오늘 날짜를 기본으로 (베트남 시간 기준)
// 오늘 날짜(베트남 시간)에 맞는 날을 고름. 여행 전이면 첫날(12.24), 여행 뒤면 마지막 날
function defaultDay() {
  const vn = new Date(Date.now() + (7 * 60 + new Date().getTimezoneOffset()) * 60000);
  const today = String(vn.getMonth() + 1).padStart(2, "0") + "." + String(vn.getDate()).padStart(2, "0");
  const hit = DAYS.find(d => d.date === today);
  if (hit) return hit.id;
  const tripMonth = Number(DAYS[0].date.slice(0, 2));
  const afterTrip = vn.getMonth() + 1 === tripMonth && today > DAYS[DAYS.length - 1].date;
  return (afterTrip ? DAYS[DAYS.length - 1] : DAYS[0]).id;
}

function renderTimetable() {
  if (!DAYS.some(d => d.id === state.day)) state.day = defaultDay();
  const idx = DAYS.findIndex(d => d.id === state.day);
  const d = DAYS[idx];
  $("#view-timetable").innerHTML = `
    <h2 class="page-title">TIMETABLE</h2>
    <div class="chips-days">
      ${DAYS.map(x => `<button type="button" class="chip-day ${x.id === d.id ? "on" : ""}" data-day="${x.id}"><b>${x.date.slice(3)}</b><small>${x.dow}</small></button>`).join("")}
    </div>
    <div class="card tt-card">
      <div class="tt-head">
        <div class="eyebrow">DAY ${String(idx + 1).padStart(2, "0")} · ${d.date} ${d.dow}</div>
        <div class="t">${esc(d.title)}</div>
      </div>
      <div class="scroll" style="padding-top:6px">
        ${d.items.map(it => `
          <div class="tt-row">
            <div class="tt-time ${it.t.length > 5 ? "small" : ""}">${esc(it.t)}</div>
            <div class="tt-dot"><i class="k-${it.kind || "rest"}"></i></div>
            <div>
              <div class="tt-title">${esc(it.title)}${it.tbd ? '<span class="tag-tbd">미정</span>' : ""}${it.booked ? '<span class="tag-booked">예약</span>' : ""}</div>
              ${it.note ? `<div class="tt-note">${esc(it.note)}</div>` : ""}
            </div>
          </div>`).join("")}
      </div>
    </div>`;
  $("#view-timetable").querySelectorAll(".chip-day").forEach(b =>
    b.addEventListener("click", () => { state.day = b.dataset.day; save(); renderTimetable(); }));
}

/* ==========================================================
   3) PLACES
   ========================================================== */
const PLACE_CATS = ["식당", "관광", "쇼핑", "숙소", "대안"];
const mapUrl = p => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.addr || `${p.vn || p.name} Nha Trang`);

function renderPlaces() {
  const list = PLACES.map((p, i) => ({ ...p, i })).filter(p => p.cat === state.placeCat);
  $("#view-places").innerHTML = `
    <h2 class="page-title">PLACES</h2>
    <div class="chips-cat">
      ${PLACE_CATS.map(c => `<button type="button" class="chip-cat ${c === state.placeCat ? "on" : ""}" data-cat="${c}">${c}</button>`).join("")}
    </div>
    <div class="card pl-card">
      <div class="scroll">
        ${list.length ? list.map(p => `
          <div class="pl-row">
            <div class="pl-top"><div class="pl-name">${esc(p.name)}</div><div class="pl-day">${esc(p.day)}</div></div>
            ${p.vn ? `<div class="pl-vn">${esc(p.vn)}</div>` : ""}
            ${p.note ? `<div class="pl-note">${esc(p.note)}</div>` : ""}
            <div class="pl-btns">
              <a class="btn-line" href="${mapUrl(p)}" target="_blank" rel="noopener">지도 열기</a>
              ${(p.vn || p.addr) ? `<button type="button" class="btn-line" data-driver="${p.i}">기사님께 보여주기</button>` : ""}
            </div>
          </div>`).join("") : `<div class="empty">아직 들어간 장소가 없어요.</div>`}
      </div>
    </div>`;
  $("#view-places").querySelectorAll(".chip-cat").forEach(b =>
    b.addEventListener("click", () => { state.placeCat = b.dataset.cat; save(); renderPlaces(); }));
  $("#view-places").querySelectorAll("[data-driver]").forEach(b =>
    b.addEventListener("click", () => showDriver(PLACES[+b.dataset.driver])));
}

// 기사님께 보여주기: 전체 화면에 베트남어 이름 · 주소를 크게
let wakeLock = null;
function showDriver(p) {
  const ov = $("#overlay");
  ov.innerHTML = `
    <div class="drv-top"><span>FOR THE DRIVER</span><button type="button" class="btn-x" aria-label="닫기">${ICON.x}</button></div>
    <div class="drv-ask">Vui lòng đưa tôi đến địa chỉ này.</div>
    <div class="drv-ask-ko">이 주소로 가 주세요.</div>
    <div class="drv-line"></div>
    <div class="drv-ko">${esc(p.name)}</div>
    <div class="drv-vn">${esc(p.vn || p.name)}</div>
    ${p.addr ? `<div class="drv-addr">${esc(p.addr)}</div>` : ""}
    <a class="drv-map" href="${mapUrl(p)}" target="_blank" rel="noopener">구글 지도로 길 안내</a>`;
  ov.classList.add("show");
  $(".btn-x", ov).addEventListener("click", hideDriver);
  // 보여주는 동안 화면이 꺼지지 않게 (지원하는 폰만)
  if (navigator.wakeLock) navigator.wakeLock.request("screen").then(l => wakeLock = l).catch(() => {});
}
function hideDriver() {
  $("#overlay").classList.remove("show");
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}

/* ==========================================================
   4) EXPENSES
   ========================================================== */
function renderExpenses() {
  const total = COSTS.reduce((a, c) => a + c.amount, 0);
  const extra = COSTS.filter(c => c.cat !== "항공" && c.cat !== "숙소").reduce((a, c) => a + c.amount, 0);
  $("#view-expenses").innerHTML = `
    <h2 class="page-title">EXPENSES</h2>
    <div class="card ex-card">
      <div class="ex-sum">
        <div><div class="lbl">합계</div><div style="margin-top:2px"><span class="num" style="font-size:34px">${won(total)}</span><span style="font-size:13px;margin-left:3px">원</span></div></div>
        <div style="text-align:right;padding-bottom:6px"><div class="lbl">숙박 · 항공 제외</div><span class="num" style="font-size:19px">${won(extra)}</span><span class="won">원</span></div>
      </div>
      <div class="scroll">
        ${COST_GROUPS.map(g => {
          const list = COSTS.filter(c => c.cat === g);
          if (!list.length) return "";
          return `<div class="ex-group"><span>${esc(g)}</span><b>${won(list.reduce((a, c) => a + c.amount, 0))}<em>원</em></b></div>
          ${list.map(c => `
          <div class="ex-row">
            <div><div class="t">${esc(c.t)}</div><div class="s">${esc(c.s)}</div></div>
            <div style="white-space:nowrap"><span class="num" style="font-size:19px">${won(c.amount)}</span><span class="won">원</span></div>
          </div>`).join("")}`;
        }).join("")}
        ${COSTS_LATER.length ? `<div class="eyebrow" style="margin:18px 0 2px;letter-spacing:3px">COMING UP</div>
          ${COSTS_LATER.map(t => `<div class="ex-later"><span>${esc(t)}</span><em>정해지면 추가</em></div>`).join("")}` : ""}
      </div>
      <div class="conv">
        <div class="conv-top">
          <span class="eyebrow">DONG → WON</span>
          <label class="conv-rate">1,000동 = <input id="rate" type="text" inputmode="decimal" value="${esc(state.rate)}" aria-label="1,000동당 원화 환율"> 원</label>
        </div>
        <div class="conv-main">
          <div class="conv-in"><input id="dong" type="text" inputmode="numeric" value="${esc(Number(state.dong || 0).toLocaleString("ko-KR"))}" aria-label="동 금액"><span>동</span></div>
          ${ICON.arrow}
          <div class="conv-out"><span id="wonOut"></span><span>원</span></div>
        </div>
      </div>
    </div>`;
  const rate = $("#rate"), dong = $("#dong");
  const calc = () => {
    const r = parseFloat(String(state.rate).replace(/,/g, "")) || 0;
    const d = parseFloat(String(state.dong).replace(/,/g, "")) || 0;
    $("#wonOut").textContent = won(d / 1000 * r) + " ";
  };
  rate.addEventListener("input", () => { state.rate = rate.value.replace(/[^\d.]/g, ""); save(); calc(); });
  rate.addEventListener("blur", () => { if (!parseFloat(state.rate)) { state.rate = DEFAULT_RATE; rate.value = DEFAULT_RATE; save(); calc(); } });
  dong.addEventListener("input", () => {
    state.dong = dong.value.replace(/[^\d]/g, "");
    dong.value = state.dong ? Number(state.dong).toLocaleString("ko-KR") : "";
    save(); calc();
  });
  dong.addEventListener("focus", () => dong.select());
  calc();
}

/* ==========================================================
   5) PACKING
   ========================================================== */
// 기본 목록 + 직접 추가한 목록 (숨긴 항목 제외)
function packItems() {
  const P = state.pack;
  const base = PACK_ITEMS.filter(i => !P.hide.includes(i.id)).map(i => ({ ...i, t: P.name[i.id] || i.t, g: P.group[i.id] || i.g }));
  return base.concat(P.custom);
}
const allBags = () => DEFAULT_BAGS.concat(state.pack.bags);
// 이름을 보고 묶음을 미리 골라줌 (반자동)
function guessGroup(name) {
  const n = name.toLowerCase().replace(/\s/g, "");
  for (const g of Object.keys(GROUP_HINTS)) if (GROUP_HINTS[g].some(w => n.includes(w.toLowerCase()))) return g;
  return "기타";
}

function renderPacking() {
  const P = state.pack, items = packItems();
  const done = items.filter(i => P.done[i.id]).length;
  $("#view-packing").innerHTML = `
    <h2 class="page-title">PACKING</h2>
    <button type="button" class="icon-btn pk-share" aria-label="목록 보내기">${ICON.share}</button>
    <div class="pk-prog">
      <div><span class="num" id="pkDone">${done}</span> / <span id="pkAll">${items.length}</span> 챙겼어요</div>
      <div class="pk-bar"><i id="pkBar" style="width:${items.length ? done / items.length * 100 : 0}%"></i></div>
    </div>
    <div class="card pk-card">
      <div class="scroll">
        ${PACK_GROUPS.map(g => {
          const list = items.filter(i => i.g === g);
          if (!list.length) return "";
          return `<div class="pk-group" data-g="${esc(g)}"><span>${esc(g)}</span><b>${list.filter(i => P.done[i.id]).length} / ${list.length}</b></div>
            ${list.map(i => `
              <div class="pk-row ${P.done[i.id] ? "done" : ""}" data-id="${esc(i.id)}">
                <button type="button" class="pk-check" aria-label="챙김 표시"><i>${ICON.check}</i></button>
                <button type="button" class="pk-body"><span class="pk-t">${esc(i.t)}</span>${i.note ? `<span class="pk-note">${esc(i.note)}</span>` : ""}</button>
                ${P.bag[i.id] ? `<span class="pk-bag">${esc(P.bag[i.id])}</span>` : ""}
              </div>`).join("")}`;
        }).join("")}
      </div>
    </div>
    <button type="button" class="fab" aria-label="준비물 추가">${ICON.plus}</button>`;

  const v = $("#view-packing");
  v.querySelectorAll(".pk-row").forEach(row => {
    const id = row.dataset.id;
    $(".pk-check", row).addEventListener("click", () => toggleCheck(row, id));
    $(".pk-body", row).addEventListener("click", () => openItemSheet(id));
  });
  $(".fab", v).addEventListener("click", () => openItemSheet(null));
  $(".pk-share", v).addEventListener("click", shareList);
}

// 체크: 다시 그리지 않고 그 줄만 바꿔서 모션이 보이게
function toggleCheck(row, id) {
  const P = state.pack;
  P.done[id] = !P.done[id];
  if (!P.done[id]) delete P.done[id];
  save();
  row.classList.remove("pop"); void row.offsetWidth; row.classList.add("pop");
  row.classList.toggle("done", !!P.done[id]);
  if (navigator.vibrate) navigator.vibrate(8);
  // 숫자 · 막대 갱신
  const items = packItems(), done = items.filter(i => P.done[i.id]).length;
  $("#pkDone").textContent = done;
  $("#pkBar").style.width = (items.length ? done / items.length * 100 : 0) + "%";
  const g = items.find(i => i.id === id).g, list = items.filter(i => i.g === g);
  const head = [...document.querySelectorAll(".pk-group")].find(h => h.dataset.g === g);
  if (head) $("b", head).textContent = `${list.filter(i => P.done[i.id]).length} / ${list.length}`;
}

// 준비물 추가 · 고치기 창
function openItemSheet(id) {
  const P = state.pack;
  const item = id ? packItems().find(i => i.id === id) : null;
  const isCustom = item && item.id.startsWith("c-");
  let name = item ? item.t : "", group = item ? item.g : "기타", bag = item ? (P.bag[item.id] || "") : "";
  let groupTouched = !!item;
  const draw = () => {
    openSheet(`
      <div class="sh-top"><span>${item ? "EDIT ITEM" : "ADD ITEM"}</span><button type="button" class="btn-x" data-close aria-label="닫기">${ICON.x}</button></div>
      <div class="sh-lbl">준비물</div>
      <input class="sh-input" id="shName" type="text" value="${esc(name)}" placeholder="예: 컵라면">
      <div class="sh-lbl">묶음 ${!item ? "<em>· 이름을 보고 골라둘게요</em>" : ""}</div>
      <div class="sh-chips" id="shGroup">${PACK_GROUPS.map(g => `<button type="button" class="sh-chip ${g === group ? "on" : ""}" data-v="${esc(g)}">${esc(g)}</button>`).join("")}</div>
      <div class="sh-lbl">넣은 곳</div>
      <div class="sh-chips" id="shBag">${allBags().map(b => `<button type="button" class="sh-chip ${b === bag ? "on" : ""}" data-v="${esc(b)}">${esc(b)}</button>`).join("")}<button type="button" class="sh-chip add" id="shNewBag">+ 새 가방</button></div>
      <button type="button" class="btn-main" id="shSave">${item ? "저장하기" : "추가하기"}</button>
      ${item ? `<button type="button" class="btn-sub" id="shDel">목록에서 빼기</button>` : ""}`);
    const nameIn = $("#shName");
    if (!item) setTimeout(() => nameIn.focus(), 300);
    nameIn.addEventListener("input", () => {
      name = nameIn.value;
      if (!groupTouched) {          // 직접 고르기 전까지는 자동으로 골라줌
        group = name.trim() ? guessGroup(name) : "기타";
        document.querySelectorAll("#shGroup .sh-chip").forEach(c => c.classList.toggle("on", c.dataset.v === group));
      }
    });
    document.querySelectorAll("#shGroup .sh-chip").forEach(c => c.addEventListener("click", () => {
      group = c.dataset.v; groupTouched = true;
      document.querySelectorAll("#shGroup .sh-chip").forEach(x => x.classList.toggle("on", x === c));
    }));
    document.querySelectorAll("#shBag .sh-chip:not(.add)").forEach(c => c.addEventListener("click", () => {
      bag = bag === c.dataset.v ? "" : c.dataset.v;  // 한 번 더 누르면 해제
      document.querySelectorAll("#shBag .sh-chip:not(.add)").forEach(x => x.classList.toggle("on", x.dataset.v === bag));
    }));
    $("#shNewBag").addEventListener("click", () => {
      const nb = (prompt("새 가방 이름", "") || "").trim();
      if (nb && !allBags().includes(nb)) { P.bags.push(nb); save(); }
      if (nb) { bag = nb; name = nameIn.value; draw(); }
    });
    $("#shSave").addEventListener("click", () => {
      name = nameIn.value.trim();
      if (!name) { nameIn.focus(); return; }
      let target = item;
      if (!item) { target = { id: "c-" + Date.now().toString(36), t: name, g: group }; P.custom.push(target); }
      else if (isCustom) { Object.assign(P.custom.find(c => c.id === item.id), { t: name, g: group }); }
      else {
        P.group[item.id] = group;
        const orig = PACK_ITEMS.find(b => b.id === item.id).t;   // 기본 항목은 원래 이름과 다를 때만 저장
        if (name !== orig) P.name[item.id] = name; else delete P.name[item.id];
      }
      if (bag) P.bag[target.id] = bag; else delete P.bag[target.id];
      save(); closeSheet(); renderPacking();
    });
    if (item) $("#shDel").addEventListener("click", () => {
      if (isCustom) P.custom = P.custom.filter(c => c.id !== item.id); else P.hide.push(item.id);
      delete P.done[item.id]; delete P.bag[item.id];
      save(); closeSheet(); renderPacking(); toast("목록에서 뺐어요");
    });
  };
  draw();
}

/* ---------- 목록 보내기 / 가져오기 (서버 없이 링크로) ---------- */
function packPayload() {
  const P = state.pack;
  return { v: 1, custom: P.custom.map(c => ({ t: c.t, g: c.g, b: P.bag[c.id] || "" })),
           bag: Object.fromEntries(Object.entries(P.bag).filter(([k]) => !k.startsWith("c-"))),
           group: P.group, name: P.name, hide: P.hide, bags: P.bags };
}
const toB64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));

async function shareList() {
  const url = location.origin + location.pathname + "#import=" + toB64(JSON.stringify(packPayload()));
  const text = "나트랑 가족여행 준비물 목록이에요. 링크를 열면 앱으로 가져올 수 있어요.";
  try {
    if (navigator.share) { await navigator.share({ title: "준비물 목록", text, url }); return; }
    await navigator.clipboard.writeText(url); toast("링크를 복사했어요");
  } catch (e) { /* 보내기 취소 */ }
}

function checkImport() {
  const m = location.hash.match(/import=([\w-]+)/);
  if (!m) return;
  history.replaceState(null, "", location.pathname);
  let data; try { data = JSON.parse(fromB64(m[1])); } catch (e) { toast("목록을 읽지 못했어요"); return; }
  go("packing");
  openSheet(`
    <div class="sh-top"><span>IMPORT</span><button type="button" class="btn-x" data-close aria-label="닫기">${ICON.x}</button></div>
    <div style="font-size:18px;font-weight:500;margin-top:18px">이 준비물 목록을 가져올까요?</div>
    <div class="sh-text">추가 항목 ${data.custom.length}개와 넣은 곳 정보를 내 목록에 합쳐요.<br>이미 있는 항목은 두 번 들어가지 않고, 내 체크 표시는 그대로예요.</div>
    <button type="button" class="btn-main" id="shImport">가져오기</button>
    <button type="button" class="btn-sub" data-close>그만두기</button>`);
  $("#shImport").addEventListener("click", () => {
    const P = state.pack;
    (data.bags || []).forEach(b => { if (!allBags().includes(b)) P.bags.push(b); });
    Object.entries(data.bag || {}).forEach(([k, b]) => { if (!P.bag[k]) P.bag[k] = b; });
    Object.entries(data.group || {}).forEach(([k, g]) => { if (!P.group[k]) P.group[k] = g; });
    Object.entries(data.name || {}).forEach(([k, n]) => { if (!P.name[k]) P.name[k] = n; });
    (data.hide || []).forEach(h => { if (!P.hide.includes(h)) P.hide.push(h); });
    const names = packItems().map(i => i.t.replace(/\s/g, ""));
    (data.custom || []).forEach((c, n) => {
      if (names.includes(c.t.replace(/\s/g, ""))) return;
      const id = "c-" + Date.now().toString(36) + n;
      P.custom.push({ id, t: c.t, g: PACK_GROUPS.includes(c.g) ? c.g : "기타" });
      if (c.b) { P.bag[id] = c.b; if (!allBags().includes(c.b)) P.bags.push(c.b); }
    });
    save(); closeSheet(); renderPacking(); toast("목록을 가져왔어요");
  });
}

/* ==========================================================
   공통: 아래에서 올라오는 창, 알림, 탭 이동
   ========================================================== */
function openSheet(html) {
  const sh = $("#sheet");
  sh.innerHTML = `<div class="sh-grab"></div>${html}`;
  sh.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeSheet));
  $("#sheet-dim").classList.add("show"); sh.classList.add("show");
}
function closeSheet() { $("#sheet-dim").classList.remove("show"); $("#sheet").classList.remove("show"); }
$("#sheet-dim").addEventListener("click", closeSheet);

/* ---------- 공지 팝업 (홈 화면 왼쪽 위 "공지" 버튼) ---------- */
function openNotice() {
  const box = $("#notice");
  box.innerHTML = `
    <div class="nt-top"><span>NOTICE</span><button type="button" class="nt-x" aria-label="닫기">${ICON.x}</button></div>
    <div class="nt-scroll">
      ${NOTICES.map((n, i) => `
        <section class="nt-item">
          <h3><b>${i + 1}</b>${esc(n.title)}</h3>
          ${noticeRows(n.rows)}
          ${n.steps && n.steps.length ? `
            <div class="nt-sub">헷갈릴만한 내용</div>
            <ol class="nt-steps">${n.steps.map(st => `
              <li>
                <div class="nt-step-body"><div class="nt-k">${esc(st.k)}</div><div class="nt-v">${esc(st.v)}</div></div>
                ${st.copy ? `<button type="button" class="nt-copy" data-copy="${esc(st.copy)}">복사</button>` : ""}
              </li>`).join("")}</ol>` : ""}
          ${noticeRows(n.rowsAfter)}
          ${n.tips && n.tips.length ? `<ul class="nt-tips">${n.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </section>`).join("")}
    </div>`;
  $(".nt-x", box).addEventListener("click", closeNotice);
  box.querySelectorAll(".nt-copy").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copy)));
  $("#notice-dim").classList.add("show"); box.classList.add("show");
}
// 공지의 [이름 / 내용] 줄들
function noticeRows(rows) {
  return (rows || []).map(r => {
    const copyText = r.copy === true ? r.v : r.copy;
    return `
      <div class="nt-row">
        <div class="nt-k">${esc(r.k)}</div>
        <div class="nt-v">${r.link ? `<a href="${esc(externalUrl(r.link))}" target="_blank" rel="noopener">${esc(r.v)}</a>` : esc(r.v)}</div>
        ${copyText ? `<button type="button" class="nt-copy" data-copy="${esc(copyText)}">복사</button>` : ""}
      </div>`;
  }).join("");
}

// 링크를 앱 안이 아니라 휴대폰 기본 브라우저로 열기
//  - 아이폰(iOS 17 이상): x-safari-https:// 주소는 Safari 앱으로 열림
//  - 안드로이드: intent 주소는 기본 브라우저(크롬 · 삼성 인터넷 등)로 열림
//  - 그 밖에는 원래 주소 그대로
function externalUrl(url) {
  const ua = navigator.userAgent;
  const ios = ua.match(/(?:iPhone|iPad|iPod).*? OS (\d+)_/);
  if (ios) return Number(ios[1]) >= 17 ? url.replace(/^https:\/\//, "x-safari-https://") : url;
  if (/Android/.test(ua)) {
    const u = new URL(url);
    return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(url)};end`;
  }
  return url;
}
function closeNotice() { $("#notice-dim").classList.remove("show"); $("#notice").classList.remove("show"); }
$("#notice-dim").addEventListener("click", closeNotice);

// 글자 복사 (오래된 휴대폰도 되도록 예비 방법 포함)
function copyText(text) {
  const done = () => toast("복사했어요");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, () => fallback());
  } else fallback();
  function fallback() {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast("길게 눌러 복사해 주세요"); }
    ta.remove();
  }
}

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

const RENDER = { home: renderHome, timetable: renderTimetable, places: renderPlaces, expenses: renderExpenses, packing: renderPacking };
function go(tab) {
  if (!RENDER[tab]) tab = "home";
  state.tab = tab; save();
  hideDriver(); closeSheet();
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + tab));
  document.querySelectorAll("#tabbar button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  $("#app").classList.toggle("on-home", tab === "home");
  RENDER[tab]();
}
document.querySelectorAll("#tabbar button").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.tab === "timetable") state.day = defaultDay();   // 아래 메뉴로 일정을 열면 오늘 날짜 일정
  go(b.dataset.tab);
}));

/* ---------- 시작 ---------- */
go(location.hash.includes("import=") ? "packing" : "home");
checkImport();

// 오프라인 캐시 등록
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
