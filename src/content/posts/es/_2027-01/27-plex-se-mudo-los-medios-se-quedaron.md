---
author: Guillermo Brachetta
title: "El servidor de medios se mudó. Las películas no."
description: "Plex pasó del NAS a su propio contenedor en Proxmox, y las películas ni se movieron."
slug: plex-se-mudo-los-medios-se-quedaron
translationOf: plex-moved-media-stayed-put
pubDatetime: 2027-01-27T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/27.png
---

![Afiche de cine italiano, "Via col NAS": la mini PC proyecta la película y los rollos siguen guardados en el NAS](@/assets/images/2027-01/27.png)

Cuando mudé Plex, las películas se quedaron donde estaban. Mudarlas también habría convertido un cambio chico en un fin de semana entero mirando una barra de progreso, y el Synology podía seguir guardándolas sin ningún problema.

Plex vive ahora en su propio contenedor Linux, en la mini PC. Al principio los videos siguieron todos en el NAS, y el contenedor los veía por la red, a través de NFS. Plex arma el catálogo y reproduce. El NAS pone las películas. Era justo lo que buscaba: que cada uno haga lo que sabe hacer.

## Que Plex vea sólo lo suyo

Un contenedor no ve por arte de magia las carpetas del NAS, ni tampoco las del equipo donde corre. Primero monté las carpetas de películas en Proxmox y después le pasé al contenedor sólo las que Plex necesita. El resto del NAS no es asunto suyo.

También pensé en qué pasa cuando se corta la luz. El NAS puede tardar más en arrancar que la mini PC, así que configuré las carpetas para que se conecten recién cuando alguien las pide. De ese modo Proxmox no se queda esperando al NAS. Es una pavada de configuración, pero define si reiniciar te lleva un minuto o la mañana entera.

Con Plex ya andando en su casa nueva, reclamé el servidor desde mi cuenta y sincronicé el historial de lo que ya habíamos visto. Antes de apagar el viejo, revisé las bibliotecas y probé que las películas se reprodujeran. Los televisores no tenían por qué enterarse de nada.

Con el tiempo fui moviendo algunas cosas. Copié una selección de películas a un disco USB de 2 TB enchufado a la mini PC, así que Plex ahora lee de más de un lugar. Para darle su propio servidor no hizo falta mudar toda la colección ni meterla en el disco interno.

## Sin películas no hay cine

La base de datos de Plex, los afiches y el programa están en el disco de la mini PC. Las películas están repartidas entre el NAS y el disco USB. Es cómodo, pero Plex depende de los dos. Si falta uno, el servidor sigue prendido lo más campante, con la mitad del catálogo desaparecido. Que en el panel esté todo en verde no quiere decir que esa noche haya película.

Aun así me gusta, porque no tuve que copiar una colección enorme para mudar el programa que la ordena. Si un día tengo que armar el servidor de nuevo, las películas ni se tocan. La próxima mudanza es más delicada: las cámaras, que además tienen que seguir llevándose bien con HomeKit.
