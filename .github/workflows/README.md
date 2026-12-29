# Playwright Test Automation Practice

![Playwright Tests](https://github.com/swapna-alt/playwright-practice/actions/workflows/playwright.yml/badge.svg)

Automated UI tests written with Playwright and TypeScript.

## What is tested
**Sauce Demo shop (main project)**
- Login: valid user, wrong password, empty fields, locked out user
- Cart: adding products, cart count, cart contents
- Checkout: complete order, missing first name

**Practice sites**
- To-do app, forms, tables and pop-ups

## What it shows
- Page Object Model (`pages` folder)
- Data-driven tests
- Automatic test runs with GitHub Actions

## How to run
```
npm ci
npx playwright install
npx playwright test --project=chromium
npx playwright show-report
```