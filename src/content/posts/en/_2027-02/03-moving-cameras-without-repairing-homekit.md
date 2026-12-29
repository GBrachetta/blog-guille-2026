---
author: Guillermo Brachetta
title: "Moving the Cameras Without Re-pairing the House"
description: "How I moved Scrypted into its own container, restored its configuration and gave it access to Intel graphics for video work."
slug: moving-cameras-without-repairing-homekit
pubDatetime: 2027-02-03T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/03.png
---

![French police file, "Dossier H.264": Scrypted moved from the Synology to Proxmox, the cameras recognised it and HomeKit noticed nothing](@/assets/images/2027-02/03.png)

Camera systems are not difficult because they contain many buttons. They are difficult because they are connected to many other things. Scrypted sits between cameras, HomeKit, discovery on the local network and the apps we use to look at the front door. Moving it means moving those relationships too.

I moved Scrypted from the Synology into its own LXC container on Proxmox. Before stopping the old service, I made a Scrypted backup. I restored that backup in the new instance and checked that the cameras and HomeKit pairings came back. That was a better starting point than treating the new server as an empty system and pairing everything from scratch.

## Give video its own lane

The GEEKOM’s Intel Iris Xe graphics can help with video work through Quick Sync. Scrypted needs access to the host’s graphics device, so the container has the relevant /dev/dri device passed through. This is not magic GPU sharing. It is a specific device made visible to a specific container, with the configuration and drivers that go with it.

Scrypted also uses host networking. Camera discovery and HomeKit rely on local-network protocols that do not always behave like ordinary web traffic. Using a dedicated container keeps Scrypted separate from the general Docker services while allowing the discovery behavior it needs.

The migration was mostly about preserving what already worked. I restored the configuration and the cameras and HomeKit pairings came back. A playback test is a separate step, especially before changing stream quality. I left the more demanding main-stream change for a one-camera-at-a-time test. There is no prize for making every camera high resolution at once if the result is a household-wide buffering demonstration.

## Restore first, tune second

The important lesson was to split migration from optimisation. First move the service and verify the existing setup. Then change stream quality or hardware settings, one variable at a time. If something fails, it is much easier to tell whether the move or the new setting caused it.

Scrypted now has its own place on the mini PC, separate from Plex and from the Docker host. It still depends on the same physical machine, of course. The next service stretches the storage question in another direction: a photo library needs the application to be quick, while the originals need a place to live.
