import { test, expect } from '@playwright/test';


test.describe('SauceDemo E-Commerce End-to-End Tests', () => {
   
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });
    
 test('test', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).click();
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).fill('playwright');
  await page.getByRole('searchbox', { name: 'Search Wikipedia' }).press('Enter');
});
    
    
    test('Successful login with standard user', async ({ page }) => {
        
        await page.locator('[data-test="username"]').fill('standard_user');
        page.screenshot({path: 'userinfo.png'})
        await page.locator('[data-test="password"]').fill('secret_sauce');
        page.screenshot({path: 'password.png'})
        await page.locator('[data-test="login-button"]').click(); await expect(page)
        .toHaveURL('https://www.saucedemo.com/inventory.html');
        page.screenshot({path: 'login_info.png'})
        await expect(page.locator('.title')).toHaveText('Products');
    });

    test('Successful login with problem_user', async ({ page }) => {
        await page.locator('[data-test= "username"]').fill('problem_user');
        page.screenshot({path: 'problem_user_info.png'})
        await page.locator('[data-test="password"]').fill('secret_sauce');
        page.screenshot({path: 'problem_user_password.png'})
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        page.screenshot({path: 'problem_user_login_info.png'})
        await expect(page.locator('.title')).toHaveText("Products");

    });
    test('Successful login with performance_glitch_user', async ({ page }) => {
        await page.locator('[data-test= "username"]').fill('performance_glitch_user');
        page.screenshot({path: 'performace_user_info.png'})
        await page.locator('[data-test="password"]').fill('secret_sauce');
        page.screenshot({path: 'performace_user_password.png'})
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        page.screenshot({path: 'performance_user_login_info.png'})
        await expect(page.locator('.title')).toHaveText("Products");

    });

    test('Successful login with error_user', async ({ page }) => {
        await page.locator('[data-test= "username"]').fill('error_user');
        page.screenshot({path: 'error_user_info.png'})
        await page.locator('[data-test="password"]').fill('secret_sauce');
        page.screenshot({path: 'error_user_password.png'})
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        page.screenshot({path: 'error_user_login_info.png'})
        await expect(page.locator('.title')).toHaveText("Products");

    });

    test('Successful login with visual_user', async ({ page }) => {
        await page.locator('[data-test= "username"]').fill('visual_user');
        page.screenshot({path: 'visual_user_info.png'})
        await page.locator('[data-test="password"]').fill('secret_sauce');
        page.screenshot({path: 'visual_user_password.png'})
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        page.screenshot({path: 'E:/PlayWright/demo/screenshots/visual_user_login_info.png'})
        await expect(page.locator('.title')).toHaveText("Products");

    });
    test('Show error message with locked out user',
         async ({ page }) => {
           
            await page.locator('[data-test="username"]').fill('locked_out_user');
            
            await page.locator('[data-test="password"]').fill('secret_sauce');
               await page.locator('[data-test="login-button"]').click();
                page.screenshot({path: 'error.png'}) 
               const errorMessage = page.locator('[data-test="error"]');
               console.log("the error message",errorMessage)
                await expect(errorMessage).toBeVisible(); 
                await expect(errorMessage).
                toContainText('Epic sadface: Sorry, this user has been locked out.'); });
});
