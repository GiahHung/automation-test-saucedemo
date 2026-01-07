const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/LoginPage");
const { ProductPage } = require("../../pages/ProductPage");
const { CartPage } = require("../../pages/CartPage");
const { CheckoutPage } = require("../../pages/CheckoutPage");
const { OverViewPage } = require("../../pages/OverViewPage");
const userData = require("../test_data/Users.json");
const checkoutData = require("../test_data/Checkout.json");

test.describe("@regression E2E Shopping Flow", () => {
  test("@smoke TC_E2E_01 TEST SHOPPING FLOW", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);
    const cartPage = new CartPage(page);
    const overViewPage = new OverViewPage(page);

    await loginPage.gotoBrowser();
    await loginPage.login(
      userData.validUser.username,
      userData.validUser.password
    );

    // ✅ Chờ product page load
    await expect(page).toHaveURL(/inventory.html/);

    await productPage.addProductByIndex(0);
    await productPage.openCart();

    // ✅ Chờ cart page
    await expect(page).toHaveURL(/cart.html/);
    await cartPage.clickCheckout();

    // ✅ Chờ checkout step one
    await expect(page).toHaveURL(/checkout-step-one.html/);
    await checkoutPage.fillCheckoutForm(
      checkoutData.validCheckout.firstname,
      checkoutData.validCheckout.lastname,
      checkoutData.validCheckout.zip
    );
    await checkoutPage.clickContinue();
    // ✅ Chờ overview page
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await overViewPage.clickFinish();

    // ✅ Verify success
    await expect(page).toHaveURL(/checkout-complete.html/);
    
  });
});
