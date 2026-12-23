---
sidebar_position: 1
title: "Config Account"
description: "Pick the accounts each kind of transaction posts to. You do this once."
---

# Config Account

Config Account tells Simplify which account of your chart of accounts each kind of amount goes to: VAT input, VAT
output, withholding tax, tax on salary, accounts receivable and payable, and so on. Set it once, before your first
posting.

![Accounting > Config Account](shot:config-account)

## Before you start

Your [chart of accounts](../contacts-and-lists/chart-of-accounts.md) must have the accounts you want to use.

## Steps

1. Open **Accounting > Config Account** (shortcut **Alt + G**).
2. Go through each group and pick an account in each box:
   - **Sale:** VAT Output, AR, specific tax, public lighting tax and accommodation tax payable, Rounding Account.
   - **Purchase:** VAT Input, AP, WHT Payable, WHT Expense, Reverse Charge.
   - **Clear VAT:** **VAT Payable** (used when VAT output is more than VAT input) and **VAT Carried Forward** (used when
     VAT input is more than VAT output).
   - **Salary:** Gross pay, ToS Expense, ToS Payable, FB Expense, FBT Expense, FBT Payable, Non Taxable Salary, Net pay.
   - **Prepayment:** Prepayment Profit Tax, Prepayment Tax On Income, Prepayment Payable Account.
   - **VAT Import Config:** the inventory and cost accounts for imported goods.
3. Click **Save**.

Use **Search config or account** to find a box quickly. **Export Config** and **Import Config** copy the setup from one
business to another.

## Rules: the account of each vendor or customer

A **Rule** links a vendor, customer or kind of transaction to an expense or income account, so Posting picks it by
itself. Rules are in **Accounting > Rule** (shortcut **Alt + U**). Posting also offers to create one when a row has no
match. To use the same rules in another business, see [Copy rules to another business](./copy-rules.md).

## What happens next

[Post the month](./posting.md).
