#!/usr/bin/env node
// Copies site pages into the agent skills that use them.
//
// A page lists the skills that need it in its frontmatter (`skills: [assess-quality-harness]`).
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
// each skill's references small enough to read in full. Raised from 80 KB, then 100 KB and 120 KB,
// while the docs grow; prose checks (sentence length, reading time) will
// bring pages back down.
const BUDGET_BYTES = 140_000;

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
    errors.push(`${rel(file)}: write skills as an inline list, for example "skills: [assess-quality-harness]".`);
  }
  return { data, body: match[2] };
}

const rel = (p) => relative(root, p).split(sep).join('/');

// "concepts/principles.md" -> slug "concepts/principles", file "concepts-principles.md"
const slugOf = (file) => rel(file).replace(/^site\/src\/content\/docs\//, '').replace(/\.mdx?$/, '');
const bundledName = (slug) => `${slug.replace(/\//g, '-')}.md`;

const pages = (existsSync(docsDir) ? walk(docsDir) : [])
  .filter((f) => /\.mdx?$/.test(f))
  .map((file) => ({ file, slug: slugOf(file), ...parse(file) }));
const known = new Set(pages.map((p) => p.slug));

// Two pages in the same skill must not share an output name: "a/one.md" and
// "a-one.md" would both become "a-one.md", and one would silently replace
// the other. Untagged pages produce no file, and each skill has its own folder.
const outputNames = new Map();
for (const page of pages) {
  for (const skill of page.data.skills ?? []) {
    const name = bundledName(page.slug);
    const key = `${skill}/${name}`;
    if (outputNames.has(key)) {
      errors.push(`${rel(page.file)} and ${rel(outputNames.get(key))} both bundle as "${name}" in ${skill}. Rename one of them.`);
    }
    outputNames.set(key, page.file);
  }
}

const skills = readdirSync(skillsDir).filter((d) => existsSync(join(skillsDir, d, 'SKILL.md')));

// Skills install with the skills CLI (skills.sh). It needs `name` and
// `description`; the name is the folder users get, so it must match the
// folder and be lowercase words joined by hyphens.
for (const skill of skills) {
  const { data } = parse(join(skillsDir, skill, 'SKILL.md'));
  if (data.name !== skill) errors.push(`skills/${skill}/SKILL.md: name must be "${skill}", the folder name.`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill)) errors.push(`skills/${skill}: use lowercase words joined by hyphens.`);
  if (!data.description) errors.push(`skills/${skill}/SKILL.md: add a description; agents use it to decide when to load the skill.`);
}

// The CLI also finds skills in .claude/skills. Those are for working on
// this repository, so each must be marked internal to stay hidden from users.
const internalDir = join(root, '.claude', 'skills');
for (const skill of existsSync(internalDir) ? readdirSync(internalDir) : []) {
  const file = join(internalDir, skill, 'SKILL.md');
  if (existsSync(file) && !/^metadata:\n(?:[ \t]+.*\n)*?[ \t]+internal:\s*true\b/m.test(readFileSync(file, 'utf8'))) {
    errors.push(`.claude/skills/${skill}/SKILL.md: add "metadata:" with "internal: true", so the skills CLI does not offer it to users.`);
  }
}

// Diagrams are inline SVG (see /contributing/diagrams/). Every one needs a
// text alternative, because screen readers and the skill copies use only
// that. Colours must be theme variables, so a diagram works in dark and
// light mode; a fixed colour vanishes against one of the two backgrounds.
const svgPattern = /<svg\b[^>]*>[\s\S]*?<\/svg>/g;
const labelOf = (svg) => svg.match(/^<svg\b[^>]*\baria-label="([^"]+)"/)?.[1];
for (const page of pages) {
  for (const svg of page.body.match(svgPattern) ?? []) {
    const open = svg.match(/^<svg\b[^>]*>/)[0];
    if (!/\brole="img"/.test(open) || !labelOf(svg)) {
      errors.push(`${rel(page.file)}: a diagram needs role="img" and an aria-label that states its point.`);
    }
    // Check only colour values: colour attributes and CSS declarations.
    // Label text ("color: red"), other attributes (aria-label) and fragment
    // references (href="#beef") set no colour. So the check reads each tag's
    // attributes one by one, including tags inside <text>, such as <tspan>,
    // and reads CSS only from style attributes and <style> elements.
    const colourAttr = /^(fill|stroke|stop-color|flood-color|lighting-color|color)$/;
    const cssColour = /(?<![\w-])(?:fill|stroke|stop-color|flood-color|lighting-color|color|background(?:-color)?)\s*:\s*([^;}]+)/g;
    const tag = /<[a-zA-Z][\w:-]*((?:\s+[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*\/?>/g;
    const attr = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    const values = [];
    const css = [...svg.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
    for (const [, attrs] of svg.matchAll(tag)) {
      for (const [, name, dq, sq, bare] of attrs.matchAll(attr)) {
        const value = dq ?? sq ?? bare ?? '';
        if (colourAttr.test(name)) values.push(value);
        if (name === 'style') css.push(value);
      }
    }
    for (const block of css) for (const m of block.matchAll(cssColour)) values.push(m[1]);
    // Only theme variables, references and the neutral keywords are allowed.
    const allowed = /^(none|currentColor|transparent|inherit|url\(#[^)]*\)|var\(--[\w-]+\))$/;
    // CSS allows !important after a value; it does not change the colour.
    const bad = values.map((v) => v.replace(/\s*!important\s*$/i, '').trim()).find((value) => !allowed.test(value));
    if (bad) {
      errors.push(`${rel(page.file)}: a diagram uses a fixed colour ("${bad}"). Use theme variables such as var(--sl-color-accent), so it works in dark and light mode.`);
    }
  }
}

// Removes fenced code and inline code, so example syntax is not read as
// content. Fences are read line by line, in document order (CommonMark): a
// fence closes only with its own character, at least as long, and nothing
// else on the line. Text inside a fence, including other fence markers, is
// code.
function withoutCode(body) {
  const kept = [];
  let open = null;
  for (const line of body.split('\n')) {
    const fence = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (open) {
      if (fence && fence[1][0] === open[0] && fence[1].length >= open.length && fence[2].trim() === '') open = null;
      continue;
    }
    if (fence && !(fence[1][0] === '`' && fence[2].includes('`'))) {
      open = fence[1];
      continue;
    }
    kept.push(line);
  }
  // A code span opens and closes with the same number of backticks, and may
  // run over lines (CommonMark), as in ``[^example]``.
  return kept.join('\n').replace(/(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g, '');
}

// Footnotes hold a page's sources (see /contributing/writing-docs/). Every
// reference needs a definition, every definition is used, and every
// definition links to its source, so a reader or agent can check the claim.
// Code is ignored, because "[^x]" there is example text, not a footnote.
for (const page of pages) {
  const text = withoutCode(page.body);
  const defs = new Map();
  // A definition may continue on indented lines, so read those too.
  for (const [, id, source] of text.matchAll(/^\[\^([^\]\s]+)\]:[ \t]*(.*(?:\n(?: {2,}|\t).*)*)/gm)) {
    if (defs.has(id)) errors.push(`${rel(page.file)}: footnote [^${id}] is defined twice.`);
    defs.set(id, source);
  }
  // A definition starts a line with "[^id]:". Anywhere else, "[^id]" is a
  // reference, even when a colon follows it in the sentence.
  const used = new Set(
    [...text.matchAll(/\[\^([^\]\s]+)\]/g)]
      .filter((m) => !((m.index === 0 || text[m.index - 1] === '\n') && text[m.index + m[0].length] === ':'))
      .map((m) => m[1]),
  );
  for (const id of used) {
    if (!defs.has(id)) errors.push(`${rel(page.file)}: footnote [^${id}] has no definition. Add "[^${id}]: Author, [Title](https://...)".`);
  }
  for (const [id, source] of defs) {
    if (!used.has(id)) errors.push(`${rel(page.file)}: footnote [^${id}] is defined but never used. Remove it or cite it.`);
    if (!/https?:\/\//.test(source)) errors.push(`${rel(page.file)}: footnote [^${id}] needs a link to its source, so a reader can check it.`);
  }
}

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
    // A diagram becomes its text alternative: SVG markup is noise to an agent.
    const body = page.body.trim().replace(svgPattern, (svg) => `*Diagram: ${labelOf(svg) ?? 'no description'}*`);
    const content = `${header}# ${page.data.title}\n\n${intro}${rewriteLinks(body, page, bundled)}\n`;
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
