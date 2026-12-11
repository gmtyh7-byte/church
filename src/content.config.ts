import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * 설교 · 교회 소식 콘텐츠.
 * src/content/ 아래 마크다운 파일 하나가 글 하나입니다.
 * 나중에 Decap CMS를 붙이면 관리자 페이지에서 이 파일들을 만들고 고치게 됩니다.
 */

const sermons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sermons" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** 본문 (예: 요한복음 3:16-21) */
    scripture: z.string(),
    preacher: z.string(),
    /** 유튜브 영상 ID 또는 주소 */
    youtube: z.string().optional(),
    draft: z.boolean().default(false),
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

export const collections = { sermons, news };
