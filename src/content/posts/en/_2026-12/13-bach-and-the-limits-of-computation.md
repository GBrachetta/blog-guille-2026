---
author: Guillermo Brachetta
title: "Bach and the Limits of Computation"
description: "In Contrapunctus VII, Bach stretches, flips and piles up a single fugue subject. Anyone can do the sums. Making them sound like music is another matter."
slug: bach-and-the-limits-of-computation
pubDatetime: 2026-12-13T10:00:00+01:00
featured: false
draft: false
tags:
  - music
  - software
ogImage: ../../../../assets/images/2026-12/13.png
---

![A folded sewing pattern showing the subject of Contrapunctus VII in three sizes, S, M and L, with a fold line that produces the inversus. The instructions say: cut four voices, allow extra for ornaments](@/assets/images/2026-12/13.png)

I am a little suspicious of any music you can turn upside down, stretch, shrink and seat next to several copies of itself without the whole thing collapsing.

To a programmer, that is a well-designed system. To a contrapuntist, it is an ordinary Tuesday. In _The Art of Fugue_, Johann Sebastian Bach takes a single subject and does everything to it. _Contrapunctus VII_ is an ideal place to spy on the machinery, because the title already tells you what the game is: _per augmentationem et diminutionem_, by augmentation and diminution.

In Latin it sounds alarming, but the operations are fairly simple. Augmentation makes the notes longer. Diminution makes them shorter. Inversion flips the direction of the intervals (what went up now goes down). And in a _stretto_, one voice comes in with the subject before the previous one has finished saying its piece, as happens at any Argentine table after dinner. Those are the rules. The music is what happens when Bach throws them all together, in four voices and with the clock running.

## The subject comes in several sizes

Before going on, it helps to tell the subject from its versions. In the score, _rectus_ is the subject in its usual direction, and _inversus_ is its melodic inversion. Bach does not turn the page upside down, mind you. What gets flipped is the contour: where the melody climbed, it now descends, and the exact notes make themselves comfortable in the key.

The other two operations deal with time. If a quarter note becomes a half note, you have an augmentation to double the length. If it becomes an eighth note, a diminution to half. The notes can stay the same, they just take more or less time to go by.

The lovely part is that _Contrapunctus VII_ opens with the subject already in disguise. The tenor starts, in diminution. In bar 2 the soprano enters with the subject inverted, in its normal note values. In bar 3 the alto follows with a version that is inverted and diminished as well, and in bar 5 the bass arrives with the subject in augmentation. Any sensible host would introduce the theme first, nice and tidy, and decorate it later. Bach has half the family sitting at the table within five bars. [This score-based analysis maps the first entries and their transformations](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

## One line, four times longer

The D that opens the tenor line is a quarter note. Much later, in bar 50, the soprano picks up that same line an octave higher, with every note four times as long. What the tenor dispatched in two bars takes the soprano eight (nobody dares to rush her).

![The opening tenor in bars 1–2 and the augmented soprano in bars 50–57, shown in isolation.](../../../../assets/images/2026-12/bach-contrapunctus-vii.png)

_The tenor in bars 1–2 and the soprano in bars 50–57. The two lines are on their own here, so the family resemblance is easier to see._

Within this fugue the relationship could not be clearer: the soprano's entry lasts four times as long as the tenor's. To describe it, we don't even need to ask what the subject had been up to in the earlier fugues.

Even a tie lets you check the sums. In the tenor, the first F of bar 2 is a quarter note tied to a sixteenth: five sixteenths in total. In the soprano, that same F is a whole note tied to a quarter, across bars 56 and 57: twenty sixteenths. Five times four, twenty. The books balance. (The second note of the tie is not played again, it only prolongs the sound.)

A very short program can do all of this. Here, each note is a pair of numbers: its MIDI pitch and its duration, measured in sixteenth notes. I write the tied F as a single note, because the code cares about how long it sounds and has no opinion on how it is drawn.

```py
# Each pair is (MIDI pitch, duration in sixteenth-note units).
# The tied F is one sounding event lasting 4 + 1 units.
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

The function does the same thing to every note on the list. Add twelve to a MIDI pitch and it goes up an octave. Multiply the duration by four and you have the relationship between the two lines. Python has no idea that this is a soprano, or that Bach wrote it in bar 50. It does as it is told and goes home. That is why I like the example: it shows you the transformation with no clothes on, and leaves you with the interesting question, which is why it works as music.

You can also write a function for the inversion, which reflects the pitches around an axis:

```py
def invert_chromatically(events, axis):
    return [(2 * axis - pitch, duration) for pitch, duration in events]

inverted = invert_chromatically(tenor, axis=62)
```

But careful, because that is an exact chromatic inversion, and Bach wrote something else. In the score, the inversion has to live inside a key, and now and then an interval needs adjusting so that it doesn't disgrace the family. The code flips every semitone with admirable obedience. Deciding which notes belong in the key is a job for musicians.

## When they all start talking at once

With the _stretto_, things get more interesting. Bach has no intention of waiting for one voice to finish the subject, so he sends in another one halfway through. In the fourth _stretto_, the alto starts in bar 23 with the diminished subject. One quarter note later the tenor comes in with an augmented version. And in the middle of bar 24 the soprano joins them, inverted and diminished. That makes three versions of the same subject talking at once, each at its own speed and heading its own way. [The analysis of the score identifies this as the fugue's three-voice _stretto_](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

Can a program describe that? Yes, without much fuss. Each voice is a list of notes with a starting time, a pitch and a duration. You stretch the durations, reflect the intervals and put each entry in its place. For this passage, let's count in sixteenth notes from the beginning of bar 23:

```py
quarter_note = 4
bar = 4 * quarter_note

entry_offsets = {
    "alto": 0,
    "tenor": quarter_note,
    "soprano": bar + bar // 2,
}
```

The numbers that come out are 0, 4 and 24: the alto starts, the tenor enters a quarter note later, and the soprano arrives halfway through bar 24. That dictionary is a guest list with arrival times. It tells you when everyone gets there, but not whether they are going to get along.

And getting along is precisely what counterpoint is about. The voices have to make sense while they all sound at the same time. Consonances and dissonances form between them, the dissonances have to resolve somewhere, and each line must be singable on its own while holding up the harmony of the whole. A program can get every sum right and hand you something frankly dreadful. It is right in the way of the man who splits the dinner bill down to the last cent: the arithmetic is impeccable, and nobody ever invites him again.

## The subject won't sit still

Nor does the fugue stop after each trick so that you can applaud. Bach organises the music in six _stretti_, and the subject, in one version or another, is there almost all the time. One analysis of the score finds only a few short moments without it: part of bar 18, bars 32–34 and the four bars of the coda. Meanwhile, the augmented subject passes from the bass to the tenor, from the tenor to the alto and from the alto to the soprano, like someone climbing the stairs in no hurry whatsoever. [Here you can see the outline of the six _stretti_](https://www.teoria.com/en/articles/kdf/VII/), and [the notes to an organ recording](https://cdn.naxosmusiclibrary.com/sharedfiles/booklets/GOT/booklet-G-49278-2.pdf#page=8) describe those four augmented entries as milestones in the middle of very dense counterpoint.

Those long notes are no ornament, resting on top of the fast music like a ruler somebody forgot on a desk. They are part of the fabric. One voice holds the broad version of the subject while the others amuse themselves with the short ones, and later it is someone else's turn to carry the long line. You hear the same material change weight and register, and you still recognise it.

## How far the code gets

A program is good for laying the transformations out on the table. It can show you that one line lasts four times as long as another, or that a melody has been inverted around an axis. And one is grateful for it, especially when the score is crowded and several versions are piled on top of each other.

But every model chooses what to keep. Our little Python list keeps pitch and duration, and leaves out almost everything else: the notation, the other voices, the harmony, the tuning, the instrument, and whatever the player decides about articulation and phrasing. You can keep adding details, and the model will get richer and richer. The piece will still be something else.

Plenty of people can transform a subject. The admirable thing about Bach is that, after so much handling, you still hear the same family, and that each new version shifts the balance of the whole. The sums are easy. The musical judgement is what refuses to fit into a one-line function.

A fugue has structure, and part of that structure can be modelled. But it is not an algorithm sitting there, waiting for someone to press _Enter_. The code can follow the notes. Bach still has the last word.

_Score: J. S. Bach, *Contrapunctus VII*, BWV 1080/7, bars 1–2 and 50–57. The numbering here follows the [Breitkopf & Härtel edition (1885), transcribed by Mutopia](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=736). Pitches and durations in the excerpt were cross-checked against [Craig Sapp's Humdrum encoding](https://github.com/craigsapp/art-of-the-fugue/blob/main/kern/artfugue-007.krn)._

_The bar-by-bar account of the early entries and bar 23–24 stretto follows [a score-based study of rhythmic self-similarity in the fugue](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download). The six-stretto outline and locations where the subject drops out follow [José Rodríguez Alvira's analysis](https://www.teoria.com/en/articles/kdf/VII/)._
