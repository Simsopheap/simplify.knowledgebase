---
sidebar_position: 2
title: "Users, roles and branches"
sidebar_label: "Users and roles"
description: "Invite people to the business, choose what they may do and which branches they work on."
---

# Users, roles and branches

Open *Settings > User & Role*. You need the **Admin** role, or a role that may change users.

![Settings > User & Role](shot:user-role)

## Invite a user

1. On the **User** tab, click **Invite User**.
2. Enter the **Name** and **Email**. The email cannot be changed once the invitation is sent.
3. Pick the **User Role**.
4. With Multi-Branch: tick the **Branches** this user may work on, and their **Default** branch.
5. Click **Send Invitation**.

Step by step, with what to do when it does not arrive: [Invite a user](./invite-a-user.md).

They receive an email with a link to join the business, and get access when they accept. Until then the user shows as
**Pending**.

| Status | Meaning |
|---|---|
| Active | The user has joined. |
| Pending | The invitation is sent, not yet accepted. |
| Undeliverable | The address does not exist. Check it for a typo, remove the invitation and invite again. |
| Refused | Their mail server refused the email for now. Ask them to check their address, or invite again later. |

To change a user, click **Edit**. To take access away, **Remove User**. You cannot change your own role.

## Roles

A role says what its users may do. Simplify comes with roles such as **Admin** and **Read Only** (can open every screen
but change nothing).

To make your own: open the **Role's Permission** tab, click **Add New**, give it a **Name** and a **Description**, then
tick what it may do on each part: Business, Period, Vendor, Purchase, Sale, Salary, Customer, Employee, Account &
Finance, Setting, Report and Excel. For each part: **Full Access**, or **View**, **Add**, **Edit**, **Delete**,
**Void**. **Duplicate** copies a role to start from it. The full guide, with an example role: [Roles and permissions](./roles-and-permissions.md).

## Branches of a user

With [Multi-Branch](./multi-branch.md), each user works only on the branches ticked for them, and starts on their
default branch. The **Admin** role works on every branch, whatever is ticked.
