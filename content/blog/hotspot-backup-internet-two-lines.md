---
title: Backup Internet for a Hotspot Business: Two Lines or One Big Line?
description: Backup internet for a hotspot business means two lines from two different providers. Why 2 × 100 Mbps beats 1 × 200 Mbps at 8 PM, the busiest hour.
date: 2027-01-15
tags: backup internet, two internet lines, hotspot business, isp down, failover, mikrotik, uptime
category: hotspot
image: /blog-images/hotspot-backup-internet-two-lines/cover.webp
imageAlt: Close-up of a router's back panel with separate network cables plugged into its eth ports, the way a hotspot connects two internet lines for backup
published: true
---

<!-- cover: https://www.pexels.com/photo/159304/ ("White Switch Hub Turned on", contributor Pixabay) | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 6000x4000 (downloaded at 1600x1067), output 720x405. Stock photo, self-hosted; not a Bitwave router or customer network. -->

Backup internet for a hotspot business means two internet lines from two different providers, so that when one goes down at 8 PM your customers stay online on the other. If you're choosing between two 100 Mbps lines and one 200 Mbps line for the same money, the single big line wins a speed test. The two lines win the evening your provider goes down.

Dennis calls it the 8 PM rule, and he learnt it the hard way. At about 8:15 one evening his internet went down. Customers were calling, angry. He called his provider, and the provider had no fix because their own internet was down too. He lost customers that night.

*This post is based on two of our TikToks: [two internet lines or one big line](https://www.tiktok.com/@bitwavetechnologies/video/7701732911963262226) and [it's 8 PM and your internet goes down](https://www.tiktok.com/@bitwavetechnologies/video/7699497541661969682).*

Customers only keep paying a hotspot that is on when they need it. With [Bitwave's hotspot billing system](/hotspot-billing-system-kenya), the M-Pesa login page keeps selling on whichever line is up, and you can [set it up on your MikroTik for free](/signup).

## Two internet lines or one big line: which is better for a hotspot?

Two lines from two different providers are better for a hotspot than one big line. One 200 Mbps line looks better on paper, but it is one road into town. When that road is blocked, nobody gets through. Two 100 Mbps lines are two roads: when one is blocked, traffic takes the other.

| | 1 × 200 Mbps line | 2 × 100 Mbps lines, two providers |
|---|---|---|
| Speed test from one phone | About 200 Mbps | About 100 Mbps |
| Provider goes down at 8 PM | Whole hotspot offline | Customers move to the other line (with failover set up) |
| Who you depend on | One provider | Neither provider alone |
| What customers notice | Nothing, until the night it fails | A slower evening at worst |

The speed test row is the one people look at, and it misleads. With two lines, one phone's speed test only measures one line, so it still shows about 100 Mbps. That doesn't mean the second line is wasted; it carries other customers. We explain why in [why a MikroTik load balancing speed test shows one line](/blog/mikrotik-load-balancing-speed-test).

On paper, speed is what sells. On the ground, at 8 PM, uptime is what sells.

## Why does the second line have to come from a different provider?

Because two lines from the same provider share the same risk. If that provider's own link goes down, both of your lines go down with it, and you are back to one road. That is exactly what happened to Dennis: the problem wasn't his line, it was his provider's.

So when you shop for backup internet, don't just ask your current provider for a second line. Ask a different company. Some operators pair a fibre line with a Safaricom or Airtel 4G/5G home router as the backup. That works too, as long as you know its limits: mobile plans often have fair-use caps, and speed depends on signal. Our guide to [running a hotspot without fibre](/blog/hotspot-business-without-fibre-kenya) covers those limits.

## What should you check before you pay for a second provider?

Check that the second line fails for different reasons than the first. A different company is the start. A different kind of connection is better still, because a cut cable, a power fault at one provider's equipment or a problem upstream is then unlikely to take out both lines at once.

<!-- VERIFY: this checklist is general advice written for the post. The video promises a "second-provider checklist" to people who comment RULE but doesn't list it; swap in Dennis's own checklist if he has one. -->

- **Is it a different provider, all the way up?** Ask where their internet comes from. A small provider reselling your main provider's bandwidth shares its outages.
- **Does it reach your site a different way?** Fibre plus 4G/5G, or fibre plus a wireless link, is safer than two fibre lines on the same poles.
- **Does it hold up at 8 PM?** Test the line in the evening, not at noon. A backup that crawls at peak time won't keep customers happy.
- **Is there a fair-use cap?** A 4G/5G backup with a low cap can run out the first time you really need it.
- **Is its equipment on backup power?** A second line does nothing if its router goes off in a blackout. See [how long a battery will run your hotspot](/blog/hotspot-battery-backup-hours).

## It's 8 PM and your internet goes down: what do you do?

You have three choices: call your provider and wait, switch customers to a backup line, or stay down and compensate customers tomorrow. Only the backup line keeps you selling during your busiest hour. The other two cost you that night's sales, and some of those customers won't come back.

Here are the three options from the video:

1. **Call your provider.** Often they tell you they can't help until tomorrow. If the fault is on their side, there's nothing you can do but wait.
2. **Switch to a backup line,** for example a Safaricom 5G router. Customers keep browsing and paying.
3. **Tell customers to wait and compensate them tomorrow.** It's honest, but you lose the evening and ask customers to trust you again.

If you do have to go down, compensating customers is better than saying nothing. On Bitwave you can issue compensation vouchers to give affected customers their time back, without anyone paying twice.

<!-- VERIFY: compensation vouchers exist in the admin app (Vouchers page, voucher type "compensation", with a daily limit set by Bitwave). Confirm resellers can issue them today before publishing. -->

## How do you make the switch happen without you?

Set up load balancing with failover on your MikroTik, so it watches both lines and moves traffic away from a line that stops working. Then you don't have to be awake, at home, or near the router at 8:15 PM. Both lines carry customers on a normal evening, and either one can carry them alone.

You can do this by hand in RouterOS, but it is easy to break the hotspot while you do it. In Bitwave, the router page has a Load Balancing (Multi-WAN) setting that combines two or more internet lines on one MikroTik with automatic failover, and checks each port before it applies the change.

<!-- VERIFY: Load Balancing (Multi-WAN) with PCC balancing and automatic failover is in the admin app (LoadBalancingControls, /routers/{id}/load-balancing). Confirm it's available to all resellers and on which RouterOS versions. -->

Whatever you use, test it. During a quiet hour, unplug one line, connect a phone to the hotspot, buy a package and browse. Then plug it back and do the same with the other line. If either test fails, you've found the problem before your customers do.

## FAQ

**Is two 100 Mbps lines better than one 200 Mbps line for a hotspot?**

For a hotspot, yes, if the two lines come from different providers. A single 200 Mbps line wins a speed test, but when it goes down your whole hotspot goes down. With two lines, customers move to the other one and you keep selling.

**Can I get backup internet from the same provider?**

You can, but it doesn't protect you from that provider's own outages. If their link goes down, both lines go with it. Backup internet for a hotspot business should come from a different company, ideally over a different kind of connection.

**What is the cheapest backup internet for a hotspot in Kenya?**

Many operators use a Safaricom or Airtel 4G/5G home router as the backup to a fibre line. Check its fair-use limits and test it at 8 PM, when your hotspot is busiest, before you rely on it.

## Keep selling at 8 PM

Every evening your hotspot is down is an evening of sales you don't get back. [Connect your MikroTik to Bitwave](/signup), add your second line, and let the router switch over while you sleep. Pricing is on the [pricing page](/#pricing): 3% of hotspot revenue, KSh 500 minimum, no setup fee.
