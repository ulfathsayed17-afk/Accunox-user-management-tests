const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const AdminPage = require('../pages/AdminPage');

test.setTimeout(120000);

test('Search Created User', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    // Open OrangeHRM Login Page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );

    // Login
    await loginPage.login(
        'Admin',
        'admin123'
    );

    // Navigate to Admin Module
    await adminPage.navigateToAdmin();

    // Create User
    const username = await adminPage.addUser();

    console.log('Created Username:', username);

    // Search User
    await adminPage.searchUser(username);

    // Validate Search Result
    await expect(
        page.locator('.oxd-table-body')
    ).toContainText(username);

});