// ZSHOP-51 · Informer l'acheteur qu'un code promo a expiré
// Contexte commun : le panier contient 1 × ZotoPad Controller (Noir Carbon), total €69.00.
//
// Traduction ATAP (quand…, alors…) :
// AC1 : quand j'applique le code EXPIRED, alors le message « Ce code promo a expiré. » s'affiche
// AC2 : quand j'applique le code EXPIRED, alors le total du panier reste €69.00
// AC3 : quand je consulte mon panier après EXPIRED, alors le produit est toujours là avec la quantité 1
const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

test(
  "quand j'applique le code EXPIRED sur un panier à €69.00, alors le message d'expiration s'affiche, le total reste €69.00 et le produit reste dans le panier",
  { tag: '@demo' },
  async ({ page }) => {
    const produit = new ProductPage(page);
    const panier = new CartPage(page);

    await test.step('Contexte : 1 × ZotoPad Controller (Noir Carbon) dans le panier, total €69.00', async () => {
      await produit.ouvrir('zotopad-controller');
      await produit.choisirCouleur('Noir Carbon'); // sans couleur, le bouton affiche « Rupture de stock »
      await produit.ajouterAuPanier(); // vérifie « Panier (1) »
      await panier.ouvrir();
      await expect(panier.total).toHaveText('€69.00');
      await expect(page.getByText('ZotoPad Controller')).toBeVisible();
      await expect(page.getByText('Noir Carbon')).toBeVisible();
    });

    await test.step("Quand j'applique le code EXPIRED", async () => {
      await panier.appliquerCode('EXPIRED');
    });

    await test.step("AC1 : le message « Ce code promo a expiré. » s'affiche à côté du champ code (RM3)", async () => {
      await expect(panier.messageCode).toBeVisible();
      await expect(panier.messageCode).toHaveText('Ce code promo est expiré.'); // FAUX EXPRÈS : test jetable du triage CI
    });

    await test.step('AC2 : aucune réduction, le total reste €69.00 (RM1, RM2)', async () => {
      await expect(panier.total).toHaveText('€69.00');
    });

    await test.step('AC3 : le produit est toujours présent avec la quantité 1', async () => {
      await expect(page.getByText('ZotoPad Controller')).toBeVisible();
      await expect(page.getByText('Noir Carbon')).toBeVisible();
      await expect(panier.boutonQuantite).toHaveText(/Qté\s*:\s*1/);
      await expect(produit.compteurPanier).toHaveText('Panier (1)');
    });
  }
);
