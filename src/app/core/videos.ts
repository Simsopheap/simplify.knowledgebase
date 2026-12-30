import { Lang } from './i18n';

/**
 * THE VIDEO GUIDES (YouTube), in the order they are shown. A new video: add it here, with its YouTube thumbnail (16:9, or 4:3 with
 * black bars above and below: they are cut off) in public/img/videos/<slug>.jpg.
 */
export interface Video {
  /** the picture's name, and the name in the visitor statistics */
  slug: string;
  /** the code in youtu.be/<id> */
  id: string;
  /** m:ss */
  length: string;
  /** km: the video's title on YouTube; en: its English part there, or a translation */
  title: Record<Lang, string>;
  /** one short sentence from the video's description on YouTube (our own words for the first two: theirs is about the company) */
  text: Record<Lang, string>;
  /** the guide page about the same work */
  guide: string;
}

/** Our YouTube channel; its picture, public/img/videos/channel.jpg, comes from YouTube with every build (scripts/youtube-channel.mjs) */
export const CHANNEL = {
  name: 'Simplify Insights',
  handle: '@simplifyinsightz',
  url: 'https://www.youtube.com/@simplifyinsightz',
} as const;

export const VIDEOS: Video[] = [
  {
    slug: 'create-account',
    id: 'UTWEQfdbans',
    length: '2:10',
    title: { en: 'How to create a Simplify account and get started', km: 'របៀបបង្កើតគណនី Simplify ដើម្បីចាប់ផ្តើមប្រើប្រាស់' },
    text: { en: 'Sign up and get your account ready to start using Simplify.', km: 'របៀបចុះឈ្មោះ និងរៀបចំគណនីរបស់អ្នក ដើម្បីចាប់ផ្តើមប្រើ Simplify។' },
    guide: 'docs/getting-started/sign-in',
  },
  {
    slug: 'connect-localizebook',
    id: 'Km5z9dcE2lA',
    length: '0:32',
    title: { en: 'How to connect Simplify & Localize to sync data for the monthly tax return', km: 'របៀបភ្ជាប់គណនី Simplify & Localize ដើម្បី Sync ទិន្នន័យសម្រាប់រៀបចំប្រកាសពន្ធប្រចាំខែ' },
    text: { en: 'Link the two accounts, so your data syncs for the monthly tax return.', km: 'ភ្ជាប់គណនីទាំងពីរ ដើម្បីធ្វើសមកាលកម្មទិន្នន័យ សម្រាប់រៀបចំប្រកាសពន្ធប្រចាំខែ។' },
    guide: 'docs/integrations/localizebook-sync',
  },
  {
    slug: 'localizebook-tax-reports',
    id: 'qpVdP_iznI8',
    length: '1:33',
    title: { en: '✨ How to Integrate LocalizeBook with Simplify for Effortless Tax Reporting! ✨', km: '✨ របៀបភ្ជាប់ប្រព័ន្ធគណនេយ្យ LocalizeBook ជាមួយ Simplify ដើម្បីភាពងាយស្រួលក្នុងការប្រកាសពន្ធ! ✨' },
    text: { en: 'How to sync data automatically from accounting to tax systems.', km: 'ការទាញទិន្នន័យដោយស្វ័យប្រវត្តិពីប្រព័ន្ធគណនេយ្យទៅកាន់ប្រព័ន្ធរៀបចំការប្រកាសពន្ធ។' },
    guide: 'docs/integrations/localizebook-sync',
  },
  {
    slug: 'multi-branch',
    id: 'i-OfzrAL128',
    length: '1:17',
    title: { en: 'How to Activate Multi-Branch', km: 'របៀបបើកប្រើច្រើនសាខា ក្នុង Localize Simplify | How to Activate Multi-Branch' },
    text: { en: 'Record and report sales, purchases and salaries by branch.', km: 'កត់ត្រា និងរាយការណ៍ ការលក់ ការទិញ និងប្រាក់បៀវត្ស តាមសាខានីមួយៗ។' },
    guide: 'docs/settings/multi-branch',
  },
  {
    slug: 'closing-transactions',
    id: 'sUUqi6V-xyo',
    length: '1:57',
    title: { en: 'How to Close Transactions', km: 'របៀបបិទប្រតិបត្តិការប្រចាំខែ ក្នុង Localize Simplify | How to Close Transactions' },
    text: { en: 'Close a month, so the figures you filed stay the same.', km: 'បិទប្រតិបត្តិការ ដើម្បីឱ្យតួលេខដែលបានប្រកាសពន្ធ នៅដដែល។' },
    guide: 'docs/settings/closing-dates',
  },
  {
    slug: 'pay-subscription',
    id: 'bZY_AMKNLBQ',
    length: '4:05',
    title: { en: '💳 How to Pay Your Subscription Fee in Localize — Step by Step! ✨', km: '💳 របៀបបង់ប្រាក់ Subscription Fee នៅលើប្រព័ន្ធ Localize យ៉ាងងាយស្រួល! ✨' },
    text: { en: 'Pay seamlessly via ABA PAY (KHQR) or Credit/Debit Card.', km: 'ជ្រើសរើសការបង់ប្រាក់តាម ABA PAY (ស្កេន KHQR) ឬ Credit/Debit Card។' },
    guide: 'docs/getting-started/sign-in',
  },
];
