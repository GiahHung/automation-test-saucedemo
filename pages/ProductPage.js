const { expect } = require("@playwright/test");

class ProductPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".inventory_item");
    this.prices = page.locator(".inventory_item_price");
    this.sortDropdown = page.locator('//select[@data-test="product-sort-container"]');
    this.productNames = page.locator(".inventory_item_name");
    this.menubtn = page.locator("#react-burger-menu-btn");
    this.logoutbtn = page.locator("#logout_sidebar_link")
  }

  async openCart() {
    await this.page.click(".shopping_cart_link");
  }
  addToCartButtons = () => this.page.locator("text=Add to cart");

  async addProductByIndex(index) {
    await this.addToCartButtons().nth(index).click();
  }
  async sort(option) {
    await this.sortDropdown.selectOption(option);

    if (option === "lohi") {
      await this.verifySortPriceLowToHigh();
    }

    if (option === "az") {
      await this.verifySortNameAZ();
    }
  }

  async verifySortPriceLowToHigh() {
    const pricesText = await this.prices.allTextContents();
    const prices = pricesText.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  }

  async verifySortNameAZ() {
    const names = await this.productNames.allTextContents();
    const sortedNames = [...names].sort();

    expect(names).toEqual(sortedNames);
  }

  async logout() {
    await this.menubtn.click();
    await this.logoutbtn.click();
  }
  
  async verifiLogoutSuccess(){
    await expect(this.page).toHaveURL("https://www.saucedemo.com/");
  }
}
module.exports = { ProductPage };
