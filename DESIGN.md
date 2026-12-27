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
| Wind | key turns, needle climbs | the dial warms; it flares at the top | ratchet, rising; two chimes at the top |
| Press a full key | key knocks on its stop | | wood |
| Swap | wheel draws back, next comes out; quick presses all count | the shoal's new path is drawn in lights | slide, then seat |
| Tap | fish bolt with bubbles, camera nudge | ring on the glass; eyes and lanterns flare | knock, rush |
| Spring catches or stops | shoal rises with bubbles, or sinks | | teeth catching, or a clunk |
| Shoals in step | one shared path; all three bring a curtain of bubbles | paths drawn | four rising notes |
| Lamp | chain swings | room goes dark, tank and fish glow | two clicks |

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
| Title, wide view | toy to the right of the kit's card |
| Title, upright phone | toy in the space above the card |
| Play, wide | centred, above the notice line; beside the action buttons on a tablet on its side, above them on a standing one |
| Play, upright phone | fills the width between the top row and the buttons |
| Play, phone on its side | above the meters, left of the buttons |
| Lean in | the water fills the view; on an upright phone it shows part of the tank and follows the hand |

Everything on `kit.hud.canvas` is placed from `kit.hud.layout()` each frame. The label sits above
its part, moves below when there is no room, stays inside the view, and is not drawn if it would
touch the kit's buttons, meters or pause button.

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
- **Weld** (`materials.ts`): merges many small shapes into one mesh per material.
- Kit pieces used: objective, three meters, two counters, notices.

## Do's and Don'ts

- Do keep a column's key, gear and shoal lined up; that is how the toy explains itself.
- Do give a new gear a sign, a tooth count and a path in `shoals.ts`, then add it to `GEARS`.
- Do draw surfaces from `materials.ts` and `textures.ts`; nothing solid is flat or untextured.
- Do keep the bottom right corner of the desk dark: the counters stand over it.
- Don't add a timer, a target or a fail state.
- Don't read element sizes or copy the kit's; use `kit.hud.layout()`.

## Validation

Run on the final source of stage 2 on 27 December 2026.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean, build succeeds, relative asset addresses |
| Keyboard run at 1280x720 | 27 of 27 passed: wind, three quick swaps, tap over a gear, every suggestion, quick and backward music, two and three in step, lamp off and on, lean in, 150 seconds untouched, pause, winding again, end, play again |
| Touch, uncaptured mouse, simulated controller | 14 of 14 passed, including no overlap of the kit's pieces at 390x844, 320x640, 844x390 and 768x1024 |
| The game's own drawing | cleared on the end and title screens, drawn again in play; 4 of 4 passed |
| The committed export, real frame loop, from a subpath | 3 of 3 passed: winds and taps, sound reaches the output, nothing missing |
| Tune data | every step has a note, a chord and a grace value in both directions |
| Console | one warning, from the template's renderer: `PCFSoftShadowMap has been removed` |
| Design probe (`taste.mjs`) | 14 of 16 passed |

How they ran: headless Chromium with software rendering. Except for the export run, the interaction
checks used a second build of the same `src/game` whose kit skips drawing between photographs, stepped at
60 steps a second. The probe and the export run had WebGL draw calls switched off. Photographs were looked
at for the title and end screens at 390 wide, play at 390x844, 844x390 and 1120x630, a swap, a tap, a
figure of eight, and tumble with the lamp out.

### Better Interface review

| Domain | Looked at | Outcome |
| --- | --- | --- |
| Accessibility | three input devices, reduced motion, color | the state of music and fish is given in words; the flare of eyes after a tap is off with reduced motion. The 3D parts have no screen-reader equivalent; the kit offers none |
| Layout | the shapes above | fixed: longer action names pushed the touch buttons over the meters (`index.ts:366`); a pale page lay under the counters (`room.ts:60`); the hand was left behind while the camera settled on a phone, so play began on a gear and not the main key (`hand.ts:107`) |
| Writing | objective, labels, notices | fixed: the line went blank after the first steps (`ideas.ts`); "twice as fast" was not true (`data.ts:23`); "Tap Press" clashed with the Tap button |
| Typography | label and counter text | no new sizes |
| Colors | text over the scene | label contrast unchanged from the figures above; the counters now stand over dark cloth, judged by eye, not measured |
| UI | answers to every press | fixed: a press while a gear was changing was lost (`gears.ts:126`); a swap did not show its effect until the fish got there (`trace.ts`) |

### Known limits

- The probe's two failures are in protected files: `index.html` has no favicon, description,
  `og:title` or `og:image`, and the kit's card has both a border and a shadow (`shell.css`).
- The kit's end screen always shows a score, so this toy shows "Score 0".
- A touch on the glass itself does nothing on a phone, because the kit passes no touch position to a
  game. The Tap button taps it from wherever the hand is.
- Frame rate on real graphics hardware was not measured. The scene is about 540 draw calls and
  350,000 triangles a frame, shadow pass included.
- The sound was confirmed present by level, not listened to. No real phone, controller or screen
  reader was used.
