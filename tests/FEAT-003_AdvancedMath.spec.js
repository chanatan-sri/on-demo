// tests/FEAT-003_AdvancedMath.spec.js
const { test, expect } = require('@playwright/test');

test.describe('FEAT-003: Advanced Math', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('file://' + __dirname + '/../../src/index.html');
    });

    test('STY-003-A: Square Root', async ({ page }) => {
        await page.click('text=9');
        await page.click('text=√'); // Assuming button text is √

        // sqrt should be immediate for unary
        await expect(page.locator('#display')).toHaveText('3');
    });

    test('STY-003-B: Exponentiation', async ({ page }) => {
        await page.click('text=2');
        await page.click('text=^'); // Assuming button text is ^
        await page.click('text=3');
        await page.click('text==');

        await expect(page.locator('#display')).toHaveText('8');
    });
});
