import { defineConfig, devices } from '@playwright/test'

const url = 'http://127.0.0.1:4190'
const ci = !!process.env.CI

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: ci,
  // The animated scenes use a lot of CPU when there is no graphics card.
  workers: 1,
  timeout: 90_000,
  reporter: 'list',
  use: { baseURL: url, locale: 'es-CL', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'phone', use: devices['Pixel 7'] },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4190 --strictPort',
    url,
    reuseExistingServer: !ci,
  },
})
