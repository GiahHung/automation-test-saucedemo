const { test, expect } = require("@playwright/test");
const { CartPage } = require("../../pages/CartPage");
const { LoginPage } = require("../../pages/LoginPage");
const userData = require("../test_data/Users.json");
const { ProductPage } = require("../../pages/ProductPage");

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
 
  await loginPage.gotoBrowser();
  await loginPage.login(userData.validUser.username, userData.validUser.password);
});
test("TC_CART_01 - NAVIGATE TO CART PAGE", async ({ page }) => {
  
  const productPage = new ProductPage(page);
  await productPage.openCart();
  await expect(page.locator("xpath=//span[text()='Your Cart']")).toContainText(
    "Your Cart"
  );
});
test("TC_CART_02 - ADD PRODUCT TO CART", async ({ page }) => {
  const cartPage = new CartPage(page);
  cartPage.addProductByIndex(0);
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
});
test('TC_CART_03 - Add multiple products', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.addProductByIndex(0);
  await cartPage.addProductByIndex(1);
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});
