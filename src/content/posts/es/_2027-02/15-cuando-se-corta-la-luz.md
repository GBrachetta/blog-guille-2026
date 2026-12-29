---
author: Guillermo Brachetta
title: "Cuando se corta la luz, los servidores necesitan un plan"
description: "Un servidor UPS en Synology, NUT en Proxmox, apagado ordenado de invitados y reinicio automático forman mi plan ante un corte."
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

Un corte de luz es un momento bastante incómodo para descubrir que la computadora que maneja la domótica, las cámaras, el servidor de medios y el archivo de documentos no tiene un plan de apagado.

El UPS se conecta por USB al Synology. El NAS ya sabe cuándo la batería está por agotarse, así que activé su servidor de Network UPS Tools y configuré Proxmox como cliente. Proxmox consulta al NAS por la red local. Si el UPS informa batería baja, el anfitrión debería detener ordenadamente a los invitados y después apagarse.

Cuando vuelve la electricidad, el BIOS de la mini PC está configurado para encenderse al restablecerse la corriente. La idea es sencilla: el UPS da tiempo para apagar todo en orden; el BIOS vuelve a encender el equipo cuando el suministro se estabiliza. El NAS es el dispositivo que informa el estado del UPS mientras los invitados se apagan.

## El orden de apagado importa

Los servicios no están todos aislados. Plex e Immich usan archivos guardados en el NAS. Home Assistant controla la casa. Docker contiene varias aplicaciones más. El apagado tiene que detener a los invitados antes de apagar el almacenamiento del que dependen. Al volver, conviene que el NAS esté disponible antes de que arranquen los servicios que usan sus carpetas.

Las copias nocturnas de Proxmox también se guardan en el Synology. Son una capa útil para recuperarse, pero no reemplazan las copias propias de cada aplicación ni una prueba de restauración. Que un trabajo de backup termine bien todavía no demuestra que pueda restaurar un servicio funcionando.

## Configurado no significa probado

Dejé configurados el cliente NUT, el comportamiento de apagado y el encendido automático. Al momento de escribir esto, todavía tengo pendientes una prueba controlada de apagado y una prueba de restauración. Hasta hacerlas puedo describir el plan, pero no afirmar que lo vi sobrevivir a un corte simulado.

Quizás no sea el final más emocionante para una serie de homelab, pero sí el más útil. La confiabilidad no se mide por la cantidad de servicios corriendo en una computadora diminuta. Se trata de saber qué depende de qué, tener una forma de recuperarse y ser honesto sobre qué partes se probaron de verdad.
