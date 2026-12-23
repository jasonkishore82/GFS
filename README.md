# GFS

Learn **G**erman, **F**rench and **S**panish one word at a time.

GFS is a static React site for complete beginners. Each day is a lesson of word cards. Every card shows a small
drawing on the left and the word in four languages on the right:

```
[drawing]   EN  hello
            DE  Hallo
            FR  bonjour
            ES  hola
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
`de-DE-KatjaNeural` (German), `fr-FR-DeniseNeural` (French) and `es-ES-ElviraNeural` (Spanish). One multilingual
voice for everything was tried first, but the free Edge service does not accept a language tag for it, so it
guessed each word's language and often read short words in English. Notes in brackets, such as `(f)`, are not spoken.

- Files: `public/audio/<lang>/<slug>.mp3`, for example `public/audio/fr/bonjour-b85eb8.mp3`.
- Index: `src/data/audio-manifest.json`, mapping language and spoken text to its file.
- Only text without a recording in the current voice is recorded, so running it again is cheap.
  Changing the voice in the script re-records everything.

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
    { "en": "apple", "de": "der Apfel", "fr": "la pomme", "es": "la manzana" },
    { "en": "cat", "de": "die Katze", "fr": "le chat", "es": "el gato", "icon": "cat" }
  ],
  "numbers": [
    { "value": 11, "roman": "XI", "en": "eleven", "de": "elf", "fr": "onze", "es": "once" }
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
| `icon` | no       | Id of a drawing from the list below. Leave it out when there is no drawing yet.    |

Anything in brackets, such as `(f)`, is shown on the card but skipped when the word is read aloud.

Each **number**: `value` (whole number), `roman` (Roman numeral as text), and `en`, `de`, `fr`, `es`, all required.

### Drawings

Available `icon` ids:

`hello`, `goodbye`, `thank-you`, `please`, `yes`, `no`, `water`, `bread`, `house`, `friend`, `family`,
`book`, `school`, `work`, `food`, `morning`, `night`, `today`, `tomorrow`, `cat`, `dog`, `mother`, `father`, `to-eat`, `to-drink`, `red`, `big`,
`small`, `to-go`, `car`, `blue`, `sister`, `brother`, `hand`, `to-sleep`, `green`, `apple`, `head`, `to-come`, `good`, `bad`, `yellow`, `milk`, `eye`, `to-see`, `white`, `black`, `coffee`, `to-speak`, `new`, `old`, `tea`, `egg`, `mouth`, `nose`, `to-read`, `to-write`, `door`, `window`, `table`, `chair`, `bed`, `city`, `street`, `to-buy`, `train`, `bus`, `airport`, `hotel`, `money`, `time`, `day`, `week`, `year`, `hot`, `cold`, `happy`, `sad`, `to-want`, `to-have`, `to-be`, `to-do`, `to-know`, `to-give`, `to-take`, `child`, `man`, `woman`, `teacher`, `doctor`, `sun`, `rain`, `tree`, `flower`, `fish`, `bird`, `foot`, `key`, `to-run`, `phone`, `cheese`, `ear`, `to-listen`, `brown`, `cake`, `kitchen`, `lamp`, `shop`, `to-open`, `bag`, `ticket`, `bicycle`, `boat`, `month`, `to-love`, `snow`, `moon`, `star`, `to-help`, `baby`

A word without an `icon`, or with an id that is not in this list, shows a plain tile with its first letter, so a
missing drawing never breaks the page.

Drawings use a **flat 2D vector style**, the same as Finneas the owl: flat colour shapes from a small palette
(the `SPOTS` list) with crisp navy lines, on a 96 × 96 grid in `src/illustrations/index.jsx`. New drawings,
including those for future words, should keep to this style. Each drawing is drawn twice: a colour pass that fills
shapes marked `f`, `fo`, `f2`, `f3` or `fp` (spot colour, no outline, second colour, third colour, white), and a
line pass on top that draws every shape except `fo` as a navy line. Moving parts
use an `a-*` class (for example `a-wave`, `a-steam`, `a-tail`) defined in `src/styles.css`; animations run only
while a doodle is on screen and are off for people who ask their device for reduced motion. To add a drawing,
add it to that file and its id to `src/illustrations/ids.json`.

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

## Finneas

Finneas is the GFS owl. He is a flat 2D vector drawn in `src/components/Owl.jsx`, made of simple shapes in a small
palette, with a slow blink and head tilt, and appears on the home page and in the header. `npm run doodles` also
writes `public/doodles/finneas.png` and the site icon, `public/favicon.svg`, from the same drawing.

## Project layout

```
src/
  data/days/         one JSON file per lesson
  data/index.js      loads every lesson file
  illustrations/     the drawings and their ids
  components/        doodle, word and number entries, masthead, footer
  pages/             landing page and day page
  lib/               languages, speech, routing
scripts/
  validate-days.mjs  lesson file checks
  record_audio.py    Edge TTS recordings
  render-doodles.mjs doodle PNGs for public/doodles
```
