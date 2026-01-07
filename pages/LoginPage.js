const { expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async gotoBrowser() {
    await this.page.goto(process.env.BASE_URL);
  }

  async login(username, password) {
    await this.page.locator("#user-name").type(username);
    await this.page.locator("#password").type(password);
    await this.page.locator("#login-button").click();
  }

  async verifyErr(message) {
    await expect(this.page.locator('[data-test="error"]')).toContainText(
      message
    );
  }
}

module.exports = { LoginPage };
