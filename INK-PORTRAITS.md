# Ink portraits in GFS

GFS draws every word with a person in it as an **ink portrait**: a flat colour figure with a dark
ink outline, the style of `InkPortrait` in the Sketchlab repository
(`src/characters/InkPortrait.jsx` and `InkPeople.jsx` on its Development branch). Everything else
on the site keeps the flat 2D drawings with no outlines.

## Where people are drawn this way

- **Words with people:** all 36 family members, plus man, woman, child, baby, friend, teacher and
  doctor. The word cards, the day pages, the lesson screens and the Learn path all show them.
- **Parts of the body:** the labelled figure is a full-body ink portrait of a man in shorts, so the
  knees and legs can be pointed at.
- **Later:** any new people word (police officer, colleague, waiter, nurse, neighbour and so on) gets
  a look in `src/ink/people.js` instead of a flat drawing. The game in `GAME.md` can use the same
  people as its characters.

## How an ink portrait is built

`InkPortrait` is one plain React component that draws SVG. Nothing needs installing.

1. **A fixed grid.** The head and shoulders are drawn on a 240 × 250 grid. The full body uses a
   320 × 552 grid that runs from x −40 to 280 and y −4 to 548. Every shape is an SVG path in that
   grid.
2. **Parts drawn in layers.** From back to front: the back of the hair, the neck, the clothes (with
   their print clipped to the clothes' shape), the head, the face (brows, eyes, nose, mouth, blush),
   and the fringe on top. Each part is a filled shape with the same ink line around it
   (`lineColor`, `line` width, round ends), which gives the hand-inked look.
3. **Choices are data.** Hair styles, necklines, prints, noses, beards and glasses are named paths
   in `inkPieces.js` and the top of `InkPortrait.jsx`. A person is a list of choices:

   ```js
   { hair: 'bun', glasses: true, wrinkles: 'some', top: 'knit', neck: 'cardigan',
     hairColor: '#b9b4ba', skinColor: '#fbdcc4', topColor: '#7d62c9' }
   ```

   Options: `hair` (wavy, bob, long, bun, crop, curls, parted, layered, quiff, brushed, sideswept,
   swept, thinning, tuft, buzz, straight, waves, afro), `top` (dots, stripes, checks, plain,
   stipple, speckle, knit, hearts, leaves, fairisle, bands, pocket, bars), `neck` (scoop, crew,
   ribbed, collar, wrap, cardigan), `nose` (hook, straight, small, round), `beard` (none,
   moustache, full), `young`, `baby`, `wrinkles` (none, some, many), `glasses` and `glassesShape`,
   `earrings`, `freckles`, `lashes`, `boldBrows`, and a colour for each part.
4. **Moods.** Twelve moods (idle, happy, laugh, talk, think, listen, wink, love, surprised,
   confused, sad, sleepy) are sets of numbers for the mouth, eyelids, brows and head angle. The
   portrait eases from one set to the next, and on a full body every mood has its own arm pose.
5. **Movement.** One animation loop per portrait blinks, breathes, turns the head towards the
   pointer and lets the hair swing after the head. The loop only runs while the portrait is on
   screen, and stops for people who ask their device for reduced motion. Inside
   `<FigurePaused.Provider value={true}>` a portrait is a single still drawing with no loop.

## How GFS uses it

- `src/ink/InkPortrait.jsx` and `src/ink/inkPieces.js` are copies from Sketchlab. Only the scenery
  imports were taken out, because GFS shows portraits without scenes. Sketchlab itself isn't
  changed.
- `src/ink/people.js` holds one look for each people word, keyed by the word's picture id, and
  `BODY_MAN` for the body page. A look can be a list of people, which are drawn side by side (for
  example friend, cousin, twin, family, godfather with a baby).
- `src/ink/InkPerson.jsx` draws a word's people as head-and-shoulders portraits at a given size.
  On cards and lists they are still drawings, so a page of 36 family cards costs nothing. On the
  lesson's new-word screen and on the body page they move.
- `src/components/Doodle.jsx` checks `isPerson(id)` first: a people word gets `InkPerson`, any other
  word gets its flat drawing.
- The PNG pictures for the daily assessment docs (`npm run doodles`) still come from the flat
  drawings, because the ink portraits are drawn by the browser.

## Adding a new person

1. Add the word to a day file or a section file as usual, with its `icon` id, for example
   `"icon": "police-officer"`.
2. Add a look for that id to `PEOPLE` in `src/ink/people.js`, picking hair, clothes, extras and
   colours from the options above. Vary skin, hair and clothes so the people don't look alike.
3. Also add a flat drawing for the id in `src/illustrations/flat/` and the id to
   `src/illustrations/ids.json`, so the assessment docs have a picture too.
4. Build. The validation step checks the day files, and the word shows as an ink portrait.

## Things to keep in mind

- The ink outline is the one place where GFS drawings have outlines. That is on purpose, so people
  stand out from objects.
- Keep portraits still wherever many show at once, and let only one or two move at a time.
- A uniform or tool for a job (a police cap, a stethoscope) isn't one of the portrait's options yet.
  It can be added as a new `top` or as an extra path drawn over the bust, in the same ink style.
