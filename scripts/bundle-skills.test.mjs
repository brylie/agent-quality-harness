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
    'package.json': '{"version": "1.2.3", "homepage": "https://example.org/docs"}',
    'skills/demo/SKILL.md': '---\nname: demo\ndescription: A demo skill.\n---\n',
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
    'site/src/content/docs/a/one.md': page('One', 'demo', 'See [two](/a/two/) and [three](/b/three/#part).'),
    'site/src/content/docs/a/two.md': page('Two', 'demo', 'Two.'),
    'site/src/content/docs/b/three.md': page('Three', '', 'Three.'),
  });
  assert.equal(run(dir).status, 0);
  const out = readFileSync(join(dir, 'skills/demo/references/a-one.md'), 'utf8');
  assert.match(out, /\[two\]\(a-two\.md\)/);
  assert.match(out, /\[three\]\(https:\/\/example\.org\/docs\/b\/three\/#part\)/);
});

test('fails on a link to a page that does not exist', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', '[x](/nope/)') });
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
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', 'demo', 'x'.repeat(150_000)) });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /over the budget/);
});

const svg = (attrs, inner = '<rect fill="var(--sl-color-accent)"/>') => `<svg viewBox="0 0 10 10" ${attrs}>${inner}</svg>`;

test('a bundled diagram becomes its text alternative', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', 'demo', `Before.\n\n${svg('role="img" aria-label="Review stops scaling at stage three."')}\n\nAfter.`),
  });
  assert.equal(run(dir).status, 0);
  const out = readFileSync(join(dir, 'skills/demo/references/a-one.md'), 'utf8');
  assert.match(out, /\*Diagram: Review stops scaling at stage three\.\*/);
  assert.doesNotMatch(out, /<svg|<rect/);
});

test('fails on a diagram without a text alternative, bundled or not', () => {
  const dir = repo({ 'site/src/content/docs/a/one.md': page('One', '', svg('role="img"')) });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /needs role="img" and an aria-label/);
});

test('fails on a diagram with a fixed colour', () => {
  for (const colour of ['#ff0000', '#fff', 'rgb(0, 0, 0)']) {
    const dir = repo({
      'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', `<rect fill="${colour}"/>`)),
    });
    const r = run(dir);
    assert.equal(r.status, 1, colour);
    assert.match(r.stderr, /fixed colour/);
  }
});

test('allows url(#marker) references inside a diagram', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<path marker-end="url(#aqh-arrow)"/>')),
  });
  assert.equal(run(dir).status, 0);
});

test('a marker id made of hex letters is not a colour', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<path marker-end="url(#abc-arrow)"/>')),
  });
  assert.equal(run(dir).status, 0);
});

test('fails when a skill name does not match its folder', () => {
  const dir = repo({ 'skills/demo/SKILL.md': '---\nname: other\ndescription: x\n---\n' });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /name must be "demo"/);
});

test('fails when a repository-internal skill is not marked internal', () => {
  const dir = repo({ '.claude/skills/helper/SKILL.md': '---\nname: helper\ndescription: x\n---\n' });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /internal: true/);
});

test('accepts a repository-internal skill marked internal', () => {
  const dir = repo({ '.claude/skills/helper/SKILL.md': '---\nname: helper\ndescription: x\nmetadata:\n  internal: true\n---\n' });
  assert.equal(run(dir).status, 0);
});

test('fails on a named fixed colour', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect fill="red"/>')),
  });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /fixed colour \("red"\)/);
});

test('a marker id that looks like a hex colour is not a colour, but the same value as a fill is', () => {
  const ok = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<path marker-end="url(#beef)"/>')),
  });
  assert.equal(run(ok).status, 0);
  const bad = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect fill="#beef"/>')),
  });
  assert.equal(run(bad).status, 1);
});

test('allows theme variables and neutral keywords in colour attributes', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect fill="none" stroke="var(--sl-color-gray-4)"/><text fill="currentColor">x</text>')),
  });
  assert.equal(run(dir).status, 0);
});

test('fails when two pages would bundle under the same name', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', 'demo', 'x'),
    'site/src/content/docs/a-one.md': page('Other', 'demo', 'y'),
  });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /both bundle as "a-one.md" in demo/);
});

test('pages that produce no file, or go to different skills, do not collide', () => {
  const untagged = repo({
    'site/src/content/docs/a/one.md': page('One', '', 'x'),
    'site/src/content/docs/a-one.md': page('Other', 'demo', 'y'),
  });
  assert.equal(run(untagged).status, 0);
  const separate = repo({
    'skills/other/SKILL.md': '---\nname: other\ndescription: Another skill.\n---\n',
    'site/src/content/docs/a/one.md': page('One', 'other', 'x'),
    'site/src/content/docs/a-one.md': page('Other', 'demo', 'y'),
  });
  assert.equal(run(separate).status, 0);
});

test('label text and fragment references are not colours, but CSS colour declarations are', () => {
  const ok = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<g aria-label="color: red"><g aria-label=\'fill="red"\'/><use href="#beef"/><text fill="currentColor">color: red, #fff</text></g>')),
  });
  assert.equal(run(ok).status, 0);
  const bad = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect style="stroke: rgb(0,0,0)"/>')),
  });
  const r = run(bad);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /fixed colour \("rgb\(0,0,0\)"\)/);
});

test('checks tspan colours inside text, and reads past !important', () => {
  const tspan = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<text><tspan fill="#fff">Label</tspan></text>')),
  });
  assert.equal(run(tspan).status, 1);
  const important = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect style="fill: var(--sl-color-accent) !important"/>')),
  });
  assert.equal(run(important).status, 0);
  const fixedImportant = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<rect style="fill: red !important"/>')),
  });
  const r = run(fixedImportant);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /fixed colour \("red"\)/);
});

test('fails on a fixed colour in a style element', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', svg('role="img" aria-label="x"', '<style>.a { fill: #123456 }</style><rect class="a"/>')),
  });
  const r = run(dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /fixed colour \("#123456"\)/);
});

test('accepts footnotes that are used, defined and linked, and ignores footnote syntax in code', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', 'demo', 'A claim.[^src]\n\n`[^example]` and\n\n```\n[^block]\n```\n\n[^src]: Someone, [Title](https://example.org/t).'),
  });
  assert.equal(run(dir).status, 0);
  const out = readFileSync(join(dir, 'skills/demo/references/a-one.md'), 'utf8');
  assert.match(out, /\[\^src\]: Someone, \[Title\]\(https:\/\/example\.org\/t\)/);
});

test('fails on a footnote without a definition, an unused one, or one without a link', () => {
  const missing = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'A claim.[^gone]') }));
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /\[\^gone\] has no definition/);
  const unused = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'Text.\n\n[^spare]: X, [Y](https://example.org).') }));
  assert.equal(unused.status, 1);
  assert.match(unused.stderr, /\[\^spare\] is defined but never used/);
  const unlinked = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'A claim.[^book]\n\n[^book]: Someone, A Book.') }));
  assert.equal(unlinked.status, 1);
  assert.match(unlinked.stderr, /\[\^book\] needs a link/);
});

test('reads footnote definitions over several lines, and ignores tilde-fenced code', () => {
  const dir = repo({
    'site/src/content/docs/a/one.md': page('One', '', 'A claim.[^src]\n\n~~~\n[^example]\n~~~\n\n[^src]: Someone,\n    [Title](https://example.org/t).'),
  });
  const r = run(dir);
  assert.equal(r.status, 0, r.stderr);
});

test('a fence closes only with its own character, so prose after a mixed line is still checked', () => {
  const body = ['~~~', 'code', '~~~```', 'still code', '~~~', 'Prose [^missing]', '~~~', 'more code', '~~~'].join('\n');
  const r = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', body) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\[\^missing\] has no definition/);
});

test('fences are read in document order, so a backtick line inside a tilde fence does not hide prose', () => {
  const body = ['~~~', '```', '~~~', 'Prose [^missing]', '```'].join('\n');
  const r = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', body) }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\[\^missing\] has no definition/);
});

test('code spans with several backticks hide footnote syntax, but prose is still checked', () => {
  const ok = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'Example: ``[^example]`` and `one` and ``two\n[^also]``.') }));
  assert.equal(ok.status, 0, ok.stderr);
  const bad = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'Example: ``code`` then [^missing].') }));
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /\[\^missing\] has no definition/);
});

test('a reference followed by a colon in a sentence is still a reference', () => {
  const r = run(repo({ 'site/src/content/docs/a/one.md': page('One', '', 'This is mistake-proofing[^src]: the wrong action is not possible.\n\n[^src]: Someone, [Title](https://example.org).') }));
  assert.equal(r.status, 0, r.stderr);
});
