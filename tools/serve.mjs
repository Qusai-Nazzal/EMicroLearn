import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

function sendText(res, status, text, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
  });
  res.end(text);
}

function sendNotFound(res, dir) {
  const custom = path.join(dir, '404.html');
  if (fs.existsSync(custom)) {
    res.writeHead(404, {
      'Content-Type': MIME['.html'],
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(custom).pipe(res);
    return;
  }
  sendText(
    res,
    404,
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>404</title><body style="font-family:system-ui;padding:3rem"><h1>404</h1><p>Not found.</p></body></html>',
    MIME['.html'],
  );
}

export function startServer({ dir = path.join(ROOT, 'dist'), port = 4173, quiet = false } = {}) {
  const root = path.resolve(dir);
  const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendText(res, 405, 'Method Not Allowed');
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      sendText(res, 400, 'Bad Request');
      return;
    }

    if (pathname.endsWith('/')) pathname += 'index.html';
    pathname = pathname.replace(/^\/+/, '');

    let filePath = path.resolve(path.join(root, pathname));
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      sendText(res, 403, 'Forbidden');
      return;
    }

    try {
      let stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        stat = fs.statSync(filePath);
      }
      if (!stat.isFile()) {
        sendNotFound(res, root);
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Content-Length': stat.size,
        'Cache-Control': 'no-store',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(filePath).pipe(res);
    } catch {
      sendNotFound(res, root);
    }
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, () => {
      const actualPort = server.address().port;
      if (!quiet) {
        console.log(`Serving ${root} at http://localhost:${actualPort}/`);
      }
      resolve({ server, port: actualPort, url: `http://localhost:${actualPort}` });
    });
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const dirIndex = args.indexOf('--dir');
  const portIndex = args.indexOf('--port');
  const dir = dirIndex >= 0 ? path.resolve(args[dirIndex + 1]) : path.join(ROOT, 'dist');
  const port = portIndex >= 0 ? Number(args[portIndex + 1]) : Number(process.env.PORT) || 4173;
  startServer({ dir, port }).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
