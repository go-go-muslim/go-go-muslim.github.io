#!/usr/bin/env node
/* tools/dev-server.js — play while you develop
 *
 *   node tools/dev-server.js        then open http://localhost:8000
 *
 * Serves dist/ and rebuilds automatically when a file in src/, locales/, assets/ or tests/harness/
 * has changed: just save your file and reload the page. Use PORT=xxxx to change the port.
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { build } = require('./build');
const ROOT = path.join(__dirname, '..'), DIST = path.join(ROOT, 'dist');
const PORT = +process.env.PORT || 8000;
const WATCH = ['src', 'locales', 'assets', 'tests/harness'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.css': 'text/css' };

function newest(dir) {
  let m = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    m = Math.max(m, e.isDirectory() ? newest(p) : fs.statSync(p).mtimeMs);
  }
  return m;
}
let built = 0;
function rebuildIfNeeded() {
  const m = Math.max(...WATCH.map(d => newest(path.join(ROOT, d))));
  if (m > built) {
    try { build({ all: true, quiet: true }); built = Date.now(); console.log(new Date().toLocaleTimeString(), 'rebuilt'); }
    catch (e) { console.error('BUILD ERROR:', e.message); return e; }
  }
  return null;
}

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  if (p.endsWith('.html')) { const err = rebuildIfNeeded(); if (err) { res.writeHead(500); return res.end('Build error: ' + err.message); } }
  const f = path.join(DIST, path.normalize(p));
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => {
  rebuildIfNeeded();
  console.log(`Game:  http://localhost:${PORT}/\nTests: http://localhost:${PORT}/test.html   Debug: http://localhost:${PORT}/debug.html`);
});
