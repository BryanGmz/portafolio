// Convierte las páginas /cv/ y /en/cv/ del sitio ya construido (dist/) en PDF.
// Se ejecuta después de `astro build`; el resultado queda en dist/cv/.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const BASE = '/portafolio';
const ROOT = new URL('../', import.meta.url).pathname;
// Por defecto lee dist/ y deja los PDF en dist/cv/ (versión pública).
// La versión privada usa otra carpeta de build y deja los PDF en cv-privado/.
const DIST = join(ROOT, process.env.CV_DIST ?? 'dist');
const OUT = join(ROOT, process.env.CV_OUT ?? 'dist/cv');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const targets = [
  { page: '/cv/', file: 'Bryan-Gomez-CV.pdf' },
  { page: '/en/cv/', file: 'Bryan-Gomez-CV-EN.pdf' },
];

// Servidor estático mínimo para que las rutas con /portafolio/ funcionen igual que en GitHub Pages.
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.startsWith(BASE)) {
    res.writeHead(404).end();
    return;
  }
  path = normalize(path.slice(BASE.length) || '/');
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(DIST, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((resolve) => server.listen(0, resolve));
const origin = `http://localhost:${server.address().port}`;
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
try {
  for (const { page: route, file } of targets) {
    const page = await browser.newPage();
    await page.goto(`${origin}${BASE}${route}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: join(OUT, file), preferCSSPageSize: true, printBackground: true });
    console.log(`CV generado: ${join(OUT, file).replace(ROOT, '')}`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
