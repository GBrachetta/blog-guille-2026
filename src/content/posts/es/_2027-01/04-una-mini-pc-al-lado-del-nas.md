---
author: Guillermo Brachetta
title: "El NAS no necesitaba reemplazo. Necesitaba una compañera"
description: "Por qué puse una mini PC GEEKOM al lado de mi NAS Synology, y qué hace cada uno."
slug: una-mini-pc-al-lado-del-nas
translationOf: a-mini-pc-beside-the-nas
pubDatetime: 2027-01-04T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/04.png
---

![Un remolcador con una mini PC por cabina arrastra, con un cable de red, un carguero que lleva un NAS y pilas de cajas de archivo](@/assets/images/2027-01/04.png)

Un NAS es muy bueno siendo un NAS. Guarda archivos sin hacer ruido, los entrega cuando alguien se los pide y sigue trabajando mientras vos te olvidás de que existe. El problema empieza cuando a esa misma cajita de dos discos le pedís que además sea servidor de películas, de cámaras y de domótica y, ya que está, que corra cualquier aplicación que se te cruce un domingo a la tarde.

El mío ya hacía de todo. No se había prendido fuego ni los discos tramaban una rebelión, así que no tengo ninguna tragedia para contarles (una pena, porque me salen bien). Simplemente quería más lugar para correr servicios sin que la casa entera dependiera de la caja donde guardo los archivos.

Así que al lado del Synology DS220+ puse una mini PC, una GEEKOM IT12 con un Intel Core i7-1280P, 32 GB de memoria y un disco NVMe de 1 TB. Ella piensa y él guarda: los archivos grandes, las carpetas compartidas y las copias de seguridad siguen en el NAS. Parece simple porque es simple, y por eso me gusta.

## Cada uno a lo suyo

La mini PC corre Proxmox, que me deja separar los servicios en máquinas virtuales y contenedores. Ahí viven ahora Home Assistant, Plex, Scrypted y todo lo que uso con Docker. El NAS sigue guardando las películas y les presta los archivos por red a los servicios que los necesitan.

Lo que pide procesador, memoria o los gráficos de Intel va a la mini PC. Lo que pide disco va al NAS. Y si mañana quiero probar una aplicación nueva, la pruebo sin tocar el lugar donde están guardadas mis cosas.

Gratis no es, claro. Ahora hay dos equipos y un cable de red en el medio. Si se cae el NAS, las aplicaciones que usan sus archivos se quedan sin nada que mostrar. Si se cae la mini PC, se caen varios servicios juntos, aunque los archivos sigan a salvo. Las cosas se pueden romper igual que antes, pero ahora por lo menos sé quién depende de quién.

## El tamaño es lo de menos

Una mini PC tienta porque es linda, chiquita y entra en cualquier estante. Pero lo que me sirvió no fue el tamaño, sino sentarme a decidir qué corre en cada lado y qué pasa cuando uno de los dos falta.

Al NAS no había que jubilarlo. Había que conseguirle una compañera que hiciera el trabajo pesado mientras él cuidaba los archivos. En la próxima entrega les cuento cómo hace Proxmox para que una sola cajita se comporte como si fueran varios servidores (sin dejar de ser, por supuesto, una sola cajita).
