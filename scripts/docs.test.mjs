// Checks on the documentation itself. Each one catches a mistake that a
// reviewer found by hand once, so it never needs finding by hand again.
// They read the Markdown sources, so they run before the site is built.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const docsDir = join(root, 'site/src/content/docs');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : /\.mdx?$/.test(name) ? [path] : [];
  });
}

const pages = walk(docsDir).map((path) => ({ path, rel: relative(docsDir, path), text: readFileSync(path, 'utf8') }));
const readme = { path: join(root, 'README.md'), rel: 'README.md', text: readFileSync(join(root, 'README.md'), 'utf8') };

// Prose only: no frontmatter, code blocks, inline code, diagrams or link targets.
export function prose(text) {
  return text
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/\]\([^)]*\)/g, ']');
}

// The same slugs Starlight gives headings (github-slugger): lower case,
// punctuation removed, spaces turned into hyphens, repeats numbered.
export function slugger() {
  const seen = new Map();
  return (heading) => {
    const base = heading
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
      .replace(/ /g, '-');
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count}` : base;
  };
}

function anchorsOf(text) {
  const slug = slugger();
  const body = text.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
  const headings = [...body.matchAll(/^#{1,6}[ \t]+(.+?)[ \t]*#*$/gm)].map((m) =>
    m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, ''),
  );
  // Explicit anchors too, such as a term in a table: <span id="advisory-review"></span>
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  return new Set([...headings.map(slug), ...ids]);
}

function pageFor(urlPath) {
  const clean = urlPath.replace(/^\/|\/$/g, '');
  const candidates = clean ? [`${clean}.md`, `${clean}.mdx`, `${clean}/index.md`] : ['index.md', 'index.mdx'];
  return pages.find((p) => candidates.includes(p.rel));
}

test('slugger matches Starlight for the cases the docs use', () => {
  const slug = slugger();
  assert.equal(slug('Four ways control goes wrong'), 'four-ways-control-goes-wrong');
  assert.equal(slug('Control: steering toward the goal'), 'control-steering-toward-the-goal');
  assert.equal(slug('Why "harness"'), 'why-harness');
  assert.equal(slug('Hazardous states, not only accidents'), 'hazardous-states-not-only-accidents');
  assert.equal(slug('Böckeler'), 'böckeler');
  assert.equal(slug('Further reading'), 'further-reading');
  assert.equal(slug('Further reading'), 'further-reading-1');
});

test('every link to a heading points at a heading that exists', () => {
  const broken = [];
  for (const page of pages) {
    const body = page.text.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
    for (const [, path, anchor] of body.matchAll(/\]\((\/[^)#\s]*)?#([^)\s]+)\)/g)) {
      const target = path === undefined ? page : pageFor(path);
      if (!target) continue; // a missing page is the bundle check's job
      if (!anchorsOf(target.text).has(decodeURIComponent(anchor))) broken.push(`${page.rel}: ${path ?? ''}#${anchor}`);
    }
  }
  assert.deepEqual(broken, [], `Links to headings that do not exist. Check the heading's exact words:\n${broken.join('\n')}`);
});

test('no em dashes', () => {
  const hits = [...pages, readme].filter((p) => p.text.includes('—')).map((p) => p.rel);
  assert.deepEqual(hits, [], 'Em dashes usually mark a long, nested sentence. Split it, or use a comma, colon or parentheses.');
});

const banned = ['journey', 'landscape', 'symphony', 'tapestry', 'testament', 'nexus', 'delve', 'dive', 'embark', 'navigating', 'realm', 'bustling'];
test('none of the overused words', () => {
  const re = new RegExp(`\\b(${banned.join('|')})\\b`, 'gi');
  const hits = [...pages, readme].flatMap((p) => [...prose(p.text).matchAll(re)].map((m) => `${p.rel}: ${m[0]}`));
  assert.deepEqual(hits, [], 'These words make text sound generated. Use a plain word that says what you mean.');
});

// US spelling, so the site reads as one voice. Add a pair here when a new
// British spelling turns up.
const british = {
  colour: 'color', colours: 'colors', grey: 'gray', greyscale: 'grayscale', behaviour: 'behavior',
  organisation: 'organization', organise: 'organize', recognise: 'recognize', licence: 'license',
  licences: 'licenses', centre: 'center', centred: 'centered', towards: 'toward', travelled: 'traveled',
  labelled: 'labeled', modelled: 'modeled', favour: 'favor', analyse: 'analyze', optimise: 'optimize',
  prioritise: 'prioritize', summarise: 'summarize', catalogue: 'catalog', defence: 'defense',
};
test('US spelling', () => {
  const re = new RegExp(`\\b(${Object.keys(british).join('|')})\\b`, 'gi');
  const hits = [...pages, readme].flatMap((p) =>
    [...prose(p.text).matchAll(re)].map((m) => `${p.rel}: ${m[0]} (use ${british[m[0].toLowerCase()]})`),
  );
  assert.deepEqual(hits, [], `The site uses US spelling:\n${hits.join('\n')}`);
});

const numbers = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
test('a lead-in that counts its list matches the list', () => {
  const wrong = [];
  for (const page of pages) {
    const lines = prose(page.text).split('\n');
    lines.forEach((line, i) => {
      if (!line.trim().endsWith(':')) return;
      const said = line.match(new RegExp(`\\b(${Object.keys(numbers).join('|')})\\b\\s+\\w+[^:]*:\\s*$`, 'i'));
      if (!said) return;
      let j = i + 1;
      while (lines[j] !== undefined && lines[j].trim() === '') j++;
      let items = 0;
      while (lines[j] !== undefined && (/^\s*([-*]|\d+\.)\s/.test(lines[j]) || /^\s{2,}\S/.test(lines[j]))) {
        if (/^([-*]|\d+\.)\s/.test(lines[j])) items++;
        j++;
      }
      if (items && items !== numbers[said[1].toLowerCase()]) wrong.push(`${page.rel}: "${said[1]}" before a list of ${items}`);
    });
  }
  assert.deepEqual(wrong, [], `A lead-in names a count that the list does not match:\n${wrong.join('\n')}`);
});

test('steps and principles are named, not numbered', () => {
  // A number goes stale when the list is reordered; a name does not.
  const re = /\b(step|principle)s? \d+\b/gi;
  const hits = [...pages, readme].flatMap((p) => [...prose(p.text).matchAll(re)].map((m) => `${p.rel}: ${m[0]}`));
  assert.deepEqual(hits, [], `Refer to a step or principle by its name, so the reference survives reordering:\n${hits.join('\n')}`);
});

test('no long sentence appears on two pages', () => {
  const seen = new Map();
  for (const page of pages) {
    const body = prose(page.text).replace(/^\[\^[^\]]+\]:.*$/gm, '').replace(/\[\^[^\]]+\]/g, '');
    for (const sentence of body.split(/(?<=[.!?])\s+/)) {
      const s = sentence.trim();
      if (s.split(/\s+/).length < 12) continue;
      seen.set(s, [...(seen.get(s) ?? []), page.rel]);
    }
  }
  const repeated = [...seen].filter(([, where]) => new Set(where).size > 1).map(([s, where]) => `${[...new Set(where)].join(', ')}: ${s.slice(0, 80)}`);
  assert.deepEqual(repeated, [], `Say it once and link to it from the other pages:\n${repeated.join('\n')}`);
});

test("each skill's SKILL.md lists exactly the references it carries", () => {
  const skillsDir = join(root, 'skills');
  const problems = [];
  for (const skill of readdirSync(skillsDir)) {
    const refDir = join(skillsDir, skill, 'references');
    const skillFile = join(skillsDir, skill, 'SKILL.md');
    if (!existsSync(refDir) || !existsSync(skillFile)) continue;
    const listed = new Set([...readFileSync(skillFile, 'utf8').matchAll(/references\/([\w.-]+\.md)/g)].map((m) => m[1]));
    const carried = new Set(readdirSync(refDir).filter((f) => f.endsWith('.md')));
    for (const f of carried) if (!listed.has(f)) problems.push(`${skill}: references/${f} is bundled but SKILL.md never mentions it`);
    for (const f of listed) if (!carried.has(f)) problems.push(`${skill}: SKILL.md mentions references/${f}, which is not bundled`);
  }
  assert.deepEqual(problems, [], `An agent only reads references its SKILL.md points to:\n${problems.join('\n')}`);
});
