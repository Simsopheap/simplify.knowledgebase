---
sidebar_position: 1
title: "Open the month (Period)"
sidebar_label: "Open the month"
description: "A period is one month: open it first, then add its purchases, sales and salaries."
---

# Open the month (Period)

A **period** is one month of your business. Open it first: purchases, sales and salaries are always entered into a
period.

![Add New: the month, its dates and exchange rates](shot:period-new)

## Before you start

The month's exchange rates come from the National Bank of Cambodia. Check them in *Settings > Exchange Rate* if you
are not sure.

## Steps

1. Open **Business > Monthly Tax**.
2. Click **Add New** (shortcut **Alt + N**).
3. Fill in the period:
   - **Branch:** only with Multi-Branch; each branch has its own months.
   - **Period Date**, with its **Start** and **End**.
   - **Monthly Exchange Rate**, used for the month's tax; and **Payroll Exchange Rate** and **Payroll Formula**, used
     for salaries.
   - **VAT CFW:** the VAT credit carried forward from last month. Simplify carries it over by itself.
   - **Memo:** a note for yourself, optional.
   - The taxes this month uses, if your business has them: **Active Specific tax**, **Active Public lighting tax**,
     **Active Accomm tax**, **Active E-Commerce**. See
     [Turn on Specific, Public Lighting and Accommodation Tax](./specific-lighting-accommodation-tax.md).
4. Save. The month is now a row in the list, with its **Purchase**, **Sale** and **Salary** buttons.

:::caution[Change the VAT credit carried forward only with a confirmed figure]
The VAT CFW comes from the previous month. Changing it changes the VAT credit carried into the next month. Only an
Admin, or a role with the permission *Edit Credit Carried Forward*, can change it, with a reason. Follow
[Edit the Credit Carried Forward](./credit-carried-forward.md).
:::

## Many months at once

To enter several months in one go, use **Business > Batch Periods** (shortcut **Alt + A**). See
[Import from Excel](./import-from-excel.md).

![Batch Periods: many months in one file](shot:batch-periods)

## What happens next

Enter the month's [purchases](./purchases.md).

## Common problems

- **"This period is closed".** The month was closed after filing, so it is read-only. See
  [Check and lock](../prepare-posting/check-and-lock.md) to reopen it.
- **A month appears twice.** Each month can have only one period (per branch). Edit the existing one instead.
