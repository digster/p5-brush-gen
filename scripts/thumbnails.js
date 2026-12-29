/**
 * Repaints the gallery thumbnails from the sketches themselves.
 *
 * Usage: npm run thumbnails [-- sketch-name ...]   (default: every sketch)
 *
 * Uses the same offline page setup as the tests, so thumbnails always show what the
 * pinned library versions really paint. Exits non-zero if any sketch reports a problem.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { BROWSER_ARGS, openSketch, readPainting, SKETCHES } from '../tests/support/sketch-page.js';

const THUMBNAILS = new URL('../output/thumbnails/', import.meta.url);
const JPEG_QUALITY = 0.86;

const requested = process.argv.slice(2);
const unknown = requested.filter((name) => !SKETCHES.includes(name));
if (unknown.length > 0) {
  console.error(`Unknown sketch: ${unknown.join(', ')}. Available: ${SKETCHES.join(', ')}`);
  process.exit(1);
}

await mkdir(THUMBNAILS, { recursive: true });
const browser = await chromium.launch({ args: BROWSER_ARGS });

for (const name of requested.length > 0 ? requested : SKETCHES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const { problems } = await openSketch(page, name);
  if (problems.length > 0) {
    console.error(`${name}: not saved\n  ${problems.join('\n  ')}`);
    process.exitCode = 1;
  } else {
    const image = await readPainting(page, 'image/jpeg', JPEG_QUALITY);
    await writeFile(new URL(`${name}.jpg`, THUMBNAILS), image);
    console.info(`${name}: saved (${Math.round(image.length / 1024)} KB)`);
  }
  await page.close();
}

await browser.close();
