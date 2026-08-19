// inline.cjs — one-command generator for a self-contained, double-click-ready
// index.html.
//
// It compiles every `type="text/babel" src="..."` script listed in
// index.template.html into plain JavaScript (using the same Babel Standalone
// bundle that runs in the browser) and writes the result into index.html as
// inline <script> tags. Because nothing is loaded via XHR and routes use the
// hash, the page opens by double-clicking (file://) with no server and no npm.
//
// Workflow:  edit .jsx files  ->  run `node inline.cjs` (or double-click
// Update.bat)  ->  refresh the browser.
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TEMPLATE = path.join(ROOT, 'index.template.html');
const OUTPUT = path.join(ROOT, 'index.html');

// Babel Standalone is a UMD bundle. package.json sets "type":"module", so
// require('./vendor/babel.min.js') loads it as ESM where `exports`/`module`
// don't exist and the bundle falls through to the browser branch. Evaluate it
// with a CommonJS shim instead to capture the exported API.
function loadBabel() {
  const code = fs.readFileSync(path.join(ROOT, 'vendor', 'babel.min.js'), 'utf8');
  const mod = { exports: {} };
  const fn = new Function('exports', 'module', 'require', '__filename', '__dirname', code);
  fn(mod.exports, mod, require, TEMPLATE, ROOT);
  const api = mod.exports;
  if (typeof api.transform !== 'function') {
    throw new Error('vendor/babel.min.js did not expose Babel.transform');
  }
  return api;
}

function main() {
  // First run: capture the editable template before index.html is overwritten.
  if (!fs.existsSync(TEMPLATE)) {
    if (!fs.existsSync(OUTPUT)) {
      console.error('index.html not found - nothing to build.');
      process.exit(1);
    }
    const original = fs.readFileSync(OUTPUT, 'utf8');
    if (!/type="text\/babel"/.test(original)) {
      console.error('index.html has no text/babel scripts; expected a template index.html.');
      process.exit(1);
    }
    fs.writeFileSync(TEMPLATE, original);
    console.log('Created index.template.html (edit this; index.html is generated).');
  }

  const babel = loadBabel();
  let html = fs.readFileSync(TEMPLATE, 'utf8');
  const scriptRe = /<script\b[^>]*type="text\/babel"[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g;

  let matched = 0;
  const errors = [];
  html = html.replace(scriptRe, (full, src) => {
    matched++;
    const file = path.resolve(ROOT, src);
    if (!fs.existsSync(file)) {
      errors.push('MISSING SOURCE: ' + src);
      return '';
    }
    const code = fs.readFileSync(file, 'utf8');
    let out;
    try {
      // Mirror exactly what Babel Standalone does for type="text/babel" scripts
      // in the browser: classic React JSX runtime (no ESM imports) + env.
      out = babel.transform(code, {
        presets: [['react', { runtime: 'classic' }], ['env', { targets: 'defaults' }]],
        filename: src,
      }).code;
    } catch (e) {
      errors.push('COMPILE ERROR: ' + src + '\n' + e.message);
      return '';
    }
    return '<script data-source="' + src + '">\n' + out + '\n</script>';
  });

  if (matched === 0) {
    console.error('No type="text/babel" scripts found in ' + TEMPLATE);
    process.exit(1);
  }
  if (errors.length) {
    console.error('Build failed:\n' + errors.join('\n\n'));
    process.exit(1);
  }

  // Babel Standalone is only needed by the template's in-browser mode; the
  // generated page is already compiled, so skip loading the ~2.4 MB bundle.
  html = html.replace(/<script\s+src="\.\/vendor\/babel\.min\.js"[\s\S]*?<\/script>/i, '');

  fs.writeFileSync(OUTPUT, html);
  console.log('OK - compiled ' + matched + ' script(s) into index.html');
}

main();
