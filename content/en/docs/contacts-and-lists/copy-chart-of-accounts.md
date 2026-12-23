---
sidebar_position: 6
title: "Copy the chart of accounts to another business"
sidebar_label: "Copy accounts to a business"
description: "Export the chart of accounts from one business and import it into another."
---

# Copy the chart of accounts to another business

Set up the accounts once, then use the same list in your other businesses: export it from the first business and import
it into the second.

## Before you start

- You need access to both businesses, with the Accounting part in their plans.
- To export, your role needs **Add** on **Accounting**. To import, it needs **Import Account Chart**.
- Copy the accounts first, then the [rules](../prepare-posting/copy-rules.md): the rules need the accounts.

## 1. Export from the first business

![Accounting > Chart of Account: the ⋮ button, then Export for import](shot:coa-export)

1. Open **Accounting > Chart of Account**.
2. Click the **⋮** button, then **Export for import**. Excel downloads the file *Account chart for import*.

:::caution[Use Export for import, not Export list]
Only **Export for import** makes a file that Import can read. Keep its sheets and its column names as they are.
:::

## 2. Remove the accounts the second business already has

Every business starts with some accounts, such as *Account Receivable* and *Account Payable*. Import only adds new
accounts, and it refuses the file while a code or a name in it already exists.

1. Switch to the second business and look at its **Chart of Account**.
2. In the Excel file, delete the whole row of each account it already has.
3. Check the **SUB_OF** column of the rows you keep. It holds the code of the parent account. If you deleted the
   parent's row, empty this cell.

:::caution[Do not leave a parent that is not in the file]
An account whose **SUB_OF** is not in the file is skipped, without an error. Empty the cell, import, then set the parent
with [Bulk Update](./bulk-update.md).
:::

## 3. Import into the second business

1. Check the business name at the top: you must be in the second business.
2. Open **Accounting > Chart of Account** and click **Import**.
3. Skip the template download. Drop your file in the upload box.
4. Check the list, then click **Import**. It runs in the background; the accounts show when it is done.
5. Compare the accounts with your file. Set the missing parents with [Bulk Update](./bulk-update.md).

## What is not copied

Balances, bank account numbers and Config Account are not in the file. To copy Config Account, use **Export Config** and
**Import Config**: see [Config Account](../prepare-posting/config-account.md).

## Common problems

- **The account code or name already exists.** Delete that row from the file, then import again.
- **An older template version.** Export again with **Export for import**, then import the new file.
- **An account is missing after the import.** Its parent was not in the file, or its type is different from its parent's.

## What happens next

Copy the rules too: [Copy rules to another business](../prepare-posting/copy-rules.md).
