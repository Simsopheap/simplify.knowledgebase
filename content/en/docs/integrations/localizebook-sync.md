---
sidebar_position: 1
title: "Sync with LocalizeBook"
description: "Connect your LocalizeBook business and bring its purchases and sales into the month."
---

# Sync with LocalizeBook

![Settings > Integrations > LocalizeBook](shot:integrations)

## Before you start

- You need the **Admin** role to connect.
- Only **US Dollar (USD)** and **Khmer Riel (KHR)** transactions sync.

## Connect

1. Open *Settings > Integrations > LocalizeBook*.
2. Click **Connect**.
3. Pick your LocalizeBook business from the list, then click **Connect** to agree that its data is shared with
   Simplify.
4. Wait for *Connection successful!* The page now says **Connected**.

## Sync a month

1. Open the month's **Purchase** or **Sale**: see [Purchases](../monthly-tax/purchases.md) and
   [Sales](../monthly-tax/sales.md).
2. Click the sync button (*Sync this period's purchases from LocalizeBook*). The month's transactions load into the
   list.
3. Check them. A row with a problem is red: see [Sync errors](./sync-errors.md).
4. Save.

**Sync again** loads the month again, for example after you corrected a transaction in LocalizeBook. To correct a month
you already saved, sync it and save it again.

**Tax Mapping** links each LocalizeBook tax to a tax type in Simplify. When a tax is not mapped, the sync asks you to
choose it.

Lines in other currencies are left out. If they belong to the month, add them by hand on the **Manual** tab.

## With Multi-Branch

LocalizeBook does not send branches yet, so its transactions sync into the **default branch** only. Pick the default
branch in the top bar to sync.

## Closed months

A month inside the closing date cannot be synced. See [Closing Transactions](../settings/closing-dates.md).

## Disconnect

On *Settings > Integrations > LocalizeBook*, click **Disconnect**. The data already synced stays in Simplify; nothing is
deleted. New purchases and sales no longer sync. You can connect again at any time.
