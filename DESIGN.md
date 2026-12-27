# Clockwork Aquarium: the implemented design

What is in the source now, for whoever changes it next. `src/game` is the game; everything under
`src/platform`, `index.html` and the build files is the publisher's template and is not edited.

## Overview

A wind-up toy: a brass and mahogany aquarium on a desk, under a green reading lamp, at night. The
player is one hand. It winds keys, swaps gears, taps glass and pulls a lamp chain. Nothing is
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

## Layout

One composition, framed by `src/game/view.ts`. The camera stays square on to the tank; `view.ts`
picks a distance that fits the toy into the free part of the view, then slides the picture across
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
- **Spindle** (`buildSpindles`, `gears.ts`), **Key** (`buildMachine`, `machine.ts`), **Shoals**
  (`buildShoals`, `shoals.ts`), **Sound** (`createSound`, `sound.ts`; the tune is in `tune.ts`).
- **Weld** (`materials.ts`): merges many small shapes into one mesh per material.
- Kit pieces used: objective (one next step, then only what needs a hand), three meters, notices.

## Do's and Don'ts

- Do keep a column's key, gear and shoal lined up; that is how the toy explains itself.
- Do give a new gear a sign, a tooth count and a path in `shoals.ts`, then add it to `GEARS`.
- Do draw surfaces from `materials.ts` and `textures.ts`; nothing solid is flat or untextured.
- Don't add a timer, a target or a fail state.
- Don't read element sizes or copy the kit's; use `kit.hud.layout()`.

## Validation

Run on the final source on 27 December 2026.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | no errors |
| `npm run build` | source check clean (15 files), build succeeds, relative asset addresses |
| Keyboard run at 1280x720 | 16 of 16 passed: wind, Next part, swap, in step, tap, lean in, pause, tumble, lamp off and on, 200 seconds untouched, end, play again |
| Touch at 390x844 and 844x390 | wind and swap with the on-screen buttons, 4 of 4 passed; a drag then a tap counted a tap on the glass |
| Mouse without capture, and a simulated controller | 4 of 4 passed |
| Console | one warning, from the template's renderer: `PCFSoftShadowMap has been removed` |
| Design probe (`taste.mjs`) | 14 of 16 passed |

How they ran: headless Chromium with software rendering, which draws about one frame a second. The
interaction checks step the real build's frame loop at 60 steps a second and skip drawing except
for photographs. The design probe ran with WebGL drawing switched off; it measures the page's text
and boxes, not the 3D picture. Photographs were looked at for the title, play, ring, tumble, tap,
dark and end states, and for phone, side and tablet layouts.

### Better Interface review

| Domain | Looked at | Outcome |
| --- | --- | --- |
| Accessibility | keyboard, touch, controller; reduced motion; not relying on color | reduced motion stops the camera's sway and nudge. The 3D parts have no screen-reader equivalent; the kit offers none |
| Layout | the shapes above | fixed: the camera sank below the desk on the phone title (`view.ts`, now a lens shift); meters lay over a pale notebook (`room.ts`, moved); a tablet reserved a side column it did not need (`view.ts`) |
| Writing | labels, objective, briefing, end screen | fixed: a one-word last line in the briefing (`index.ts`) |
| Typography | label sizes, wrapping | two sizes, one line each |
| Colors | label contrast, computed | fixed: enamel gear signs washed out under the lamp (`gears.ts`) |
| UI | ring, label, press response | fixed: a held key could not be let go with an uncaptured mouse (`hand.ts`) |

### Known limits

- The probe's two failures are in protected files: `index.html` has no favicon, description,
  `og:title` or `og:image`, and the kit's card has both a border and a shadow (`shell.css`).
- The kit's end screen always shows a score, so this toy shows "Score 0".
- A tap on the glass itself does nothing on a phone, because the kit passes no tap position to a
  game. The player drags the ring there, or uses Next part, and presses Press.
- Frame rate on real graphics hardware was not measured. The scene is about 540 draw calls and
  350,000 triangles a frame, shadow pass included.
- The sound was confirmed present by level, not listened to. No real phone, controller or screen
  reader was used.
