// Tests for bundle-skills.mjs, run on small example repositories.
// Run with `npm test`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('bundle-skills.mjs', import.meta.url));

function repo(files) {
  const dir = mkdtempSync(join(tmpdir(), 'aqh-'));
  const all = {
    'package.json': '{"version": "1.2.3"}',
    'skills/demo/SKILL.md': '---\nname: demo\n---\n',
    ...files,
  };
  for (const [path, content] of Object.entries(all)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
}

const run = (dir, ...args) =>
  spawnSync(process.execPath, [script, ...args], { env: { ...process.env, AQH_ROOT: dir }, encoding: 'utf8' });

const page = (title, skills, body) =>
  `---\ntitle: ${title}\ndescription: About ${title}.\n${skills ? `skills: [${skills}]\n` : ''}---\n\n${body}\n`;

test('bundles tagged pages and leaves others out', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', 'demo', 'Hello.'),
    'site/src/content/docs/a/two.md': page('Two', '', 'Not bundled.'),
  });
  assert.equal(run(dir).status, 0);
  const out = readFileSync(join(dir, 'skills/demo/references/a-one.md'), 'utf8');
  assert.match(out, /Generated from site\/src\/content\/docs\/a\/one.md at v1.2.3/);
  assert.match(out, /# One\n\nAbout One.\n\nHello./);
  assert.ok(!existsSync(join(dir, 'skills/demo/references/a-two.md')));
});

test('rewrites links to bundled pages as local and others as full URLs', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', 'demo', 'See [two](/agent-quality-harness/a/two/) and [three](/agent-quality-harness/b/three/#part).'),
    'site/src/content/docs/a/two.md': page('Two', 'demo', 'Two.'),
    'site/src/content/docs/b/three.md': page('Three', '', 'Three.'),
  });
  assert.equal(run(dir).status, 0);
  const out = readFileSync(join(dir, 'skills/demo/references/a-one.md'), 'utf8');
  assert.match(out, /\[two\]\(a-two\.md\)/);
  assert.match(out, /\[three\]\(https:\/\/brylie\.github\.io\/agent-quality-harness\/b\/three\/#part\)/);
});

test('fails on a link to a page that does not exist', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', '[x](/agent-quality-harness/nope/)') });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /matches no page/);
});

test('fails on an unknown skill name', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'other', 'x') });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no skill named "other"/);
});

test('fails when a bundled page is MDX', () => {
  const dir = repo({ 'site/src/content/docs/a/one.mdx': page('One', 'demo', 'x') });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /must be \.md/);
});

test('--check passes when current and fails after a page changes', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', 'v1') });
  assert.equal(run(dir).status, 0);
  assert.equal(run(dir, '--check').status, 0);
  writeFileSync(join(dir, 'site/src/content/docs/a/one.md'), page('One', 'demo', 'v2'));
  const r = run(dir, '--check');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /out of date/);
});

test('--check fails when a stale extra file is left behind', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', 'v1') });
  assert.equal(run(dir).status, 0);
  writeFileSync(join(dir, 'skills/demo/references/old.md'), 'old');
  assert.equal(run(dir, '--check').status, 1);
});

test('fails when references exceed the size budget', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', 'x'.repeat(90_000)) });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /over the budget/);
});
