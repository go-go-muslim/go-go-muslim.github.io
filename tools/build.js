#!/usr/bin/env node
/* tools/build.js — assembles the game into dist/
 *
 *   node tools/build.js            -> dist/index.html (+ dist/art/)   the game
 *   node tools/build.js --all      -> also dist/test.html and dist/debug.html (for the automated tests)
 *
 * No dependencies: only Node.js (version 18 or newer).
 *
 * How it works: the files listed in src/manifest.json are joined, in that order, inside one
 * function scope  (()=>{ ... })()  and inlined into src/index.html together with src/styles/game.css.
 * locales/<lang>.json files are inlined as  Object.assign(I18N.<lang>, {...}).
 * The result is ONE self-contained HTML file plus the art/ folder.
 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const BOOT = 'ARTP.then(()=>startTitle());';
const BOOTS = {
  test: 'ARTP.then(()=>{});',
  debug: 'ARTP.then(()=>{onTitle=false;document.querySelector("#title").hidden=true;window.__READY=1});',
};

function bundle(mode) {
  const manifest = JSON.parse(read('src/manifest.json'));
  let js = '';
  for (const f of manifest.files) {
    if (f.startsWith('locales/')) {
      const lang = path.basename(f, '.json');
      js += `/* ===== ${f} ===== */\nObject.assign(I18N.${lang},${JSON.stringify(JSON.parse(read(f)))});\n`;
      continue;
    }
    let code = read('src/' + f);
    if (f === 'story/boot.js' && mode !== 'game') {
      if (!code.includes(BOOT)) throw new Error('story/boot.js must contain the line: ' + BOOT);
      code = code.replace(BOOT, BOOTS[mode]);
    }
    js += `/* ===== src/${f} ===== */\n` + code + (code.endsWith('\n') ? '' : '\n');
  }
  if (mode !== 'game') for (const f of manifest[mode]) js += `/* ===== tests/harness/${f} ===== */\n` + read('tests/harness/' + f) + '\n';
  const css = read('src/styles/game.css');
  let html = read('src/index.html');
  if (!html.includes('<!-- build:css -->') || !html.includes('<!-- build:js -->')) throw new Error('src/index.html needs <!-- build:css --> and <!-- build:js -->');
  const pre = mode === 'test' ? '<script>window.__TEST=1</script>' : '';
  if (/<\/script/i.test(js)) throw new Error('A source file contains "</script" — split it, e.g. "<\\/script".');
  html = html.replace('<!-- build:css -->', () => '<style>\n' + css + '</style>')
             .replace('<!-- build:js -->', () => pre + '<script>(()=>{\n' + js + '})();</script>');
  return html;
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}

function build({ all = false, quiet = false } = {}) {
  const out = path.join(ROOT, 'dist');
  fs.mkdirSync(out, { recursive: true });
  const t = Date.now();
  fs.writeFileSync(path.join(out, 'index.html'), bundle('game'));
  if (all) {
    fs.writeFileSync(path.join(out, 'test.html'), bundle('test'));
    fs.writeFileSync(path.join(out, 'debug.html'), bundle('debug'));
  }
  copyDir(path.join(ROOT, 'assets/art'), path.join(out, 'art'));
  fs.writeFileSync(path.join(out, '.nojekyll'), '');
  if (!quiet) console.log(`Built dist/index.html${all ? ', dist/test.html, dist/debug.html' : ''} in ${Date.now() - t} ms`);
}

module.exports = { build };
if (require.main === module) build({ all: process.argv.includes('--all') });
