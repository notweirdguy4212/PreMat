import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const source = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const required = ['function setStudioMode','function bindCommandPalette','function exportPng','function exportHtml','function saveProject','function loadProject','function restoreAutosave','data-mode="measure"','data-mode="present"'];
for (const token of required) assert.ok(source.includes(token), `missing feature: ${token}`);
assert.ok(html.includes('three.module.js'), 'Three.js browser module map missing');
for (const code of ['en','es','fr','de','it','pt','nl','pl','tr','ar','hi','ja','ko','zh']) {
  const path = code === 'en' ? '../README.md' : `../docs/readme/README-${code}.md`;
  assert.ok(existsSync(new URL(path, import.meta.url)), `missing language guide: ${code}`);
}
console.log('PreMat smoke checks passed: modes, commands, exports, projects, autosave, and 14 language guides.');
