---
sidebar_position: 4
title: "Bulk Update"
description: "Change many vendors, customers, employees or accounts at once from Excel."
---

# Bulk Update

Fix hundreds of records at once instead of one by one: download the list, change it in Excel, upload it back, and
check every change before it is saved.

![Bulk Update: download the list, edit it, upload it back](shot:vendor-bulk-update)

It works on **Vendors**, **Customers**, **Employees** and the **Chart of Accounts**.

## Steps

1. Open the list and click **Bulk Update** (on the chart of accounts, it is in the **Import** menu).
2. Download the list. It has your active records, in the same columns as the Import template.
3. Change what you need in Excel. Do not change the key column (the code or ID that finds each record).
4. Upload the file.
5. Simplify shows every field that is different from what is stored: **Now** and **In file**. Untick a field to keep
   what is stored, or **Tick all**.
6. Click **Update** to save.

## Good to know

- **An empty cell changes nothing.** It never clears a field.
- Records that are not found are skipped: use **Import** to add new ones.
- Rows without a key are skipped too, and listed.
- If the file has the same record twice with different values, the last one is proposed.
- Every change is kept in the change history.
- Chart of accounts: the account type is never changed here (edit the account to change it). Write `-` in **SUB_OF**
  to make an account top-level, or in a TOI code column to remove the code.
