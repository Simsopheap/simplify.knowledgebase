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
  text: Record<Lang, string>;
}

export const PLANS: Plan[] = [
  {
    name: 'Starter', monthly: 11, annually: 8.8, transactions: 100,
    text: { en: 'Monthly tax for a small business.', km: 'ពន្ធប្រចាំខែ សម្រាប់អាជីវកម្មខ្នាតតូច។' },
  },
  {
    name: 'Professional', monthly: 22, annually: 17.6, transactions: 1000, popular: true,
    text: { en: 'Monthly tax with more tax types.', km: 'ពន្ធប្រចាំខែ ជាមួយប្រភេទពន្ធច្រើនជាងមុន។' },
  },
  {
    name: 'Premium', monthly: 33, annually: 26.4, transactions: 4000,
    text: { en: 'For accounting firms and tax agents.', km: 'សម្រាប់ក្រុមហ៊ុនគណនេយ្យ និងភ្នាក់ងារពន្ធដារ។' },
  },
];

/** from: the first plan that includes it (0 Starter, 1 Professional, 2 Premium); the plans after it do too */
export const FEATURES: { from: 0 | 1 | 2; name: Record<Lang, string> }[] = [
  { from: 0, name: { en: 'Vendor and purchase records', km: 'កំណត់ត្រាអ្នកផ្គត់ផ្គង់ និងការទិញ' } },
  { from: 0, name: { en: 'Customer and sale records', km: 'កំណត់ត្រាអតិថិជន និងការលក់' } },
  { from: 0, name: { en: 'Employee payroll records', km: 'កំណត់ត្រាប្រាក់បៀវត្សបុគ្គលិក' } },
  { from: 0, name: { en: 'Reports for DeskApp and E-Filing', km: 'របាយការណ៍សម្រាប់ DeskApp និង E-Filing' } },
  { from: 0, name: { en: 'VAT, VAT AxB/C and VAT Reverse Charge', km: 'VAT, VAT AxB/C និង VAT Reverse Charge' } },
  { from: 0, name: { en: 'Withholding Tax and Tax on Salary', km: 'ពន្ធកាត់ទុក និងពន្ធលើប្រាក់បៀវត្ស' } },
  { from: 1, name: { en: 'Specific Tax, Public Lighting Tax and Accommodation Tax', km: 'អាករពិសេស អាករបំភ្លឺសាធារណៈ និងអាករស្នាក់នៅ' } },
  { from: 2, name: { en: 'Tax on Income (TOI)', km: 'ពន្ធលើប្រាក់ចំណូល (TOI)' } },
  { from: 2, name: { en: 'Accounting: automatic journal posting and adjustment entries', km: 'គណនេយ្យ៖ កត់ត្រាទិន្នានុប្បវត្តិស្វ័យប្រវត្តិ និងការកែតម្រូវ' } },
  { from: 2, name: { en: 'Financial reports', km: 'របាយការណ៍ហិរញ្ញវត្ថុ' } },
  { from: 2, name: { en: 'Manage outstanding (AR/AP)', km: 'គ្រប់គ្រងគណនីមិនទាន់ទូទាត់ (AR/AP)' } },
];
