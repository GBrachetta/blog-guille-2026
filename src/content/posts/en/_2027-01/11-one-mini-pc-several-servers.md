---
author: Guillermo Brachetta
title: "One Mini PC, Several Very Small Servers"
description: "How Proxmox lets me give every service a room of its own in a single computer: Home Assistant, Plex, Scrypted and Docker."
slug: one-mini-pc-several-servers
pubDatetime: 2027-01-11T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/11.png
---

![An architect's floor plan of a mini PC as if it were a flat, with one room each for Home Assistant, Scrypted, Plex and Docker, joined by a corridor that is Proxmox](@/assets/images/2027-01/11.png)

When the mini PC arrived, my first temptation was to install everything on it and be done. It would have worked beautifully for about five minutes, until the question that anyone with a server at home ends up asking sooner or later: and what have I broken now?

So before anything else, I installed Proxmox VE on the NVMe drive. Proxmox is the landlord: on top of it I create virtual machines and Linux containers, one for each thing. There is still only one computer. What changes is how it gets shared out.

## Who lives in which room

Home Assistant OS has a virtual machine all to itself and behaves as if it were a separate device, with its own operating system and the add-ons the house needs. Plex and Scrypted have a container each. In another container lives Docker with its web services, from Paperless and Immich to a couple of small tools.

Virtual machine or container? The virtual machine brings a complete operating system with it. The container borrows the host's Linux kernel, but has its own applications and its own files. Some people argue about this as if it were a football derby. I gave Home Assistant OS a virtual machine because it is comfortable there, and the lighter services got containers. It also matters which hardware each one has to reach, and whether it needs to discover devices on the network.

Think of them as rooms in the same flat. Each service has its own door, and if an update makes a mess in one room, the mess is less likely to reach the next. But they all share the same processor, memory, disk and power supply. If the mini PC goes off, everybody sits in the dark. Proxmox performs no miracles, it only keeps the house tidy.

## More order, more work

With everything separate, I know what belongs to whom. The Docker projects are together in their LXC container. I can make a complete backup of Home Assistant, as if it were a machine of its own. Plex sees the film folders it needs and nothing else on the NAS. Scrypted can reach the hardware it uses to process video.

In exchange, there is one more layer to understand. If a service cannot find a folder, the culprit may be Docker, the LXC, Proxmox or the network share. The problems are all still there, but at least now I know which door to knock on.

And so the mini PC goes about its day as if it were a small server rack, which is a fairly ridiculous thing for a box smaller than a paperback. Next time I move Home Assistant into its virtual machine, with a plan for getting the lights back on if something goes wrong.
