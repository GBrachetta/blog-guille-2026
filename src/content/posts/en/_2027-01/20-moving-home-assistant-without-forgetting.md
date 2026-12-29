---
author: Guillermo Brachetta
title: "Moving Home Assistant Without Making the House Forget"
description: "A careful Home Assistant migration: take a fresh backup, move the network identity, restore, test, and keep a rollback path."
slug: moving-home-assistant-without-forgetting
pubDatetime: 2027-01-20T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/20.png
---

![Wordless assembly instructions: the little house moves from the old box to a drive and then to the new one, with one screw left over](@/assets/images/2027-01/20.png)

I have already written about what Home Assistant does in my house. This is about the less glamorous question of moving it from one computer to another without teaching the house everything again.

The old Home Assistant OS virtual machine lived on the Synology. The new one would live on Proxmox, on the mini PC. The goal was to move the system, not redesign every dashboard and automation while standing in front of a dark kitchen.

## The backup is the easy part

I took a fresh full backup from Home Assistant and downloaded it before touching the old virtual machine. Then I shut the old VM down and disabled its automatic start. That last bit matters. Two copies of Home Assistant using the same network identity would make a confusing sort of competition.

On Proxmox, I created a new Home Assistant OS VM with four virtual CPU cores, 4 GB of memory and a 64 GB virtual disk. During setup, I gave it the same reserved network address the old instance had used. The network reservation was updated to point at the new VM, and only then did I start it and restore the backup.

The familiar address meant devices and integrations could find the service as before. It did not guarantee that everything worked. After restoration, I checked dashboards, signed-in cloud access, Zigbee and Thread connections, and one real light switch. Clicking a dashboard tile is reassuring. Watching the actual light respond is better.

## Keep a way back

I left the old VM intact and powered off until I was happy with the new one. If the restore had gone wrong, the rollback was deliberately simple: stop the new VM, point the network reservation back to the old one, and boot it again. No heroic surgery in the middle of the evening.

The migration itself took less time than the planning. That is often how careful work looks. Most of the effort went into deciding the order: backup, stop old instance, create new one, move the address, restore, then test the parts that matter in daily life.

The new Home Assistant VM now shares the mini PC with other workloads, but it still has its own operating system and resources. The house did not need to know where the software had moved. That was the point.
