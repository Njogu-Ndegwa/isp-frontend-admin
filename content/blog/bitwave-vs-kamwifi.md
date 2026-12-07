---
title: Bitwave vs KAMWIFI — Which MikroTik Billing System Costs Less?
description: Bitwave vs KAMWIFI compared: 3% with a KES 500 minimum against 15% then 5% of hotspot sales with no minimum. Who pays less, and when.
date: 2026-12-15
tags: kamwifi, kamwifi alternative, hotspot billing, mikrotik, mpesa, comparison
category: comparison
image: /blog-images/bitwave-vs-kamwifi/cover.webp
imageAlt: Young man in Kenya checking his smartphone outdoors, the kind of hotspot owner comparing what a billing system takes from each M-Pesa sale
published: true
---

<!-- cover: https://www.pexels.com/photo/selective-focus-photography-of-person-using-smartphone-2093596/ | Pexels License, free for commercial use, no attribution required (https://www.pexels.com/license/), checked 2026-12-03 | src 1600x1067 (Pexels CDN w=1600) -> 720x405. Stock photo, self-hosted; not Bitwave's network or customers, no competitor branding. -->

KAMWIFI and Bitwave Technologies both run hotspot billing on your MikroTik with M-Pesa. KAMWIFI takes 15% of your first KES 3,333 of hotspot sales each month and 5% after that, with no subscription. Bitwave takes 3% with a KES 500 minimum. Above about KES 3,333 a month, Bitwave costs less; below it, KAMWIFI does. [Try your own numbers on our pricing calculator](/#pricing).

We build Bitwave, so this comparison comes from one side. Every KAMWIFI fact below is from KAMWIFI's own website, checked on 3 December 2026, and where KAMWIFI is the better choice we say so. For the wider market, see our [comparison of Kenya's ISP billing systems](/blog/best-isp-billing-system-kenya-2026).

## How do Bitwave and KAMWIFI compare side by side?

Both are hosted billing for MikroTik routers, so neither needs a VPS or a RADIUS server of your own. The differences are in how the fee is worked out, who sets up the router and where the M-Pesa money lands.

| | Bitwave | KAMWIFI |
|---|---|---|
| Hotspot fee (as of December 2026) | 3% of hotspot revenue | 15% of the first KES 3,333.33 of monthly hotspot sales, 5% of every shilling above that |
| Monthly minimum | KES 500 | None; no sales, no fee |
| Subscription or setup fee | None | No fixed subscription; on-site installation priced separately |
| PPPoE (home internet) | KES 25 per active user per month | Supported; priced separately, rate not published |
| Who configures the router | The Bitwave team, free; or paste one setup command yourself | You follow a guided setup in the dashboard |
| MikroTik models | hAP lite, RB951, hEX and larger | hAP lite, hAP and hAP ac2, RB951 and RB750 series, RouterOS v6 and v7 |
| How the customer gets online | Package starts as soon as M-Pesa confirms | An access code appears on screen after payment; the router applies it |
| Where the money goes | Straight to your own paybill, till or bank, or collected by Bitwave and paid out | Collected by KAMWIFI's payment partner; withdraw to your M-Pesa phone or an approved bank |
| Own till or paybill needed? | No, but you can use yours | No |
| Cost at KES 30,000/month hotspot sales | KES 900 | KES 1,833 |

<!-- Source (15% on first KES 3,333.33, 5% above, "KES 0 fixed platform subscription", "No successful sales, no platform service fee", home-internet plans/SMS/payout transfer charges/on-site installation priced separately, KES 50 withdrawal minimum, bank transfer limited to KES 10,000, bank payouts need approval, calculator example 7.22% effective rate): https://kamwifi.co.ke/saas/pricing, checked 2026-12-03 -->
<!-- Source (supported routers "hAP lite, hAP / hAP ac2, RB951 series, RB750 series, RouterOS v6 and v7"; access code on screen; "Your MikroTik collects the update"; no VPS or RADIUS): https://kamwifi.co.ke/saas/mikrotik-hotspot-billing, checked 2026-12-03 -->
<!-- Source (no Business Till, PayBill or bank account needed; standard payouts to verified M-PESA wallet; guided router setup): https://kamwifi.co.ke/saas/faq, checked 2026-12-03 -->
<!-- VERIFY: KAMWIFI's site does not say whether an operator can connect their own till or paybill instead of its payment partner. The table states only what the site says. -->
<!-- VERIFY: KAMWIFI's PPPoE (home-internet) rate is "priced separately" and not published on https://kamwifi.co.ke/saas/pricing as of 2026-12-03. -->

## Which is cheaper, Bitwave or KAMWIFI?

Bitwave is cheaper once a hotspot sells more than about KES 3,333 a month, and the gap grows with sales. KAMWIFI is cheaper below that, because it has no minimum. A site selling nothing in a month pays KAMWIFI nothing.

The two fees work like this. KAMWIFI's 15% on the first KES 3,333.33 comes to KES 500, so every month above that line starts at KES 500 plus 5% of the rest. Bitwave charges 3% of everything, but never less than KES 500.

| Monthly hotspot sales | Bitwave | KAMWIFI |
|---|---|---|
| KES 3,000 | KES 500 (minimum) | KES 450 |
| KES 10,000 | KES 500 (minimum) | KES 833 |
| KES 30,000 | KES 900 | KES 1,833 |
| KES 60,000 | KES 1,800 | KES 3,333 |
| KES 100,000 | KES 3,000 | KES 5,333 |

Prices as of December 2026, platform fees only. <!-- Source: KAMWIFI figures computed from the 15% / 5% tiers at https://kamwifi.co.ke/saas/pricing, checked 2026-12-03; KAMWIFI's own calculator shows KES 1,083.33 (7.22%) at KES 15,000, which matches. --> Both platforms add transfer charges when they hold your money and pay it out. KAMWIFI shows its M-Pesa payout charge before you confirm each withdrawal. Bitwave has no payout fees when payments go straight to your own paybill, till or bank. <!-- VERIFY: confirm Bitwave's 3% applies unchanged in direct settlement mode ("Straight to my account"), as the table assumes. -->

A hotspot doing KES 30,000 a month keeps about KES 930 more each month on Bitwave, roughly KES 11,000 a year. A brand-new site still under KES 3,333 a month pays up to KES 500 less on KAMWIFI. Bitwave's pricing page says billing starts once you have customers. <!-- VERIFY: confirm whether Bitwave charges the KES 500 minimum in a month with zero hotspot sales. -->

## How does the customer get online on each system?

On both, the customer joins your WiFi, picks a package and approves an M-Pesa STK push on their own phone. The step after payment is where they differ.

KAMWIFI shows an access code on screen once the payment succeeds. The MikroTik then collects that code from KAMWIFI and applies the time, data and speed limits. <!-- Source: https://kamwifi.co.ke/saas/mikrotik-hotspot-billing, checked 2026-12-03 -->

On Bitwave, the package starts as soon as M-Pesa confirms, with no code to type. When it runs out, the router disconnects the customer and the login page is there for the next purchase. Cash customers can still use vouchers, which you generate in batches. See how the [hotspot billing system](/hotspot-billing-system-kenya) handles the full flow, including smart TVs paid for from a phone.

## Who sets up the MikroTik?

KAMWIFI is self-service. You create an account, follow the guided router setup in the dashboard and add your packages. On-site installation is available but priced separately. <!-- Source: https://kamwifi.co.ke/saas/faq and https://kamwifi.co.ke/saas/pricing, checked 2026-12-03 -->

Bitwave gives you both routes. You can paste one setup command into the MikroTik terminal yourself, as in our [10-minute MikroTik setup guide](/blog/mikrotik-hotspot-setup-10-minutes), or share access and let our team configure the hotspot, login page, packages and M-Pesa for free.

## Where is KAMWIFI the better fit?

- **Very small or seasonal sites.** No minimum means a hotspot that sells KES 2,000 in a quiet month pays KES 300, and a month with no sales costs nothing.
- **No till or paybill.** KAMWIFI pays out to your verified M-Pesa phone, with a KES 50 withdrawal minimum, so you can start without a business number. <!-- Source: https://kamwifi.co.ke/saas/pricing and https://kamwifi.co.ke/saas/faq, checked 2026-12-03 -->
- **Several locations sharing customers.** Its multi-hotspot roaming lets an eligible code move between your hotspots with the time and data left on it. <!-- Source: https://kamwifi.co.ke/, checked 2026-12-03 -->
- **Package flexibility.** Each package can count connected time or clock time, include a data cap, and you can sell paid access on wired LAN ports. <!-- Source: https://kamwifi.co.ke/saas/faq and https://kamwifi.co.ke/, checked 2026-12-03 -->

## Where is Bitwave the better fit?

- **Hotspots selling more than about KES 3,333 a month.** At KES 30,000 a month you pay KES 900 instead of KES 1,833.
- **PPPoE customers.** KES 25 per active user is published, so 50 home customers cost KES 1,250. See [PPPoE billing on Bitwave](/pppoe-billing-system-kenya).
- **Money in your own account.** Payments can land straight in your paybill, till or bank the moment customers pay, with no payout fees.
- **Hands-off setup.** Our team configures the router free if you'd rather not touch the terminal.
- **Running the network, not just the sales.** Router uptime and health, live usage per customer, outage compensation, static-IP clients and SMS receipts sit on one dashboard.

## Should I choose Bitwave or KAMWIFI?

Choose KAMWIFI if:

- your hotspot sells less than about KES 3,333 a month, or some months sell nothing;
- you don't have a till or paybill and want payouts to your M-Pesa phone;
- you want codes that roam between your own hotspots.

Choose Bitwave if:

- your hotspot sells more than about KES 3,333 a month;
- you also sell PPPoE home internet and want a published per-user price;
- you want payments in your own account, or the router configured for you.

[Create a free Bitwave account](/signup) and compare the dashboards side by side. Weighing others too? Read [Bitwave vs Pawa](/blog/bitwave-vs-pawa) and [Bitwave vs Netily](/blog/bitwave-vs-netily).

## FAQ

**How much does KAMWIFI charge?**

As of December 2026, KAMWIFI charges 15% of your first KES 3,333.33 of hotspot sales each month and 5% of everything above that, with no fixed subscription. Home-internet plans, SMS, payout transfer charges and on-site installation are priced separately.

**Is Bitwave cheaper than KAMWIFI?**

Above about KES 3,333 a month in hotspot sales, yes. At KES 30,000 a month Bitwave charges KES 900 and KAMWIFI about KES 1,833. Below KES 3,333 a month KAMWIFI costs less, because it has no KES 500 minimum.

**Can I move my hotspot from KAMWIFI to Bitwave?**

Yes. Your MikroTik stays the same. Bitwave provisions it with one setup command, or our team configures it for free, and you recreate your packages in the dashboard. Call or WhatsApp 0795 635 364 to plan the move so your customers aren't left offline.

## Try Bitwave on your own router

[Sign up free](/signup) or [open the live demo](/demo) to see the dashboard first. To talk it through, call or WhatsApp 0795 635 364.
