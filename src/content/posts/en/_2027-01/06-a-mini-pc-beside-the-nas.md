---
author: Guillermo Brachetta
title: "The NAS Didn't Need Replacing. It Needed a Colleague"
description: "Why I put a GEEKOM mini PC next to my Synology NAS, and what each of them does all day."
slug: a-mini-pc-beside-the-nas
pubDatetime: 2027-01-06T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/06.png
---

![A tugboat with a mini PC for a cabin uses a network cable to tow a cargo ship that carries a NAS and stacks of archive boxes](@/assets/images/2027-01/06.png)

A NAS is very good at being a NAS. It stores files without making a fuss, hands them over when somebody asks, and carries on working while you forget it exists. The trouble starts when you ask that same little two-disk box to be a film server, a camera server and the brain of the house as well and, while it is at it, to run any application that crosses your mind on a Sunday afternoon.

Mine was already doing all of that. It had not caught fire and the disks were not plotting a rebellion, so I have no tragedy to offer you (a pity, because I do them rather well). I simply wanted more room to run services, without the entire house depending on the box where I keep my files.

So next to the Synology DS220+ I put a mini PC, a GEEKOM IT12 with an Intel Core i7-1280P, 32 GB of memory and a 1 TB NVMe drive. One thinks and the other remembers: the large files, the shared folders and the backups all stay on the NAS. It sounds simple because it is simple, and that is why I like it.

## To each their own

The mini PC runs Proxmox, which lets me keep services apart in virtual machines and containers. Home Assistant, Plex, Scrypted and everything I run with Docker live there now. The NAS still looks after the films, and lends its files over the network to whichever service needs them.

Anything that wants processor, memory or Intel graphics goes to the mini PC. Anything that wants disk goes to the NAS. And if tomorrow I feel like trying a new application, I can do it without going anywhere near the place where my things are kept.

It comes at a price, of course. There are now two machines with a network cable in between. If the NAS goes down, the applications that use its files are left with nothing to show. If the mini PC goes down, it takes several services with it, although the files stay safe. Things can break just as they did before, but at least now I know who depends on whom.

## Size is the least of it

A mini PC is tempting because it is pretty, tiny and fits on any shelf. What really helped, though, was sitting down to decide what runs where, and what happens when one of the two goes missing.

There was no need to send the NAS into retirement. It only needed a colleague to do the heavy lifting while it looked after the files. Next time I will tell you how Proxmox gets one little box to behave as if it were several servers (while remaining, naturally, one little box).
