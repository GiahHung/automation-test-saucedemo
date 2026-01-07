const {LoginPage} = require("../../pages/LoginPage")
const {ProductPage} = require("../../pages/ProductPage")
const {test,expect} = require("@playwright/test")

test.describe("Logout Test", ()=>{
    test("TC_LOGOUT_01 - LOGOUT SUCCESS", async ({page})=>{
        const loginPage = new LoginPage(page);  
        await loginPage.gotoBrowser();
        await loginPage.login("standard_user","secret_sauce");

        const productPage = new ProductPage(page);
        await productPage.logout();
        await productPage.verifiLogoutSuccess();
    })
})