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
- **Tax & Options:** see below.

The top of the page shows how many required fields are still empty. Click **Save**.

### Tax & Options

![Business Info: the Tax & Options card, then Save](shot:tax-options)

Scroll down to **Tax & Options**, change what you need, then click **Save**.

| Option | What it does | When to use it |
|---|---|---|
| Prepayment Tax Rate | The rate of the monthly prepayment of tax on income: **លើកលែង** (exempt), **1%** or **5%**. New sales start with this rate; you can change it on each sale. | Every business. Changing it does not change the sales you already saved. |
| Have State Charge | Counts the sales and purchases with the VAT type *State Charge* (បន្ទុករដ្ឋ) as state charge: the State pays their VAT. | Only if you have such transactions. |
| Active VAT (កxខ/គ) | Limits the VAT credit on your purchases to the part that belongs to your taxable sales (see below). | If you have both sales with VAT and sales without VAT. |
| Active VAT Import | Adds a **VAT Import** tab in Purchase for imported goods. | If you import goods. |

An option that your plan does not include does not show.

**Active VAT (កxខ/គ).** Simplify compares your sales with VAT to all your sales of the month:

- **less than 5%:** no VAT credit on purchases;
- **from 5% to 95%:** a part of the credit, by the formula A × B / C (A = VAT on purchases, B = sales with VAT, C = all
  sales);
- **more than 95%:** the full credit.

New months start with this option on. For a month you already have, edit the month and tick **Active VAT (កxខ/គ)**.

**Active VAT Import** needs its accounts in [Config Account](../prepare-posting/config-account.md). If some are missing,
the card lists them after **Not set:**. Save first, then click **Config** to set them.

:::info[Specific, public lighting and accommodation tax are not here]
You turn them on for each month. See
[Turn on Specific Tax, Public Lighting Tax and Accommodation Tax](../monthly-tax/specific-lighting-accommodation-tax.md).
:::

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
