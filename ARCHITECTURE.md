# Architecture

## Overview

A collection of standalone generative art sketches. Each file in `output/` is a complete web page: HTML, CSS and one p5.js sketch, with p5.js and p5.brush loaded from a CDN. There is no build step and no code shared between sketches.

Around them sit a static gallery page and a test suite. Neither is needed to view a sketch.

## Structure

```
p5-brush-gen/
├── index.html               # Gallery page, hand-written
├── output/
│   ├── *.html               # One standalone sketch per file
│   └── thumbnails/*.jpg     # Painted by scripts/thumbnails.js, never edited by hand
├── tests/
│   ├── sketches.spec.js     # Paints each sketch in Chromium and inspects the result
│   ├── compositions.js      # What must be recognisable in each picture
│   ├── collection.spec.js   # Versions, seeds, gallery entries (no browser)
│   ├── gallery.spec.js      # The gallery page itself
│   └── support/             # Page opening, pixel sampling, library lookup
├── scripts/thumbnails.js
├── .github/workflows/test.yml
├── LEARNINGS.md             # Verified p5.brush behaviour and pitfalls
├── PROMPT.md                # Log of prompts
└── memory/                  # Work log, one file per day
```

## Anatomy of a Sketch

1. **`setup()`**: canvas (WEBGL), pixel density capped at 2x, `role` and `aria-label`, angle mode, `brush.scaleBrushes(3)`.
2. **`draw()`**: both seeds, origin shifted to the top left, background, then one function per layer from back to front.
3. **`noLoop()`**: ends `draw()`. The tests and the thumbnail script use it as the signal that painting is done.

Painting would also work in `setup()`. Keeping it in `draw()` is a convention, so that every sketch reads the same way.

### Conventions

- **`paintShape(points, colour, { wash, fill, tint, bleed, curve })`** is repeated in every sketch. `wash()` sets how light or dark a shape is and `fill()` adds the watercolour on top, because `fill()` alone is always translucent.
- **Vector fields are scoped.** Each `brush.field()` or `brush.wiggle()` is followed by `brush.noField()`.
- **Light is plain p5, paint is p5.brush.** Glows and sky gradients use p5 shapes, since brush colours mix like pigment.
- **Errors are never caught.** A broken sketch must look broken. An earlier 2D fallback hid a crash for months.
- **Helpers are copied, not imported**, so every file stays standalone. Change a shared helper in every sketch and in the skill's template.

## Library Versions

`package.json` is the single source of truth. npm installs the same files jsDelivr serves, so `tests/support/libraries.js` derives the expected CDN URL and integrity hash from `node_modules`, and `collection.spec.js` compares them with each sketch's script tags.

p5 is held at 2.3.4 because 2.4.0 requests a translation file next to the page and logs an error when it is missing.

## Tests

```bash
npm test                                   # everything, about a minute
npm test -- -g golden-hour-oak             # one sketch
npm run test:static                        # no browser, instant
```

- **Offline and repeatable.** `openSketch()` answers CDN requests from `node_modules` and refuses every other request. Chromium uses software WebGL, so results do not depend on the GPU. A few pixels can still differ between two loads on some machines, and the test allows for that.
- **One paint, many checks.** Painting takes several seconds, so each sketch is painted once in `beforeAll` and then inspected.
- **Composition checks.** `compositions.js` samples the average colour of small boxes, such as "a dark building" or "a blue river". They catch pictures that run without errors but come out blank, pale or bent. Update the boxes when a composition changes.

## The `/p5-brush` Skill

New sketches are written by a Claude Code skill that lives in [its own repository](https://github.com/digster/p5-brush) and installs to `~/.claude/skills/p5-brush/`:

- **SKILL.md** is loaded on every run: page template, critical rules, artistic foundations, anti-patterns, API reference, checklist.
- **REFERENCE.md** adds depth on demand: palettes for 8 moods, brush combinations, composition templates, technique snippets.
- **UTILITIES.md** holds code patterns to inline.

The skill's template pins the same library versions as `package.json`. Upgrade both together.
