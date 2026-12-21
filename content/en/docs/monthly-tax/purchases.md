---
sidebar_position: 2
title: "Purchases"
description: "Enter the bills from your vendors: VAT input and withholding tax."
---

# Purchases

Purchases are the bills you receive from vendors. Simplify uses them for your **VAT input** and your **withholding tax
(WHT)**, and later for your books.

![The purchases of a month](shot:purchases)

## Before you start

Open the month first: [Open the month (Period)](./period.md).

## Steps

1. Open **Business > Monthly Tax** and select the month.
2. Click **Purchase** on the month's row (shortcut **Alt + P**). The month's purchases open in a table, laid out like
   the GDT purchase journal.
3. Add one row per bill: the invoice number (or customs declaration number), the vendor's TIN or phone, the vendor,
   the date, the amounts and their VAT, and the WHT type if tax is withheld.
4. Save.

**New vendor?** Type the name: the row says *New Vendor, will be automatically created by system*. When the vendor is
already in your list, it says *Vendor is matched*.

## Other ways to enter purchases

- **Import from Excel:** click **Download Template**, fill it in, then click **Browse File**. See
  [Import from Excel](./import-from-excel.md).
- **Sync from LocalizeBook,** if your business is connected. See [Sync with LocalizeBook](../integrations/localizebook-sync.md).

## Useful buttons

- **Original entry order** lists the bills in the order they were entered.
- **Show Summarize** shows the month's totals.
- **Clear List** empties the table before you save, for example to import again.

## VAT and WHT on the same bill

A bill normally has VAT or WHT, not both. If your business really has bills with both, an Admin turns it on in
*Settings > Preference > Purchase*.

## What happens next

Enter the month's [sales](./sales.md), or go to [Summary and E-Filing](./summary-and-e-filing.md) if you have none.

## Common problems

| Message | What to do |
|---|---|
| Invoice No. ... is duplicate with ... / Already used in (a month) | The same invoice number is already entered this year. Check whether it is the same bill. |
| Backdated Transaction: the date is outside the current period | The bill's date is not in this month. Check the date, or enter it in its own month. |
| The transaction date can't be in the future relative to this period | Correct the dates marked in red, then save again. |
| Transactions cannot include both VAT and WHT | See *VAT and WHT on the same bill* above. |
| Every VAT Import transaction needs at least one detail line | Expand the rows marked in red and add their detail lines. |
| The amount is not rounding | Round the amounts in your Excel file before you import it. |
| This period is closed | The month is locked. See [Check and lock](../prepare-posting/check-and-lock.md). |
