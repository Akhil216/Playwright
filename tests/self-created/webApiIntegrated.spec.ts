import {test, expect, request} from "@playwright/test";

test.beforeAll("Initiliazing token for API request", async()=> {
    const apiContext =  await request.newContext();
    apiContext.post("https://login.kekad.com/");
})

test("CHECKING FOR THE page Init scrip;t", async({page})=> {
    await page.addInitScript(value=>
    {
        window.localStorage.setItem()
    }
    )
})