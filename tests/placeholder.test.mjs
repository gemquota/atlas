import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

test('root redirects relatively to ./docs/ with a fallback link', () => {
  const html = read('index.html');
  assert.match(html, /http-equiv="refresh" content="0;url=\.\/docs\/"/);
  assert.match(html, /href="\.\/docs\/"/);
});

test('docs page is an honest placeholder, not a fake app', () => {
  const html = read('docs/index.html');
  assert.match(html, /Placeholder deployment — space source export pending/);
  assert.match(html, /not the Atlas application/);
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1"/);
  assert.doesNotMatch(html, /<script/);
});

test('README states placeholder status and the source-recovery gate', () => {
  const md = read('README.md');
  assert.match(md, /placeholder — not a functional application/);
  assert.match(md, /Source-recovery gate/);
  assert.match(md, /Do not silently substitute/);
});

test('no invented application source has been added', () => {
  for (const p of ['src', 'assets', 'package.json']) {
    assert.equal(existsSync(join(root, p)), false, p + ' must not exist before source recovery');
  }
});

test('placeholder UX: landmark, single h1, next steps, no fake controls (card 26)', () => {
  const html = read('docs/index.html');
  assert.match(html, /<main>/);
  assert.equal((html.match(/<h1>/g) || []).length, 1);
  assert.match(html, /What happens next/);
  assert.match(html, /nothing here to create, edit, or navigate yet/);
  assert.doesNotMatch(html, /<button|<input|<form/);
  assert.match(html, /name="description"[^>]*no location or navigation functionality/);
  assert.match(html, /overflow-wrap:break-word/);
});
