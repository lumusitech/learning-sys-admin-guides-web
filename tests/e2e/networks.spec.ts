import { expect, test } from '@playwright/test';
import { SITE_BASE } from '../../src/lib/site.mjs';

const START = `${SITE_BASE}/networks/00-start-here/`;
const VLAN = `${SITE_BASE}/networks/02-switching/01-vlans/`;

test('la track de Redes publica el mapa de contextos', async ({ page }) => {
  await page.goto(START);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Redes: empieza aquí');
  await expect(page.getByText('Casa / prosumer', { exact: true })).toBeVisible();
  await expect(page.getByText('Empresa / campus', { exact: true })).toBeVisible();
  await expect(page.getByText('WISP / ISP / exterior', { exact: true })).toBeVisible();
});

test('la guía piloto VLAN cubre concepto y marcas', async ({ page }) => {
  await page.goto(VLAN);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('VLAN 802.1Q');
  await expect(page.getByRole('heading', { name: 'Cisco IOS-XE (Catalyst)' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'MikroTik RouterOS 7' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Linux:/ })).toBeVisible();
  await expect(page.getByText('PVID').first()).toBeVisible();
});
