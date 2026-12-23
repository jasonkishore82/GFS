# GFS game plan: "A Day with Finneas"

A new section on GFS, called **Play**, that turns the Daily Activities words into a game you can play and learn from at the same time. Each room or activity of the day is a level. You finish a level by finding, hearing and naming everything in it, in German, French or Spanish.

This sits beside REDESIGN.md and uses the same flat 2D style, colours, Finneas and the language pill.

---

## 1. The idea in one paragraph

The player follows one day of someone's life, from going to sleep to going to bed again. Each part of the day is a flat 2D scene, like the bedroom or the road to work. Every object in the scene is a word from the Daily Activities tab. You learn the words by exploring the scene, then prove you know them in short challenges. Clear a level and the door to the next room opens. Finneas the owl is your guide all through the day.

## 2. Levels (from the Daily Activities tab)

| Level | Scene | Words |
|---|---|---|
| 1 | Sleeping (bedroom) | 24 |
| 2 | My room (devices) | 20 |
| 3 | Waking up (bathroom) | 16 |
| 4 | Living room | 16 |
| 5 | Dining room | 15 |
| 6 | Kitchen | 12 |
| 7 | Getting dressed | 12 |
| 8 | On the road | 24 |
| 9 | At work | 20 |
| 10 | Lunch | 16 |
| 11 | Evening at home | 16 |

The levels are read from the sheet's "Activity / Room" column, so a new room added to the sheet becomes a new level. A green row in the sheet marks the end of a level.

The day is drawn as a map: a winding path from the bedroom, through the house, out onto the road, into the office and back home at night. The sky behind the map moves from night to morning to evening as you go.

## 3. How a level plays

Every level has the same four steps, so it's easy to learn and the words do the work.

### Step 1: Explore (learn)
- The room is one big flat illustration. Every object that is a word can be tapped.
- Tap an object: it bounces, its name pops up in the language you picked, and you hear the native voice say it. The English word shows smaller underneath.
- Tapped objects get a small tick. Explore ends when you have tapped them all.
- Verbs ("to sleep", "to brush your teeth") are shown as a little animated action by a person in the scene, so they can be tapped too.

### Step 2: Find it (listen)
- Finneas says a word out loud, for example "das Kissen". You tap the right object.
- Right: the object glows green and you get a star. Wrong: it shakes, and Finneas says the word again with the right object highlighted after two misses.

### Step 3: Name it (recall)
- An object lights up and you choose its name from 3 or 4 options. Later levels change this to spelling it with letter tiles (with the umlauts and accents as tiles too: ä, é, ñ and so on).

### Step 4: Do the day (use it)
- A short story challenge using the words in order: "Wake up, turn off the alarm clock, put on your slippers." You tap the objects in the right order, or drag them onto the person.
- This step is what makes it feel like a game rather than flashcards.

Finishing step 4 clears the level. The door opens with a little animation and the next scene unlocks on the map.

## 4. Scoring and rewards

- **Stars:** up to 3 per level, based on mistakes in steps 2 to 4.
- **Hearts:** 5 per level. A wrong answer costs one. Run out and you replay that step, not the whole level.
- **Streak:** play at least one level a day to keep a streak going, shown with Finneas on the Progress page.
- **Collection:** each word you get right three times goes into your word collection. The collection is per language, so learning the bedroom in French and then in German fills two collections.
- **Rewards:** clearing levels earns small things for the scene, like a new blanket colour or a poster on the bedroom wall, and outfits for Finneas (a scarf, a little backpack for the road level, a tie for work).

## 5. Learning built into the game

- **Spaced review:** words you got wrong come back more often. A "Morning review" round before a new level mixes in old words from earlier levels.
- **Language pill:** the same German / French / Spanish pill from the redesign sits at the top. Switching it replays the level in the new language, and stars are kept per language.
- **Articles matter:** nouns always show with der/die/das, le/la, el/la, and the article is coloured by gender, so you learn the gender with the word.
- **Hard mode:** after you clear all levels, a timer mode and a "no English" mode unlock.
- **Links to the rest of GFS:** words a player keeps missing are added to a "Practice" list, and the daily assessments can pull from the same words.

## 6. Screens

1. **Play home (day map):** the path of levels, stars on each, locked levels greyed with a padlock, and Finneas standing at the next level.
2. **Level intro:** scene name, word count, best stars, Start button.
3. **Scene screen:** the room illustration with the language pill at the top, hearts and a progress bar for the current step.
4. **Challenge overlays:** Find it, Name it and Do the day, drawn over the scene.
5. **Level complete:** stars, words learned, reward, Next level.
6. **Collection:** all words collected, grouped by room, with the doodle and audio.

## 7. Art

- Every scene is a flat 2D vector illustration in the same style and palette as the new Finneas: clean shapes, solid colours, hard-edged shading blocks, no outlines or sketchy lines.
- Each word object is its own SVG group with an id matching the word (for example `pillow`), so it can be tapped, highlighted and animated on its own.
- One simple person character appears in every scene, used for the verbs.
- Scenes are designed for a phone first (portrait), and stretch wider on a computer.

## 8. How it is built

- **Data:** a new file `src/data/activities.json`, made from the Daily Activities tab: levels in order, each with its words in four languages and the SVG id of the object for each word. A small script turns the sheet into this file, so new words in the sheet can be added to the game the same way the daily words reach the site.
- **Audio:** the same native voices as the rest of the site (Katja, Denise, Elvira, Ava), recorded on deploy like the other clips.
- **Code:** a `Play` section with a `LevelMap`, `Scene`, `ExploreStep`, `FindStep`, `NameStep` and `StoryStep`. The scene SVGs live in `src/game/scenes/`.
- **Progress:** saved in the browser (local storage), so there is no sign-in. Stars, hearts, streak and collection are kept per language.
- **Sound and motion:** small tap sounds, a bounce on correct answers and a shake on wrong ones. A setting turns sounds and motion off.

## 9. Build order

1. Data file from the sheet, plus the Play home map with the 11 levels (locked and unlocked).
2. Level 1 (bedroom) fully playable: scene, all four steps, stars and hearts. This is the test level.
3. The other 10 scenes and their story challenges.
4. Rewards, Finneas outfits, collection and streak.
5. Spaced review, hard mode and links to the Practice list and assessments.

## 10. Open questions for later

- Should the player choose a character (or name), or is it always the same person?
- Should levels unlock strictly in order, or can any room be played after the first?
- Should there be a leaderboard or sharing of scores, or keep it personal?
