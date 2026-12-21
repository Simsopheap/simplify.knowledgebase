---
sidebar_position: 3
title: "Clear Outstanding (AR/AP)"
sidebar_label: "Clear AR/AP"
description: "Mark the bills you paid and the invoices your customers paid."
---

# Clear Outstanding (AR/AP)

A purchase you have not paid yet is **outstanding** in Accounts Payable (AP). A sale your customer has not paid yet is
outstanding in Accounts Receivable (AR). Clear them when the money moves.

![Accounting > Clear Outstanding (AR/AP)](shot:clear-outstanding)

## Before you start

The month is [posted](./posting.md).

## Steps

![Load Outstanding: tick the invoices paid and pick the payment account](shot:clear-outstanding-dialog)

1. Open **Accounting > Clear Outstanding (AR/AP)** (shortcut **Alt + L**).
2. Click **Add Clearing**.
3. Pick the **Posting Date** (the as-of date), then click **Load Outstanding (AP)** for bills or **Load Outstanding (AR)**
   for invoices. The open invoices of that date are listed with their **Open Balance**.
4. Tick the invoices that were paid. For each, set the **Payment Account** (cash or bank), the **Amount** and the
   **Paid Date**.
5. Save as **Draft**, or post.

## Clear many at once

**Batch Clearing AR** and **Batch Clearing AP** import the payments from an Excel template: a row with an invoice
number is one outstanding invoice, the rows under it are its payments. You check the list before it is imported, and
**Reconcile** shows why a row did not match.

## Who still owes?

The **A/P Report** (shortcut **Alt + 1**) shows what you still owe each vendor. The **A/R Report** (**Alt + 2**) shows
what each customer still owes you.

## What happens next

Post the [Special Journals](./special-journals.md).
