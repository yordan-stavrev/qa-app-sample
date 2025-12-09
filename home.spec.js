import { test, expect } from '@playwright/test';

test('Home page should have a title', async ({ page }) => {

    await page.goto('http://localhost:5173');

    await expect(page.getByRole('heading', { name: 'QA E2E Sample' })).toBeVisible();

    await expect(page.getByText('Made for QA E2E practice')).toBeVisible();

});