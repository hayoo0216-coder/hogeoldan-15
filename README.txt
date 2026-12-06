호걸단(HOGEOLDAN) 공식 웹사이트 — 수정본
========================================
홈 → 캐릭터 패널(기본 정보) → 캐릭터 소개(서사·디자인·능력) → 별도 웹툰 페이지.
소개 최하단에 도착하면 안내 문구가 나타납니다. 스크롤이 멈춘 뒤 새로 한 번 더 아래로 스크롤하면 웹툰 페이지로 이동합니다. 웹툰 바로 보기 링크도 있습니다.
모바일은 첫 터치로 패널 확장, 두 번째 터치로 캐릭터 소개 이동. 무당남매 기본 정보는 패널 안에서 스크롤할 수 있습니다.

파일 구조
  index.html: 홈
  style.css: 공통 스타일
  data/site.js: 프로젝트 및 인물별 소개문(profiles), 포스터, 웹툰 이미지 목록, 음원
  js/home.js: 홈 2×2 아이콘 패널
  js/character.js: 캐릭터 소개 및 스크롤 전환
  js/webtoon.js: 웹툰 뷰어
  js/audio.js: 공통 배경음
  character/<slug>/index.html: 캐릭터 소개(NFC 기존 주소)
  character/<slug>/webtoon/index.html: 웹툰 본편
  character/<slug>/webtoon/images.js: 원본 WebP 이미지를 그대로 저장한 묶음 파일
  assets/icons/: 메인 패널 아이콘 (패널 짧은 변의 86% 크기, 원본 그림 잘림 없음)
  메인 패널 여백은 이미지별 배경색을 샘플링하여 적용하고, 이미지 가장자리만 부드럽게 연결합니다.
  assets/posters/: 기존 상세 페이지 포스터 (3:4, 잘림 없음)
  assets/audio/: 배경음(현재 비어 있음)

수정 방법
  data/site.js의 profiles에서 소개 문구를 수정합니다. webtoonTitle이 비어 있으면 캐릭터 이름을 표시합니다.
  웹툰 그림 93장은 원본 WebP 바이트를 Base64로 묶어서 보관합니다. 그림 교체 시 images.js의 해당 항목과 data/site.js의 이미지 목록(가로·세로)을 맞추세요.
  assets/audio/<slug>.mp3를 넣으면 SOUND 버튼이 나타납니다. 브라우저 정책에 따라 첫 사용자 동작 이후 재생됩니다.
  사이트의 기존 URL을 유지하려면 character의 폴더 이름을 변경하지 마세요.
  hotal / kkwaengkkwaengi / sumbi / mudang-nammae

배포: 압축을 푼 폴더의 내용물(index.html, style.css, js, data, assets, character, README.txt)을 기존 GitHub Pages 저장소 루트에 덮어쓰세요.
NFC URL은 기존대로 /character/<slug>/ 입니다. 직접 웹툰 주소는 /character/<slug>/webtoon/ 입니다.
Google Fonts는 인터넷 연결이 필요하며 미연결 시 시스템 글꼴을 사용합니다.

로컬 확인: ZIP 압축을 풀고 index.html을 브라우저에서 여세요.

GitHub 브라우저 업로드 전용: 이 ZIP의 내용물 전체를 기존 저장소 최상위에서 한 번에 드래그합니다. ZIP 자체나 상위 폴더를 올리지 마세요. 기존의 잘못된 최상위 캐릭터 폴더는 새 사이트에서 참조하지 않습니다.
