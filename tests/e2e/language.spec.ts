import { expect, test } from '@playwright/test';

test('English system language uses English', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Options', exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('Non-English system language', () => {
  test.use({ locale: 'ja-JP' });

  test('defaults to Chinese and retains a manual language across reloads', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await page.getByRole('button', { name: '设置', exact: true }).click();
    await page.getByLabel('游戏语言', { exact: true }).getByRole('button', { name: '上一个' }).click();
    await expect(page.getByRole('button', { name: 'Options', exact: true })).toBeVisible();

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByRole('button', { name: 'Options', exact: true }).click();
    await page.getByLabel('Game language', { exact: true }).getByRole('button', { name: 'next' }).click();
    await expect(page.getByRole('button', { name: '设置', exact: true })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  });
});
