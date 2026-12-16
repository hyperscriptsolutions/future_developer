const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const REDIRECTS = {
  '/about-us-2': '/about/',
  '/about-us-2/': '/about/',
  '/our-vision': '/about/vision/',
  '/our-vision/': '/about/vision/',
  '/our-mission': '/about/mission/',
  '/our-mission/': '/about/mission/',
  '/directors-message': '/about/directors-message/',
  '/directors-message/': '/about/directors-message/',
  '/principal-message': '/about/principal-message/',
  '/principal-message/': '/about/principal-message/',
  '/admission-form': '/admission/',
  '/admission-form/': '/admission/',
  '/registration-for-super-30': '/super-30/',
  '/registration-for-super-30/': '/super-30/',
  '/contact-us': '/contact/',
  '/contact-us/': '/contact/',
  '/rtse-result-ceremony-2019': '/gallery/rtse-result-ceremony-2019/',
  '/rtse-result-ceremony-2019/': '/gallery/rtse-result-ceremony-2019/',
  '/competitive-exams': '/courses/',
  '/competitive-exams/': '/courses/',
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const safePath = path.normalize(clean).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.join(DIST_DIR, safePath);

  if (!candidate.startsWith(DIST_DIR)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  const indexHtml = path.join(candidate, 'index.html');
  if (fs.existsSync(indexHtml) && fs.statSync(indexHtml).isFile()) {
    return indexHtml;
  }

  const htmlFile = `${candidate}.html`;
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) {
    return htmlFile;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || '/';
  const pathname = rawUrl.split('?')[0];

  if (Object.prototype.hasOwnProperty.call(REDIRECTS, pathname)) {
    res.writeHead(301, { Location: REDIRECTS[pathname] });
    res.end();
    return;
  }

  const filePath = resolveFile(pathname);
  const notFoundPath = path.join(DIST_DIR, '404.html');

  if (!filePath) {
    if (fs.existsSync(notFoundPath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const isImmutable = /^\/(_astro|images|fonts)\//.test(pathname);

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });

  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Future Developer static server listening at http://${HOST}:${PORT}`);
});
