---
sidebar_position: 5
title: "Business Info and Preference"
sidebar_label: "Business Info"
description: "Your business details, tax options and preferences."
---

# Business Info and Preference

## Business Info

*Settings > Business Info* (shortcut **Alt + B**). These details print on your tax forms.

![Business Info](shot:business-info)

- **Identity and contact:** **Tin Number**, **Business Name** and **Business Name (EN)**, **Tax Branch**, **Business
  Activity** (Khmer and English), **Phone**, **Email**.
- **Address:** **Address (EN)**, and the Khmer address by part: **HouseNo**, **Group**, **Street**, **Village**,
  **Sangkat**, **District**, **Municipality**.
- **Tax & Options:**
  - **Prepayment Tax Rate**: the rate of the monthly prepayment of profit tax.
  - **Have State Charge**.
  - **Active VAT**: VAT on sales and purchases.
  - **Active VAT Import**: VAT on imports. It needs its accounts set in
    [Config Account](../prepare-posting/config-account.md); the page tells you which ones are missing.

The top of the page shows how many required fields are still empty. Click **Save**.

## Preference

*Settings > Preference*. Change what you need, then click **Save**.

![Preference](shot:preference)

| Tab | Setting | What it does |
|---|---|---|
| General | Active Rounding Amount | Imported amounts must be rounded to two decimals. |
| General | Use multi-branch | Record and report by branch. See [Multi-Branch](./multi-branch.md). |
| Purchase | Active VAT + WHT | A bill may have both VAT and withholding tax. |
| Purchase | Separate VAT for non-creditable purchases | Posts the 10% VAT of a non-creditable purchase to its own account, not the expense. |
| Purchase | Choose A/P Settlement Method | How a payment to a vendor is posted (see below). |
| Sale | Choose A/R Settlement Method | How a payment from a customer is posted (see below). |
| Salary | Active Allocate Account Posting By Position | Posts the salary of each position to its own account. |
| E-Filing | Format Date Export Excel | The date format of the E-Filing Excel files. |
| Template Import | Active Column (Input USD, Input KHR, View KHR) | Adds USD and KHR columns to the import templates. |
| Closing Transactions | Closing date, automatic close... | See [Closing Transactions](./closing-dates.md). |

### Settlement methods

- **Full A/R (or A/P) Clearing (Two-Step Posting):** the invoice is posted to receivable (or payable), and the payment
  clears it later. See [Clear Outstanding (AR/AP)](../prepare-posting/clear-outstanding.md).
- **Direct to Cash Account (Same-Day Payment)** or **(Same-Month Payment):** the payment goes straight to the cash
  account. The journal date is the paid date.

## Exchange rates

*Settings > Exchange Rate (NBC)*. The rates come from the National Bank of Cambodia by themselves: the **Daily Exchange
Rate** and the **Monthly Exchange Rate**. **Export Excel** gives you a copy. You do not need to type them.

![Exchange Rate (NBC): the daily rate](shot:exchange-rate)

## Template Import

*Settings > Template Import* has every Excel import template of your plan in one place. **Download** one, or **Export All
Templates** as one .zip file. Fill it in, then import it on its own page.
