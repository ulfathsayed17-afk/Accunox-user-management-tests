const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const AdminPage = require('../pages/AdminPage');

test.setTimeout(120000);

test('Delete User', async ({ page }) => {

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

    // Create User
    const username = await adminPage.addUser();

    console.log('Created User:', username);

    // Delete User
    await adminPage.deleteUser(username);

    // Wait for page to stabilize
    await page.waitForLoadState('networkidle');

    // Validation
    await expect(page).toHaveURL(
        /viewSystemUsers/
    );

    console.log('User deleted successfully');
});