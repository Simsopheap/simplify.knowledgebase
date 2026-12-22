---
sidebar_position: 3
title: "Closing Transactions"
description: "Lock the months you have filed, so nobody changes them by mistake."
---

# Closing Transactions

After you file a month with the GDT, close it: nothing dated on or before the **closing date** can be added, changed,
deleted or voided. Reports still show everything.

Open *Settings > Preference > Closing Transactions*. Nothing is closed until an Admin sets a date.

![Settings > Preference > Closing Transactions: the numbers are the order to click](shot:closing-dates)

## Set the closing date

![Edit: Closed up to and the automatic monthly close](shot:closing-edit)

1. Click the pencil on the row (**Edit**).
2. Set **Closed up to** (a month end).
3. Save.

Only an **Admin** can change the closing date. What it closes: Sale, Purchase, Salary, Posting, Journal Entry, Clear
AR/AP, batch import and sync from LocalizeBook.

## Automatic monthly close

Close last month by itself on a day you choose, for example **on day 20**. The page shows the next close: *Next: closed
up to (date) on (day)*.

## With Multi-Branch

One table lists every branch with its closing date and its automatic close. Each date says where it comes from
(*from All branches* or *by automatic close*).

- Each branch can close on its own day. For example, Branch 1 closes last month on the 5th and Branch 2 on the 20th.
- **Edit several branches at once:** tick them, then **Edit selected**. Tick what to change; it is set the same on every
  branch you ticked, and the rest stays as it is.

## Reopen a month

To fix a closed month, an Admin opens it again for a while:

![Reopen a month: the month, how long it stays open and the reason](shot:closing-reopen)

1. Under **Reopened months**, click **Reopen a month**.
2. Pick the **Month**, the time it stays open (**Open until**) and a **Reason**.
3. Save. The month closes again by itself at that time, or click **Close now**.

## Close a Tax on Income year

Under **TOI years**, close the annual return of a year once it is filed. Nobody can change a closed year, the Admin
included, until it is reopened with a reason.

## Working in a closed month

- A closed month shows **This period is closed** and opens as **View only**.
- An Admin, or a user with the permission *Change closed transactions*, can still save after confirming. Every change
  is recorded.

The month itself also has **Close period**. See [Check and lock](../prepare-posting/check-and-lock.md).
