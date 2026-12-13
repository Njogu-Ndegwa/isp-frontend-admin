---
title: How Long Will a Battery Run a WiFi Hotspot? Work It Out in 3 Steps
description: How long will a battery run a WiFi hotspot? Usable watt-hours ÷ watts. A 1 kWh battery runs a 100 W hotspot about 8 hours. Worked table for Kenya.
date: 2026-12-22
tags: backup power, battery, hotspot, power outage, solar backup, wifi hotspot kenya, ups
category: hotspot
image: /blog-images/hotspot-battery-backup-hours/cover.webp
imageAlt: Inverter and a bank of backup batteries wired on a wall, the kind of battery backup that keeps a WiFi hotspot running when the power goes off
published: true
---

<!-- cover: https://www.pexels.com/photo/high-efficiency-residential-power-inverter-setup-37929911/ (Magda Ehlers) | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 4790x6881 (downloaded at 1600x2298), 16:9 band at focus 0.45, output 720x405. Stock photo, self-hosted; not a Bitwave site or a customer's installation. -->

How long will a battery run a WiFi hotspot? Take the battery's usable watt-hours and divide by the watts your equipment uses. A small hotspot uses about 100 W. A 1 kWh battery gives you about 800 Wh you can actually use, so 800 ÷ 100 = 8 hours. That's how long the hotspot keeps selling after the power goes off.

Getting that number right before you buy decides whether your backup power in Kenya lasts through a KPLC blackout or dies at 9 PM with customers still online. Below is Dennis's calculation from two of our TikToks, a worked table you can read your own setup from, and the reply he gave someone running 36 xPON routers off one 1 kWh battery.

*This guide follows our TikToks on [how many hours your hotspot will run on battery](https://www.tiktok.com/@bitwavetechnologies/video/7704328485954735368) and [36 xPON routers vs a 1 kWh battery](https://www.tiktok.com/@bitwavetechnologies/video/7706062347449814290).*

A hotspot on battery is only useful if people can still pay. With [Bitwave's hotspot billing system](/hotspot-billing-system-kenya), customers pay by M-Pesa on your login page and are connected automatically, whether the site is on mains or on battery. You can [set it up on your MikroTik for free](/signup).

## How do you calculate how long a battery will run a hotspot?

Add up the watts of everything that stays on, work out how many watt-hours your battery can actually give, then divide. Usable watt-hours ÷ total watts = hours of runtime. For a 100 W hotspot on a 1 kWh battery that's 800 Wh ÷ 100 W = 8 hours.

**Step 1: Add up the watts.** List every device that has to stay on for customers to get internet: the router, the access points, any switch, and the device your internet comes in on. Dennis puts a small hotspot at about 100 W.

**Step 2: Work out the usable energy.** A battery's label tells you its full capacity. A 1 kWh battery holds 1,000 Wh. You don't use all of it; plan on about 80%. That leaves 800 Wh.

**Step 3: Divide.** 800 Wh ÷ 100 W = 8 hours.

Use the watts the equipment really draws, not the number printed on the adapter. The adapter label is the upper limit of what it can supply, not what the device uses every hour.

## How many hours will your hotspot run? A worked table

The table below uses the same arithmetic for different loads and battery sizes, all at 80% usable. Find the row closest to your hotspot's total watts and read across. The 100 W row on a 1 kWh battery is Dennis's example; the rest is the same division.

| Total load | 0.5 kWh battery (400 Wh usable) | 1 kWh battery (800 Wh usable) | 2 kWh battery (1,600 Wh usable) |
|---|---|---|---|
| 25 W | 16 hours | 32 hours | 64 hours |
| 50 W | 8 hours | 16 hours | 32 hours |
| 100 W | 4 hours | 8 hours | 16 hours |
| 200 W | 2 hours | 4 hours | 8 hours |
| 360 W | about 1.1 hours | about 2.2 hours | about 4.4 hours |

Treat these as best-case numbers. Batteries hold less as they age, and if your battery feeds an inverter, the inverter uses some of the energy too. If the table says you'll just make it through the night, buy the next size up.

<!-- VERIFY: the 80% usable figure is Dennis's rule of thumb from the video. The table does not subtract inverter losses or ageing, on purpose; it says so in the paragraph above. -->

## How many watts does hotspot equipment use?

Small MikroTik routers use very little. MikroTik lists the hAP lite at 3.5 W at most and the RB951Ui-2HnD at 7 W without anything plugged into its PoE output. Access points, a switch and the internet router add to that. Dennis puts a whole small hotspot at about 100 W.

Typical figures to start your list, checked against the manufacturer where we could:

| Device | Typical power | Source |
|---|---|---|
| MikroTik hAP lite (RB941-2nD) | up to 3.5 W | MikroTik spec page |
| MikroTik RB951Ui-2HnD | up to 7 W (24 W with PoE out loaded) | MikroTik spec page |
| xPON router (ONU) | about 10 W | Dennis's figure in the reply video |
| Small hotspot, all equipment together | about 100 W | Dennis's figure |

<!-- Typical wattages checked 2026-12-03: https://mikrotik.com/product/RB941-2nD (max power consumption 3.5 W); https://mikrotik.com/product/RB951Ui-2HnD (max power consumption 24 W, 7 W without attachments). -->
<!-- VERIFY: 10 W per xPON router is the figure used in the 36-xPON reply video; ONU draw varies by model, so check the label or measure. Tenda F3 and other access points are left out because we could not confirm their draw on a Tenda spec page. -->

The best number is the one you measure. A cheap plug-in power meter between the socket and your equipment shows what the whole site really draws, which is usually less than the adapter labels add up to.

## How long will 36 xPON routers run on a 1 kWh battery?

About 2 hours. Thirty-six xPON routers at about 10 W each is 360 W. A 1 kWh battery gives about 800 Wh usable, and 800 ÷ 360 is roughly 2.2 hours. To run them all night, around 8 hours, you need about 4 to 5 kWh of battery.

The arithmetic for the whole night: 360 W × 8 hours = 2,880 Wh. At 80% usable, that's 2,880 ÷ 0.8 = 3,600 Wh, or 3.6 kWh as the bare minimum. Dennis's 4 to 5 kWh gives you headroom above that minimum.

But check where those routers are first. If the 36 xPON routers sit in your customers' homes, they run on the customers' electricity, not on your battery. Your battery only has to power the equipment at your own site. That changes the answer from 4 to 5 kWh to whatever your site equipment needs, which may be a fraction of it.

## What should be on backup power at a hotspot site?

Everything between the internet and the customer: the fibre ONT or 4G/5G router your internet comes in on, the MikroTik, any switch or PoE injector, and every access point. If one of them goes off, customers still see your WiFi name but get no internet, and many won't come back.

Then test it. During a quiet hour, switch off the mains, connect a phone to the hotspot, buy a package and browse. If something goes dark, you've found the device that isn't on the battery. Our post on [common hotspot business mistakes](/blog/hotspot-business-mistakes-kenya) has more on testing the whole chain, and the [guide to starting a hotspot business in Kenya](/blog/how-to-start-wifi-hotspot-business-kenya) covers where backup power fits in your startup budget.

Battery backup keeps the site powered. It won't help when your internet provider goes down, which needs a second line from a different provider.

## FAQ

**How long will a 1 kWh battery run a WiFi hotspot?**

About 8 hours for a small hotspot that draws 100 W. You can use about 80% of a 1 kWh battery, which is 800 Wh, and 800 ÷ 100 = 8. A 50 W setup would run about 16 hours, a 200 W setup about 4.

**What size battery do I need for my hotspot to last the whole night?**

Multiply your total watts by the hours you need, then divide by 0.8. A 100 W hotspot for 8 hours needs 800 Wh usable, so a 1 kWh battery. A 360 W site needs about 3.6 kWh at minimum; Dennis recommends 4 to 5 kWh to be safe.

**Should I use the watts on the power adapter to size my battery?**

No. The adapter label shows the most it can supply, not what the device actually uses. Sizing from adapter labels makes you buy a bigger battery than you need. Measure the real draw with a plug-in power meter, or use the manufacturer's power consumption figure.

## Send us your equipment list

Comment POWER on the TikTok with what's at your site and Dennis will work out your watts. If you want a hotspot that keeps taking M-Pesa payments through the blackout, [connect your router to Bitwave](/signup); pricing is on the [pricing page](/#pricing).
