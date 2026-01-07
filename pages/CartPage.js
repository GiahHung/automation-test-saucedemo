const { expect } = require("@playwright/test");

class CartPage {
  constructor(page) {
    this.page = page;
  }

  async removeItem() {
    await this.page.click("text=Remove");
  }

  async verifyCartCount(count) {
    await expect(this.page.locator(".shopping_cart_badge")).toHaveText(count);
  }

  async clickCheckout() {
    await this.page.click("#checkout");
  }
}
module.exports = { CartPage };
