import { Lang } from './i18n';
import { OWN, YOUTUBE } from './youtube';

/**
 * THE VIDEO GUIDES (YouTube): the videos of our playlist, in its order. A new video: add it to the playlist on YouTube, and
 * the next build shows it (every hour; here: `npm run youtube`). content/videos.json has our
 * own words for some videos, and the videos that are not in the playlist (keep): they come after it. The page
 * /manage-videos writes that file.
 */
export interface Video {
  /** the picture's name, and the name in the visitor statistics */
  slug: string;
  /** the code in youtu.be/<id> */
  id: string;
  /** m:ss */
  length?: string;
  /** from YouTube: km = the title there; en = its part between " | " without Khmer, or `en` below when it has none */
  title: Record<Lang, string>;
  /** from the description on YouTube: the sentence "This video shows ..." / "វីដេអូនេះបង្ហាញ..."; the text below when it has none (or nothing) */
  text: Record<Lang, string>;
  /** the guide page about the same work: the one the description on YouTube links to, else the one below */
  guide?: string;
}

/** A video in content/videos.json. Our own words are used where YouTube has none. */
export interface OwnVideo {
  id: string;
  /** the picture's name; without one it is the id */
  slug?: string;
  /** on the page also when it is not in the playlist */
  keep?: boolean;
  length?: string;
  /** the English title, for a title on YouTube without an English part */
  en?: string;
  text?: Partial<Record<Lang, string>>;
  guide?: string;
}

/** Our YouTube channel; its picture, public/img/videos/channel.jpg, comes from YouTube with every build (scripts/youtube.mjs) */
export const CHANNEL = {
  name: 'Simplify Insights',
  handle: '@simplifyinsightz',
  url: 'https://www.youtube.com/@simplifyinsightz',
} as const;

/** The playlist's code (youtube.com/playlist?list=<code>), Public or Unlisted. Empty: the page shows the videos of content/videos.json. */
export const PLAYLIST = 'PLMSHKDhiCNdc';

export const VIDEOS: Video[] = Object.entries(YOUTUBE).map(([id, youtube]) => {
  const own = OWN.find((v) => v.id === id);
  // the longest: "... | How to ... | Localize User Guide"
  const [english] = youtube.title.split(' | ').filter((part) => !/[\u1780-\u17ff]/.test(part)).sort((a, b) => b.length - a.length);
  return {
    id,
    slug: own?.slug ?? id,
    length: youtube.length ?? own?.length,
    title: { en: english ?? own?.en ?? youtube.title, km: youtube.title },
    text: { en: youtube.en ?? own?.text?.en ?? '', km: youtube.km ?? own?.text?.km ?? '' },
    guide: youtube.guide ?? own?.guide,
  };
});
