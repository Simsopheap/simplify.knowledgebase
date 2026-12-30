/**
 * What the Video guides page shows from YouTube, as it is there now: the channel's picture, and each video's thumbnail
 * (public/img/videos/), title and description (src/app/core/youtube.ts). Runs before every build (the site is also built every
 * hour, see .github/workflows). What cannot be read stays as it is, and the build goes on.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL('../' + path, import.meta.url);
const DATA = at('src/app/core/youtube.ts');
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

/** by video id: { title, en, km }; en and km are the description's sentence, when it has one */
const data = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8').match(/ = (\{[\s\S]*\});\s*$/)?.[1] ?? '{}') : {};
const before = JSON.stringify(data);
for (const { id } of videos) data[id] ??= {};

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
}

await Promise.all([
  attempt('channel picture', channelPicture),
  ...videos.flatMap((v) => [attempt(`${v.slug} thumbnail`, () => thumbnail(v)), attempt(`${v.slug} title`, () => title(v)), attempt(`${v.slug} description`, () => description(v))]),
]);

// in the order of the list, without the videos that are no longer in it
const next = Object.fromEntries(videos.filter((v) => data[v.id].title).map(({ id }) => [id, { title: data[id].title, en: data[id].en, km: data[id].km }]));
if (JSON.stringify(next) !== before) {
  writeFileSync(DATA, `/** The videos on YouTube, by video id. Written by scripts/youtube.mjs before every build: do not edit. */\nexport const YOUTUBE: Record<string, { title: string; en?: string; km?: string }> = ${JSON.stringify(next, null, 2)};\n`);
  changed.push('titles or descriptions');
}

const total = 1 + 3 * videos.length;
const summary = `read ${total - failed.length} of ${total} from YouTube; ${changed.length ? 'new: ' + changed.join(', ') : 'nothing new'}${failed.length ? '; kept what we have for ' + failed.join(', ') : ''}`;
// on GitHub also a note on the build's page
console.log(process.env.GITHUB_ACTIONS ? `::${failed.length ? 'warning' : 'notice'} title=YouTube::${summary}` : `youtube: ${summary}`);
