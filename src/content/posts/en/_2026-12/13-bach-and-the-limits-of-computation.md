---
author: Guillermo Brachetta
title: "Bach and the Limits of Computation"
description: "In Contrapunctus VII, Bach stretches, inverts, and overlaps a fugue subject. The arithmetic is simple. Making it sound like music is not."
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

There is something mildly suspicious about a piece of music that can be turned upside down, stretched, compressed, and made to coexist with several versions of itself without falling apart.

To a programmer, that sounds like a well-designed system. To a contrapuntist, it is Tuesday. In _The Art of Fugue_, Johann Sebastian Bach takes one subject and puts it through a remarkable number of transformations. _Contrapunctus VII_ is a particularly good place to watch the machinery at work, because its title announces the game: _per augmentationem et diminutionem_, by augmentation and diminution.

The words sound more intimidating than the operations. Augmentation makes the notes longer. Diminution makes them shorter. Inversion turns the melodic intervals in the opposite direction. Stretto brings a new statement in before the previous one has finished. Those are clear rules. The music is what happens when Bach makes them share four voices and a limited amount of time.

## The subject comes in several sizes

It helps to separate the subject from its different versions. In the score, _rectus_ means the subject in its usual direction, while _inversus_ means its melodic inversion. That does not mean Bach literally flips a picture of the notes over. The contour turns: an upward interval is answered by corresponding downward motion, with the exact pitches shaped by the tonal context.

The other two operations change duration. If a quarter note becomes a half note, that is augmentation by a factor of two. If it becomes an eighth note, that is diminution by a factor of two. The pitches can stay the same while the subject takes up more or less time.

The opening of _Contrapunctus VII_ is already a transformed version. The tenor begins in diminution. The soprano enters in bar 2 with the subject inverted at its ordinary note values, and the alto follows in bar 3 with an inverted, diminished version. The bass enters in bar 5 with the subject in augmentation. So Bach does not begin by stating one clean theme and then start decorating it. He starts assembling a family of related shapes almost immediately. [A score-based analysis maps these early entries and their transformations](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

## One line, four times longer

The opening D in the tenor is a quarter note. Later, at bar 50, the soprano takes up the corresponding line an octave higher, with every note four times as long. What took the tenor two bars now takes the soprano eight.

![The opening tenor in bars 1–2 and the augmented soprano in bars 50–57, shown in isolation.](../../../../assets/images/2026-12/bach-contrapunctus-vii.png)

_The opening tenor in bars 1–2 and the soprano in bars 50–57. The score excerpt isolates the lines so their relationship is easier to see._

Within this fugue, the relationship is clear: the soprano statement lasts four times as long as the opening tenor statement. We can describe that transformation without bringing in the subject’s appearances in the earlier fugues.

Even a tie makes a nice test. In the tenor, the first F in bar 2 is a quarter tied to a sixteenth, five sixteenth notes in total. In the soprano, that F becomes a whole note tied to a quarter across bars 56 and 57, twenty sixteenth notes. The second written note continues the sound; it is not attacked again.

A small program can reproduce the duration and pitch changes. Here, each note is represented by its MIDI pitch and duration in sixteenth-note units. I combine the tied F into one event because this code models how long the note sounds, not how the notation draws the tie.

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

The function applies the same two operations to every event in the list. Adding twelve to a MIDI pitch raises it an octave; multiplying the duration by four gives the relationship between these two lines. Python does not know this is a soprano, or that Bach wrote it in bar 50. It just follows the instructions. That is exactly why the example is useful: it makes the transformation visible, then leaves us to ask why it works in the music.

We could write an inversion function too. This one reflects MIDI pitches around an axis:

```py
def invert_chromatically(events, axis):
    return [(2 * axis - pitch, duration) for pitch, duration in events]

inverted = invert_chromatically(tenor, axis=62)
```

That is a model of exact chromatic inversion, not a transcription of Bach’s line. In the score, inversion has to live in a tonal context, where the corresponding intervals may need adjustment. The code can reverse the direction of every semitone interval; deciding which notes belong in the key is another musical decision.

## When the transformations overlap

Stretto makes the problem more interesting. Instead of waiting for one statement of the subject to finish, Bach starts another while it is still under way. In the fourth stretto, the alto begins a diminished subject in bar 23. The tenor enters with an augmented version a quarter note later. Halfway through bar 24, the soprano adds an inverted, diminished version. Three statements are now moving at once, each with a different combination of direction and duration. [The score and analysis identify this as the fugue’s three-voice stretto](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download).

That is a useful moment to compare with a program. We can describe each part as a list of events with a start time, pitch, and duration. We can scale those durations, reflect the pitch intervals, and place the entries at different starting times. For this passage, count time in sixteenth notes from the start of bar 23:

```py
quarter_note = 4
bar = 4 * quarter_note

entry_offsets = {
    "alto": 0,
    "tenor": quarter_note,
    "soprano": bar + bar // 2,
}
```

The offsets are 0, 4, and 24 sixteenth notes: the alto starts first, the tenor follows a quarter note later, and the soprano enters halfway through bar 24. That little dictionary is a schedule. It tells us when the statements begin, but it does not tell us whether their notes make good counterpoint.

But it is not yet a good piece of counterpoint. The voices have to make sense together as they sound at the same time. Their intervals create consonances and dissonances; the dissonances need somewhere to go; each line has to remain singable while contributing to the larger harmony. A program that gets the arithmetic right can still produce a thoroughly disagreeable result. It can be correct in the same way a spreadsheet can be correct about a dinner party and still fail to get invited back.

## The subject keeps moving

The fugue is not a sequence of isolated demonstrations, each followed by a polite pause. Bach groups the music into six stretti, and transformed versions of the subject run through most of the piece. A score analysis notes only brief stretches without the subject: part of bar 18, bars 32–34, and the four-bar coda. The augmented subject also moves successively through the bass, tenor, alto, and soprano, giving the long version a rising path through the texture. [The score-based overview lays out the six stretto groups](https://www.teoria.com/en/articles/kdf/VII/), while [program notes for an organ recording](https://cdn.naxosmusiclibrary.com/sharedfiles/booklets/GOT/booklet-G-49278-2.pdf#page=8) describe the four augmented entries as markers through the dense counterpoint.

The long notes do not simply sit on top of faster music like a ruler laid across a desk. They become part of it. One voice may hold a broad version of the subject while others work with shorter forms. Later, another voice takes up the augmented line. The listener can hear the same material change its weight and register without losing its identity.

## What the code can tell us

A program can make the transformations explicit. It can show that one line is four times the duration of another, or that a sequence of pitches has been inverted around a chosen axis. This is useful, especially when the score is busy and several versions overlap.

But a model always chooses what to keep. Our little Python list keeps pitch and duration. It leaves out the score’s notation, the voices around the subject, the harmony, the tuning, the instrument, and the performer’s decisions about articulation and phrasing. Add more of those details and the model gets richer. It still does not become the composition.

Bach’s achievement is not just that he can transform a subject. It is that the transformations remain audible as the same family of ideas, while each new version changes the balance of the whole. The arithmetic is straightforward. The musical judgement is the part that refuses to fit in a one-line function.

A fugue has structure, and parts of that structure can be modelled. But a fugue is not an algorithm waiting to be run. The code can follow the notes. Bach still gets the last word.

_Score: J. S. Bach, *Contrapunctus VII*, BWV 1080/7, bars 1–2 and 50–57. The numbering here follows the [Breitkopf & Härtel edition (1885), transcribed by Mutopia](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=736). Pitches and durations in the excerpt were cross-checked against [Craig Sapp’s Humdrum encoding](https://github.com/craigsapp/art-of-the-fugue/blob/main/kern/artfugue-007.krn)._

_The bar-by-bar account of the early entries and bar 23–24 stretto follows [a score-based study of rhythmic self-similarity in the fugue](https://repository.up.ac.za/bitstreams/40ee69ea-f2b7-47d4-817f-060dad6bc788/download). The six-stretto outline and locations where the subject drops out follow [José Rodríguez Alvira’s analysis](https://www.teoria.com/en/articles/kdf/VII/)._
