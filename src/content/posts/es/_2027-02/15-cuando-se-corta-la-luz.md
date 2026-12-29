---
author: Guillermo Brachetta
title: "Cuando se corta la luz, los servidores necesitan un plan"
description: "Un UPS, un NAS que avisa, un Proxmox que se apaga con calma y una mini PC que vuelve sola. En teoría."
slug: cuando-se-corta-la-luz
translationOf: when-the-power-goes-out
pubDatetime: 2027-02-15T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/15.png
---

![Tablero de partidas de una estación alemana en pleno corte de luz: Plex, Immich y los demás servicios salen en orden, y el NAS es el último tren](@/assets/images/2027-02/15.png)

El peor momento para descubrir que no tenés un plan para los cortes de luz es durante un corte de luz. Sobre todo si de una sola computadora dependen la domótica, las cámaras, las películas y los documentos.

El mío empieza en el UPS, la batería que mantiene todo prendido un rato más. Está conectado por USB al Synology, que ya sabe cuándo la batería está por agotarse. Así que activé en el NAS el servidor de Network UPS Tools (NUT, para los amigos) y puse a Proxmox a escucharlo por la red. Si el NAS avisa que queda poca batería, Proxmox debería apagar con calma las máquinas virtuales y los contenedores, y después apagarse él.

Para la vuelta, configuré el BIOS de la mini PC para que se encienda sola cuando regresa la corriente. O sea que el UPS da tiempo para irse con dignidad y el BIOS se ocupa de volver.

## El último apaga la luz

El orden importa, porque los servicios dependen unos de otros. Plex e Immich usan archivos que están en el NAS. Home Assistant maneja la casa. En Docker hay unas cuantas aplicaciones más. Primero se tienen que ir todos ellos y recién después el NAS, que es el que tiene los archivos. A la vuelta es al revés: conviene que el NAS ya esté despierto cuando los demás empiecen a pedirle cosas.

Las copias que hace Proxmox todas las noches también van al Synology. Ayudan, pero no reemplazan las copias de cada aplicación, ni la prueba de restaurar una. Que el backup diga que terminó bien no quiere decir que sirva. Eso lo sabés el día que lo restaurás.

## Ahora viene la confesión

Está todo configurado: NUT, el apagado y el encendido automático. Lo que no hice todavía, al momento de escribir esto, es probarlo. Me faltan un corte simulado y una restauración de verdad. Así que puedo contarles el plan, pero no jurarles que funciona.

No es el final más épico para una serie sobre servidores hogareños, pero es el más honesto. Tener muchos servicios corriendo en una caja diminuta queda muy lindo para contarlo. Lo que importa es saber qué depende de qué, tener cómo volver si algo se rompe y no andar diciendo que algo funciona cuando todavía no lo probaste.
