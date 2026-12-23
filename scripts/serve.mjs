import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const DIST = path.join(process.cwd(), 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg']);
const cache = new Map();

const getCompressed = (filePath, ext, ae) => {
  const mtime = fs.statSync(filePath).mtimeMs;
  const encoding = COMPRESSIBLE.has(ext)
    ? ae.includes('br')
      ? 'br'
      : ae.includes('gzip')
        ? 'gzip'
        : 'raw'
    : 'raw';
  const key = `${filePath}|${mtime}|${encoding}`;
  const hit = cache.get(key);
  if (hit) return { encoding, body: hit };

  const raw = fs.readFileSync(filePath);
  let body = raw;
  if (encoding === 'br') {
    body = zlib.brotliCompressSync(raw, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
    });
  } else if (encoding === 'gzip') {
    body = zlib.gzipSync(raw, { level: 6 });
  }
  cache.set(key, body);
  return { encoding, body };
};

const server = http.createServer((req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST, decodeURIComponent(reqUrl));

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const notFound = path.join(DIST, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Vary': 'Accept-Encoding',
  };

  if (
    reqUrl.startsWith('/_astro/') ||
    reqUrl.startsWith('/fonts/') ||
    reqUrl.startsWith('/brand/') ||
    reqUrl.startsWith('/media/')
  ) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    headers['Cache-Control'] = 'no-cache';
  }

  const ae = req.headers['accept-encoding'] || '';
  if ((ext === '.mp4' || ext === '.webm') && req.headers.range) {
    const stat = fs.statSync(filePath);
    const total = stat.size;
    const m = /bytes=(\d+)-(\d*)/.exec(req.headers.range);
    const start = m ? Number(m[1]) : 0;
    const end = m && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
    res.writeHead(206, {
      ...headers,
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': end - start + 1,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }
  const { encoding, body } = getCompressed(filePath, ext, ae);
  if (encoding !== 'raw') {
    headers['Content-Encoding'] = encoding;
  }
  res.writeHead(200, headers);
  res.end(body);
});

server.listen(PORT, HOST, () => {
  console.log(`Trellis Marketing production server running at http://localhost:${PORT}/`);
});
