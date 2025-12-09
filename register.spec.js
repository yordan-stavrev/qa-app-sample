import { test, expect } from '@playwright/test';

test('Register with valid credentials', async ({ page }) => {

    await page.goto('http://localhost:5173');

    await page.getByRole('link', { name: 'Register' }).first().click();
    
        await page.getByPlaceholder('Name').fill('Yordan');
        await page.getByPlaceholder('Email').fill('yordan@yordan.com');
        await page.getByPlaceholder('Password').fill('123456');
    
        await page.getByRole('button', { name: 'Register' }).click();
});