# Ink portraits in GFS

GFS draws every word with a person in it as an **ink portrait**: a flat colour figure with a dark
ink outline, in the style of `InkPortrait` in the Sketchlab repository
(`src/characters/InkPortrait.jsx` and `InkPeople.jsx` on its Development branch). Verbs, feelings,
opposites and other action words are **ink scenes**: the same people as whole figures, with props, that
move. Plain objects, animals, places and flags mostly keep the flat 2D drawings with no outlines.

## Where people are drawn this way

- **Words with people:** all 36 family members, plus man, woman, child, baby, friend, teacher and
  doctor. The word cards, the day pages, the lesson screens and the Learn path all show them.
- **Parts of the body:** the labelled figure is a full-body ink portrait of a man in shorts, so the
  knees and legs can be pointed at.
- **Verbs, feelings, opposites and other action words:** ink scenes, see below.
- **Later:** any new word with a person in it is drawn in ink too. The game in `GAME.md` can use the same people.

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

   Options: `hair` (pigtails, wavy, bob, long, bun, crop, curls, parted, layered, quiff, brushed, sideswept,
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
- `src/ink/InkPerson.jsx` draws a word's people from the hips up, with both arms and hands, at a given size.
  Their poses are in `src/ink/portraits.jsx`: one for each feeling, a few ways of standing for everyone else.
  On cards and lists they are still drawings, so a page of 36 family cards costs nothing. On the
  lesson's new-word screen and on the body page they move.
- `src/components/Doodle.jsx` checks `isPerson(id)` first: a people word gets `InkPerson`, any other
  word gets its flat drawing.
- The PNG pictures for the daily assessment docs (`npm run doodles`) show the same ink people and scenes, each
  at its clearest moment.

## Ink scenes

A scene is a picture drawn as a pure function of time:

```jsx
'to-wave': { loop: 2.4, still: 0.3, art: (u) => <Fig look={CAST.sam} s={0.21} at={[48, 91]} ... /> }
```

- `u` runs from 0 to 1 over `loop` seconds. `still` is the moment that shows the word best: it is what lists,
  the assessment pictures and people who ask for reduced motion see. Use `loop: 0` for a picture that doesn't move.
- `src/ink/figure.jsx` has `Fig`, the whole person. Arms and legs are placed by where the hand or foot goes
  (`armR={{ to: [x, y], bend, hand, held }}`, with `hand` one of rest, open, flat, fist, point, thumb, none; `legL={{ to: [x, y] }}`), and the elbow or knee follows. `at` is the
  ground point, or the foot of the picture when `bust` is set. It also has small helpers: `I` (inked path), `Ic`, `Ie`, `Ir`
  (circle, ellipse, rectangle), `Ground`, `Bubble`, `Cloud`, `Bulb`, `Heart`, `Star`, `Mark` (question mark), and
  `keys`, `wave`, `swell` for timing.
- `src/ink/cast.js` holds the twelve people who come back in the scenes.
- `src/ink/scenes/*.jsx` hold the pictures, and `src/ink/scenes.jsx` lists those files. Props to reuse: `Table`, `Mug`,
  `Book` (verbs1), `Door`, `Box`, `Gift`, `Ball`, `Phone` (verbs2), `Seat` (verbs4), `Clock` (routine), `Puppy` (grammar).
- `to-walk` is the walking stick figure from Sketchlab, in `src/ink/StickWalk.jsx`. Keep it as it is.
- `src/ink/InkScene.jsx` plays a scene. At most two pictures move at a time: the one nearest the middle of the
  screen, and the one being pointed at or tapped (`src/lib/stage.js`).

## Adding a picture for a new word

1. Choose the kind. A person who only needs a face and clothes (a job, a relative) gets a look in `PEOPLE` in
   `src/ink/people.js`. An action, a feeling, an opposite, or a person with a prop gets a scene in
   `src/ink/scenes/daily.jsx`. A plain object gets a flat drawing.
2. Add the id to `src/illustrations/ids.json`, and use it as the word's `icon`. Never rename an id.
3. Check it against the list below.
4. Run `npm run doodles`, look at the PNG it made, and commit it with the drawing.

## Quality checklist

A picture is ready only when every line is true.

**Meaning**
- Cover the word. Someone can still name it from the picture at card size (about 96 px) and in a small list (48 px).
- It can't be mistaken for its opposite or a neighbour on the same page. Opposites share the same things and
  differ in one.
- One idea, one or two figures, at most one symbol (an arrow, a heart, a question mark). No written words.

**Drawing**
- Look at it at three sizes: 48 px, 96 px and **full lesson size, about 670 px wide**. Faults in arms and hands only
  show at the largest.
- An arm starts at the shoulder and bends at an elbow, with a clean cuff and wrist. A raised hand hangs from a low
  elbow. No join, gap or patch shows, and an open hand is about half as tall as the face.
- Nothing important is cut off at the edge, and hands don't cover the face unless the word needs it.
- Heads, arms and legs keep their proportions, feet stand on the ground, and hands touch what they hold.
- It reads on the light, cream and dark backgrounds. Pale things have an ink outline or a coloured backing.
- People vary in age, skin, hair and clothes, and no word mocks anyone.

**Movement**
- It moves only if the movement explains the word. Objects that gain nothing stay still.
- Weight and timing: a wind-up, the action, a follow-through and a rest. Not a constant wobble.
- The end of the loop meets the beginning with no jump, and nothing slides under a standing foot.
- `still` shows the peak of the action and works on its own.

**Speed**
- Plain paths only: no filters, blurs, masks or bitmaps inside a scene, so it stays smooth on an older phone.

## Things to keep in mind

- A picture with a person, or a person's hand, in it is always an ink picture, never a flat one.
- A uniform or tool for a job (a police cap, a stethoscope) is a small `badge`, drawn in
  `src/illustrations/flat/badges.jsx`.

## Arms and hands

Nobody is armless. A `bust` figure is drawn to the hips, and an arm without a target hangs at its side.

- Give both hands something to do where it helps the word: thumbs up, hands on the cheeks, holding the prop.
- Thumbs up or down: the shoulder, a clearly bent elbow, then the hand, all inside the picture. See `good` and `bad`.
- `armL`/`armR` take `{ to, raw: true }` for a point on the figure's own grid (shoulders y 209, chin 164, hips 300).
- For an arm folded tight, such as a hand on the cheek, also give `elbow`.
- A drawing on the face (tears, foam) goes in `<OnFace>`. Someone behind a table goes in `<Behind y>`.
- Leave a figure as `bust="chest"` only for a photo or a close-up of the head.
