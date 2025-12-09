import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {

    await page.goto('http://localhost:5173/login');

    await page.getByPlaceholder('Email').fill('yordan@yordan.com');
    await page.getByPlaceholder('Password').fill('123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});