import { expect, test } from '@playwright/test';
import { SITE_BASE } from '../../src/lib/site.mjs';

const START = `${SITE_BASE}/networks/00-start-here/`;
const VLAN = `${SITE_BASE}/networks/02-switching/01-vlans/`;
const SCHOOL = `${SITE_BASE}/networks/06-sites/01-escuela-secundaria-bsas/`;
const NETWORK_BASICS = `${SITE_BASE}/networks/01-fundamentals/01-que-es-una-red/`;
const GLOSSARY = `${SITE_BASE}/networks/01-fundamentals/07-glosario/`;
const BRANDS = `${SITE_BASE}/networks/07-brands/00-como-elegir-marca/`;

test('la track de Redes publica el mapa de contextos', async ({ page }) => {
  await page.goto(START);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Redes: empieza aquí');
  await expect(page.getByText('Casa / prosumer', { exact: true })).toBeVisible();
  await expect(page.getByText('Empresa / campus', { exact: true })).toBeVisible();
  await expect(page.getByText('Escuela / educación', { exact: true })).toBeVisible();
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

test('el caso de escuela cubre el punto de partida y los niveles', async ({ page }) => {
  await page.goto(SCHOOL);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('escuela secundaria');
  await expect(page.getByRole('heading', { name: /El coaxil de Telered/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Parche temporal/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Lo mejor de lo mejor/ })).toBeVisible();
});

test('los fundamentos explican desde cero y el glosario expande siglas', async ({ page }) => {
  await page.goto(NETWORK_BASICS);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Qué es una red');
  await expect(page.getByRole('heading', { name: /Vocabulario mínimo/ })).toBeVisible();
  await expect(page.getByText('PDU', { exact: true }).first()).toBeVisible();

  await page.goto(GLOSSARY);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Glosario de redes');
  await expect(page.getByText('Spanning Tree Protocol', { exact: false }).first()).toBeVisible();
});

test('los perfiles de marca cubren enterprise, SMB y seguridad', async ({ page }) => {
  await page.goto(BRANDS);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Marcas de red');
  await expect(page.getByText('Empresa / campus', { exact: true })).toBeVisible();
  await expect(page.getByText('Casa / prosumer', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cisco IOS-XE', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'MikroTik RouterOS 7', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Fortinet FortiOS', exact: true })).toBeVisible();
});
