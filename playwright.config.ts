import { defineConfig, devices } from '@playwright/test';

const PORT = 3000;
const isCi = process.env.CI === 'true';

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  reporter: isCi ? 'github' : 'list',
  use: {
    // localhost, not 127.0.0.1: the dev server blocks its client scripts for other
    // origins (allowedDevOrigins), so pages would never hydrate.
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // CI runs `npm run build` first and tests the production server.
    command: isCi
      ? `npm run start -- --port ${PORT}`
      : `npm run dev -- --port ${PORT}`,
    url: `http://localhost:${PORT}/api/health/live`,
    reuseExistingServer: !isCi,
    timeout: 120_000,
  },
});
