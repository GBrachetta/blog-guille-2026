---
author: Guillermo Brachetta
title: "La NAS no necesitaba reemplazo. Necesitaba una compañera"
description: "Por qué sumé una mini PC GEEKOM al lado de mi NAS Synology y le di a cada equipo un trabajo más adecuado."
slug: una-mini-pc-al-lado-de-la-nas
translationOf: a-mini-pc-beside-the-nas
pubDatetime: 2027-01-04T10:00:00+01:00
featured: false
draft: false
tags:
  - "tecnología"
  - "homelab"
ogImage: ../../../../assets/images/2027-01/04.png
---

![Un remolcador con una mini PC por cabina arrastra, con un cable de red, un carguero que lleva una NAS y pilas de cajas de archivo](@/assets/images/2027-01/04.png)

Un NAS es muy bueno siendo un NAS. Guarda archivos en silencio, responde cuando otro equipo se los pide y sigue trabajando mientras uno se olvida de que existe. Todo bien, hasta que empezás a pedirle a esa misma cajita de dos discos que sea servidor de archivos, de medios, de cámaras, de domótica y, ya que estamos, plataforma para cualquier aplicación que se te cruce.

El mío había acumulado varios sombreros. No se había prendido fuego, los discos no estaban organizando una rebelión y no necesitaba una historia dramática de reemplazo. Quería más espacio para correr servicios sin convertir al NAS en la única computadora responsable de todo.

Así que puse una mini PC GEEKOM IT12 al lado del Synology DS220+. La mini PC tiene un Intel Core i7-1280P, 32 GB de memoria y un disco NVMe de 1 TB. Ella se ocupa del cálculo. El NAS guarda los archivos grandes, las carpetas compartidas y las copias de seguridad. La separación suena simple porque lo es. También por eso me gusta.

## Dos equipos, dos trabajos

La mini PC corre Proxmox, que me permite separar servicios en máquinas virtuales y contenedores. Home Assistant, Plex, Scrypted y los servicios de Docker ahora viven ahí. El NAS sigue guardando los medios y ofrece almacenamiento por red a los servicios que lo necesitan.

Cada equipo tiene un trabajo más claro. La mini PC se ocupa de lo que usa procesador, memoria y los gráficos Intel. El NAS se ocupa de los discos, los archivos y las copias de seguridad. Si quiero sumar una aplicación, no tengo que reconstruir el archivo que ya guarda mis cosas.

Hay un costo. Ahora los servicios dependen de la conexión de red entre dos equipos. Si el NAS no está disponible, las aplicaciones que usan sus archivos lo sienten. Si la mini PC no está disponible, varios servicios se caen aunque los archivos sigan seguros en el NAS. No eliminé las fallas; hice más visibles las dependencias.

## La cajita no es toda la historia

Una mini PC parece una forma ordenada de montar un homelab porque ocupa menos espacio que una computadora de escritorio. Pero la decisión útil no fue el tamaño. Fue decidir qué corre en cada equipo y qué pasa cuando una parte no está disponible.

El NAS no necesitaba jubilarse. Necesitaba una compañera que hiciera el trabajo pesado mientras él mantenía los archivos en orden. En la próxima entrega voy a contar cómo Proxmox hace que una sola cajita se comporte como varios servidores separados, sin fingir que una computadora física son varias independientes.
