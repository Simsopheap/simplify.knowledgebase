---
sidebar_position: 2
title: "Enter the opening balance"
description: "One journal entry on the start date, with every balance from your old balance sheet."
---

# Enter the opening balance

![Accounting > Journal Entry](shot:journal-entry)

## Steps

![1 the start date, 2 total debit equals total credit, 3 Save & Close](shot:ob-journal)

1. Open **Accounting > Journal Entry** (shortcut **Alt + J**) and click **Add New**.
2. **Date:** the start date. **Number:** for example *OB-2026*. **Memo:** *Opening balance*.
3. With [Multi-Branch](../settings/multi-branch.md), pick the **Branch**. Make one opening entry for each branch,
   with that branch's balances.
4. Add a line for each balance:
   - **Debit:** what the business owns: cash, bank, inventory, prepaid expenses, fixed assets.
   - **Credit:** what it owes and the owners' share: loans, taxes payable, capital, retained earnings, and
     accumulated depreciation.
5. For Accounts Receivable and Accounts Payable, add one line per customer or vendor, see
   [Customers and vendors](./customers-and-vendors.md).
6. If debit and credit are not equal, click **Add balancing line** and choose **Opening Balance Equity**. When your
   old balance sheet balances, this line is zero or very small.
7. Save.

## Example

A business whose first month in Simplify is December 2026: the start date is 30-11-2026. This is the entry in the
picture above.

| Account | Name | Debit | Credit |
|---|---|---:|---:|
| Cash on Hand | | 1,200.00 | |
| Cash in Bank | | 8,500.00 | |
| Accounts Receivable | Angkor Garden Hotel | 2,000.00 | |
| Furniture & Office Equipment | | 6,000.00 | |
| Accumulated depreciation, furniture | | | 1,500.00 |
| Accounts Payable | Sunrise Office Supply | | 1,700.00 |
| Paid-Up Capital | | | 10,000.00 |
| Retained Earnings | | | 4,500.00 |
| **Total** | | **17,700.00** | **17,700.00** |

:::tip[Many lines?]
Use **Batch Journal** to import the entry from Excel: the row with the date starts the entry, the rows under it are
its lines.
:::

## Good to know

- **Only balance sheet accounts.** Do not enter last year's sales or expenses one by one. Last year's profit or loss
  is already inside **Retained Earnings**.
- **One entry, one date.** Keep the whole opening balance in one journal entry (one per branch), so it is easy to
  find and check.

## Common problems

| Message | What to do |
|---|---|
| Journal is out of balance | Check the amounts against your old balance sheet, or click **Add balancing line** to Opening Balance Equity. |
| Customer or vendor required | ***Accounts Receivable***, ***Accounts Payable***, ***Customer Deposit*** and ***Advance to Supplier*** need a customer or vendor on every line. Choose it in the **Name** column. |
| The date is closed | The closing date is on or after the start date. An Admin can move it back, see [Closing Transactions](../settings/closing-dates.md). |

## What happens next

[Customers and vendors](./customers-and-vendors.md).
