const {test,expect} = require("@playwright/test")
const {LoginPage} = require("../../pages/LoginPage")

test.describe("Login Test", ()=>{
    test("TC_LOGIN_01 - LOGIN SUCCESS", async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
        await loginPage.login("standard_user","secret_sauce");
        await expect(page).toHaveURL(/inventory.html/);
    })
    test("TC_LOGIN_02 - LOGIN WIHT WRONG PASSWORD", async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
        await loginPage.login("standard-user","sdsdasdsa")
        await loginPage.verifyErr("do not match")
    })
    test("TC_LOGIN_03 - LOGIN WIHT WRONG USERNAME", async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
        await loginPage.login("dasdas-user","secret_sauce")
        await loginPage.verifyErr("do not match")
    })
    test("TC_LOGIN_04 - LOGIN WIHT EMPTY USERNAME", async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
        await loginPage.login("","secret_sauce")
        await loginPage.verifyErr("Username is required")
    })
    test("TC_LOGIN_05 - LOGIN WIHT EMPTY PASSWORD", async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
        await loginPage.login("standard-user","")
        await loginPage.verifyErr("Password is required")
    })
})