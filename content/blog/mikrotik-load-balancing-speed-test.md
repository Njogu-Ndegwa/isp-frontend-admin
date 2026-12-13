---
title: MikroTik Load Balancing Speed Test: Why It Shows One Line
description: MikroTik load balancing speed test stuck at one line's speed? PCC splits connections, not single downloads. How to test it properly and what users gain.
date: 2026-12-18
tags: mikrotik, load balancing, pcc, speed test, dual wan, two internet lines, hotspot
category: mikrotik
image: /blog-images/mikrotik-load-balancing-speed-test/cover.webp
imageAlt: Phone showing an internet speed test result in front of a laptop, the test operators run after load balancing two internet lines on a MikroTik
published: true
---

<!-- cover: https://www.pexels.com/photo/downloading-files-on-a-screen-14690386/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 1600x2844 -> 720x405. Stock photo, self-hosted; not a Bitwave customer's network or speed test. -->

You load balance two 100 Mbps lines on your MikroTik, run a speed test on your phone, and it still says about 100 Mbps. That's normal. A MikroTik load balancing speed test from one phone only ever measures one line, because load balancing doesn't join the two lines into one 200 Mbps pipe. It shares out connections: each phone's traffic rides one line or the other, and the second line carries other users.

So the speed test isn't lying and your setup isn't broken. You're testing the wrong thing. There is one real trap, though: the port that carries both lines to your customers. If it runs at 100 Mbps, everyone together is capped at 100. This guide covers both, plus how to test properly and what customers actually gain.

*This guide follows our [TikTok on load balancing two 100 Mbps lines](https://www.tiktok.com/@bitwavetechnologies/video/7699868221611986184).*

If you run your hotspot on [Bitwave's hotspot billing system](/hotspot-billing-system-kenya), the router page shows live bandwidth, so during the evening rush you can see whether both lines are carrying traffic. You can [connect your MikroTik to Bitwave](/signup) and watch it on your own router.

## Why does my speed test show 100 Mbps with two 100 Mbps lines?

Because MikroTik load balancing with PCC (per connection classifier) sends each connection down one line, never across both. A speed test from one phone to one test server stays on one line, so it can only reach that line's speed, about 100 Mbps. The second line is busy with other customers.

Picture 8pm, the busiest hour. Line 1 has about 90 Mbps in use and so does line 2. Your customers together are pulling about 180 Mbps, but any single speed test still shows a maximum of about 100. Some customers go to line A, others to line B. That's load balancing doing its job.

PCC works like a sorter at a gate. For every new connection, the MikroTik takes the addresses involved, works out a number from them, and uses that number to pick line 1 or line 2. The usual setup, and the one MikroTik's own documentation uses, sorts on both addresses: the customer's phone and the server it's talking to. The same phone talking to the same server always gets the same answer, so it always lands on the same line.

<!-- Source: MikroTik docs, Per connection classifier: https://help.mikrotik.com/docs/spaces/ROS/pages/152600617/Per+connection+classifier and Load Balancing: https://help.mikrotik.com/docs/display/ROS/Load+Balancing (PCC is per-connection, not per-packet; both-addresses keeps a client/server pair on one link). -->

That is also why, with this common both-addresses setup, a "multi-connection" speed test doesn't help. It opens several connections, but all of them go from your phone to the same test server, so they all get sorted onto the same line. (A PCC setup that also sorts on ports can split those connections across both lines, but most hotspot setups use the both-addresses rule.)

This is on purpose. If one connection were split packet by packet over two different internet providers, the other end would see it arriving from two different public IP addresses. Banking apps, M-Pesa, video calls and logins would break. Joining two lines so one download uses both (bonding) needs equipment or a service on the far side to put the pieces back together, which ordinary internet lines don't have. For a hotspot that's fine: you're selling many customers a usable connection at peak, not one customer a 200 Mbps download.

## The real trap: is your LAN port running at 100 Mbps?

This is the part most people miss. Both lines come into the MikroTik, but all that internet leaves for your customers through one LAN port, for example ether3 going to your switch or access points. That port has to carry line 1 plus line 2, about 200 Mbps. If it is running at 100 Mbps, your customers are capped at 100 Mbps in total, and the second line is wasted.

A port drops to 100 Mbps for two reasons: the port itself is a 100 Mbps port, or the cable is faulty and can't carry gigabit. To check, open WinBox, go to **Interfaces**, double-click the LAN port (ether3 in our example) and look at the **Rate**. It should say 1Gbps. If it says 100Mbps, fix the cable or move to a gigabit port. Our post on [a MikroTik port stuck at 100Mbps instead of 1000](/blog/mikrotik-port-100mbps-not-gigabit) walks through it.

## How do you test MikroTik load balancing properly?

Test the total, not one phone. Load balancing is working if both lines carry traffic when many people are online, and if several devices tested together add up to more than one line's speed. Here are four checks, from quickest to most thorough:

1. **Watch both WAN ports during the evening rush.** In WinBox, open **Interfaces** and look at the traffic on the two ports your lines come in on. If both are moving, traffic is being shared. If one sits near zero while the other is full, balancing isn't working.
2. **Check the public IP from several phones.** Open a "what is my IP" page on four or five phones. With balancing on, some will show line 1's public address and some line 2's. If every phone shows the same address, everything is going out one line.
3. **Run speed tests from two or more devices at the same time,** each to a different test server. With two 100 Mbps lines, the results together should come to well over 100 Mbps. One device alone never will.
4. **Pull one cable, then the other.** Customers should keep browsing on the remaining line after a short blip. That tests failover, the other half of a dual-line setup.

If both WAN ports are busy but the total never goes past about 95 Mbps, go back to the LAN port check above.

## What do your customers actually gain from load balancing?

They gain capacity at busy times, not a faster single download. With two lines, the evening rush is shared over twice the bandwidth, so one person downloading a big file or streaming in HD no longer slows everyone else. Each user's speed stays closer to what they get at quiet times.

In practice that means:

- **More room at peak.** Twenty phones streaming share two lines instead of one.
- **Heavy users hurt less.** One customer filling a line leaves the other line for everyone else.
- **A spare if a line drops.** If one provider goes down, traffic moves to the other line instead of the whole hotspot going dark.

What they don't gain: a single phone's speed test or download won't go past one line's speed. If a customer asks why their speed test didn't double, now you can tell them why.

## When doesn't load balancing fix a slow hotspot?

When the line was never the problem. If your hotspot is slow in the evening but the bandwidth graph isn't full, adding a second line won't help. The bottleneck is somewhere else, often the router itself. Our post on [hotspot internet slow in the evenings](/blog/hotspot-slow-evenings) explains how to tell, and [how many users a MikroTik router can handle](/blog/how-many-users-mikrotik-router) covers router limits.

Two more things to watch with load balancing on a hotspot:

- **A bad second line.** A line that answers ping but drops a lot of traffic can make "some sites work and some don't", because half the connections ride the bad line. Failover only notices a line that is fully down, so check each line's quality before turning balancing on.
- **The login page.** A load balancing setup copied from a forum can send the hotspot's login traffic out a WAN line, and customers stop seeing the login page. A hotspot needs balancing rules written so customers who haven't logged in yet aren't balanced.

<!-- VERIFY: can Bitwave resellers turn on load balancing themselves from the router page, or is it set up by the Bitwave team on request? Adjust the sentence below to match. -->

If you're on Bitwave, talk to our team before you plug in a second line. We'll help you set up load balancing so the login page and M-Pesa payments keep working, and you can see [pricing for your hotspot](/#pricing) on the home page.

## FAQ

**Does MikroTik load balancing double my internet speed?**

No, not for a single device. Load balancing with PCC spreads different connections across your lines, so two 100 Mbps lines give about 200 Mbps in total across many users, but one phone or one download still tops out at about 100 Mbps.

**How do I know if my MikroTik load balancing is working?**

Watch the traffic on both WAN ports in WinBox during busy hours: both should be carrying traffic. You can also check the public IP on several phones; some should show line 1's address and some line 2's.

**Why are all my customers together still capped at 100 Mbps after load balancing?**

Check the LAN port that carries internet to your customers. In WinBox, open Interfaces, double-click that port (for example ether3) and look at the Rate. If it shows 100Mbps instead of 1Gbps, a faulty cable or a 100 Mbps port is capping both lines together at 100 Mbps.

## Make the second line pay for itself

A second line only earns money if customers keep paying while they use it. [Set up your hotspot on Bitwave](/signup) and customers pay by M-Pesa from the login page, on one line or two.
