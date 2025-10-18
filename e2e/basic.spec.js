const { test, expect } = require('@playwright/test');

test('home page renders content and nav links work', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /welcome to the sample app/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /contact/i })).toBeVisible();

  await page.getByRole('link', { name: /contact/i }).click();
  await expect(page.getByRole('heading', { name: /contact/i })).toBeVisible();
});

test('contact form can be submitted successfully', async ({ page }) => {
  await page.goto('/contact');

  await page.getByLabel('Name').fill('Taylor');
  await page.getByLabel('Email').fill('taylor@example.com');
  await page.getByLabel('Message').fill('Hello from Playwright');
  await page.getByRole('button', { name: /send/i }).click();

  await expect(page.getByRole('status')).toHaveText(/Thank you, Taylor!/i);
});
