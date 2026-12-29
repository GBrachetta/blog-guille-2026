---
author: Guillermo Brachetta
title: "Una mini PC, varios servidores diminutos"
description: "Cómo Proxmox me deja darle a cada servicio su propio espacio en una sola computadora: Home Assistant, Plex, Scrypted y Docker."
slug: una-mini-pc-varios-servidores
translationOf: one-mini-pc-several-servers
pubDatetime: 2027-01-11T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/11.png
---

![Plano de arquitecto de una mini PC como si fuera un departamento, con un ambiente para Home Assistant, otro para Scrypted, otro para Plex y otro para Docker, unidos por un pasillo que es Proxmox](@/assets/images/2027-01/11.png)

Cuando llegó la mini PC, lo primero que me tentó fue instalarle todo encima y listo. Habría andado bárbaro unos cinco minutos, hasta la pregunta que se hace tarde o temprano cualquiera que tenga un servidor en casa: ¿y ahora qué rompí?

Así que antes que nada instalé Proxmox VE en el disco NVMe. Proxmox es el dueño de casa: arriba de él voy creando máquinas virtuales y contenedores Linux, uno para cada cosa. La computadora sigue siendo una sola. Lo que cambia es cómo se reparte.

## Quién vive en cada ambiente

Home Assistant OS tiene una máquina virtual para él solo y se comporta como si fuera un equipo aparte, con su propio sistema operativo y los complementos que necesita la casa. Plex y Scrypted tienen un contenedor cada uno. En otro contenedor vive Docker con sus servicios web, desde Paperless e Immich hasta un par de herramientas chicas.

¿Máquina virtual o contenedor? La máquina virtual trae un sistema operativo completo. El contenedor usa el kernel Linux del anfitrión, pero tiene sus propias aplicaciones y sus propios archivos. Hay gente que discute esto como si fuera un clásico de fútbol. Yo a Home Assistant OS le di una máquina virtual porque ahí está cómodo, y a los servicios más livianos les di contenedores. También pesa a qué hardware tiene que llegar cada uno y si necesita descubrir aparatos en la red.

Más que casas separadas, son habitaciones de un mismo departamento. Cada servicio tiene su puerta, y si una actualización hace lío en una pieza, es más difícil que el lío pase a la de al lado. Pero el procesador, la memoria, el disco y la fuente son los mismos para todos. Si se apaga la mini PC, se quedan todos a oscuras. Proxmox no hace milagros: ordena.

## Más orden, más trabajo

Con todo separado, sé qué es de quién. Los proyectos de Docker están juntos en su contenedor LXC. De Home Assistant puedo hacer una copia entera, como si fuera una máquina aparte. Plex ve las carpetas de películas que le hacen falta y ninguna otra del NAS. Scrypted llega al hardware que usa para procesar el video.

A cambio, hay una capa más para entender. Si un servicio no encuentra una carpeta, la culpa puede ser de Docker, del LXC, de Proxmox o de la carpeta de red. Los problemas no desaparecieron, pero ahora por lo menos sé a qué puerta ir a golpear.

Y así la mini PC trabaja como si fuera un pequeño rack de servidores, algo bastante ridículo para una caja más chica que un libro de bolsillo. En la próxima entrega mudo Home Assistant a su máquina virtual, con un plan para volver a prender las luces si algo sale mal.
