const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const AdminPage = require('../pages/AdminPage');

test('Add New User', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await loginPage.login(
        'Admin',
        'admin123'
    );

    await adminPage.navigateToAdmin();

    await adminPage.addUser();
});