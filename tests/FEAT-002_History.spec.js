// tests/FEAT-002_History.spec.js
const { test, expect } = require('@playwright/test');
const mockHistory = require('./fixtures/mockHistory.json');

test.describe('FEAT-002: Calculation History', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('file://' + __dirname + '/../../src/index.html');
    });

    test('STY-002-A: Record Calculation', async ({ page }) => {
        // Perform a calculation
        await page.click('text=1');
        await page.click('text=+');
        await page.click('text=1');
        await page.click('text==');

        // Check verification (UI or check storage if UI is hidden)
        // Assuming there's a history panel or list
        const historyList = page.locator('#history-list');
        await expect(historyList).toContainText('1 + 1');
        await expect(historyList).toContainText('2');
    });

    test('STY-002-B: View History List (Mocked)', async ({ page }) => {
        // Inject mock data into localStorage before page load/render
        // Note: This requires the app to read from localStorage on load
        await page.addInitScript((data) => {
            window.localStorage.setItem('calculator_history', JSON.stringify(data));
        }, mockHistory);

        await page.reload(); // Reload to pick up storage

        const historyItems = page.locator('.history-item');
        // Based on mockHistory.json: "10 + 20" and "8 * 8"
        await expect(historyItems).toHaveCount(2);
        await expect(historyItems.first()).toContainText('10 + 20');
        await expect(historyItems.last()).toContainText('8 * 8');
    });
});
