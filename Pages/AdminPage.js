class AdminPage {

    constructor(page) {
        this.page = page;
    }

    async navigateToAdmin() {

        await this.page.waitForLoadState('networkidle');

        await this.page.getByRole('link', {
            name: 'Admin'
        }).click();
    }

    async clickAddButton() {

        await this.page.getByRole('button', {
            name: 'Add'
        }).click();
    }

    async addUser() {

        await this.page.getByRole('button', {
            name: 'Add'
        }).click();

        // User Role
        await this.page.locator('.oxd-select-text')
            .first()
            .click();

        await this.page.getByRole('option', {
            name: 'ESS'
        }).click();

        // Status
        await this.page.locator('.oxd-select-text')
            .nth(1)
            .click();

        await this.page.getByRole('option', {
            name: 'Enabled'
        }).click();

        // Employee Name
        await this.page.getByPlaceholder(
            'Type for hints...'
        ).fill('Ravi');

        await this.page.waitForTimeout(2000);

        await this.page.getByText('Ravi M B').click();

        // Unique Username
        const username =
            `TestUser${Date.now()}${Math.floor(Math.random() * 10000)}`;

        // Username
        await this.page.locator('input')
            .nth(2)
            .fill(username);

        // Password
        await this.page.locator('input[type="password"]')
            .first()
            .fill('Happy@500');

        // Confirm Password
        await this.page.locator('input[type="password"]')
            .nth(1)
            .fill('Happy@500');

        // Save
        await this.page.getByRole('button', {
            name: 'Save'
        }).click();

        await this.page.waitForLoadState('networkidle');

        await this.page.waitForTimeout(3000);

        return username;
    }

    async searchUser(username) {

        await this.page.waitForLoadState('networkidle');

        await this.page.locator('.oxd-input')
            .nth(1)
            .fill(username);

        await this.page.getByRole('button', {
            name: 'Search'
        }).click();

        await this.page.waitForLoadState('networkidle');
    }

    async editUser() {

        await this.page.waitForLoadState('networkidle');

        // Click Edit Icon
        await this.page.locator(
            '.oxd-icon.bi-pencil-fill'
        ).first().click();

        await this.page.waitForTimeout(3000);

        await this.page.waitForLoadState('networkidle');

        // Change Status
        await this.page.locator('.oxd-select-text')
            .nth(1)
            .click();

        await this.page.getByRole('option', {
            name: 'Disabled'
        }).click();

        // Save
        await this.page.getByRole('button', {
            name: 'Save'
        }).click();

        await this.page.waitForLoadState('networkidle');

        await this.page.waitForTimeout(3000);
    }

    async validateUpdatedUser(username) {

        await this.searchUser(username);

        await this.page.locator(
            '.oxd-table-body'
        ).waitFor();

        return true;
    }

    async deleteUser(username) {

        await this.searchUser(username);

        await this.page.waitForTimeout(3000);

        // Click Delete icon from user row
        await this.page.locator(
            '.oxd-icon.bi-trash'
        ).last().click();

        await this.page.waitForTimeout(2000);

        // Confirm Delete
        await this.page.getByRole('button', {
            name: /Delete/i
        }).last().click();

        await this.page.waitForLoadState('networkidle');

        await this.page.waitForTimeout(3000);
    }
}

module.exports = AdminPage;