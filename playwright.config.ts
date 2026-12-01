import { defineConfig } from '@playwright/test';

const externalBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalBaseUrl || 'http://localhost:4173';

export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  retries: 0,
  use: {
    baseURL,
    headless: true,
    launchOptions: {
      channel: 'chrome',
    },
  },
  ...(externalBaseUrl
    ? {}
    : {
        webServer: {
          command: 'npm run dev -- --port 4173 --strictPort',
          url: 'http://localhost:4173',
          reuseExistingServer: true,
          timeout: 30_000,
        },
      }),
});
