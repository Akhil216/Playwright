import { test, expect, chromium } from "@playwright/test";

// const {test,expect} = require('@playwright/test');

// test.skip("test 1 Playwright0- using browser context", async ({browser})=>
// {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://login.kekad.com/");
//     await page.waitForTimeout(2000);
//     console.log("page title is :", await page.title());
//     await expect(page).toHaveTitle("Keka Login", {timeout: 2000});
// });

// test.skip("test 2 Playwright- using page context", async ({page})=>
// {
//     await page.goto("https://login.kekad.com/");
// });

// test.use({headless: true});
test.only('Using browser fixture by using context and new page.', async () => {
   const browser = await chromium.launch({ headless: true });
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator('#username');
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink = page.locator("[href*='documents-request']");

   const [newPage] = await Promise.all(
      [
         context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
         documentLink.click(),

      ])//new page is opened

   const text = await newPage.locator(".red").textContent()!;
   if (text) {
      console.log("text value is ", text);
      const arrayText = text.split("@");
      const mentorWord = arrayText[0].split(" ")[4];
      console.log("mentor weord is", mentorWord);

      const emaildomain = arrayText[1].split(" ")[0];
      console.log(emaildomain);
      await userName.fill(emaildomain);
      //  await page.pause();
      console.log(await page.locator("#username").textContent());
      expect(emaildomain).toEqual("rahulshettyacademy.com");
   }

});

//  test.use({headless: false});
test('Page fixture without browser context', async ({ page }) => {
   //we are using page fixture here
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const userName = page.locator('#username');
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink = page.locator("[href*='documents-request']");
   console.log("Page title is", await page.title());
   await page.locator("div.card").pressSequentially("1234567890", {delay: 1000});
   expect(await page.title()).toContain("LoginPage Practise | Rahul Shetty Academy");
});

test("check for the page context which browser doe it takes and UI conteols as well", async({page}) => {
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const selectedCheckbox = await page.locator("select.form-control").selectOption("consult");
   expect(await  page.locator("select.form-control").first()).toBeChecked();
   // await page.pause();
   expect(await page.title()).toContain("LoginPage Practise");

   const dropdown = page.locator("dropdown li");
   const options = await dropdown.locator("li").count();
   for(let i=0; i<options; i++)
   {
      if(await dropdown.nth(i).textContent()=== "India")
      {
         await dropdown.nth(i).click();
      }
   }



});