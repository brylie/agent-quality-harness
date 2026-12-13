#!/usr/bin/env node
// Copies site pages into the agent skills that use them.
//
// A page lists the skills that need it in its frontmatter (`skills: [assess]`).
// This script writes each such page to `skills/<skill>/references/`, so a
// skill works without network access and stays pinned to one version of the
// docs. The site is the only place to edit; the copies are generated.
//
// Usage:
//   node scripts/bundle-skills.mjs          write the references
//   node scripts/bundle-skills.mjs --check  fail if they are out of date
//
// Uses only the Node standard library, so it runs before `npm install`.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// AQH_ROOT lets the tests run the script on a small example repository.
const root = process.env.AQH_ROOT ?? fileURLToPath(new URL('..', import.meta.url));
const docsDir = join(root, 'site', 'src', 'content', 'docs');
const skillsDir = join(root, 'skills');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

// The published site address, from `homepage` in package.json. The site
// build reads the same field, so they cannot disagree.
const SITE = (pkg.homepage ?? '').replace(/\/$/, '');
if (!SITE) {
  console.error('error: set "homepage" in package.json to the published site address.');
  process.exit(1);
}

// Every bundled page costs context when an agent reads it. The budget keeps
// each skill's references small enough to read in full.
const BUDGET_BYTES = 80_000;

const check = process.argv.includes('--check');
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

// A small frontmatter reader: `key: value` lines and inline lists
// (`skills: [a, b]`). Nested keys are skipped. The site build validates the
// full schema; this only needs title, description and skills.
function parse(file) {
  const text = readFileSync(file, 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    const list = raw.match(/^\[(.*)\]$/);
    data[key] = list
      ? list[1].split(',').map((s) => s.trim()).filter(Boolean)
      : raw.replace(/^['"]|['"]$/g, '');
  }
  if (/^skills:\s*$/m.test(match[1])) {
    errors.push(`${rel(file)}: write skills as an inline list, for example "skills: [assess]".`);
  }
  return { data, body: match[2] };
}

const rel = (p) => relative(root, p).split(sep).join('/');

// "concepts/principles.md" -> slug "concepts/principles", file "concepts-principles.md"
const slugOf = (file) => rel(file).replace(/^site\/src\/content\/docs\//, '').replace(/\.mdx?$/, '');
const bundledName = (slug) => `${slug.replace(/\//g, '-')}.md`;

const pages = walk(docsDir)
  .filter((f) => /\.mdx?$/.test(f))
  .map((file) => ({ file, slug: slugOf(file), ...parse(file) }));
const known = new Set(pages.map((p) => p.slug));

const skills = readdirSync(skillsDir).filter((d) => existsSync(join(skillsDir, d, 'SKILL.md')));

for (const page of pages) {
  for (const skill of page.data.skills ?? []) {
    if (!skills.includes(skill)) errors.push(`${rel(page.file)}: no skill named "${skill}" in skills/.`);
    if (page.file.endsWith('.mdx')) {
      errors.push(`${rel(page.file)}: pages bundled into skills must be .md, because MDX components are noise to an agent.`);
    }
  }
}

// Links are written from the site root, such as `/concepts/principles/`. A
// link to a page bundled in the same skill becomes a local file link; any
// other becomes a full URL, so an agent never follows a dead relative link.
function rewriteLinks(body, page, bundled) {
  return body.replace(/\]\((\/(?!\/)[^)\s#]*)(#[^)\s]*)?\)/g, (all, path, hash = '') => {
    const slug = path.slice(1).replace(/\/$/, '') || 'index';
    if (!known.has(slug)) {
      errors.push(`${rel(page.file)}: link to "${path}" matches no page.`);
      return all;
    }
    return bundled.has(slug) ? `](${bundledName(slug)}${hash})` : `](${SITE}${path}${hash})`;
  });
}

let stale = false;
for (const skill of skills) {
  const mine = pages.filter((p) => (p.data.skills ?? []).includes(skill));
  const bundled = new Set(mine.map((p) => p.slug));
  const outDir = join(skillsDir, skill, 'references');
  const expected = new Map();
  let total = 0;

  for (const page of mine) {
    const header =
      `<!-- Generated from ${rel(page.file)} at v${pkg.version} by scripts/bundle-skills.mjs.\n` +
      `     Edit the site page, not this file. Latest: ${SITE}/${page.slug}/ -->\n\n`;
    const intro = page.data.description ? `${page.data.description}\n\n` : '';
    const content = `${header}# ${page.data.title}\n\n${intro}${rewriteLinks(page.body.trim(), page, bundled)}\n`;
    expected.set(bundledName(page.slug), content);
    total += Buffer.byteLength(content);
  }

  if (total > BUDGET_BYTES) {
    errors.push(`skills/${skill}: references are ${total} bytes, over the budget of ${BUDGET_BYTES}. Bundle fewer pages or shorten them.`);
  }

  const present = existsSync(outDir) ? readdirSync(outDir) : [];
  for (const [name, content] of expected) {
    const path = join(outDir, name);
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) stale = true;
  }
  for (const name of present) if (!expected.has(name)) stale = true;

  if (!check) {
    rmSync(outDir, { recursive: true, force: true });
    mkdirSync(outDir, { recursive: true });
    for (const [name, content] of expected) writeFileSync(join(outDir, name), content);
    console.log(`skills/${skill}: ${expected.size} pages, ${total} bytes`);
  }
}

if (check && stale) {
  errors.push('Skill references are out of date. Run "npm run bundle" and commit the result.');
}
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  process.exit(1);
}
if (check) console.log('Skill references are up to date.');
