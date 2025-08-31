import {test, expect} from '@playwright/test';

test("Register the user into the client application", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("p.login-wrapper-footer-text").click();
    await page.locator('#login').waitFor({state: 'visible'});
    await page.locator("#userEmail").fill("akhildhingrapw@gmail.com");
    await page.pause();
    await page.locator("#firstName").fill("AKHIL");
    await page.locator("#userEmail").fill("akhillearnplaywright@gmail.com");
    await page.locator("#userMobile").fill("9876543210");
    await page.pause();
    

});