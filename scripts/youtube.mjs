/**
 * What the Video guides page shows from YouTube, as it is there now: the channel's picture, and each video's thumbnail
 * (public/img/videos/) and title (src/app/core/video-titles.ts). Runs before every build (the site is also built once a
 * day, see .github/workflows). What cannot be read stays as it is, and the build goes on.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL('../' + path, import.meta.url);
const TITLES = at('src/app/core/video-titles.ts');
const source = readFileSync(at('src/app/core/videos.ts'), 'utf8');
const videos = [...source.matchAll(/slug: '([\w-]+)',\s+id: '([\w-]{11})'/g)].map(([, slug, id]) => ({ slug, id }));
const changed = [];
const failed = [];

async function get(url) {
  const res = await fetch(url, { headers: { 'accept-language': 'en', 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw Object.assign(new Error(`${res.status} from ${new URL(url).host}`), { status: res.status });
  return res;
}

async function attempt(name, work) {
  try {
    await work();
  } catch (e) {
    failed.push(`${name}: ${e.message}`);
  }
}

function savePicture(name, bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('not a JPEG');
  const file = at(`public/img/videos/${name}.jpg`);
  if (existsSync(file) && bytes.equals(readFileSync(file))) return;
  writeFileSync(file, bytes);
  changed.push(`${name}.jpg`);
}

const read = async (url) => Buffer.from(await (await get(url)).arrayBuffer());

async function channelPicture() {
  const channel = source.match(/https:\/\/www\.youtube\.com\/@[\w.-]+/)?.[0];
  if (!channel) throw new Error('no channel address in videos.ts');
  const page = await (await get(channel)).text();
  const address = page.match(/<meta property="og:image" content="(https:\/\/yt3\.(?:googleusercontent|ggpht)\.com\/[^"]+)"/)?.[1];
  if (!address) throw new Error('no picture on the channel page');
  // 176px: sharp at the 44px it is shown in, on every screen
  savePicture('channel', await read(address.replace(/=s\d+/, '=s176')));
}

/** The biggest one YouTube has. Only a 404 means "not in this size": any other error keeps the picture we have. */
async function thumbnail({ slug, id }) {
  for (const size of ['maxresdefault', 'sddefault', 'hqdefault']) {
    try {
      return savePicture(slug, await read(`https://i.ytimg.com/vi/${id}/${size}.jpg`));
    } catch (e) {
      if (e.status !== 404) throw e;
    }
  }
  throw new Error('no thumbnail');
}

const titles = Object.fromEntries([...(existsSync(TITLES) ? readFileSync(TITLES, 'utf8') : '').matchAll(/^ {2}("[\w-]{11}"): (".*"),$/gm)].map(([, id, title]) => [JSON.parse(id), JSON.parse(title)]));
const before = JSON.stringify(titles);

async function title({ id }) {
  const { title } = await (await get(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`)).json();
  if (typeof title !== 'string' || !title.trim()) throw new Error('no title');
  // "Synce": a typing mistake in one title
  titles[id] = title.trim().replace(/\bSynce\b/g, 'Sync');
}

await Promise.all([
  attempt('channel picture', channelPicture),
  ...videos.flatMap((v) => [attempt(`${v.slug} thumbnail`, () => thumbnail(v)), attempt(`${v.slug} title`, () => title(v))]),
]);

const kept = videos.filter((v) => titles[v.id]);
if (JSON.stringify(titles) !== before || !existsSync(TITLES)) {
  const lines = kept.map((v) => `  ${JSON.stringify(v.id)}: ${JSON.stringify(titles[v.id])},\n`).join('');
  writeFileSync(TITLES, `/** The videos' titles on YouTube, by video id. Written by scripts/youtube.mjs before every build: do not edit. */\nexport const VIDEO_TITLES: Record<string, string> = {\n${lines}};\n`);
  changed.push('titles');
}

const done = 1 + 2 * videos.length - failed.length;
const summary = `read ${done} of ${1 + 2 * videos.length} from YouTube; ${changed.length ? 'new: ' + changed.join(', ') : 'nothing new'}${failed.length ? '; kept what we have for ' + failed.join(', ') : ''}`;
// on GitHub also a note on the build's page
console.log(process.env.GITHUB_ACTIONS ? `::${failed.length ? 'warning' : 'notice'} title=YouTube::${summary}` : `youtube: ${summary}`);
