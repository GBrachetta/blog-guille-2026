---
author: Guillermo Brachetta
title: "Mudar las cámaras sin volver a configurar HomeKit"
description: "Cómo mudé Scrypted a su propio contenedor, restauré su configuración y le di acceso a los gráficos Intel para procesar video."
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

Los sistemas de cámaras no son difíciles porque tengan muchos botones. Son difíciles porque están conectados a muchas otras cosas. Scrypted hace de puente entre las cámaras, HomeKit, el descubrimiento en la red local y las aplicaciones con las que miramos la puerta. Al mudarlo, también hay que mudar esas relaciones.

Pasé Scrypted del Synology a su propio contenedor LXC en Proxmox. Antes de detener el servicio viejo, hice una copia de Scrypted. Restauré esa copia en la instancia nueva y revisé que volvieran las cámaras y las vinculaciones con HomeKit. Era mejor punto de partida que tratar el servidor nuevo como si estuviera vacío y vincular todo otra vez.

## Un carril propio para el video

Los gráficos Intel Iris Xe de la GEEKOM pueden ayudar con el video mediante Quick Sync. Scrypted necesita acceso al dispositivo gráfico del anfitrión, así que le pasé al contenedor el dispositivo correspondiente de /dev/dri. No es magia ni una GPU repartida a ciegas. Es un dispositivo concreto, visible para un contenedor concreto, junto con la configuración y los controladores necesarios.

Scrypted también usa la red del anfitrión. El descubrimiento de cámaras y HomeKit dependen de protocolos de red local que no siempre se comportan como el tráfico web común. Tener un contenedor dedicado mantiene Scrypted separado de los servicios generales de Docker y permite el tipo de descubrimiento que necesita.

La migración consistía sobre todo en conservar lo que ya funcionaba. Restauré la configuración y volvieron las cámaras y las vinculaciones con HomeKit. Probar la reproducción es un paso aparte, sobre todo antes de cambiar la calidad de las transmisiones. Dejé el cambio a la calidad máxima para una prueba cámara por cámara. No hay premio por subir la resolución de todas juntas si el resultado es una demostración doméstica de buffering.

## Primero restaurar, después ajustar

La lección importante fue separar la mudanza de la optimización. Primero trasladar el servicio y comprobar la configuración existente. Después cambiar la calidad de video o los ajustes de hardware, una variable por vez. Si algo falla, es más fácil saber si el problema vino de la mudanza o del ajuste nuevo.

Ahora Scrypted tiene su lugar en la mini PC, separado de Plex y del anfitrión de Docker. Igual depende de la misma computadora física, por supuesto. El próximo servicio lleva la pregunta del almacenamiento a otro terreno: una biblioteca de fotos necesita que la aplicación responda rápido, mientras que los originales necesitan un buen lugar donde vivir.
