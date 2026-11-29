import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { distribution, publicFiles } from './build.mjs';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

export function createPreview({ root = distribution, mount = '/' } = {}) {
  const routes = new Map();
  for (const file of publicFiles) {
    if (file.startsWith('.')) continue;
    routes.set(mount + file, file);
    if (file.endsWith('index.html')) routes.set(mount + file.slice(0, -'index.html'.length), file);
  }

  return createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    const [pathname] = request.url.split('?', 1);
    const matched = routes.get(pathname);
    if (!matched && !pathname.startsWith(mount)) {
      response.writeHead(404).end();
      return;
    }
    const file = matched ?? '404.html';

    try {
      const body = await readFile(join(root, file));
      response.writeHead(matched ? 200 : 404, {
        'Content-Type': contentTypes[extname(file)],
        'Content-Length': body.length,
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch {
      response.writeHead(500).end();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4173);
  const host = process.env.HOST ?? '127.0.0.1';
  const server = createPreview();
  server.listen(port, host, () => {
    console.log(`Anteprima su http://${host}:${server.address().port}/`);
  });
}
