// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import { unified } from '@astrojs/markdown-remark';
import { readFileSync } from 'node:fs';
import { termTooltips } from './src/plugins/term-tooltips.mjs';

// The site address lives in one place: `homepage` in the root package.json.
// The bundling script reads it too. With a custom domain, the base is "/".
const { homepage } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const { origin, pathname } = new URL(homepage);
// The dev server serves from the root, so local URLs are short
// (localhost:4321/start/install/). Builds use the published base path.
const isDev = process.argv.includes('dev');
const base = isDev ? '/' : pathname.replace(/\/$/, '') || '/';

// Docs write internal links from the site root (`/concepts/principles/`),
// so the same Markdown works on the site and in the skill copies. This adds
// the base path to those links when the site is built.
function prefixBase() {
  const prefix = base === '/' ? '' : base;
  const visit = (node) => {
    const href = node.properties?.href;
    if (node.tagName === 'a' && typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && !href.startsWith(`${prefix}/`)) {
      node.properties.href = prefix + href;
    }
    node.children?.forEach(visit);
  };
  return (tree) => visit(tree);
}

export default defineConfig({
  site: origin,
  base,
  markdown: {
    processor: unified({
      // Term tooltips read the same data as the Terms table. They run before
      // prefixBase, while links still start at the site root.
      rehypePlugins: [termTooltips({ terms: JSON.parse(readFileSync(new URL('./src/data/terms.json', import.meta.url), 'utf8')) }), prefixBase],
      // Footnotes hold each page's sources; see /contributing/writing-docs/.
      remarkRehype: { footnoteLabel: 'Sources', footnoteBackLabel: (i) => `Back to reference ${i + 1}` },
    }),
  },
  integrations: [
    starlight({
      title: 'Agent Quality Harness',
      description:
        'Engineering quality, with agents in the loop. Deterministic checks keep agent-written code simple, on spec and maintainable, so people can review at the level of intent.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/brylie/agent-quality-harness',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/brylie/agent-quality-harness/edit/main/site/',
      },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      // Escape closes an open term tooltip without moving focus, as WCAG
      // 1.4.13 asks; hover or focus shows it again. See custom.css.
      head: [
        {
          tag: 'script',
          content: `document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.term-ref').forEach((r) => r.classList.add('term-dismissed'));
});
document.addEventListener('focusin', (e) => e.target.closest?.('.term-ref')?.classList.remove('term-dismissed'));
document.addEventListener('mouseover', (e) => {
  const r = e.target.closest?.('.term-ref');
  if (r && !r.contains(e.relatedTarget)) r.classList.remove('term-dismissed');
});`,
        },
      ],
      // Dark by default; the theme menu still offers Light and Auto.
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      // llms.txt, llms-full.txt and llms-small.txt for agents that read the site.
      plugins: [starlightLlmsTxt()],
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] },
        // Reference comes right after Start here, so the practical answers
        // (which checks, which tools) are one click from the top.
        {
          label: 'Reference',
          items: [
            'catalog/overview',
            { label: 'Profiles', items: [{ autogenerate: { directory: 'profiles' } }] },
            { label: 'Tools', items: [{ autogenerate: { directory: 'tools' } }] },
            { label: 'Examples', items: [{ autogenerate: { directory: 'examples' } }] },
          ],
        },
        // Concept pages are grouped by theme. The files stay in concepts/ so
        // URLs and the skill's reference names do not change; a page left
        // out of these lists does not appear in the sidebar.
        { label: 'Foundations', items: ['concepts/terms', 'concepts/principles', 'concepts/life-cycle'] },
        { label: 'Building the harness', items: ['concepts/architecture', 'concepts/agent-loop', 'concepts/ratchets-and-waivers', 'concepts/spec-traceability'] },
        { label: 'Keeping code healthy', items: ['concepts/complexity', 'concepts/tactical-and-strategic', 'concepts/boundaries', 'concepts/drift', 'concepts/hotspots', 'concepts/parallel-agents', 'concepts/refactor-or-change', 'concepts/suppressions', 'concepts/coverage', 'concepts/gaming'] },
        // The systems view is the why behind the checks. Collapsed by default
        // so it does not push the practical pages down; it opens on its own
        // when the reader is on one of its pages.
        { label: 'Systems and flow', collapsed: true, items: ['concepts/control', 'concepts/hazards', 'concepts/constraints', 'concepts/queues', 'concepts/organization'] },
        { label: 'People and judgment', collapsed: true, items: ['concepts/oversight', 'concepts/limits'] },
        { label: 'Background', collapsed: true, items: [{ autogenerate: { directory: 'background' } }] },
        { label: 'Contributing', collapsed: true, items: [{ autogenerate: { directory: 'contributing' } }] },
      ],
    }),
  ],
});
