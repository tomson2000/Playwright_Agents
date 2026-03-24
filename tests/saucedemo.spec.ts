import { expect, test } from '@playwright/test';

const standardUser = {
  username: 'standard_user',
  password: 'secret_sauce'
};

test.describe('SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('erfolgreicher Login zeigt Produktliste', async ({ page }) => {
    await page.getByPlaceholder('Username').fill(standardUser.username);
    await page.getByPlaceholder('Password').fill(standardUser.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('fehlgeschlagener Login zeigt Fehlermeldung', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill(standardUser.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
  });

  test('produkt kann in den Warenkorb gelegt und wieder entfernt werden', async ({ page }) => {
    await page.getByPlaceholder('Username').fill(standardUser.username);
    await page.getByPlaceholder('Password').fill(standardUser.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('button', { name: 'Add to cart', exact: true }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });
});
