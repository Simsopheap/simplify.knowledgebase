---
sidebar_position: 3
title: "Sync errors"
description: "What each LocalizeBook sync error means, and how to fix it."
---

# Sync errors

After a sync, one window lists every transaction with a problem, one line each. **The wrong cell is red and says why**,
and **what to do** is below the list. The correct transactions still load: fix or remove the red ones, then save.

- Click a row number (**Go to this row**) to go straight to that row.
- The number of errors stays at the top of the list until all are fixed.
- **Copy** gives you the list as text, to send to the person who works in LocalizeBook.

## The errors

:::errors
| Error | Why | What to do |
|---|---|---|
| VAT type is not valid | The VAT type of the transaction, or of one of its lines, is NA. | In LocalizeBook, change NA to the correct VAT type (VAT 10%, VAT 0% or NON-VAT) on every line, then sync again. |
| Tax not mapped | The LocalizeBook tax is not linked to a tax type here. | Open [Tax Mapping](./tax-mapping.md) and choose the tax type. The sync runs again after you save. |
| Taxes do not match | The tax type does not fit this tax, or the transaction has taxes that cannot be put on one row. | Check the type in Tax Mapping, or split the transaction in LocalizeBook, then sync again. Or correct the amount and the type of supply on the row. |
| No currency | The transaction has no currency in LocalizeBook. | Set the currency in LocalizeBook and sync again, or enter the amount in USD on the row. |
| Amount is 0 | A transaction with no amount cannot be saved. | Enter the amount on the row, or remove the row. |
| VAT 10% together with WHT | A row cannot have both while the "VAT and WHT" setting is off. | Change the type of supply or the WHT type on the row. Or turn the setting on (*Settings > Preference > Purchase*), then sync again. |
| No invoice number | The transaction has no number in LocalizeBook. | Enter the invoice number on the row. |
| No TIN | The contact has no TIN in LocalizeBook. | Enter the TIN on the contact in LocalizeBook, then sync again. |
| TIN is not correct | The contact is a taxable person, so its TIN must look like K001-123456789. | Correct the TIN, or the contact's tax type, in LocalizeBook, then sync again. |
| Date is not in this year | The date is missing, or in another year than the month. | Correct the date on the row, or in LocalizeBook and sync again. |
| No exchange rate | The exchange rate is missing or is 1. | Set the exchange rate of the month, then sync again. Or enter the rate and the amount on the row. |
| Tax type is off in this period | The transaction uses a tax type that is turned off for this month. | Edit the month (Period), turn on the tax type shown in red, then sync again. |
| Value not accepted | A column is missing a value, or it does not fit the rest of the row. | Correct the column on the row, or in LocalizeBook and sync again. |
| Currency is not KHR or USD | Only KHR and USD sync, so these lines were left out. | If they belong to the month, add them by hand on the **Manual** tab. |
| Invoice No. already used | The invoice number from LocalizeBook is already used. | Correct it in LocalizeBook, then sync again. |
:::

If the sync stops with *an unexpected error*, sync again. Contact support if it happens again.
