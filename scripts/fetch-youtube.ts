/**
 * 유튜브 채널 RSS를 받아 새 영상을 src/data/youtube-videos.json 에 쌓습니다.
 *
 *   npm run videos
 *
 * GitHub Action(.github/workflows/update-videos.yml)이 매일 실행하고,
 * 바뀐 내용이 있으면 커밋 → Vercel이 자동으로 다시 배포합니다.
 * 유튜브에 연결하지 못하면 경고만 남기고 파일은 그대로 둡니다 (실패로 끝내지 않음).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { church } from "../src/data/church.ts";
import { fetchChannelVideos, mergeVideos, type StoredVideo } from "../src/lib/youtube-feed.ts";

const FILE = new URL("../src/data/youtube-videos.json", import.meta.url);
const warn = (msg: string) => console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `경고: ${msg}`);

const channelId = church.youtube.channelId.trim();
if (!/^UC[\w-]{22}$/.test(channelId)) {
  warn("church.ts의 youtube.channelId가 비어 있거나 형식이 맞지 않아 건너뜁니다.");
  process.exit(0);
}

const before = existsSync(FILE) ? readFileSync(FILE, "utf8") : "[]\n";
const stored: StoredVideo[] = JSON.parse(before);

let fetched: StoredVideo[];
try {
  fetched = await fetchChannelVideos(channelId);
} catch (err) {
  warn(`유튜브 RSS를 가져오지 못했습니다: ${(err as Error).message}. 저장된 영상 ${stored.length}개를 그대로 둡니다.`);
  process.exit(0);
}

const { videos, added, updated } = mergeVideos(stored, fetched);
const after = `${JSON.stringify(videos, null, 2)}\n`;

if (after === before) {
  console.log(`새 영상 없음 (저장된 영상 ${videos.length}개)`);
} else {
  writeFileSync(FILE, after);
  for (const v of added) console.log(`+ ${v.published.slice(0, 10)} ${v.title} (${v.id})`);
  for (const v of updated) console.log(`~ ${v.title} (${v.id})`);
  console.log(`추가 ${added.length}개, 수정 ${updated.length}개 → 저장된 영상 ${videos.length}개`);
}
