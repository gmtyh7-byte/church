# 부천 화평교회 홈페이지

Astro + Tailwind CSS로 만든 화평교회 홈페이지입니다. Vercel에 배포합니다.

## 정보 수정하기

| 바꿀 내용 | 파일 |
| --- | --- |
| 예배 시간, 주소, 연락처, 헌금 계좌, 담임목사, 표어, 다음세대, 카카오맵 키 | `src/data/church.ts` |
| 이번 주 설교 (제목·본문·설교자·유튜브) | `src/content/sermons/*.md` |
| 교회 소식 | `src/content/news/*.md` |
| 히어로 사진 | `public/images/`에 넣고 `church.ts`의 `hero.image`에 경로 입력 |
| 배포 주소 (sitemap) | `astro.config.mjs`의 `site`, `public/robots.txt` |

`[대괄호]`로 된 값은 자리표시입니다. 실제 값으로 바꿀 때 대괄호도 함께 지워 주세요.
대괄호가 남아 있으면 해당 버튼(전화 걸기, 계좌 복사, 유튜브 링크 등)은 자동으로 숨겨집니다.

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
