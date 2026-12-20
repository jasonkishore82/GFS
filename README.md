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

Tapping a row reads the word aloud with the browser's built-in voices, so there are no audio files and no server.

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
`book`, `school`, `work`, `food`, `morning`, `night`, `today`, `tomorrow`, `cat`

A word without an `icon`, or with an id that is not in this list, shows a plain tile with its first letter, so a
missing drawing never breaks the page. To add a drawing, add it to `src/illustrations/index.jsx` (96 × 96 grid,
2.5 px line, round ends) and add its id to `src/illustrations/ids.json`.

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

## Project layout

```
src/
  data/days/         one JSON file per lesson
  data/index.js      loads every lesson file
  illustrations/     the drawings and their ids
  components/        word card, number card, header, footer
  pages/             landing page and day page
  lib/               languages, speech, routing
scripts/
  validate-days.mjs  lesson file checks
```
