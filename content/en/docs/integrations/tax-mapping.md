---
sidebar_position: 2
title: "Map taxes from LocalizeBook"
sidebar_label: "Tax mapping"
description: "Link each LocalizeBook tax to the right tax type in Simplify, so the sync knows how to declare it."
---

# Map taxes from LocalizeBook

LocalizeBook and Simplify can name the same tax differently. **Tax Mapping** links each LocalizeBook tax to a tax type in
Simplify. You do it once for each new tax: the next syncs use the same link.

## Which taxes need mapping

The standard taxes are linked by themselves and show a lock:

- **Purchase:** VAT, NON-VAT, VAT-Zero and Non-Creditable.
- **Sale:** VAT, NON-VAT, VAT-Zero and VAT Withheld National Treasury.

You map the others: the taxes you added in LocalizeBook, such as a specific tax, public lighting tax or accommodation
tax.

## Before you start

- Connect LocalizeBook first: see [Sync with LocalizeBook](./localizebook-sync.md).
- The month must be open. In a closed month you can only look at the mapping.

## Steps

![Tax Mapping: the LocalizeBook taxes, the Simplify tax types, then Apply](shot:tax-mapping)

1. Open the month's **Purchase** or **Sale**, then the **Book** tab at the bottom.
2. Click **Tax Mapping**. It also opens by itself when a sync finds a tax that is not mapped.
3. On the left, under **Tax from LocalizeBook**, click a tax marked **Unmapped**. You can pick several that go to the
   same tax type.
4. On the right, under **Tax in Localize Simplify**, open the right tab, such as **VAT**, **Accomm**, **SPT** or
   **PLT**. You see only the tabs that your business has. Use the search box if the list is long.
5. Click the tax type. The tax on the left now shows **Mapped**, with its new link.
6. Repeat until the counter shows that every tax is mapped.
7. Click **Apply**. Simplify saves the mapping and syncs the month again.
8. Check the rows, then click **Save & Close**.

Purchases and sales have their own mapping. Do the same steps on the other one.

## Change or remove a link

- **Change:** click the tax on the left, then the right tax type. The old link is replaced.
- **Remove:** click the **✕** (*Unlink*) beside the tax.
- **Undo:** the round arrow at the bottom puts back the mapping as it was when you opened it.

Click **Apply** to save. Then sync and save again each open month that must use the new link.

## Common problems

- **A tax is not in the list.** Untick **Hide default tax** to see the standard ones too.
- **Apply is grey.** Nothing has changed yet.
- **A tax cannot be selected.** It is a standard tax: its link is fixed.
- **Rows are red after the sync.** See [Sync errors](./sync-errors.md).
