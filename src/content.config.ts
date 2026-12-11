import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * 설교 · 교회 소식 콘텐츠.
 * src/content/ 아래 마크다운 파일 하나가 글 하나입니다.
 * 나중에 Decap CMS를 붙이면 관리자 페이지에서 이 파일들을 만들고 고치게 됩니다.
 */

export const sermonServices = ["주일예배", "수요예배", "특별"] as const;

/**
 * 설교 md.
 * - youtube 를 적으면 같은 영상의 RSS 정보에 md 값(제목·본문·설교자·시리즈)을 덮어씁니다.
 *   이 경우 비워 둔 항목은 RSS 값을 그대로 씁니다.
 * - youtube 가 없거나 RSS에 없는 영상이면 md만으로 설교가 만들어집니다 (title, date 필요).
 */
const sermons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sermons" }),
  schema: z.object({
    title: z.string().optional(),
    date: z.coerce.date().optional(),
    /** 본문 (예: 요한복음 3:16-21) */
    scripture: z.string().optional(),
    /** 비우면 담임목사 */
    preacher: z.string().optional(),
    /** 시리즈 (예: 빌립보서 내러티브설교) */
    series: z.string().optional(),
    /** 비우면 영상 제목에서 추정, 그것도 없으면 주일예배 */
    service: z.enum(sermonServices).optional(),
    /** 유튜브 영상 ID 또는 주소 (watch, youtu.be, shorts, live 모두 가능) */
    youtube: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * 유튜브 영상 보관함 (src/data/youtube-videos.json).
 * GitHub Action이 매일 채널 RSS에서 새 영상을 받아 이 파일에 쌓습니다. (scripts/fetch-youtube.ts)
 * 빌드할 때는 유튜브에 접속하지 않고 이 파일만 읽습니다.
 */
const videos = defineCollection({
  loader: file("src/data/youtube-videos.json"),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().default(""),
    published: z.coerce.date(),
    thumbnail: z.string(),
    url: z.string(),
    /** 처음 저장할 때의 조회수 (중복 업로드 정리용) */
    views: z.number().default(0),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(["공지", "행사", "교육", "선교", "소식"]).default("소식"),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { sermons, videos, news };
