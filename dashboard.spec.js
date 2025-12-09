import { test, expect } from '@playwright/test';

test('Logged-in user can access the dashboard', async ({ page }) => {

    await page.goto('http://localhost:5173/dashboard');

    
});