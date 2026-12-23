---
sidebar_position: 1
title: "Sync with LocalizeBook"
description: "Connect your LocalizeBook business and bring its purchases and sales into the month."
---

# Sync with LocalizeBook

![Settings > Integrations > LocalizeBook: this business connected to its LocalizeBook business](shot:integrations)

## Before you start

- You need the **Admin** role to connect.
- Only **US Dollar (USD)** and **Khmer Riel (KHR)** transactions sync.
- The month you sync must be open: see [Open the month](../monthly-tax/period.md).

## Connect

1. Open *Settings > Integrations > LocalizeBook*. The card says **Not connected**.
2. Click **Connect**. The list shows the LocalizeBook businesses of your account, each with its subscriber's email and
   the date it joined. Search by name if the list is long.
3. Pick your LocalizeBook business, then click **Connect**. The confirmation names the business you picked: click
   **Connect** again to agree that its data is shared with Simplify.
4. Wait for *Connection successful!* The card now says **Connected** and shows both sides: **This business** on the
   left, the **LocalizeBook business** on the right.

## Sync a month

![Purchase of an open month: the Book tab, before the first sync](shot:sync-purchases)

1. Open the month's **Purchase** or **Sale**: see [Purchases](../monthly-tax/purchases.md) and
   [Sales](../monthly-tax/sales.md).
2. At the bottom, open the **Book** tab (with the LocalizeBook logo). It holds what comes from LocalizeBook. The
   **Manual** tab next to it holds the lines you type or import yourself.
3. Click **Sync Transaction**. While the list is empty, the button is in the middle of the page, under *Sync from
   LocalizeBook* and the supported currencies, KHR and USD. Once the list has rows, use the sync button at the top right
   (*Sync this period's purchases from LocalizeBook*). The month's transactions load into the list.
4. Check them. A row with a problem is red: see [Sync errors](./sync-errors.md).
5. Click **Save & Close**. Nothing is stored until you save.

Sales work the same way, on the month's **Sale**.

### The buttons at the top right

| Button | What it does |
| --- | --- |
| **Tax Mapping** (book icon) | Links each LocalizeBook tax to a tax type in Simplify. When a tax is not mapped, the sync asks you to choose it. In a closed month it opens to view only. See [Map taxes](./tax-mapping.md). |
| Sync (cloud icon) | Loads the month from LocalizeBook again, for example after you corrected a transaction there. |
| **Clear List** | Empties the Book list. When you save, the synced lines are removed from the month. Sync again to bring them back. |

To correct a month you already saved, sync it and save it again.

Lines in other currencies are left out. If they belong to the month, add them by hand on the **Manual** tab.

## With Multi-Branch

LocalizeBook does not send branches yet, so its transactions sync into the **default branch** only. Pick the default
branch in the top bar to sync.

## Closed months

A month inside the closing date cannot be synced: the sync button shows a lock. See
[Closing Transactions](../settings/closing-dates.md).

## Disconnect

![Confirm disconnect: what stays and what stops](shot:integrations-disconnect)

1. On *Settings > Integrations > LocalizeBook*, click **Disconnect**.
2. The confirmation names the LocalizeBook business and says what happens:
   - the data already synced stays in Simplify; nothing is deleted;
   - new purchases and sales from LocalizeBook no longer sync;
   - you can connect again at any time.
3. Click **Disconnect** to confirm, or **No thanks** to keep the connection.
