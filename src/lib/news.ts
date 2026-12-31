import { getCollection, type CollectionEntry } from "astro:content";
import { isSet } from "../data/church";

export type NewsEntry = CollectionEntry<"news">;

/** 공개된 소식을 최신순으로 (제목이 아직 [자리표시]인 글은 숨김) */
export async function getPublishedNews(): Promise<NewsEntry[]> {
  return (await getCollection("news", ({ data }) => !data.draft && isSet(data.title))).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const newsCategories = ["공지", "행사", "교육", "선교", "소식"] as const;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
