---
author: Guillermo Brachetta
title: "Where Do You Put 25 Years of Photos?"
description: "Immich runs on the mini PC, its database stays on NVMe, and the originals live on network storage. Then came the archive cleanup."
slug: where-do-you-put-25-years-of-photos
pubDatetime: 2027-02-08T10:00:00+01:00
featured: false
draft: false
tags:
  - "technology"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/08.png
---

![A 35 mm contact sheet marked in grease pencil: four identical sunsets, a finger, a tiny moon, a tangle of cables, a harpsichord and a cake for 25 years](@/assets/images/2027-02/08.png)

A photo library asks for two things that pull in opposite directions. The application wants a fast database and search index. The originals want a lot of storage, preferably somewhere that is already backed up. Putting everything on one drive is easy to describe, but not always the best arrangement.

I installed Immich with its server, database and machine-learning services on the mini PC. The database and index use the NVMe drive. The originals live on the Synology, mounted over the network. The mini PC handles the work of searching and generating previews; the NAS holds the larger collection.

## The database is not the archive

It is tempting to think a photo service is one folder. In practice, the database, thumbnails, machine-learning index and original media all matter, and they do not have identical storage needs. A fast local database can make browsing feel quick even when the originals live on a NAS. It also means the application depends on a working network mount when it needs to open those originals.

I enabled Immich’s storage templates so new imports land in an orderly year-and-month structure. That gives the files a readable home outside the application too. Immich remains the place to search and browse, but the folder layout does not have to be an unknowable internal secret.

## The archive needed some housekeeping

The migration also exposed how scattered the old collection had become. Some RAW files already had a matching JPEG. I reviewed those pairs and moved 1,088 matched RAWs, about 26 GB, to Immich’s trash. Another 2,497 standalone RAW files, around 66 GB, were converted to JPEG, with their metadata preserved, before the originals were removed from the active collection.

This was not a button marked “clean up everything.” It was a review of what existed, what had a usable counterpart, and what I still wanted to keep. A media library is personal data, so an automated deduplication pass should not be allowed to make final decisions without a way to inspect them.

One part is still on my list: enabling and testing background backup from the iPhone app. Until that is done, the new library is a useful archive and search tool, not a fully hands-off backup system. That distinction is worth keeping visible. Next, I’ll look at the less visible service that protects the whole arrangement when the electricity disappears.
