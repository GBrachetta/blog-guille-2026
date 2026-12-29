---
author: Guillermo Brachetta
title: "¿Dónde guardás 25 años de fotos?"
description: "Immich corre en la mini PC, los originales viven en el NAS y, ya que estaba, me puse a limpiar la colección."
slug: donde-guardas-25-anos-de-fotos
translationOf: where-do-you-put-25-years-of-photos
pubDatetime: 2027-02-08T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/08.png
---

![Hoja de contactos de 35 mm marcada con lápiz graso: cuatro atardeceres iguales, un dedo, la luna diminuta, una maraña de cables, un clave y una torta de 25 años](@/assets/images/2027-02/08.png)

Una colección de fotos te pide dos cosas que no se llevan bien. Para buscar y navegar querés algo rápido, con la base de datos en un buen disco. Para guardar los originales querés lugar, muchísimo lugar, y en lo posible donde ya haya copias de seguridad. Meter todo en un solo disco es lo más fácil de explicar, pero no siempre es lo mejor.

Yo lo repartí. Immich corre en la mini PC, con su base de datos y la parte de aprendizaje automático, y usa el disco NVMe para la base y el índice de búsqueda. Los originales viven en el Synology y se leen por la red. La mini PC busca y prepara las vistas previas. El NAS guarda el tesoro.

## Tus fotos no son la base de datos

Uno se imagina que un servicio de fotos es una carpeta con fotos. En realidad hay una base de datos, miniaturas, un índice y, por último, las fotos, y cada cosa pide un disco distinto. Con la base en un disco rápido, recorrer la colección es ágil aunque los originales estén en el NAS. Eso sí: para abrir un original, la carpeta de red tiene que estar conectada.

También le pedí a Immich que ordene las importaciones nuevas en carpetas por año y mes. Para buscar sigo usando Immich, pero si un día no está, quiero poder abrir una carpeta y entender qué hay adentro sin llamar a un arqueólogo.

## Y ya que estábamos, a limpiar

Como en toda mudanza, aparecieron cosas. Había fotos RAW que ya tenían su JPEG al lado. Las revisé y mandé 1.088 a la papelera de Immich, unos 26 GB. Otras 2.497, alrededor de 66 GB, no tenían pareja: las convertí a JPEG, con sus metadatos, antes de sacar los originales de la colección.

No fue apretar un botón que dijera "limpiar todo". Miré qué había, qué tenía una copia que sirviera y qué quería conservar. Son mis fotos, y no pienso dejar que un programa decida solo cuáles sobran.

Me queda un pendiente: activar y probar la copia automática desde el iPhone. Hasta entonces tengo un muy buen lugar para guardar y buscar fotos, pero no un sistema que las copie solo mientras yo miro para otro lado. Prefiero decirlo antes de que me confíe. En la próxima entrega se corta la luz y vemos quién cuida todo esto.
