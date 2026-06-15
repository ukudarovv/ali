const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:3000';
const API = 'http://localhost:5000/api';

test.describe('Portfolio Platform E2E', () => {
  test('health endpoint works', async ({ request }) => {
    const res = await request.get(`${API}/health`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  test('homepage loads and shows stats', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('h1')).toContainText('Платформа портфолио');
    await expect(page.locator('.stat-grid, .empty-state').first()).toBeVisible({ timeout: 15000 });
  });

  test('register applicant and view profile edit', async ({ page }) => {
    const email = `test_${Date.now()}@example.com`;
    await page.goto(`${BASE}/pages/register.html`);
    await page.fill('#email', email);
    await page.fill('#password', 'password123');
    await page.fill('#password2', 'password123');
    await page.click('#role-applicant');
    await page.click('button[type="submit"]');
    await page.waitForURL(/profile-edit/);
    await expect(page.locator('h1')).toContainText('Редактирование профиля');
  });

  test('login as admin and open admin panel', async ({ page }) => {
    await page.goto(`${BASE}/pages/login.html`);
    await page.fill('#email', 'admin@platform.local');
    await page.fill('#password', 'admin12345');
    await page.click('button[type="submit"]');
    await page.waitForURL(/profile/);
    await page.goto(`${BASE}/pages/admin.html`);
    await expect(page.locator('h1').first()).toContainText('Dashboard');
    await expect(page.locator('#stats .stat-card').first()).toBeVisible({ timeout: 10000 });
  });

  test('specialists page loads', async ({ page }) => {
    await page.goto(`${BASE}/pages/specialists.html`);
    await expect(page.locator('h1')).toContainText('Поиск специалистов');
    await expect(page.locator('#results .loader-wrap, #results .empty-state, #results .grid').first()).toBeVisible({ timeout: 15000 });
  });

  test('projects page loads', async ({ page }) => {
    await page.goto(`${BASE}/pages/projects.html`);
    await expect(page.locator('h1')).toContainText('Каталог проектов');
  });

  test('theme toggle works', async ({ page }) => {
    await page.goto(BASE);
    const btn = page.locator('#theme-toggle');
    await btn.click();
    const theme = await page.evaluate(() => localStorage.getItem('theme'));
    expect(theme).toBe('dark');
  });
});
