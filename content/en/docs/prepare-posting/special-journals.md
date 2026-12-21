---
sidebar_position: 4
title: "Special Journals"
description: "Clear VAT at the end of the month, and post the prepayment of profit tax."
---

# Special Journals

Two journals are made for you every month. Both are in **Accounting > Posting Transaction > Special Journal**.

![Special Journal > Clear VAT (End of Month): one row per month](shot:clear-vat)

## Clear VAT (End of Month)

At month end, VAT output and VAT input are set against each other:

![Prepare Clear VAT: VAT output and input set against each other](shot:clear-vat-prepare)

- **VAT output more than VAT input:** the difference goes to **VAT Payable**, the VAT you pay this month.
- **VAT input more than VAT output:** the difference goes to **VAT Carried Forward**, a credit for next month.

**Steps**

1. Open **Special Journal**, then **Clear VAT (End of Month)**.
2. The year's months are listed with their **VAT Output**, **VAT Input** and **Net VAT**.
3. Click **Prepare Clear VAT (End of Month)**. One journal is prepared per month that is waiting. Tick the ones to post,
   untick to skip. Account, number and memo can be changed before posting.
4. Click **Post Selected**.

A month waits until its Sale or Purchase is [posted](./posting.md). The list says **Sale not posted** or **Purchase not
posted** when one is missing. While a month is still open, its amount can still change.

## Prepayment Profit Tax

The monthly prepayment of profit tax is journaled the same way: open **Prepayment Profit Tax**, click **Prepare
Prepayment Profit Tax**, tick the months, and **Post Selected**. Only months with a prepayment amount are listed.

![Special Journal > Prepayment Profit Tax](shot:prepayment)

With Multi-Branch, a prepayment journal belongs to the whole company, so it is posted to the default branch.

## What happens next

Add any [adjustments](./journal-entry.md), then [check and lock](./check-and-lock.md) the month.
