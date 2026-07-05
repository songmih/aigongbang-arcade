const gameGrid = document.querySelector("#gameGrid");
const statusMessage = document.querySelector("#statusMessage");
const gameCount = document.querySelector("#gameCount");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const quickFilterButtons = document.querySelectorAll(".quick-filter");

let games = [];
let activeFilter = "all";
let searchTerm = "";

// v1: 선생님이 games.json에 직접 등록합니다.
// v2: 구글폼으로 학생 게임 제출 후 선생님이 등록할 수 있습니다.
// v3: 학생이 GitHub Pull Request로 games.json 수정 요청을 보낼 수 있습니다.
// v4: WebRTC 테스트 게임을 등록할 수 있습니다.
// v5: Firebase 무료 시그널링 + WebRTC DataChannel 기반 근거리 멀티플레이로 확장할 수 있습니다.
// 현재 v1에서는 WebRTC 실제 연결을 구현하지 않고, 나중에 추가할 예정이라는 안내만 표시합니다.
const fallbackGames = [
  {
    id: "space-tetris-minsu",
    title: "민수의 우주 테트리스",
    creator: "김민수",
    genre: "퍼즐",
    devices: ["PC", "모바일"],
    players: "1인용",
    status: "플레이 가능",
    description: "우주 배경에서 즐기는 블록 퍼즐 게임입니다.",
    url: "#",
    thumbnail: "assets/thumbnails/space-tetris.png",
    tags: ["퍼즐", "모바일", "1인용"],
    orientation: "portrait",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: false,
    nearbyMultiplayer: false,
    multiplayerType: "none",
    platforms: ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  },
  {
    id: "touch-jump-yuna",
    title: "유나의 터치 점프",
    creator: "박유나",
    genre: "액션",
    devices: ["모바일", "PC"],
    players: "1인용",
    status: "테스트중",
    description: "화면을 터치해 장애물을 피하는 빠른 반응 게임입니다.",
    url: "#",
    thumbnail: "assets/thumbnails/touch-jump.png",
    tags: ["터치", "액션", "모바일"],
    orientation: "portrait",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: false,
    nearbyMultiplayer: false,
    multiplayerType: "none",
    platforms: ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  },
  {
    id: "quiz-lab-jihu",
    title: "지후의 퀴즈 연구소",
    creator: "이지후",
    genre: "퀴즈",
    devices: ["PC", "모바일"],
    players: "1인용",
    status: "플레이 가능",
    description: "상식과 코딩 문제를 풀며 점수를 모으는 퀴즈 게임입니다.",
    url: "#",
    thumbnail: "assets/thumbnails/quiz-lab.png",
    tags: ["퀴즈", "코딩", "1인용"],
    orientation: "landscape",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: false,
    nearbyMultiplayer: false,
    multiplayerType: "cloud-room",
    platforms: ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  },
  {
    id: "memory-card-seoyeon",
    title: "서연의 카드 뒤집기",
    creator: "최서연",
    genre: "기억력",
    devices: ["PC", "모바일"],
    players: "1인용",
    status: "업데이트 예정",
    description: "같은 그림 카드를 찾아 제한 시간 안에 모든 카드를 맞추는 게임입니다.",
    url: "#",
    thumbnail: "assets/thumbnails/memory-card.png",
    tags: ["카드", "기억력", "모바일"],
    orientation: "portrait",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: false,
    nearbyMultiplayer: false,
    multiplayerType: "none",
    platforms: ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  },
  {
    id: "lan-tetris-party",
    title: "LAN 테트리스 파티",
    creator: "AI공방",
    genre: "퍼즐",
    devices: ["PC"],
    players: "2~4인용",
    status: "업데이트 예정",
    description: "같은 와이파이의 Windows/macOS 컴퓨터끼리 플레이하는 설치형 LAN 테트리스입니다.",
    url: "#",
    thumbnail: "",
    tags: ["LAN", "설치형", "멀티플레이"],
    orientation: "landscape",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: true,
    nearbyMultiplayer: false,
    multiplayerType: "lan",
    platforms: ["Windows", "macOS"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  },
  {
    id: "button-race-webrtc",
    title: "버튼 레이스 WebRTC 테스트",
    creator: "AI공방",
    genre: "순발력",
    devices: ["PC", "모바일", "태블릿"],
    players: "2인용",
    status: "테스트중",
    description: "근처 친구와 버튼을 빠르게 눌러 겨루는 WebRTC 테스트 게임입니다.",
    url: "#",
    thumbnail: "",
    tags: ["WebRTC", "모바일", "2인용"],
    orientation: "portrait",
    releaseUrl: "",
    downloadable: false,
    lanPlayable: false,
    nearbyMultiplayer: true,
    multiplayerType: "hybrid",
    platforms: ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
    createdAt: "2026-07-05",
    updatedAt: "2026-07-05"
  }
];

async function loadGames() {
  showStatus("게임 데이터를 불러오는 중입니다...");

  try {
    const response = await fetch("games.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("games.json을 불러오지 못했습니다.");
    }

    games = await response.json();
  } catch (error) {
    console.warn(error);
    games = fallbackGames;
    showStatus("games.json을 불러오지 못해 기본 샘플 데이터를 표시합니다.");
  }

  renderGames();
}

function renderGames() {
  const filteredGames = games.filter((game) => matchesFilter(game) && matchesSearch(game));

  gameGrid.innerHTML = "";
  gameCount.textContent = `${filteredGames.length}개의 게임 표시 중`;

  if (filteredGames.length === 0) {
    gameGrid.innerHTML = '<div class="empty-state">조건에 맞는 게임이 없습니다.</div>';
    hideStatus();
    return;
  }

  filteredGames.forEach((game) => {
    gameGrid.appendChild(createGameCard(game));
  });

  if (games === fallbackGames) {
    return;
  }

  hideStatus();
}

function matchesFilter(game) {
  if (activeFilter === "all") {
    return true;
  }

  if (activeFilter === "mobile") {
    return includesAny(getPlatforms(game), ["iPhone", "Galaxy"]) || game.devices.includes("모바일") || game.tags.includes("모바일");
  }

  if (activeFilter === "multiplayer") {
    return getMultiplayerType(game) !== "none" || game.players.includes("2인용") || game.tags.includes("멀티플레이") || game.tags.includes("WebRTC");
  }

  if (activeFilter === "downloadable") {
    return Boolean(game.downloadable);
  }

  if (activeFilter === "lan") {
    return Boolean(game.lanPlayable);
  }

  if (activeFilter === "nearby") {
    return Boolean(game.nearbyMultiplayer);
  }

  if (activeFilter === "webrtc") {
    return ["webrtc", "hybrid"].includes(getMultiplayerType(game));
  }

  if (activeFilter === "cloud-room") {
    return ["cloud-room", "hybrid"].includes(getMultiplayerType(game));
  }

  if (activeFilter === "1인용" || activeFilter === "2인용") {
    return game.players.includes(activeFilter);
  }

  return game.status === activeFilter;
}

function matchesSearch(game) {
  if (!searchTerm) {
    return true;
  }

  const searchableText = [
    game.title,
    game.creator,
    game.genre,
    game.description,
    ...game.tags
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(searchTerm);
}

function createGameCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";

  card.appendChild(createThumbnail(game));

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <div class="card-title-row">
      <h3 class="card-title">${escapeHtml(game.title)}</h3>
      <span class="status-badge ${getStatusClass(game.status)}">${escapeHtml(game.status)}</span>
    </div>
    <div class="meta-list">
      <span>제작자: ${escapeHtml(game.creator)}</span>
      <span>장르: ${escapeHtml(game.genre)}</span>
      <span>기기: ${escapeHtml(game.devices.join(", "))}</span>
      <span>플레이: ${escapeHtml(game.players)}</span>
      <span>방식: ${escapeHtml(getMultiplayerLabel(game))}</span>
    </div>
    <p class="description">${escapeHtml(game.description)}</p>
    <div class="capability-list">
      ${createCapabilityBadges(game).map((badge) => `<span>${escapeHtml(badge)}</span>`).join("")}
    </div>
    <div class="tag-list">
      ${game.tags.map((tag) => `<span>#${escapeHtml(tag)}</span>`).join("")}
    </div>
  `;

  body.appendChild(createActionGroup(game));
  card.appendChild(body);

  return card;
}

function createThumbnail(game) {
  const thumbnail = document.createElement("div");
  thumbnail.className = "thumbnail";

  const fallback = createThumbnailFallback(game);

  if (!game.thumbnail) {
    thumbnail.appendChild(fallback);
    return thumbnail;
  }

  const image = document.createElement("img");
  image.src = game.thumbnail;
  image.alt = `${game.title} 썸네일`;
  image.loading = "lazy";

  image.addEventListener("error", () => {
    thumbnail.innerHTML = "";
    thumbnail.appendChild(fallback);
  });

  thumbnail.appendChild(image);
  return thumbnail;
}

function createThumbnailFallback(game) {
  const fallback = document.createElement("div");
  fallback.className = "thumbnail-fallback";
  fallback.innerHTML = `
    <span class="thumbnail-letter">${escapeHtml(game.title.charAt(0) || game.genre.charAt(0) || "G")}</span>
    <span class="thumbnail-genre">${escapeHtml(game.genre)}</span>
  `;
  return fallback;
}

function createPlayLink(game) {
  const hasPlayableUrl = game.url && game.url !== "#";
  const link = document.createElement("a");
  link.className = hasPlayableUrl ? "play-link" : "play-link is-disabled";
  link.textContent = hasPlayableUrl ? "아케이드에서 플레이" : "준비중";

  if (hasPlayableUrl) {
    link.href = `play.html?id=${encodeURIComponent(game.id)}`;
  } else {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => event.preventDefault());
  }

  return link;
}

function createDownloadLink(game) {
  if (!game.releaseUrl) {
    return null;
  }

  const link = document.createElement("a");
  link.className = "play-link download-link";
  link.textContent = "설치 파일 다운로드";
  link.href = game.releaseUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createActionGroup(game) {
  const group = document.createElement("div");
  group.className = "action-group";
  group.appendChild(createPlayLink(game));

  const downloadLink = createDownloadLink(game);
  if (downloadLink) {
    group.appendChild(downloadLink);
  }

  return group;
}

function createCapabilityBadges(game) {
  const platforms = getPlatforms(game);
  const multiplayerType = getMultiplayerType(game);
  const badges = [];

  if (platforms.includes("Web")) badges.push("웹 플레이");
  if (includesAny(platforms, ["iPhone", "Galaxy"])) badges.push("모바일 지원");
  if (includesAny(platforms, ["iPad", "Android Tablet"])) badges.push("태블릿 지원");
  if (game.downloadable) badges.push("설치 파일");
  if (game.lanPlayable) badges.push("LAN 플레이");
  if (game.nearbyMultiplayer) badges.push("근거리 멀티");
  if (multiplayerType === "webrtc") badges.push("WebRTC");
  if (multiplayerType === "cloud-room") badges.push("방 코드");
  if (multiplayerType === "hybrid") badges.push("클라우드 + WebRTC");

  return badges;
}

function getPlatforms(game) {
  return Array.isArray(game.platforms) ? game.platforms : ["Web"];
}

function getMultiplayerType(game) {
  return game.multiplayerType || "none";
}

function getMultiplayerLabel(game) {
  const labels = {
    none: game.players.includes("1인용") ? "1인용" : "멀티 없음",
    "local-keyboard": "로컬 2인",
    lan: "LAN 플레이",
    webrtc: "WebRTC",
    "cloud-room": "방 코드",
    hybrid: "클라우드 + WebRTC"
  };

  return labels[getMultiplayerType(game)] || "멀티 없음";
}

function includesAny(list, values) {
  return values.some((value) => list.includes(value));
}

function getStatusClass(status) {
  if (status === "플레이 가능") return "status-playable";
  if (status === "테스트중") return "status-testing";
  if (status === "준비중") return "status-ready";
  if (status === "업데이트 예정") return "status-update";
  return "status-ready";
}

function setFilter(filterValue) {
  activeFilter = filterValue;

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filterValue);
  });

  document.querySelector("#games").scrollIntoView({ behavior: "smooth", block: "start" });
  renderGames();
}

function showStatus(message) {
  statusMessage.textContent = message;
  statusMessage.classList.remove("is-hidden");
}

function hideStatus() {
  statusMessage.classList.add("is-hidden");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

quickFilterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderGames();
});

loadGames();
