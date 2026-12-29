---
author: Guillermo Brachetta
title: "When the Power Goes Out, the Servers Need a Plan"
description: "A Synology UPS server, NUT on Proxmox, graceful guest shutdown and automatic restart are the pieces of my power-failure plan."
slug: when-the-power-goes-out
pubDatetime: 2027-02-15T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/15.png
---

![German station departure board during a power cut: Plex, Immich and the other services leave in order, and the NAS is the last train](@/assets/images/2027-02/15.png)

A power cut is an inconvenient time to discover that the computer holding your home automation, camera service, media server and document archive has no shutdown plan.

The UPS is connected by USB to the Synology. The NAS already knows when its battery is running low, so I enabled its Network UPS Tools server and configured Proxmox as a client. Proxmox polls the NAS over the local network. If the UPS reports a low-battery state, the host is meant to stop the guests cleanly and then shut itself down.

When mains power returns, the mini PC’s BIOS is set to power on after AC is restored. The intention is simple: the UPS buys time for an orderly stop; the BIOS brings the host back after the supply is stable. The NAS remains the device that can report the UPS state even while the guests are being shut down.

## Shutdown order matters

The services do not all stand alone. Plex and Immich use files stored on the NAS. Home Assistant controls the house. Docker contains several other applications. A shutdown should stop the guests before powering down the storage they depend on. On startup, the NAS should be reachable before services that need its shares start using them.

Nightly Proxmox backups go to the Synology as well. Those backups are a useful recovery layer, but they are not a substitute for application-level backups or a test restore. A backup job that reports success has not yet proved that I can restore a working service from it.

## Configured is not the same as tested

I have configured the NUT client, the shutdown behavior and the automatic power-on setting. As I write this, a controlled shutdown test and a restore test are still on my checklist. Until I run those tests, I can describe the plan, not claim that I have watched it survive a simulated outage.

That may be the least exciting ending to a home-lab series, but it is the useful one. Reliability is not the number of services running on a tiny computer. It is knowing what depends on what, having a way to recover, and being honest about which parts have actually been tested.
