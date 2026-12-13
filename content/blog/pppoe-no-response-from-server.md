---
title: PPPoE No Response From Server? 3 Causes and How to Fix Them
description: PPPoE no response from server means the customer's router can't reach your MikroTik's PPPoE server. Check the cable, the server, and the VLAN.
date: 2027-01-12
tags: pppoe, no response from server, mikrotik, pppoe server, vlan, tenda
category: pppoe
image: /blog-images/pppoe-no-response-from-server/cover.webp
imageAlt: Blue ethernet cables plugged into a network switch, the cabling to check first when a router shows PPPoE no response from server
published: true
---

<!-- cover: https://www.pexels.com/photo/ethernet-cable-connected-to-system-4818711/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 1600x1067 -> 720x405. Stock photo, self-hosted; not a Bitwave customer's network. -->

A PPPoE "no response from server" error means the customer's router is calling out for a PPPoE server and nothing is answering. The router can't reach the MikroTik's PPPoE service at all. It never got as far as checking a username or password. In our experience it comes down to one of three things: the cabling between the two, a PPPoE server that isn't running, or the customer arriving on a different VLAN from the one the server listens on.

Work through them in that order. The cable takes a minute to check, the PPPoE server two minutes in WinBox, and the VLAN only matters if your network uses them.

*This guide follows our [TikTok PPPoE clinic on the no response from server error](https://www.tiktok.com/@bitwavetechnologies/video/7677964225175670024).*

If you sell home internet with [Bitwave's PPPoE billing system](/pppoe-billing-system-kenya), the Bitwave team sets up the PPPoE server on your MikroTik when you join, so most of this is already right on day one. You can [get your MikroTik set up for PPPoE billing](/signup) without writing RouterOS commands yourself.

## What does PPPoE "no response from server" mean?

It means the customer's router sent out its search for a PPPoE server and got no reply. PPPoE starts with the client asking "is there a server out there?" over the cable. If no MikroTik answers, the router gives up with "no response from server", "PPPoE server not found" or similar wording, depending on the brand.

Compare that with a [PPPoE invalid username or password error](/blog/pppoe-invalid-username-password). That one means the server did answer and refused the login, so the cable and server are fine and the account is the problem. With "no response", don't touch the account. The username and password haven't been checked yet. Look at the path between the two routers.

## Cause 1: Is the cabling between the MikroTik and the router OK?

Check the physical link first. If the MikroTik and the customer's router can't talk at all, PPPoE has nothing to travel over. A loose connector, a cable chewed through on a roof, or the cable plugged into the wrong port on either end will all give "no response from server".

What to check:

- **Link lights.** The port on the MikroTik and the WAN port on the customer's router should both be lit. No light at one end means the cable, the connector or the port.
- **The right port on the customer's router.** The cable from your network must go into the WAN or Internet port, not a LAN port. On a Tenda F3 that is the port set apart from the others.
- **The right port on the MikroTik.** In WinBox, open **Interfaces** and find the port the customer comes in on. It should show as running (the R flag). If you can see traffic counters moving on that port when the customer's router restarts, the cable is passing data.
- **Everything in between.** Most customers aren't cabled straight to the MikroTik. Their connection runs through a switch, a media converter, an ONU, or a wireless link. Any of those losing power or link breaks the path. If several customers on the same switch or link all show the error at once, start there.

Our [MikroTik PPPoE setup guide with a Tenda F3](/blog/mikrotik-pppoe-setup-tenda-f3) shows which port goes where in a clean setup.

## Cause 2: Is the PPPoE server running on the MikroTik?

If the cabling is fine, check that the PPPoE server is actually running, on the right interface. You may have set it up correctly at installation, but a restart, a reset or a configuration change can leave it disabled or pointed at the wrong port. When that happens, every customer behind it gets "no response from server" at the same time.

In WinBox, open **PPP** and go to the **PPPoE Servers** tab. For each server, check:

1. **It is enabled.** A disabled server is greyed out. Enable it.
2. **The Interface is the one customers arrive on.** If the customer is on ether2, the server must be on ether2, or, if ether2 is in a bridge, on that bridge.
3. **It is not on a bridge port.** If ether2 has been added to a bridge, a PPPoE server set on ether2 directly will stop answering. The server must be on the bridge itself. This one catches people out after someone "tidies up" the ports into a bridge.

A quick sign that the server is the problem: no PPPoE customer on that router is connected. Open the **Active Connections** tab in the PPP window. If it is empty when customers are normally online, it's the server, not their cables.

<!-- VERIFY: confirm on a Bitwave-provisioned router that the PPPoE server sits on the bridge-pppoe bridge (the default name in our provisioning code) and that a reboot never leaves it disabled. -->

## Cause 3: Is the customer coming in on a different VLAN?

If you use VLANs, the customer's traffic has to arrive on the same VLAN the PPPoE server is listening on. If the switch, OLT or wireless link puts the customer on VLAN 20 while the PPPoE server is on the untagged port, or on VLAN 30, the router's search never reaches the server. The result is "no response from server", even though the cable is perfect.

This is common in networks that grew over time. A new block of houses is added on its own VLAN, the switch is configured, and nobody adds a PPPoE server for that VLAN on the MikroTik.

How to check:

- In WinBox, open **Interfaces → VLAN** and see which VLAN interfaces exist and which port or bridge they sit on.
- Find out which VLAN the customer's port on your switch, OLT or wireless link is set to. That is often a setting on the device in between, not on the MikroTik.
- Make sure there is a PPPoE server on that VLAN interface (or on a bridge that includes it). One PPPoE server per VLAN is normal.

If your network doesn't use VLANs at all, skip this check. But do look at any managed switch or wireless link in the path. A second-hand device can still carry an old VLAN setting from a previous owner.

## Is it something on the customer's router?

Rarely, but check two settings on the customer's router if the three causes above are clear. Most routers have optional **Service Name** and **AC Name** fields under the PPPoE settings. Leave both empty. If they're filled in with a name your MikroTik doesn't use, the router can ignore your server's reply and report no response.

Also make sure the router is actually set to PPPoE and not to dynamic IP or static IP. A router reset to factory settings goes back to dynamic IP and stops dialling PPPoE altogether.

## FAQ

**What causes PPPoE no response from server?**

The customer's router can't reach a PPPoE server. The usual causes are a cable or port problem between the router and the MikroTik, a PPPoE server that is disabled or set on the wrong interface, and the customer arriving on a different VLAN from the one the server listens on.

**Is "no response from server" a wrong password problem?**

No. With "no response from server" the password hasn't been checked yet, because the router never reached the server. If the router says "invalid username or password", the server was reached and refused the login, so check the account instead.

**Why did all my PPPoE customers get no response from server at once?**

When every customer on one MikroTik fails together, the PPPoE server is usually the cause, not the customers' cables. Check the PPPoE Servers tab in WinBox: the server may be disabled, or its interface may have changed after a reset or a port was moved into a bridge.

## Spend your time on customers, not configs

Once the PPPoE server and cabling are right, the day-to-day work is accounts and payments. [Run your PPPoE customers on Bitwave](/signup) and they pay by M-Pesa, get reconnected straight away, and go off at expiry without you opening WinBox. See [what it costs](/#pricing) for your number of customers.
