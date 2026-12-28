# Architecture

## Overview

This project is a collection of standalone HTML files, each containing a complete generative art sketch. No build system, no dependencies beyond CDN-loaded libraries.

## Structure

```
p5-brush/
├── output/              # Generated artwork HTML files
│   └── *.html           # Each file is self-contained (JS + CSS + HTML)
├── ARCHITECTURE.md
├── CLAUDE.md
├── PROMPT.md            # Log of generation prompts
├── README.md
└── LICENSE
```

## Rendering Pipeline

Each sketch follows the same pattern:

1. **Setup** — `createCanvas(w, h, WEBGL)` + `brush.scaleBrushes()` + `randomSeed()` for reproducibility
2. **Layer composition** — Scene elements drawn back-to-front (painter's algorithm)
3. **State machine drawing** — p5.brush operates as a state machine: set fill/stroke/hatch state, then draw shapes
4. **Static output** — `noLoop()` renders a single frame

## Key p5.brush Patterns

- **Watercolor fills**: `brush.fill(color, opacity)` + `brush.fillBleed(strength, "out")` — bleed controls paint diffusion
- **Fill texture**: `brush.fillTexture(grain, border)` — adds watercolor paper grain and edge effects
- **Curvature smoothing**: `brush.beginShape(0.6)` — curvature 0–1 smooths polygon edges into organic curves
- **Pencil outlines**: `brush.set("2H"|"HB", color, weight)` — activates stroke on subsequent shapes (use sparingly — `brush.noStroke()` for clean watercolor)
- **Hatching**: `brush.hatchStyle(brush, color, weight)` + `brush.hatch(dist, angle, opts)` — textured fill
- **Flow lines**: `brush.field("curved"|"seabed"|"waves"|"zigzag"|"truncated")` + `brush.flowLine(x, y, len, dir)` — organic strokes following vector fields
- **Custom shapes**: `brush.beginShape(curvature)` / `brush.vertex(x,y)` / `brush.endShape(CLOSE)` — freeform polygons with optional curvature
- **Splines**: `brush.spline(points, curvature)` — smooth stroke curves through control points

## Conventions

- Warm paper background: `rgb(252, 248, 240)`
- `randomSeed(42)` for reproducible output
- All coordinates in standard screen space (0,0 = top-left) despite WEBGL mode (p5.brush handles translation)

## Skill File Architecture

The p5-brush skill (`~/.claude/skills/p5-brush/`) consists of three files that drive output quality:

```
~/.claude/skills/p5-brush/
├── SKILL.md        # Primary: artistic foundations + API reference + anti-patterns + checklist
├── REFERENCE.md    # Depth-on-demand: palette recipes, brush combos, composition templates, technique snippets
└── UTILITIES.md    # Reusable code patterns to inline: spacing, focal rendering, color, shape generation
```

**SKILL.md** is loaded on every `/p5-brush` invocation. It places artistic principles (composition, value structure, color theory, edge quality, selective rendering) *before* the API reference, ensuring art direction shapes every technical decision. Key sections:
- **Artistic Foundations** — mindset, composition frameworks, value mapping, color temperature, edge variety, selective rendering
- **Brush Technique Guide** — when/why to use each brush, watercolor/dry media/mixed media recipes
- **Anti-Patterns** — 10 explicit "don't do this → do this instead" rules with code examples
- **Artist's Checklist** — 13-item pre-output gate ensuring compositional planning

**REFERENCE.md** provides depth when needed — palettes for 8 moods, 5 brush combination recipes, composition coordinate templates, and advanced technique code snippets (organic skies, atmospheric depth, water reflections, foliage clustering).

**UTILITIES.md** documents inline code patterns (not an importable module — each output is standalone HTML). Patterns include irregular spacing, focal-aware rendering parameters, palette harmonization, organic vertex generation, and layered wash builders.
