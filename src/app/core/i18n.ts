/** The app's own words (not the pages: those are Markdown in content/). Khmer next to English. */
export type Lang = 'en' | 'km';

const T = {
  siteTitle: { en: 'Simplify Help', km: 'ជំនួយ Simplify' },
  guide: { en: 'Guide', km: 'ការណែនាំ' },
  whatsNew: { en: "What's new", km: 'អ្វីដែលថ្មី' },
  whatsNewTitle: { en: "What's new in Simplify", km: 'អ្វីដែលថ្មីក្នុង Simplify' },
  whatsNewText: { en: 'New features and fixes in each Simplify release.', km: 'មុខងារថ្មី និងការកែកំហុស ក្នុងការចេញផ្សាយនីមួយៗរបស់ Simplify។' },
  readMore: { en: 'Read more', km: 'អានបន្ថែម' },
  otherLang: { en: 'ខ្មែរ', km: 'English' },
  language: { en: 'Language', km: 'ភាសា' },
  darkMode: { en: 'Dark mode', km: 'ផ្ទៃងងឹត' },
  lightMode: { en: 'Light mode', km: 'ផ្ទៃភ្លឺ' },
  menu: { en: 'Menu', km: 'ម៉ឺនុយ' },
  home: { en: 'Home', km: 'ទំព័រដើម' },
  search: { en: 'Search', km: 'ស្វែងរក' },
  noResults: { en: 'No results', km: 'គ្មានលទ្ធផល' },
  onThisPage: { en: 'On this page', km: 'នៅលើទំព័រនេះ' },
  previous: { en: 'Previous', km: 'មុន' },
  next: { en: 'Next', km: 'បន្ទាប់' },
  notTranslated: { en: 'This page is not translated yet.', km: 'ទំព័រនេះមិនទាន់បកប្រែនៅឡើយ ដូច្នេះបង្ហាញជាភាសាអង់គ្លេស។' },
  notFoundTitle: { en: 'Page not found', km: 'រកមិនឃើញទំព័រ' },
  notFoundText: { en: 'We could not find what you were looking for.', km: 'យើងរកមិនឃើញអ្វីដែលអ្នកកំពុងស្វែងរកទេ។' },
  backHome: { en: 'Back to the Help home', km: 'ត្រឡប់ទៅទំព័រដើមជំនួយ' },
  // Home page
  heroTitle: { en: 'How can we help?', km: 'តើយើងអាចជួយអ្វីបាន?' },
  heroText: { en: 'Learn Simplify step by step, from the first setup to the yearly Tax on Income return.', km: 'រៀន Simplify មួយជំហានម្តងៗ ចាប់ពីការរៀបចំដំបូង រហូតដល់ការប្រកាសពន្ធលើប្រាក់ចំណូលប្រចាំឆ្នាំ។' },
  start: { en: 'Getting started', km: 'ចាប់ផ្តើម' },
  stagesTitle: { en: 'The three stages of your work', km: 'ដំណាក់កាលទាំងបីនៃការងាររបស់អ្នក' },
  moreTitle: { en: 'More help', km: 'ជំនួយបន្ថែម' },
  monthlyTax: { en: 'Monthly Tax', km: 'ពន្ធប្រចាំខែ' },
  monthlyTaxText: { en: "Enter the month's purchases, sales and salaries, and file the monthly return.", km: 'បញ្ចូលការទិញ ការលក់ និងប្រាក់បៀវត្សប្រចាំខែ ហើយដាក់លិខិតប្រកាសពន្ធប្រចាំខែ។' },
  preparePosting: { en: 'Prepare Posting', km: 'រៀបចំការប្រកាស' },
  preparePostingText: { en: 'Post the month into the books, clear AR/AP and VAT, check the reports and lock the month.', km: 'ប្រកាសប្រតិបត្តិការប្រចាំខែចូលក្នុងបញ្ជី ជម្រះ AR/AP និង VAT ពិនិត្យរបាយការណ៍ និងចាក់សោខែ។' },
  toi: { en: 'Tax on Income', km: 'ការប្រកាសពន្ធលើប្រាក់ចំណូល' },
  toiText: { en: 'At year end, fill the yearly Tax on Income return from the books.', km: 'នៅចុងឆ្នាំ បំពេញលិខិតប្រកាសពន្ធលើប្រាក់ចំណូលប្រចាំឆ្នាំពីបញ្ជីគណនេយ្យ។' },
  reports: { en: 'Reports', km: 'របាយការណ៍' },
  reportsText: { en: 'P&L, Balance Sheet, GL, TB, AR/AP and more.', km: 'P&L, តារាងតុល្យការ, GL, TB, AR/AP និងច្រើនទៀត។' },
  contacts: { en: 'Contacts and lists', km: 'ទំនាក់ទំនង និងបញ្ជី' },
  contactsText: { en: 'Vendors, customers and the chart of accounts.', km: 'អ្នកផ្គត់ផ្គង់ អតិថិជន និងតារាងគណនី។' },
  settings: { en: 'Settings', km: 'ការកំណត់' },
  settingsText: { en: 'Branches, users, closing dates and the audit trail.', km: 'សាខា អ្នកប្រើប្រាស់ កាលបរិច្ឆេទបិទបញ្ជី និងប្រវត្តិនៃការកែប្រែ។' },
  integrations: { en: 'Integrations', km: 'ការភ្ជាប់ប្រព័ន្ធ' },
  integrationsText: { en: 'Sync with LocalizeBook.', km: 'ធ្វើសមកាលកម្មជាមួយ LocalizeBook។' },
  faq: { en: 'FAQ', km: 'សំណួរញឹកញាប់' },
  faqText: { en: 'Common questions and error messages.', km: 'សំណួរ និងសារកំហុសដែលជួបញឹកញាប់។' },
  glossary: { en: 'Glossary', km: 'វាក្យសព្ទ' },
  glossaryText: { en: 'Tax and accounting words in English and Khmer.', km: 'ពាក្យពន្ធដារ និងគណនេយ្យ ជាភាសាអង់គ្លេស និងខ្មែរ។' },
  description: { en: 'Learn Simplify step by step: set up, monthly tax, posting and Tax on Income.', km: 'រៀន Simplify មួយជំហានម្តងៗ៖ ការរៀបចំ ពន្ធប្រចាំខែ ការប្រកាស និងពន្ធលើប្រាក់ចំណូល។' },
} satisfies Record<string, Record<Lang, string>>;

export type TextKey = keyof typeof T;
export const text = (key: TextKey, lang: Lang): string => T[key][lang];

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
};

/** A post date for people: 2026-12-19 -> "19 Dec 2026" / "19 ធ្នូ 2026" (the same on the server and in the browser). */
export const formatDate = (iso: string, lang: Lang): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${Number(m[3])} ${MONTHS[lang][Number(m[2]) - 1]} ${m[1]}` : iso;
};
