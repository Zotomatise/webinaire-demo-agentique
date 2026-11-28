// pages/ProductPage.js · version propre et vérifiée du Page Object du Live 3
// (les noms des méthodes sont en français et diffèrent un peu de ceux de la vidéo)
const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page; // dans le constructor on reçoit page ; dans les méthodes on écrit this.page
    // ce que la page contient
    this.boutonAjouter = page.getByTestId('add-product-button');
    this.compteurPanier = page.getByTestId('nav-cart-link');
  }

  // ce qu'on sait y faire
  async ouvrir(slug) {
    // slug = la fin de l'adresse du produit (.../products/zotobuds-pro) ; les accents graves et ${slug} la collent dans l'adresse
    await this.page.goto(`/fr/products/${slug}`);
  }

  async choisirCouleur(nom) {
    await this.page.getByRole('button', { name: nom }).click();
    await expect(this.boutonAjouter).toHaveText('Ajouter au panier'); // la couleur est bien prise
  }

  async ajouterAuPanier() {
    await this.boutonAjouter.click();
    // l'ajout est bien fait (prévu pour un panier vide au départ, comme dans tous nos tests)
    await expect(this.compteurPanier).toHaveText('Panier (1)');
  }
}

module.exports = { ProductPage };
