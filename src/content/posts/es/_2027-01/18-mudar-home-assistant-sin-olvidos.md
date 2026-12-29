---
author: Guillermo Brachetta
title: "Mudar Home Assistant sin que la casa se olvide de todo"
description: "Una migración cuidadosa de Home Assistant: copia reciente, cambio de identidad de red, restauración, pruebas y vuelta atrás posible."
slug: mudar-home-assistant-sin-olvidos
translationOf: moving-home-assistant-without-forgetting
pubDatetime: 2027-01-18T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/18.png
---

![Instrucciones de armado sin palabras: la casita pasa del equipo viejo a un disco y de ahí al nuevo, y al final sobra un tornillo](@/assets/images/2027-01/18.png)

Ya escribí sobre lo que hace Home Assistant en casa. Esta vez me interesa una pregunta menos vistosa: cómo mudarlo de una computadora a otra sin tener que enseñarle todo de nuevo.

La vieja máquina virtual de Home Assistant OS vivía en el Synology. La nueva iba a vivir en Proxmox, en la mini PC. La idea era mudar el sistema, no rediseñar cada tablero y automatización mientras esperaba frente a una cocina a oscuras.

## La copia es la parte fácil

Hice una copia completa y reciente desde Home Assistant, y la descargué antes de tocar la máquina virtual anterior. Después apagué esa VM y desactivé su inicio automático. Ese último detalle importa. Dos copias de Home Assistant usando la misma identidad de red pueden entrar en una competencia bastante confusa.

En Proxmox creé una nueva VM de Home Assistant OS con cuatro núcleos virtuales, 4 GB de memoria y un disco virtual de 64 GB. Durante la configuración, le asigné la misma dirección de red reservada que usaba la instancia anterior. Actualicé la reserva para que apuntara a la VM nueva y recién entonces la inicié y restauré la copia.

La dirección conocida permitía que los dispositivos y las integraciones encontraran el servicio como antes. No garantizaba que todo funcionara. Después de restaurar, revisé los tableros, el acceso a la nube, las conexiones de Zigbee y Thread y una luz real. Tocar un botón en el tablero tranquiliza. Ver que la luz efectivamente responda, más.

## Dejar preparada la vuelta atrás

Dejé la VM vieja intacta y apagada hasta quedar conforme con la nueva. Si la restauración salía mal, el retroceso era sencillo a propósito: detener la VM nueva, devolver la reserva de red a la anterior y volver a iniciarla. Nada de cirugía heroica a mitad de la tarde.

La mudanza llevó menos tiempo que la planificación. Así suele verse el trabajo cuidadoso. La mayor parte del esfuerzo estuvo en ordenar los pasos: copia, apagar la instancia vieja, crear la nueva, mover la dirección, restaurar y probar lo que importa en el día a día.

La nueva VM de Home Assistant comparte la mini PC con otros trabajos, pero conserva su propio sistema y sus recursos. La casa no tenía por qué enterarse de dónde se había mudado el software. Esa era la idea.
