# AccuKnox User Management Tests

## Project Overview

This project automates the OrangeHRM User Management module using Playwright with JavaScript and Page Object Model (POM).

## Application Under Test

URL:
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Credentials:

Username: Admin

Password: admin123

## Test Scenarios Automated

1. Login Successfully
2. Navigate to Admin Module
3. Add New User
4. Search Created User
5. Edit User Details
6. Validate Updated User Details
7. Delete User

## Project Structure

pages/

* LoginPage.js
* AdminPage.js

tests/

* login.spec.js
* Admin.spec.js
* addUser.spec.js
* searchUser.spec.js
* editUser.spec.js
* validateUser.spec.js
* deleteUser.spec.js

## Playwright Version

Playwright Test v1.53.0

## Installation

Install dependencies:

npm install

## Run All Tests

npx playwright test

## Run Tests in Headed Mode

npx playwright test --headed

## Run Specific Test

npx playwright test tests/addUser.spec.js --headed

## View HTML Report

npx playwright show-report

## Framework Design

* Playwright
* JavaScript
* Page Object Model (POM)
* Reusable page classes
* Dynamic test data generation
* Assertions and waits

## Author

QA Automation Assignment Submission for AccuKnox
