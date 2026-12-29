---
author: Guillermo Brachetta
title: "1305 libros y ninguna excusa"
description: "De joven leía dos libros por semana. Para volver a eso mudé una biblioteca entera a un servidor propio, conecté un Kobo viejito y no leí una sola página en todo el día."
slug: 1305-libros-y-ninguna-excusa
translationOf: 1305-books-and-no-excuses
pubDatetime: 2027-01-01T10:00:00+01:00
featured: false
draft: false
tags:
  - dispositivos
  - software
  - homelab
ogImage: ../../../../assets/images/2027-01/01.png
---

![Un hombre lee en su Kobo, en un sillón, entre pilas de libros con telarañas, mientras una araña espía la pantalla](@/assets/images/2027-01/01.png)

De joven me leía dos libros por semana. No era un proyecto ni una meta, y nadie me daba una medallita por hacerlo. Terminaba uno y agarraba el siguiente, como quien come aceitunas.

Mi propósito para 2027 es volver a eso. (De dudoso cumplimiento, lo aclaro de entrada, así después nadie me viene a reclamar).

Porque leer, leo todo el día: errores, documentación, mensajes, y las opiniones de gente que no conozco sobre temas que no me importan. Lo que se me fue perdiendo es lo otro, eso de sentarse con un libro y levantar la vista una hora después sin saber bien dónde estás.

Una persona sensata habría agarrado un libro. Yo decidí que primero había que ordenar la biblioteca.

## El aparato ideal es el que no hace nada

Tengo un Kobo Aura H2O que ya tiene sus años. Es lento, la pantalla es en blanco y negro, y pasar de página lleva ese parpadeo tan particular de la tinta electrónica, como si el aparato tuviera que pensarlo.

Es perfecto. No le llegan mensajes, no vibra, y nadie me va a escribir ahí para preguntarme si vi el mail. En el teléfono, un libro compite con todo lo que inventó la humanidad para distraerte. En el Kobo, el libro compite con la nada, y aun así a veces le cuesta.

Lo único que le faltaba era una biblioteca a la altura.

## Una librería en el placard

Los lectores electrónicos vienen casados con una tienda. El Kobo, con la de Kobo, y el Kindle de Nina, con la de Amazon. Pero el Kobo tiene un secreto bastante simpático: en un archivo de configuración hay un renglón que le dice a qué dirección ir a buscar los libros. Si lo cambiás, va a otro lado.

```ini
[OneStoreServices]
api_endpoint=https://la-direccion-de-mi-servidor
```

Ahora el mío va a mi casa. Ahí corre BookOrbit, un programa gratuito que hace de biblioteca: guarda los libros con sus tapas, sus series y sus autores, y se los manda al Kobo cuando sincroniza. Lo que subrayo en el Kobo aparece después en el servidor. El Kobo, mientras tanto, sigue convencido de que está hablando con la tienda.

## El día en que no leí nada

La mudanza fue el 28 de diciembre, día de los Inocentes, que me parece una fecha muy adecuada.

El plan era simple: pasar los libros del programa viejo al nuevo, conectar el Kobo y sentarme a leer. Pero cuando tenés 1305 libros adelante, siempre hay algo que acomodar antes.

Hubo que traducir los géneros, porque los tenía mezclados. Hubo que calcular cuántas páginas tiene cada libro, un dato sin el cual, evidentemente, no se puede leer. Hubo que juntar la literatura argentina en una colección propia (158 libros, la patria primero). Y hubo que ocuparse de los autores.

Lo de los autores se me fue de las manos. El programa les busca solo una foto y una biografía, y a veces encuentra a otra persona con el mismo nombre. Guillaume Bigot, que está vivo y escribe en este siglo, figuraba como nacido en 1502. A Jeremy Taylor le había tocado la cara de un clérigo inglés del siglo XVII. No se puede leer tranquilo con semejante desorden en la casa, así que al final del día 391 autores tenían biografía nueva.

Páginas leídas hasta ese momento: cero.

## Me queda un minuto

Cuando por fin abrí un libro, apenas pasadas las primeras páginas, BookOrbit me informó con toda seriedad que me faltaba más o menos un minuto para terminarlo.

Me conmovió la confianza. Nadie había tenido tanta fe en mí desde el conservatorio.

El error era comprensible: si salteás la introducción o vas al índice, el programa cree que leíste todo lo que hay en el medio, y te toma por un genio. ¿Y qué hice yo, con el libro recién abierto en la mano? Lo cerré, me fui a mirar el código para entender de dónde salía la cuenta, y les escribí a los autores para proponerles una mejor. Ya que estaba, les pedí también que la lista de autores recuerde el orden por apellido, porque Borges va en la B, y encontrarlo en la J de Jorge es una falta de respeto.

Fue una tarde muy productiva. No avancé ni un capítulo.

## La cuenta que no había que hacer

Entonces cometí el error de hacer números. A dos libros por semana, como aquel muchacho, terminaría la biblioteca en doce años y medio, a mediados de 2039. A un libro por mes, que es lo que diría cualquiera que me conozca, la termino en 2135.

Entre una fecha y la otra hay casi un siglo, y en algún punto del medio estoy yo, con el Kobo en la mano.

Pero el que leía dos libros por semana tenía una ventaja que no es la edad ni el tiempo libre: jamás hizo esta cuenta. No sabía cuántas páginas le faltaban ni a qué velocidad iba. No tenía estadísticas, ni colecciones, ni un servidor. Tenía un libro, y cuando lo terminaba, tenía otro.

Así que el propósito oficial son dos por semana, y el plan verdadero es más modesto: el que está abierto. Cuando lo termine, el siguiente. Si en diciembre la cuenta no da ni de cerca, echaré mano del recurso que usa todo el mundo con los propósitos de Año Nuevo, que es no volver a mencionarlo.

La biblioteca ya está ordenada, los autores tienen su cara, los géneros están traducidos y Borges está en la B. Me quedé, técnicamente, sin excusas.

Salvo que la tipografía del Kobo se podría mejorar un poquito.
