// SECOURS · PR « bonne » : ce que l'agent auteur devrait produire pour US-DEMO-001.
// ORIGINE : assemblé par Claude le 28/11 à partir de tests déjà vérifiés de ton dépôt :
//   tests/live-02/defi/defi-panier.spec.js (défi 1, code EXPIRED) et
//   tests/live-03/demos/page-object-demo.spec.js (total €69.00 inchangé après le code).
// NON EXÉCUTÉ par Claude : ZotoShop est injoignable depuis son environnement. À lancer une fois chez toi :
//   copie ce fichier dans tests/ puis  npx playwright test --grep @demo
const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

// Quand j'applique le code EXPIRED sur un panier à €69.00, alors le message « expiré » s'affiche et le total ne bouge pas.
test(
  "US-DEMO-001 · quand j'applique le code EXPIRED, alors le message « expiré » s'affiche et le total reste €69.00",
  { tag: '@demo' },
  async ({ page }) => {
    const fiche = new ProductPage(page);
    const panier = new CartPage(page);

    // 1. Panier de départ : 1 ZotoPad Controller, Noir Carbon
    await fiche.ouvrir('zotopad-controller');
    await fiche.choisirCouleur('Noir Carbon'); // preuve : le bouton passe à « Ajouter au panier »
    await fiche.ajouterAuPanier(); // preuve : « Panier (1) »

    await panier.ouvrir();
    await expect(panier.total).toHaveText('€69.00'); // preuve : total avant le code

    // 2. Code expiré
    await panier.appliquerCode('EXPIRED');
    await expect(panier.messageCode).toHaveText('Ce code promo a expiré.'); // preuve : message exact
    await expect(panier.total).toHaveText('€69.00'); // preuve : le total n'a pas bougé
  },
);
