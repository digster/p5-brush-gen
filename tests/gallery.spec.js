import { expect, test } from '@playwright/test';

const GALLERY = new URL('../index.html', import.meta.url).href;

test('gallery shows every picture and fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(GALLERY);

  for (const image of await page.getByRole('main').getByRole('img').all()) {
    await image.scrollIntoViewIfNeeded(); // the lower ones load lazily
    await expect(image).toHaveJSProperty('complete', true);
    expect(await image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('gallery links open the sketch', async ({ page }) => {
  await page.goto(GALLERY);
  await page.getByRole('link', { name: 'Golden Hour Oak' }).click();
  await expect(page).toHaveTitle(/Golden Hour Oak/);
});
