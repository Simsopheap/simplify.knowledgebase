---
sidebar_position: 7
title: "Roles and permissions"
description: "Make a role, tick what it may do, and give it to a user."
---

# Roles and permissions

A role is a list of permissions. Every user has one role, and can do only what that role allows. Simplify comes with
roles such as **Admin** (can do everything) and **Read Only** (can open every screen but change nothing).

## Before you start

You need the **Admin** role, or a role that may add and edit **User & Role**.

## Add a role

![Add a role: the name, a ticked part with its rows, then Save & Close](shot:role-add)

1. Open *Settings > User & Role*, then the **Role's Permission** tab.
2. Click **Add New**.
3. Enter a **Name**, such as *Data entry*, and a **Description**. The description shows when you invite a user.
4. Under **Permission**, tick the box of a part, such as **Purchase**, to show its rows. Then tick what the role may do
   (see the table below). Employee, Account & Finance, Setting and Report show their rows without a box.
5. Click **Save & Close**.

To start from a role you already have, select it, click **Edit**, then **Duplicate**.

## What you can tick

| Permission | What it allows |
|---|---|
| Full Access | Everything on that row |
| View | Open and read |
| Add | Add new records, and import them |
| Edit | Change records |
| Delete | Delete records |
| Void | Void a journal entry |
| Excel | Export a report to Excel |

The parts are Business, Period, Vendor, Purchase, Sale, Salary, Customer, Employee, Account & Finance, Setting and
Report.

## Permissions to give with care

| Permission | Why |
|---|---|
| Edit Credit Carried Forward (Period) | Changes the VAT credit of the months after it. See [Edit the Credit Carried Forward](../monthly-tax/credit-carried-forward.md). |
| Closing Transactions: change closed transactions | Changes months that are already filed. See [Closing Transactions](./closing-dates.md). |
| User & Role (Setting) | Invites and removes users, and changes roles. |

## Example: a data entry role

For someone who only enters purchases and sales:

- **Period:** View
- **Vendor** and **Customer:** View, Add, Edit
- **Purchase** and **Sale:** View, Add, Edit

Leave the rest empty.

## Give the role to a user

- **A new user:** pick it in **User Role** when you [invite them](./invite-a-user.md).
- **A user you have:** on the **User** tab, select the user, click **Edit**, pick the **User Role**, then
  **Save & Close**.

## Common problems

- **A user sees "no permission".** Edit their role and tick the missing permission.
- **You cannot change your own role.** Ask another Admin.
