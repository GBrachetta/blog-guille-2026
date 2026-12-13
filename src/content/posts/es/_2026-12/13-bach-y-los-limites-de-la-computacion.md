---
author: Guillermo Brachetta
title: "Bach y los límites de la computación"
description: "En el Contrapunctus VII, Bach estira, invierte y superpone un sujeto de fuga. Las cuentas son fáciles; hacer que suene a música, no tanto."
slug: bach-y-los-limites-de-la-computacion
pubDatetime: 2026-12-13T10:00:00+01:00
featured: false
draft: true
tags:
  - música
  - software
ogImage: ../../../../assets/images/2026-12/13.png
---

![Imagen](@/assets/images/2026-12/13.png)

Hay algo un poco sospechoso en una obra que se puede dar vuelta, estirar, comprimir y hacer convivir con varias versiones de sí misma sin que todo termine en un lío.

Para un programador, eso suena a sistema bien diseñado. Para alguien que trabaja el contrapunto, es martes. En _El arte de la fuga_, Johann Sebastian Bach toma un sujeto y lo somete a una cantidad notable de transformaciones. El _Contrapunctus VII_ es un buen lugar para mirar cómo funciona el mecanismo, porque el título ya anuncia el juego: _per augmentationem et diminutionem_, por aumentación y disminución.

Las palabras suenan más intimidantes que las operaciones. La aumentación alarga las notas. La disminución las acorta. La inversión cambia la dirección de los intervalos melódicos. El _stretto_ hace entrar una nueva versión antes de que termine la anterior. Son reglas claras. La música aparece cuando Bach hace que convivan en cuatro voces y en el mismo tiempo limitado.

## El sujeto viene en varios tamaños

Conviene distinguir el sujeto de sus distintas versiones. En la partitura, _rectus_ es el sujeto en su dirección habitual, mientras que _inversus_ es su inversión melódica. Eso no quiere decir que Bach dé vuelta una imagen de las notas. Cambia el contorno: un intervalo ascendente se corresponde con un movimiento descendente, con las alturas precisas acomodadas al contexto tonal.

Las otras dos operaciones cambian la duración. Si una negra pasa a ser una blanca, hay aumentación por un factor de dos. Si pasa a ser una corchea, hay disminución por un factor de dos. Las alturas pueden mantenerse mientras el sujeto ocupa más o menos tiempo.

El comienzo del _Contrapunctus VII_ ya presenta una versión transformada. El tenor empieza con el sujeto disminuido. En el compás 2, la soprano entra con el sujeto invertido en sus valores habituales, y el contralto la sigue en el compás 3 con una versión invertida y disminuida. En el compás 5 entra el bajo con el sujeto aumentado. Bach no presenta primero un tema prolijo y después se pone a decorarlo. Casi enseguida empieza a armar una familia de formas relacionadas. [Un análisis basado en la partitura identifica estas primeras entradas y sus transformaciones](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

## Una línea, cuatro veces más larga

El re inicial del tenor es una negra. Más adelante, en el compás 50, la soprano retoma la línea correspondiente una octava más arriba y con cada nota cuatro veces más larga. Lo que al tenor le lleva dos compases, a la soprano le lleva ocho.

![El tenor inicial en los compases 1–2 y la soprano aumentada en los compases 50–57, mostrados por separado.](../../../../assets/images/2026-12/bach-contrapunctus-vii.png)

_El tenor de los compases 1–2 y la soprano de los compases 50–57. El fragmento aísla las líneas para que la relación se vea mejor._

Dentro de esta fuga, la relación es clara: la entrada de la soprano dura cuatro veces más que la entrada inicial del tenor. Podemos describir esa transformación sin traer a cuento las apariciones del sujeto en las fugas anteriores.

Hasta una ligadura sirve como prueba. En el tenor, el primer fa del compás 2 es una negra ligada a una semicorchea, cinco semicorcheas en total. En la soprano, ese fa pasa a ser una redonda ligada a una negra entre los compases 56 y 57: veinte semicorcheas. La segunda nota escrita prolonga el sonido; no vuelve a atacarse.

Un programa sencillo puede reproducir los cambios de duración y altura. Acá represento cada nota con su altura MIDI y su duración en unidades de semicorchea. Junto el fa ligado en un solo evento porque el código modela cuánto dura el sonido, no cómo se dibuja la ligadura en la partitura.

```py
# Cada par es (altura MIDI, duración en unidades de semicorchea).
# El fa ligado es un solo evento sonoro de 4 + 1 unidades.
tenor = [
    (62, 4), (69, 3), (67, 1), (65, 3), (64, 1), (62, 4),
    (61, 4), (62, 3), (64, 1), (65, 5), (67, 1), (65, 1), (64, 1),
]

def transform(events, duration_factor=1, semitones=0):
    return [
        (pitch + semitones, duration * duration_factor)
        for pitch, duration in events
    ]

soprano = transform(tenor, duration_factor=4, semitones=12)
```

La función aplica las mismas dos operaciones a cada evento de la lista. Sumar doce a una altura MIDI la sube una octava; multiplicar la duración por cuatro da la relación entre estas dos líneas. Python no sabe que esto es una soprano ni que Bach la escribió en el compás 50. Solo sigue las instrucciones. Ahí está lo útil del ejemplo: hace visible la transformación y después nos deja preguntar por qué funciona en la música.

También podríamos escribir una función de inversión. Esta refleja las alturas MIDI alrededor de un eje:

```py
def invert_chromatically(events, axis):
    return [(2 * axis - pitch, duration) for pitch, duration in events]

inverted = invert_chromatically(tenor, axis=62)
```

Eso modela una inversión cromática exacta, no transcribe la línea de Bach. En la partitura, la inversión tiene que funcionar dentro de un contexto tonal, donde puede hacer falta ajustar los intervalos correspondientes. El código puede invertir la dirección de cada intervalo de semitonos; decidir qué notas corresponden a la tonalidad es otra decisión musical.

## Cuando las transformaciones se superponen

El _stretto_ complica un poco más el asunto. En vez de esperar a que termine una entrada del sujeto, Bach hace entrar otra antes. En el cuarto _stretto_, el contralto presenta el sujeto disminuido en el compás 23. Una negra después entra el tenor con una versión aumentada. A mitad del compás 24, la soprano agrega una versión invertida y disminuida. Ahora se mueven tres entradas a la vez, cada una con una combinación distinta de dirección y duración. [El análisis de la partitura identifica este pasaje como un _stretto_ de tres voces](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

Es un buen momento para comparar esto con un programa. Podemos describir cada voz como una lista de eventos con tiempo de entrada, altura y duración. Podemos escalar duraciones, reflejar los intervalos y ubicar las entradas en distintos momentos. Para este pasaje, contemos el tiempo en semicorcheas desde el comienzo del compás 23:

```py
quarter_note = 4
bar = 4 * quarter_note

entry_offsets = {
    "alto": 0,
    "tenor": quarter_note,
    "soprano": bar + bar // 2,
}
```

Los desplazamientos son 0, 4 y 24 semicorcheas: primero entra el contralto, una negra después el tenor, y a mitad del compás 24 se suma la soprano. Ese diccionario es un cronograma. Nos dice cuándo empieza cada entrada, pero no si sus notas forman buen contrapunto.

Pero todavía no es buen contrapunto. Las voces tienen que funcionar juntas mientras suenan al mismo tiempo. Sus intervalos forman consonancias y disonancias; las disonancias necesitan encontrar una salida; cada línea tiene que ser cantable y, a la vez, aportar a la armonía general. Un programa que resuelve bien las cuentas puede producir algo francamente desagradable. Puede tener razón del mismo modo que una planilla puede tener razón sobre una cena y aun así no volver a recibir invitación.

## El sujeto sigue en movimiento

La fuga no es una serie de demostraciones aisladas, cada una seguida por una pausa cortés. Bach organiza la música en seis _stretti_, y las versiones transformadas del sujeto recorren casi toda la obra. Un análisis señala apenas algunos tramos breves sin el sujeto: parte del compás 18, los compases 32–34 y la coda final de cuatro compases. Además, el sujeto aumentado va pasando sucesivamente por el bajo, el tenor, el contralto y la soprano, como si la versión larga fuera subiendo por la textura. [El panorama basado en la partitura muestra los seis _stretti_](https://www.teoria.com/es/articulos/kdf/VII/), mientras que [las notas de programa para una grabación en órgano](https://cdn.naxosmusiclibrary.com/sharedfiles/booklets/GOT/booklet-G-49278-2.pdf#page=8) describen las cuatro entradas aumentadas como hitos dentro de ese contrapunto denso.

Las notas largas no quedan apoyadas encima de la música rápida como una regla sobre un escritorio. Se vuelven parte de ella. Una voz puede sostener una versión amplia del sujeto mientras las otras trabajan con formas más cortas. Más adelante, otra voz retoma la línea aumentada. Se reconoce la misma idea, aunque cambie su peso y su registro.

## Qué nos puede contar el código

Un programa puede dejar las transformaciones a la vista. Puede mostrar que una línea dura cuatro veces más que otra o que una secuencia de alturas invierte sus intervalos alrededor de un eje elegido. Es útil, sobre todo cuando la partitura está cargada y varias versiones se superponen.

Pero todo modelo elige qué conservar. Nuestra pequeña lista de Python guarda altura y duración. Deja afuera la notación, las otras voces, la armonía, la afinación, el instrumento y las decisiones del intérprete sobre articulación y fraseo. Si le agregamos esos detalles, el modelo se vuelve más rico. Sigue sin convertirse en la composición.

El logro de Bach no es solamente transformar un sujeto. Es hacer que las transformaciones sigan sonando como parte de una misma familia de ideas, mientras cada nueva versión cambia el equilibrio del conjunto. La cuenta es directa. El juicio musical es esa parte que se resiste a entrar en una función de una sola línea.

Una fuga tiene estructura, y podemos modelar algunas partes. Pero no es un algoritmo esperando que alguien lo ejecute. El código puede seguir las notas. La última palabra la tiene Bach.

_Partitura: J. S. Bach, *Contrapunctus VII*, BWV 1080/7, compases 1–2 y 50–57. La numeración sigue la [edición Breitkopf & Härtel (1885), transcripta por Mutopia](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=736). Las alturas y duraciones del fragmento se cotejaron con la [codificación Humdrum de Craig Sapp](https://github.com/craigsapp/art-of-the-fugue/blob/main/kern/artfugue-007.krn)._

_El detalle de las primeras entradas y del *stretto* de los compases 23–24 sigue [un estudio de la autosimilitud rítmica en la fuga basado en la partitura](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download). El esquema de los seis *stretti* y los pasajes donde el sujeto se interrumpe sigue [el análisis de José Rodríguez Alvira](https://www.teoria.com/es/articulos/kdf/VII/)._
