// SECOURS · PR « mauvaise » : volontairement défectueuse, pour que l'agent relecteur la REFUSE.
// ORIGINE : écrit par Claude le 28/11. Ne jamais copier dans tests/ pour la CI, et ne pas corriger.
// Défauts glissés exprès (un par point de la checklist) :
//   1 stabilité : waitForTimeout(3000) + panier supposé déjà rempli
//   2 locators  : sélecteur CSS fragile avec nth-child
//   3 assertions: message seulement « visible », total jamais vérifié, texte et montant inventés
//   5 hygiène   : test.only, pas de tag @demo
const { test, expect } = require('@playwright/test');

test.only('code promo', async ({ page }) => {
  await page.goto('/fr/cart'); // suppose un panier déjà rempli
  await page.waitForTimeout(3000);
  await page.locator('div.flex > button:nth-child(3)').click();
  await page.locator('input').fill('EXPIRED');
  await page.locator('button:nth-child(2)').click();
  await expect(page.getByText('Code invalide')).toBeVisible(); // texte inventé, assertion faible
  // montant attendu inventé, jamais vérifié : €59.00
});
