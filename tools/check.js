#!/usr/bin/env node
/* tools/check.js — quick checks before you commit
 *
 *   node tools/check.js
 *
 *  - every file in src/manifest.json exists, and every .js file in src/ is listed in it
 *  - every source file parses on its own (syntax errors are reported with the file name)
 *  - locales/*.json are valid JSON; lists English keys that have French but no Arabic (and the reverse)
 *  - the build succeeds
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let problems = 0;
const bad = m => { problems++; console.log('✗ ' + m); };

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/manifest.json'), 'utf8'));
const listed = new Set(manifest.files.filter(f => !f.startsWith('locales/')));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(path.join(ROOT, 'src')).filter(f => f.endsWith('.js'))) {
  const rel = path.relative(path.join(ROOT, 'src'), f).split(path.sep).join('/');
  if (!listed.has(rel)) bad(`src/${rel} is not listed in src/manifest.json (it would not be in the game)`);
}
for (const f of manifest.files) {
  const p = f.startsWith('locales/') ? path.join(ROOT, f) : path.join(ROOT, 'src', f);
  if (!fs.existsSync(p)) { bad(`missing file: ${f}`); continue; }
  if (f.endsWith('.js')) {
    try { new vm.Script('(()=>{' + fs.readFileSync(p, 'utf8') + '\n})', { filename: 'src/' + f }); }
    catch (e) { bad(`syntax error in src/${f}: ${e.message}`); }
  }
}
const loc = {};
for (const l of ['fr', 'ar']) {
  try { loc[l] = JSON.parse(fs.readFileSync(path.join(ROOT, 'locales', l + '.json'), 'utf8')); }
  catch (e) { bad(`locales/${l}.json is not valid JSON: ${e.message}`); }
}
if (loc.fr && loc.ar) {
  const onlyFr = Object.keys(loc.fr).filter(k => !(k in loc.ar)), onlyAr = Object.keys(loc.ar).filter(k => !(k in loc.fr));
  console.log(`locales: ${Object.keys(loc.fr).length} French, ${Object.keys(loc.ar).length} Arabic entries`);
  if (onlyFr.length) console.log(`  (info) ${onlyFr.length} entries have French but no Arabic — the Arabic game shows English for them, e.g.: ${JSON.stringify(onlyFr[0]).slice(0, 90)}`);
  if (onlyAr.length) console.log(`  (info) ${onlyAr.length} entries have Arabic but no French`);
}
try { require('./build').build({ all: true, quiet: true }); console.log('build: OK'); }
catch (e) { bad('build failed: ' + e.message); }
console.log(problems ? `\n${problems} problem(s).` : 'All checks passed.');
process.exit(problems ? 1 : 0);
