# GFS redesign plan

GFS is one long Learning Timeline today: a home page that lists days, and a page for each day with its
20 words and 10 numbers. This plan turns it into an app with sections. The Learning Timeline stays, and
next to it come themed word sections and a Parts of the body page, with Finneas the owl as the guide.

The plan starts from the code as it is now (Vite + React, hash routes, day files in `src/data/days`,
recordings made by `scripts/record_audio.py` on GitHub, drawings in `src/illustrations/index.jsx`).
The inspiration image was used only for structure and feel (a path of lessons, word cards by category,
a bottom tab bar on phones, soft white cards). GFS keeps its own name, colours, drawings and mascot.

## 1. Sections and navigation

| Section | Route | What it is |
| --- | --- | --- |
| Learning Timeline (home) | `#/` | A path of days, newest at the top, with progress. Finneas greets you. |
| Day | `#/day/N` | The day's 20 words and 10 numbers, as before, restyled as cards. |
| Word cards | `#/cards` | A grid of section tiles, each with a drawing and a word count. |
| A section | `#/cards/<id>` | The words of one section as cards: picture, the word in the language chosen in the pill, and English. |
| Parts of the body | `#/body` | A flat 2D man with a point on each body part and its name beside it. The language pill switches the labels. |
| Progress | `#/progress` | Days learned, words learned and the current streak, kept on the device. |

The word sections, in this order:

1. **Animals** (25)
2. **Birds** (10)
3. **Family members** (14)
4. **Verbs** (22, every "to …" word)
5. **Colours** (11)
6. **Adjectives** (10)
7. **Numbers** (every number from the days, 1 to 60 so far)
8. **Parts of the body** (15, its own page, also listed as a tile)

**Navigation.** On a wide screen the header holds Finneas, the GFS name and three links: Timeline,
Word cards, Progress. On a phone those move to a bottom tab bar (Timeline, Word cards, Body, Progress),
with a small icon over each label, as phones expect.

**Language pill.** A pill-shaped switch with three options, Deutsch, Français and Español, sits at the
top of the Body page and of every section page. The highlight slides to the chosen option, stretching
wide as it moves and settling back to the option's width (a CSS transition on `left` and `width`, with
a short keyframe that widens it mid-way). The choice is shared across the app and remembered on the
device (`localStorage`), so picking French on the Body page also shows French on Animals. Day pages keep
all four languages in a column, because that is how a day is studied.

## 2. Where the words come from

Day files stay the single source of the daily words. The daily routines keep writing to them exactly as
now, so nothing about the 6 AM, noon, 4 PM, 8 PM word runs or the 7:30 number run has to change.

Sections live in `src/data/sections/<id>.json`:

```json
{
  "title": "Family members",
  "order": 3,
  "fromDays": ["mother", "father", "sister", "brother"],
  "words": [
    { "en": "grandmother", "de": "die Großmutter", "fr": "la grand-mère", "es": "la abuela", "icon": "grandmother" }
  ]
}
```

- `fromDays` lists English words that are pulled from the day files, with the translation and drawing
  they already have, so nothing is typed twice.
- `words` holds words that are only in the section (with their own translation and drawing).
- `auto` sorts words without a list: `"auto": "verbs"` takes every day word that starts with "to ",
  and `"auto": "numbers"` takes every day number.
- The Body section adds a `point: [x, y]` to each word, the spot on the figure that the label points to.

**How a new daily word gets a section.** Verbs and numbers sort themselves. Any other new word appears
in the timeline straight away; to put it in a section, its English word is added to that section's
`fromDays` list. The routine can do that in the same commit as the day file, and a build check warns
about day words that are in no section, so none get lost.

**Existing words, by section** (from the six day files and the Animals set):

- **Animals:** the 25 animals already on the site (cat, dog, rabbit, hamster, hedgehog, panda, penguin,
  owl, squirrel, deer, fox, raccoon, bear, koala, cow, pig, sheep, tiger, elephant, giraffe, frog, turtle,
  whale, dolphin, crocodile), plus fish from Day 6.
- **Birds:** bird (Day 2), owl, penguin, and new: duck, chicken, parrot, eagle, swan, flamingo, peacock.
- **Family members:** family, friend, mother, father, sister, brother, child, baby, man, woman, and new:
  grandmother, grandfather, son, daughter.
- **Verbs:** to eat, to drink, to go, to sleep, to run, to come, to see, to speak, to listen, to read,
  to write, to buy, to open, to want, to have, to love, to be, to do, to know, to give, to take, to help.
- **Colours:** red, blue, green, yellow, white, black, brown, and new: orange, pink, purple, grey.
- **Adjectives:** big, small, good, bad, new, old, hot, cold, happy, sad.
- **Parts of the body:** head, eye, ear, nose, mouth, hand, foot (from the days), and new: hair, neck,
  shoulder, arm, finger, stomach, leg, knee.
- **Numbers:** 1 to 60 from the day files.

Words that fit no section yet (hello, water, house, school, train and so on) stay in the timeline.
Later sections such as Food, Home, Travel and Time can pick them up with a `fromDays` list.

Recordings: `record_audio.py` already reads `src/data/sections/*.json`, so new section words are recorded
with the same voices (Katja, Denise, Elvira, Ava) on the next publish.

## 3. Design system

**Style.** Flat 2D vector, like Finneas: solid flat shapes (circles, rounded rectangles, arcs, polygons) in a
small palette, shading only as hard-edged colour blocks, no outlines, no gradients and no pencil wobble. Every drawing, including drawings for future words, follows this style.

**Colours.**

| Role | Colour |
| --- | --- |
| Background | `#f4efe4` warm paper |
| Cards | `#ffffff`, border `#e8e1d2`, a 3 px flat bottom edge in the same colour |
| Text and lines | navy `#262b63`, muted text `#6b6e8f` |
| Accent | gold `#f8c249` (current day, pill highlight, progress) |
| Second accent | coral `#f2736d` (Finneas's beak, "new" marks) |
| Drawing palette | the `SPOTS` list: mustard, coral, sky, sage, lilac, rose, red, brown, grey, cream |

**Type.** Nunito (self-hosted, variable) for everything: 800 for page titles, 700 for card titles and
words, 500 for body text. It is rounded and friendly and matches the flat drawings. Sizes: 34 / 24 /
18 / 15 / 13 px, line height 1.25 for headings and 1.5 for text.

**Shapes and spacing.** Corners 20 px on cards and 999 px on pills and buttons. Spacing on a 4 px grid:
8, 12, 16, 24, 32, 48. Content width 1040 px, single column below 720 px.

**Cards.** Word card: drawing on a soft tinted square, the word in the chosen language in bold, English
underneath, a small speaker button. Section tile: title, word count, a large drawing. Day node: a
round badge with the day's first drawing on a vertical line, and a card with the day's title and first
words.

**Finneas.** He greets on the timeline ("Day 7 is ready" style, factual, no hype), sits in the header,
and appears on empty or finished states (for example when every day is marked learned). He keeps his
blink and head tilt, and nothing else animates around him, so the page stays calm.

**Motion.** Short and gentle: the pill stretch (about 350 ms), cards lifting 2 px on hover, the existing
small drawing animations. All of it is off when the device asks for reduced motion.

## 4. Screens

1. **Timeline (home).** Finneas card at the top with the latest day and a "Start Day N" button. Below it
   the path: one node per day, newest first, each showing done, current or not yet. A "Word cards" row
   links to the sections.
2. **Day.** Header with the day number, date and a "Mark as learned" button. Tabs for Words and Numbers
   as now. Each word is a card with its drawing and the four languages, tap to hear.
3. **Word cards.** Grid of tiles: Animals, Birds, Family members, Verbs, Colours, Adjectives, Numbers,
   Parts of the body.
4. **Section.** Title, count, the language pill, then a grid of word cards.
5. **Parts of the body.** The language pill, then the flat man in the middle with numbered points.
   Labels sit left and right of the figure with thin lines to their points. Tapping a label or a point
   plays the word and highlights both. On a phone the labels become a list under the figure, numbered
   to match the points.
6. **Progress.** Three numbers in cards (days learned, words learned, streak in days), a row of day
   badges, and a note that progress is kept on this device only.

## 5. Component and file changes

- `src/styles.css`: rewritten around the new tokens (kept as one file, organised by section).
- `src/lib/language.js` (new): the shared language choice, a small React context with `localStorage`.
- `src/lib/progress.js` (new): learned days and streak in `localStorage`.
- `src/lib/router.js`: routes for `cards`, `cards/<id>`, `body` and `progress`.
- `src/data/index.js`: builds sections from their files (`fromDays`, `words`, `auto`).
- `src/components/AppShell.jsx` (new): header, desktop nav and the phone tab bar (replaces `Masthead`).
- `src/components/LanguagePill.jsx` (new): the sliding, stretching pill.
- `src/components/WordCard.jsx` (new): the card used in sections; `Entry.jsx` keeps the day layout.
- `src/components/BodyFigure.jsx` (new): the flat 2D man and his points.
- `src/pages/Timeline.jsx` (replaces `Landing.jsx`), `Cards.jsx`, `Section.jsx` (reworked),
  `Body.jsx`, `Progress.jsx` (new), `Day.jsx` (restyled).
- `src/illustrations/index.jsx`: new flat drawings for the new birds, colours, family members and the
  body figure.
- `scripts/validate-days.mjs`: also checks section files and warns about day words in no section.

## 6. Keeping the daily routines working

- Day files keep the same format, so the routines that write words and numbers need no change.
- Verbs and numbers appear in their sections by themselves.
- Other new words appear on the timeline and can be added to a section's `fromDays` list.
- New drawings for new words follow the flat style and use the word's slug as the icon id, as now.
- Recordings and the publish workflow are unchanged, apart from reading the section files.

## 7. Build order

1. **Foundation:** tokens, Nunito, app shell with header and tab bar, language pill and its shared
   state, restyled day page.
2. **Word cards:** section data model, the eight section files, the Word cards grid and section pages,
   new drawings for birds, colours and family members.
3. **Parts of the body:** the figure, the points, the labels and the pill.
4. **Timeline:** the new home with the path, Finneas's card and "Mark as learned".
5. **Progress:** the progress page and the build check for unsorted words.

Each phase is pushed through `development_jason`, `development` and `deploy`, and checked on the live
site.
