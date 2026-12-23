---
sidebar_position: 8
title: "Copy rules to another business"
sidebar_label: "Copy rules to a business"
description: "Export the posting rules from one business and import them into another."
---

# Copy rules to another business

Rules choose the account of a purchase or sale when you post. If your businesses use the same accounts, export the rules
from one and import them into the other.

## Before you start

- **Copy the accounts first.** Each rule uses an account code, and the second business must have the same code. See
  [Copy the chart of accounts](../contacts-and-lists/copy-chart-of-accounts.md).
- **Use the same language in the app** when you export and when you import. The file holds the transaction types in the
  language of the app.
- Your role needs **Add** on **Rule** in both businesses.

## 1. Export from the first business

![Accounting > Rule: the ⋮ button, then Export for import](shot:rule-export)

1. Open **Accounting > Rule**.
2. Click the **⋮** button, then **Export for import**. Excel downloads the file *Rule for import*.

## 2. Check the file

| Column | What it holds |
|---|---|
| RULE_NAME | The name of the rule |
| TRAN_TYPE | The transaction type, such as Purchase or Sale |
| ACCOUNT_CODE | The account the rule posts to |
| MEMO | Your note |
| CONDITION_TO | What the rule looks at, such as the contact, the description or the amount |
| CONDITION_FIELD_IN | How it compares, with the names on the Rule form: contains or does not contain for text; less than, greater than or equal to for an amount |
| CONDITION_VALUE | The text or the amount to look for |

A row with a name starts a rule. The rows under it without a name are its other conditions: keep them together. Delete
the rules you do not want, and change an account code if the second business uses another one.

## 3. Import into the second business

1. Switch to the second business and check its name at the top.
2. Open **Accounting > Rule** and click **Import**.
3. Skip the template download. Drop your file in the upload box.
4. Check the list, then click **Import**. It runs in the background; the rules show when it is done.
5. Check the order of the rules. Drag a row to move it, then click **Save reorder**.

:::caution[Import the file only once]
Import always adds new rules and never changes the ones you have. Importing the same file twice gives you every rule
twice.
:::

## Common problems

- **ACCOUNT_CODE not found.** The second business does not have that account. Add it, or change the code in the file.
- **The transaction type is not found.** The app was in another language when you exported. Switch the app to that
  language and import again.

## What happens next

[Post the month](./posting.md). On a posting you already started, **Rematch Rule** applies the new rules.
