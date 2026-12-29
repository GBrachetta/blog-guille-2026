---
author: Guillermo Brachetta
title: "The Media Server Moved. The Media Stayed Put."
description: "Plex moved from the NAS to its own Proxmox container while the media library stayed on network storage."
slug: plex-moved-media-stayed-put
pubDatetime: 2027-01-25T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/25.png
---

![Italian film poster, "Via col NAS": the mini PC projects the film while the reels stay in the NAS](@/assets/images/2027-01/25.png)

When I moved Plex, I did not move the films. That would have turned a small server migration into a very long file-copying weekend, and the Synology was perfectly capable of continuing to store the library.

Plex now runs in its own Linux container on the mini PC. When I first moved it, the video files stayed on the NAS and were mounted into the container over NFS. Plex did the indexing and served the streams; the NAS supplied the large files. That was the division I wanted: put compute where it is useful and leave the archive where it already works.

## Mount only what Plex needs

A container does not automatically see every folder on the host or NAS. I mounted the media shares on the Proxmox host, then passed only the relevant directories into the Plex container. That gave Plex access to its libraries without turning the whole NAS into one giant shared folder.

I also configured the mounts to tolerate startup order. The NAS may take longer to start after a power outage than the mini PC. Network automounts let the folders become available when needed instead of making the host insist that the NAS must be ready first. It is a small detail with a surprisingly large influence on whether a reboot becomes a morning project.

After Plex started on the new host, I claimed the server and synced the watch history through my Plex account. I checked the libraries and playback before disabling the old server. The television apps did not need to know that the server behind them had moved.

The storage arrangement has evolved since then. I later copied a selected Movies library to a separate 2 TB USB drive attached to the mini PC. Plex now reads from more than one place. I did not need to move the entire archive or put it all on the mini PC’s internal NVMe just to give Plex its own server.

## The files are still the important part

Plex’s database, posters and server process now use the mini PC’s local storage. The media itself is split between network storage and the attached USB drive. That is convenient, but it means Plex depends on both mounts being available. If either storage location disappears, the server may still be running while part of its library is not. A green process status is not the same thing as a working film night.

I like this arrangement because it avoids copying a large archive just to move the application that indexes it. The server can be rebuilt separately from the media. The next question is how much of this same approach works for a service that has to discover cameras and preserve HomeKit pairings.
