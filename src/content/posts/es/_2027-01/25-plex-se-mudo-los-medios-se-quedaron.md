---
author: Guillermo Brachetta
title: "El servidor de medios se mudó. Las películas no."
description: "Plex pasó del NAS a su propio contenedor en Proxmox, mientras la biblioteca quedó en el almacenamiento de red."
slug: plex-se-mudo-los-medios-se-quedaron
translationOf: plex-moved-media-stayed-put
pubDatetime: 2027-01-25T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/25.png
---

![Afiche de cine italiano, "Via col NAS": el mini PC proyecta la película y los rollos siguen guardados en el NAS](@/assets/images/2027-01/25.png)

Cuando mudé Plex, no mudé las películas. Eso habría convertido una migración chica en un fin de semana larguísimo copiando archivos, y el Synology podía seguir guardando la biblioteca sin problema.

Plex ahora corre en su propio contenedor Linux en la mini PC. Cuando lo mudé por primera vez, los videos se quedaron en el NAS y se montaron en el contenedor por NFS. Plex indexaba y servía las reproducciones; el NAS aportaba los archivos grandes. Esa era la división que buscaba: poner el cálculo donde sirve y dejar el archivo donde ya funciona.

## Montar solo lo que Plex necesita

Un contenedor no ve automáticamente todas las carpetas del anfitrión ni del NAS. Monté las carpetas de medios en el anfitrión Proxmox y después pasé al contenedor de Plex solo los directorios que necesita. Así Plex accede a sus bibliotecas sin convertir todo el NAS en una carpeta compartida gigante.

También configuré los montajes para tolerar el orden de inicio. Después de un corte, el NAS puede tardar más que la mini PC en arrancar. Los montajes automáticos de red permiten que las carpetas aparezcan cuando hacen falta, sin exigir que el NAS esté listo antes que el anfitrión. Es un detalle chico con bastante influencia en si reiniciar termina siendo un proyecto para toda la mañana.

Cuando Plex arrancó en el nuevo anfitrión, reclamé el servidor y sincronicé el historial de reproducción desde mi cuenta. Revisé las bibliotecas y la reproducción antes de apagar el servidor viejo. Las aplicaciones del televisor no tenían por qué enterarse de que el servidor se había mudado.

Desde entonces, el almacenamiento fue cambiando. Más adelante copié una biblioteca de películas seleccionada a un disco USB de 2 TB conectado a la mini PC. Ahora Plex lee desde más de un lugar. No hacía falta mudar todo el archivo ni ponerlo entero en el NVMe interno para darle a Plex su propio servidor.

## Los archivos siguen siendo lo importante

La base de datos de Plex, los afiches y el proceso del servidor usan ahora el almacenamiento local de la mini PC. Los medios están repartidos entre el almacenamiento de red y el disco USB conectado. Es cómodo, pero significa que Plex depende de que ambos montajes estén disponibles. Si desaparece cualquiera de los dos, el servidor puede seguir encendido aunque una parte de la biblioteca no esté. Un proceso en verde no garantiza una noche de películas.

Me gusta esta disposición porque evita copiar un archivo enorme solo para mudar la aplicación que lo indexa. El servidor se puede reconstruir por separado de los medios. La próxima pregunta es cuánto de este enfoque sirve para un servicio que necesita descubrir cámaras y conservar las vinculaciones con HomeKit.
