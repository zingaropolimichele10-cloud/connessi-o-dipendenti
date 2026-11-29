import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { chapters } from '../content/chapters.mjs';
import { build } from './build.mjs';
import { createPreview } from './preview.mjs';

const [toolsDir, reportDir, engine = 'chromium'] = process.argv.slice(2);
if (!toolsDir || !reportDir) {
  throw new Error('Uso: node scripts/qa-browser.mjs PERCORSO_STRUMENTI PERCORSO_REPORT [chromium|firefox|webkit]');
}

const requireTool = createRequire(join(resolve(toolsDir), 'package.json'));
const browserTypes = requireTool('playwright');
if (!['chromium', 'firefox', 'webkit'].includes(engine)) throw new Error('Motore sconosciuto: ' + engine);
const browserType = browserTypes[engine];
const { AxeBuilder } = requireTool('@axe-core/playwright');
const screenshots = join(resolve(reportDir), 'screenshot');
await mkdir(screenshots, { recursive: true });
const staticRoot = await mkdtemp(join(tmpdir(), 'connessi-browser-'));
const mount = '/connessi-o-dipendenti/';
await build(staticRoot, { siteUrl: 'https://example.invalid' + mount });
const server = createPreview({ mount, root: staticRoot });
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = `http://127.0.0.1:${server.address().port}${mount}`;
const viewports = [
  { id: 'desktop', viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false },
  { id: 'tablet', viewport: { width: 834, height: 1194 }, hasTouch: true, isMobile: true },
  { id: 'smartphone', viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
];
const routes = [
  ['00-homepage', ''],
  ...chapters.map(item => [`${item.number}-${item.slug}`, `capitoli/${item.slug}/`]),
  ['10-quiz', 'quiz/'],
  ['11-404', '404.html'],
];
const errors = [];
const accessibility = [];
const performance = [];
const interactions = [];
let browser;
let completed = false;

async function newPage(options) {
  const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block', ...options, isMobile: engine !== 'firefox' && Boolean(options.isMobile) });
  await context.route('**/*', route => {
    if (route.request().url().startsWith(base)) return route.continue();
    errors.push(`Richiesta fuori dal sito: ${route.request().url()}`);
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  return { context, page };
}

async function verifyWidth(page, label) {
  const widths = await page.evaluate(() => {
    const root = document.documentElement;
    return { viewport: root.clientWidth, content: root.scrollWidth };
  });
  assert.ok(widths.content <= widths.viewport + 1, `${label}: ${JSON.stringify(widths)}`);
}

async function visit(page, path) {
  const response = await page.goto(base + path, { waitUntil: 'load' });
  assert.equal(response?.status(), 200, path);
  await page.evaluate(() => document.fonts.ready);
}

try {
  browser = await browserType.launch(engine === 'chromium' ? {
    executablePath: process.env.CONNESSI_CHROMIUM || '/usr/bin/chromium',
  } : {});
  console.log(engine, browser.version());

  for (const { id, ...options } of viewports) {
    const { context, page } = await newPage(options);
    for (const [name, path] of routes) {
      await visit(page, path);
      await verifyWidth(page, `${id} ${name}`);
      assert.equal(await page.locator('main h1').count(), 1, name);

      if (id === 'desktop') {
        performance.push(await page.evaluate(name => {
          const navigation = globalThis.performance.getEntriesByType('navigation')[0];
          const resources = globalThis.performance.getEntriesByType('resource');
          return {
            page: name,
            loadMs: Math.round(navigation.loadEventEnd),
            encodedBytes: [navigation, ...resources].reduce((sum, item) => sum + item.encodedBodySize, 0),
          };
        }, name));
        const result = await new AxeBuilder({ page }).withTags([
          'wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa',
        ]).analyze();
        accessibility.push({
          page: name,
          incomplete: result.incomplete.map(check => ({ id: check.id, nodes: check.nodes.map(node => node.target) })),
          violations: result.violations.map(check => ({ id: check.id, nodes: check.nodes.map(node => node.target) })),
        });
      }

      await page.screenshot({ path: join(screenshots, `${id}-${name}.png`) });
    }
    assert.deepEqual(await context.cookies(), []);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
    await context.close();
    console.log(`${id}: ${routes.length} pagine e screenshot`);
  }

  const { context, page } = await newPage({ viewport: viewports[0].viewport });
  await visit(page, '');
  const homeTitleSize = await page.locator('.hero h1').evaluate(title => Number.parseFloat(getComputedStyle(title).fontSize));
  assert.ok(homeTitleSize >= 100, 'Il titolo della homepage conserva la scala desktop');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Salta al contenuto');
  assert.notEqual(await page.locator('.skip-link').evaluate(link => getComputedStyle(link).outlineStyle), 'none');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'contenuto');
  await page.getByRole('navigation', { name: 'Esplora il progetto' }).getByRole('link', { name: 'Capitoli', exact: true }).click();
  assert.equal(new URL(page.url()).hash, '#capitoli');
  await page.getByRole('link', { name: /Quando perdiamo il controllo/ }).first().click();
  assert.match(page.url(), /capitoli\/meccanismi\/$/);
  for (const width of [320, 375, 414, 480, 507, 600, 640, 667, 735, 736, 737, 768, 820, 834, 1024]) {
    const sample = await newPage({ viewport: { width, height: 820 } });
    await visit(sample.page, 'capitoli/meccanismi/');
    await verifyWidth(sample.page, `Titolo capitolo 01 a ${width} px`);
    const gap = await sample.page.locator('.chapter-hero h1').evaluate(h1 => {
      const bounds = element => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return Array.from(range.getClientRects());
      };
      const first = bounds(h1.querySelector('span'));
      const second = bounds(h1.querySelector('em'));
      return Math.min(...second.map(rect => rect.top)) - Math.max(...first.map(rect => rect.bottom));
    });
    assert.ok(gap >= 0, `Titolo capitolo 01 a ${width} px: sovrapposizione di ${-gap} px`);
    if (width === 507 || width === 640) {
      await sample.page.locator('.chapter-hero').screenshot({ path: join(screenshots, `titolo-finestra-${width}.png`) });
    }
    await sample.context.close();
  }
  interactions.push('Titolo del capitolo 01 verificato a 15 larghezze da 320 a 1024 px');
  await page.locator('.article-nav a[href="#ciclo"]').click();
  const cycle = page.locator('[data-explorer]').first();
  await cycle.getByRole('radio', { name: 'Stimolo' }).focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await cycle.locator('[data-cycle-current]').textContent(), '02');
  await cycle.locator('[data-marker="comportamento"] circle').click();
  assert.equal(await cycle.locator('[data-panel="comportamento"]').isVisible(), true);
  await page.locator('.article-nav a[href="#modello"]').click();
  await page.locator('label').filter({ hasText: 'Sociale' }).click();
  assert.equal(await page.locator('[data-panel="sociale"]').isVisible(), true);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => document.querySelector('progress').value === 100);
  interactions.push('Skip link, focus, navigazione, tastiera e puntatore del ciclo, modello, avanzamento');

  await visit(page, 'capitoli/dati/');
  await page.getByText('Sigarette elettroniche', { exact: true }).first().click();
  assert.equal(await page.getByText('Quota di studenti che riferisce l’uso di sigarette elettroniche durante l’anno.').isVisible(), true);
  await page.locator('#consumi').scrollIntoViewIfNeeded();
  await page.screenshot({ path: join(screenshots, 'dettaglio-desktop-grafico.png') });

  await visit(page, 'capitoli/gioco/');
  const loss = page.locator('[data-loss]');
  assert.match(await loss.textContent(), /25,00/);
  await page.getByLabel('Ripetizioni', { exact: true }).fill('10');
  await page.getByLabel('Spesa per ripetizione (€)').fill('1');
  await page.getByLabel('Margine del gestore (%)').fill('20');
  assert.match(await loss.textContent(), /2,00/);
  await page.getByLabel('Margine del gestore (%)').fill('0.01');
  assert.equal(await loss.textContent(), 'Meno di 0,01 €');
  assert.equal(await page.locator('[data-chart-maximum]').textContent(), '0,01 €');

  await page.getByLabel('Margine del gestore (%)').fill('0');
  assert.equal(await page.locator('[data-loss-dot]').getAttribute('cy'), '104');
  await page.getByLabel('Margine del gestore (%)').fill('101');
  assert.equal(await loss.textContent(), '—');
  await page.getByLabel('Margine del gestore (%)').fill('20');
  await page.locator('[data-loss-lab]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: join(screenshots, 'dettaglio-desktop-laboratorio.png') });

  await visit(page, 'capitoli/scroll/');
  const feedOrder = () => page.locator('[data-category]').evaluateAll(items => items.map(item => item.dataset.category));
  const feedStatus = page.locator('[data-feed-status]');
  assert.deepEqual(await feedOrder(), ['scienza', 'arte', 'sport']);
  await page.locator('label').filter({ hasText: 'Più peso al mi piace' }).click();
  assert.deepEqual(await feedOrder(), ['arte', 'scienza', 'sport']);
  assert.equal(await page.locator('[data-feed-score]').first().textContent(), '3 × 5 + 1 × 2 = 17 punti');
  assert.equal(await feedStatus.textContent(), 'In cima al feed: Arte, 17 punti.');
  await page.locator('label').filter({ hasText: 'Più peso alla visione' }).click();
  assert.deepEqual(await feedOrder(), ['sport', 'scienza', 'arte']);
  assert.equal(await feedStatus.textContent(), 'In cima al feed: Sport, 17 punti.');
  await page.locator('label').filter({ hasText: 'Pari peso' }).click();
  assert.deepEqual(await feedOrder(), ['scienza', 'arte', 'sport']);
  assert.equal(await feedStatus.textContent(), 'In cima al feed: Scienza, 8 punti.');
  await page.locator('[data-feed]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: join(screenshots, 'dettaglio-desktop-feed.png') });
  await page.getByLabel('Ore al giorno nello scenario').fill('24');
  assert.match(await page.locator('[data-days]').textContent(), /365,00/);
  interactions.push('Grafico a barre, valore atteso, input non valido, feed e calcolo dei giorni');

  for (const [path, selector] of [
    ['nicotina', '#distinzioni summary'],
    ['goldoni', '[name="personaggi"] summary'],
    ['liberta', '.reflection summary'],
    ['diritto', '#legalita summary'],
    ['sostegno', '.support-actions summary'],
  ]) {
    await visit(page, `capitoli/${path}/`);
    const disclosure = page.locator(selector).last();
    await disclosure.click();
    assert.equal(await disclosure.evaluate(summary => summary.parentElement.open), true);
  }
  const support = page.locator('.support-actions details');
  assert.equal(await support.count(), 5);
  await support.first().locator('summary').click();
  assert.equal(await page.locator('.support-actions details[open]').count(), 2);
  await visit(page, 'capitoli/liberta/');
  const editions = page.locator('.film-editions > section');
  assert.deepEqual(await editions.locator('h4').allTextContents(), ['1974 · Karel Reisz', '2014 · Rupert Wyatt']);
  const sameLine = screen => screen.locator('.film-editions > section')
    .evaluateAll(items => items[0].getBoundingClientRect().top === items[1].getBoundingClientRect().top);
  assert.equal(await sameLine(page), true);
  for (const { id, viewport } of viewports.slice(1)) {
    const sample = await newPage({ viewport });
    await visit(sample.page, 'capitoli/liberta/');
    assert.equal(await sameLine(sample.page), id === 'tablet');
    await sample.context.close();
  }
  interactions.push('Disclosures dei capitoli, azioni di aiuto indipendenti e confronto dei film a una e due colonne');

  await visit(page, 'quiz/');
  const question = page.locator('[data-question]').first();
  await question.locator('.option').first().click();
  await question.getByRole('button', { name: 'Verifica risposta' }).click();
  assert.equal(await question.locator('[data-state]').textContent(), 'Risposta da rivedere.');
  const review = question.getByRole('link', { name: /Rileggi/ });
  assert.equal(await review.isVisible(), true);
  assert.equal(await review.getAttribute('href'), '../capitoli/meccanismi/');
  await question.locator('.option').nth(1).click();
  await question.getByRole('button', { name: 'Verifica risposta' }).click();
  assert.equal(await question.locator('[data-state]').textContent(), 'Risposta corretta.');
  assert.match(await page.locator('[data-quiz-count]').textContent(), /^1 di 12/);
  assert.equal(await review.isVisible(), false);
  assert.equal(await question.locator('[data-explanation]').isVisible(), true);
  assert.equal(await page.getByRole('link', { name: 'Domanda successiva' }).count(), 0);
  await question.locator('button').scrollIntoViewIfNeeded();
  await page.screenshot({ path: join(screenshots, 'dettaglio-desktop-quiz.png') });
  for (const other of (await page.locator('[data-question]').all()).slice(1)) {
    const correct = Number(await other.getAttribute('data-correct'));
    await other.locator('.option').nth(correct).click();
    await other.getByRole('button', { name: 'Verifica risposta' }).click();
    assert.equal(await other.locator('[data-state]').textContent(), 'Risposta corretta.');
    assert.equal(await other.locator('[data-explanation]').isVisible(), true);
  }
  assert.match(await page.locator('[data-quiz-count]').textContent(), /^12 di 12/);
  await page.getByRole('button', { name: 'Ricomincia' }).click();
  assert.match(await page.locator('[data-quiz-count]').textContent(), /^0 di 12/);
  assert.equal(await question.locator('input:checked').count(), 0);
  interactions.push('Quiz: tentativo errato, correzione, spiegazione, conteggio e ripristino');

  await visit(page, '');
  assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
  assert.equal(await page.locator('#intro-heading').evaluate(item => getComputedStyle(item).animationName), 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const reveal = await page.locator('#intro-heading').evaluate(item => ({
    animation: getComputedStyle(item).animationName,
    visible: getComputedStyle(item).visibility === 'visible',
  }));
  assert.equal(reveal.animation, 'none');
  assert.equal(reveal.visible, true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 720, height: 450 });
  for (const [name, path] of routes) {
    await visit(page, path);
    await verifyWidth(page, `reflow equivalente allo zoom 200% ${name}`);
  }
  await page.setViewportSize({ width: 320, height: 568 });
  for (const [name, path] of routes) {
    await visit(page, path);
    await verifyWidth(page, `320 px ${name}`);
  }
  await context.close();
  interactions.push('Reduced motion attivo/disattivo, reflow equivalente allo zoom al 200% e 320 px su tutte le pagine');

  const { id: touchId, ...touchOptions } = viewports[2];
  const touch = await newPage(touchOptions);
  await visit(touch.page, '');
  await touch.page.locator('summary').filter({ hasText: 'Filosofia' }).tap();
  const philosophy = touch.page.locator('#discipline').getByRole('link', { name: /Siamo davvero liberi/ });
  await Promise.all([
    touch.page.waitForURL('**/capitoli/liberta/'),
    philosophy.tap(),
  ]);
  await visit(touch.page, 'capitoli/scroll/#raccomandazioni');
  await touch.page.locator('label').filter({ hasText: 'Più peso alla visione' }).tap();
  assert.equal(await touch.page.locator('[data-feed-status]').textContent(), 'In cima al feed: Sport, 17 punti.');
  await visit(touch.page, 'capitoli/meccanismi/#ciclo');
  await touch.page.locator('[data-marker="ripetizione"] circle').tap();
  assert.equal(await touch.page.locator('[data-panel="ripetizione"]').isVisible(), true);
  await touch.page.screenshot({ path: join(screenshots, `dettaglio-${touchId}-ciclo.png`) });
  await touch.context.close();
  interactions.push('Touch emulato: selezione disciplina, navigazione e diagramma');

  const fallback = await newPage({ javaScriptEnabled: engine === 'firefox', viewport: viewports[0].viewport });
  // Firefox's automation in the managed environment hangs when opening a context with JS disabled.
  if (engine === 'firefox') await fallback.context.route('**/*.js', route => route.abort());
  await visit(fallback.page, 'capitoli/meccanismi/');
  assert.equal(await fallback.page.locator('[data-panel="ripetizione"]').isVisible(), true);
  await visit(fallback.page, 'capitoli/scroll/');
  assert.equal(await fallback.page.locator('[data-feed-controls]').isVisible(), false);
  assert.equal(await fallback.page.locator('[data-feed-score]').first().textContent(), '1 × 4 + 1 × 4 = 8 punti');
  await visit(fallback.page, 'quiz/');
  assert.equal(await fallback.page.locator('[data-question]').first().isVisible(), false);
  await fallback.page.locator('[data-fallback] summary').first().click();
  assert.equal(await fallback.page.locator('[data-fallback]').first().evaluate(details => details.open), true);
  await fallback.context.close();
  interactions.push(engine === 'firefox'
    ? 'Fallback testuale con i moduli applicativi bloccati'
    : 'Fallback testuale con JavaScript disattivato');

  assert.deepEqual(errors, []);
  assert.deepEqual(accessibility.flatMap(item => item.violations), []);
  completed = true;
} finally {
  await browser?.close();
  server.close();
  await rm(staticRoot, { recursive: true, force: true });
  await writeFile(join(resolve(reportDir), 'risultati.json'), JSON.stringify({ engine, version: browser?.version(), completed, interactions, errors, accessibility, performance }, null, 2));
}
