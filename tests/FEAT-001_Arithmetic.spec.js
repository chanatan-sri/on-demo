// tests/FEAT-001_Arithmetic.spec.js
const { test, expect } = require('@playwright/test');

test.describe('FEAT-001: Basic Arithmetic', () => {
    test.beforeEach(async ({ page }) => {
        // Assuming the app is served at the root
        await page.goto('file://' + __dirname + '/../../src/index.html');
    });

    test('STY-001-A: Perform Addition', async ({ page }) => {
        await page.click('text=5');
        await page.click('text=+');
        await page.click('text=3');
        await page.click('text==');

        const display = page.locator('#display');
        await expect(display).toHaveText('8');
    });

    test('STY-001-B: Perform Subtraction', async ({ page }) => {
        await page.click('text=9');
        await page.click('text=-');
        await page.click('text=4');
        await page.click('text==');

        await expect(page.locator('#display')).toHaveText('5');
    });

    test('STY-001-C: Perform Multiplication', async ({ page }) => {
        await page.click('text=6');
        await page.click('text=*');
        await page.click('text=7');
        await page.click('text==');

        await expect(page.locator('#display')).toHaveText('42');
    });

    test('STY-001-D: Perform Division', async ({ page }) => {
        await page.click('text=8');
        await page.click('text=/');
        await page.click('text=2');
        await page.click('text==');

        await expect(page.locator('#display')).toHaveText('4');
    });

    test('STY-001-E: Clear Display', async ({ page }) => {
        await page.click('text=5');
        await page.click('text=C'); // Assuming 'C' is clear button
        await expect(page.locator('#display')).toHaveText('0'); // Or empty string
    });
});
