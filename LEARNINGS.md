# Learnings

## p5.brush v2 + p5.js v2 Compatibility

1. **p5.brush v2 requires p5.js v2.x** — It uses `p5.registerAddon()` which only exists in p5.js v2. Using p5.js v1.x will cause `p5.registerAddon is not a function`.

2. **All brush drawing must happen in `draw()`, NOT `setup()`** — p5.brush v2 initializes asynchronously after setup completes. Calling `brush.fill()`, `brush.set()`, etc. in `setup()` causes `Cannot read properties of undefined (reading 'color')`.

3. **`brush.polygon()` crashes on 4-vertex shapes and small fills** — The `t.reduce(...).map is not a function` error comes from p5.brush's polygon triangulation. It affects:
   - Filled circles with radius < 15 and small filled rectangles
   - **Any filled `brush.polygon()` with exactly 4 vertices** (quadrilaterals), regardless of size

   **Workaround for small shapes:** Use stroke-only (`brush.noFill(); brush.set("marker", color, weight); brush.circle(x, y, r)`) for small dots/points.

   **Workaround for 4-vertex polygons:** Use `brush.beginShape(0)` + `brush.vertex()` + `brush.endShape(CLOSE)` instead — this goes through a different code path:
   ```js
   // BAD: crashes on 4-vertex shapes
   brush.polygon([[x1,y1], [x2,y2], [x3,y3], [x4,y4]]);

   // GOOD: works for any vertex count
   brush.beginShape(0);
   brush.vertex(x1, y1);
   brush.vertex(x2, y2);
   brush.vertex(x3, y3);
   brush.vertex(x4, y4);
   brush.endShape(CLOSE);
   ```

4. **WEBGL coordinate origin is centered** — In WEBGL mode, (0,0) is canvas center. Use `translate(-width/2, -height/2)` at the start of `draw()` to shift to top-left coordinates.

## p5.brush v2 API Changes from v1

- `brush.bleed()` → `brush.fillBleed()`
- `brush.setHatch()` → `brush.hatchStyle()`
- `brush.fillTexture()` is new (separate from bleed)
- `brush.rect()` mode param uses strings `"corner"`/`"center"`, not p5 constants

## p5.brush v2 Built-in Vector Fields

Only 5 built-in field names exist: `curved`, `truncated`, `zigzag`, `seabed`, `waves`. Using any other name (e.g., `"hand"`) will silently fail — no error, but flow lines won't follow any field pattern. Custom fields can be added via `brush.addField(name, generatorFunction)`.

## p5.brush v2 Best Practices for Clean Watercolor

- Always call `brush.noStroke()` before filled shapes to prevent pencil outlines over watercolor
- Use `brush.beginShape(0.4–0.7)` curvature for organic natural shapes (mountains, hills, rivers)
- Use `brush.fillTexture(grain, border)` to add paper texture to watercolor fills
- For small solid dots, use short thick `brush.line(x, y, x+2, y+2)` with `brush.set("marker", color, 3)` instead of `brush.circle()` which renders as hollow rings

## p5.brush Color Argument Types

5. **`brush.fill()` and `brush.set()` require hex strings or RGB numbers, NOT p5.Color objects** — Passing a p5.Color (e.g. from `lerpColor()` or `color()`) causes silent failures or crashes, especially with `brush.polygon()`. Circles may partially render but polygons fail. **Workaround:** Always convert Color objects to hex strings before passing to brush methods:
   ```js
   // BAD: returns p5.Color
   function harmonize(hex, amt) { return lerpColor(color(hex), color(mother), amt); }

   // GOOD: returns hex string
   function harmonize(hex, amt) {
     let result = lerpColor(color(hex), color(mother), amt);
     let r = red(result), g = green(result), b = blue(result);
     return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
   }
   ```

## CDN URLs

- p5.js v2: `https://cdn.jsdelivr.net/npm/p5@2.2.2/lib/p5.min.js`
- p5.brush v2: `https://cdn.jsdelivr.net/npm/p5.brush@2.0.2-beta/dist/p5.brush.js` (no minified version exists)

## Artistic Quality — Common Pitfalls

These patterns produce algorithmic-looking output rather than artist-quality results:

1. **Regular vertex spacing** — Placing mountain/hill vertices at uniform ~160px intervals produces unnaturally even silhouettes. Use noise-perturbed positions with `random(-40, 40)` jitter.

2. **Uniform fillBleed** — Using the same bleed (e.g. 0.2) on every shape removes edge variety. Vary from 0.05 (crisp focal point) to 0.5+ (atmospheric distance) based on distance from focal area.

3. **No value structure** — Applying mid-tone opacity (80-150) to everything with no strong darks or bright lights makes the piece flat. Plan darks, mids, and lights before color — strongest contrast at the focal point.

4. **Everything fully rendered** — Filling, stroking, and texturing every element equally makes the piece stiff. Vary detail level: full rendering at focal, loose suggestion at periphery, bare paper for breathing room.

5. **Elements at exact intervals** — Trees at 80px apart, fence posts at 52px apart, etc. reads as computer-placed. Use base interval + random jitter and occasionally skip elements.

6. **Single-pass opaque fills** — One high-opacity fill per shape looks flat. Build richness through 2-3 layered transparent passes (especially at the focal area), though this costs against the fill budget.

7. **No color temperature** — Using the same-temperature greens for all grass or same-temperature blues for all sky removes natural depth. Warm in light, cool in shadow. Warm near, cool far.

8. **Sky as horizontal bands** — Stacking colored rectangles for sky. Use overlapping organic circle blooms with varied size, position, and bleed for natural watercolor sky effects.
