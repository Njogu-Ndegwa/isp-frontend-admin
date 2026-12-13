---
title: Bitwave vs Mobilink — Which WiFi Billing System Fits Your Network?
description: Bitwave vs Mobilink billing system compared: 3% with a KES 500 minimum against plans from KES 1,500 a month. Costs, MikroTik setup and M-Pesa.
date: 2027-01-08
tags: mobilink, mobilink billing system, mobilink alternative, wifi billing, mikrotik, comparison
category: comparison
image: /blog-images/bitwave-vs-mobilink/cover.webp
imageAlt: Smiling businesswoman at a desk with a laptop and a phone on a stand, the kind of owner choosing a WiFi billing system for her network
published: true
---

<!-- cover: https://www.pexels.com/photo/femme-au-bureau-20209020/ | Pexels License, free for commercial use, no attribution required (https://www.pexels.com/license/), checked 2026-12-03 | src 1600x1068 (Pexels CDN w=1600) -> 720x405. Stock photo, self-hosted; not Bitwave's network or customers, no competitor branding. -->

The Mobilink billing system (mobilink.co.ke) sells WiFi and PPPoE billing on monthly plans from KES 1,500, sized by how many MikroTik routers and users you have. Bitwave Technologies charges 3% of hotspot revenue or KES 25 per PPPoE user, with a KES 500 minimum. Small and mid-sized hotspots usually pay less on Bitwave; [check your own figure on the pricing calculator](/#pricing).

We build Bitwave, so this comparison comes from one side. Every Mobilink fact below is from Mobilink's own website, checked on 3 December 2026, and where Mobilink is stronger we say so. This post is about the WiFi billing system at mobilink.co.ke. For the wider market, see our [comparison of Kenya's ISP billing systems](/blog/best-isp-billing-system-kenya-2026).

## How do Bitwave and Mobilink compare side by side?

Both bill hotspot and PPPoE customers on MikroTik routers with M-Pesa STK push. Mobilink prices by plan; Bitwave prices by what you sell.

| | Bitwave | Mobilink |
|---|---|---|
| Pricing (as of December 2026) | 3% of hotspot revenue, or KES 25 per active PPPoE user per month | Starter KES 1,500, Silver KES 2,500, ISP KES 3,500 a month |
| Extra charge listed | None | "Monthly platform charge: 3% of your previous month's income", payable before the 5th |
| Monthly minimum | KES 500 | KES 1,500 (Starter) |
| Routers and users | Multiple routers, no user cap | Starter: 2 routers, 2,000 users. Silver: 5 and 5,000. ISP: unlimited |
| PPPoE | Included at KES 25 per active user | Silver plan and above |
| Router setup | Paste one setup command, or the Bitwave team configures it free | Name a site and paste two RouterOS commands |
| MikroTik models listed | hAP lite, RB951, hEX and larger | MikroTik; specific models not listed |
| M-Pesa | STK push from the login page; money to your paybill, till or bank, or collected by Bitwave | Till and Paybill STK, bank-linked Paybill, offline Paybill matching, KopoKopo |
| Other payment methods | M-Pesa | MTN MoMo, Airtel Money, PawaPay, ioTec, Paystack, Flutterwave, PayPal, Razorpay |
| Fibre | Works at the MikroTik behind your fibre link | SmartOLT, ZTE C320 OLT and GenieACS CPE management |

<!-- Source (Starter KES 1,500 up to 2 MikroTik routers and 2,000 users, hotspot + voucher management, M-Pesa integration; Silver KES 2,500 up to 5 routers and 5,000 users, PPPoE & Hotspot; ISP KES 3,500 unlimited routers and users, SmartOLT & fiber OLT; "Monthly platform charge: 3% of your previous month's income, payable before the 5th of each month"; self-install "paste two RouterOS commands"; payment gateway list; SmartOLT, ZTE C320, GenieACS): https://mobilink.co.ke/, checked 2026-12-03. Mobilink has no separate pricing or FAQ page; the homepage's own FAQ structured data says plans "start at KES 1,500/month". -->
<!-- VERIFY: Mobilink's site does not say whether the 3% monthly platform charge is added to the plan price or replaces it. Cost rows below show both readings. -->
<!-- VERIFY: Mobilink's site lists no specific MikroTik models or RouterOS versions. -->
<!-- VERIFY: Mobilink's site does not say whether M-Pesa payments settle to the operator's own till/paybill or to Mobilink first. -->

## Which is cheaper, Bitwave or Mobilink?

For a hotspot taking under about KES 50,000 a month, Bitwave is cheaper on any reading of Mobilink's pricing. Above that it depends on one line on Mobilink's site: a monthly platform charge of 3% of the previous month's income. The site doesn't say whether that 3% is added to the plan price.

| Monthly hotspot revenue | Bitwave | Mobilink Starter, plan only | Mobilink Starter, plan + 3% |
|---|---|---|---|
| KES 10,000 | KES 500 | KES 1,500 | KES 1,800 |
| KES 30,000 | KES 900 | KES 1,500 | KES 2,400 |
| KES 50,000 | KES 1,500 | KES 1,500 | KES 3,000 |
| KES 100,000 | KES 3,000 | KES 1,500 | KES 4,500 |

Prices as of December 2026. <!-- Source: Mobilink plan price and 3% charge from https://mobilink.co.ke/, checked 2026-12-03; columns computed. -->

If the 3% is extra, Bitwave costs less at every level. If the plan price is all you pay, Mobilink's KES 1,500 Starter plan matches Bitwave at KES 50,000 a month and costs less above it, as long as you stay within two routers and 2,000 users. Ask Mobilink which reading is right before you compare. You can test your own numbers on our [pricing page](/pricing).

PPPoE is simpler to compare. Mobilink lists PPPoE from the Silver plan at KES 2,500 a month. Fifty PPPoE customers on Bitwave cost KES 1,250, and Bitwave reaches KES 2,500 only at 100 active customers.

## How does MikroTik setup work on each?

Both are quick and need no RouterOS skills. On Mobilink you name a site in the dashboard and paste two RouterOS commands. The router builds a tunnel to Mobilink and configures hotspot billing itself. <!-- Source: https://mobilink.co.ke/ ("How self-install works" and FAQ structured data: WireGuard tunnel scripts, RADIUS), checked 2026-12-03 -->

On Bitwave you generate a setup code and paste one command into the MikroTik terminal. The router downloads its hotspot, login page and M-Pesa setup in about two minutes, as shown in our [MikroTik hotspot setup guide](/blog/mikrotik-hotspot-setup-10-minutes). If you'd rather not touch the router, share access and the Bitwave team configures it free.

## Where is Mobilink the better fit?

- **Operators outside Kenya.** Mobilink lists MTN MoMo, Airtel Money, PawaPay and ioTec for markets across East, West and Central Africa, plus card gateways. <!-- Source: https://mobilink.co.ke/, checked 2026-12-03 -->
- **Fibre ISPs.** SmartOLT, ZTE C320 OLT and GenieACS CPE management sit in the same dashboard as billing.
- **Remote router access.** Every account includes free Winbox, WebFig and API access to your MikroTik over VPN.
- **Messaging channels.** Alerts go by SMS, WhatsApp, Telegram and email, and customers can renew from a link sent by SMS or WhatsApp. <!-- Source: https://mobilink.co.ke/, checked 2026-12-03 -->
- **Large hotspots on a flat fee.** If the plan price is the whole bill, a busy site on two routers pays a fixed KES 1,500.

## Where is Bitwave the better fit?

- **Small and growing hotspots.** You pay KES 500 a month until 3% of your sales passes that, and nothing up front.
- **PPPoE on a small network.** KES 25 per active user, with no plan upgrade needed. See [PPPoE billing on Bitwave](/pppoe-billing-system-kenya).
- **More routers without changing plan.** A third or sixth router is just another router on the same account.
- **Money in your own account.** Payments can land straight in your own paybill, till or bank, with no payout fees when they do.
- **Everything for a Kenyan hotspot.** M-Pesa on the login page, vouchers for cash, smart TVs paid for from a phone, outage compensation and router health on one [WiFi billing system](/wifi-billing-system-kenya).

## Should I choose Bitwave or Mobilink?

Choose Mobilink if:

- you collect payments outside Kenya or by card;
- you run fibre with SmartOLT or ZTE OLTs;
- you want remote Winbox access and WhatsApp or Telegram alerts built in.

Choose Bitwave if:

- your hotspot takes less than about KES 50,000 a month;
- you have PPPoE customers but not yet 100 of them;
- you want to add routers without moving plans, or want the router configured for you.

[Create a free Bitwave account](/signup) and see how your own numbers look. Comparing more? Read [Bitwave vs KAMWIFI](/blog/bitwave-vs-kamwifi) and [Bitwave vs Pawa](/blog/bitwave-vs-pawa).

## FAQ

**How much does the Mobilink billing system cost?**

As of December 2026, Mobilink's plans are Starter KES 1,500, Silver KES 2,500 and ISP KES 3,500 a month. Its site also lists a monthly platform charge of 3% of the previous month's income, payable before the 5th. Ask Mobilink whether that is on top of the plan.

**Does Mobilink support PPPoE?**

Mobilink lists PPPoE on the Silver plan (KES 2,500 a month, up to 5 MikroTik routers). The ISP plan presumably includes it too, but its listing doesn't say, so ask Mobilink. The Starter plan lists hotspot and voucher management.

**Can I move from Mobilink to Bitwave?**

Yes. Your MikroTik stays the same; you provision it for Bitwave with one setup command or our team does it for free, and you recreate your packages. Call or WhatsApp 0795 635 364 to plan the move so customers aren't left offline.

## Try Bitwave on your own router

[Sign up free](/signup) or [open the live demo](/demo) first. To talk to someone, call or WhatsApp 0795 635 364.
