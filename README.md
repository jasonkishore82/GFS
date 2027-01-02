# GFS

Learn **G**erman, **F**rench and **S**panish, and Hindi and Korean, one word at a time.

GFS is a static React site for complete beginners. Each day is a lesson of word cards. Every card shows a small
drawing on the left and the word in six languages on the right:

```
[drawing]   EN  hello
            DE  Hallo
            FR  bonjour
            ES  hola
            HI  नमस्ते
            KO  안녕하세요
```

Tapping a row plays a recording of the word made with Edge TTS. If a recording is missing, the browser's own
voice reads it instead.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # local site at http://localhost:5173
npm run validate   # check the lesson files only
npm run build      # check the lesson files, then build the site into dist/
npm run preview    # serve the built dist/ folder
```

## Branches

| Branch              | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `development_jason` | Where changes are made and pushed first.             |
| `development`       | Receives `development_jason` once it builds.         |
| `deploy`            | Receives `development`. This is what gets published. |
| `main`              | The original default branch.                         |

Flow: commit on `development_jason` → merge into `development` → merge into `deploy`.

## Deploying

Every push to `deploy` runs `.github/workflows/deploy-pages.yml`, which builds the site and publishes it to
GitHub Pages at **https://jasonkishore82.github.io/GFS/**.

One-time setup in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
After that, re-run the latest "Publish to GitHub Pages" run from the Actions tab, or push to `deploy` again.

`npm run build` writes a plain static site to `dist/`. All paths are relative and pages use `#/` links
(for example `#/day/3`), so the same folder also works on any other static host or sub-folder
(build command `npm run build`, output folder `dist`).

## Audio

Every word and number is recorded with [Edge TTS](https://pypi.org/project/edge-tts/) by
`scripts/record_audio.py`, with a native voice per language: `en-US-AvaMultilingualNeural` (English),
`de-DE-KatjaNeural` (German), `fr-FR-DeniseNeural` (French), `es-ES-ElviraNeural` (Spanish),
`hi-IN-SwaraNeural` (Hindi) and `ko-KR-SunHiNeural` (Korean). One multilingual
voice for everything was tried first, but the free Edge service does not accept a language tag for it, so it
guessed each word's language and often read short words in English. Notes in brackets, such as `(f)`, are not spoken.

- Files: `public/audio/<lang>/<slug>.mp3`, for example `public/audio/fr/bonjour-b85eb8.mp3`.
- Index: `src/data/audio-manifest.json`, mapping language and spoken text to its file.
- Only text without a recording in the current voice is recorded, so running it again is cheap.
  Changing the voice in the script re-records everything.
- School rows with `"voice": "man"` are read by a second, male voice (`de-man`, `fr-man`, `es-man` in the index).

The Pages workflow runs this before every build and keeps the recordings between runs, so **adding a day needs
no audio step**: the new words are recorded when the change reaches `deploy`. Both the files and the manifest
are build output and are not committed.

To record locally:

```bash
pip install -r scripts/requirements.txt
npm run audio
```

## Lesson data

Each day is one JSON file in `src/data/days/`. The site picks up every file in that folder automatically, so
**adding a day means adding one file. No code changes are needed.**

### File name

`day-NNN.json`, where `NNN` is the day number padded to three digits: `day-001.json`, `day-002.json`,
`day-010.json`, `day-125.json`. The number in the file name must match the `day` field inside it.

### File shape

```json
{
  "day": 2,
  "date": "2026-12-21",
  "words": [
    { "en": "apple", "de": "der Apfel", "fr": "la pomme", "es": "la manzana", "hi": "सेब", "ko": "사과" },
    { "en": "cat", "de": "die Katze", "fr": "le chat", "es": "el gato", "hi": "बिल्ली", "ko": "고양이", "icon": "cat" }
  ],
  "numbers": [
    { "value": 11, "roman": "XI", "en": "eleven", "de": "elf", "fr": "onze", "es": "once", "hi": "ग्यारह", "ko": "십일" }
  ]
}
```

| Field     | Required | Type             | Notes                                                               |
| --------- | -------- | ---------------- | ------------------------------------------------------------------- |
| `day`     | yes      | whole number ≥ 1 | Lesson number. Must be unique and match the file name.              |
| `date`    | yes      | `"YYYY-MM-DD"`   | The day the lesson was added.                                        |
| `words`   | yes      | list, 1 or more  | Usually 20 words. Shown in this order.                              |
| `numbers` | no       | list             | Usually 10 numbers. When present, the day page shows a Numbers tab. |

Each **word**:

| Field  | Required | Notes                                                                              |
| ------ | -------- | ---------------------------------------------------------------------------------- |
| `en`   | yes      | English, lower case unless it is a name.                                           |
| `de`   | yes      | German. Nouns include the article and a capital letter: `das Wasser`, `die Katze`. |
| `fr`   | yes      | French. Nouns include the article; add `(m)` or `(f)` after `l'`: `l'eau (f)`.     |
| `es`   | yes      | Spanish. Nouns include the article: `el agua`, `la casa`.                          |
| `hi`   | yes      | Hindi, in Hindi script: `पानी`, `घर`. No article. Two forms can be joined with ` / `. |
| `ko`   | yes      | Korean (South Korea), in Hangul: `물`, `집`. Verbs and adjectives in the -다 form.   |
| `icon` | no       | Id of a drawing from the list below. Leave it out when there is no drawing yet.    |

Anything in brackets, such as `(f)`, is shown on the card but skipped when the word is read aloud.

Each **number**: `value` (whole number), `roman` (Roman numeral as text), and `en`, `de`, `fr`, `es`, `hi`, `ko`, all required. Korean numbers are the
Sino-Korean ones (일, 이, 삼).

### Drawings

Available `icon` ids:

`hello`, `goodbye`, `thank-you`, `please`, `yes`, `no`, `water`, `bread`, `house`, `friend`, `family`, `book`, `school`, `work`, `food`, `morning`, `night`, `today`, `tomorrow`, `cat`, `dog`, `mother`, `father`, `to-eat`, `to-drink`, `red`, `big`, `small`, `to-go`, `car`, `blue`, `sister`, `brother`, `hand`, `to-sleep`, `green`, `apple`, `head`, `to-come`, `good`, `bad`, `yellow`, `milk`, `eye`, `to-see`, `white`, `black`, `coffee`, `to-speak`, `new`, `old`, `tea`, `egg`, `mouth`, `nose`, `to-read`, `to-write`, `door`, `window`, `table`, `chair`, `bed`, `city`, `street`, `to-buy`, `train`, `bus`, `airport`, `hotel`, `money`, `time`, `day`, `week`, `year`, `hot`, `cold`, `happy`, `sad`, `to-want`, `to-have`, `to-be`, `to-do`, `to-know`, `to-give`, `to-take`, `child`, `man`, `woman`, `teacher`, `doctor`, `sun`, `rain`, `tree`, `flower`, `fish`, `bird`, `foot`, `key`, `to-run`, `phone`, `cheese`, `ear`, `to-listen`, `brown`, `cake`, `kitchen`, `lamp`, `shop`, `to-open`, `bag`, `ticket`, `bicycle`, `boat`, `month`, `to-love`, `snow`, `moon`, `star`, `to-help`, `baby`, `animal-cat`, `animal-dog`, `animal-rabbit`, `animal-hamster`, `animal-hedgehog`, `animal-panda`, `animal-penguin`, `animal-owl`, `animal-squirrel`, `animal-deer`, `animal-fox`, `animal-raccoon`, `animal-bear`, `animal-koala`, `animal-cow`, `animal-pig`, `animal-sheep`, `animal-tiger`, `animal-elephant`, `animal-giraffe`, `animal-frog`, `animal-turtle`, `animal-whale`, `animal-dolphin`, `animal-crocodile`, `bird-duck`, `bird-chicken`, `bird-parrot`, `bird-eagle`, `bird-swan`, `bird-flamingo`, `bird-peacock`, `orange`, `pink`, `purple`, `grey`, `grandmother`, `grandfather`, `son`, `daughter`

A word without an `icon`, or with an id that is not in this list, shows a plain tile with its first letter, so a
missing drawing never breaks the page.

There are two kinds of picture, both on a 96 × 96 grid:

- **Ink pictures**: people, actions, feelings, opposites and anything that is clearer when it moves. They have a dark
  ink outline and flat colours, and live in `src/ink/scenes/`. **Every new word with a person in it, and every new
  verb, gets one of these.** Put it in `src/ink/scenes/daily.jsx`. `INK-PORTRAITS.md` has the steps and the
  checklist each picture has to pass.
- **Flat drawings**: simple objects, animals, places and flags, in `src/illustrations/flat/`. Solid shapes only
  (circles, rounded rectangles, arcs and simple polygons) in the palette `K` from `kit.jsx`, no outlines, no
  gradients, and shading as a hard-edged block of a darker colour. A white or pale object needs a coloured part or
  an ink outline, because the site also shows pictures on cream and white panels.

An ink picture wins over a flat drawing with the same id. To add either kind, add the id to
`src/illustrations/ids.json` too. A flat file exports an object of `id: <svg elements>`, and a new file is imported in
`src/illustrations/index.jsx`.

`npm run doodles` renders every drawing as a still PNG to `public/doodles/<id>.png` (240 px wide, transparent
background) and lists the ids in `public/doodles/index.json`. The site then serves them at
`https://jasonkishore82.github.io/GFS/doodles/<id>.png`, which is where the daily assessment docs take their
pictures from. Run it again after adding or changing a drawing, and commit the PNGs.

### Checks

`npm run validate` (and every `npm run build`) checks all lesson files and stops the build when:

- a file is not valid JSON, or its name does not match its `day`
- two files use the same `day`
- `date` is not a `YYYY-MM-DD` date
- a word or number is missing any of `en`, `de`, `fr`, `es`, or a number is missing `value` or `roman`
- the same English word appears twice in one day

It only warns, and the build still runs, when a word repeats one from an earlier day or uses an `icon` id that
has no drawing yet.

### Adding a day, step by step

1. Copy the newest file, for example `day-001.json` to `day-002.json`.
2. Set `day` to `2` and `date` to that day's date.
3. Replace `words` (and `numbers`, if any) with the new entries.
4. Run `npm run validate`, then commit on `development_jason`.
5. Merge into `development`, then `deploy`. The Pages build records the new words and publishes the site.

## Antonyms

Antonyms (`#/words/antonyms`, also `#/antonyms`) teaches words in opposite pairs. It sits at the top of the Words
page as a wide card above the topic tiles, and it is the first topic unit on Learn after the days. The page
(`src/pages/Antonyms.jsx`) has three tabs, all in the language chosen in the pill:

- **Pairs**: every pair side by side with its pictures, ten pairs a page. Tap a word to hear it, or ⇄ to hear both.
- **Match**: five pairs at a time. Tap a word, then its opposite; matched pairs turn green and play.
- **Quiz**: ten questions. See a word and pick its opposite from four.

The pairs are also lessons on Learn (five pairs a lesson, `lessonSize` 10) and a topic test under Assessment
(`#/assessment/t/antonyms`, `#/exam/t/antonyms`), with no extra code.

### The data file

Everything is in `src/data/sections/antonyms.json`:

```json
{
  "title": "Antonyms",
  "order": 0,
  "page": "antonyms",
  "lessonSize": 10,
  "pairs": [["big", "small"], ["to open", "to close"], ["high", "low"]],
  "words": [{ "en": "low", "de": "niedrig", "fr": "bas", "es": "bajo", "hi": "नीचा", "ko": "낮다", "icon": "low" }]
}
```

- `pairs` lists each pair as two English words, word first and opposite second, in the order they are shown.
  Write them exactly as the site does: lower case, verbs with `to ` (`"to push"`).
- Each word is looked up by its English: first in this file's `words`, then in the day files, then in the other
  sections' `words`. So a word that is already on the site (big, small, to open) is **not** written again: it keeps
  its one translation and picture.
- `words` holds only the antonym words that are nowhere else on the site, with the same fields as a day word
  (`en`, `de`, `fr`, `es`, `hi`, `ko`, optional `icon`). They are recorded like any other word.
- `npm run validate` (and every build) stops when a pair has a word that isn't on the site, a pair is listed twice,
  or a word in `words` is missing a language. It prints how many pairs it checked.

### Adding antonyms, step by step

This is what the daily antonyms routine does (usually five new pairs a day):

1. Pick pairs that aren't in `pairs` yet (search the file for each English word).
2. Add each pair to the **end** of `pairs` in `src/data/sections/antonyms.json`, as `["word", "opposite"]`.
3. Run `npm run validate`. Every word it reports as "not on the site yet" needs an entry at the end of `words`
   with `en`, `de`, `fr`, `es`, `hi`, `ko` (nouns with their article, as in day files). Words it doesn't report are
   already on the site; leave them out of `words`.
4. Pictures: give a new word an `icon` if a drawing with that id exists (see Drawings). For a new drawing, add it to
   `src/ink/scenes/daily.jsx` (a person, an action or an opposite) or `src/illustrations/flat/antonyms.jsx` (a plain object), add its id to the end of `src/illustrations/ids.json`, run
   `npm run doodles` and commit the PNGs. A word without an `icon` shows a letter tile, so this can wait.
5. Run `npm run validate` again until it passes, then commit on `development_jason`, and push the same commit to
   `development` and `deploy`. The Pages build records the new words and publishes the site.
6. In the Daily Vocabulary sheet, add one row per pair to the **Antonyms** tab, just above the green row (insert
   rows there so the green row stays under the last pair). Columns: A `Pair` (the next number), B `English`,
   C `German`, D `French`, E `Spanish`, F `Opposite`, G `Opposite German`, H `Opposite French`, I `Opposite Spanish`,
   J `Added` (`YYYY-MM-DD`), K `Hindi`, L `Korean`, M `Opposite Hindi`, N `Opposite Korean`. Copy the translations
   the site uses, including those of words that were already on the site.

## Finneas

Finneas is the GFS owl. He is a flat 2D vector drawn in `src/components/Owl.jsx`, made of simple shapes in a small
palette, with a slow blink and head tilt, and appears on the home page and in the header. `npm run doodles` also
writes `public/doodles/finneas.png` and the site icon, `public/favicon.svg`, from the same drawing.

## People

Words with people in them (family members, man, woman, teacher, doctor and so on) and the Parts of the
body figure are drawn as ink portraits, copied from the Sketchlab repository. Verbs, feelings and other action words
use the same people as full figures that move. `INK-PORTRAITS.md` explains how both are built and how to add one.

## Lessons

The Learn page (`#/`) turns everything into lessons on one path, shown either by routine (day by day) or by
topic. Each day is a unit with lessons of five words
plus one numbers lesson, and each topic section is a unit after the days (`src/data/lessons.js`). A lesson
(`#/lesson/<id>`) first shows each new word with its drawing and recording, then asks one question per word: pick
the picture, pick the word for a picture, or pick what you hear. A wrong answer comes back at the end. Finished
lessons and the streak are kept in the browser only. New day words and section words become new lessons with no
code change. The site is white by default, with a dark mode switch in the header.

## Sections

The bottom bar has Learn (the lesson path), Words (Antonyms at the top, then topics, including Parts of the body), Routine (the days),
Assessment and Progress. Topic pages show ten cards at a time. Each
section is one file in `src/data/sections/`:

```json
{
  "title": "Colours",
  "order": 5,
  "blurb": "Every colour, from red to grey.",
  "cover": "red",
  "fromDays": ["red", "blue"],
  "words": [{ "en": "pink", "de": "rosa", "fr": "rose", "es": "rosa", "hi": "गुलाबी", "ko": "분홍색", "icon": "pink" }]
}
```

- `fromDays` lists English words taken from the day files, with their translations and drawings.
- `words` holds words that are only in this section. They are recorded like day words.
- `"auto": "verbs"` collects every day word that starts with "to ", and `"auto": "numbers"` every day number, so
  new days fill those two sections by themselves. Verbs can also list its own `words`; a word that appears twice in
  a topic is shown once.
- `body.json` also has `points`: where each part sits on the figure, as `[x, y, side]` on a 400 × 400 grid.

To put a new day word into a topic section, add its English word to that section's `fromDays`.

Antonyms is a section too (see Antonyms above). Besides it, there are 29 topics: Animals, Birds, Family members, Verbs, Colours, Adjectives, Numbers, Parts of the body,
Professions, Food and drinks, Fruits and vegetables, Clothes, Weather and seasons, Days, months and time, Places in
town, Transport and travel, Feelings and emotions, Sports and hobbies, School and office things, Home, kitchen and
furniture, Nature, Greetings and phrases, Questions and directions, Shopping and money, Health and the doctor,
Technology, Countries and languages, At the restaurant, and Daily routine. Every topic's word count is kept to a
multiple of ten (Numbers grows with the days). Each one (apart from Numbers) also has its own tab in the Daily Vocabulary sheet, with
English, German, French, Spanish, the day the word came from, Hindi (column F) and Korean (column G), and a
green line under its last word. The Words tab has Hindi and Korean in columns F and G, the Numbers tab in G and H.

Professions are ink portraits with a small badge for the job (`badge` in `src/ink/people.js`, drawn in
`src/illustrations/flat/badges.jsx`). Feelings are ink portraits with their own `mood`; the extra moods (angry,
scared, worried, calm, bored, excited) are at the top of `src/ink/InkPortrait.jsx`.

The language pill (German, French, Spanish, Hindi, Korean) is shared by every section and remembered on the device. Progress
("Mark as learned" on a day), lesson results and assessment scores are kept on the device only, separately for
each language (`gfs-lessons-de`, `gfs-lessons-hi` and so on), so a quiz taken in German doesn't count for Hindi.

Assessment (`#/assessment`) has a By day / By topic switch: one test per day, and one per Words topic
(`#/assessment/t/animals`, `#/exam/t/animals`, saved as `t-animals` and `e-t-animals`; a topic with more than
20 words asks 20 of them, a new mix each time the site loads). Every word is a question with no teaching
first, in two forms:

- **Quiz** (`#/assessment/3`, saved as `a-3`): pick the answer from four.
- **Exam** (`#/exam/3`, saved as `e-3`): see the picture and the English, then type the word. Buttons add
  special letters (ä ö ü ß, é è ç, ñ and so on). Marking is in `src/lib/answer.js`: capitals, extra spaces,
  bracketed notes like "(f)" and end punctuation don't matter, and either half of "der Cousin / die Cousine"
  counts. A right word with a missing or wrong article, or with wrong accents, shows as "Almost" and isn't
  counted in the score.
  Hindi can be typed in Hindi script or in Roman letters (`billi` for बिल्ली); `src/lib/hindi.js` turns both
  into a loose key, so `billee`, `ghar` and `ghara` all count. Korean works the same way in Hangul or Roman letters
  (`goyangi` for 고양이; `src/lib/korean.js`). Hindi and Korean have no letter buttons and no article check.

The latest score of each is kept in the browser. The game described in `GAME.md` isn't built yet.

## Project layout

```
src/
  data/days/         one JSON file per lesson
  data/sections/     one JSON file per topic section
  data/index.js      loads lessons and builds the sections
  illustrations/     the flat drawings (flat/*.jsx) and their ids
  components/        app shell, language pill, word card, body figure, Finneas
  pages/             timeline, day, word cards, section, antonyms, body, progress, play
  lib/               languages, speech, routing, progress
  styles/            app.css (layout and tokens), doodles.css (drawing animations)
scripts/
  validate-days.mjs  lesson file checks
  record_audio.py    Edge TTS recordings (days and sections)
  render-doodles.mjs drawing PNGs for public/doodles
```

Hindi and Korean are in every data file, in the recordings and in the sheet, but are hidden from the site for now (`shown: false` in `ALL_TARGETS`, `src/lib/language.jsx`). Set `shown` back to `true` to show one again; its saved progress is kept.

Words also has an Interactive learning group: Family portrait (`#/interactive/family`, `src/pages/FamilyPortrait.jsx`) shows the family posed together in a framed photo (father, mother, brother, sister and baby, full-body ink portraits) with a label line to each, and lists what each person is (a man, a boy and a son, and so on), using the words from the Family members topic; its looks are `FAMILY_PORTRAIT` in `src/ink/people.js`. Parts of the body is listed there too.

Game assets (`#/images`, also `/images/`, which forwards there; `src/pages/Images.jsx`) holds material for the interactive learning games and printed assessments. On top are ten charts from "my" point of view that together cover all 50 Family members words, set in `charts` in `src/data/assets.json` as `tiers` (rows of words, top to bottom, with `me` for the learner) and a `dir` for which way the arrows point; each chart prints on its own page. "Me" has a name box, and each person has boxes to fill in in German, French and Spanish, marked like the typed exam and saved in this browser. Below is a picture library: every picture on the site once, grouped by topic. The words in `assets.json` are recorded too.

## GFS School, Grade 1

`#/school` asks for a language; each language is a school of its own at `#/school/de`, `#/school/fr` and `#/school/es` (old addresses without a language are sent on). Grade 1 is at `#/school/de/1`. Eight units, each with lessons, classwork, assignments and a check, then a 32-question test. Every unit has a listening text and speaking practice; About me has a form and the learner's own introduction, Family a message to write, and the Grade 1 page a daily review.

- `src/school/grade1/content.js`: the units, every question generator and how typed answers are judged.
- `src/data/school/grade-1.json`: sentences, dialogues, letters and writing tasks that only Grade 1 uses.
- `src/data/school/grade-1-lessons.json`: the "How it works" pages, three for each unit and language.
- Words shared with the rest of the site are looked up from the day files and sections by their English.
- `scripts/record_audio.py` records everything in `src/data/school`.
- `npm test` checks every answer, the marking, the numbered steps and saved progress (`tests/grade1.test.mjs`), and marking, sound, results and topic tests in the Learning Lab (`tests/lab.test.mjs`); it runs before each build, and a failure stops the build.
- Results are kept on the device per language under `gfs-school-g1-<language>`.
