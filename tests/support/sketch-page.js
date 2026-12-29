import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import { LIBRARIES } from './libraries.js';

const OUTPUT_DIR = new URL('../../output/', import.meta.url);

/** Longest a sketch may take to paint on the software renderer. */
const PAINT_TIMEOUT_MS = 60_000;

/** Software WebGL: slower than a GPU, but the result does not depend on the machine's graphics card. */
export const BROWSER_ARGS = [
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
];

/** Names (without extension) of every sketch in output/. */
export const SKETCHES = readdirSync(OUTPUT_DIR)
  .filter((file) => file.endsWith('.html'))
  .map((file) => basename(file, '.html'))
  .sort();

/**
 * Opens a sketch the way a visitor does (file://) and waits until it has painted.
 *
 * CDN requests are answered from node_modules, and anything else is refused, so a
 * floating version or an unexpected download shows up in `problems` instead of
 * silently changing the artwork.
 *
 * @returns {Promise<{problems: string[]}>} Errors seen while loading and painting.
 */
export async function openSketch(page, name) {
  const problems = [];
  page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });

  await page.route(/^https?:/, (route) => {
    const url = route.request().url();
    const library = LIBRARIES.find((candidate) => candidate.url === url);
    if (!library) {
      problems.push(`unexpected request: ${url}`);
      return route.abort();
    }
    return route.fulfill({
      body: library.body,
      contentType: 'application/javascript',
      // Subresource Integrity on a cross-origin script requires a CORS response.
      headers: { 'access-control-allow-origin': '*' },
    });
  });

  await page.goto(new URL(`${name}.html`, OUTPUT_DIR).href);

  // Nothing will ever paint if a library is missing or the sketch threw, so do not wait.
  const canPaint = await page.evaluate(() => Boolean(window.p5 && window.brush));
  if (!canPaint) problems.push('p5 or p5.brush did not load');

  // Static sketches call noLoop() once their paint commands are issued.
  const deadline = Date.now() + PAINT_TIMEOUT_MS;
  let painted = false;
  while (canPaint && !painted && problems.length === 0 && Date.now() < deadline) {
    painted = await page.evaluate(() => window.isLooping?.() === false);
    if (!painted) await page.waitForTimeout(100);
  }
  if (!painted) {
    problems.push('never finished painting: noLoop() was not reached');
    return { problems };
  }

  // Issued is not finished: a slow renderer can still be working through the queue.
  // Reading one pixel back blocks until it is done.
  const contextLost = await page.evaluate(() => {
    const gl = window.drawingContext;
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    return gl.isContextLost();
  });
  if (contextLost) problems.push('the browser dropped the WebGL context, so the painting is gone');

  return { problems };
}

/** The canvases a visitor can actually see (p5 keeps hidden helper canvases around). */
export const visibleCanvases = (page) => page.locator('canvas:visible');

/**
 * The finished painting at full canvas resolution, as encoded image bytes.
 * @param {string} [type] - Image MIME type.
 * @param {number} [quality] - 0 to 1, for lossy types only.
 */
export async function readPainting(page, type = 'image/png', quality) {
  const dataUrl = await visibleCanvases(page)
    .first()
    .evaluate((canvas, options) => canvas.toDataURL(...options), [type, quality]);
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

/**
 * Average colour of a rectangle of the painting, in the sketch's own coordinates.
 * @param {[number, number, number, number]} box - x, y, width, height.
 * @returns {Promise<{r: number, g: number, b: number, luma: number}>}
 */
export async function averageColour(page, [x, y, w, h]) {
  return visibleCanvases(page)
    .first()
    .evaluate(
      (canvas, box) => {
        const scale = canvas.width / window.width; // canvas may be denser than the sketch
        const copy = new OffscreenCanvas(canvas.width, canvas.height).getContext('2d');
        copy.drawImage(canvas, 0, 0);
        const { data } = copy.getImageData(...box.map((value) => Math.round(value * scale)));
        const sum = [0, 0, 0];
        for (let i = 0; i < data.length; i += 4) {
          for (let channel = 0; channel < 3; channel += 1) sum[channel] += data[i + channel];
        }
        const [r, g, b] = sum.map((total) => total / (data.length / 4));
        return { r, g, b, luma: 0.2126 * r + 0.7152 * g + 0.0722 * b };
      },
      [x, y, w, h],
    );
}

/**
 * Compares two paintings pixel by pixel.
 * @returns {Promise<{share: number, largest: number}>} Share of differing pixels (0 to 1)
 *   and the largest difference in any colour channel (0 to 255).
 */
export async function comparePaintings(page, first, second) {
  return page.evaluate(
    async (sources) => {
      const [a, b] = await Promise.all(
        sources.map(async (source) => {
          const bytes = Uint8Array.from(atob(source), (character) => character.charCodeAt(0));
          const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
          const copy = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
          copy.drawImage(bitmap, 0, 0);
          return copy.getImageData(0, 0, bitmap.width, bitmap.height).data;
        }),
      );
      if (a.length !== b.length) return { share: 1, largest: 255 };

      let differing = 0;
      let largest = 0;
      for (let i = 0; i < a.length; i += 4) {
        const gap = Math.max(...[0, 1, 2, 3].map((channel) => Math.abs(a[i + channel] - b[i + channel])));
        if (gap > 0) differing += 1;
        largest = Math.max(largest, gap);
      }
      return { share: differing / (a.length / 4), largest };
    },
    [first, second].map((painting) => painting.toString('base64')),
  );
}
