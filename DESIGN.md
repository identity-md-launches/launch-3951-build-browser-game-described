# Clockwork Aquarium: the implemented design

What is in the source now, for whoever changes it next. `src/game` is the game; everything under
`src/platform`, `index.html` and the build files is the publisher's template and is not edited.

## Overview

A wind-up toy: a brass and mahogany aquarium on a desk, under a green reading lamp, at night. The
player is one hand. It winds keys, swaps gears, taps the glass and pulls a lamp chain. Nothing is
scored and nothing can fail. The loop is wind, watch, change, run down, wind again. It ends only
when the player holds the lamp chain ("turn in"), which calls `kit.end` with `won: true`.

Three columns, read top to bottom, always belong together:

| Column | Spring (key) | Spindle | Shoal | Extra |
| --- | --- | --- | --- | --- |
| Left | Sprat spring | left gear | 7 red sprats | high notes in the tune |
| Centre | Main spring | centre gear | 3 gold carp | the music box, its tempo and direction; the wall gears, the watch, the bubbles |
| Right | Lantern spring | right gear | 2 blue lanternfish | bass notes in the tune |

Five gears (`GEARS` in `src/game/data.ts`): drift (long laps), quick (faster, spends the spring 1.5
times as fast), ring, eight, tumble (upside down). Running shoals on the same gear fall into step
on one shared path. On the centre spindle, quick speeds the tune up and tumble plays it backward.

Actions (`gameDefinition.actions`): Press (use what the hand is on), Tap (tap the glass from
wherever the hand is), Next (the next part: keys, gears, glass, lamp), Lean in.

### What the player is told

`src/game/ideas.ts` keeps the objective line filled at all times. What needs a hand comes first (all
run down, music slowing or stopped, a stopped shoal once the keys are known), then the first of nine
suggestions not yet done, in the order a player meets the parts: wind, swap, tap, all three springs,
faster, upside down, two in step, lamp, three in step. Doing them in another order counts, and none
is required. After the ninth it says "Play on, or hold the lamp chain to turn in".

| Kit piece | Shows |
| --- | --- |
| Objective | one line from `ideas.ts` |
| Meters | the tension of the three springs |
| Counters | Music (Steady, Quick, Backward, Starting, Slowing, Stopped) and Swimming (fish moving, of 12) |
| Notices | a shoal run down; shoals falling into step |

### What answers each act

| Act | Motion | Light | Sound |
| --- | --- | --- | --- |
| Wind | key turns, needle climbs | glints with each click; at the top the dial flares and a ring of glints flies off | ratchet, rising; two chimes at the top |
| Press a full key | key knocks on its stop | a few glints | wood |
| Swap | wheel draws back, next comes out; quick presses all count | the shoal's new path is drawn in lights; glints round the wheel as it seats | slide, then seat |
| Tap | fish bolt with bubbles, camera nudge, the moth takes off | ring on the glass; eyes and lanterns flare | knock, rush |
| Spring catches or stops | shoal rises with bubbles, or sinks | | teeth catching, or a clunk |
| Shoals in step | one shared path; all three bring a curtain of bubbles | paths drawn | four rising notes |
| Lamp | chain swings; the moth leaves the lamp for the glass, or goes back | room goes dark, tank and fish glow | two clicks; a cricket while it is dark |
| Lean in | camera moves to the glass; the hand goes to the glass if the keys leave the picture | | a rush of water, and the water stays louder |
| The tune plays | each melody note rises from the music box window; backward, it falls in upside down | gold for the tune, red for the sprats, blue for the lanternfish | the note itself |

## Colors

Kit theme, in `gameDefinition.theme` (`src/game/index.ts`): accent `#e0a63f` (meter fill, objective
bar, dot on the kit's cards), ink `#fff2d0` (text over the view), surface `#1c130b`.

Hand and label, drawn in `src/game/hand.ts`:

| Use | Value |
| --- | --- |
| Ring, dot and label title | `#fff2d0`, with a dark outline `rgba(20, 12, 4, 0.6)` |
| Label hint | `#e8d3a4` |
| Label panel | `rgba(28, 19, 11, 0.86)` |
| Winding arc | `#ffc65a`, or `#ff8a5c` below 22 percent tension |
| Path lights (`trace.ts`) | sprats `#ff8a66`, carp `#ffce6a`, lanternfish `#7cc4ff` |

Computed contrast of label text on its panel: title 10.96:1 over a pure white scene and 16.85:1
over black; hint 8.30:1 and 12.76:1.

Music notes (`sparks.ts`) use the path-light colors, so a voice and its shoal match. Glints are warm brass,
`(1, 0.72, 0.32)` times their brightness.

Scene surfaces are shared in `src/game/materials.ts`: brass, old brass, copper, steel, iron,
mahogany. Gear enamels are in `GEARS`; each gear also has its own sign, tooth count and size, so
color is never the only difference. Fish skins are in `src/game/fish.ts`.

## Typography

- The kit's cards use the template's Rubik and its sizes. The game does not set them.
- The hand's label uses the system sans: title 700 at 15px, hint 500 at 13px. No other sizes.
- The maker's plate in the scene is Georgia (serif fallback), drawn into a texture.
- Labels are sentence case and name the action for the device in use: "Hold click or F to wind",
  "Hold Press to wind", "Hold right trigger to wind".
- Action names are seven letters or fewer, so the touch buttons stay clear of the meters on a phone.

## Layout

One composition, framed by `src/game/view.ts`. The camera stays square on to the tank; `view.ts`
chooses a distance that fits the toy into the free part of the view, then slides the picture across
the lens (`setViewOffset`) instead of moving the camera sideways.

| Shape | Framing |
| --- | --- |
| Title, wide view | the whole toy, right of the kit's card, on a desktop and on a phone on its side |
| Title, upright phone | toy in the space above the card |
| Play, wide | centred, above the notice line; beside the action buttons on a tablet on its side, above them on a standing one |
| Play, upright phone | fills the width between the top row and the buttons |
| Play, phone on its side | above the meters, left of the buttons |
| Lean in | the tank fills the view, set high enough that the brass sill clears the kit's meters; on an upright phone it shows part of the tank and the keys, and follows the hand |

Everything on `kit.hud.canvas` is placed from `kit.hud.layout()` each frame. The label sits above
its part, moves below when there is no room, stays inside the view, and is not drawn if it would
touch a piece of the kit. The ring and dot are clipped to the same rule, notices included while one shows.
The hand is kept inside `layout.free` when the player moves it, and will not take hold of a part whose ring
would run off the top or bottom.

## Elevation & Depth

Depth comes from light: one shadow-casting spot under the shade, a warm bounce on the front, a dim
blue fill, haze that starts behind the tank whatever the camera's distance, light patterns on the
gravel and back plate, and a light bloom pass (skipped at low quality). The label is a flat panel
with no border or shadow. With the lamp out, a teal light in the tank and glowing eyes and lanterns
take over.

## Shapes

Circles are controls: dials, gears, the lamp ball, and the ring that closes on them. Cases, books
and frames are boxes with a small rounded edge. The label's corners are 8px.

## Components

- **Hand** (`createHand`, `hand.ts`): takes the nearest part, or the glass. Holds a key while Press
  is down and lets go when dragged off it, so a mouse the page cannot capture still works.
- **Part**: a key, gear or lamp with a position and radius. Add one to `parts` in `index.ts` and it
  can be aimed at, reached with Next part, and labelled in `labelFor`.
- **Traces** (`buildTraces`, `trace.ts`): a shoal's path as 84 points of light, bright for 3.4 seconds after
  a swap and faint while the hand is on its gear or key.
- **Ideas** (`createIdeas`, `ideas.ts`): the objective line. Add a suggestion to `LIST`.
- **Spindle** (`buildSpindles`, `gears.ts`), **Key** (`buildMachine`, `machine.ts`), **Shoals**
  (`buildShoals`, `shoals.ts`), **Sound** (`createSound`, `sound.ts`). The tune is in `tune.ts`: two
  sixteen-bar parts played plain, dressed, second part, dressed; 77 seconds on a full spring.
- **Sparks** (`buildSparks`, `sparks.ts`): 120 pooled glints (`burst`) and 12 pooled notes (`note`). `sound.ts`
  calls back with each note it plays.
- **Company** (`buildCompany`, `company.ts`): the moth and the steam off the tea.
- **Weld** (`materials.ts`): merges many small shapes into one mesh per material.
- Kit pieces used: objective, three meters, two counters, notices.

## Do's and Don'ts

- Do keep a column's key, gear and shoal lined up; that is how the toy explains itself.
- Do give a new gear a sign, a tooth count and a path in `shoals.ts`, then add it to `GEARS`.
- Do draw surfaces from `materials.ts` and `textures.ts`; nothing solid is flat or untextured.
- Do keep the bottom right corner of the desk dark: the counters stand over it.
- Don't add a timer, a target or a fail state.
- Don't read element sizes or copy the kit's; use `kit.hud.layout()`.

## Sound

Everything in `sound.ts` goes through one mix (gain 1.9) and a soft ceiling (a compressor at -9 dB) into
`kit.audio.out`. The bed is moving water, always on; the works tick while any spring runs. The tune keeps the
main spring's time. Sounds of the hand come from the left, middle or right of the desk.

## Quality and motion

| Setting | Effect |
| --- | --- |
| High | 2048 shadow map, bloom, all glints and notes |
| Medium | 1024 shadow map, bloom |
| Low | no shadows (kit), no bloom, half the glints, melody notes only, 40 of 110 dust motes |
| Reduced motion | no camera nudge or sway, no flare of eyes, a quarter of the glints, notes fade in place, a slower moth |

Quality can be changed in the middle of play: the shadow map and the dust follow at once.

## Validation

Run on the final source of stage 3 on 27 December 2026.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean (19 files), build succeeds, relative asset addresses |
| Play from title to end and back | 27 of 27 on each of: keyboard, mouse, touch, simulated controller, and keyboard at low quality with reduced motion |
| Nothing drawn touches the kit or an edge | 0 problems at 1280x720, 390x844, 844x390, 320x640, 768x1024 and 1024x768: 16 states each, every part, both shots, read from the pixels |
| Left alone for 108 seconds | all three run down, still playing, wound again |
| Real frame loop, WebGL draw calls stubbed | winds, turns in, sound reaches the output, only the page, one script and one style sheet requested |
| Sound, rendered offline and measured | tune about -18 dBFS, loudest peak 0.61 of full scale, bed about -36 dBFS after the spring stops, never silent; notes 0.32 s apart on a fair spring, 0.44 s, then 0.62 s as it runs out |
| Console | one warning, from the template's renderer: `PCFSoftShadowMap has been removed` |
| Design probe (`taste.mjs`), on the untouched export | 14 of 16 passed |

How they ran: headless Chromium with software rendering, on the files in `dist` served from a subpath. The
interaction and fit checks stepped the page's clock by hand and skipped drawing between photographs, and most
inputs were dispatched events. Photographs were looked at for the title at 1280x720 and 844x390, play at all three
sizes, winding to full, a swap, a tap, tumble, two in step, lamp out, leaning in, the end card, and low quality.

### Better Interface review

| Domain | Looked at | Outcome |
| --- | --- | --- |
| Accessibility | five ways to play, reduced motion, color | the state of music and fish is given in words. The 3D parts have no screen-reader equivalent; the kit offers none |
| Layout | the six sizes above | HIGH, fixed: a false jump of the mouse when the browser captures it threw the hand into a corner, so the first press did nothing (`hand.ts`, `JUMP`, `CAPTURE`). MEDIUM, fixed: the title card covered part of the tank on a phone on its side (`view.ts`, `TITLE`); the ring could cross the kit's buttons and notices (`hand.ts`, `ctx.clip`); leaning in put meter labels over bright brass (`view.ts`, `CLOSE`) |
| Writing | title, briefing, labels, end card | fixed: result labels wrapped and pushed Play again off a short screen (`index.ts`, `goodnight`) |
| Typography | label and end card | no new sizes |
| Colors | text over the scene | label contrast as computed above; the kit's text over the scene was judged by eye |
| UI | an answer to every act | fixed: seating wheels, full keys, the tune and the lamp had thin answers (`sparks.ts`, `company.ts`); swapping two gears quickly lost one wheel's landing (`index.ts`, `seatIn`); a ragged line of light round the shade (`room.ts`); the drawing could stay on the end card (`hand.ts`, `clear`); the whole mix was about 15 dB too quiet (`sound.ts`) |

### Known limits

- The probe's two failures are in protected files: `index.html` has no favicon, description,
  `og:title` or `og:image`, and the kit's card has both a border and a shadow (`shell.css`).
- The kit's end screen always shows a score, so this toy shows "Score 0".
- A touch on the glass itself does nothing on a phone, because the kit passes no touch position to a
  game. The Tap button taps it from wherever the hand is.
- Leaning in on a tablet lying on its side leaves the kit's meters over a dial, where they are harder to read.
- Frame rate on real graphics hardware was not measured. The scene is about 480 draw calls and 325,000 triangles
  a frame, shadow pass included (540 and 350,000 before), and a frame's script takes 4 to 5 ms here.
- The sound was measured, not listened to. No real phone, controller or screen reader was used.
