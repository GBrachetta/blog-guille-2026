---
author: Guillermo Brachetta
title: "Mudar las cámaras sin volver a configurar HomeKit"
description: "Cómo mudé Scrypted a su propio contenedor sin vincular de nuevo las cámaras, y le di acceso a los gráficos Intel para el video."
slug: mudar-camaras-sin-reconfigurar-homekit
translationOf: moving-cameras-without-repairing-homekit
pubDatetime: 2027-02-01T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/01.png
---

![Expediente policial francés, "Dossier H.264": Scrypted se mudó del Synology a Proxmox, las cámaras lo reconocieron y HomeKit no notó nada](@/assets/images/2027-02/01.png)

Lo difícil de un sistema de cámaras no son las cámaras. Es todo lo que tienen enganchado. En casa, Scrypted hace de puente entre las cámaras, HomeKit, la red local y las aplicaciones con las que miramos quién está en la puerta. Si lo mudás a él, tenés que mudar también todas esas relaciones.

Lo pasé del Synology a su propio contenedor LXC en Proxmox. Antes de apagar el viejo, hice una copia de seguridad. La restauré en el nuevo y me fijé en que volvieran las cámaras y las vinculaciones con HomeKit. La otra opción era empezar de cero y vincular todo otra vez, cámara por cámara. No, gracias.

## Una ayuda para el video

La GEEKOM trae gráficos Intel Iris Xe, que pueden aliviar bastante el trabajo con el video gracias a Quick Sync. Para que Scrypted los aproveche, hay que darle permiso: le pasé al contenedor el dispositivo gráfico de Proxmox, el que aparece en `/dev/dri`. No tiene nada de magia. Es un dispositivo puntual para un contenedor puntual, con los controladores y la configuración que hacen falta.

Scrypted usa además la red del anfitrión, porque las cámaras y HomeKit se encuentran entre sí con protocolos locales que son bastante más mañosos que una página web. Con un contenedor para él solo, puede buscar aparatos en la red tranquilo, sin mezclarse con los servicios de Docker.

En esta mudanza, el éxito era que no cambiara nada. Restauré la copia y ahí estaban las cámaras y las vinculaciones con HomeKit. Que el video se vea bien es otro tema y se prueba aparte, sobre todo antes de tocar la calidad. La calidad máxima la dejé para después, para probarla de a una cámara por vez. Subirlas todas juntas es la mejor manera de terminar mirando la puerta de casa en cuotas.

## Primero mudar, después tocar

Si algo aprendí, es a no mezclar la mudanza con las mejoras. Primero mudás y te fijás en que todo siga como estaba. Recién después tocás la calidad del video o los gráficos, y de a una cosa por vez. Así, cuando algo falla, sabés a quién echarle la culpa.

Scrypted ya tiene su lugar en la mini PC, separado de Plex y de Docker (aunque los tres dependan de la misma computadora, por supuesto). Lo que sigue son las fotos, que tienen un problema propio: la aplicación tiene que ser rápida y los originales ocupan muchísimo lugar.
