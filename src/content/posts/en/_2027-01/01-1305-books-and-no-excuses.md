---
author: Guillermo Brachetta
title: "1305 Books and No Excuses"
description: "When I was young I read two books a week. To get back to that, I moved an entire library to my own server, connected an old Kobo, and did not read a single page all day."
slug: 1305-books-and-no-excuses
pubDatetime: 2027-01-01T10:00:00+01:00
featured: false
draft: false
tags:
  - devices
  - software
  - homelab
ogImage: ../../../../assets/images/2027-01/01.png
---

![A man reads on his Kobo in an armchair, between piles of books covered in cobwebs, while a spider spies on the screen](@/assets/images/2027-01/01.png)

When I was young I read two books a week. It was not a project or a goal, and nobody gave me a medal for it. I finished one and picked up the next, the way you eat olives.

My resolution for 2027 is to go back to that. (Completion doubtful. I am saying it now so nobody can come and complain later.)

Because I do read, all day long: errors, documentation, messages, and the opinions of people I don't know about things I don't care about. What I lost along the way is the other kind of reading, where you sit down with a book and look up an hour later, not quite sure where you are.

A sensible person would have picked up a book. I decided that the library had to be put in order first.

## The ideal device does nothing

I have a Kobo Aura H2O that is no longer young. It is slow, the screen is black and white, and every page turn comes with that little blink of electronic ink, as if the device had to think about it.

It is perfect. It gets no messages, it doesn't vibrate, and nobody is going to write to me there to ask if I saw their email. On a phone, a book competes with everything humanity has invented to distract you. On the Kobo it competes with nothing at all, and even then it sometimes struggles.

The only thing missing was a library worthy of it.

## A bookshop in the cupboard

E-readers come married to a shop. The Kobo to Kobo's, and Nina's Kindle to Amazon's. But the Kobo has a rather charming secret: one line in a configuration file tells it which address to visit for its books. Change that line, and it goes somewhere else.

```ini
[OneStoreServices]
api_endpoint=https://the-address-of-my-server
```

Mine now comes to my house. That is where BookOrbit runs, a free program that acts as the library: it keeps the books with their covers, series and authors, and hands them to the Kobo when it syncs. Whatever I highlight on the Kobo shows up on the server afterwards. The Kobo, meanwhile, is still convinced that it is talking to the shop.

## The day I read nothing

The move took place on 28 December, which in the Spanish-speaking world is our April Fools' Day. It seemed a very suitable date.

The plan was simple: move the books from the old program to the new one, connect the Kobo, and sit down to read. But when you have 1305 books in front of you, there is always something to tidy up first.

The genres had to be translated, because they were a mixture. The number of pages in each book had to be calculated, since it is obviously impossible to read without that figure. Argentine literature needed a collection of its own (158 books, one's country comes first). And then there were the authors.

The authors got out of hand. The program looks for a photo and a biography of each one by itself, and sometimes it finds another person with the same name. Guillaume Bigot, who is alive and writing in this century, was listed as born in 1502. Jeremy Taylor had been given the face of a 17th-century English clergyman. Nobody can read in peace with the house in that state, so by the end of the day 391 authors had a new biography.

Pages read up to that point: zero.

## One minute left

When I finally opened a book, and was barely past the first pages, BookOrbit informed me in all seriousness that I had about a minute left to finish it.

I was touched by its confidence. Nobody had believed in me that much since the conservatory.

It was an understandable mistake. If you skip the introduction or jump to the table of contents, the program thinks you have read everything in between and takes you for a genius. And what did I do, with a freshly opened book in my hand? I closed it, went to look at the code to understand where the number came from, and wrote to the authors to suggest a better one. While I was there, I also asked them to make the list of authors remember that I sort it by surname, because Borges goes under B, and finding him under J for Jorge is a lack of respect.

It was a very productive afternoon. I did not get through a single chapter.

## The sum I should not have done

Then I made the mistake of doing the numbers. At two books a week, like that young man, I would finish the library in twelve and a half years, in the middle of 2039. At one book a month, which is what anyone who knows me would bet on, I finish in 2135.

There is almost a century between those two dates, and somewhere in the middle there is me, holding a Kobo.

But the one who read two books a week had an advantage that was neither his age nor his free time: he never did this sum. He didn't know how many pages were left or how fast he was going. He had no statistics, no collections and no server. He had a book, and when he finished it, he had another one.

So the official resolution is two a week, and the real plan is more modest: the one that is open. When I finish it, the next. And if by December the numbers are nowhere near, I will do what everybody does with New Year's resolutions, which is never to mention it again.

The library is in order, the authors have their own faces, the genres are translated, and Borges is under B. Technically, I have run out of excuses.

Although the font on the Kobo could be a tiny bit better.
