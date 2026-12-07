---
title: PPPoE Invalid Username or Password? 4 Checks on MikroTik
description: PPPoE invalid username or password on a customer's router? Check if the account expired, the spelling and case, both sides, and the secret's settings.
date: 2026-12-11
tags: pppoe, invalid username or password, mikrotik, ppp secrets, authentication failed, tenda
category: pppoe
image: /blog-images/pppoe-invalid-username-password/cover.webp
imageAlt: Laptop screen showing an authentication failed message, the same kind of rejection a router gets with a PPPoE invalid username or password error
published: true
---

<!-- cover: https://www.pexels.com/photo/laptop-screen-in-close-up-shot-8247921/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required; photo by Markus Spiske) | src 1600x1067, cropped 1000x562 -> 720x405. Stock photo, self-hosted; not a Bitwave customer or dashboard. -->

A PPPoE "invalid username or password" error on a customer's router means the MikroTik heard the login and said no. The cable is fine and the PPPoE server is answering. The credentials the router sent don't match a working account on the MikroTik. In most cases it is one of four things: the customer expired and their account was removed, a typing or capital-letter mistake, the account exists on only one side, or the account exists but is switched off.

This guide goes through each one in the order we check them.

*This guide follows our [TikTok on the PPPoE wrong username or password error](https://www.tiktok.com/@bitwavetechnologies/video/7676120599151840519).*

If you run monthly home internet on [Bitwave's PPPoE billing system](/pppoe-billing-system-kenya), the first check is a glance at the customer's status in the dashboard, because an expired customer is the most common cause. You can [set up PPPoE billing for your customers](/signup) and, like most operators, be live in under two hours.

## What does "invalid username or password" mean on PPPoE?

It means authentication failed. The customer's router found the PPPoE server, sent a username and password, and the MikroTik rejected them. That rules out the cable, the port and the PPPoE server itself. The problem is the account: missing, misspelled, or disabled.

That is useful to know, because it tells you where not to look. If the router could not reach the MikroTik at all, you would get a different error, usually "no response from server", and you would be checking cables and interfaces instead. With a wrong-password error, leave the cables alone and go straight to the account.

On the MikroTik, the PPPoE accounts are called **secrets**. You find them in WinBox under **PPP → Secrets**. Each secret has a name (the username), a password, a service, a profile and an enabled or disabled state. Every check below comes back to that list.

## Check 1: Has the customer expired?

The most common cause is an expired customer whose account has been removed from the MikroTik. When a PPPoE customer doesn't renew, the secret is taken off the router so they can't connect. Their router keeps dialling with the old username and password, and the MikroTik answers "invalid username or password" every time.

This is the error working as designed. The customer usually reports it as "my internet is down", not "I haven't paid", so check their status before touching anything else.

How to check:

- **In WinBox:** open **PPP → Secrets** and search for the customer's username. If it isn't there, the router has nothing to match against.
- **In Bitwave:** open the customer and look at their expiry date. When a PPPoE customer expires, Bitwave disconnects the session and removes their secret from the MikroTik. Once they pay by M-Pesa, the account is put back and their router connects on its next try.

If the customer has paid and the secret is still missing, that is a sync problem, not a customer problem. Check that the MikroTik is online in your dashboard before re-adding anything by hand.

## Check 2: Is there a spelling or capital-letter mistake?

PPPoE usernames and passwords are case-sensitive. `Wanjiru01` and `wanjiru01` are two different usernames to a MikroTik. One wrong capital letter, a zero typed as the letter O, or a space at the end is enough to get the error.

Compare the two sides character by character:

1. In WinBox, open the secret and copy the name and password exactly.
2. Log in to the customer's router (a Tenda F3, for example) and open its internet or WAN settings, where PPPoE is selected.
3. Re-type the username and password slowly. Don't paste from WhatsApp or SMS, which can carry hidden spaces.

Watch out for phones. If you type the credentials into the router's admin page from a phone, the keyboard often capitalises the first letter on its own. The router then sends `Wanjiru01` when the secret says `wanjiru01`.

A simple fix for the future: generate usernames and passwords in lower case, with no characters that look alike (0 and O, 1 and l). Bitwave generates the PPPoE credentials when you register a customer, so you copy them rather than invent them.

## Check 3: Did you add the account on both sides?

The credentials must exist in two places: as a secret on the MikroTik and in the PPPoE settings of the customer's router. If you added the secret on the MikroTik but never entered it on the customer's router, or the other way round, the login fails.

This happens most on installation day, and when a customer's router is replaced or factory reset. A reset Tenda comes back with no PPPoE settings, or someone re-enters an old password from memory.

It also happens when a customer is moved. If their house now connects through a different MikroTik, the secret has to be on the MikroTik their router actually reaches. A secret that sits on the old router does nothing for them.

Our [MikroTik PPPoE setup guide with a Tenda F3](/blog/mikrotik-pppoe-setup-tenda-f3) shows both sides of a fresh setup, with the ports and the exact fields to fill in.

## Check 4: Is the secret disabled or set up wrongly?

A secret can exist with the right name and password and still be refused. Open it in **PPP → Secrets** and check three things:

- **Disabled.** A disabled secret is shown greyed out with an X. The MikroTik will not accept a login for it. Enable it only if the customer should be online.
- **Service.** This should be `pppoe` or `any`. A secret set to another service, such as `pptp`, won't accept a PPPoE login.
- **Profile.** The profile sets the customer's speed and addresses. A profile that has been deleted or renamed can stop the account from working properly.

<!-- VERIFY: confirm the exact symptom when a secret points at a deleted profile on the RouterOS versions our resellers run (refused login vs connects with no speed limit), and whether Bitwave ever disables a secret instead of removing it, e.g. when a fair-usage limit is reached. -->

While you're in WinBox, open **Log** and watch it as the customer's router tries to connect. A failed attempt shows up with the username and the words "authentication failed". If the username in the log isn't the one you expected, the customer's router is sending something else, which points you back to check 2 or 3.

One more setting is worth knowing about. Under **PPP → PPPoE Servers**, the server lists which authentication methods it accepts (PAP, CHAP, MS-CHAP v1 and v2). Most customer routers agree on one automatically. If you have narrowed the list to a single method and an older router doesn't support it, that router's logins fail even with the right password.

## How do you stop this error coming back?

Most repeat cases come from accounts managed by hand. Someone renews a customer and forgets to re-enable the secret, or edits the password on the MikroTik and not on the house router.

A billing system that controls the secrets from the payment records removes most of that. With [Bitwave PPPoE billing](/pppoe-billing-system-kenya), the customer pays by M-Pesa, the account comes back on, and the secret is removed again at expiry without anyone opening WinBox. It costs KES 25 per active PPPoE user a month with a KES 500 minimum; see [the pricing details](/#pricing).

If you're still deciding how to sell your connections, read [PPPoE vs hotspot](/blog/pppoe-vs-hotspot) first.

## FAQ

**Why does my router say PPPoE invalid username or password when the password is correct?**

Usually because the account behind it is missing or switched off on the MikroTik. Check PPP → Secrets for the username. If the customer has expired, the secret has been removed. If it is there, check that it is enabled, its service is `pppoe` or `any`, and the case of every letter matches.

**Is a PPPoE password case-sensitive?**

Yes. MikroTik treats `Kamau` and `kamau` as different usernames and passwords. A phone keyboard that capitalises the first letter is a common cause of the error.

**What is the difference between "invalid username or password" and "no response from server"?**

"Invalid username or password" means the customer's router reached the MikroTik and the login was refused, so the account is the problem. "No response from server" means the router never reached the PPPoE server, so check cables, ports and the interface the PPPoE server is running on.

## Keep PPPoE accounts in step with payments

Most wrong-password calls come down to an account that doesn't match what the customer has paid. [Start your PPPoE billing on Bitwave](/signup) and let payments turn accounts on and off for you.
