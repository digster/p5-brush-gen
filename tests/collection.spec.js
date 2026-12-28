import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { LIBRARIES } from './support/libraries.js';
import { SKETCHES } from './support/sketch-page.js';

/** Checks that need no browser: what each file loads, and that nothing is left out of the gallery. */
const ROOT = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');

for (const name of SKETCHES) {
  test.describe(name, () => {
    const html = read(`output/${name}.html`);

    test('loads the exact, integrity-checked library versions', () => {
      const loaded = [...html.matchAll(/<script\s[^>]*src="([^"]+)"[^>]*>/g)].map(([tag, url]) => ({
        url,
        integrity: tag.match(/integrity="([^"]+)"/)?.[1],
      }));
      expect(loaded).toEqual(LIBRARIES.map(({ url, integrity }) => ({ url, integrity })));
    });

    test('seeds both random() and noise()', () => {
      expect(html).toMatch(/\brandomSeed\(/);
      expect(html).toMatch(/\bnoiseSeed\(/);
    });

    test('is listed in the gallery and the README, with a thumbnail', () => {
      expect(read('index.html')).toContain(`href="output/${name}.html"`);
      expect(read('index.html')).toContain(`src="output/thumbnails/${name}.jpg"`);
      expect(read('README.md')).toContain(`output/thumbnails/${name}.jpg`);
      expect(existsSync(new URL(`output/thumbnails/${name}.jpg`, ROOT))).toBe(true);
    });
  });
}
