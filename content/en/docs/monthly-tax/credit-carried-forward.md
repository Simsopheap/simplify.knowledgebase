---
sidebar_position: 9
title: "Edit the Credit Carried Forward (VAT CFW)"
sidebar_label: "Edit Credit Carried Forward"
description: "Correct the VAT credit brought into a month, with a reason, and put the automatic figure back when needed."
---

# Edit the Credit Carried Forward (VAT CFW)

When a month has more input VAT than output VAT, the rest is a credit for the next month. Simplify carries it over by
itself, in the **VAT CFW** field of the month. Change it by hand only when the figure confirmed by the GDT is different.

## Before you start

- You need the **Admin** role, or a role with the permission **Edit Credit Carried Forward**. See
  [Roles and permissions](../settings/roles-and-permissions.md).
- Have the confirmed figure and its GDT reference ready.

## Steps

![Edit the month: the arrow (the pencil before you click it), the amount and the reason, then Save & Close](shot:cfw-edit)

1. Open **Business > Monthly Tax**.
2. In the row of the month to correct, click the **pencil** at the end (*Edit*).
3. At **VAT CFW**, click the **pencil** (*Edit Credit Carried Forward*). The field opens and a caution shows.
4. Type the confirmed amount in **KHR**. If the **USD** box shows too, check it and type the USD amount.
5. Fill in **Reason of edit VAT CFW**. It is required.
6. In **Reference of CFW**, enter the GDT reference.
7. Click **Save & Close**. Simplify shows the current and the new amount: check them, then confirm.

:::caution[It changes the months after it]
The new figure changes the VAT credit carried into the next month, and every monthly tax report built on it. Open the
[Summary Report](./summary-report.md) of the next month to check its VAT CFW.
:::

## Put the automatic figure back

1. Edit the month again.
2. At **VAT CFW**, click the **undo arrow** (*Restore Credit Carried Forward*). The amount from the previous month comes
   back and the reason is cleared.
3. Click **Save & Close**.

## See who changed it

Click the **clock** beside VAT CFW to open **History of VAT CFW changes**: the old and new amounts, the reason, who
changed it and when. The clock shows only after a first change.

## Common problems

- **There is no pencil.** Your role may not change the credit. Ask your Admin.
- **The month is closed.** A closed month still has the pencil for an Admin. A month locked by the closing date does
  not: reopen it first, see [Closing Transactions](../settings/closing-dates.md).
- **The month cannot be saved.** Check that **Reason of edit VAT CFW** is filled in.
