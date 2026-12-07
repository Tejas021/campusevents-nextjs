import { defineConfig } from '@playwright/test';

// Needs the API (and MongoDB, seeded) running on :4000. Starts the web app itself.
export default defineConfig({
  testDir: 'e2e',
  expect: { timeout: 10_000 }, // the first requests after a cold start are slow
  use: { baseURL: 'http://localhost:3100' },
  webServer: {
    command: 'npm run build && PORT=3100 npm start',
    url: 'http://localhost:3100/api/health',
    timeout: 180_000,
    reuseExistingServer: true,
    env: { API_URL: process.env.API_URL ?? 'http://localhost:4000' },
  },
});
