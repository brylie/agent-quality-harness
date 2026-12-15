// Adds a tooltip to every link to a term on the Terms page, such as
// [advisory review](/concepts/terms/#advisory-review). The definition comes
// from site/src/data/terms.json, the same data the Terms table is made from.
// The Markdown stays a plain link, so the skill copies are unchanged.
//
// The tooltip shows on hover and on keyboard focus, and the link is described
// by it for screen readers. On touch screens the link simply opens the term.
import { plain } from '../../../scripts/terms.mjs';

const TERMS_PATH = /^\/concepts\/terms\/?$/;

export function termTooltips({ terms }) {
  const byId = new Map(terms.map((t) => [t.id, plain(t.meaning)]));
  return () => (tree) => {
    let count = 0;
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        const href = child.tagName === 'a' && typeof child.properties?.href === 'string' ? child.properties.href : null;
        const [path, id] = href ? href.split('#') : [];
        if (!href || !TERMS_PATH.test(path) || !byId.has(id)) {
          visit(child);
          return child;
        }
        const tipId = `term-tip-${id}-${++count}`;
        child.properties['aria-describedby'] = tipId;
        return {
          type: 'element',
          tagName: 'span',
          properties: { className: ['term-ref'] },
          children: [
            child,
            {
              type: 'element',
              tagName: 'span',
              properties: { id: tipId, role: 'tooltip', className: ['term-tip'] },
              children: [{ type: 'text', value: byId.get(id) }],
            },
          ],
        };
      });
    };
    visit(tree);
  };
}
