import { test, expect } from "@playwright/test";

test("Should load homepage with correct title", async ({ page }) => {
  // 1. Got to the homepage
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  // 2. Assert if the title is correct
  await expect(page).toHaveTitle("CURA Healthcare Service");

  // 3. Assert header text
  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
});

test("Should do something", { tag: "@smoke" }, async ({ page }, testInfo) => {
  // steps
  await page.locator("h1").click();
});

test.only("Should demo locators", async ({ page }, testInfo) => {
  // 'page.getBy*' and 'page.locator()' methods return 'Locator' objects
  // The above methods not to be 'awaited'
  // The type of locator is an 'Object'
  // Locators are LAZY until an action is fired on them

  // 1. Go to the homepage
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await expect(page).toHaveTitle("CURA Healthcare Service");
  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

  // 2.Click on the Make Appointment
  let makeAppmtBtn = page.getByRole("link", { name: "Make Appointment" });
  console.log(`>> The type of locator: ${typeof makeAppmtBtn}, The value of the locator is: ${JSON.stringify(makeAppmtBtn)}`);
  // await makeAppmtBtn.click();
  // await expect(page.getByText("Please login to make")).toBeVisible();

  await page.getByRole('heading', { name: 'We Care About Your Health' })

});
