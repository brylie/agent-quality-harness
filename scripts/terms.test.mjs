import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dataPath, pagePath, validate, withTable, plain, slug } from './terms.mjs';
import { termTooltips } from '../site/src/plugins/term-tooltips.mjs';

const terms = JSON.parse(readFileSync(dataPath, 'utf8'));

test('the terms data is valid', () => {
  assert.deepEqual(validate(terms), []);
});

test('validate names each problem', () => {
  const problems = validate([
    { id: 'gate', term: 'Gate', meaning: 'A checkpoint.' },
    { id: 'gates', term: 'Gate', meaning: '' },
    { id: 'gate', term: 'Gate', meaning: 'a | b' },
  ]);
  assert.equal(problems.length, 4);
  assert.match(problems.join('\n'), /"meaning" is missing/);
  assert.match(problems.join('\n'), /id should be "gate"/);
  assert.match(problems.join('\n'), /used twice/);
  assert.match(problems.join('\n'), /would break the table/);
});

test('the Terms page table matches the data', () => {
  const page = readFileSync(pagePath, 'utf8');
  assert.equal(withTable(page, terms), page, 'Run `npm run bundle` to regenerate the table.');
});

test('plain text drops links and emphasis', () => {
  assert.equal(plain('Work, **now**, in [the loop](/x/). See [the life cycle](/concepts/life-cycle/).'), 'Work, now, in the loop.');
  assert.equal(slug('Advisory review'), 'advisory-review');
});

function link(href) {
  return { type: 'element', tagName: 'a', properties: { href }, children: [{ type: 'text', value: 'x' }] };
}

test('links to a term get a tooltip with its meaning', () => {
  const tree = { type: 'root', children: [{ type: 'element', tagName: 'p', children: [link('/concepts/terms/#gate'), link('/concepts/terms/#gate')] }] };
  termTooltips({ terms: [{ id: 'gate', term: 'Gate', meaning: 'A [checkpoint](/x/).' }] })()(tree);
  const [first, second] = tree.children[0].children;
  assert.equal(first.properties.className[0], 'term-ref');
  const [a, tip] = first.children;
  assert.equal(tip.properties.role, 'tooltip');
  assert.equal(tip.children[0].value, 'A checkpoint.');
  assert.equal(a.properties['aria-describedby'], tip.properties.id);
  assert.notEqual(second.children[1].properties.id, tip.properties.id, 'each tooltip needs its own id');
});

test('other links are left alone', () => {
  const tree = { type: 'root', children: [link('/concepts/terms/'), link('/concepts/terms/#the-gates'), link('/concepts/queues/#gate')] };
  termTooltips({ terms: [{ id: 'gate', term: 'Gate', meaning: 'A checkpoint.' }] })()(tree);
  assert.deepEqual(tree.children.map((n) => n.tagName), ['a', 'a', 'a']);
});

test('links to a term\'s own page get its tooltip; links to a section do not', () => {
  const tree = { type: 'root', children: [link('/concepts/drift/'), link('/concepts/drift'), link('/concepts/drift/#hotspots')] };
  termTooltips({ terms: [{ id: 'drift', term: 'Drift', page: '/concepts/drift/', meaning: 'Slow change. See [drift](/concepts/drift/).' }] })()(tree);
  assert.deepEqual(tree.children.map((n) => n.tagName), ['span', 'span', 'a']);
  assert.equal(tree.children[0].children[1].children[0].value, 'Slow change.');
});

test('a page must belong to one term and be linked from its meaning', () => {
  const problems = validate([
    { id: 'drift', term: 'Drift', page: '/concepts/drift/', meaning: 'Slow change.' },
    { id: 'gaming', term: 'Gaming', page: '/concepts/drift/', meaning: 'See [drift](/concepts/drift/).' },
  ]);
  assert.match(problems.join('\n'), /should link to its page/);
  assert.match(problems.join('\n'), /already belongs to another term/);
});
