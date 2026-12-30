import { Lang } from './i18n';

/**
 * THE PLANS: prices, limits and features, typed from https://localizebook.com/simplify-accounting (read 2026-12-23).
 * They are not read live: when a price changes there, change it here too. US dollars, VAT included.
 */
export interface Plan {
  name: string;
  /** per month, when paying by the month */
  monthly: number;
  /** per month, when paying for a year (20% less) */
  annually: number;
  transactions: number;
  popular?: boolean;
  /** the icon of the note under the plan's name */
  icon: string;
  text: Record<Lang, string>;
  /** its best features, named on the next plan's card under "Everything in ..." */
  top?: Record<Lang, string>;
}

export const PLANS: Plan[] = [
  {
    name: 'Starter', monthly: 11, annually: 8.8, transactions: 100, icon: 'pi-shop',
    text: { en: 'Monthly tax for a small business.', km: 'ពន្ធប្រចាំខែ សម្រាប់អាជីវកម្មខ្នាតតូច។' },
    top: {
      en: 'Multi-Branch, Closing Transactions, Excel import and Bulk Update, LocalizeBook sync, E-Filing reports',
      km: 'ច្រើនសាខា បិទប្រតិបត្តិការ នាំចូល និងកែប្រែជាបណ្តុំពី Excel សមកាលកម្មពី LocalizeBook និងរបាយការណ៍ E-Filing',
    },
  },
  {
    name: 'Professional', monthly: 22, annually: 17.6, transactions: 1000, popular: true, icon: 'pi-star',
    text: { en: 'Monthly tax with more tax types.', km: 'ពន្ធប្រចាំខែ ជាមួយប្រភេទពន្ធច្រើនជាងមុន។' },
    top: {
      en: 'All monthly tax types, Multi-Branch, Closing Transactions, Excel import and Bulk Update, LocalizeBook sync',
      km: 'ពន្ធប្រចាំខែគ្រប់ប្រភេទ ច្រើនសាខា បិទប្រតិបត្តិការ នាំចូល និងកែប្រែជាបណ្តុំពី Excel និងសមកាលកម្មពី LocalizeBook',
    },
  },
  {
    name: 'Premium', monthly: 33, annually: 26.4, transactions: 4000, icon: 'pi-briefcase',
    text: { en: 'For accounting firms or tax agents.', km: 'សម្រាប់ក្រុមហ៊ុនគណនេយ្យ ឬ ភ្នាក់ងារប្រកាសពន្ធ។' },
  },
];

export type FeatureGroup = 'prGroupTax' | 'prGroupAccounting' | 'prGroupControl';

export interface Feature {
  /** the first plan that includes it (0 Starter, 1 Professional, 2 Premium); the plans after it do too */
  from: 0 | 1 | 2;
  /** only in the comparison table: the plan cards stay short */
  tableOnly?: boolean;
  name: Record<Lang, string>;
}

/**
 * THE FEATURES, by group of the comparison table. Each plan adds to the one before it. Checked against the plan checks of
 * the Simplify clientapp on 2026-12-30 (subscription-plan.ts there); localizebook.com does not list all of them.
 */
export const FEATURE_GROUPS: { title: FeatureGroup; features: Feature[] }[] = [
  {
    title: 'prGroupTax',
    features: [
      { from: 0, name: { en: 'Vendor and purchase records', km: 'កំណត់ត្រាអ្នកផ្គត់ផ្គង់ និងការទិញ' } },
      { from: 0, name: { en: 'Customer and sale records', km: 'កំណត់ត្រាអតិថិជន និងការលក់' } },
      { from: 0, name: { en: 'Employee payroll records', km: 'កំណត់ត្រាប្រាក់បៀវត្សបុគ្គលិក' } },
      { from: 0, name: { en: 'Reports for DeskApp and E-Filing', km: 'របាយការណ៍សម្រាប់ DeskApp និង E-Filing' } },
      { from: 0, name: { en: 'VAT and VAT Reverse Charge', km: 'VAT និង VAT Reverse Charge' } },
      { from: 0, name: { en: 'Withholding Tax and Tax on Salary', km: 'ពន្ធកាត់ទុក និងពន្ធលើប្រាក់បៀវត្ស' } },
      { from: 0, name: { en: 'Import and Bulk Update from Excel', km: 'នាំចូល និងកែប្រែជាបណ្តុំពី Excel' } },
      { from: 0, name: { en: 'Sync from LocalizeBook', km: 'សមកាលកម្មពី LocalizeBook' } },
      { from: 1, name: { en: 'VAT AxB/C', km: 'VAT AxB/C' } },
      { from: 1, name: { en: 'Specific Tax, Public Lighting Tax and Accommodation Tax', km: 'អាករពិសេស អាករបំភ្លឺសាធារណៈ និងអាករស្នាក់នៅ' } },
      { from: 2, name: { en: 'Tax on Income (TOI)', km: 'ពន្ធលើប្រាក់ចំណូល (TOI)' } },
      { from: 2, tableOnly: true, name: { en: 'Batch Periods: several months in one file (on request)', km: 'បញ្ចូលទិន្នន័យច្រើនខែ ក្នុងឯកសារតែមួយ (តាមការស្នើសុំ)' } },
      { from: 2, tableOnly: true, name: { en: 'VAT Import for imported goods (on request)', km: 'VAT Import សម្រាប់ទំនិញនាំចូល (តាមការស្នើសុំ)' } },
    ],
  },
  {
    title: 'prGroupAccounting',
    features: [
      { from: 2, name: { en: 'Accounting: automatic journal posting and adjustment entries', km: 'គណនេយ្យ៖ កត់ត្រាទិន្នានុប្បវត្តិស្វ័យប្រវត្តិ និងការកែតម្រូវ' } },
      { from: 2, name: { en: 'Special Journals: Prepayment Profit Tax and Clear VAT (End of Month)', km: 'ទិន្នានុប្បវត្តិពិសេស៖ ប្រាក់រំដោះពន្ធលើប្រាក់ចំណូល និងទូទាត់អាករលើតម្លៃបន្ថែមចុងខែ' } },
      { from: 2, name: { en: 'Financial reports', km: 'របាយការណ៍ហិរញ្ញវត្ថុ' } },
      { from: 2, name: { en: 'Manage outstanding (AR/AP)', km: 'គ្រប់គ្រងគណនីមិនទាន់ទូទាត់ (AR/AP)' } },
      { from: 2, tableOnly: true, name: { en: 'Opening Balance', km: 'សមតុល្យដើមគ្រា (Opening Balance)' } },
      { from: 2, tableOnly: true, name: { en: 'Bulk Update of the chart of accounts', km: 'កែប្រែតារាងគណនីជាបណ្តុំ' } },
    ],
  },
  {
    title: 'prGroupControl',
    features: [
      { from: 0, name: { en: 'Multi-Branch', km: 'ច្រើនសាខា (Multi-Branch)' } },
      { from: 0, name: { en: 'Closing Transactions: lock filed months', km: 'បិទប្រតិបត្តិការ៖ ចាក់សោខែដែលបានប្រកាសរួច' } },
      { from: 0, tableOnly: true, name: { en: 'Users, roles and a Read Only role', km: 'អ្នកប្រើប្រាស់ តួនាទី និងតួនាទី Read Only' } },
      { from: 0, tableOnly: true, name: { en: 'Audit Trail', km: 'តាមដានការប្រើប្រាស់ប្រព័ន្ធ (Audit Trail)' } },
    ],
  },
];

/** what the plan cards list */
export const CARD_FEATURES: Feature[] = FEATURE_GROUPS.flatMap((g) => g.features).filter((f) => !f.tableOnly);
