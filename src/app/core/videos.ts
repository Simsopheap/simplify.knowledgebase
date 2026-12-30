import { Lang } from './i18n';
import { YOUTUBE } from './youtube';

/**
 * THE VIDEO GUIDES (YouTube), in the order they are shown. A new video: add it here and run `npm run youtube`. That gets
 * its title, its description and its thumbnail (public/img/videos/<slug>.jpg; a 4:3 one has black bars above and below: they are cut off)
 * from YouTube, as every build does.
 */
export interface Video {
  /** the picture's name, and the name in the visitor statistics */
  slug: string;
  /** the code in youtu.be/<id> */
  id: string;
  /** m:ss */
  length: string;
  /** from YouTube: km = the title there; en = its part after " | ", or `en` below when it has none */
  title: Record<Lang, string>;
  /** from the description on YouTube: the sentence "This video shows ..." / "វីដេអូនេះបង្ហាញ..."; the text below when it has none */
  text: Record<Lang, string>;
  /** the guide page about the same work */
  guide: string;
}

/** Our YouTube channel; its picture, public/img/videos/channel.jpg, comes from YouTube with every build (scripts/youtube.mjs) */
export const CHANNEL = {
  name: 'Simplify Insights',
  handle: '@simplifyinsightz',
  url: 'https://www.youtube.com/@simplifyinsightz',
} as const;

/** en: the English title, for a title on YouTube without an English part */
const LIST: (Omit<Video, 'title'> & { en: string })[] = [
  {
    slug: 'create-account',
    id: 'UTWEQfdbans',
    length: '2:10',
    en: 'How to create a Simplify account and get started',
    text: { en: 'Sign up and get your account ready to start using Simplify.', km: 'របៀបចុះឈ្មោះ និងរៀបចំគណនីរបស់អ្នក ដើម្បីចាប់ផ្តើមប្រើ Simplify។' },
    guide: 'docs/getting-started/sign-in',
  },
  {
    slug: 'connect-localizebook',
    id: 'Km5z9dcE2lA',
    length: '0:32',
    en: 'How to connect Simplify & Localize to sync data for the monthly tax return',
    text: { en: 'Link the two accounts, so your data syncs for the monthly tax return.', km: 'ភ្ជាប់គណនីទាំងពីរ ដើម្បីធ្វើសមកាលកម្មទិន្នន័យ សម្រាប់រៀបចំប្រកាសពន្ធប្រចាំខែ។' },
    guide: 'docs/integrations/localizebook-sync',
  },
  {
    slug: 'localizebook-tax-reports',
    id: 'qpVdP_iznI8',
    length: '1:33',
    en: '✨ How to Integrate LocalizeBook with Simplify for Effortless Tax Reporting! ✨',
    text: { en: 'How to sync data automatically from accounting to tax systems.', km: 'ការទាញទិន្នន័យដោយស្វ័យប្រវត្តិពីប្រព័ន្ធគណនេយ្យទៅកាន់ប្រព័ន្ធរៀបចំការប្រកាសពន្ធ។' },
    guide: 'docs/integrations/localizebook-sync',
  },
  {
    slug: 'multi-branch',
    id: 'i-OfzrAL128',
    length: '1:17',
    en: 'How to Activate Multi-Branch',
    text: { en: 'Record and report sales, purchases and salaries by branch.', km: 'កត់ត្រា និងរាយការណ៍ ការលក់ ការទិញ និងប្រាក់បៀវត្ស តាមសាខានីមួយៗ។' },
    guide: 'docs/settings/multi-branch',
  },
  {
    slug: 'closing-transactions',
    id: 'sUUqi6V-xyo',
    length: '1:57',
    en: 'How to Close Transactions',
    text: { en: 'Close a month, so the figures you filed stay the same.', km: 'បិទប្រតិបត្តិការ ដើម្បីឱ្យតួលេខដែលបានប្រកាសពន្ធ នៅដដែល។' },
    guide: 'docs/settings/closing-dates',
  },
  {
    slug: 'pay-subscription',
    id: 'bZY_AMKNLBQ',
    length: '4:05',
    en: '💳 How to Pay Your Subscription Fee in Localize — Step by Step! ✨',
    text: { en: 'Pay seamlessly via ABA PAY (KHQR) or Credit/Debit Card.', km: 'ជ្រើសរើសការបង់ប្រាក់តាម ABA PAY (ស្កេន KHQR) ឬ Credit/Debit Card។' },
    guide: 'docs/getting-started/sign-in',
  },
];

export const VIDEOS: Video[] = LIST.map(({ en, ...video }) => {
  const youtube = YOUTUBE[video.id];
  const km = youtube?.title ?? en;
  const english = km.split(' | ').slice(1).find((part) => !/[\u1780-\u17ff]/.test(part));
  return { ...video, title: { en: english ?? en, km }, text: { en: youtube?.en ?? video.text.en, km: youtube?.km ?? video.text.km } };
});
