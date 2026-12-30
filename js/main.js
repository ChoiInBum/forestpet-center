// =========================================
// 포레스트펫 (ForestPet) - 메인 스크립트 (Vanilla JS)
// =========================================

// 1. 샘플 데이터
const BRANCHES = [
  { region: "서울", name: "서울 강남 본부지부", addr: "서울특별시 강남구 테헤란로 120", phone: "02-555-0101" },
  { region: "서울", name: "서울 마포 서부지부", addr: "서울특별시 마포구 월드컵북로 88", phone: "02-333-0102" },
  { region: "경기", name: "경기 광명 지부", addr: "경기도 광명시 철산로 45", phone: "02-899-0201" },
  { region: "경기", name: "경기 수원 남부지부", addr: "경기도 수원시 영통구 광교중앙로 150", phone: "031-212-0202" },
  { region: "인천", name: "인천 송도 지부", addr: "인천광역시 연수구 컨벤시아대로 90", phone: "032-831-0301" },
  { region: "충청", name: "대전 둔산 지부", addr: "대전광역시 서구 둔산로 72", phone: "042-488-0401" },
  { region: "강원", name: "강원 춘천 지부", addr: "강원특별자치도 춘천시 중앙로 55", phone: "033-252-0501" },
  { region: "경상", name: "부산 해운대 지부", addr: "부산광역시 해운대구 센텀중앙로 66", phone: "051-741-0601" },
  { region: "전라", name: "광주 상무 지부", addr: "광주광역시 서구 상무중앙로 34", phone: "062-371-0701" },
  { region: "제주", name: "제주 연동 지부", addr: "제주특별자치도 제주시 연북로 112", phone: "064-742-0801" }
];

const ANIMALS = [
  {
    id: "A2026-1213-01",
    name: "보리",
    category: "강아지",
    breed: "믹스견",
    age: "1살 4개월",
    gender: "여아 (중성화 완료)",
    branch: "경기 광명 지부",
    status: "입양 가능",
    emoji: "🐶",
    bg: "#f5ebe0",
    desc: "사람을 무척 좋아하고 산책 매너가 좋은 밝은 아이입니다. 기초 예방접종과 건강검진을 모두 마쳤습니다."
  },
  {
    id: "A2026-1212-01",
    name: "루나",
    category: "고양이",
    breed: "코리안 숏헤어",
    age: "8개월",
    gender: "여아 (중성화 완료)",
    branch: "서울 강남 본부지부",
    status: "입양 가능",
    emoji: "🐱",
    bg: "#e8eef2",
    desc: "호기심이 많고 장난감 놀이를 즐기는 애교쟁이입니다. 다른 고양이와도 무난하게 잘 지냅니다."
  },
  {
    id: "B2026-1210-03",
    name: "콩이",
    category: "강아지",
    breed: "푸들",
    age: "2살",
    gender: "남아 (중성화 완료)",
    branch: "인천 송도 지부",
    status: "상담 진행중",
    emoji: "🐩",
    bg: "#f3e8e2",
    desc: "차분하고 배변 훈련이 완벽하게 되어 있어 실내 생활에 매우 잘 적응합니다."
  },
  {
    id: "C2026-1208-02",
    name: "모찌",
    category: "특수동물",
    breed: "드워프 토끼",
    age: "1살",
    gender: "남아",
    branch: "경기 수원 남부지부",
    status: "입양 가능",
    emoji: "🐰",
    bg: "#edf2e8",
    desc: "건초를 잘 먹고 손길에 순하게 반응하는 건강한 토끼입니다."
  },
  {
    id: "A2026-1205-04",
    name: "치즈",
    category: "고양이",
    breed: "치즈 태비",
    age: "1살 10개월",
    gender: "남아 (중성화 완료)",
    branch: "부산 해운대 지부",
    status: "입양 가능",
    emoji: "🐈",
    bg: "#fbf0d9",
    desc: "무릎에 올라와 잠드는 것을 좋아하는 순둥이입니다. 식욕이 좋고 건강합니다."
  },
  {
    id: "A2026-1201-07",
    name: "초코",
    category: "강아지",
    breed: "웰시코기",
    age: "3살",
    gender: "남아 (중성화 완료)",
    branch: "대전 둔산 지부",
    status: "입양 가능",
    emoji: "🐕",
    bg: "#efe6dd",
    desc: "에너지가 넘치고 사람을 잘 따릅니다. 야외 활동을 함께 즐겨주실 가족을 찾습니다."
  },
  {
    id: "C2026-1129-05",
    name: "코코",
    category: "특수동물",
    breed: "왕관앵무",
    age: "1살 6개월",
    gender: "여아",
    branch: "서울 마포 서부지부",
    status: "입양 가능",
    emoji: "🦜",
    bg: "#e9f3ee",
    desc: "휘파람 소리를 잘 따라하며 손에 올라오는 온순한 아이입니다."
  },
  {
    id: "A2026-1125-02",
    name: "하늘",
    category: "고양이",
    breed: "러시안 블루",
    age: "2살 2개월",
    gender: "여아 (중성화 완료)",
    branch: "광주 상무 지부",
    status: "입양 가능",
    emoji: "😺",
    bg: "#eaeef5",
    desc: "조용하고 깔끔한 성격으로 실내 환경에 빠르게 적응합니다."
  }
];

const NEWS_LIST = [
  {
    id: 1,
    type: "소식",
    title: "2026 겨울철 유기동물 방한 용품 지원 캠페인 완료",
    date: "2026.12.15",
    content: "후원자분들의 따뜻한 참여로 전국 10개 지부 및 협력 보호소에 담요, 온열 패드, 겨울 사료 1.2톤을 전달했습니다."
  },
  {
    id: 2,
    type: "소식",
    title: "경기 남부권 열화상 드론 수색팀 2기 발대식",
    date: "2026.12.04",
    content: "야간 실종 반려동물 수색 골든타임을 확보하기 위해 열화상 드론 4대를 추가 도입하고 2기 수색팀을 출범했습니다."
  },
  {
    id: 3,
    type: "소식",
    title: "전국 협력 동물병원 정기 건강검진 협약 확대",
    date: "2026.11.22",
    content: "전국 35개 협력 동물병원과 연계해 입소 동물 기초 검진 및 예방접종 지원 범위를 확대했습니다."
  }
];

const EVENT_LIST = [
  {
    id: 101,
    type: "이벤트",
    title: "책임 입양 가족 대상 기초 건강검진 바우처 증정",
    date: "2026.12.10",
    content: "12월 한 달간 책임 입양을 완료한 보호자님께 전국 협력 동물병원에서 사용할 수 있는 기초 건강검진 바우처를 드립니다."
  },
  {
    id: 102,
    type: "이벤트",
    title: "반려동물 사회화 · 행동교정 무료 세미나 참가자 모집",
    date: "2026.11.28",
    content: "분리불안 완화와 산책 예절을 주제로 전문 훈련사와 함께하는 주말 무료 세미나를 진행합니다."
  },
  {
    id: 103,
    type: "이벤트",
    title: "입양 후기 작성 시 웰컴 케어 키트 선물 증정",
    date: "2026.11.15",
    content: "새로운 가족과 함께하는 일상을 공유해 주신 모든 입양 가족분께 간식과 케어 용품 키트를 보내드립니다."
  }
];

// 공통 토스트 알림
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// 2. 모바일 햄버거 메뉴
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 3. 히어로 슬라이더
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll("#sliderDots .dot");
let currentSlide = 0;

function goToSlide(idx) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (idx + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

document.getElementById("prevSlide").addEventListener("click", () => goToSlide(currentSlide - 1));
document.getElementById("nextSlide").addEventListener("click", () => goToSlide(currentSlide + 1));
dots.forEach((dot) => dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index))));
setInterval(() => goToSlide(currentSlide + 1), 5000);

// 4. 보호 현황 카운트업 (IntersectionObserver)
const countNums = document.querySelectorAll(".count-num");
let statsAnimated = false;

function animateCounters() {
  if (statsAnimated) return;
  statsAnimated = true;

  countNums.forEach((el) => {
    const target = Number(el.dataset.target);
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);
      el.textContent = value.toLocaleString("ko-KR");
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString("ko-KR");
      }
    }
    requestAnimationFrame(update);
  });
}

const statsSection = document.getElementById("stats");
if ("IntersectionObserver" in window && statsSection) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  statsObserver.observe(statsSection);
} else {
  animateCounters();
}

// 5. Scroll-Spy & 맨 위로 버튼
const navLinks = document.querySelectorAll(".main-nav .nav-link");
const spySections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const scrollTopBtn = document.getElementById("scrollTopBtn");

function onScrollUpdate() {
  const scrollY = window.scrollY;
  scrollTopBtn.classList.toggle("show", scrollY > 360);

  let currentId = "";
  spySections.forEach((sec) => {
    if (scrollY >= sec.offsetTop - 140) {
      currentId = "#" + sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === currentId);
  });
}

window.addEventListener("scroll", onScrollUpdate, { passive: true });
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
onScrollUpdate();

// 6. 모달 제어
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.querySelectorAll(".modal-close").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.add("hidden");
  });
});

document.querySelectorAll(".open-lookup").forEach((btn) => {
  btn.addEventListener("click", () => {
    mainNav.classList.remove("open");
    openModal("lookupModal");
  });
});
document.querySelectorAll(".open-consult").forEach((btn) => {
  btn.addEventListener("click", () => {
    mainNav.classList.remove("open");
    if (btn.dataset.category) {
      document.getElementById("consultCategory").value = btn.dataset.category;
    }
    openModal("consultModal");
  });
});

// 7. 전국 지부 필터 + 검색 + 전화번호 복사
const regionTabs = document.getElementById("regionTabs");
const branchSearch = document.getElementById("branchSearch");
const branchList = document.getElementById("branchList");
const branchEmpty = document.getElementById("branchEmpty");
let activeRegion = "전체";

function renderBranches() {
  const keyword = branchSearch.value.trim().toLowerCase();
  const filtered = BRANCHES.filter((b) => {
    const matchRegion = activeRegion === "전체" || b.region === activeRegion;
    const matchKeyword =
      !keyword ||
      b.name.toLowerCase().includes(keyword) ||
      b.addr.toLowerCase().includes(keyword);
    return matchRegion && matchKeyword;
  });

  branchEmpty.classList.toggle("hidden", filtered.length > 0);
  branchList.innerHTML = filtered
    .map(
      (b) => `
    <div class="branch-card">
      <span class="branch-region">${b.region}</span>
      <h3>${b.name}</h3>
      <p class="branch-addr">${b.addr}</p>
      <button type="button" class="copy-phone-btn" data-phone="${b.phone}" data-name="${b.name}">
        📞 ${b.phone} (클릭하여 복사)
      </button>
    </div>
  `
    )
    .join("");
}

regionTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  activeRegion = btn.dataset.region;
  regionTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  console.log("[전국지부 필터]", { region: activeRegion });
  renderBranches();
});

branchSearch.addEventListener("input", renderBranches);

branchList.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-phone-btn");
  if (!btn) return;
  const phone = btn.dataset.phone;
  const name = btn.dataset.name;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(phone).catch(() => {});
  }
  console.log("[지부 전화번호 복사]", { branch: name, phone });
  showToast(`${name} 전화번호(${phone})가 복사되었습니다.`);
});

renderBranches();

// 8. 입양동물 필터 + 찜하기 (localStorage 연동) + 상세 모달
const FAV_KEY = "forestpet_favorites_v1";
const animalTabs = document.getElementById("animalTabs");
const adoptionList = document.getElementById("adoptionList");
const adoptionEmpty = document.getElementById("adoptionEmpty");
const favCountEl = document.getElementById("favCount");
const detailModalContent = document.getElementById("detailModalContent");
let activeCategory = "전체";

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let favorites = loadFavorites();

function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  } catch {}
  favCountEl.textContent = String(favorites.length);
}

function renderAnimals() {
  const filtered = ANIMALS.filter((a) => {
    if (activeCategory === "전체") return true;
    if (activeCategory === "찜목록") return favorites.includes(a.id);
    return a.category === activeCategory;
  });

  adoptionEmpty.classList.toggle("hidden", filtered.length > 0);
  adoptionList.innerHTML = filtered
    .map((a) => {
      const isFav = favorites.includes(a.id);
      return `
      <div class="animal-card" data-id="${a.id}">
        <div class="animal-thumb" style="background:${a.bg};">
          <span class="status-badge">${a.status}</span>
          <button type="button" class="fav-btn" data-fav-id="${a.id}" aria-label="관심 동물 찜하기">
            ${isFav ? "❤️" : "🤍"}
          </button>
          <span>${a.emoji}</span>
        </div>
        <div class="animal-body">
          <h3>${a.name} <small>(${a.breed})</small></h3>
          <p class="animal-meta">${a.age} · ${a.gender}</p>
          <p class="animal-meta">${a.branch}</p>
          <span class="animal-id">${a.id}</span>
        </div>
      </div>
    `;
    })
    .join("");
}

animalTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  animalTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  console.log("[입양동물 필터]", { category: activeCategory, favoriteIds: favorites });
  renderAnimals();
});

adoptionList.addEventListener("click", (e) => {
  // 찜하기 하트 버튼 클릭 처리
  const favBtn = e.target.closest(".fav-btn");
  if (favBtn) {
    e.stopPropagation();
    const id = favBtn.dataset.favId;
    const animal = ANIMALS.find((a) => a.id === id);
    if (favorites.includes(id)) {
      favorites = favorites.filter((fid) => fid !== id);
      showToast(`${animal.name} 찜하기를 해제했습니다.`);
    } else {
      favorites.push(id);
      showToast(`${animal.name}를 관심 동물에 찜했습니다 ❤️`);
    }
    saveFavorites();
    console.log("[관심동물 찜하기 변경]", { animalId: id, favorites });
    renderAnimals();
    return;
  }

  // 카드 클릭 시 상세 모달
  const card = e.target.closest(".animal-card");
  if (!card) return;
  const animal = ANIMALS.find((a) => a.id === card.dataset.id);
  if (!animal) return;

  console.log("[입양동물 상세 조회]", animal);
  detailModalContent.innerHTML = `
    <div style="text-align:center; padding:20px; border-radius:12px; background:${animal.bg}; font-size:3.8rem; margin-bottom:16px;">
      ${animal.emoji}
    </div>
    <span class="animal-id">${animal.id}</span>
    <h2 style="margin:10px 0 6px;">${animal.name} (${animal.breed})</h2>
    <p style="color:#5f6662; font-size:0.9rem; margin-bottom:14px;">
      ${animal.category} · ${animal.age} · ${animal.gender} · ${animal.branch}
    </p>
    <p style="margin-bottom:20px;">${animal.desc}</p>
    <button type="button" class="btn btn-primary btn-full" id="applyAdoptBtn">이 아이 입양 상담 신청하기</button>
  `;
  openModal("detailModal");

  document.getElementById("applyAdoptBtn").addEventListener("click", () => {
    closeModal("detailModal");
    document.getElementById("consultCategory").value = "입양 상담";
    document.getElementById("consultMessage").value = `[${animal.id} / ${animal.name}] 입양 상담 신청합니다.`;
    openModal("consultModal");
  });
});

saveFavorites();
renderAnimals();

// 9. FAQ 아코디언
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-answer").style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// 10. 활동소식 & 이벤트 2단 게시판
function renderBoard(listEl, items) {
  listEl.innerHTML = items
    .map(
      (item) => `
    <li>
      <button type="button" class="board-item-btn" data-id="${item.id}">
        <span class="tag ${item.type === "이벤트" ? "tag-event" : "tag-news"}">${item.type}</span>
        <span class="board-title">${item.title}</span>
        <span class="board-date">${item.date}</span>
      </button>
    </li>
  `
    )
    .join("");
}

const newsBoardList = document.getElementById("newsBoardList");
const eventBoardList = document.getElementById("eventBoardList");
renderBoard(newsBoardList, NEWS_LIST);
renderBoard(eventBoardList, EVENT_LIST);

[newsBoardList, eventBoardList].forEach((board) => {
  board.addEventListener("click", (e) => {
    const btn = e.target.closest(".board-item-btn");
    if (!btn) return;
    const all = [...NEWS_LIST, ...EVENT_LIST];
    const item = all.find((x) => x.id === Number(btn.dataset.id));
    if (!item) return;

    console.log("[소식/이벤트 상세 조회]", item);
    detailModalContent.innerHTML = `
      <span class="tag ${item.type === "이벤트" ? "tag-event" : "tag-news"}">${item.type}</span>
      <h2 style="margin:10px 0 6px;">${item.title}</h2>
      <p style="font-size:0.84rem; color:#5f6662; margin-bottom:16px;">등록일: ${item.date}</p>
      <p style="line-height:1.7;">${item.content}</p>
    `;
    openModal("detailModal");
  });
});

// 11. 식별번호 조회 모달 (콘솔 로깅)
const lookupForm = document.getElementById("lookupForm");
const lookupInput = document.getElementById("lookupInput");
const lookupResult = document.getElementById("lookupResult");

function runLookup(code) {
  const normalized = code.trim().toUpperCase();
  const found = ANIMALS.find((a) => a.id.toUpperCase() === normalized);

  console.log("=== [식별번호 조회 요청] ===", {
    queryCode: normalized,
    found: Boolean(found),
    result: found || null,
    queriedAt: new Date().toLocaleString("ko-KR")
  });

  lookupResult.classList.remove("hidden", "error");
  if (found) {
    lookupResult.innerHTML = `
      <h3 style="margin-bottom:8px;">${found.emoji} ${found.name} (${found.breed}) - ${found.status}</h3>
      <p><strong>식별번호:</strong> ${found.id}</p>
      <p><strong>보호 지부:</strong> ${found.branch}</p>
      <p><strong>나이 / 성별:</strong> ${found.age} / ${found.gender}</p>
      <p style="margin-top:8px; color:#5f6662;">${found.desc}</p>
    `;
  } else {
    lookupResult.classList.add("error");
    lookupResult.innerHTML = `
      <strong>조회 결과가 없습니다.</strong>
      <p style="margin-top:6px;">입력하신 식별번호(<code>${normalized}</code>)를 다시 확인해 주세요.</p>
    `;
  }
}

lookupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runLookup(lookupInput.value);
});

document.querySelectorAll(".sample-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    lookupInput.value = btn.dataset.code;
    runLookup(btn.dataset.code);
  });
});

// 12. 24시 상담톡 폼 제출 (console.table & JSON 출력)
const consultForm = document.getElementById("consultForm");
consultForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("consultName").value.trim(),
    phone: document.getElementById("consultPhone").value.trim(),
    category: document.getElementById("consultCategory").value,
    message: document.getElementById("consultMessage").value.trim(),
    agreed: document.getElementById("consultAgree").checked,
    submittedAt: new Date().toLocaleString("ko-KR")
  };

  console.log("=== [24시 상담톡 접수 데이터] ===");
  console.table(formData);
  console.log("JSON 전송 예시:", JSON.stringify(formData, null, 2));

  showToast("상담 신청이 접수되었습니다! (F12 콘솔창에서 확인하세요)");
  consultForm.reset();
  closeModal("consultModal");
});

// 13. 앱 다운로드 버튼 클릭
document.querySelectorAll(".app-dl-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("[앱 다운로드 클릭]", { store: btn.dataset.store });
    showToast(`${btn.dataset.store} 앱 안내 페이지로 연결됩니다. (콘솔 확인)`);
  });
});
