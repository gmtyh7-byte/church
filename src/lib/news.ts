import { getCollection, type CollectionEntry } from "astro:content";

export type NewsEntry = CollectionEntry<"news">;

/** 공개된 소식을 최신순으로 */
export async function getPublishedNews(): Promise<NewsEntry[]> {
  return (await getCollection("news", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const newsCategories = ["공지", "행사", "교육", "선교", "소식"] as const;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
