import { defineConfig } from '@playwright/test';

const PORT = process.env.WEB_PORT ?? '3100';

// Needs the API (and MongoDB, seeded) running on API_URL (default :4000). Starts the web app itself.
export default defineConfig({
  testDir: 'e2e',
  expect: { timeout: 10_000 }, // the first requests after a cold start are slow
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `npm run build && PORT=${PORT} npm start`,
    url: `http://localhost:${PORT}/api/health`,
    timeout: 180_000,
    reuseExistingServer: true,
    env: { JWT_SECRET: process.env.JWT_SECRET ?? 'dev-secret-change-me', /* must match the API; the production build refuses to start sessions without it */ API_URL: process.env.API_URL ?? 'http://localhost:4000', SITE_URL: process.env.SITE_URL ?? 'http://site.test' }, // SITE_URL: the metadataBase test
  },
});
