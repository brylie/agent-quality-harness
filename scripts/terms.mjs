// The terms live in one data file, site/src/data/terms.json. This script
// writes them into the table on the Terms page, so the page, the skill copy
// and the tooltips on links to a term all come from the same words.
//
//   node scripts/terms.mjs          rewrite the table
//   node scripts/terms.mjs --check  fail if the table is out of date
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
export const dataPath = new URL('site/src/data/terms.json', root);
export const pagePath = new URL('site/src/content/docs/concepts/terms.md', root);

const START = '<!-- terms:start -->';
const END = '<!-- terms:end -->';
const NOTE = '<!-- Generated from site/src/data/terms.json by `npm run bundle`. Edit the data, not this table. -->';

export function slug(term) {
  return term.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
}

// Problems with the data, as messages a person can act on.
export function validate(terms) {
  const problems = [];
  const seen = new Set();
  const pages = new Set();
  terms.forEach((t, i) => {
    const where = `entry ${i + 1}${t.term ? ` (${t.term})` : ''}`;
    for (const key of ['id', 'term', 'meaning']) {
      if (typeof t[key] !== 'string' || !t[key].trim()) problems.push(`${where}: "${key}" is missing or empty`);
    }
    if (typeof t.term === 'string' && t.id !== slug(t.term)) problems.push(`${where}: id should be "${slug(t.term)}", so links match the term's name`);
    if (seen.has(t.id)) problems.push(`${where}: id "${t.id}" is used twice`);
    seen.add(t.id);
    if (typeof t.meaning === 'string' && t.meaning.includes('|')) problems.push(`${where}: "|" would break the table`);
    if (t.page !== undefined) {
      if (!/^\/[a-z0-9/-]+\/$/.test(t.page)) problems.push(`${where}: "page" should be a site path like /concepts/drift/`);
      else if (!t.meaning?.includes(`](${t.page})`)) problems.push(`${where}: the meaning should link to its page, ${t.page}`);
      if (pages.has(t.page)) problems.push(`${where}: page ${t.page} already belongs to another term`);
      pages.add(t.page);
    }
  });
  return problems;
}

export function renderTable(terms) {
  const rows = terms.map((t) => `| <span id="${t.id}"></span>**${t.term}** | ${t.meaning} |`);
  return [START, NOTE, '', '| Term | Meaning here |', '| --- | --- |', ...rows, '', END].join('\n');
}

export function withTable(page, terms) {
  const start = page.indexOf(START);
  const end = page.indexOf(END);
  if (start === -1 || end === -1 || end < start) throw new Error(`The Terms page needs ${START} and ${END} around the table.`);
  return page.slice(0, start) + renderTable(terms) + page.slice(end + END.length);
}

// The meaning as plain text, for a tooltip: Markdown links and emphasis removed.
// A closing "See ..." sentence is left out: the link the reader hovers
// already goes there.
export function plain(meaning) {
  return meaning
    .replace(/\s*See [^.]*\.$/, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const terms = JSON.parse(readFileSync(dataPath, 'utf8'));
  const problems = validate(terms);
  if (problems.length) {
    console.error(`site/src/data/terms.json has problems:\n${problems.join('\n')}`);
    process.exit(1);
  }
  const page = readFileSync(pagePath, 'utf8');
  const next = withTable(page, terms);
  if (process.argv.includes('--check')) {
    if (next !== page) {
      console.error('The Terms table is out of date. Run `npm run bundle` and commit the result.');
      process.exit(1);
    }
    console.log('Terms table is up to date.');
  } else if (next !== page) {
    writeFileSync(pagePath, next);
    console.log('Updated the Terms table.');
  }
}
