# AI공방 웹게임 아케이드

AI공방 웹게임 아케이드는 학생들이 만든 GitHub Pages 웹게임을 한 곳에 모아 전시하는 정적 웹사이트입니다. 서버, 백엔드, 데이터베이스 없이 `index.html`, `style.css`, `script.js`, `games.json`만으로 동작합니다.

## 실행 방법

1. `index.html`을 브라우저에서 연다.
2. 또는 GitHub Pages에 배포한다.

## 배포 주소

아케이드:
https://songmih.github.io/aigongbang-arcade/

샘플 게임 템플릿:
https://songmih.github.io/aigongbang-game-template/

내장 플레이어 테스트:
https://songmih.github.io/aigongbang-arcade/play.html?id=aigongbang-star-catcher-template

## 게임 추가 방법

`games.json`에 게임 객체 하나를 추가하면 메인 페이지에 카드가 자동으로 표시됩니다.

```json
{
  "id": "student-game-id",
  "title": "게임 제목",
  "creator": "제작자 이름",
  "genre": "장르",
  "devices": ["PC", "모바일"],
  "players": "1인용",
  "status": "플레이 가능",
  "description": "게임 설명",
  "url": "https://student-id.github.io/game-name/",
  "thumbnail": "assets/thumbnails/sample.png",
  "tags": ["태그1", "태그2"],
  "orientation": "portrait",
  "releaseUrl": "",
  "downloadable": false,
  "lanPlayable": false,
  "nearbyMultiplayer": false,
  "multiplayerType": "none",
  "platforms": ["Web", "iPhone", "Galaxy", "iPad", "Android Tablet"],
  "createdAt": "2026-07-05",
  "updatedAt": "2026-07-05"
}
```

`url`이 `#`이거나 비어 있으면 `아케이드에서 플레이` 버튼이 `준비중`으로 표시되고 비활성화됩니다. 썸네일 이미지가 없거나 로딩에 실패하면 기본 썸네일 UI가 자동으로 보입니다.

`releaseUrl`은 필수값이 아닙니다. 설치형 게임이 있는 경우에만 GitHub Release 주소를 입력하고, 없으면 빈 문자열로 둡니다.

`multiplayerType`은 아래 값 중 하나를 사용합니다.

```text
none: 멀티플레이 없음
local-keyboard: 한 컴퓨터에서 키보드로 2인 플레이
lan: 같은 와이파이/랜선 PC끼리 플레이
webrtc: WebRTC 기반 근거리 멀티플레이
cloud-room: 무료 클라우드 방 코드 기반 멀티플레이
hybrid: 무료 클라우드 시그널링 + WebRTC P2P
```

## 운영 방식

1. 학생이 자기 게임을 만든다.
2. GitHub Pages로 배포한다.
3. 게임 주소와 정보를 선생님에게 제출한다.
4. 선생님이 확인 후 `games.json`에 등록한다.
5. AI공방 웹게임 아케이드에 게임 카드가 표시된다.

## 아케이드 내장 플레이어

아케이드 내장 플레이어는 `play.html?id=게임id` 형식으로 동작합니다. 주소창에는 학생 GitHub Pages 주소가 직접 표시되지 않고, 아케이드 주소와 게임 id가 표시됩니다. 실제 게임은 `iframe`으로 불러옵니다.

이 방식은 일반 사용자에게 학생 GitHub Pages 주소 노출을 줄이고, 아케이드 안에서 플레이하는 경험을 주기 위한 기능입니다. 하지만 웹 기술 특성상 개발자도구에서 `iframe` 주소와 소스코드를 완전히 숨길 수는 없습니다. 따라서 코드 완전 보호 기능으로 설명하면 안 됩니다.

플레이어 화면에서는 게임 정보, 지원 기기, 멀티플레이 방식, 화면 방향 안내, 전체화면, 새 창에서 열기, 다시 불러오기 버튼을 제공합니다. `releaseUrl`이 있으면 설치 파일 다운로드 버튼도 함께 표시됩니다.

## 실제 학생 게임 연결 테스트

학생 게임을 GitHub Pages에 배포한 뒤, `games.json`의 `url` 값을 실제 주소로 바꾸면 아케이드 내장 플레이어에서 실행됩니다.

예:

```json
"url": "https://student-id.github.io/star-catcher/"
```

등록 후 메인 카드의 아케이드에서 플레이 버튼을 누르면 다음 주소로 이동합니다.

```text
play.html?id=aigongbang-star-catcher-template
```

이 페이지는 `games.json`에서 실제 `url`을 찾아 `iframe`으로 게임을 실행합니다.

현재 `AI공방 별 먹기 템플릿` 샘플 카드는 아래 GitHub Pages 주소에 연결되어 있습니다.

```json
"url": "https://songmih.github.io/aigongbang-game-template/"
```

## 향후 확장 계획

AI공방 웹게임 아케이드는 기본적으로 GitHub Pages 기반 정적 웹게임 전시장입니다.

차후 확장으로 다음을 지원할 수 있습니다.

1. GitHub Release 설치 파일 다운로드
2. Windows/macOS 설치형 LAN 플레이
3. 같은 와이파이 또는 같은 랜선의 PC끼리 플레이
4. 아이폰/갤럭시/태블릿 근거리 멀티플레이
5. 무료 클라우드 시그널링
6. WebRTC P2P 멀티플레이

* 모바일 터치 게임 템플릿 추가
* PWA 지원
* WebRTC 근거리 멀티플레이 테스트 게임 추가
* 방 코드 기반 친구와 플레이 기능
* 학생 GitHub Pull Request 방식 등록

## 현재 v1에서 하지 않는 것

로그인, 회원가입, 관리자 페이지, 댓글, 좋아요, 실시간 랭킹, 데이터베이스, Firebase 연동, WebRTC 실제 연결, 게임 파일 업로드, 학생 직접 등록 기능은 구현하지 않습니다. v1은 GitHub Pages에 바로 올릴 수 있는 정적 전시장입니다.
