---
title: Switch Loop Took Your MikroTik Hotspot Down? Find and Stop It
description: One cable can cause a switch loop that takes a whole MikroTik hotspot down. How to spot the network loop, find it, and stop it with loop protect and RSTP.
date: 2027-01-19
tags: switch loop, network loop, mikrotik, hotspot down, loop protect, rstp, broadcast storm
category: mikrotik
image: /blog-images/mikrotik-switch-loop/cover.webp
imageAlt: Network switch with patch cables and lit port lights, where one wrongly plugged cable can create a switch loop that takes a MikroTik hotspot down
published: true
---

<!-- cover: https://www.pexels.com/photo/close-up-of-a-bunch-of-cables-plugged-into-a-device-13963756/ | Pexels License https://www.pexels.com/license/ (free for commercial use, no attribution required) | src 1600x1067 -> 720x405. Stock photo, self-hosted; not a Bitwave customer's network. -->

Everything was working. Then someone plugs in one cable, and the whole hotspot goes down: no login page, no internet, and WinBox crawls or won't connect. That's usually a switch loop. A network loop on a MikroTik hotspot happens when one cable connects two points that were already connected, for example both ends of a cable plugged into the same switch. Traffic starts going round in circles, multiplies, and floods the network until nothing else gets through.

The good news is that it's quick to fix once you know what it is: unplug the cable that made the loop. This guide shows how to recognise a switch loop, how to find it from the MikroTik, and how to stop it taking your hotspot down next time.

*This guide follows our [TikTok on the switch loop that brings a hotspot down](https://www.tiktok.com/@bitwavetechnologies/video/7706753792770919688).*

If your hotspot runs on [Bitwave's hotspot billing system](/hotspot-billing-system-kenya), the Network Health card on your dashboard and the router's health page show CPU load, which is often the first place a loop shows up. You can [connect your MikroTik to Bitwave](/signup) and see those numbers for your own router.

## What is a switch loop?

A switch loop is a circle in your cabling: two network devices joined by more than one path, or one switch joined to itself. A switch forwards some traffic, such as broadcasts, out of every port. In a loop, that traffic comes back in, goes out again, and keeps multiplying. Within seconds the network is full and real traffic can't get through.

That flood is called a broadcast storm. It doesn't wear off. It keeps going until the loop is broken.

Common ways operators and customers create one:

- **A spare cable with both ends in the same switch.** Someone sees a loose cable and "plugs it back in", into another port on the same switch.
- **Two switches joined twice.** One cable already links switch A to switch B, and someone adds a second one "for speed".
- **An access point plugged back into the network on both ports.** Its LAN port and WAN port both end up on the same network.
- **Two ports of the MikroTik's hotspot bridge cabled to the same switch.**

The trigger is almost always a person and a cable. That is why the hotspot "suddenly" dies right after someone tidied the cabling, moved a switch, or added an access point.

## How do you know it's a loop and not your internet?

A loop takes down your local network, not your internet line. The signs:

- **Everything fails at once,** on every access point, right after a cable was plugged in or moved.
- **Switch lights blink fast and all together,** on almost every port, even late at night when no one is browsing.
- **The MikroTik is struggling.** CPU sits near 100%, WinBox is slow or keeps disconnecting, and the hotspot login page won't load.
- **It comes back the moment you unplug the right cable.** Often within seconds.

If the MikroTik can still ping `8.8.8.8` from its own terminal but nothing behind it works, the problem is on your side of the router, and a loop is high on the list. For a hotspot where some customers work and others don't, look at a second DHCP server on an access point instead: our [hotspot connected but no internet](/blog/hotspot-connected-no-internet) guide covers that.

## How do you find a switch loop on MikroTik?

Find the MikroTik port the flood is coming in on, then follow that cable. In WinBox, open **Interfaces** and look at the packet rate on each port. A looped port shows far more received packets per second than the others, often many times more, while the internet port is quiet. The loop is somewhere behind that port.

Step by step:

1. **Check Interfaces.** Sort by Rx packets (or watch the traffic columns). The port with the runaway numbers leads to the loop.
2. **Check the Log.** RouterOS often logs a warning that a bridge port "received packet with own address as source address, probably loop". It names the port.
3. **If loop protect is already on,** the port it switched off shows a loop-protect status of `disable`, and the log says a loop was detected on it.
4. **Walk the cable.** Go to the switch on that port. Look for a cable with both ends in that switch, or a second cable to another switch. Ask who plugged something in recently.
5. **Unplug one cable at a time** on that switch, starting with the newest, until the lights calm down and customers can log in again.

<!-- Source for the log message: MikroTik forum threads, e.g. https://forum.mikrotik.com/t/bridge-port-received-packet-with-own-address-as-source-probably-loop/106109 -->

If you can't reach the MikroTik at all, go straight to the physical check. Unplug the switches behind the router one by one until the router responds, then plug them back in one at a time.

## How do you stop a switch loop taking the hotspot down?

Use two MikroTik features, RSTP on the bridge and loop protect on the ports, and label your cables. RSTP blocks a second path between bridge ports. Loop protect switches off a port that sends out a test packet and gets it back. The looped corner of the network goes offline while the rest of the hotspot keeps running.

<!-- RouterOS feature names checked against MikroTik's official docs:
Loop Protect: https://help.mikrotik.com/docs/display/ROS/Loop+Protect (loop-protect on|off|default, default works as off; loop-protect-send-interval default 5s; loop-protect-disable-time default 5m, 0 = forever; loop-protect-status on|off|disable; supported on ethernet, vlan, eoip, eoipv6, vxlan; MikroTik recommends (R/M)STP over loop protect on bridged interfaces)
Bridging and Switching: https://help.mikrotik.com/docs/spaces/ROS/pages/328068/Bridging+and+Switching (bridge protocol-mode none|stp|rstp|mstp, default rstp) -->

### Keep RSTP on the hotspot bridge

RSTP (rapid spanning tree) is the bridge's built-in loop guard. When it sees two paths between bridge ports, it blocks one. On RouterOS, a new bridge runs RSTP by default. Check it hasn't been switched off: open **Bridge**, double-click your hotspot bridge, open the **STP** tab and make sure the protocol mode is **rstp**, not **none**.

MikroTik's own documentation recommends spanning tree over loop protect for bridged ports, so leave this on even if you also use loop protect.

### Turn on loop protect for the ports that go to switches

Loop protect makes a port send a small test packet every few seconds. If the same port receives its own packet back, there's a loop behind it, and RouterOS disables that port for a while. By default it's off. Turn it on for each port that feeds a switch or access point:

```
/interface ethernet set ether3 loop-protect=on
```

The defaults are a test every 5 seconds and a 5-minute switch-off. After 5 minutes the port comes back and checks again. If the cable is still looped, it goes off again. Customers on the other ports keep working the whole time, and the port that keeps switching off tells you where to look.

<!-- VERIFY: loop protect support and behaviour on the RouterOS 6 versions still running on resellers' hAP lite routers; confirm before telling resellers to enable it there. -->

### Label every cable and port

The cheapest fix is knowing what each cable is. Label both ends of every cable and each switch port with where it goes, such as "AP block B" or "uplink to switch 2". Tie spare cables back so no one plugs them in "to help". Tell caretakers and staff not to plug anything into the switch without calling you.

If you're adding switches as the network grows, a basic managed switch with its own loop detection gives you another layer of protection.

## FAQ

**Can one cable bring down a whole hotspot?**

Yes. If a cable connects two ports that already reach each other, such as both ends in the same switch, it creates a switch loop. Broadcast traffic circles and multiplies until the network is flooded, and every customer on that hotspot loses the login page and internet.

**How do I find a network loop on a MikroTik hotspot?**

In WinBox, open Interfaces and look for the port receiving far more packets per second than the others. The loop is behind that port. Check the Log for a "probably loop" warning, then unplug cables on that switch one at a time until the traffic drops.

**Should I use loop protect or RSTP on MikroTik?**

Both. Keep RSTP on the hotspot bridge, which is the default, because MikroTik recommends spanning tree for bridged ports. Add loop protect on ports that go to switches and access points so a loop behind one port switches off that port only.

## Keep the hotspot up while you fix it

A loop fixed in five minutes costs you five minutes of sales. [Run your hotspot on Bitwave](/signup) and see the router's CPU and bandwidth from your phone, and [check the pricing](/#pricing) for your size of network.
