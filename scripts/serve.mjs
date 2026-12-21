// LOOK AT THE BUILT SITE as GitHub Pages serves it: http://localhost:4200/simplify_knowledge_base/
// (a folder answers with its index.html, an unknown address with 404.html). Run npm run build first.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/simplify_knowledge_base';
const ROOT = path.resolve(import.meta.dirname, '..', 'dist', 'simplify-help', 'browser');
const PORT = Number(process.env.PORT || 4200);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain' };

http
  .createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    if (!url.startsWith(BASE)) {
      res.writeHead(302, { Location: BASE + '/' }).end();
      return;
    }
    let file = path.join(ROOT, url.slice(BASE.length));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!url.endsWith('/')) {
        res.writeHead(301, { Location: url + '/' }).end();
        return;
      }
      file = path.join(file, 'index.html');
    }
    let status = 200;
    if (!fs.existsSync(file)) {
      file = path.join(ROOT, '404.html');
      status = 404;
    }
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    // a file missing mid-rebuild (dist is emptied first) must not stop the server
    fs.createReadStream(file)
      .on('error', () => {
        if (!res.headersSent) res.writeHead(503, { 'content-type': 'text/plain' });
        res.end('Building... reload in a moment.');
      })
      .pipe(res);
  })
  .listen(PORT, () => console.log(`Simplify Help: http://localhost:${PORT}${BASE}/`));
