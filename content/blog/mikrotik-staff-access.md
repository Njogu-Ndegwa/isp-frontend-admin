---
title: MikroTik User Permissions: Give a Technician Access Without Your Password
description: MikroTik user permissions let a technician work on your router without your admin password. Set up groups and logins, and lock them out when they leave.
date: 2027-01-29
tags: mikrotik user permissions, staff accounts, technician access, routeros users, m-pesa till, hotspot security
category: mikrotik
image: /blog-images/mikrotik-staff-access/cover.webp
imageAlt: Technician plugging network cables into a switch in a rack, the kind of work you give staff their own login for
published: true
---

<!-- cover: https://www.pexels.com/photo/electronics-engineer-fixing-cables-on-server-442150/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 3872x2581, downloaded at 1600x1067, output 720x405. Stock photo, self-hosted; not a Bitwave site, customer or technician. -->

<!-- Bitwave staff accounts checked in the repo 2026-12-03: Settings → Staff (app/settings/staff), "Add staff", per-person permissions, sensitive permissions (withdraw, payment methods, settlement mode, subscription, manage transactions) in app/lib/permissions.ts, Activity log (StaffActivity.tsx), "Changing permissions, deactivating, resetting a password or removing a staff member signs them out everywhere immediately." -->

<!-- RouterOS names checked against help.mikrotik.com/docs/display/ROS/User (2026-12-03): default groups read / write / full (cannot be deleted); policies include local, telnet, ssh, ftp, reboot, read, write, policy, test, winbox, password, web, sniff, sensitive, api, romon; "read" group includes reboot and sensitive and "should not be given to untrusted users"; user property "address" limits where a user may log in from; /user active lists who is logged in now. -->

Your technician has your MikroTik password, your dashboard password, and access to your till and payment methods. What happens when they leave? Many hotspot owners share one email and one password with everyone who works for them. It's convenient until the day someone leaves, or the day money goes missing and you can't tell who did what.

The fix is MikroTik user permissions and staff accounts: every person gets their own login, limited to the work they do, and you keep the keys to the money and the full admin account for yourself. Trust your tech, just not with the keys to your till.

*This guide follows our [TikTok on giving technicians their own staff accounts](https://www.tiktok.com/@bitwavetechnologies/video/7706384380003994886).*

## How do you give a technician access without your password?

Give them their own logins instead of yours: a staff account on your billing dashboard with only the permissions their job needs, and a separate user on each MikroTik in a group that can't manage users. They do their work under their own name, everything they do is logged, and you switch them off without changing your own password.

There are three keys a technician usually ends up holding:

| Key | What it opens | What to give a technician |
|---|---|---|
| Billing dashboard | Customers, packages, payments, payouts | A staff account: customers and routers, no money |
| MikroTik router | The network itself | Their own RouterOS user, without the `policy` permission |
| M-Pesa till or paybill | The money | Nothing. Keep the PIN to yourself |

## How do staff accounts work on Bitwave?

On Bitwave, staff accounts live under **Settings → Staff**. You add a staff member with their name and email, they sign in with their own password, and you tick exactly what they may do. The money side stays locked unless you deliberately open it, every action goes into a log, and you can revoke the account in one step.

1. Go to **Settings → Staff** and tap **Add staff**.
2. Enter their name, email and an initial password, and share the password with them privately.
3. Choose their permissions. For a technician who handles customer service and customer issues, that means customers and routers. The ready-made **Technician** role gives routers plus read-only customers, so add customer management if they need to act on customer issues; **Cashier** gives customers, vouchers and read-only payments.
4. Leave the sensitive permissions off: withdrawing money, changing payment methods, changing the settlement mode, managing the Bitwave subscription and changing transactions. The dashboard marks them as sensitive so you don't tick them by accident.

<!-- VERIFY: role presets (Technician, Cashier, Manager) are from the dashboard's demo copy of the staff catalogue (app/lib/staffCatalog.ts); the live list comes from the backend. Confirm the names match production. -->

Everything a staff member does goes into the **Activity** log, with who did it, what they did and when. If a customer's expiry date changed at 2 pm, you can see which login changed it. The day a technician leaves, deactivate or remove their account: Bitwave signs them out everywhere immediately, and they can't get back into the platform.

If you're still sharing one login, you can [set up your hotspot on Bitwave](/signup) and give each person who works for you their own staff account from the start. It's part of the same [hotspot billing system](/hotspot-billing-system-kenya) that takes the M-Pesa payments and switches customers on and off.

## How do MikroTik user permissions work?

On the router side, MikroTik user permissions work through groups. Every login on a RouterOS router belongs to a group, and the group decides what that login may do: read settings, change them, reboot, use WinBox, manage other users. RouterOS ships with three groups, `read`, `write` and `full`, and you can create your own.

| Group | What it can do | Who should get it |
|---|---|---|
| full | Everything, including creating users and changing passwords | You, the owner. Nobody else. |
| write | Change the configuration, but not manage users | A technician you trust with settings |
| read | Look at the configuration, and still reboot the router | Be careful: see below |

The policies that matter most:

- **winbox**, **read** and **write**: log in with WinBox, look at the settings, change them.
- **reboot**: restart the router.
- **policy**: manage users and groups. This is the one that lets someone lock you out. Only `full` has it.
- **sensitive**: see secrets stored on the router. Without it, RouterOS hides them.

One trap: the built-in `read` group is not as harmless as it sounds. MikroTik's documentation says it includes `reboot` and `sensitive`, and that it should not be given to untrusted users.

## How do you create a technician login on a MikroTik?

Create a group with only the policies the technician needs, then a user in that group with a password only they know. In WinBox:

1. Go to **System → Users**, open the **Groups** tab, click **+** and name the group `technician`.
2. Tick **winbox**, **read**, **write**, **test**, **reboot** and **password** (so they can change their own password). Leave **policy** and **sensitive** unticked.
3. On the **Users** tab, click **+**, enter the technician's name, choose the `technician` group and set a temporary password.
4. Optional: in **Allowed Address**, enter the network they connect from, so the login only works from there.
5. Have the technician log in once and change the password to one only they know.

The same from the terminal:

```
/user group add name=technician policy=winbox,read,write,test,reboot,password
/user add name=tech1 group=technician password=TEMPORARY-PASSWORD
```

<!-- VERIFY: Dennis, confirm this policy set is what you'd give a field technician (some operators also tick ssh, or leave out reboot). Syntax follows MikroTik's documented example (/user group add name=... policy=...). -->

Without **policy**, the technician can't create users, change your admin password or edit their own group. One login per person matters more than the exact policy list: if three technicians share one `tech` login, you can't tell who changed what, or remove one without locking out the others.

## What should you change when a technician leaves?

On the day a technician leaves, revoke their own logins first, then change any password they knew that you couldn't avoid sharing. If they only ever had their own logins, the first step is most of the work.

1. **Billing dashboard:** deactivate or remove their staff account.
2. **MikroTik:** in **System → Users**, disable or remove their user on every router, and check **Active Users** to see if they're logged in right now.
3. **Look for logins you don't recognise** on each router. Anyone who had the `full` group could have made one.
4. **Shared passwords:** change the admin password on any router where they knew it, and on the access points they set up.
5. **M-Pesa:** if they ever had the till PIN, change it. Our post on [M-Pesa till or paybill for a hotspot business](/blog/mpesa-till-or-paybill-hotspot) covers how the money side is set up.

A former technician who still has your full-access password can create free accounts for friends or open the hotspot to anyone. We've seen what unpaid access does to revenue in our post on [HTTP Injector hotspot bypass](/blog/hotspot-bypass-http-injector-mikrotik). Revoking an old login takes five minutes.

## FAQ

**Should my technician have my billing dashboard password?**

No. Give them a staff account of their own with only the permissions their job needs, such as customers and routers. Keep withdrawals, payment methods and the till to yourself. Their actions are then logged under their name, and you can revoke the account the day they leave.

**What are the default user groups in MikroTik RouterOS?**

RouterOS has three default groups that can't be deleted: `read`, `write` and `full`. `full` can do everything, including managing users. `write` can change the configuration but not manage users. `read` can view the configuration but also includes reboot and sensitive, so MikroTik advises against giving it to untrusted users.

**Can a read-only MikroTik user reboot the router?**

Yes, if they're in the built-in `read` group, because it includes the reboot policy. To make a login that truly can't restart the router, create your own group and leave **reboot** unticked.

## Keep the keys with you

Your dashboard, your router and your till are the keys to the business. Give staff their own, limited copies. [See Bitwave's pricing](/#pricing) to run your hotspot with staff accounts, an activity log and per-person permissions built in.
