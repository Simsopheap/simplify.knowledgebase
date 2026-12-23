---
sidebar_position: 5
title: "Chart of accounts"
description: "The accounts your books use, and their Tax on Income codes."
---

# Chart of accounts

The chart of accounts is the list of accounts your books use. Every posted transaction lands on these accounts, and the
reports add them up.

![Accounting > Chart of Account](shot:chart-of-accounts)

Open **Accounting > Chart of Account** (shortcut **Alt + H** adds one). It needs the Accounting part of your plan.

## Add an account

1. Click **Add New**.
2. Fill in:
   - **Account Type** (asset, liability, income, expense...).
   - **Is Sub of:** the parent account, if it sits under another one.
   - **Code**, **Account Name** and **Local Name** (Khmer).
   - **Bank Account No.** for a bank account.
   - **Tax On Income (TOI):** **TOI Code(A,B)** and **TOI Code(C,D,E,F,G)**, which place the account in the annual
     return; **TOI Code(H) Branch** for a business with branches.
3. Save.

Accounts marked **System** were created by Simplify. Their type cannot be changed and they cannot be deleted.

## Many accounts at once

- **Import > Download Template**, fill it in, then **Import** to add new accounts.
- **Import > Bulk Update** to change names, codes, TOI codes and parent accounts. See [Bulk Update](./bulk-update.md).
- **Export list** gives the chart as Excel; **Export for import** gives it in the Import columns,
  to [copy the accounts to another business](./copy-chart-of-accounts.md).

## What happens next

Set which accounts purchases, sales and salaries post to: [Config Account](../prepare-posting/config-account.md).
Check the TOI codes before the year end: [Set the TOI codes](../tax-on-income/toi-codes.md).
