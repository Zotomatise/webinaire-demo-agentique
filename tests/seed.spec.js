// Seed des agents Playwright (planner, generator, healer) : point de départ commun.
// Navigateur neuf, panier vide, page d'accueil de ZotoShop. Pas de tag @demo : la CI ne le lance pas.
const { test } = require('@playwright/test');

test('seed', async ({ page }) => {
  await page.goto('/fr');
});
