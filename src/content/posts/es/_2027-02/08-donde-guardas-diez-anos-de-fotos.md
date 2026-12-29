---
author: Guillermo Brachetta
title: "¿Dónde guardás diez años de fotos?"
description: "Immich corre en la mini PC, su base queda en NVMe y los originales viven en almacenamiento de red. Después llegó la limpieza del archivo."
slug: donde-guardas-diez-anos-de-fotos
translationOf: where-do-you-put-a-decade-of-photos
pubDatetime: 2027-02-08T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-02/08.png
---

![¿Dónde guardás diez años de fotos?](@/assets/images/2027-02/08.png)

Una biblioteca de fotos pide dos cosas que tiran para lados distintos. La aplicación quiere una base de datos rápida y un índice de búsqueda veloz. Los originales necesitan mucho espacio, idealmente en un lugar que ya tenga copias de seguridad. Poner todo en un solo disco es fácil de explicar, pero no siempre es la mejor disposición.

Instalé Immich con el servidor, la base de datos y los servicios de aprendizaje automático en la mini PC. La base y el índice usan el disco NVMe. Los originales viven en el Synology, montados por la red. La mini PC se ocupa de buscar y generar vistas previas; el NAS guarda la colección grande.

## La base de datos no es el archivo

Es fácil pensar que un servicio de fotos es una sola carpeta. En la práctica importan la base de datos, las miniaturas, el índice de aprendizaje automático y los archivos originales, y no todos necesitan el mismo tipo de almacenamiento. Una base rápida y local puede hacer que navegar sea ágil aunque los originales estén en un NAS. También significa que la aplicación necesita que el montaje de red funcione para abrir esos originales.

Activé las plantillas de almacenamiento de Immich para que las nuevas importaciones queden ordenadas por año y mes. Así los archivos también tienen una ubicación legible fuera de la aplicación. Immich sigue siendo el lugar para buscar y recorrer la colección, pero la estructura de carpetas no tiene por qué ser un secreto interno imposible de entender.

## El archivo necesitaba una limpieza

La mudanza también dejó a la vista lo desparramada que estaba la colección vieja. Algunos RAW ya tenían un JPEG correspondiente. Revisé esos pares y mandé 1.088 RAW emparejados, unos 26 GB, a la papelera de Immich. Otros 2.497 archivos RAW sin pareja, alrededor de 66 GB, se convirtieron a JPEG preservando sus metadatos antes de retirar los originales de la colección activa.

No fue apretar un botón que decía “limpiar todo”. Revisé qué había, qué tenía una copia utilizable y qué quería conservar. Una biblioteca de medios contiene datos personales; no conviene dejar que una deduplicación automática tome decisiones finales sin poder inspeccionarlas.

Hay una parte que todavía tengo pendiente: activar y probar la copia de seguridad en segundo plano desde la aplicación del iPhone. Hasta entonces, la biblioteca nueva sirve para archivar y buscar, pero no es un sistema de copia automática completamente desatendido. Conviene mantener clara esa diferencia. En la próxima entrega voy a mirar el servicio menos visible que protege todo el conjunto cuando se corta la luz.
