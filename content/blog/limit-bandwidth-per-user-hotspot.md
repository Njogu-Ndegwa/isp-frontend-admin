---
title: Limit Bandwidth Per User on a MikroTik Hotspot (and Set a Fair Usage Policy)
description: How to limit bandwidth per user on a MikroTik hotspot so one heavy user can't slow the estate, plus how a fair usage policy (data cap) works.
date: 2027-01-22
tags: limit bandwidth per user, mikrotik hotspot, fair usage policy, rate limit, simple queue, pcq, data cap
category: mikrotik
image: /blog-images/limit-bandwidth-per-user-hotspot/cover.webp
imageAlt: Apartment block with balconies and a bundle of cables running down the wall, the kind of estate where one heavy WiFi user slows everyone
published: true
---

<!-- cover: https://www.pexels.com/photo/urban-apartment-building-in-kampala-uganda-41158221/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 6240x4160, downloaded at 1600x1067, output 720x405. Stock photo, self-hosted; not a Bitwave site or customer. -->

<!-- RouterOS names checked 2026-12-03 against help.mikrotik.com: HotSpot user profile "rate-limit" (format rx-rate[/tx-rate], from the router's side; MikroTik's example rate-limit=512k/1M = 1M download, 512k upload for the client), "shared-users", and "Simple dynamic queue is created for user, once it logs in" (docs/display/ROS/HotSpot+-+Captive+portal); hotspot user limit-bytes-in / limit-bytes-out / limit-bytes-total; Queues: simple queue "target", "max-limit", PCQ "pcq-rate" (0 = sub-streams share equally), simple queues do not limit FastTracked connections (docs/display/ROS/Queues, docs/display/ROS/PCQ+example). -->

One customer is using far more data than everyone else, and now the whole estate is complaining. Don't slow down the entire network, and don't rush to buy a bigger line. Limit bandwidth per user on the MikroTik hotspot so every package gets the speed it paid for, then find the heavy user and put a data cap on their plan. They keep full speed until they reach the limit, then their connection slows down without disconnecting them.

Without speed limits, a few users can consume all your bandwidth, other customers get slow internet, and the complaints start.

*This guide follows our TikToks on [one customer using far more data than the rest of the estate](https://www.tiktok.com/@bitwavetechnologies/video/7688712853804567826) and on [speed management](https://www.tiktok.com/@bitwavetechnologies/video/7652368221680717064).*

If you run your hotspot on [Bitwave's hotspot billing system](/hotspot-billing-system-kenya), speed management is part of every package: go to **Plans**, open a package, set its download and upload speed, and save. Every customer who buys that package, hotspot or PPPoE, is held to that speed. The rest of this post explains what happens on the router, so you can set limits sensibly whichever system you use.

## How do you limit bandwidth per user on a MikroTik hotspot?

Set a rate limit on the hotspot user profile. In RouterOS, every hotspot user belongs to a user profile, and the profile's `rate-limit` sets the maximum upload and download speed for each person who logs in with it. When a user logs in, the router creates a dynamic simple queue for them with that limit.

In WinBox, go to **IP → Hotspot → User Profiles**, open the profile your customers use, and fill in **Rate Limit (rx/tx)**. From the terminal:

```
/ip hotspot user profile set [find name=default] rate-limit=2M/5M
```

Watch the order. RouterOS writes the rate from the router's side: the first number is what it receives from the customer (their upload), the second is what it sends to them (their download). MikroTik's own example, `rate-limit=512k/1M`, gives the customer 1M download and 512k upload. So `2M/5M` above means 5 Mbps down and 2 Mbps up. Get the order wrong and your customers get a fast upload and a slow download.

If you sell several packages at different speeds, make one profile per speed and put each package's users on the matching profile. The same profile also has **Shared Users**, which sets how many devices can log in at once with one account. Keep it at 1 unless the package is meant for a family.

<!-- VERIFY: Dennis, 2M/5M is an illustration of the order of the numbers, not a recommended package speed (the videos give none). -->

## Should you use simple queues or PCQ on a hotspot?

For a hotspot, use the per-user limit from the user profile: it already makes one simple queue for each logged-in customer, which is what you want. PCQ is for a different job: splitting one total limit equally between many devices with a single queue, for example on a network without a hotspot login.

The two, in plain words:

| Tool | What it does | When to use it |
|---|---|---|
| Hotspot user profile `rate-limit` | Gives each logged-in user their own maximum speed | Any hotspot that sells packages |
| Simple queue | Limits a target (one address or a whole range) to a `max-limit` | A single device, a static-IP client, or the whole hotspot range |
| PCQ (`pcq-rate`) | One queue that gives each device its own sub-stream; `pcq-rate=0` shares the total equally | Sharing a line fairly when you don't log users in |

One thing catches many operators out: MikroTik's documentation says simple queues do not limit FastTracked connections. If you added a FastTrack rule to your firewall to lower CPU load, traffic that goes through it can ignore your speed limits. If customers are getting more speed than their package, check **IP → Firewall → Filter Rules** for a `fasttrack-connection` rule.

## What is a fair usage policy on a hotspot?

A fair usage policy (FUP) is a data cap on a package. A customer gets full speed until they have used a set amount of data, then the speed drops, or they are cut off, until the period ends. It stops one person on an "unlimited" package from using ten times what everyone else does, without slowing anybody else.

On a plain MikroTik hotspot, the closest built-in tool is the byte limit on a hotspot user (`limit-bytes-total`, or `limit-bytes-in` and `limit-bytes-out` separately). When the user reaches it, they are logged out. That is a hard stop, not a slowdown, and you have to set it user by user.

On Bitwave, the fair usage policy sits on the package itself. When you create or edit a plan, tick **Show Fair Usage Policy** and fill in:

- **Data Cap**, in MB or GB. Leave it empty or 0 for unlimited.
- **Slow Speed (Down/Up)**: the speed after the cap is reached, for example `1M/1M`. Blank uses 1M/1M.
- **When the cap resets**: once per paid period (it starts again when the customer renews), or daily (it starts again every day at midnight, East Africa Time).

The customer keeps full speed until they hit the cap, then slows down without being disconnected. The dashboard shows who has used the most data this period and how close each customer is to their cap. If you slowed someone by mistake, or they called and you agreed to help, the customer's page has a **Restore full speed** button. You can [add a fair usage cap to your packages](/signup) from the same plan form where you set prices.

<!-- VERIFY: confirm the FUP slowdown is enforced for hotspot plans the same way as PPPoE (the customer page tracks usage for hotspot, PPPoE and static IP). -->

## How do you find the one user using all the bandwidth?

Look at who is pulling the most traffic right now, then at who has used the most data over the week. The first tells you who is slowing the network tonight; the second tells you who needs a cap or a different package.

On the MikroTik:

1. **Queue → Simple Queues.** Every logged-in hotspot user has a dynamic queue here. Sort by the rate column to see who is downloading the most at this moment.
2. **IP → Hotspot → Active.** Shows each logged-in user with the bytes they have sent and received this session.
3. **Tools → Torch** on the hotspot interface, if you want to see live traffic by address.

On Bitwave, the **Top Users** card on the dashboard does this for you. It shows the customers downloading the most on each router right now, read from the MikroTik's own queue counters, and ranks customers by data used over the last hour, today, 7 days or 30 days.

Once you know who it is, deal with that one customer, not the whole network. On Bitwave you open the customer, edit them, and move them to a plan that has a data cap. From then on they get full speed up to the cap and a slower speed after it, so they can't keep the line to themselves. Other options: offer them a bigger package at a fair price, or simply let the per-user speed limit do its job.

## Is it really a bandwidth problem?

Before you set caps, check that the line is actually full. If your bandwidth graph sits at the speed you pay for during the complaints, too many users are pulling at once and per-user limits will help. If the graph has room to spare and pages still hang, the router may be the bottleneck. Our post on [hotspot internet slow in the evening](/blog/hotspot-slow-evenings) covers that case, and [how many users a MikroTik router can handle](/blog/how-many-users-mikrotik-router) shows real peaks by model.

## FAQ

**How do I set a speed limit for hotspot users on MikroTik?**

Open **IP → Hotspot → User Profiles**, edit the profile, and set **Rate Limit (rx/tx)**. The first number is the customer's upload and the second is their download, so `2M/5M` gives 5 Mbps down and 2 Mbps up. Every user on that profile gets the limit when they log in.

**What is the difference between a speed limit and a fair usage policy?**

A speed limit caps how fast a customer can download at any moment. A fair usage policy caps how much data they can use in a period, then slows them (or cuts them off) until it resets. Most hotspots need speed limits; a fair usage policy is for packages sold as unlimited.

**Why are my MikroTik queues not limiting speed?**

The most common cause is FastTrack. MikroTik's documentation says simple queues do not limit FastTracked connections, so a `fasttrack-connection` firewall rule lets traffic skip your limits. Also check the rate-limit order: it is upload/download from the customer's point of view.

## Share the line fairly

Per-user limits keep one customer from ruining the evening for the whole estate. [See Bitwave's pricing](/#pricing) to sell hotspot packages with speed limits and fair usage caps set from your phone.
