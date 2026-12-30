/**
 * The picture of our YouTube channel, as it is on YouTube now, into public/img/videos/channel.jpg. Runs before every
 * build (the site is also built once a day, see .github/workflows). YouTube not reachable: the picture we have stays,
 * and the build goes on.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../public/img/videos/channel.jpg', import.meta.url);
const source = readFileSync(new URL('../src/app/core/videos.ts', import.meta.url), 'utf8');

try {
  const channel = source.match(/https:\/\/www\.youtube\.com\/@[\w.-]+/)?.[0];
  if (!channel) throw new Error('no channel address in videos.ts');
  const get = async (url) => {
    const res = await fetch(url, { headers: { 'accept-language': 'en', 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
    return res;
  };
  const page = await (await get(channel)).text();
  const address = page.match(/<meta property="og:image" content="(https:\/\/yt3\.(?:googleusercontent|ggpht)\.com\/[^"]+)"/)?.[1];
  if (!address) throw new Error('no picture on the channel page');
  // 176px: sharp at the 44px it is shown in, on every screen
  const picture = Buffer.from(await (await get(address.replace(/=s\d+/, '=s176'))).arrayBuffer());
  if (picture[0] !== 0xff || picture[1] !== 0xd8) throw new Error('the picture is not a JPEG');
  if (picture.equals(readFileSync(FILE))) console.log('youtube: the channel picture is up to date');
  else {
    writeFileSync(FILE, picture);
    console.log('youtube: new channel picture saved');
  }
} catch (e) {
  console.warn(`youtube: kept the channel picture we have (${e.message})`);
}
