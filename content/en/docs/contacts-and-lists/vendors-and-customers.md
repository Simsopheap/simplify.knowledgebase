---
sidebar_position: 1
title: "Vendors and customers"
description: "Add, change and import the people you buy from and sell to."
---

# Vendors and customers

Vendors are who you buy from; customers are who you sell to. Their TIN and type print on your tax returns, so keep them
correct.

![The Vendor list](shot:vendors)

## Add one

![The Customer list](shot:customers)

1. Open **Vendor** or **Customer** from the menu, then click **Add New** (or press **Alt + V** / **Alt + C** anywhere).
2. Fill in:
   - **TIN** (Taxpayer Identification Number, *Vattin*), for a business that has one.
   - **Name**, and the **Local Name** in Khmer.
   - **Phone**, **Email**, **Address** and **Local Address**.
   - Vendors only: the **WHT Type** (the withholding tax usually applied to them) and the **Receiver Type**.
3. Save.

Double-click a row to change it. **Show Detail** shows more columns in the list.

## Add many at once: Import

1. Click **Import**, then **Download Template**.
2. Fill in one row per vendor or customer in Excel.
3. Upload the file. Check the list, then click **Import**.

Import adds new ones only. To change the ones you already have, use [Bulk Update](./bulk-update.md). A file made from
an older template is refused: download the template again. Your plan sets the most rows one file may have.

## Let Simplify add them for you

In [Purchases](../monthly-tax/purchases.md) and [Sales](../monthly-tax/sales.md), type a name that is not in your list:
the row says *New Vendor* (or *New Customer*), *will be automatically created by system*. It is added when you save.

## Common problems

| Problem | What to do |
|---|---|
| The same vendor is in the list twice | Use one of them in new transactions. Fix the names with [Bulk Update](./bulk-update.md). |
| A TIN is wrong on the return | Correct it on the vendor or customer, then open the month's report again. |
| A vendor from LocalizeBook has no TIN | Add the TIN in LocalizeBook, then sync again. See [Sync errors](../integrations/sync-errors.md). |
