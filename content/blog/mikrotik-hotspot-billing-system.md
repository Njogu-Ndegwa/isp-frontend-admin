---
title: MikroTik Hotspot Billing System — How It Works and How to Choose
description: A MikroTik hotspot billing system sells WiFi packages by M-Pesa and switches customers on and off for you. How it works, setup, cost and what to check.
date: 2026-12-08
tags: mikrotik hotspot billing system, mikrotik hotspot billing mpesa, hotspot billing, mikrotik, mpesa, routeros
category: mikrotik
image: /blog-images/mikrotik-hotspot-billing-system/cover.webp
imageAlt: Routers page of the Bitwave demo dashboard listing three sample MikroTik routers with their payment types and online status
published: true
---

<!-- cover: Bitwave live demo, https://bitwavetechnologies.com/routers in Demo Mode (sample data only, no customer data), screenshot captured 2026-12-03 | Bitwave's own UI, no third-party licence | src 2880x1620 (1440x810 viewport at 2x), crop 2320x1305 -> 720x405. The IP addresses and router names shown are the demo's sample data. -->

A MikroTik hotspot billing system is software that sells internet packages on your MikroTik router. A customer joins your WiFi, picks a package on the login page, pays with M-Pesa, and the router lets them online. When the package expires, the router cuts them off. You set the prices; the system collects the money and does the switching.

Without one, you sell vouchers by hand, read M-Pesa messages and type codes into WinBox. With one, the router runs your business while you're away. Bitwave Technologies is a [hotspot billing system](/hotspot-billing-system-kenya) built for Kenyan MikroTik operators: [you can sign up free and connect a router today](/signup). This guide explains what such a system does, how it connects to the router, which MikroTik models work, what it costs, and what to check before you choose any of them.

*This post draws on our TikToks on [provisioning a MikroTik in minutes](https://www.tiktok.com/@bitwavetechnologies/video/7619641097001848085) and [testing a billing demo before you buy](https://www.tiktok.com/@bitwavetechnologies/video/7618939199814716692).*

## What does a MikroTik hotspot billing system do?

It does four jobs RouterOS can't do alone: it shows customers your packages, takes their payment, tells the router to let them on, and tells it to cut them off when time runs out. RouterOS has a hotspot built in, but it has no idea who paid.

A complete system adds the business side around the router:

- **A captive portal.** The login page customers see when they join your WiFi, with your business name, colours and packages.
- **Packages.** Hourly, daily, weekly or monthly plans, each with a price and a speed, plus free-trial plans and plans that cover more than one device.
- **Payments.** M-Pesa STK push from the login page, and vouchers for customers who pay cash.
- **Automatic access control.** The customer goes online when payment confirms and offline when the package ends, with nobody touching the router.
- **Records.** Who paid, how much, which package sells best, and who is online right now.

The last point is the one people underrate. A billing system should tell you, from your phone, whether your router is up and what you earned today.

## How does Bitwave connect to your MikroTik?

Bitwave connects through a provisioning command. You generate a setup code in your Bitwave account, paste one command into the MikroTik terminal, and the router downloads its full configuration: hotspot, captive portal, packages and M-Pesa payment flow. The whole setup, reset included, takes under 10 minutes.

As Dennis puts it in the video, setting up your MikroTik shouldn't take hours or dozens of commands. You type one command into the router, it connects to the billing system, and hotspot and PPPoE are set up for you. Our [MikroTik hotspot setup guide](/blog/mikrotik-hotspot-setup-10-minutes) walks through it in WinBox, screen by screen.

Once the router is connected, four things run on their own:

1. **Provisioning.** The router gets its hotspot, login page and packages from your account. Change a price in the dashboard and the login page shows it.
2. **Captive portal.** Customers land on your branded page. In Portal Configuration you choose the colour theme, header layout and welcome message.
3. **M-Pesa STK push.** The customer taps a package, approves the M-Pesa prompt on their own phone, and the package starts as soon as M-Pesa confirms. No voucher to type and no one calling you to say they paid.
4. **Auto-disconnect on expiry.** When the time is up, the router disconnects the customer, and the login page is waiting when they want another package.

The router also keeps a management connection to Bitwave, which is how the dashboard shows router uptime, CPU and memory, who is online and their usage.

## How does MikroTik hotspot billing with M-Pesa work?

The customer pays by M-Pesa STK push straight from your login page, and the payment confirmation is what switches their internet on. On Bitwave it takes four steps: connect to the WiFi, choose a package (say KES 10 for an hour), approve the M-Pesa prompt, and browse.

You choose where the money goes, in Settings → Payment Methods:

- **Payouts.** Customers pay through Bitwave, and your earnings are paid out to your M-Pesa paybill, Buy Goods till or bank account, directly or on your payout schedule.
- **M-Pesa Direct.** Connect your own M-Pesa API keys and business shortcode, and the STK push runs on your own paybill.

A few situations come up in every real hotspot, so check that your system handles them. A customer pays with the wrong account number or from someone else's phone. A smart TV has no browser to show a login page. Your internet line goes down for an evening and customers lose paid time. On Bitwave, wrong-account payments wait on an Unmatched Payments screen for you to assign. A TV is registered by its MAC address and paid for from a phone. Outage compensation adds lost time back to the customers who were affected. Our [M-Pesa WiFi billing](/mpesa-wifi-billing-kenya) page goes through the payment side in more detail.

## Which MikroTik routers work with a hotspot billing system?

Any MikroTik running RouterOS can run hotspot billing. Bitwave works with everything from a hAP lite or RB951 up to a hEX and larger routers. The real question is how many people each router can carry at your busiest hour.

| Router | Busiest one on Bitwave (people online at once) | Good for |
|---|---|---|
| hAP lite | 28 on RouterOS 6, 7 on RouterOS 7 | A first hotspot, a small plot |
| RB951 | 56 | A plot, a row of shops, a hostel |
| RB5009 | 78 (the highest peak of any router on Bitwave) | Busy sites and multi-AP networks |

These are the busiest router of each model over 30 days, not hard limits. We explain them in [how many users a MikroTik router can handle](/blog/how-many-users-mikrotik-router). <!-- VERIFY: figures are from the router-capacity post (Oct 2026 data). Re-pull if this post is updated later. -->

Two RouterOS 7 details catch people out:

- **The hotspot package.** On RouterOS 7.20 and newer, small models like the hAP lite ship the hotspot as a separate package. Install it once for your exact RouterOS version, then run the setup command.
- **Device mode.** If the terminal says "not allowed by device-mode" or "hotspot feature unavailable", follow the RouterOS 7 steps on the setup page first, then paste the command again.

One account can run several routers, so a second building is a new router on the same dashboard, not a second system.

## How do you set up MikroTik hotspot billing?

Setup on Bitwave takes four steps in your account, and most operators are selling packages the same day, usually within two hours. You need a MikroTik with internet plugged into port 1, a laptop with WinBox, and an M-Pesa paybill, till or bank account for your earnings.

1. **Add your first router.** Reset the MikroTik, open New Terminal in WinBox, and paste the command from your setup code. Codes work for 24 hours, so generate a fresh one if yours has expired.
2. **Create your first plan.** Set the name, price, duration and speed. You can add more plans later.
3. **Set up payments.** Enter the paybill, till or bank account your earnings should go to.
4. **Complete your profile.** Add a support phone number so your customers can reach you when they need help.

If you'd rather not touch the terminal at all, share access to the router and the Bitwave team configures it for you, free. Then connect a phone to your WiFi and buy the cheapest package yourself. That one test proves the whole chain: login page, M-Pesa prompt, activation and, an hour later, disconnection.

## How much does a MikroTik hotspot billing system cost?

Bitwave charges 3% of the hotspot revenue that goes through it, with a KES 500 monthly minimum. There is no setup fee, and installation and MikroTik configuration are free. PPPoE customers on the same account cost KES 25 per active user a month.

| Monthly hotspot sales | Bitwave fee |
|---|---|
| KES 10,000 | KES 500 (the minimum) |
| KES 30,000 | KES 900 |
| KES 60,000 | KES 1,800 |

Other systems price differently: a flat monthly plan, a percentage that falls as you sell more, or a per-router fee. Compare them at your own revenue, not at the headline number. [Our pricing calculator](/#pricing) does the Bitwave side in seconds.

## How do you choose a MikroTik hotspot billing system?

Choose the one whose total monthly cost at your revenue is lowest and that passes a real test on your own router. Features lists look alike; demos and test purchases don't. Here's a short checklist that works for any vendor, including us.

1. **Test the demo first.** Dennis's advice: before buying an ISP billing system, test the demo. Check how fast you can find today's revenue, who is online and which router is down. Our [ISP billing system demo checklist](/blog/isp-billing-system-demo) lists the seven screens to try.
2. **Work out the total cost at your revenue.** Add the percentage or plan price, the monthly minimum, any setup or onboarding fee, and payout charges.
3. **Ask where the M-Pesa money lands.** In your own paybill or till, or held by the vendor and paid out later? Both work; know which you're getting.
4. **Check your router is supported.** Especially if you own a hAP lite: ask which models the system runs on before you pay.
5. **Ask what happens at expiry and during outages.** Customers should drop off automatically, and get lost time back when your line fails.
6. **Ask who sets up the router.** Self-install, assisted, or done for you, and what each costs.
7. **Think one step ahead.** If you might add PPPoE home customers later, check they can sit on the same account.

Comparing specific vendors? We've written side-by-side posts on [Netily](/blog/bitwave-vs-netily), [Jasiyo](/blog/bitwave-vs-jasiyo) and [Pawa](/blog/bitwave-vs-pawa), with each competitor's facts taken from its own website.

## FAQ

**Do I need a server to run MikroTik hotspot billing?**

No. A hosted system like Bitwave runs the billing for you. You need a MikroTik router, an internet line and an M-Pesa paybill, till or bank account for your earnings. There is no VPS or RADIUS server to rent or maintain.

**Can customers pay for MikroTik hotspot WiFi with M-Pesa directly?**

Yes. On Bitwave the customer picks a package on the login page, approves the M-Pesa STK push on their phone and goes online as soon as the payment confirms. Vouchers are there if you also sell for cash.

**Does a MikroTik hAP lite work for hotspot billing?**

Yes. Bitwave supports the hAP lite, and the busiest one on our system carried 28 people at once on RouterOS 6. On RouterOS 7.20 and newer, install the hotspot package once before running the setup command.

## Start selling WiFi on your MikroTik

[Create a free Bitwave account](/signup), paste the setup command into your router, and make your first test purchase today. If you get stuck, call or WhatsApp 0795 635 364 and we'll set it up with you.
