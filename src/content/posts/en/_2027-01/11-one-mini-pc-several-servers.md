---
author: Guillermo Brachetta
title: "One Mini PC, Several Very Small Servers"
description: "How Proxmox turned one compact computer into separate places for Home Assistant, Plex, Scrypted and Docker services."
slug: one-mini-pc-several-servers
pubDatetime: 2027-01-11T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/11.png
---

![An architect’s floor plan of a mini PC as if it were a flat, with one room each for Home Assistant, Scrypted, Plex and Docker, joined by a corridor that is Proxmox](@/assets/images/2027-01/11.png)

Once the mini PC arrived, the first temptation was to install everything directly on it. That would have worked for about five minutes, followed by the traditional home-lab question: what have I just broken?

I installed Proxmox VE on the NVMe drive instead. Proxmox is the host system, and it lets me create separate virtual machines and Linux containers for the services. The physical machine remains one machine. The separation is in how its resources and operating environments are organised.

## One host, different kinds of guest

Home Assistant OS runs in a virtual machine. It behaves like a dedicated appliance, with its own operating system and the add-ons the house depends on. Plex and Scrypted each have their own Linux container. A separate container runs Docker and its collection of web services, from Paperless to Immich and a few small utilities.

A virtual machine includes a full guest operating system. A container shares the host’s Linux kernel while keeping its applications and file system separated. I do not need to treat that as a contest. Home Assistant OS has a natural fit as a VM; lighter Linux services are comfortable in containers. Hardware access and network discovery can affect the choice too.

The arrangement is closer to separate rooms than separate houses. Each service has a boundary, so an update to one is less likely to tangle up another. But they share one processor, memory pool, storage device and power supply. If the mini PC stops, all the guests stop with it. Virtualisation does not turn a single box into high availability. It just gives me a tidier way to organise it.

## A little order, a little extra work

I gave the major services separate guests so I can see what belongs to what. The Docker LXC holds Compose projects together. Home Assistant is easy to back up as its own machine. Plex can see selected media mounts without seeing every folder on the NAS. Scrypted can have the device access its video work requires.

The cost is another layer to understand. When a service cannot reach a folder, the question might be in Docker, the LXC, the Proxmox host, or the network mount. Isolation makes boundaries clearer, but it does not make troubleshooting disappear. It gives the trouble a more precise address.

The mini PC now behaves like a modest server rack, which is an absurd thing to say about a box smaller than a paperback. Next, I’ll move the house’s Home Assistant instance into one of those virtual machines, with a plan for getting the lights back on if the move goes sideways.
