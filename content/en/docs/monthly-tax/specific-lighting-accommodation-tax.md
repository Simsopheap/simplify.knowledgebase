---
sidebar_position: 10
title: "Turn on Specific Tax, Public Lighting Tax and Accommodation Tax"
sidebar_label: "Specific, lighting, accommodation tax"
description: "Turn on the three extra sales taxes for a month, then pick them on each sale."
---

# Turn on Specific Tax, Public Lighting Tax and Accommodation Tax

These three taxes are turned on **for each month**, not in *Settings > Business Info*. Tick them on the month, then pick
the tax type on each sale. Simplify works out the amount.

## Before you start

- Your plan must include the tax. If its box does not show on the month, ask your Admin to check the plan.
- The month must be open. In a closed month you cannot change these boxes.

## 1. Turn on the tax for the month

![The month: the three taxes, then Save & Close](shot:period-taxes)

1. Open **Business > Monthly Tax**.
2. Click **Add New** for a new month, or the **pencil** at the end of the row for a month you already have.
3. Tick the taxes your business declares this month:
   - **Active Specific tax**
   - **Active Public lighting tax**
   - **Active Accomm tax**
4. Click **Save & Close**. The row of the month now shows a tag for each tax: **SPT**, **PLT** or **ACOM**.

When you add the month that follows your last one, Simplify copies its ticks. Check them before you save.

## 2. Pick the tax on each sale

1. Click **Sale** on the row of the month. There is now a type column for each tax you ticked.
2. On each sale with the tax, pick the type:

| Tax | What you pick |
|---|---|
| Specific tax (SPT) | The goods or the service, with its rate: for example wine 35%, beer 30%, cigars 25%, cigarettes 20%, soft drinks 10%, entertainment 10%, telecom 3%. |
| Public lighting tax (PLT) | Producer or importer. |
| Accommodation tax (ACOM) | Rate 2%. |

3. Leave **គ្មាន** (none) on the sales without the tax.
4. Click **Save & Close**. Simplify works out the taxes when you save.

- **Specific and public lighting tax together:** when you pick alcohol, cigarettes or soft drinks, Simplify sets the
  public lighting tax to *producer* by itself. Change it if that is not your case.
- **Accommodation tax** cannot be on the same sale as the other two.

## 3. Check the tax to pay

Open the [Summary Report](./summary-report.md) of the month. Each tax has its own line.

To post these taxes to your books, set their payable accounts in
[Config Account](../prepare-posting/config-account.md), in the **Sale** group.

:::caution[Do not untick a tax after you enter its sales]
When the box is off, the sales of the month open without that tax. If you save them again, the tax becomes 0. Tick the
box again before you open the sales.
:::

## Common problems

| Problem | What to do |
|---|---|
| The box does not show on the month | Your plan does not include this tax. |
| The tax column does not show in Sale | Tick the tax on the month. If it is ticked, click the gear at the bottom of the Sale window and turn the column on. |
| The Excel import says *No active Specific tax* (or another tax) | Edit the month, tick that tax, then import again. |
| A tax from LocalizeBook is not recognised | Link it once: see [Tax mapping](../integrations/tax-mapping.md). |
