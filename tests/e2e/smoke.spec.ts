import { expect, test } from '@playwright/test';

test('renders the home page', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'The right people for your team, the right team for you',
    }),
  ).toBeVisible();
});

test('switches the hero between employers and job seekers', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Share the role' }),
  ).toBeVisible();

  await page.getByRole('tab', { name: 'Job seekers' }).click();
  await expect(
    page.getByRole('heading', { name: 'Send your CV' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Share the role' }),
  ).toBeHidden();

  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { name: 'Employers' })).toBeFocused();
  await expect(
    page.getByRole('heading', { name: 'Share the role' }),
  ).toBeVisible();
});

test('opens the matching hero tab from a header link', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'For job seekers' }).click();
  await expect(page.getByRole('tab', { name: 'Job seekers' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});

test('enables Lenis smooth scrolling on the document', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/\blenis\b/);
});

test('shows the not-found page for an unknown route', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
});

test('reports liveness without caching', async ({ request }) => {
  const response = await request.get('/api/health/live');
  expect(response.status()).toBe(200);
  expect(response.headers()['cache-control']).toContain('no-store');
  expect(await response.json()).toEqual({ status: 'ok' });
});

test('reports readiness when the database is reachable', async ({
  request,
}) => {
  const response = await request.get('/api/health/ready');
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: 'ready' });
});
