
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',

  // Enable parallel execution
  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Start with 2 workers
  workers: 2,

  reporter: 'html',

  use: {
    baseURL: 'https://www.demoblaze.com/',

    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

    ...devices['Desktop Chrome'],
  },

  projects: [
    {
      name: 'chromium',
    },
  ],
});
