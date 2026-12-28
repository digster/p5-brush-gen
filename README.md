# p5-brush — Generative Art Experiments

A collection of generative art sketches using [p5.js](https://p5js.org/) and [p5.brush](https://github.com/acamposuribe/p5.brush), creating hand-drawn, mixed-media style artwork with watercolor fills, pencil strokes, hatching, and vector field flow lines.

Art generation is driven by a Claude Code skill (`/p5-brush`) https://github.com/digster/p5-brush that combines p5.brush API knowledge with artistic foundations — composition, value structure, color theory, edge quality, and selective rendering — to produce artwork that looks hand-made rather than algorithmic.

## Gallery

### Idyllic Landscape (v2)
A scenic pasture scene featuring a warm ochre house with terracotta roof, three purple mountain ranges, a prominent golden sun, wide flowing river, clustered fruit trees, cloud wisps, a garden fence, and a path — all rendered with organic watercolor fills, curvature-smoothed shapes, and rich paper textures.

**File:** `output/idyllic-landscape.html`

### Rain on Elm Street
A rainy evening urban scene — the collection's first cityscape. Dark building silhouettes frame warm golden window light, a streetlamp casts a layered amber halo, and wet pavement mirrors everything in elongated reflections. Three umbrella-carrying pedestrians add human scale. Rendered with watercolor washes, charcoal strokes, marker light accents, and diagonal rain flow lines.

**File:** `output/rainy-evening-street.html`

### Scenic Landscape
An enhanced landscape with atmospheric perspective, wind effects via brush wiggle, paper grain overlay, and a watercolor polygon helper for reusable fill+outline patterns.

**File:** `output/scenic-landscape.html`

## Usage

Each artwork is a standalone HTML file. Open directly in any modern browser:

```bash
open output/idyllic-landscape.html
```

No build step or server required — p5.js and p5.brush are loaded via CDN.

To generate new artwork via Claude Code:

```
/p5-brush a misty harbor at dawn with fishing boats
```

## Tech Stack

- **p5.js** v2.2.2 — Creative coding framework
- **p5.brush** v2.0.2-beta — Natural media brushes (watercolor, pencil, charcoal, flow lines, vector fields)
- WEBGL rendering mode for GPU-accelerated drawing

## Skill Architecture

The `/p5-brush` skill consists of three files:

- **SKILL.md** — Artistic foundations (composition, value, color, edges, rendering) + API reference + anti-patterns + pre-output checklist
- **REFERENCE.md** — Palette recipes (8 moods), brush combination guides, composition templates, advanced technique snippets
- **UTILITIES.md** — Reusable code patterns for inline use (irregular spacing, focal-aware rendering, color harmonization, organic shapes, layered washes)

## License

MIT
