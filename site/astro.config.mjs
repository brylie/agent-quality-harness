// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

// Published on GitHub Pages as a project site, so every page lives under
// the repository name.
export default defineConfig({
  site: 'https://brylie.github.io',
  base: '/agent-quality-harness',
  integrations: [
    starlight({
      title: 'Agent Quality Harness',
      description:
        'Deterministic checks for agent-written code, so people can review at the level of intent.',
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
      // Dark by default; the theme menu still offers Light and Auto.
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      // llms.txt, llms-full.txt and llms-small.txt for agents that read the site.
      plugins: [starlightLlmsTxt()],
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Concepts', items: [{ autogenerate: { directory: 'concepts' } }] },
        { label: 'Policy catalog', items: [{ autogenerate: { directory: 'catalog' } }] },
        { label: 'Profiles', items: [{ autogenerate: { directory: 'profiles' } }] },
        { label: 'Tools', items: [{ autogenerate: { directory: 'tools' } }] },
        { label: 'Examples', items: [{ autogenerate: { directory: 'examples' } }] },
        { label: 'Contributing', items: [{ autogenerate: { directory: 'contributing' } }] },
      ],
    }),
  ],
});
