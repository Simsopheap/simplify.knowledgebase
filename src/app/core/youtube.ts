import type { OwnVideo } from './videos';

/** The videos on YouTube, by video id, in the order of the page. Written by scripts/youtube.mjs before every build: do not edit. */
export const YOUTUBE: Record<string, { title: string; length?: string; guide?: string; en?: string; km?: string }> = {
  "vVGfaHtXQGg": {
    "title": "🔗 ភ្ជាប់ Simplify ជាមួយ LocalizeBook ក្នុងរយៈពេលតែប៉ុន្មានវិនាទី!",
    "length": "0:50"
  },
  "sUUqi6V-xyo": {
    "title": "របៀបបិទប្រតិបត្តិការប្រចាំខែ ក្នុង Localize Simplify | How to Close Transactions",
    "length": "1:58",
    "en": "How to use Closing Transactions in Localize Simplify to close a month, so the figures you filed stay the same.",
    "km": "របៀបប្រើមុខងារ \"បិទប្រតិបត្តិការ\" (Closing Transactions) ក្នុង Localize Simplify ដើម្បីឱ្យតួលេខដែលបានប្រកាសពន្ធ នៅដដែល។"
  },
  "i-OfzrAL128": {
    "title": "របៀបបើកប្រើច្រើនសាខា ក្នុង Localize Simplify | How to Activate Multi-Branch",
    "length": "1:17",
    "en": "How to turn on Multi-Branch in Localize Simplify, so you can record and report sales, purchases and salaries by branch.",
    "km": "របៀបបើកមុខងារ \"ច្រើនសាខា\" (Multi-Branch) ក្នុង Localize Simplify ដើម្បីកត់ត្រា និងរាយការណ៍ ការលក់ ការទិញ និងប្រាក់បៀវត្ស តាមសាខានីមួយៗ។"
  },
  "UTWEQfdbans": {
    "title": "របៀបបង្កើតគណនី Simplify ដើម្បីចាប់ផ្តើមប្រើប្រាស់",
    "length": "2:10"
  },
  "Km5z9dcE2lA": {
    "title": "របៀបភ្ជាប់គណនី Simplify & Localize ដើម្បី Sync ទិន្នន័យសម្រាប់រៀបចំប្រកាសពន្ធប្រចាំខែ",
    "length": "0:32"
  },
  "qpVdP_iznI8": {
    "title": "✨ របៀបភ្ជាប់ប្រព័ន្ធគណនេយ្យ LocalizeBook ជាមួយ Simplify ដើម្បីភាពងាយស្រួលក្នុងការប្រកាសពន្ធ! ✨",
    "length": "1:33"
  },
  "bZY_AMKNLBQ": {
    "title": "💳 របៀបបង់ប្រាក់ Subscription Fee នៅលើប្រព័ន្ធ Localize យ៉ាងងាយស្រួល! ✨",
    "length": "4:05"
  }
};

/** content/videos.json */
export const OWN: OwnVideo[] = [
  {
    "id": "UTWEQfdbans",
    "slug": "create-account",
    "keep": true,
    "length": "2:10",
    "en": "How to create a Simplify account and get started",
    "text": {
      "en": "Sign up and get your account ready to start using Simplify.",
      "km": "របៀបចុះឈ្មោះ និងរៀបចំគណនីរបស់អ្នក ដើម្បីចាប់ផ្តើមប្រើ Simplify។"
    },
    "guide": "docs/getting-started/sign-in"
  },
  {
    "id": "Km5z9dcE2lA",
    "slug": "connect-localizebook",
    "keep": true,
    "length": "0:32",
    "en": "How to connect Simplify & Localize to sync data for the monthly tax return",
    "text": {
      "en": "Link the two accounts, so your data syncs for the monthly tax return.",
      "km": "ភ្ជាប់គណនីទាំងពីរ ដើម្បីធ្វើសមកាលកម្មទិន្នន័យ សម្រាប់រៀបចំប្រកាសពន្ធប្រចាំខែ។"
    },
    "guide": "docs/integrations/localizebook-sync"
  },
  {
    "id": "qpVdP_iznI8",
    "slug": "localizebook-tax-reports",
    "keep": true,
    "length": "1:33",
    "en": "✨ How to Integrate LocalizeBook with Simplify for Effortless Tax Reporting! ✨",
    "text": {
      "en": "How to sync data automatically from accounting to tax systems.",
      "km": "ការទាញទិន្នន័យដោយស្វ័យប្រវត្តិពីប្រព័ន្ធគណនេយ្យទៅកាន់ប្រព័ន្ធរៀបចំការប្រកាសពន្ធ។"
    },
    "guide": "docs/integrations/localizebook-sync"
  },
  {
    "id": "i-OfzrAL128",
    "slug": "multi-branch",
    "length": "1:17",
    "en": "How to Activate Multi-Branch",
    "text": {
      "en": "Record and report sales, purchases and salaries by branch.",
      "km": "កត់ត្រា និងរាយការណ៍ ការលក់ ការទិញ និងប្រាក់បៀវត្ស តាមសាខានីមួយៗ។"
    },
    "guide": "docs/settings/multi-branch"
  },
  {
    "id": "sUUqi6V-xyo",
    "slug": "closing-transactions",
    "length": "1:57",
    "en": "How to Close Transactions",
    "text": {
      "en": "Close a month, so the figures you filed stay the same.",
      "km": "បិទប្រតិបត្តិការ ដើម្បីឱ្យតួលេខដែលបានប្រកាសពន្ធ នៅដដែល។"
    },
    "guide": "docs/settings/closing-dates"
  },
  {
    "id": "bZY_AMKNLBQ",
    "slug": "pay-subscription",
    "keep": true,
    "length": "4:05",
    "en": "💳 How to Pay Your Subscription Fee in Localize — Step by Step! ✨",
    "text": {
      "en": "Pay seamlessly via ABA PAY (KHQR) or Credit/Debit Card.",
      "km": "ជ្រើសរើសការបង់ប្រាក់តាម ABA PAY (ស្កេន KHQR) ឬ Credit/Debit Card។"
    },
    "guide": "docs/getting-started/sign-in"
  },
  {
    "id": "vVGfaHtXQGg",
    "slug": "connect-in-seconds",
    "length": "0:50",
    "en": "🔗 Connect Simplify with LocalizeBook in just a few seconds!",
    "text": {
      "en": "Bring your LocalizeBook transactions into Simplify with one click.",
      "km": "ទាញយកប្រតិបត្តិការពី LocalizeBook ចូល Simplify ដោយចុចតែម្តង។"
    },
    "guide": "docs/integrations/localizebook-sync"
  }
];
