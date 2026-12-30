/**
 * What the Video guides page shows from YouTube, as it is there now: the videos of our playlist in their order (PLAYLIST
 * in src/app/core/videos.ts; empty: all of content/videos.json), then those marked `keep` in content/videos.json, each one's title, length, description and guide page
 * (src/app/core/youtube.ts) and thumbnail (public/img/videos/), and the channel's picture. Runs before every build (the
 * site is also built every hour, see .github/workflows). What cannot be read stays as it is, and the build goes on.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL('../' + path, import.meta.url);
const DATA = at('src/app/core/youtube.ts');
const source = readFileSync(at('src/app/core/videos.ts'), 'utf8');
/** the videos we wrote something about: their pictures have a name of their own, the others the video's id */
const own = JSON.parse(readFileSync(at('content/videos.json'), 'utf8')).filter((v) => /^[\w-]{11}$/.test(v.id));
const slugs = Object.fromEntries(own.map((v) => [v.id, /^[a-z0-9-]+$/.test(v.slug ?? '') ? v.slug : v.id]));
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
  // /ytc/: the letter YouTube draws for a channel without a picture of its own; the last real one is better
  if (address.includes('/ytc/')) throw new Error('the channel has no picture of its own');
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

/** by video id, in the order of the page: { title, length, guide, en, km }; en and km are the description's sentence, when it has one */
const data = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8').match(/ = (\{[\s\S]*?\n\});\n/)?.[1] ?? '{}') : {};

/** The playlist's videos (the first 100). A private playlist or an empty one is an error: the page never loses all its videos. */
async function playlist(list) {
  const page = await (await get(`https://www.youtube.com/playlist?list=${list}`)).text();
  const json = page.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/)?.[1];
  const found = new Map();
  (function walk(node) {
    if (!node || typeof node !== 'object') return;
    const video = node.lockupViewModel ?? node.playlistVideoRenderer;
    const id = video?.contentId ?? video?.videoId;
    if (/^[\w-]{11}$/.test(id ?? '')) found.set(id, JSON.stringify(video).match(/"(?:text|simpleText)":"(\d+(?::\d\d)+)"/)?.[1]);
    else Object.values(node).forEach(walk);
  })(json && JSON.parse(json));
  if (!found.size) throw new Error('no videos in it (is it Public or Unlisted?)');
  return found;
}

async function title({ id }) {
  const { title } = await (await get(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`)).json();
  if (typeof title !== 'string' || !title.trim()) throw new Error('no title');
  // "Synce": a typing mistake in one title
  data[id].title = title.trim().replace(/\bSynce\b/g, 'Sync');
}

/**
 * Only the sentence "This video shows ..." / "វីដេអូនេះបង្ហាញ...", without those words. The rest of a description never
 * comes in: it is long, and it may hold links or a login.
 */
async function description({ id }) {
  const page = await (await get(`https://www.youtube.com/watch?v=${id}`)).text();
  // the player's copy; GitHub's server gets a page without it, so else the one shown under the video
  const string = '("(?:[^"\\\\]|\\\\.)*")';
  const found = (page.match(new RegExp(`"shortDescription":${string}`)) ?? page.match(new RegExp(`"attributedDescription":\\{"content":${string}`)))?.[1];
  if (found === undefined) throw new Error(`no description on the page (${page.length} characters, ${page.match(/"playabilityStatus":\{"status":"(\w+)"/)?.[1] ?? 'no player'})`);
  const seconds = Number(page.match(/"lengthSeconds":"(\d+)"/)?.[1]);
  if (seconds) data[id].length ??= `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const text = JSON.parse(found);
  const sentence = {
    en: text.match(/(?:^|[.!?]\s+)This video shows (?:you )?([^\n]{10,220}?[.!])(?=\s|$)/m)?.[1],
    km: text.match(/(?:^|[?!។]\s*)វីដេអូនេះបង្ហាញ(?:អំពី|ពី)?\s*([^\n។]{10,220}។)/m)?.[1],
  };
  for (const lang of ['en', 'km']) {
    const found = sentence[lang];
    if (found && !/https?:|www\.|@|password|\bPW\b|លេខសម្ងាត់/i.test(found)) data[id][lang] = found[0].toUpperCase() + found.slice(1);
    else delete data[id][lang];
  }
  // a link to a page of this site's guide: "Read the guide" opens it (YouTube shortens a link in the text, not its address)
  const link = `${text} ${decodeURIComponent(page.match(/q=(https%3A%2F%2F[\w.-]+%2Fsimplify\.knowledgebase%2F[\w%.-]+)/)?.[1] ?? '')}`;
  const guide = link.match(/\/simplify\.knowledgebase\/(?:km\/)?(docs(?:\/[a-z0-9-]+)+)/)?.[1];
  if (guide && [`${guide}.md`, `${guide}/index.md`].some((file) => existsSync(at(`content/en/${file}`)))) data[id].guide = guide;
  else delete data[id].guide;
}

await attempt('channel picture', channelPicture);

let ids = Object.keys(slugs);
// these stay on the page, after the playlist's
const keep = own.filter((v) => v.keep).map((v) => v.id);
const list = source.match(/PLAYLIST = '([\w-]+)'/)?.[1];
if (list) {
  if (Object.keys(data).length) ids = Object.keys(data);
  await attempt('playlist', async () => {
    const found = await playlist(list);
    ids = [...found.keys()];
    for (const [id, length] of found) data[id] = { ...data[id], length };
  });
  ids = [...new Set([...ids, ...keep])];
}
const videos = ids.map((id) => ({ id, slug: slugs[id] ?? id }));
for (const { id } of videos) data[id] ??= {};

// a few at a time: YouTube refuses a crowd
const waiting = [...videos];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let v; (v = waiting.shift()); ) {
    await attempt(`${v.slug} thumbnail`, () => thumbnail(v));
    await attempt(`${v.slug} title`, () => title(v));
    await attempt(`${v.slug} description`, () => description(v));
  }
}));

// a video without a title or a picture (private, or not allowed on other sites) waits until it has both
const next = Object.fromEntries(videos.filter((v) => data[v.id].title && existsSync(at(`public/img/videos/${v.slug}.jpg`))).map(({ id }) => {
  const { title, length, guide, en, km } = data[id];
  return [id, { title, length, guide, en, km }];
}));
const file = `import type { OwnVideo } from './videos';\n\n/** The videos on YouTube, by video id, in the order of the page. Written by scripts/youtube.mjs before every build: do not edit. */\nexport const YOUTUBE: Record<string, { title: string; length?: string; guide?: string; en?: string; km?: string }> = ${JSON.stringify(next, null, 2)};\n\n/** content/videos.json */\nexport const OWN: OwnVideo[] = ${JSON.stringify(own, null, 2)};\n`;
if (!existsSync(DATA) || readFileSync(DATA, 'utf8').replaceAll('\r\n', '\n') !== file) {
  writeFileSync(DATA, file);
  changed.push('list, titles or descriptions');
}

const total = 1 + (list ? 1 : 0) + 3 * videos.length;
const summary = `${Object.keys(next).length} videos; read ${total - failed.length} of ${total} from YouTube; ${changed.length ? 'new: ' + changed.join(', ') : 'nothing new'}${failed.length ? '; kept what we have for ' + failed.join(', ') : ''}`;
// on GitHub also a note on the build's page
console.log(process.env.GITHUB_ACTIONS ? `::${failed.length ? 'warning' : 'notice'} title=YouTube::${summary}` : `youtube: ${summary}`);
