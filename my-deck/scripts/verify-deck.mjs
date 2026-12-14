import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = new URL(process.argv[2] ?? 'http://127.0.0.1:4176');
const width = 1920;
const height = 1080;
const release = new URL('../../release/', import.meta.url);
const appendixUrl = new URL('../slides/lastmile/assets/appendix.json', import.meta.url);
const { appendix } = JSON.parse(await readFile(appendixUrl, 'utf8'));
const frames = [];
const sceneOrder = ['S01', 'S02', 'S03', 'S03', 'S04', 'S05', 'S06', 'S07', 'S08', 'S09', 'S10', 'S11', 'S12', 'S13', 'S14'];
const external = [];
const errors = [];
const browser = await chromium.launch();

try {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === base.origin || url.protocol === 'data:' || url.protocol === 'blob:') {
      return route.continue();
    }
    external.push(url.origin);
    return route.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base.href);
  await page.getByRole('link', { name: /LastMile BR · Caso técnico interativo/ }).first().click();
  const stage = scene => page.locator(`[data-osd-current-page] [data-lastmile-scene="${scene}"]:visible`).first();
  await stage('S01').waitFor();

  // The opening uses its initial state; other pages use a representative reveal.
  await page.addStyleTag({ content: '.lastmile-tools { visibility: hidden !important }' });
  const goTo = async index => {
    const label = new RegExp(`(?:Go to page|Ir para a página) ${index}$`, 'i');
    await page.getByRole('button', { name: label }).first().click();
    const scene = sceneOrder[index - 1];
    const canvas = page.locator(`[data-osd-current-page="${index - 1}"] [data-lastmile-scene="${scene}"]:visible`).first();
    await canvas.waitFor();
    return canvas;
  };

  for (let index = 1; index <= sceneOrder.length; index += 1) {
    const scene = sceneOrder[index - 1];
    const canvas = await goTo(index);
    assert.equal(await canvas.locator('iframe').count(), 0);
    assert.equal(await canvas.locator('[data-osd-step="pending"]').count(), 0);
    const box = await canvas.boundingBox();
    assert.ok(box && box.width > 1000 && Math.abs(box.width / box.height - 16 / 9) < 0.02);
    for (const size of await canvas.evaluate(node => [node.scrollWidth - node.clientWidth, node.scrollHeight - node.clientHeight])) {
      assert.ok(size <= 2, `Canvas overflow on scene ${index}: ${size}px`);
    }
    if (scene === 'S01' || scene === 'S14') {
      const printScene = await context.newPage();
      const url = new URL(`/s/lastmile?p=${index}&pdf=1`, base);
      await printScene.goto(url.href);
      const printCanvas = printScene.locator(`[data-osd-current-page] [data-lastmile-scene="${scene}"]:visible`).first();
      if (scene === 'S14') {
        const capture = printCanvas.getByRole('img', { name: /Captura estática do LastMile/ });
        await capture.waitFor();
        await capture.evaluate(image => image.decode());
      } else {
        await printCanvas.locator('[data-s01-phase="0"]').waitFor();
      }
      assert.equal(await printCanvas.locator('iframe').count(), 0);
      await printScene.addStyleTag({ content: '.lastmile-tools { visibility: hidden !important }' });
      frames.push({ image: await printCanvas.screenshot({ scale: 'css' }), links: [] });
      await printScene.close();
    } else {
      const links = scene === 'S02' ? await canvas.evaluate(element => {
        const parent = element.getBoundingClientRect();
        return Array.from(element.querySelectorAll('a[href^="https://github.com/mariaxmxavier/lastmile-research/"]'))
          .filter(link => link.checkVisibility())
          .map(link => {
            const box = link.getBoundingClientRect();
            return {
              href: link.href, label: link.textContent,
              left: (box.left - parent.left) / parent.width * 100,
              top: (box.top - parent.top) / parent.height * 100,
              width: box.width / parent.width * 100, height: box.height / parent.height * 100,
            };
          });
      }) : [];
      if (scene === 'S02') assert.ok(links.length, 'S02 research link missing');
      frames.push({ image: await canvas.screenshot({ scale: 'css' }), links });
    }
    console.log(`PASS página ${index} · ${scene}: canvas e estado representativo`);
  }
  await page.addStyleTag({ content: '.lastmile-tools { visibility: visible !important }' });

  await page.goto(new URL('/s/lastmile?p=1', base).href);
  await page.getByRole('button', { name: 'Present', exact: true }).click();
  const opening = stage('S01');
  await opening.locator('[data-s01-phase="0"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await opening.locator('[data-s01-phase="1"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await opening.locator('[data-s01-phase="2"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await stage('S02').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Present', exact: true }).waitFor();
  console.log('PASS S01: abre no estado inicial, dois avanços e navegação para S02');

  await page.goto(new URL(`/s/lastmile?p=${sceneOrder.indexOf('S09') + 1}`, base).href);
  await page.getByRole('button', { name: 'Present', exact: true }).click();
  const pilot = stage('S09');
  await pilot.waitFor();
  await page.keyboard.press('ArrowLeft');
  await pilot.getByRole('button', { name: 'Apêndice técnico' }).click();
  const dialog = page.getByRole('dialog', { name: 'Apêndice técnico' });
  await dialog.waitFor();
  const state = () => pilot.locator('[data-osd-step]').evaluateAll(steps => steps.map(step => step.dataset.osdStep));
  const before = await state();
  assert.ok(before.includes('pending') && before.includes('revealed'), 'Test needs a partially revealed scene');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowRight');
  await dialog.getByRole('button', { name: 'Registro de evidências', exact: true }).click();
  assert.ok(await dialog.locator('li code').count() > 0, 'S09 evidence records should be available in the appendix');
  await dialog.getByRole('button', { name: 'Todas as seções', exact: true }).click();
  await dialog.getByRole('button', { name: 'Literatura e decisões', exact: true }).click();
  assert.ok(await dialog.getByText(/REF-01/).first().isVisible());
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.deepEqual(await state(), before);
  assert.deepEqual(external, [], 'External request during the offline deck check');
  assert.deepEqual(errors, [], 'Runtime errors in the deck');
  console.log('PASS: apêndice contextual, navegação, Escape e restauração de passo; sem requisições externas');

  const pdf = await context.newPage();
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const figures = frames.map(({ image, links }, i) => {
    const anchors = links.map(link => `<a class="research-link" aria-label="${escape(link.label).replaceAll('"', '&quot;')}" href="${escape(link.href)}" style="left:${link.left}%;top:${link.top}%;width:${link.width}%;height:${link.height}%"></a>`);
    return `<section><img alt="${sceneOrder[i]}" src="data:image/png;base64,${image.toString('base64')}">${anchors.join('')}</section>`;
  });
  const supplements = [];
  for (let i = 0; i < appendix.length; i += 2) {
    const articles = appendix.slice(i, i + 2).map(topic =>
      `<article><h2>${escape(topic.title)}</h2><ul>${topic.points.map(point => `<li>${escape(point)}</li>`).join('')}</ul></article>`,
    );
    supplements.push(`<section class="appendix"><h1>Apêndice técnico · ${1 + i / 2}</h1>${articles.join('')}</section>`);
  }
  await pdf.setContent(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>LastMile BR</title>
    <style>
      @page { size: 16in 9in; margin: 0; }
      * { box-sizing: border-box; } body { margin: 0; font: 24px/1.5 Arial, sans-serif; }
      section { position: relative; width: 16in; height: 9in; break-after: page; }
      .research-link { display: block; position: absolute; }
      section:last-child { break-after: auto; }
      img { width: 100%; height: 100%; object-fit: contain; display: block; background: #0b0c11; }
      .appendix { padding: 54px 84px; background: #11131b; color: #fff; }
      h1 { margin-top: 0; color: #ff6872; } h2 { margin-bottom: .2em; }
      li { margin-bottom: .4em; }
    </style>
    ${figures.join('')}${supplements.join('')}</html>`);
  await pdf.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
  const overflow = await pdf.locator('.appendix').evaluateAll(pages => pages.some(page => page.scrollHeight > page.clientHeight));
  assert.equal(overflow, false, 'PDF appendix text overflow');
  await mkdir(release, { recursive: true });
  await pdf.pdf({ path: fileURLToPath(new URL('LastMile-BR-v2.pdf', release)), printBackground: true, preferCSSPageSize: true });
  console.log(`PASS: PDF estático (${frames.length} páginas de cenas + ${supplements.length} páginas de apêndice)`);
} finally {
  await browser.close();
}
