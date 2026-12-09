import {test, expect} from "@playwright/test"
test("github", async({page})=>
{
await page.goto("https://www.saucedemo.com/");
await page.locator('[data-test="username"]').click();
await page.locator('[data-test="login-credentials"]').click();
await page.locator('body').press('ControlOrMeta+c');
await page.locator('[data-test="username"]').click();
await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').click();
await page.locator('[data-test="password"]').fill('secret_sauce');
await page.locator('[data-test="login-button"]').click();
console.log("Test succeeded in pull and push");
console.log("Created new repo and push and pull flow");
console.log("Checking checking");
})
