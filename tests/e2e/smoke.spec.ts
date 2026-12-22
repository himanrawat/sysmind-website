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

test('jumps to the job seekers card from a header link', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'For job seekers' }).click();
  await expect(page).toHaveURL(/#job-seekers$/);
  await expect(
    page.getByRole('heading', { name: 'Find the right job' }),
  ).toBeInViewport();
});

test('filters open roles by field', async ({ page }) => {
  await page.goto('/');
  const roles = page.getByRole('link', { name: /Hybrid|Remote|In office/ });
  await expect(roles).toHaveCount(6);

  await page.getByRole('button', { name: /^Architecture/ }).click();
  await expect(
    page.getByRole('button', { name: /^Architecture/ }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(roles).toHaveCount(2);
  await expect(page.getByText('Showing 2 of 2 open roles')).toBeVisible();
});

test('opens a question in the FAQ', async ({ page }) => {
  await page.goto('/');
  const answer = page.getByText(/head office is in New Jersey, with offices/);
  await expect(answer).toBeHidden();
  await page.getByText('Where are your offices?').click();
  await expect(answer).toBeVisible();
});

test('shows the footer links without offices', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(
    footer.getByRole('link', { name: 'Send your CV' }),
  ).toBeVisible();
  await expect(footer.getByText('Offices')).toHaveCount(0);
});

test('switches the classic home page hero between audiences', async ({
  page,
}) => {
  await page.goto('/classic');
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
});

test('opens the classic hero tab from its header link', async ({ page }) => {
  await page.goto('/classic');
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
