import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { chapters, disciplines, project } from '../content/chapters.mjs';
import { quiz, services, survey } from '../content/editorial.mjs';
import { annualDays, expectedLoss } from '../site/assets/calcoli.js';
import { mechanisms } from '../content/meccanismi.mjs';
import { build, publicFiles } from '../scripts/build.mjs';
import { createPreview } from '../scripts/preview.mjs';
import { escapeHtml } from '../scripts/templates/shared.mjs';
import { updateExplorer } from '../site/assets/site.js';

const mount = '/connessi-o-dipendenti/';
let destination;
let server;
let homepage;
let chapter;
let pages;

before(async () => {
  destination = await mkdtemp(join(tmpdir(), 'connessi-test-'));
  await writeFile(join(destination, 'residuo.txt'), 'Output di un build precedente');
  await build(destination, { siteUrl: 'https://example.invalid' + mount });
  server = createPreview({ root: destination, mount });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  homepage = new URL(mount, `http://127.0.0.1:${server.address().port}`);
  chapter = new URL('capitoli/meccanismi/', homepage);
  pages = [homepage, ...chapters.map(item => new URL(`capitoli/${item.slug}/`, homepage)), new URL('quiz/', homepage), new URL('404.html', homepage)];
});

after(async () => {
  if (server?.listening) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
  if (destination) await rm(destination, { recursive: true, force: true });
});

test('il build pubblica le sole pagine e risorse previste', async () => {
  const output = await readdir(destination, { recursive: true, withFileTypes: true });
  const files = output.filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name).slice(destination.length + 1).replaceAll('\\', '/'));
  assert.deepEqual(files.sort(), [...publicFiles].sort());
  assert.equal(await readFile(join(destination, '.nojekyll'), 'utf8'), '');
  const expectedPages = ['index.html', 'quiz/index.html', '404.html', ...chapters.map(item => `capitoli/${item.slug}/index.html`)];
  assert.deepEqual(files.filter(file => file.endsWith('.html')), expectedPages.sort());
});

test('pagine, asset e ancore risolvono sotto il prefisso di GitHub Pages', async () => {
  for (const url of pages) {
    const page = await fetch(url);
    assert.equal(page.status, 200);
    assert.match(page.headers.get('content-type'), /^text\/html/);
    const html = await page.text();
    const references = new Set([...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(match => match[1]));
    references.delete('https://example.invalid' + url.pathname); // canonical from the deployment build
    for (const reference of references) {
      if (reference === 'tel:112') continue;
      const target = new URL(reference, url);
      assert.ok(target.href.startsWith(homepage.href), reference);
      const result = await fetch(target);
      assert.equal(result.status, 200, reference);
      if (target.hash) assert.ok((await result.text()).includes(`id="${target.hash.slice(1)}"`), reference);
      else await result.body?.cancel();
    }
  }

  const css = await fetch(new URL('assets/base.css', homepage));
  assert.match(css.headers.get('content-type'), /^text\/css/);
  for (const [, resource] of (await css.text()).matchAll(/url\("\.\/([^"]+)"\)/g)) {
    const font = await fetch(new URL(resource, css.url));
    assert.equal(font.headers.get('content-type'), 'font/woff2');
    await font.body?.cancel();
  }
  const module = await fetch(new URL('assets/site.js', homepage), { method: 'HEAD' });
  assert.match(module.headers.get('content-type'), /^text\/javascript/);
});

test('titoli, favicon e metadati social risolvono per la destinazione di pubblicazione', async () => {
  const titles = [];
  for (const url of pages.slice(0, -1)) {
    const html = await (await fetch(url)).text();
    titles.push(html.match(/<title>([^<]+)<\/title>/)?.[1]);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<link rel="icon"[^>]+marchio\.svg/);
    assert.ok(html.includes(`<meta property="og:url" content="https://example.invalid${url.pathname}">`));
    assert.ok(html.includes(`<meta property="og:image" content="https://example.invalid${mount}assets/anteprima.jpg">`));
    assert.ok(html.includes(`<link rel="canonical" href="https://example.invalid${url.pathname}">`));
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
  }
  assert.ok(titles.every(Boolean));
  assert.equal(new Set(titles).size, titles.length);
  const preview = await fetch(new URL('assets/anteprima.jpg', homepage), { method: 'HEAD' });
  assert.equal(preview.headers.get('content-type'), 'image/jpeg');
});

test('una rotta inesistente conserva lo stato 404 e offre un ritorno anche da percorsi annidati', async () => {
  const url = new URL('capitoli/percorso/mancante/', homepage);
  const response = await fetch(url);
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /<h1>Pagina non trovata<\/h1>/);
  assert.match(html, /<meta name="robots" content="noindex">/);
  assert.ok(html.includes(`href="${mount}#capitoli"`));
  assert.ok(html.includes(`href="${mount}assets/base.css"`));
  assert.equal((await fetch(url, { method: 'HEAD' })).status, 404);
});

test('l’indice espone nove capitoli, sei discipline e i crediti con lo stesso markup', async () => {
  const html = await (await fetch(homepage)).text();
  assert.match(html, /<html lang="it">/);
  assert.match(html, /<meta name="viewport"/);
  assert.equal(new Set(chapters.map(item => item.slug)).size, 9);
  assert.deepEqual([...html.matchAll(/id="tappa-(\d+)"/g)].map(match => match[1]), ['01', '04', '08']);
  for (const item of chapters) {
    assert.equal(html.split(`id="capitolo-${item.slug}"`).length - 1, 1);
    assert.ok(html.includes(escapeHtml(item.title)));
  }
  for (const discipline of disciplines) assert.ok(html.includes(`<summary><span>${discipline.name}</span></summary>`));
  for (const author of [project.authors[0], project.authors[1] + '.']) {
    assert.equal(html.split(`<strong>${author}</strong>`).length - 1, 1);
  }
  assert.match(html, /id="discipline-heading">Suddivisione per disciplina/);
  assert.doesNotMatch(html, /hero-kicker|hero-meta|Esplora il percorso|Fili che si stringono/);
  assert.doesNotMatch(html.split('<footer class="site-footer">')[1], /href="#inizio"/);
  assert.match(html, /<a href="#capitoli">Capitoli<\/a>/);
  assert.match(html, /<a href="#discipline">Discipline<\/a>/);
  for (const url of pages.slice(1)) {
    const innerPage = await (await fetch(url)).text();
    assert.doesNotMatch(innerPage, /Tra le discipline|#collegamenti/);
    if (url.pathname.includes('/capitoli/')) {
      assert.match(innerPage, /class="label chapter-kicker">Capitolo/);
      assert.match(innerPage, /aria-label="Prosegui la lettura"/);
    }
    for (const author of [project.authors[0], project.authors[1] + '.']) assert.equal(innerPage.split(`<strong>${author}</strong>`).length - 1, 1);
  }
});

test('il contenuto privato e le rotte in revisione sono esclusi', async () => {
  for (const path of ['SOURCES_INTERNAL.md', 'editorial-private/CONTENT.md', 'editorial-private/VERIFICA_FASE_03.md', 'content/meccanismi.mjs', 'AGENTS.md', 'PROGRESS.md']) {
    const response = await fetch(new URL(path, homepage));
    assert.equal(response.status, 404);
  }
  assert.equal((await fetch(homepage, { method: 'POST' })).status, 405);
  assert.equal(await (await fetch(homepage, { method: 'HEAD' })).text(), '');
  for (const file of publicFiles.filter(file => /\.(?:html|css|js|svg)$/.test(file))) {
    const source = await readFile(join(destination, file), 'utf8');
    assert.doesNotMatch(source, /<iframe\b|editorial-private|SOURCES_INTERNAL|PROGRESS\.md|Relazione al Parlamento|bibliografia|sitografia|ChatGPT|Codex|normattiva/i);
    assert.doesNotMatch(source.replace(/<link rel="canonical" href="https:\/\/example\.invalid[^"]*">/g, ''), /(?:href|src)="https?:\/\/|@import|navigator\.sendBeacon|localStorage|sessionStorage|document\.cookie/i);
  }
});

test('selezioni e descrizioni del capitolo corrispondono, con testo disponibile senza script', async () => {
  const html = await (await fetch(chapter)).text();
  assert.equal((html.match(/<fieldset[^>]+hidden>/g) ?? []).length, 2);
  assert.equal((html.match(/data-panel="[^"]+"/g) ?? []).length, 8);
  for (const choice of [...mechanisms.cycle, ...mechanisms.model]) {
    assert.ok(html.includes(`data-marker="${choice.id}"`));
    assert.ok(html.includes(`value="${choice.id}"`));
    assert.match(html, new RegExp(`data-panel="${choice.id}">\\s*<h3>`));
  }
});

test('il controller aggiorna pannelli, marcatori e contatore senza modificare le altre esplorazioni', () => {
  const group = choices => {
    const controls = choices.map(choice => ({ value: choice.id }));
    const panels = choices.map(choice => ({ hidden: false, dataset: { panel: choice.id } }));
    const markers = new Map();
    const nodes = choices.map(choice => ({
      dataset: { marker: choice.id },
      classList: { toggle: (_, active) => markers.set(choice.id, active) },
    }));
    const counter = { textContent: '01' };
    const queries = new Map([
      ['input[type="radio"]', controls], ['[data-panel]', panels], ['[data-marker]', nodes],
    ]);
    return {
      panels, markers, counter,
      querySelectorAll: selector => queries.get(selector),
      querySelector: () => counter,
    };
  };

  const cycle = group(mechanisms.cycle);
  const model = group(mechanisms.model);
  for (const [index, choice] of mechanisms.cycle.entries()) {
    updateExplorer(cycle, choice.id);
    assert.deepEqual(cycle.panels.filter(panel => !panel.hidden).map(panel => panel.dataset.panel), [choice.id]);
    assert.deepEqual([...cycle.markers].filter(([, active]) => active).map(([id]) => id), [choice.id]);
    assert.equal(cycle.counter.textContent, String(index + 1).padStart(2, '0'));
  }
  assert.ok(model.panels.every(panel => !panel.hidden));
  updateExplorer(model, 'sociale');
  assert.equal(model.panels.filter(panel => !panel.hidden)[0].dataset.panel, 'sociale');
  assert.equal(cycle.panels.filter(panel => !panel.hidden)[0].dataset.panel, 'ripetizione');
});

test('dati, metadati statistici e quiz sono presenti nelle pagine corrette', async () => {
  const data = await (await fetch(new URL('capitoli/dati/', homepage))).text();
  for (const item of survey) assert.ok(data.includes(`<strong>${item.value}%</strong>`));
  for (const item of services) assert.ok(data.includes(`<dd>${item.value}</dd>`));
  assert.match(data, /ESPAD Italia 2025 · Studenti in Italia, 15–19 anni/);
  assert.match(data, /Sigarette: almeno una volta nell’anno<\/span><strong>37%/);
  assert.match(data, /Sigarette: consumo quotidiano<\/span><strong>20%/);
  assert.doesNotMatch(data, /survey-spotlight|smoking-comparison|consumo occasionale/);
  const quizPage = await (await fetch(new URL('quiz/', homepage))).text();
  assert.equal((quizPage.match(/data-question data-correct=/g) ?? []).length, 12);
  for (const question of quiz) assert.ok(question.options[question.correct] && question.explanation);
  assert.equal((quizPage.match(/data-review hidden/g) ?? []).length, 12);
  assert.doesNotMatch(quizPage, /Domanda successiva|Vai al riepilogo/);
  assert.match(quizPage, /Il filo del percorso/);
});

test('i calcoli deterministici coprono casi di riferimento e limiti', () => {
  assert.equal(expectedLoss(10, 1, 20), 2);
  assert.equal(expectedLoss(100, 5, 5), 25);
  assert.equal(expectedLoss(1000, 50, 0), 0);
  assert.equal(expectedLoss(10000, 1000, 100), 10000000);
  assert.equal(annualDays(0), 0);
  assert.equal(annualDays(24), 365);
  assert.equal(annualDays(2), 365 / 12);
});
