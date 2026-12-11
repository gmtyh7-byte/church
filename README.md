# 부천 화평교회 홈페이지

Astro + Tailwind CSS로 만든 화평교회 홈페이지입니다. Vercel에 배포합니다.

## 정보 수정하기

| 바꿀 내용 | 파일 |
| --- | --- |
| 예배 시간, 주소, 연락처, 헌금 계좌, 담임목사, 표어, 다음세대, 카카오맵 키 | `src/data/church.ts` |
| 유튜브 채널·설교 영상 설정 | `src/data/church.ts`의 `links.youtube`, `youtube` |
| 설교 정보 고치기·추가 (제목·본문·설교자·시리즈) | `src/content/sermons/*.md` |
| 교회 소식 | `src/content/news/*.md` |
| 히어로 사진 | `public/images/`에 넣고 `church.ts`의 `hero.image`에 경로 입력 |
| 배포 주소 (sitemap) | `astro.config.mjs`의 `site`, `public/robots.txt` |

`[대괄호]`로 된 값은 자리표시입니다. 실제 값으로 바꿀 때 대괄호도 함께 지워 주세요.
대괄호가 남아 있으면 해당 버튼(전화 걸기, 계좌 복사, 유튜브 링크 등)은 자동으로 숨겨집니다.

## 설교 영상 (유튜브)

설교 목록(`/sermons`)은 **사이트를 빌드할 때마다 유튜브 채널 RSS에서 최근 영상 15개**를 가져와 만듭니다.

- 영상 제목 `(주일오전예배, 설교 제목)`과 설명 `(주일오전예배, 로마서 5장 1~4절, 설교 제목)`에서
  예배 이름·본문·시리즈(예: `대림절(2)_제목` → 시리즈 "대림절")를 자동으로 읽습니다.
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
- 유튜브 RSS는 최근 15개만 주므로, 그보다 오래된 설교를 계속 남기려면 md 파일로 추가해 두세요
  (`title`, `date`, `youtube`를 적으면 됩니다).
- 유튜브에 연결할 수 없을 때는 경고만 남기고 빌드는 계속됩니다.

### 새 설교 자동 반영 (Vercel 배포 훅)

새 영상이 올라와도 사이트를 다시 빌드해야 보입니다.
`.github/workflows/rebuild.yml`이 **매일 낮 12시**와 **주일 오후 3시**(한국 시간)에 Vercel 재배포를 요청합니다.
처음 한 번만 아래처럼 설정해 주세요.

1. **Vercel 배포 훅 만들기**
   Vercel → 이 프로젝트 → Settings → Git → **Deploy Hooks**
   이름 `youtube-rebuild`, 브랜치 `main` 입력 → Create Hook → 만들어진 주소(`https://api.vercel.com/v1/integrations/deploy/...`) 복사
2. **GitHub 시크릿 등록**
   GitHub 저장소 → Settings → Secrets and variables → Actions → **New repository secret**
   Name: `VERCEL_DEPLOY_HOOK`, Secret: 1번에서 복사한 주소 → Add secret
3. **확인**
   GitHub 저장소 → Actions → "설교 영상 자동 갱신" → **Run workflow** → 초록색 체크가 뜨면
   Vercel Deployments에 새 배포가 생깁니다.

배포 훅 주소는 비밀번호처럼 다뤄 주세요 (주소만 알면 누구나 재배포를 일으킬 수 있습니다).
시크릿을 등록하지 않으면 워크플로는 아무것도 하지 않고 넘어갑니다.
저장소에 60일 동안 커밋이 없으면 GitHub가 예약 실행을 멈추므로, 그때는 Actions 탭에서 다시 켜 주세요.

## 개발

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # 타입 검사
npm run build    # dist/ 에 빌드
```

## 배포 (Vercel)

1. vercel.com → Add New Project → 이 GitHub 저장소 선택 → Deploy (설정은 자동 인식)
2. 발급된 주소(예: `https://hwapyeong-church.vercel.app`)를 `astro.config.mjs`의 `site`와 `public/robots.txt`에 반영
3. 카카오 개발자 콘솔 → 플랫폼 → Web 에 배포 주소 등록
4. 구글 서치 콘솔 / 네이버 서치어드바이저에 `sitemap-index.xml` 제출
