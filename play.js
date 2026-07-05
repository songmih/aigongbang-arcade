const gameTitle = document.querySelector("#gameTitle");
const gameDescription = document.querySelector("#gameDescription");
const metaGrid = document.querySelector("#metaGrid");
const badgeList = document.querySelector("#badgeList");
const orientationMessage = document.querySelector("#orientationMessage");
const fullscreenButton = document.querySelector("#fullscreenButton");
const openButton = document.querySelector("#openButton");
const reloadButton = document.querySelector("#reloadButton");
const downloadButton = document.querySelector("#downloadButton");
const noticeMessage = document.querySelector("#noticeMessage");
const playArea = document.querySelector("#playArea");
const gameFrame = document.querySelector("#gameFrame");
const loadingMessage = document.querySelector("#loadingMessage");
const emptyPlayer = document.querySelector("#emptyPlayer");

let currentGame = null;

initPlayer();

async function initPlayer() {
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get("id");

  if (!gameId) {
    showError("게임 id가 없습니다.");
    return;
  }

  try {
    const response = await fetch("games.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("games.json 로딩 실패");
    }

    const games = await response.json();
    currentGame = games.find((game) => game.id === gameId);

    if (!currentGame) {
      showError("게임을 찾을 수 없습니다.");
      return;
    }

    renderGameInfo(currentGame);
    setupPlayer(currentGame);
  } catch (error) {
    console.warn(error);
    showError("게임 정보를 불러오지 못했습니다.");
  }
}

function renderGameInfo(game) {
  document.title = `${game.title} - AI공방 아케이드`;
  gameTitle.textContent = game.title;
  gameDescription.textContent = game.description;

  metaGrid.innerHTML = [
    `제작자: ${game.creator}`,
    `장르: ${game.genre}`,
    `지원 기기: ${getListText(game.devices)}`,
    `플레이: ${game.players}`,
    `상태: ${game.status}`,
    `멀티플레이: ${getMultiplayerLabel(game)}`
  ]
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");

  badgeList.innerHTML = createBadges(game)
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");

  orientationMessage.textContent = getOrientationMessage(game.orientation);

  if (game.releaseUrl) {
    downloadButton.href = game.releaseUrl;
    downloadButton.target = "_blank";
    downloadButton.rel = "noopener noreferrer";
    downloadButton.classList.remove("is-hidden");
  }
}

function setupPlayer(game) {
  if (!hasPlayableUrl(game)) {
    showEmptyPlayer("아직 준비중인 게임입니다.");
    disableExternalButtons();
    return;
  }

  openButton.href = game.url;
  openButton.target = "_blank";
  openButton.rel = "noopener noreferrer";
  openButton.classList.remove("is-disabled");
  openButton.removeAttribute("aria-disabled");

  loadingMessage.textContent = "게임을 불러오는 중입니다...";
  loadingMessage.classList.remove("is-hidden");
  emptyPlayer.hidden = true;
  gameFrame.src = game.url;
}

function hasPlayableUrl(game) {
  return Boolean(game.url && game.url !== "#");
}

function showError(message) {
  gameTitle.textContent = message;
  gameDescription.textContent = "아케이드로 돌아가 게임 목록을 다시 확인해주세요.";
  metaGrid.innerHTML = "";
  badgeList.innerHTML = "";
  orientationMessage.textContent = "";
  showEmptyPlayer(message);
  disableExternalButtons();
}

function showEmptyPlayer(message) {
  loadingMessage.classList.add("is-hidden");
  emptyPlayer.hidden = false;
  emptyPlayer.textContent = message;
  gameFrame.removeAttribute("src");
}

function disableExternalButtons() {
  openButton.href = "#";
  openButton.classList.add("is-disabled");
  openButton.setAttribute("aria-disabled", "true");
}

function reloadFrame() {
  if (!currentGame || !hasPlayableUrl(currentGame)) {
    showEmptyPlayer("아직 준비중인 게임입니다.");
    return;
  }

  loadingMessage.textContent = "게임을 다시 불러오는 중입니다...";
  loadingMessage.classList.remove("is-hidden");

  // cross-origin iframe도 안전하게 다시 로드되도록 src를 잠시 비웠다가 되돌립니다.
  gameFrame.src = "about:blank";
  window.setTimeout(() => {
    gameFrame.src = currentGame.url;
  }, 80);
}

async function requestPlayerFullscreen() {
  try {
    if (!playArea.requestFullscreen) {
      showNotice("이 브라우저에서는 전체화면이 제한될 수 있습니다. 새 창에서 열기를 사용해보세요.");
      return;
    }

    await playArea.requestFullscreen();
  } catch (error) {
    console.warn(error);
    showNotice("이 브라우저에서는 전체화면이 제한될 수 있습니다. 새 창에서 열기를 사용해보세요.");
  }
}

function showNotice(message) {
  noticeMessage.textContent = message;
}

function getOrientationMessage(orientation) {
  if (orientation === "portrait") {
    return "세로 화면에 최적화된 게임입니다.";
  }

  if (orientation === "landscape") {
    return "가로 화면을 권장합니다. 핸드폰을 가로로 돌리면 더 편하게 플레이할 수 있어요.";
  }

  return "세로/가로 모두 플레이할 수 있습니다.";
}

function createBadges(game) {
  const platforms = Array.isArray(game.platforms) ? game.platforms : ["Web"];
  const tags = Array.isArray(game.tags) ? game.tags : [];
  const badges = [];

  if (platforms.includes("Web")) badges.push("웹 플레이");
  if (includesAny(platforms, ["iPhone", "Galaxy"])) badges.push("모바일 지원");
  if (includesAny(platforms, ["iPad", "Android Tablet"])) badges.push("태블릿 지원");
  if (game.downloadable) badges.push("설치 파일");
  if (game.lanPlayable) badges.push("LAN 플레이");
  if (game.nearbyMultiplayer) badges.push("근거리 멀티");
  if (game.multiplayerType === "webrtc") badges.push("WebRTC");
  if (game.multiplayerType === "cloud-room") badges.push("방 코드");
  if (game.multiplayerType === "hybrid") badges.push("클라우드 + WebRTC");

  return [...badges, ...tags.map((tag) => `#${tag}`)];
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

  return labels[game.multiplayerType || "none"] || "멀티 없음";
}

function getListText(value) {
  return Array.isArray(value) ? value.join(", ") : value;
}

function includesAny(list, values) {
  return values.some((value) => list.includes(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

gameFrame.addEventListener("load", () => {
  if (gameFrame.src && gameFrame.src !== "about:blank") {
    loadingMessage.classList.add("is-hidden");
  }
});

fullscreenButton.addEventListener("click", requestPlayerFullscreen);
reloadButton.addEventListener("click", reloadFrame);
openButton.addEventListener("click", (event) => {
  if (openButton.classList.contains("is-disabled")) {
    event.preventDefault();
  }
});
