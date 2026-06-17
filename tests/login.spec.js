const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.setTimeout(60000);

test('Login Successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard/);
});