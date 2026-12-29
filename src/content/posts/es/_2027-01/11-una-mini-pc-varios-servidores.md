---
author: Guillermo Brachetta
title: "Una mini PC, varios servidores diminutos"
description: "Cómo Proxmox convirtió una computadora compacta en espacios separados para Home Assistant, Plex, Scrypted y Docker."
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

Cuando llegó la mini PC, la primera tentación fue instalar todo directamente ahí. Habría funcionado unos cinco minutos, hasta que apareciera la pregunta clásica del homelab: ¿qué acabo de romper?

En vez de eso, instalé Proxmox VE en el NVMe. Proxmox es el sistema anfitrión y me permite crear máquinas virtuales y contenedores Linux separados para los servicios. La computadora física sigue siendo una sola. Lo que cambia es cómo se organizan sus recursos y entornos.

## Un anfitrión, distintos tipos de invitados

Home Assistant OS corre en una máquina virtual. Se comporta como un equipo dedicado, con su propio sistema operativo y los complementos de los que depende la casa. Plex y Scrypted tienen cada uno su contenedor Linux. Otro contenedor corre Docker y sus servicios web, desde Paperless e Immich hasta algunas herramientas chicas.

Una máquina virtual incluye un sistema operativo invitado completo. Un contenedor comparte el kernel Linux del anfitrión, pero mantiene separadas sus aplicaciones y su sistema de archivos. No hace falta convertir esto en una competencia. Home Assistant OS encaja bien como máquina virtual; los servicios Linux más livianos se llevan bien con contenedores. El acceso al hardware y el descubrimiento de dispositivos en la red también influyen.

Se parece más a tener habitaciones separadas que casas separadas. Cada servicio tiene un límite propio, así una actualización tiene menos chances de enredar a otro. Pero todos comparten procesador, memoria, almacenamiento y fuente de alimentación. Si la mini PC se detiene, se detienen todos los invitados. La virtualización no transforma una caja en alta disponibilidad. Solo me permite ordenarla mejor.

## Un poco de orden y algo más de trabajo

Separé los servicios principales para saber qué pertenece a cada cosa. El LXC de Docker agrupa los proyectos Compose. Home Assistant se puede respaldar como equipo propio. Plex ve los montajes de medios que necesita, no todas las carpetas del NAS. Scrypted tiene el acceso a dispositivos que necesita para procesar video.

El costo es otra capa para entender. Si un servicio no llega a una carpeta, el problema puede estar en Docker, el LXC, el anfitrión Proxmox o el montaje de red. El aislamiento aclara los límites, pero no hace desaparecer la resolución de problemas. Les pone una dirección más precisa.

La mini PC ahora se comporta como un pequeño rack de servidores, una frase bastante graciosa para una caja más chica que un libro de bolsillo. En la próxima entrega voy a mover Home Assistant a una máquina virtual, con un plan para volver a prender las luces si algo sale mal.
