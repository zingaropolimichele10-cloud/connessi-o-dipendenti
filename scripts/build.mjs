import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { chapters } from '../content/chapters.mjs';
import { renderHome } from './templates/home.mjs';
import { renderEditorial } from './templates/editorial.mjs';
import { renderQuiz } from './templates/quiz.mjs';
import { renderMechanisms } from './templates/meccanismi.mjs';
import { renderNotFound } from './templates/not-found.mjs';

const source = fileURLToPath(new URL('../site/', import.meta.url));
export const distribution = fileURLToPath(new URL('../dist/', import.meta.url));

const pages = new Map([['index.html', renderHome], ['quiz/index.html', renderQuiz], ['404.html', renderNotFound]]);
for (const chapter of chapters) {
  const render = chapter.slug === 'meccanismi' ? renderMechanisms : renderEditorial;
  pages.set(`capitoli/${chapter.slug}/index.html`, publication => render(chapter, publication));
}

const assets = [
  'assets/base.css',
  'assets/editorial.css',
  'assets/rivista.css',
  'assets/calcoli.js',
  'assets/laboratori.js',
  'assets/quiz.js',
  'assets/site.js',
  'assets/marchio.svg',
  'assets/fili.svg',
  'assets/anteprima.jpg',
  'assets/goldoni.webp',
  'assets/fonts/instrument-serif-italic.woff2',
  'assets/fonts/space-grotesk.woff2',
  'assets/fonts/instrument-serif-OFL.txt',
  'assets/fonts/space-grotesk-OFL.txt',
];
export const publicFiles = Object.freeze([...pages.keys(), ...assets, '.nojekyll']);

export async function build(destination = distribution, { siteUrl } = {}) {
  const site = siteUrl ? new URL(siteUrl) : null;
  if (site && (site.protocol !== 'https:' || site.username || site.password || site.search || site.hash)) {
    throw new Error('SITE_URL deve essere un indirizzo HTTPS senza credenziali, parametri o frammenti.');
  }
  if (site && !site.pathname.endsWith('/')) site.pathname += '/';
  await rm(destination, { recursive: true, force: true });
  for (const file of publicFiles) {
    const output = join(destination, file);
    await mkdir(dirname(output), { recursive: true });
    if (pages.has(file)) {
      const url = site ? new URL(file.replace(/index\.html$/, ''), site).href : null;
      await writeFile(output, pages.get(file)({ url, site }));
    } else if (file === '.nojekyll') {
      await writeFile(output, '');
    } else {
      await copyFile(join(source, file), output);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await build(distribution, { siteUrl: process.env.SITE_URL });
}
