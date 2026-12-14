import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const deck = new URL('/s/lastmile?p=15', process.argv[2] ?? 'http://127.0.0.1:4176');
const app = 'http://localhost:3000';
const api = 'http://localhost:8000';
const browser = await chromium.launch();

try {
  const context = await browser.newContext({ viewport: { width: 1600, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const headers = (await context.request.get(app)).headers();
  assert.equal(headers['x-frame-options'], undefined);
  assert.ok(!headers['content-security-policy']?.includes('frame-ancestors'));
  assert.ok((await context.request.get(api + '/health')).ok());

  await page.goto(deck.href);
  const demo = page.locator('[data-osd-current-page] [data-lastmile-scene="S14"]:visible').first();
  const iframe = demo.locator('iframe[title="LastMile BR ao vivo"]');
  assert.equal(await iframe.count(), 0);
  await demo.getByRole('button', { name: 'AO VIVO', exact: true }).click();
  const appFrame = demo.frameLocator('iframe[title="LastMile BR ao vivo"]');
  await appFrame.getByText('Entrega com assistente de IA', { exact: true }).waitFor();
  console.log('PASS: headers, API health and real app in iframe');

  const tabPromise = context.waitForEvent('page');
  await demo.getByRole('button', { name: 'NOVA ABA', exact: true }).click();
  const tab = await tabPromise;
  await tab.waitForURL(app + '/');
  assert.equal(await iframe.count(), 0);
  await tab.close();

  await context.route(app + '/**', route => route.abort());
  const failedFrame = page.waitForEvent('requestfailed', request => request.url().startsWith(app));
  await demo.getByRole('button', { name: 'AO VIVO', exact: true }).click();
  await failedFrame;
  const offlineTab = context.waitForEvent('page');
  await demo.getByRole('button', { name: 'NOVA ABA', exact: true }).click();
  await (await offlineTab).close();
  await demo.getByRole('button', { name: 'CAPTURA ESTÁTICA', exact: true }).click();
  const capture = demo.getByRole('img', { name: /Captura estática do LastMile/ });
  await capture.waitFor();
  await capture.evaluate(image => image.decode());
  assert.equal(await iframe.count(), 0);
  console.log('PASS: separate tab; blocked app falls back to a labeled real capture');
} finally {
  await browser.close();
}
