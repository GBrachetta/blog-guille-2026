---
author: Guillermo Brachetta
title: "Mudar Home Assistant sin que la casa se olvide de todo"
description: "Cómo mudé Home Assistant a otra máquina: copia, misma dirección de red, restauración, pruebas y un camino de vuelta por si salía mal."
slug: mudar-home-assistant-sin-olvidos
translationOf: moving-home-assistant-without-forgetting
pubDatetime: 2027-01-20T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/20.png
---

![Instrucciones de armado sin palabras: la casita pasa del equipo viejo a un disco y de ahí al nuevo, y al final sobra un tornillo](@/assets/images/2027-01/20.png)

Ya les conté (con lujo de detalles, me temo) todo lo que hace Home Assistant en casa. Hoy toca algo menos vistoso: cómo mudarlo de una computadora a otra sin tener que enseñarle todo de nuevo.

Hasta ahora vivía en una máquina virtual en el Synology. La idea era pasarlo a otra máquina virtual, en Proxmox, en la mini PC. Mudarlo y nada más: no era el momento de ponerme a rediseñar tableros y automatizaciones con la cocina a oscuras.

## La copia es la parte fácil

Desde Home Assistant hice una copia completa y la descargué antes de tocar nada. Después apagué la máquina virtual vieja y le desactivé el arranque automático. Parece un detalle, pero es importantísimo: si se prenden las dos a la vez, tenés dos Home Assistant diciendo que son el mismo en la misma red, y eso no termina bien.

En Proxmox creé la máquina nueva, con Home Assistant OS, cuatro núcleos virtuales, 4 GB de memoria y un disco virtual de 64 GB. En la red le di la misma dirección reservada que tenía la anterior. Recién con la reserva apuntando a la máquina nueva la prendí y restauré la copia.

Con la dirección de siempre, los aparatos y las integraciones lo iban a buscar donde lo habían encontrado toda la vida. Eso ayuda, pero no garantiza nada, así que me puse a revisar: los tableros, el acceso desde afuera, Zigbee, Thread y una lámpara de verdad. Que el botón del tablero diga que está prendida tranquiliza. Que se prenda la lámpara tranquiliza bastante más.

## Por si había que volver

La máquina vieja quedó apagada pero intacta hasta que me convencí de que la nueva andaba bien. Si algo salía mal, volver era fácil, y lo había pensado así a propósito: apagar la nueva, devolverle la dirección a la vieja y prenderla otra vez. Nada de cirugías heroicas a media tarde.

Al final tardé más en planear la mudanza que en hacerla. Casi todo el trabajo fue poner los pasos en orden: copiar, apagar la vieja, crear la nueva, pasarle la dirección, restaurar y probar lo que usamos todos los días.

Ahora Home Assistant comparte la mini PC con otros servicios, pero tiene su propio sistema y sus propios recursos. La casa ni se enteró de que se había mudado. Ésa era la idea.
