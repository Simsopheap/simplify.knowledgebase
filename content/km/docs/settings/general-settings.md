---
sidebar_position: 5
title: "ព័ត៌មានក្រុមហ៊ុន និងការកំណត់"
sidebar_label: "ព័ត៌មានក្រុមហ៊ុន"
description: "ព័ត៌មានលម្អិតរបស់អាជីវកម្ម ជម្រើសពន្ធ និងការកំណត់របស់អ្នក។"
---

# ព័ត៌មានក្រុមហ៊ុន និងការកំណត់

## ព័ត៌មានក្រុមហ៊ុន

*Settings > Business Info* (ផ្លូវកាត់ **Alt + B**)។ ព័ត៌មានទាំងនេះបោះពុម្ពនៅលើលិខិតប្រកាសពន្ធរបស់អ្នក។

![ព័ត៌មានក្រុមហ៊ុន](shot:business-info)

- **អត្តសញ្ញាណ និងទំនាក់ទំនង៖** **Tin Number** **Business Name** និង **Business Name (EN)** **សាខាពន្ធដារ** **Business
  Activity** (ខ្មែរ និងអង់គ្លេស) **លេខទូរស័ព្ទ** **អ៊ីមែល**។
- **អាសយដ្ឋាន៖** **Address (EN)** និងអាសយដ្ឋានជាភាសាខ្មែរតាមផ្នែក៖ **HouseNo** (ផ្ទះលេខ) **Group** (ក្រុម) **Street** (ផ្លូវ)
  **Village** (ភូមិ) **Sangkat** (សង្កាត់) **District** (ខណ្ឌ) **Municipality** (ក្រុង)។
- **ពន្ធ និងជម្រើស៖**
  - **អត្រារំដោះពន្ធលើប្រាក់ចំណូល** (*Prepayment Tax Rate*)៖ អត្រានៃប្រាក់រំដោះពន្ធលើប្រាក់ចំណូលប្រចាំខែ។
  - **Have State Charge**។
  - **Active VAT**៖ VAT លើការលក់ និងការទិញ។
  - **Active VAT Import**៖ VAT លើការនាំចូល។ វាត្រូវការគណនីរបស់វាកំណត់នៅក្នុង
    [ការកំណត់គណនី](../prepare-posting/config-account.md)។ ទំព័រប្រាប់អ្នកថាគណនីណាខ្លះដែលខ្វះ។

ផ្នែកខាងលើនៃទំព័របង្ហាញចំនួនប្រអប់ចាំបាច់ដែលនៅទទេ។ ចុច **រក្សាទុក**។

## ការកំណត់ (Preference)

*Settings > Preference*។ កែអ្វីដែលអ្នកត្រូវការ រួចចុច **រក្សាទុក**។

![ការកំណត់](shot:preference)

| ផ្ទាំង | ការកំណត់ | អ្វីដែលវាធ្វើ |
|---|---|---|
| General | Active Rounding Amount | ចំនួនទឹកប្រាក់ដែលនាំចូលត្រូវតែបង្គត់ត្រឹមខ្ទង់ទសភាគពីរ។ |
| General | Use multi-branch | កត់ត្រា និងរាយការណ៍តាមសាខា។ សូមមើល [ច្រើនសាខា](./multi-branch.md)។ |
| Purchase | Active VAT + WHT | វិក្កយបត្រមួយអាចមានទាំង VAT និងពន្ធកាត់ទុក។ |
| Purchase | Separate VAT for non-creditable purchases | ប្រកាស VAT 10% នៃការទិញដែលមិនអាចយកឥណទានបាន ទៅគណនីរបស់វាផ្ទាល់ មិនមែនទៅចំណាយទេ។ |
| Purchase | Choose A/P Settlement Method | របៀបប្រកាសការបង់ប្រាក់ឱ្យអ្នកផ្គត់ផ្គង់ (សូមមើលខាងក្រោម)។ |
| Sale | Choose A/R Settlement Method | របៀបប្រកាសការបង់ប្រាក់ពីអតិថិជន (សូមមើលខាងក្រោម)។ |
| Salary | Active Allocate Account Posting By Position | ប្រកាសប្រាក់បៀវត្សនៃតំណែងនីមួយៗ ទៅគណនីរបស់វាផ្ទាល់។ |
| E-Filing | Format Date Export Excel | ទម្រង់កាលបរិច្ឆេទនៃឯកសារ Excel សម្រាប់ E-Filing។ |
| Template Import | Active Column (Input USD, Input KHR, View KHR) | បន្ថែមជួរឈរ USD និង KHR ទៅពុម្ពគំរូនាំចូល។ |
| Closing Transactions | កាលបរិច្ឆេទបិទបញ្ជី ការបិទស្វ័យប្រវត្តិ... | សូមមើល [បិទប្រតិបត្តិការ](./closing-dates.md)។ |

### វិធីទូទាត់

- **Full A/R (or A/P) Clearing (Two-Step Posting)៖** វិក្កយបត្រត្រូវបានប្រកាសទៅអតិថិជនជំពាក់ (ឬជំពាក់អ្នកផ្គត់ផ្គង់) ហើយការបង់ប្រាក់
  ទូទាត់វានៅពេលក្រោយ។ សូមមើល [ទូទាត់ AR/AP](../prepare-posting/clear-outstanding.md)។
- **Direct to Cash Account (Same-Day Payment)** ឬ **(Same-Month Payment)៖** ការបង់ប្រាក់ចូលទៅគណនីសាច់ប្រាក់ផ្ទាល់។
  កាលបរិច្ឆេទទិន្នានុប្បវត្តិ គឺកាលបរិច្ឆេទបង់ប្រាក់។

## អត្រាប្តូរប្រាក់

*Settings > Exchange Rate (NBC)*។ អត្រាមកពីធនាគារជាតិនៃកម្ពុជាដោយស្វ័យប្រវត្តិ៖ **អត្រាប្តូរប្រាក់ប្រចាំថ្ងៃ** (*Daily Exchange
Rate*) និង **អត្រាប្តូរប្រាក់ប្រចាំខែ** (*Monthly Exchange Rate*)។ **ទាញជាឯកសារ Excel** ផ្តល់ឱ្យអ្នកនូវច្បាប់ចម្លង។ អ្នកមិនចាំបាច់
វាយវាទេ។

![អត្រាប្តូរប្រាក់ (ធនាគារជាតិ)៖ អត្រាប្រចាំថ្ងៃ](shot:exchange-rate)

## ពុម្ពគំរូបញ្ចូល

*Settings > Template Import* មានពុម្ពគំរូនាំចូល Excel ទាំងអស់នៃកញ្ចប់សេវារបស់អ្នក នៅកន្លែងតែមួយ។ **ទាញយក** (*Download*) មួយ
ឬ **នាំចេញពុម្ពគំរូទាំងអស់** (*Export All Templates*) ជាឯកសារ .zip មួយ។ បំពេញវា រួចនាំចូលវានៅលើទំព័ររបស់វា។
