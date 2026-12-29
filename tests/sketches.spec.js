import { writeFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { COMPOSITIONS } from './compositions.js';
import {
  averageColour,
  comparePaintings,
  openSketch,
  readPainting,
  SKETCHES,
  visibleCanvases,
} from './support/sketch-page.js';

/**
 * Share of pixels allowed to differ between two loads.
 *
 * On GitHub's runners the software renderer changes up to 0.02% of pixels by an amount
 * nobody could see. Leaving out a seed changes at least 1.5%, so this tells them apart.
 */
const RENDERER_NOISE = 0.002;

const VIEWPORTS = {
  phone: { width: 390, height: 844 },
  'small laptop': { width: 1280, height: 720 },
  desktop: { width: 1920, height: 1080 },
};

for (const name of SKETCHES) {
  test.describe(name, () => {
    // Painting is the slow part, so one page is painted once and then inspected by each test.
    test.describe.configure({ mode: 'default' });

    let page;
    let problems;

    test.beforeAll(async ({ browser }) => {
      page = await browser.newPage();
      ({ problems } = await openSketch(page, name));
    });

    test.afterAll(() => page?.close());

    test('paints one canvas without errors', async () => {
      expect(problems).toEqual([]);
      await expect(visibleCanvases(page)).toHaveCount(1);
    });

    test('describes the picture to assistive technology', async () => {
      const canvas = visibleCanvases(page).first();
      await expect(canvas).toHaveRole('img');
      await expect(canvas).toHaveAccessibleName(/\S{3,}(\s+\S+){5,}/);
    });

    test('fits every viewport without cropping or distortion', async () => {
      const canvas = visibleCanvases(page).first();
      const naturalRatio = await canvas.evaluate((element) => element.width / element.height);
      for (const [label, viewport] of Object.entries(VIEWPORTS)) {
        await page.setViewportSize(viewport);
        const box = await canvas.boundingBox();
        expect.soft(box.x, `${label}: left edge`).toBeGreaterThanOrEqual(0);
        expect.soft(box.y, `${label}: top edge`).toBeGreaterThanOrEqual(0);
        expect.soft(box.x + box.width, `${label}: right edge`).toBeLessThanOrEqual(viewport.width);
        expect.soft(box.y + box.height, `${label}: bottom edge`).toBeLessThanOrEqual(viewport.height);
        expect.soft(box.width / box.height, `${label}: aspect ratio`).toBeCloseTo(naturalRatio, 1);
      }
    });

    test('shows the scene it describes', async () => {
      const checks = COMPOSITIONS[name];
      expect(checks, `add "${name}" to tests/compositions.js`).toBeDefined();
      for (const { what, box, is } of checks) {
        const colour = await averageColour(page, box);
        const seen = Object.values(colour).map(Math.round).join(', ');
        expect.soft(is(colour), `${what} (r, g, b, luma = ${seen})`).toBe(true);
      }
    });

    test('caps the canvas at 2x on very dense phone screens', async ({ browser }) => {
      const phone = await browser.newPage({ viewport: VIEWPORTS.phone, deviceScaleFactor: 3 });
      // Only the canvas size matters here, so skip the painting: at 2x it is four times the work.
      await phone.addInitScript(() => {
        addEventListener('DOMContentLoaded', () => {
          window.draw = () => window.noLoop();
        });
      });
      const { problems: phoneProblems } = await openSketch(phone, name);
      const density = await visibleCanvases(phone).first().evaluate((canvas) => canvas.width / window.width);
      await phone.close();
      expect(phoneProblems).toEqual([]);
      expect(density).toBe(2);
    });

    test('paints the same picture on every load', async ({ browser }, testInfo) => {
      const second = await browser.newPage();
      const { problems: secondProblems } = await openSketch(second, name);
      expect(secondProblems).toEqual([]);

      const [first, again] = await Promise.all([readPainting(page), readPainting(second)]);
      const difference = await comparePaintings(second, first, again);
      await second.close();
      if (difference.share > RENDERER_NOISE) {
        await writeFile(testInfo.outputPath('first-load.png'), first);
        await writeFile(testInfo.outputPath('second-load.png'), again);
      }
      expect(
        difference.share,
        `share of pixels that differ between two loads (by up to ${difference.largest} of 255)`,
      ).toBeLessThan(RENDERER_NOISE);
    });
  });
}
