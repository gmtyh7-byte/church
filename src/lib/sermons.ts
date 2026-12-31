import { getCollection, type CollectionEntry } from "astro:content";
import { church, defaultPreacher, isSet } from "../data/church";
import type { sermonServices } from "../content.config";

export type SermonService = (typeof sermonServices)[number];

export interface Sermon {
  /** 주소에 쓰는 ID: 유튜브 영상 ID, 영상이 없으면 md 파일 이름 */
  id: string;
  title: string;
  /** 예배 날짜 */
  date: Date;
  scripture?: string;
  preacher?: string;
  series?: string;
  service: SermonService;
  /** 영상 제목에 적힌 예배 이름 그대로 (예: 주일오전예배) */
  serviceLabel?: string;
  youtubeId?: string;
  thumbnail?: string;
  /** 본문 내용이 있는 md (상세 페이지에서 render) */
  entry?: CollectionEntry<"sermons">;
  /** 같은 날 예배 순서 정렬용 (영상 공개 시각) */
  publishedAt: number;
}

/* ───────────────────────── 유튜브 ID ───────────────────────── */

/** 영상 ID(11자) 또는 유튜브 주소(watch, youtu.be, shorts, live, embed)에서 ID 추출 */
export function toYouTubeId(value?: string): string | undefined {
  if (!isSet(value)) return undefined;
  const v = value.trim();
  if (/^[\w-]{11}$/.test(v)) return v;
  return v.match(/(?:[?&]v=|youtu\.be\/|\/(?:embed|shorts|live|v)\/)([\w-]{11})/)?.[1];
}

/* ──────────────────── 영상 제목·설명 자동 해석 ──────────────────── */

export interface ParsedVideo {
  title: string;
  serviceLabel?: string;
  scripture?: string;
  series?: string;
}

/** "주일오전예배", "수요예배 설교", "금요기도회" 같은 예배 이름 */
const SERVICE_RE = /^[^,()]*(?:예배|에배|기도회)[^,()]*$/;
/** 성경 본문: "로마서 5장 1~4절", "시편147편4~15절", "말라기 4장 2절下" */
const SCRIPTURE_RE = /^(\S+?)\s*(\d+)\s*[장편]\s*(?:(\d+)(?:\s*[~\-–]\s*(\d+))?\s*절?)?\s*(.*)$/;

/** 본문 표기를 "로마서 5장 1~4절" 형태로 맞춥니다. */
export function normalizeScripture(text: string): string {
  const m = text.trim().match(SCRIPTURE_RE);
  if (!m) return text.trim();
  const [, book, chapter, from, to, rest] = m;
  const unit = /^시편?$/.test(book) ? "편" : "장";
  let out = `${book} ${chapter}${unit}`;
  if (from) out += ` ${from}${to ? `~${to}` : ""}절`;
  return rest ? `${out}${rest}` : out;
}

const looksLikeScripture = (s: string) => /\d+\s*[장편]/.test(s);

/** "대림절(2)_환난과 소망" → 시리즈 "대림절", 제목 "환난과 소망" / "영적전쟁, 양육시리즈11" → 시리즈 "양육시리즈" */
function splitSeries(title: string): { title: string; series?: string } {
  const numbered = title.match(/^(.+?)\s*\(\s*\d+\s*\)\s*[_:\-–]\s*(.+)$/);
  if (numbered) return { series: numbered[1].trim(), title: numbered[2].trim() };
  const tail = title.match(/^(.+?),?\s+(\S*시리즈)\s*\d+$/);
  if (tail) return { series: tail[2], title: tail[1].replace(/,$/, "").trim() };
  return { title };
}

/** 괄호 안 쉼표 목록: "(주일오전예배, 로마서 5장 1~4절, 제목)" → ["주일오전예배", "로마서 5장 1~4절", "제목"] */
function parenParts(text: string): string[] | undefined {
  const m = text.match(/\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/);
  return m?.[1].split(",").map((s) => s.trim()).filter(Boolean);
}

/**
 * 화평교회 채널의 제목 형식을 읽어 예배 이름·본문·시리즈를 뽑습니다.
 *  - 현재: 제목 "(주일오전예배, 설교 제목)" / 설명 "(주일오전예배, 로마서 5장 1~4절, 설교 제목)"
 *  - 예전: 제목 "눅8장26~30절 (영적전쟁, 양육시리즈11)" / 설명 "24년9월11일 (수요예배)"
 * 형식이 맞지 않으면 제목을 그대로 씁니다.
 */
export function parseVideo(rawTitle: string, description = ""): ParsedVideo {
  const title = rawTitle.trim();
  const result: ParsedVideo = { title };

  const titleParts = parenParts(title);
  const descParts = parenParts(description.split("\n")[0] ?? "");

  if (titleParts && SERVICE_RE.test(titleParts[0])) {
    // 현재 형식
    result.serviceLabel = titleParts[0];
    result.title = titleParts.slice(1).join(", ") || title;
    const scripture = descParts?.find(looksLikeScripture);
    if (scripture) result.scripture = normalizeScripture(scripture);
  } else {
    // 예전 형식: "본문 (제목)"
    const old = title.match(/^(.+?\d+\s*[장편][^(]*?)\s*\((.+)\)\s*$/);
    if (old && looksLikeScripture(old[1])) {
      result.scripture = normalizeScripture(old[1]);
      result.title = old[2].trim();
    }
    const label = descParts?.find((p) => SERVICE_RE.test(p)) ?? description.match(/(\S*(?:예배|기도회))/)?.[1];
    if (label) result.serviceLabel = label.replace(/\s*설교$/, "");
  }

  const { title: t, series } = splitSeries(result.title);
  result.title = t;
  if (series) result.series = series;
  return result;
}

export function serviceOf(label?: string): SermonService | undefined {
  if (!label) return undefined;
  if (label.includes("주일")) return "주일예배";
  if (label.includes("수요")) return "수요예배";
  return "특별";
}

/* ───────────────────────── 날짜 ───────────────────────── */

const KST = 9 * 60 * 60 * 1000;

/** 한국 시간 기준 그날 0시(UTC 자정으로 표현)의 Date */
function kstDay(date: Date): Date {
  const k = new Date(date.getTime() + KST);
  return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()));
}

/**
 * 예배 날짜 추정 (한국 시간 기준, 예배 이름의 요일 사용).
 * 유튜브 게시 시각은 예배 날짜와 다릅니다. 주일 오전 영상은 주일 전에 미리 올리기도 하고
 * 예배 뒤 자정을 넘겨 올리기도 하며, 수요예배는 수요일 저녁이나 목요일 아침에 올라옵니다.
 *  - 주일: 월·화 게시 → 직전 주일 / 수~일 게시 → 다가오는 주일(당일 포함)
 *  - 수요·금요·토요: 게시일 이전(당일 포함)의 가장 가까운 그 요일
 *  - 그 밖(성탄축하예배 등): 게시일
 * 틀리면 md의 date로 고칠 수 있습니다.
 */
export function serviceDate(published: Date, label?: string): Date {
  const day = kstDay(published);
  const weekday =
    label?.includes("주일") ? 0
    : label?.includes("수요") ? 3
    : label?.includes("금요") ? 5
    : label?.includes("토요") ? 6
    : undefined;
  if (weekday === undefined) return day;
  const dow = day.getUTCDay();
  if (weekday === 0) {
    // 주일 예배: 교회가 주일 전에 미리 올리는 경우가 있어서
    // 월·화요일 게시 → 직전 주일, 수~토요일 게시 → 다가오는 주일, 주일 게시 → 그날
    const shift = dow === 1 || dow === 2 ? -dow : (7 - dow) % 7;
    return new Date(day.getTime() + shift * 86_400_000);
  }
  // 수요·금요·토요: 게시일 이전(당일 포함)의 가장 가까운 그 요일
  const back = (dow - weekday + 7) % 7;
  return new Date(day.getTime() - back * 86_400_000);
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** 2026-12-06 → 2026.12.06 (목록용) */
export const shortDate = (d: Date) => isoDate(d).replaceAll("-", ".");

/** 설교 목록 한 페이지에 보여 줄 개수 */
export const SERMONS_PER_PAGE = 15;

/* ───────────────────────── 합치기 ───────────────────────── */

/** md 값이 [자리표시]거나 비었으면 무시 */
const pick = (v?: string) => (isSet(v) ? v.trim() : undefined);

let cache: Promise<Sermon[]> | undefined;

/**
 * 유튜브 RSS 영상 + md 설교를 합쳐 최신순으로 돌려줍니다.
 * - 같은 유튜브 영상이면 md 값(제목·본문·설교자·시리즈·예배·날짜)이 우선
 * - md에만 있는 설교도 포함, draft 는 제외 (draft md가 가리키는 영상도 숨김)
 * - 같은 날 같은 예배·제목으로 두 번 올라간 영상은 조회수가 많은 쪽 하나만
 */
export function getSermons(): Promise<Sermon[]> {
  cache ??= loadSermons();
  return cache;
}

async function loadSermons(): Promise<Sermon[]> {
  const [videos, mdAll] = await Promise.all([getCollection("videos"), getCollection("sermons")]);

  const mdByVideo = new Map<string, CollectionEntry<"sermons">>();
  const hiddenVideos = new Set<string>();
  const mdOnly: CollectionEntry<"sermons">[] = [];
  for (const md of mdAll) {
    const vid = toYouTubeId(md.data.youtube);
    if (md.data.draft) {
      if (vid) hiddenVideos.add(vid);
      continue;
    }
    if (vid && videos.some((v) => v.id === vid)) mdByVideo.set(vid, md);
    else mdOnly.push(md);
  }

  // 1) 유튜브 영상
  const fromVideos = new Map<string, Sermon & { views: number }>();
  const keyword = church.youtube.sermonKeyword.trim();
  for (const { data: v } of videos) {
    if (hiddenVideos.has(v.id)) continue;
    if (keyword && !v.title.includes(keyword)) continue;
    const parsed: ParsedVideo = church.youtube.autoParse ? parseVideo(v.title, v.description) : { title: v.title };
    const md = mdByVideo.get(v.id)?.data;
    const service = md?.service ?? serviceOf(parsed.serviceLabel) ?? "주일예배";
    const sermon = {
      id: v.id,
      title: pick(md?.title) ?? parsed.title,
      date: md?.date ?? serviceDate(v.published, parsed.serviceLabel),
      scripture: pick(md?.scripture) ?? parsed.scripture,
      preacher: pick(md?.preacher) ?? defaultPreacher,
      series: pick(md?.series) ?? parsed.series,
      service,
      serviceLabel: parsed.serviceLabel,
      youtubeId: v.id,
      thumbnail: v.thumbnail,
      entry: mdByVideo.get(v.id),
      publishedAt: v.published.getTime(),
      views: v.views,
    };

    // 중복 업로드 정리 (md로 직접 지정한 영상은 그대로 둠)
    const key = `${isoDate(sermon.date)}|${sermon.serviceLabel ?? sermon.service}|${sermon.title}`;
    const prev = fromVideos.get(key);
    if (prev && !prev.entry && !sermon.entry) {
      const keepNew = sermon.views > prev.views || (sermon.views === prev.views && sermon.publishedAt > prev.publishedAt);
      if (keepNew) fromVideos.set(key, sermon);
    } else {
      fromVideos.set(prev ? `${key}|${v.id}` : key, sermon);
    }
  }

  // 2) md에만 있는 설교 (제목·날짜가 있어야 함)
  const fromMd: Sermon[] = mdOnly.flatMap((md) => {
    const d = md.data;
    const title = pick(d.title);
    if (!title || !d.date) {
      console.warn(`[sermons] ${md.id}.md: 유튜브 목록에 없는 설교는 title과 date가 필요합니다. 건너뜁니다.`);
      return [];
    }
    const youtubeId = toYouTubeId(d.youtube);
    return [
      {
        id: youtubeId ?? md.id,
        title,
        date: d.date,
        scripture: pick(d.scripture),
        preacher: pick(d.preacher) ?? defaultPreacher,
        series: pick(d.series),
        service: d.service ?? "주일예배",
        youtubeId,
        thumbnail: youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined,
        entry: md,
        publishedAt: d.date.getTime(),
      },
    ];
  });

  const all: Sermon[] = [...[...fromVideos.values()].map(({ views: _, ...s }) => s), ...fromMd];
  // 날짜 최신순, 같은 날은 늦게 드린 예배(나중에 공개된 영상)가 먼저
  return all.sort((a, b) => b.date.getTime() - a.date.getTime() || b.publishedAt - a.publishedAt);
}

/** 메인에 보여 줄 최신 주일 설교 (같은 날이면 먼저 드린 오전 예배). 주일 설교가 없으면 가장 최신 설교. */
export async function getLatestSundaySermon(): Promise<Sermon | undefined> {
  const sermons = await getSermons();
  const sunday = sermons.filter((s) => s.service === "주일예배");
  if (sunday.length === 0) return sermons[0];
  const latestDay = sunday[0].date.getTime();
  return sunday.filter((s) => s.date.getTime() === latestDay).sort((a, b) => a.publishedAt - b.publishedAt)[0];
}
