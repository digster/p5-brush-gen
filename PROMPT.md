# Prompts

## 2026-03-17 — Idyllic Landscape

Generate a scenic landscape: an idyllic house in a pasture with mountains, a setting sun, fruit trees, and a river. Single standalone HTML file with a layered landscape composition using p5.brush's watercolor fills, pencil strokes, and hatching for a hand-drawn mixed-media aesthetic.

### Composition (back to front)
1. **Sky** — warm gradient via layered watercolor fills (sunset oranges, pinks, pale blues)
2. **Sun** — soft watercolor circle near horizon, warm golden tones
3. **Mountains** — overlapping mountain silhouettes with watercolor fill + pencil outlines, cool purple/blue tones
4. **Pasture/hills** — rolling green watercolor fills with grass texture via flow lines
5. **River** — curved watercolor shape with flow field lines for water texture
6. **House** — hatched rectangle body, triangular roof with pencil outline, warm earthy tones
7. **Fruit trees** — organic shapes: trunk lines + circular canopy fills with small fruit dots

## 2026-03-17 — Idyllic Landscape v2 (Artistic Overhaul)

Complete redesign fixing visual issues: wireframe house, angular mountains, hollow fruit dots, narrow river, faint sun. Key changes:

### Fixes Applied
- **brush.noStroke() everywhere** — removed all pencil outlines from filled shapes
- **brush.beginShape(0.6)** — curvature smoothing on mountains, hills, river for organic curves
- **brush.fillTexture(grain, border)** — added watercolor paper grain to all fills
- **3 mountain ranges** (was 2) — distant lavender, mid purple, near dark blue-purple
- **Sun: 5 concentric layers** (was 3) — higher opacity, larger, at (900, 300)
- **River 3x wider** — ~220px at bottom (was ~70px), with perspective narrowing
- **House redesign** — no hatching/pencil strokes, pure watercolor, moved to right-center (650-850)
- **Fruit fix** — short thick marker lines instead of hollow marker circles
- **300+ grass flow lines** (was 100) with directional bias and depth variation
- **Tree clustering** — 3 left, 2 right, 1 distant (was evenly spaced)
- **New elements** — cloud wisps, garden fence, path from house to river, ground shadows

## 2026-03-24 — Skill Enhancement: Artistic Foundations

Analyzed existing outputs and identified why they look algorithmic rather than artist-quality. Root cause: the skill file was purely an API reference with no artistic direction. Enhanced the skill with:

### Changes to Skill Files
- **SKILL.md restructured** — Added artistic foundations (composition, value structure, color theory, edge quality, selective rendering) BEFORE the API reference. Added brush technique guide, 10 anti-patterns with before/after code, and 13-item artist's checklist as pre-output gate. Grew from ~357 to ~950 lines.
- **REFERENCE.md created** — Palette recipes for 8 moods (golden hour, misty morning, stormy, spring, autumn, nocturne, Mediterranean, ink wash), 5 brush combination recipes, composition coordinate templates, and advanced technique code snippets.
- **UTILITIES.md created** — Documented reusable inline code patterns: irregular spacing, focal-aware rendering, color harmonization, atmospheric color shifting, organic vertex generation, layered wash builder, Gaussian clustering.

### Key Artistic Principles Added
- Focal point with maximum contrast (darkest dark meets lightest light)
- Value structure: plan darks/mids/lights before color
- Edge variety: hard/found at focal, soft/lost at periphery
- Color temperature: warm light → cool shadows
- Selective rendering: full → moderate → minimal based on focal distance
- Irregular spacing: noise-perturbed positions, never uniform intervals
- Multi-pass layered washes for richness (reserved for focal area, fill budget aware)
- 80/20 rule: 80% suggestion, 20% full rendering

## 2026-03-24 — Rain on Elm Street (Urban Scene)

Create an urban rainy evening scene — the project's first non-landscape subject. A quiet city street at dusk with warm golden window light contrasting cool blue-violet sky. Wet pavement mirrors the lights in elongated reflections.

### Composition
- **Focal point**: Lit shop front + streetlamp at right-third intersection (~620, 430)
- **Value structure**: Dark building silhouettes frame warm window glow — strongest contrast at focal shop
- **Color temperature**: Cool blue-violet sky/shadows vs warm amber window light
- **Selective rendering**: Full detail at focal shop, moderate on mid buildings, minimal on distant silhouettes

### Elements (back to front)
1. Sky — overlapping blue-violet bloom circles (not horizontal bands), warm urban glow near horizon
2. Distant buildings — misty roofline silhouettes with high bleed (0.5)
3. Left buildings — tall dark block, minimal windows, farthest from focal
4. Right buildings — moderate detail, some lit windows, catches ambient glow
5. Focal building — shop front with warm glow wash, dark red awning, HB structural strokes
6. Street — wet dark pavement with warm light spill from shop
7. Streetlamp — charcoal pole, marker bulb accents, 3-layer warm halo blooms
8. Windows — all stroke-based (marker lines for lit, 2H outlines for dark) to avoid small-shape crash
9. Reflections — elongated vertical marker strokes mirroring lights on wet pavement
10. Pedestrians — 3 charcoal umbrella silhouettes at different distances
11. Rain — diagonal flow lines using "waves" field
12. Paper grain + warm color echoes

### Technical Notes
- 30 filled shapes total (under 50 budget)
- Windows use 3 horizontal marker lines per window (stroke-only) — avoids p5.brush small filled shape crash
- `harmonize()` tints all colors 6-15% toward amber mother `#c48840` for palette unity
- Urban light pollution blooms in sky near horizon (warm amber on cool violet)
- Cool-tinted paper background `(225, 222, 232)` sets evening mood before any paint

## 2026-12-28 — In-depth Improvement Analysis

> Do an in-depth analysis for any improvements.

## 2026-12-28 — Carry Out the Analysis

> work on everything one after the other.

Follow-up to the analysis above: repair and repaint the four sketches on current library versions, update the `/p5-brush` skill, add browser tests and CI, remove Scenic Landscape's 2D backup, add a gallery page with thumbnails, and correct the docs.
