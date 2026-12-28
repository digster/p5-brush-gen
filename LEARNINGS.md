# Learnings

Checked on 2026-12-28 against p5.js 2.3.4 and p5.brush 3.3.2, in Chromium. Earlier notes for the 2.0 betas were partly wrong and have been replaced.

## Paint

1. **`brush.fill()` cannot make a dark or solid shape.** It is translucent at any opacity. `#2a2420` at opacity 180 averages `rgb(213, 207, 203)` on white. `brush.wash()` at 235 averages `rgb(50, 43, 39)`. Set the value with `wash()` and put `fill()` on top for texture.

2. **Opacity below 30 is barely visible.** Useful fills start around 40. On the 2.0 betas, opacities up to about 30 left no paint at all.

3. **Bleed grows faster than its value.** 0.02 to 0.05 is crisp, 0.1 is soft, 0.25 is loose. Above 0.4 the paint runs far outside the shape. The fourth argument of `fillBleed()` is edge softness, 0 to 1.

4. **Colours mix like pigment.** Yellow over blue turns green. Draw light (sun glow, lamplight, sky gradients) with plain p5 shapes.

5. **`brush.circle()` turns square below a radius of about 5.** Draw small dots as a polygon with `wash()`.

## State

6. **A vector field stays on until `brush.noField()`.** It bends every later line, rectangle, circle and `beginShape()` shape. `brush.wiggle()` switches one on too. This is what broke the first Idyllic Landscape house. `brush.polygon()` is not affected.

7. **Seed `noiseSeed()` as well as `randomSeed()`.** Vector fields are built from `noise()`, so with only `randomSeed()` every load is different.

8. **`brush.scaleBrushes()` multiplies.** Call it once, in `setup()`. Use about 3 for a 1200px canvas. Without it most strokes are too thin to see.

9. **`brush.load()` flushes queued paint.** Call it before drawing plain p5 shapes that must land on top of brush paint. The main canvas needs no other `load()` call.

10. **`brush.render()` does not exist in the p5 build**, although the upstream README mentions it. It belongs to the standalone build.

## Names

11. **Built-in fields**: `hand`, `curved`, `zigzag`, `waves`, `seabed`, `spiral`, `columns`. Any other name throws.

12. **Built-in brushes**: `pen`, `rotring`, `2B`, `HB`, `2H`, `cpencil`, `pastel`, `crayon`, `charcoal`, `spray`, `marker`. Any other name throws. There is no `marker2`.

13. **Do not name a helper `dot`.** It is a p5 global, and `function dot()` stops the sketch with "Cannot redefine property". Avoid `box`, `circle` and `line` too.

## p5.js and the page

14. **Call `pixelDensity()` after `createCanvas()`.** `createCanvas()` resets it, so calling it first has no effect.

15. **The WEBGL origin is the centre.** Start painting with `translate(-width / 2, -height / 2)`.

16. **p5 2.4.0 logs an error on every load** because it looks for a translation file such as `en-US.json` next to the page. Stay on 2.3.4 until that is fixed.

17. **`canvas { display: block }` overrides the `hidden` attribute**, so a "hidden" canvas still takes up space.

18. **Pin exact CDN versions.** `p5@2` moves with every release. jsDelivr's default file for a bare package URL is also generated on the fly, so it cannot have an integrity hash. Use the full path: `p5.brush@3.3.2/dist/p5.brush.js`.

19. **Do not catch and hide errors.** Scenic Landscape's fallback scene hid a crash on the first cloud.

## The 2.0 beta crash

`t.reduce(...).map is not a function` came from a bug in p5.brush that hit any filled polygon with **fewer than 8 points**, including small circles and rectangles. It was fixed in 2.0.3-beta. No workaround is needed now.

## Artistic Quality — Common Pitfalls

These patterns produce algorithmic-looking output rather than artist-quality results:

1. **Regular vertex spacing** — Placing mountain/hill vertices at uniform ~160px intervals produces unnaturally even silhouettes. Use noise-perturbed positions with `random(-40, 40)` jitter.

2. **Uniform fillBleed** — Using the same bleed (e.g. 0.2) on every shape removes edge variety. Vary from about 0.02 (crisp focal point) to 0.25 (atmospheric distance). Above 0.4 paint floods its neighbours.

3. **No value structure** — Everything at a similar value makes the piece flat. Plan darks, mids, and lights before color, with the strongest contrast at the focal point. Darks need `wash()`.

4. **Everything fully rendered** — Filling, stroking, and texturing every element equally makes the piece stiff. Vary detail level: full rendering at focal, loose suggestion at periphery, bare paper for breathing room.

5. **Elements at exact intervals** — Trees at 80px apart, fence posts at 52px apart, etc. reads as computer-placed. Use base interval + random jitter and occasionally skip elements.

6. **Single-pass opaque fills** — One high-opacity fill per shape looks flat. Build richness with a wash for value plus 2-3 fills on top, especially at the focal area.

7. **No color temperature** — Using the same-temperature greens for all grass or same-temperature blues for all sky removes natural depth. Warm in light, cool in shadow. Warm near, cool far.

8. **Sky as horizontal bands** — Stacking colored rectangles for sky leaves visible seams. Use a smooth p5 gradient with a few loose, faint blooms on top.
