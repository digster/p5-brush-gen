# p5-brush — Generative Art Experiments

A collection of generative art sketches using [p5.js](https://p5js.org/) and [p5.brush](https://github.com/acamposuribe/p5.brush), creating hand-drawn, mixed-media style artwork with watercolor fills, pencil strokes, hatching, and vector field flow lines.

Art generation is driven by a Claude Code skill (`/p5-brush`) https://github.com/digster/p5-brush that combines p5.brush API knowledge with artistic foundations — composition, value structure, color theory, edge quality, and selective rendering — to produce artwork that looks hand-made rather than algorithmic.

## Gallery

Open [`index.html`](index.html) for the full gallery, or any file in `output/` on its own.

### Rain on Elm Street

[![Dark city buildings with warm lit windows, a glowing shop and wet pavement in the rain](output/thumbnails/rainy-evening-street.jpg)](output/rainy-evening-street.html)

A rainy evening in the city. Dark buildings frame warm windows, a streetlamp glows beside a corner shop, and the wet pavement breaks every light into streaks. Three people with umbrellas add human scale.

### Golden Hour Oak

[![A lone oak on a green hill against a glowing orange sky](output/thumbnails/golden-hour-oak.jpg)](output/golden-hour-oak.html)

A lone oak on a hillside as the sun goes down. A winding path leads up to it, violet hills fade behind, and the upper left stays almost bare paper.

### Idyllic Landscape

[![An ochre house beside a winding blue river with purple mountains behind](output/thumbnails/idyllic-landscape.jpg)](output/idyllic-landscape.html)

A pasture at sunset: an ochre house with a terracotta roof, three purple mountain ranges, a winding river, fruit trees and a garden fence.

### Scenic Landscape

[![A cream cottage and orchard in front of pencil-hatched mountains and a low sun](output/thumbnails/scenic-landscape.jpg)](output/scenic-landscape.html)

Late light over pencil-hatched mountains, with a cream cottage, an orchard, a white fence and drifts of wildflowers.

## Usage

Each artwork is one standalone HTML file. There is nothing to build or serve, but the first load needs a connection because p5.js and p5.brush come from a CDN.

```bash
open index.html
```

To generate new artwork with Claude Code:

```
/p5-brush a misty harbor at dawn with fishing boats
```

## Adding a piece

1. Save the sketch as `output/<name>.html`.
2. Say what must be visible in it in `tests/compositions.js`.
3. Run `npm run thumbnails -- <name>`.
4. Add a card to `index.html` and an entry to the gallery above.
5. Run `npm test`. It fails if any of these steps is missing.

## Development

Only the tests and thumbnails need Node.js 20 or later.

```bash
npm install
npx playwright install chromium
```

| Command | What it does |
|---------|--------------|
| `npm test` | Paints every sketch in Chromium and checks it: no errors, the scene is recognisable, two loads match, it fits phones and laptops, and it has alt text |
| `npm run test:static` | Checks library versions, seeds and gallery entries without a browser |
| `npm run thumbnails` | Repaints the gallery thumbnails |

GitHub Actions runs `npm test` on every push.

## Tech Stack

- **p5.js** 2.3.4: creative coding framework
- **p5.brush** 3.3.2: natural media brushes (watercolor, pencil, charcoal, flow lines, vector fields)
- **WEBGL** rendering mode for GPU-accelerated drawing
- **Playwright** for browser tests

Every sketch loads these exact versions with integrity hashes, and `package.json` is the source of truth. To upgrade, change the version there, run `npm install`, update the script tags, then check every picture and refresh the thumbnails. A library update can change how paint looks.

## Skill Architecture

The `/p5-brush` skill consists of three files:

- **SKILL.md**: page template, critical rules, artistic foundations, API reference, anti-patterns and pre-delivery checks
- **REFERENCE.md**: palette recipes (8 moods), brush combination guides, composition templates, advanced technique snippets
- **UTILITIES.md**: reusable code patterns to inline (vector-field wrapper, organic shapes, dots, light pools, irregular spacing, layered washes)

## License

MIT
