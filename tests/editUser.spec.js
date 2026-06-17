const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const AdminPage = require('../pages/AdminPage');

test.setTimeout(120000);

test('Edit User Details', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    console.log("editUser type =", typeof adminPage.editUser);

    // Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Login
    await loginPage.login(
        'Admin',
        'admin123'
    );

    // Navigate to Admin Module
    await adminPage.navigateToAdmin();

    // Add User
    const username = await adminPage.addUser();

    console.log('Created User:', username);

    // Search User
    await adminPage.searchUser(username);

    // Edit User
    await adminPage.editUser();

    console.log('User edited successfully');

});