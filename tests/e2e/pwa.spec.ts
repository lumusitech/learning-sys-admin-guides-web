import { expect, test } from '@playwright/test';
import { SITE_BASE } from '../../src/lib/site.mjs';

test('la PWA publica manifest, service worker y versión', async ({ request }) => {
  const manifest = await request.get(`${SITE_BASE}/manifest.webmanifest`);
  expect(manifest.status()).toBe(200);
  const manifestBody = await manifest.json();
  expect(manifestBody.start_url).toBe(`${SITE_BASE}/`);
  expect(manifestBody.icons.length).toBeGreaterThanOrEqual(2);

  const sw = await request.get(`${SITE_BASE}/sw.js`);
  expect(sw.status()).toBe(200);
  const swBody = await sw.text();
  expect(swBody).toContain('const PRECACHE');
  expect(swBody).toContain('version.json');

  const version = await request.get(`${SITE_BASE}/version.json`);
  expect(version.status()).toBe(200);
  const versionBody = await version.json();
  expect(versionBody.version).toMatch(/^[a-zA-Z0-9_.-]+$/);
  expect(['optional', 'required']).toContain(versionBody.policy);
});

test('el aviso de actualización está oculto en una visita normal', async ({ page }) => {
  await page.goto(SITE_BASE);

  await expect(page.locator('[data-pwa-update]')).toBeHidden();
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    'href',
    `${SITE_BASE}/manifest.webmanifest`,
  );
});
