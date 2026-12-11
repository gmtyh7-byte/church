/**
 * 유튜브 채널 RSS(Atom) 읽기.
 * scripts/fetch-youtube.ts(GitHub Action)에서 씁니다. Astro와 무관한 순수 코드라
 * Node에서 바로 실행됩니다 (그래서 다른 파일을 import 하지 않습니다).
 */

/** src/data/youtube-videos.json 에 저장되는 영상 한 개 */
export interface StoredVideo {
  id: string;
  title: string;
  description: string;
  /** 유튜브 게시 시각 (ISO) */
  published: string;
  thumbnail: string;
  url: string;
  /** 처음 저장할 때의 조회수 (중복 업로드 중 하나를 고를 때만 씀, 이후 갱신하지 않음) */
  views: number;
}

const FEED = "https://www.youtube.com/feeds/videos.xml";

function decode(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : "";
};
const attr = (xml: string, name: string, attribute: string) =>
  xml.match(new RegExp(`<${name}\\s[^>]*${attribute}="([^"]*)"`))?.[1] ?? "";

/** YouTube Atom 피드에서 필요한 값만 뽑습니다 (의존성 없음). */
export function parseFeed(xml: string): StoredVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  return entries.flatMap((e) => {
    const id = tag(e, "yt:videoId");
    const published = new Date(tag(e, "published"));
    if (!id || Number.isNaN(published.getTime())) return [];
    return [
      {
        id,
        title: tag(e, "title"),
        description: tag(e, "media:description"),
        published: published.toISOString(),
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: decode(attr(e, "link", "href")) || `https://www.youtube.com/watch?v=${id}`,
        views: Number(attr(e, "media:statistics", "views")) || 0,
      },
    ];
  });
}

async function fetchFeed(query: string): Promise<string | null> {
  const res = await fetch(`${FEED}?${query}`, { signal: AbortSignal.timeout(15_000) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  if (!xml.includes("<feed")) throw new Error("RSS 형식이 아닙니다");
  return xml;
}

/**
 * 채널의 최근 영상(최대 15개)에서 쇼츠를 뺀 목록.
 * 쇼츠는 채널 쇼츠 재생목록(UUSH + 채널 ID 뒷부분) RSS와 /shorts/ 주소로 구분합니다.
 */
export async function fetchChannelVideos(channelId: string): Promise<StoredVideo[]> {
  const xml = await fetchFeed(`channel_id=${channelId}`);
  if (xml === null) throw new Error("채널을 찾을 수 없습니다 (404)");
  const videos = parseFeed(xml);

  const shorts = new Set<string>();
  try {
    const shortsXml = await fetchFeed(`playlist_id=UUSH${channelId.slice(2)}`);
    if (shortsXml) parseFeed(shortsXml).forEach((v) => shorts.add(v.id));
  } catch {
    // 쇼츠 목록을 못 가져와도 /shorts/ 주소 검사만으로 계속 진행
  }
  return videos.filter((v) => !shorts.has(v.id) && !v.url.includes("/shorts/"));
}

/**
 * 저장된 목록에 새 영상을 합칩니다.
 * - 새 영상은 추가, 이미 있는 영상은 제목·설명만 최신으로 (게시 시각·조회수는 그대로)
 * - RSS에서 빠진 옛 영상은 지우지 않고 계속 보관
 */
export function mergeVideos(stored: StoredVideo[], fetched: StoredVideo[]) {
  const byId = new Map(stored.map((v) => [v.id, v]));
  const added: StoredVideo[] = [];
  const updated: StoredVideo[] = [];
  for (const v of fetched) {
    const old = byId.get(v.id);
    if (!old) {
      byId.set(v.id, v);
      added.push(v);
    } else if (old.title !== v.title || old.description !== v.description) {
      byId.set(v.id, { ...old, title: v.title, description: v.description });
      updated.push(v);
    }
  }
  const videos = [...byId.values()].sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id));
  return { videos, added, updated };
}
