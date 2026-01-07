const { test, expect } = require("@playwright/test");
const { ProductPage } = require("../../pages/ProductPage");
const { LoginPage } = require("../../pages/LoginPage");

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoBrowser();
  await loginPage.login("standard_user", "secret_sauce");
});

test("TC_PRODUCT_01 - Product list visible", async ({ page }) => {
  const product = new ProductPage(page);
  await expect(product.products).toHaveCount(6);
});

test("TC_PRODUCT_02 - Product count correct", async ({ page }) => {
  await expect(page.locator(".inventory_item")).toHaveCount(6);
});

test("TC_PRODUCT_03 - Product name not empty", async ({ page }) => {
  const names = page.locator(".inventory_item_name");
  await expect(names.first()).not.toBeEmpty();
});

test("TC_PRODUCT_04 - Product price displayed", async ({ page }) => {
  const product = new ProductPage(page);
  await expect(product.prices.first()).toContainText("$");
});

test("TC_PRODUCT_05 - Sort by price low to high", async ({ page }) => {
  const product = new ProductPage(page);
  await product.sort("lohi");
});

test("TC_PRODUCT_06 - Sort by name A-Z", async ({ page }) => {
  const product = new ProductPage(page);
  await product.sort("az");
});

test("TC_PRODUCT_07 - Open product detail", async ({ page }) => {
  await page.click(".inventory_item_name");
  await expect(page).toHaveURL(/inventory-item/);
});
