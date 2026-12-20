---
title: "Closing Transactions, Bulk Update and faster imports"
slug: closing-and-bulk-update
description: "Lock the filed months, fix hundreds of records from Excel, and import 4,000 rows in seconds."
---

## New: Closing Transactions

After you file a month with the GDT, nobody can change it.

- An Admin sets one **closing date**. Nothing on or before that date can be added, edited, deleted or voided: Sale,
  Purchase, Salary, Posting, Journal Entry, Clear AR/AP, batch import and sync. Reports still show everything.
- Admins can still save inside the closing date after confirming, and the change is recorded. Other users need the
  permission "Change closed transactions".
- **Checklist before closing:** open months, unposted months, drafts and missing Clear VAT EOM.
- **Changes after close** report, exportable to Excel.
- **Close the year (TOI):** a filed annual return becomes read-only.
- With Multi-Branch, each branch closes its own months.

Read more: [Closing Transactions](../docs/settings/closing-dates.md).

## Bulk Update from Excel

Fix hundreds of records at once instead of one by one: Vendors, Customers, Employees and the Chart of Accounts. You see
every change before it is saved, and an empty cell never clears a field.
Read more: [Bulk Update](../docs/contacts-and-lists/bulk-update.md).

## Faster with large data

- Importing 4,000 rows from Excel now takes about **3 seconds**.
- Large months open about **30× faster** in the E-Filing Report and the Desktop App Report.

## Also new

- **Multi-Branch for every business:** *Settings > Preference > General*.
- **Template Import page:** every Excel import template in one place, *Settings > Template Import*.
- **Read Only role:** opens every screen, changes nothing.
- **Memo on annual returns:** each TOI year can have a memo, shown in the TOI list.

## Fixes

- A 3-in-1 Salary import is no longer stopped by a wrong TIN on the Purchase sheet.
- Salary import no longer changes an employee's position.
- Editing a period into a month that already has a period no longer creates a duplicate.
- Posting > Sync with **Original entry order** lists Purchases and Sales in the same order as their lists.
- Report templates: "Default" no longer appears twice, and a deleted template no longer comes back.
