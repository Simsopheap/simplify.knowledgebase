---
sidebar_position: 1
title: "Multi-Branch"
description: "Run several branches in one business, each with its own transactions, and one company return."
---

# Multi-Branch

With Multi-Branch, each branch has its own sales, purchases, salaries, journals, postings and month periods. The
company files one tax return for all branches.

![Settings > Branches, before Multi-Branch is turned on](shot:branches)

:::danger[It cannot be turned off]
Once Multi-Branch is set up, you cannot go back to "no branch". Read this page before you turn it on.
:::

## Before you start

- You need the **Admin** role.
- Decide the code and name of your main branch, for example **HO**, *Head Office*.

## Turn it on

1. Open *Settings > Preference > General* and turn on **Use multi-branch**.
2. **Step 1:** enter the **Branch code**, the **Branch name** and, if you like, the **Local Name** of the first branch.
   It becomes the **default branch**.
3. **Step 2:** read the review. All your existing transactions, month periods and employees move to this branch. Tick
   *I have reviewed this and understand it cannot be undone*.
4. Click **Activate**.

The default branch cannot be deleted or deactivated. You can still change its code and name later.

## Add the other branches

1. Open *Settings > Branches* and click **Add New**.
2. Fill in the **Branch code**, **Branch name**, **Local Name**, **Phone**, **Address** and **Note**.
3. **Branch TIN:** a branch with its own TIN prints it on its tax forms. Leave it empty to use the company TIN. The
   default branch always uses the company TIN.
4. Save.

## Working with branches

- **Pick the branch** in the top bar. Sale, Purchase, Salary, Posting, Clear AR/AP and Journal show a branch picker.
- **Users:** each user works on the branches they are given. See [Users, roles and branches](./users-and-branches.md).
- **Tax return:** *Summary All Branch* is the company return you file. Pick a branch to see its own transactions only.
  Only the Head Office can see other branches. See [Summary and E-Filing](../monthly-tax/summary-and-e-filing.md).
- **Reports:** pick one branch or **All branches**.
- **Employees** belong to a branch. See [Employees and positions](../contacts-and-lists/employees.md).
- **Closing:** each branch can close its own months. See [Closing Transactions](./closing-dates.md).
- **Tax on Income:** see [TOI for a business with branches](../tax-on-income/toi-by-branch.md).
- **LocalizeBook:** LocalizeBook does not send branches yet, so its transactions sync into the default branch only. See
  [Sync with LocalizeBook](../integrations/localizebook-sync.md).
