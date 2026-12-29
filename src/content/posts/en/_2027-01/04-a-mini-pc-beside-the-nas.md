---
author: Guillermo Brachetta
title: "The NAS Didn’t Need Replacing. It Needed a Colleague"
description: "Why I added a small GEEKOM mini PC beside my Synology NAS, giving each box a job it is better suited to do."
slug: a-mini-pc-beside-the-nas
pubDatetime: 2027-01-04T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/04.png
---

![A tugboat with a mini PC for a cabin uses a network cable to tow a cargo ship that carries a NAS and stacks of archive boxes](@/assets/images/2027-01/04.png)

A NAS is very good at being a NAS. It stores files quietly, answers when another device asks for them, and keeps doing its job while you forget it exists. That is a fine arrangement until you start asking the same two-bay box to be a file server, media server, camera system, smart-home host, and general-purpose application platform.

Mine had accumulated quite a few hats. Nothing had caught fire, the disks were not staging a rebellion, and I did not need a dramatic replacement story. I wanted more room to run services without turning the storage box into the only computer responsible for everything.

So I put a small GEEKOM IT12 beside the Synology DS220+. The mini PC has an Intel Core i7-1280P, 32 GB of memory and a 1 TB NVMe drive. It is the compute box. The NAS keeps the large files, shared folders and backups. The distinction sounds simple because it is. That is also why I like it.

## Two boxes, two jobs

The mini PC runs Proxmox, which gives me a place to separate services into virtual machines and containers. Home Assistant, Plex, Scrypted and the Docker services now run there. The NAS still stores the media and provides network storage to the services that need it.

That split gives each device a clearer job. The mini PC handles the work that uses CPU, memory and its Intel graphics. The NAS handles disks, files and backup storage. If I want to add an application, I do not have to rebuild the archive that already holds my files.

There is a trade-off. The services now depend on the network connection between two machines. If the NAS is unavailable, applications that use its files notice. If the mini PC is unavailable, several services stop even though the files remain safe on the NAS. I have not removed failure; I have made the dependencies visible.

## The small box is not the whole story

A mini PC looks like a neat way to run a home lab because it takes up less space than a small desktop. But the useful design choice was not the size. It was deciding what should run where, and what should happen when one piece is unavailable.

The NAS did not need to be retired. It needed a colleague who could do the busy work while it kept the files in order. Next, I’ll look at how Proxmox lets one little box behave like several separate servers, without pretending that one physical computer is actually several independent machines.
