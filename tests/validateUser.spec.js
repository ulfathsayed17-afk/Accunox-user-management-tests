const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const AdminPage = require('../pages/AdminPage');

test.setTimeout(120000);

test('Validate Updated User Details', async ({ page }) => {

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

    const username = await adminPage.addUser();

    console.log('Created User:', username);

    // Search created user
    await adminPage.searchUser(username);

    // Edit user
    await adminPage.editUser();

    // Validation
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/admin/);

    console.log('User updated successfully');
});