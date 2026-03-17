 import {test,expect,Locator} from "@playwright/test";

 test("VerifyPageTitle",async ({page})=>{
 
    await page.goto("https://mydocsfile.com/mydairyui/about.html");
    let pgtitle:string=await page.title();
    console.log("pagetitle:", pgtitle);
    await expect(page).toHaveTitle("MyDocsFile – Secure Global Storage");
    //const text:Locator=page.getByText("Upload Anything");
    //await expect(text).toBeVisible();
    //console.log(text);
   await expect(page.getByText("Upload Anything")).toBeVisible(); 
   await page.getByRole('link',{name:'Login'}).click();
   await page.getByLabel('username').fill("Earth");
   await page.getByLabel('password').fill("Sky");
   await page.getByRole('button', {name:'Login'}).click();
   await page.getByText("Your data matters save them safely!").isVisible();
   await page.getByLabel("Hobbies:").isVisible();
   //await page.getByRole('checkbox', { name: 'Games' }).check();
   await page.locator('input[name="hobbies"][value="Games"]').check(); //css
   await page.locator('input[name="gender"][value="Male"]').check(); //css
   //await page.locator('input[name="dob"]').fill("16/03/2006");
   await page.locator('input[name="dob"]').fill('1995-12-25');
   await page.locator('input[name="file"]').click();
   const fileInput = page.locator('input[type="file"]');
   await fileInput.setInputFiles
   ('C:/Users/Admin/Downloads/USA/US/SeniorQA_TOSCA_Playwright_Selenium_AutomationEngineer.pdf');
   
   await page.locator('select[name="country"]').selectOption('United States')
   await page.locator('textarea[name="about"]').fill("data");//css
   //await page.getByRole('button',{name:'Submit'}).click();

   await page.getByRole('button', {name:'Sign Out'}).click();
 })