// @ts-check
// Démo webinaire · config volontairement minimale : UN navigateur, le rapport Allure,
// et le tag @demo pour ne lancer que le test de la démo (npm run test:demo, ou --grep @demo).
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  retries: 0, // pas de relance automatique : un test instable doit se voir, pas se cacher
  reporter: [
    ['list'],
    ['allure-playwright', {
      resultsDir: 'allure-results',
      environmentInfo: { application: 'ZotoShop', navigateur: 'chromium', demo: 'webinaire' },
    }],
  ],
  use: {
    baseURL: 'https://zotoshop.zotomatise.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
