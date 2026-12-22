---
sidebar_position: 4
title: "Check and lock"
description: "Compare with your old balance sheet, clear Opening Balance Equity, then protect the opening balance."
---

# Check and lock

## Compare with your old balance sheet

![Balance Sheet](shot:report-bs)

1. Open [Balance Sheet](../reports/balance-sheet.md) (shortcut **Alt + 5**) for the start date.
2. Compare it with your old balance sheet, line by line. Every line must be the same.
3. Open the [Trial Balance](../reports/gl-and-tb.md) for the same date to see each account's debit and credit.

## Clear Opening Balance Equity

**Opening Balance Equity** should end at zero. If something is left on it:

- **A large amount:** a balance is missing or on the wrong side. Find it by comparing the two balance sheets.
- **A small amount, once everything matches:** move it to Capital or Retained Earnings with one more journal entry
  on the start date.

## Lock it

When the opening balance is right, set the [closing date](../settings/closing-dates.md) to the start date. Nobody can
change it by mistake after that. Reports still show it.

![Settings > Preference > Closing Transactions: Edit, Closed up to](shot:closing-edit)

## What happens next

Enter your first month: [Monthly Tax](../monthly-tax/index.md).
