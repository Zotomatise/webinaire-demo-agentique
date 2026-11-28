// pages/CartPage.js · version propre et vérifiée du Page Object du Live 3
// (les noms des méthodes sont en français et diffèrent un peu de ceux de la vidéo)
class CartPage {
  constructor(page) {
    this.page = page;
    // ce que la page contient : tous ses sélecteurs, à un seul endroit
    this.total = page.getByTestId('cart-total');
    this.boutonQuantite = page.getByTestId('edit-quantity-button');
    this.listeQuantite = page.getByTestId('product-select-button');
    this.boutonCode = page.getByTestId('add-discount-button');
    this.champCode = page.getByTestId('discount-input');
    this.boutonAppliquer = page.getByTestId('discount-apply-button');
    this.messageCode = page.getByTestId('discount-error-message');
  }

  // ce qu'on sait y faire
  async ouvrir() {
    await this.page.goto('/fr/cart');
  }

  async choisirQuantite(nombre) {
    await this.boutonQuantite.click(); // ouvre la fenêtre « Qté »
    await this.listeQuantite.selectOption(String(nombre)); // String() : la liste attend du texte, '2' et pas 2
  }

  async appliquerCode(code) {
    await this.boutonCode.click();
    await this.champCode.fill(code);
    await this.boutonAppliquer.click();
  }
}

module.exports = { CartPage };
