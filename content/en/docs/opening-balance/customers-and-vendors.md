---
sidebar_position: 3
title: "Customers and vendors"
description: "What each customer and vendor still owes on the start date, and how to record their payments later."
---

# Customers and vendors

## In the opening balance

***Accounts Receivable***, ***Accounts Payable***, ***Customer Deposit*** and ***Advance to Supplier*** need a customer or vendor on every
line, in the **Name** column.

- **Accounts Receivable** (*Debit*): one line for each customer, with the amount they still owe you.
- **Accounts Payable** (*Credit*): one line for each vendor, with the amount you still owe them.
- **Customer Deposit** (*Credit*): money a customer paid you before you delivered.
- **Advance to Supplier** (*Debit*): money you paid a vendor before they delivered.

A customer with several unpaid invoices can have one line with the total, or one line per invoice with the invoice
number in **Memo**. One line per invoice makes later payments easier to follow.

## When an old invoice is paid

[Clear Outstanding](../prepare-posting/clear-outstanding.md) lists only the sales and purchases you entered in
Simplify. Invoices from before the start date are not there. Record their payments with a
[Journal Entry](../prepare-posting/journal-entry.md):

| Payment | Debit | Credit |
|---|---|---|
| A customer pays you | Cash or Bank | Accounts Receivable, with the customer in **Name** |
| You pay a vendor | Accounts Payable, with the vendor in **Name** | Cash or Bank |

Use the payment date, and put the invoice number in **Memo**.

![A customer pays an old invoice: Cash in Bank on Debit, Accounts Receivable with the customer on Credit](shot:ob-payment)

## Check what is still owed

Open the [General Ledger](../reports/gl-and-tb.md) for Accounts Receivable or Accounts Payable: it shows the opening
balance and each payment you recorded, with the customer or vendor on every line.

## What happens next

[Check and lock](./check-and-lock.md).
