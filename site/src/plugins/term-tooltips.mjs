// Adds a tooltip to every link to a term on the Terms page, such as
// [advisory review](/concepts/terms/#advisory-review), and to every link to a
// term's own page, such as [drift](/concepts/drift/). The definition comes
// from site/src/data/terms.json, the same data the Terms table is made from.
// The Markdown stays a plain link, so the skill copies are unchanged.
//
// The tooltip shows on hover and on keyboard focus, and the link is described
// by it for screen readers. On touch screens the link simply opens the term.
import { plain } from '../../../scripts/terms.mjs';

const TERMS_PATH = /^\/concepts\/terms\/?$/;

export function termTooltips({ terms }) {
  const byId = new Map(terms.map((t) => [t.id, plain(t.meaning)]));
  const byPage = new Map(terms.filter((t) => t.page).map((t) => [t.page, t.id]));
  // The term a link points at, if any: an anchor on the Terms page, or a
  // term's own page with no anchor (an anchor means a section, not the term).
  const termOf = (href) => {
    const [path, hash] = href.split('#');
    if (TERMS_PATH.test(path)) return byId.has(hash) ? hash : null;
    if (hash !== undefined) return null;
    const page = path.endsWith('/') ? path : `${path}/`;
    return byPage.get(page) ?? null;
  };
  return () => (tree) => {
    let count = 0;
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        const href = child.tagName === 'a' && typeof child.properties?.href === 'string' ? child.properties.href : null;
        const id = href ? termOf(href) : null;
        if (!id) {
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
