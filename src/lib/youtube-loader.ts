import type { Loader } from "astro/loaders";

/**
 * 유튜브 채널 RSS → "videos" 컬렉션.
 *
 * - 빌드(또는 dev 서버 시작) 때 한 번 RSS를 받아 옵니다. RSS는 최근 15개 영상만 줍니다.
 * - 네트워크·RSS 오류가 나면 경고만 남기고, 이전에 받아 둔 목록(없으면 빈 목록)으로 계속 진행합니다.
 * - 쇼츠는 채널의 쇼츠 재생목록(UUSH…) RSS와 /shorts/ 주소로 구분해 뺍니다.
 */

interface Options {
  channelId: string;
  /** 제목에 이 글자가 있는 영상만 (비우면 전체) */
  keyword?: string;
}

export interface RawVideo {
  id: string;
  title: string;
  description: string;
  published: Date;
  thumbnail: string;
  url: string;
  views: number;
}

const FEED = "https://www.youtube.com/feeds/videos.xml";
const TIMEOUT_MS = 10_000;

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

/** YouTube Atom 피드 파싱 (의존성 없이 필요한 값만) */
export function parseFeed(xml: string): RawVideo[] {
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
        published,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: decode(attr(e, "link", "href")) || `https://www.youtube.com/watch?v=${id}`,
        views: Number(attr(e, "media:statistics", "views")) || 0,
      },
    ];
  });
}

async function fetchText(url: string): Promise<string | null> {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

export function youtubeRssLoader({ channelId, keyword = "" }: Options): Loader {
  return {
    name: "youtube-rss",
    load: async ({ store, logger, parseData, generateDigest }) => {
      if (!/^UC[\w-]{22}$/.test(channelId)) {
        logger.info("youtube.channelId가 비어 있어 유튜브 영상을 가져오지 않습니다.");
        store.clear();
        return;
      }

      let videos: RawVideo[];
      try {
        const xml = await fetchText(`${FEED}?channel_id=${channelId}`);
        if (xml === null) throw new Error("채널을 찾을 수 없습니다 (404)");
        videos = parseFeed(xml);
        if (videos.length === 0 && !xml.includes("<feed")) throw new Error("RSS 형식이 아닙니다");
      } catch (err) {
        const kept = store.keys().length;
        logger.warn(
          `유튜브 RSS를 가져오지 못했습니다: ${(err as Error).message}. ` +
            (kept ? `이전에 받아 둔 영상 ${kept}개로 진행합니다.` : "영상 없이 진행합니다."),
        );
        return;
      }

      // 쇼츠 제외: 채널 쇼츠 재생목록(UUSH + 채널ID 뒷부분). 쇼츠가 없으면 404.
      const shorts = new Set<string>();
      try {
        const xml = await fetchText(`${FEED}?playlist_id=UUSH${channelId.slice(2)}`);
        if (xml) parseFeed(xml).forEach((v) => shorts.add(v.id));
      } catch {
        // 쇼츠 목록을 못 가져와도 계속 진행
      }

      const picked = videos.filter(
        (v) => !shorts.has(v.id) && !v.url.includes("/shorts/") && (!keyword || v.title.includes(keyword)),
      );

      store.clear();
      for (const v of picked) {
        const data = await parseData({ id: v.id, data: { ...v } });
        store.set({ id: v.id, data, digest: generateDigest(data) });
      }
      const skipped = videos.length - picked.length;
      logger.info(`유튜브 영상 ${picked.length}개${skipped ? ` (제외 ${skipped}개)` : ""}`);
    },
  };
}
