#!/usr/bin/env node
/* tools/build.js — assembles the game into dist/
 *
 *   node tools/build.js            -> dist/index.html (+ dist/art/)   the game
 *   node tools/build.js --all      -> also dist/test.html and dist/debug.html (for the automated tests)
 *   (always) dist/editor.html: the map editor (tools/map-editor.html with the grids of the painted maps)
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
  buildEditor(out);
  fs.writeFileSync(path.join(out, '.nojekyll'), '');
  if (!quiet) console.log(`Built dist/index.html${all ? ', dist/test.html, dist/debug.html' : ''} in ${Date.now() - t} ms`);
}

/* The map editor (dist/editor.html): the grids of the painted maps, read from their source files, so that the editor
   writes back exactly the lines the game reads. */
const EDITOR_FILES = ['village3', 'quarter3', 'souk3', 'fields3', 'shrine3', 'mosque3', 'home3', 'hill3', 'rooms3', 'dream3', 'forest-cape3'].map(n => `src/world/${n}.js`);
function editorData() {
  const maps = [], sources = {};
  const rowsOf = block => [...block.matchAll(/'([^'\n]*)'/g)].map(m => m[1]);
  const signsOf = txt => { const o = {}; const m = /m\.signs=\{([^}]*)\}/.exec(txt); if (m) for (const s of m[1].matchAll(/'(\d+,\d+)':'((?:[^'\\]|\\.)*)'/g)) o[s[1]] = s[2].replace(/\\'/g, "'"); return o; };
  const warpsOf = txt => [...txt.matchAll(/warp\(m,(\d+),(\d+),'([^']+)'/g)].map(w => ({ x: +w[1], y: +w[2], to: w[3] }));
  for (const f of EDITOR_FILES) {
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    const txt = read(f); sources[f] = txt;
    const grids = [...txt.matchAll(/gridMap\('(\w+)',\[/g)];
    grids.forEach((g, i) => {
      const start = g.index + g[0].length, end = txt.indexOf(']', start), rows = rowsOf(txt.slice(start, end));
      if (!rows.length || rows.some(r => r.length !== rows[0].length)) return;
      const rest = txt.slice(end, i + 1 < grids.length ? grids[i + 1].index : txt.length);
      const key = (/paint:\{img:'(\w+)'/.exec(rest) || [])[1], file = key && (new RegExp(`loadImg\\('${key}','([^']+)'\\)`).exec(txt) || [])[1];
      const name = (/name:(['"])(.*?)\1/.exec(rest) || [])[2] || g[1];
      maps.push({ id: g[1], name, file: f, anchor: `gridMap('${g[1]}',[`, rows, img: file || '', warps: warpsOf(rest), signs: signsOf(rest) });
    });
    for (const c of txt.matchAll(/const (R3_\w+)=\[/g)) {
      const start = c.index + c[0].length, end = txt.indexOf('];', start), rows = rowsOf(txt.slice(start, end));
      const use = new RegExp(`room3\\('(\\w+)',${c[1]},(['"])(.*?)\\2`).exec(txt); if (!use) continue;
      const next = txt.indexOf('{const m=room3(', use.index + 1), rest = txt.slice(use.index, next < 0 ? txt.length : next);
      maps.push({ id: use[1], name: use[3], file: f, anchor: `const ${c[1]}=[`, rows, img: `art/room-${use[1]}.png`, warps: warpsOf(rest), signs: signsOf(rest) });
    }
  }
  /* the furniture layout and the sprite sheets it draws from */
  const FURN_FILE = 'src/world/furniture-layout.js', ft = read(FURN_FILE);
  sources[FURN_FILE] = ft;
  const fi = ft.indexOf('const FURN={'), fj = ft.indexOf('\n};', fi);
  const furn = JSON.parse(ft.slice(fi + 'const FURN='.length, fj + 2));
  const SHEETS = [['r3_', 'Rooms', 'rooms3', 'ROOMS3DATA', 'art/rooms3-furniture.png'], ['h3_', "Hamza's house", 'home3', 'HOME3DATA', 'art/home3-furniture.png'],
    ['hq_', 'Hospital', 'hosp3', 'HOSP3DATA', 'art/hosp3-furniture.png'], ['hl_', 'Hill and signs', 'hill3', 'HILL3DATA', 'art/hill3-objects.png'],
    ['fa_', 'Farm', 'farm', 'FARMDATA', 'art/farm.png'], ['sh_', 'Shrine', 'shrine', 'SHRINEDATA', 'art/shrine-obj.png'],
    ['fo_', 'Forest and cape', 'forest', 'FORESTDATA', 'art/forest-objects.png']];
  const sheets = {};
  for (const [p, name, f, v, img] of SHEETS) {
    const t = read(`src/graphics/${f}-data.js`), m = new RegExp(`const ${v}=(\\{[^\\n]*\\});`).exec(t);
    if (m) sheets[p] = { name, img, data: JSON.parse(m[1]) };
  }
  /* where characters stand: the story's spots (tools/people-snapshot.py) and the editor's changes */
  const PEOPLE_FILE = 'src/world/people-layout.js', pt = read(PEOPLE_FILE);
  sources[PEOPLE_FILE] = pt;
  const pi = pt.indexOf('const PEOPLE={'), pj = pt.indexOf('\n};', pi);
  const people = JSON.parse(pt.slice(pi + 'const PEOPLE='.length, pj + 2));
  const snapPath = path.join(ROOT, 'tools/people-snapshot.json');
  const snap = fs.existsSync(snapPath) ? JSON.parse(fs.readFileSync(snapPath, 'utf8')) : { spots: [], pics: [] };
  return { maps, sources, furn, furnFile: FURN_FILE, sheets, people, peopleFile: PEOPLE_FILE, snap };
}
function buildEditor(out) {
  const html = read('tools/map-editor.html').replace('/*EDITOR_DATA*/null', () => JSON.stringify(editorData()).replace(/<\//g, '<\\/'));
  fs.writeFileSync(path.join(out, 'editor.html'), html);
}

module.exports = { build, editorData };
if (require.main === module) build({ all: process.argv.includes('--all') });
