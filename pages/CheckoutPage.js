const { expect } = require("@playwright/test");
class CheckoutPage {
  constructor(page) {
    this.page = page;
  }
  async fillCheckoutForm(firstname, lastname, zip) {
    await this.page.locator("#first-name").type(firstname);
    await this.page.locator("#last-name").type(lastname);
    await this.page.locator("#postal-code").type(zip);
  }
  async clickContinue(){
    await this.page.click("#continue")
  }
}
module.exports = { CheckoutPage };
