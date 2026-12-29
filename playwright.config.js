import { defineConfig } from '@playwright/test';
import { BROWSER_ARGS } from './tests/support/sketch-page.js';

export default defineConfig({
  testDir: './tests',
  // Each sketch is its own describe block, so different sketches paint in parallel.
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  // Painting is seeded and hermetic. A test that needs a retry is hiding a real problem.
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  // Watercolour fills are slow on the software renderer used here.
  timeout: 120_000,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    browserName: 'chromium',
    viewport: { width: 1440, height: 1000 },
    launchOptions: { args: BROWSER_ARGS },
    trace: 'off',
  },
});
