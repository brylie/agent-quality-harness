# Agent Quality Harness

Deterministic checks for agent-written code, so people can review at the level of intent.

Coding agents write code faster than people can read it. Complexity creeps in, architecture drifts, and failing checks get silenced instead of fixed. This project collects guidelines, a policy catalog and agent skills for keeping that code healthy, using checks a machine runs the same way every time.

There is no single official setup. Every project already has some checks, and each kind of system has its own risks. The docs describe options and trade-offs; the `assess` skill finds what your project already has and proposes the few gaps worth closing.

**Docs:** https://brylie.github.io/agent-quality-harness/

## What is here

| Folder | What it holds |
| --- | --- |
| `site/` | The documentation site (Astro and Starlight). All docs live here, as Markdown. |
| `skills/` | Agent skills. Each is self-contained and works without network access. |
| `scripts/` | The script that copies docs into skills, and its tests. |

## Using the assess skill

Copy `skills/assess` into your agent's skills folder. For Claude Code, that is `.claude/skills/assess` in your project, or `~/.claude/skills/assess` for all projects. Then ask your agent to assess the repository's quality harness.

The skill reads your repository, lists the checks it already enforces, and proposes up to five next steps. It changes nothing until you agree.

## How docs reach the skills

The site is the only place to edit docs. A page that a skill needs says so in its frontmatter (`skills: [assess]`). `npm run bundle` copies those pages into the skill's `references` folder, with links rewritten so they work offline. CI fails if the copies are out of date.

Why copies instead of fetching the site: many agents run without network access, and a pinned copy behaves the same until someone upgrades it.

## Development

```sh
npm --prefix site ci     # install the site's dependencies
npm run site:dev         # preview the site
npm run bundle           # copy docs into skills after editing a bundled page
npm test                 # test the bundling script
npm run bundle:check     # what CI runs
```

## Contributing

Profiles for more kinds of systems, tool comparisons and worked examples are all welcome. See [writing docs](https://brylie.github.io/agent-quality-harness/contributing/writing-docs/).

## Licence

Apache 2.0. See [LICENSE](LICENSE).
