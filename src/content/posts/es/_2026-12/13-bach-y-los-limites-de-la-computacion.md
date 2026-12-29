---
author: Guillermo Brachetta
title: "Bach y los límites de la computación"
description: "En el Contrapunctus VII, Bach estira, da vuelta y encima un mismo sujeto de fuga. Las cuentas las hace cualquiera. Que suene a música es otro cantar."
slug: bach-y-los-limites-de-la-computacion
translationOf: bach-and-the-limits-of-computation
pubDatetime: 2026-12-13T10:00:00+01:00
featured: false
draft: false
tags:
  - música
  - software
ogImage: ../../../../assets/images/2026-12/13.png
---

![Molde de costura plegado con el sujeto del Contrapunctus VII en tres talles, S, M y L, y una línea para doblar y obtener el inversus. Las instrucciones dicen: cortar cuatro voces, dejar margen para los adornos](@/assets/images/2026-12/13.png)

Desconfío un poco de una música que podés dar vuelta, estirar, achicar y poner a convivir con varias copias de sí misma sin que se venga todo abajo.

Para un programador, eso es un sistema bien diseñado. Para un contrapuntista, es un martes cualquiera. En _El arte de la fuga_, Johann Sebastian Bach agarra un solo sujeto y le hace de todo. El _Contrapunctus VII_ es un lugar ideal para espiar cómo funciona la maquinaria, porque el título ya te avisa a qué se juega: _per augmentationem et diminutionem_, por aumentación y disminución.

Dicho en latín asusta, pero las operaciones son bastante simples. La aumentación alarga las notas. La disminución las acorta. La inversión da vuelta la dirección de los intervalos (lo que subía, baja). Y en el _stretto_ una voz entra con el sujeto antes de que la anterior haya terminado de decir lo suyo, como en cualquier sobremesa argentina. Hasta ahí, las reglas. La música es lo que pasa cuando Bach las mete a todas juntas en cuatro voces y con el tiempo contado.

## Un sujeto en varios talles

Antes de seguir, conviene separar al sujeto de sus versiones. En la partitura, _rectus_ es el sujeto en su dirección habitual, e _inversus_ es su inversión melódica. Ojo, que Bach no pone la hoja patas para arriba. Lo que se da vuelta es el contorno: donde la melodía subía, ahora baja, y las notas exactas se acomodan a la tonalidad.

Las otras dos operaciones tocan la duración. Si una negra se convierte en blanca, tenés una aumentación al doble. Si se convierte en corchea, una disminución a la mitad. Las notas pueden ser las mismas, lo que cambia es cuánto tardan en pasar.

Lo lindo es que el _Contrapunctus VII_ ya arranca con el sujeto transformado. Empieza el tenor, en disminución. En el compás 2 entra la soprano con el sujeto invertido en sus valores normales, en el 3 la sigue el contralto con una versión invertida y además disminuida, y en el 5 aparece el bajo con el sujeto aumentado. O sea que Bach no te presenta primero un tema prolijito para después decorarlo. En cinco compases ya te sentó a la mesa a media familia. [Este análisis basado en la partitura detalla las primeras entradas y sus transformaciones](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

## La misma línea, cuatro veces más larga

El Re con el que empieza el tenor es una negra. Mucho después, en el compás 50, la soprano retoma esa misma línea una octava más arriba y con cada nota cuatro veces más larga. Lo que el tenor despachó en dos compases, a la soprano le lleva ocho (nadie la apura).

![El tenor inicial en los compases 1–2 y la soprano aumentada en los compases 50–57, mostrados por separado.](../../../../assets/images/2026-12/bach-contrapunctus-vii.png)

_El tenor en los compases 1–2 y la soprano en los compases 50–57. Acá las dos líneas están solas, para que se vea mejor el parentesco._

Dentro de esta fuga la relación es clarísima: la entrada de la soprano dura cuatro veces lo que dura la del tenor. Para describirla ni siquiera hace falta meterse con lo que el sujeto venía haciendo en las fugas anteriores.

Hasta una ligadura sirve para comprobarlo. En el tenor, el primer Fa del compás 2 es una negra ligada a una semicorchea: cinco semicorcheas en total. En la soprano, ese mismo Fa es una redonda ligada a una negra, entre los compases 56 y 57: veinte semicorcheas. Cinco por cuatro, veinte. La cuenta cierra. (La segunda nota de la ligadura no se vuelve a tocar, solo prolonga el sonido).

Todo esto lo puede hacer un programa muy cortito. Acá cada nota es un par de números: la altura MIDI y la duración, medida en semicorcheas. Al Fa ligado lo anoto como una sola nota, porque al código le interesa cuánto suena y no cómo se dibuja.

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

La función le hace lo mismo a cada nota de la lista. Si a una altura MIDI le sumás doce, sube una octava. Si multiplicás la duración por cuatro, tenés la relación entre las dos líneas. Python no tiene la menor idea de que eso es una soprano, ni de que Bach la escribió en el compás 50. Hace lo que le dicen y listo. Por eso me gusta el ejemplo: te muestra la transformación desnuda y te deja a vos la pregunta interesante, que es por qué eso funciona como música.

También podés escribir una función para la inversión, que refleja las alturas alrededor de un eje:

```py
def invert_chromatically(events, axis):
    return [(2 * axis - pitch, duration) for pitch, duration in events]

inverted = invert_chromatically(tenor, axis=62)
```

Pero atención, que eso es una inversión cromática exacta y no la línea que escribió Bach. En la partitura, la inversión tiene que vivir dentro de una tonalidad, y a veces hay que retocar algún intervalo para que no desentone. El código da vuelta cada semitono con una obediencia admirable. Decidir qué notas pertenecen a la tonalidad ya es asunto de músicos.

## Cuando se ponen a hablar todos juntos

Con el _stretto_ la cosa se pone más interesante. En lugar de esperar a que una voz termine con el sujeto, Bach hace entrar a otra en el medio. En el cuarto _stretto_, el contralto empieza en el compás 23 con el sujeto disminuido. Una negra después entra el tenor con una versión aumentada. Y a mitad del compás 24 se suma la soprano, invertida y disminuida. Son tres versiones del mismo sujeto sonando a la vez, cada una con su propia velocidad y su propio rumbo. [El análisis de la partitura lo identifica como el _stretto_ a tres voces de la fuga](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

¿Se puede describir eso con un programa? Sí, sin mayor drama. Cada voz es una lista de notas con su momento de entrada, su altura y su duración. Estirás las duraciones, reflejás los intervalos y ponés cada entrada en su lugar. Para este pasaje, contemos en semicorcheas desde el principio del compás 23:

```py
quarter_note = 4
bar = 4 * quarter_note

entry_offsets = {
    "alto": 0,
    "tenor": quarter_note,
    "soprano": bar + bar // 2,
}
```

Los números que salen son 0, 4 y 24: arranca el contralto, una negra después entra el tenor, y a mitad del compás 24 llega la soprano. Ese diccionario es una planilla de horarios. Te dice a qué hora llega cada uno, pero no si se van a llevar bien.

Y llevarse bien es, justamente, el contrapunto. Las voces tienen que tener sentido mientras suenan todas al mismo tiempo. Entre ellas se arman consonancias y disonancias, las disonancias tienen que resolver en algún lado, y cada línea tiene que poder cantarse sola y además sostener la armonía del conjunto. Un programa puede hacer todas las cuentas bien y entregarte algo francamente espantoso. Tiene razón como la tiene el que en una cena divide la cuenta hasta el último centavo: el cálculo es impecable, pero nadie lo vuelve a invitar.

## El sujeto no se queda quieto

La fuga tampoco es una muestra de trucos sueltos, con una pausa después de cada uno para que aplaudas. Bach organiza la música en seis _stretti_, y el sujeto, en alguna de sus versiones, está presente casi todo el tiempo. Un análisis de la partitura encuentra apenas unos ratitos sin él: parte del compás 18, los compases 32–34 y los cuatro de la coda. Mientras tanto, el sujeto aumentado va pasando del bajo al tenor, del tenor al contralto y del contralto a la soprano, como quien sube una escalera sin ningún apuro. [Acá podés ver el esquema de los seis _stretti_](https://www.teoria.com/es/articulos/kdf/VII/), y [las notas de una grabación en órgano](https://cdn.naxosmusiclibrary.com/sharedfiles/booklets/GOT/booklet-G-49278-2.pdf#page=8) describen esas cuatro entradas aumentadas como mojones en medio de un contrapunto muy denso.

Y esas notas largas no están ahí de adorno, apoyadas arriba de la música rápida como una regla olvidada en un escritorio. Son parte del tejido. Una voz sostiene la versión amplia del sujeto mientras las otras se entretienen con las cortas, y más tarde le toca a otra hacerse cargo de la línea larga. Vos escuchás que el mismo material cambia de peso y de registro, y sin embargo lo seguís reconociendo.

## Hasta dónde llega el código

Un programa sirve para poner las transformaciones sobre la mesa. Te puede mostrar que una línea dura cuatro veces más que otra, o que una melodía está invertida alrededor de un eje. Y se agradece, sobre todo cuando la partitura está cargada y hay varias versiones encimadas.

Pero todo modelo elige con qué quedarse. Nuestra listita de Python se queda con la altura y la duración, y deja afuera casi todo lo demás: la notación, las otras voces, la armonía, la afinación, el instrumento, y lo que decide el que toca sobre la articulación y el fraseo. Podés ir agregándole detalles, y el modelo va a ser cada vez más rico. La obra, igual, sigue siendo otra cosa.

Lo admirable de Bach no es que sepa transformar un sujeto. Es que después de tanto manoseo sigas escuchando a la misma familia, y que cada versión nueva cambie el equilibrio de todo el conjunto. La cuenta es fácil. El criterio musical es lo que no hay manera de meter en una función de una sola línea.

Una fuga tiene estructura, y parte de esa estructura se puede modelar. Pero no es un algoritmo que está ahí esperando que alguien apriete _Enter_. El código puede seguir las notas. La última palabra la sigue teniendo Bach.

_Partitura: J. S. Bach, *Contrapunctus VII*, BWV 1080/7, compases 1–2 y 50–57. La numeración sigue la [edición Breitkopf & Härtel (1885), transcripta por Mutopia](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=736). Las alturas y duraciones del fragmento se cotejaron con la [codificación Humdrum de Craig Sapp](https://github.com/craigsapp/art-of-the-fugue/blob/main/kern/artfugue-007.krn)._

_El detalle de las primeras entradas y del *stretto* de los compases 23–24 sigue [un estudio de la autosimilitud rítmica en la fuga basado en la partitura](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download). El esquema de los seis *stretti* y los pasajes donde el sujeto se interrumpe sigue [el análisis de José Rodríguez Alvira](https://www.teoria.com/es/articulos/kdf/VII/)._
