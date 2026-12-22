---
sidebar_position: 5
title: "Journal Entry"
description: "Record adjustments such as depreciation, accruals and corrections."
---

# Journal Entry

A journal entry records what is not a purchase, sale or salary: depreciation, accruals, corrections, [opening balances](../opening-balance/index.md).

![Accounting > Journal Entry](shot:journal-entry)

*Optional:* only when you have adjustments.

## Steps

![Add Journal Entry: debit and credit must be equal](shot:journal-entry-dialog)

1. Open **Accounting > Journal Entry** (shortcut **Alt + J**).
2. Click **Add New**.
3. Fill in the **Date**, **Number** and **Memo**. With Multi-Branch, pick the **Branch**. Tick **Adjustment Entry** for a
   year-end adjustment.
4. Add the lines: an **Account**, a **Name** (customer or vendor, when needed), and a **Debit** or **Credit**.
5. Save. Total debit must equal total credit.

**Duplicate** copies a journal entry to start a similar one. **Batch Journal** imports many entries from an Excel
template: a row with a date starts an entry, the rows under it are its lines.

## Common problems

| Message | What to do |
|---|---|
| Journal is out of balance | Correct the amounts, or click **Add balancing line**. |
| Customer or vendor required | ***Accounts Receivable***, ***Accounts Payable***, ***Customer Deposit*** and ***Advance to Supplier*** need a customer or vendor on every line. Choose it in the **Name** column. |

## What happens next

[Check and lock](./check-and-lock.md) the month.
