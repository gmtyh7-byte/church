# 부천 화평교회 홈페이지

Astro + Tailwind CSS로 만든 화평교회 홈페이지입니다. Vercel에 배포합니다.

## 정보 수정하기

| 바꿀 내용 | 파일 |
| --- | --- |
| 예배 시간, 주소, 연락처, 헌금 계좌, 담임목사, 표어, 다음세대, 카카오맵 키 | `src/data/church.ts` |
| 유튜브 채널·설교 영상 설정 | `src/data/church.ts`의 `links.youtube`, `youtube` |
| 유튜브 영상 보관함 (자동 갱신, 직접 고칠 일 없음) | `src/data/youtube-videos.json` |
| 설교 정보 고치기·추가 (제목·본문·설교자·시리즈) | `src/content/sermons/*.md` |
| 교회 소식 | `src/content/news/*.md` |
| 히어로 사진 | `public/images/`에 넣고 `church.ts`의 `hero.image`에 경로 입력 |
| 배포 주소 (sitemap) | `astro.config.mjs`의 `site`, `public/robots.txt` |

`[대괄호]`로 된 값은 자리표시입니다. 실제 값으로 바꿀 때 대괄호도 함께 지워 주세요.
대괄호가 남아 있으면 해당 버튼(전화 걸기, 계좌 복사, 유튜브 링크 등)은 자동으로 숨겨집니다.

## 설교 영상 (유튜브)

설교 목록(`/sermons`)은 저장소의 **`src/data/youtube-videos.json`(영상 보관함)** 으로 만듭니다.

- GitHub Action(`.github/workflows/update-videos.yml`)이 **매일 낮 12시**와 **주일 오후 3시**(한국 시간)에
  유튜브 채널 RSS를 받아 새 영상을 이 파일에 추가하고 커밋합니다.
  Vercel은 그 커밋을 보고 자동으로 다시 배포하므로 **배포 훅이나 시크릿 설정은 필요 없습니다.**
- 유튜브 RSS는 최근 15개만 주지만, 한 번 받은 영상은 파일에 계속 남으므로 설교가 쌓입니다.
- 빌드할 때는 유튜브에 접속하지 않습니다. 유튜브에 문제가 있어도 사이트 빌드에는 영향이 없습니다.
- 바로 받고 싶으면 GitHub 저장소 → **Actions** → "유튜브 설교 영상 받기" → **Run workflow**,
  또는 내 컴퓨터에서 `npm run videos` 후 커밋·push 하세요.

### 자동으로 읽는 정보와 고치는 방법

- 영상 제목 `(주일오전예배, 설교 제목)`과 설명 `(주일오전예배, 로마서 5장 1~4절, 설교 제목)`에서
  예배 이름·본문·시리즈(예: `대림절(2)_제목` → 시리즈 "대림절")를 자동으로 읽습니다.
  예배 날짜는 게시 날짜(한국 시간)와 예배 이름의 요일로 정합니다.
  주일 예배는 월·화요일에 올라오면 직전 주일, 수~일요일에 올라오면 다가오는 주일(당일 포함)로 봅니다
  (주일 전에 미리 올리는 경우와 예배 뒤 자정을 넘겨 올리는 경우 모두 맞게).
  수요·금요·토요 예배는 게시일 이전의 가장 가까운 그 요일입니다. 틀리면 md의 `date`로 고치세요.
- 설교자는 담임목사 이름(`church.ts`의 `pastor.name`)이 기본값입니다.
- 자동으로 읽은 값이 틀렸거나 설교자·시리즈를 바꾸고 싶으면 `src/content/sermons/`에 md 파일을 만듭니다.
  `youtube`에 영상 주소를 적으면 그 영상의 정보를 md 값으로 덮어씁니다. 비워 둔 항목은 자동 값을 씁니다.

```md
---
youtube: https://www.youtube.com/watch?v=WRVek-YkKdY
series: 대림절 설교
preacher: 홍길동 목사
---
(여기에 설교 요약이나 말씀 노트를 적으면 상세 페이지에 함께 나옵니다)
```

- 영상을 목록에서 숨기려면 같은 방식으로 md를 만들고 `draft: true`를 적습니다.
  (유튜브에서 지우거나 비공개로 바꾼 영상도 보관함에는 남아 있으니 이렇게 숨겨 주세요.)
- 설교가 아닌 영상을 한꺼번에 거르려면 `church.ts`의 `youtube.sermonKeyword`에 제목 키워드를 적습니다
  (예: `"예배"`). 보관함은 그대로 두고 화면에서만 거르므로 언제든 바꿀 수 있습니다.
- 보관함을 만들기 전의 옛 설교는 md 파일(`title`, `date`, `youtube`)로 추가할 수 있습니다.

### 참고

- GitHub는 저장소에 60일 동안 활동이 없으면 예약 실행을 멈춥니다. 영상이 꾸준히 올라오면
  이 Action이 직접 커밋하므로 보통 멈추지 않지만, 멈췄다면 Actions 탭에서 다시 켜 주세요.
- Action이 커밋을 올리므로, 내 컴퓨터에서 작업하기 전에는 `git pull`을 먼저 해 주세요.

## 개발

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # 타입 검사
npm run build    # dist/ 에 빌드
npm run videos   # 유튜브 RSS에서 새 영상 받기 (src/data/youtube-videos.json)
```

## 배포 (Vercel)

1. vercel.com → Add New Project → 이 GitHub 저장소 선택 → Deploy (설정은 자동 인식)
2. 발급된 주소(예: `https://church-nine-mocha.vercel.app`)를 `astro.config.mjs`의 `site`와 `public/robots.txt`에 반영
3. 카카오 개발자 콘솔 → 플랫폼 → Web 에 배포 주소 등록
4. 구글 서치 콘솔 / 네이버 서치어드바이저에 `sitemap-index.xml` 제출
