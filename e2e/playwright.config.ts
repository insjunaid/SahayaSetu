import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

const LOCAL_CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const useInstalledChrome = !process.env.CI && existsSync(LOCAL_CHROME_PATH);

export default defineConfig({
  testDir: '.',
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    ...(useInstalledChrome ? { channel: 'chrome' } : {}),
    serviceWorkers: 'allow',
  },
  webServer: {
    command: 'pnpm --filter @sahayasetu/client preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
