// The concept pages are listed by hand in site/astro.config.mjs, in themed
// groups. A page missing from those lists builds but never shows in the
// sidebar, so readers cannot find it. This test fails when that happens.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const config = readFileSync(new URL('site/astro.config.mjs', root), 'utf8');
const pages = readdirSync(new URL('site/src/content/docs/concepts/', root))
  .filter((name) => /\.mdx?$/.test(name))
  .map((name) => `concepts/${name.replace(/\.mdx?$/, '')}`);

test('every concept page is in the sidebar', () => {
  const missing = pages.filter((slug) => !config.includes(`'${slug}'`));
  assert.deepEqual(missing, [], `Add these pages to a sidebar group in site/astro.config.mjs: ${missing.join(', ')}`);
});

test('the sidebar lists no concept page that does not exist', () => {
  const listed = [...config.matchAll(/'(concepts\/[a-z0-9-]+)'/g)].map((m) => m[1]);
  const unknown = listed.filter((slug) => !pages.includes(slug));
  assert.deepEqual(unknown, [], `These sidebar entries have no page: ${unknown.join(', ')}`);
});
