---
sidebar_position: 2
title: "Posting Transaction"
sidebar_label: "Posting"
description: "Post the month's purchases, sales and salaries into the general ledger."
---

# Posting Transaction

Posting turns the month's purchases, sales and salaries into journal entries in your general ledger.

![Accounting > Posting Transaction](shot:posting)

## Before you start

- [Config Account](./config-account.md) is set.
- The month's transactions are entered in [Monthly Tax](../monthly-tax/index.md).

## Steps

![Add Posting: each purchase line gets its account](shot:posting-dialog)

1. Open **Accounting > Posting Transaction** (shortcut **Alt + X**).
2. Click **Add Posting**.
3. Pick the **Transaction Type** (Purchase, Sale or Salary) and the **Period**.
4. Click **Sync Transaction**. The month's transactions load, each with its account.
5. Check the **Chart of Accounts** column. A row with no account needs one: pick it, and Simplify offers to **Create
   Rule** so similar transactions get this account next time.
6. Check that total debit equals total credit, then post. You can keep it as a **Draft** and post later.

**Rematch Rule** applies your rules again after you change them. **Original entry order** lists the rows in the order
they were entered.

**Journal Report** shows the journal entries of a posting.

With Multi-Branch, **Filter by branch** shows one branch, or all branches for the whole company.

## What happens next

[Clear what is paid](./clear-outstanding.md).

## Common problems

| Message | What to do |
|---|---|
| Row ... has no matching rule | Pick the account, and create a rule if the same vendor or customer comes back every month. |
| You have not selected an Account! | Some rows still have no account. |
| Total amount in debit not equals the total amount in credit | Check the amounts and accounts of the rows. |
| No open period | The month is closed. See [Check and lock](./check-and-lock.md). |
