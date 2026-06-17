class AdminPage {

    constructor(page) {
        this.page = page;
    }

    async navigateToAdmin() {
        await this.page.waitForLoadState('networkidle');
        await this.page.getByRole('link', { name: 'Admin' }).click();
    }

    async clickAddButton() {
        await this.page.getByRole('button', { name: 'Add' }).click();
    }

    async addUser() {

        await this.page.getByRole('button', { name: 'Add' }).click();

        // User Role
        await this.page.locator('.oxd-select-text').first().click();
        await this.page.getByRole('option', { name: 'ESS' }).click();

        // Status
        await this.page.locator('.oxd-select-text').nth(1).click();
        await this.page.getByRole('option', { name: 'Enabled' }).click();

        // Employee Name
        await this.page.getByPlaceholder('Type for hints...').fill('Ravi');

        await this.page.waitForSelector('.oxd-autocomplete-option');

        await this.page.getByText('Ravi M B').click();

        // Unique Username
        const username = `TestUser${Date.now()}`;

        await this.page.locator('input').nth(2).fill(username);

        await this.page.locator('input[type="password"]').first()
            .fill('Happy@500');

        await this.page.locator('input[type="password"]').nth(1)
            .fill('Happy@500');

        await this.page.getByRole('button', { name: 'Save' }).click();

        await this.page.waitForLoadState('networkidle');

        return username;
    }

    async searchUser(username) {

        await this.page.locator('.oxd-input').nth(1).fill(username);

        await this.page.getByRole('button', { name: 'Search' }).click();

        await this.page.waitForLoadState('networkidle');
    }

    async editUser() {

        await this.page.locator('.oxd-icon.bi-pencil-fill').first().click();

        await this.page.locator('.oxd-select-text').nth(1).click();

        await this.page.getByRole('option', {
            name: 'Disabled'
        }).click();

        await this.page.getByRole('button', {
            name: 'Save'
        }).click();

        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = AdminPage;