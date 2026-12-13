---
title: Writing docs
description: How pages are written, and how they become references inside agent skills.
sidebar:
  order: 1
---

## Style

- Short, direct sentences and plain words. Many readers use English as a second language.
- Cut words that add nothing. Prefer the concrete and the active: "the check fails" rather than "a failure may be encountered". (*The Elements of Style*; *On Writing Well*.)
- Make the next step obvious. A reader should not have to puzzle over what a page or a failure message wants. (*Don't Make Me Think*.)
- Avoid rare or old-fashioned words, even good ones. Choose the word most readers know.
- Explain the reason behind every rule.
- Show, don't tell. When an idea has a shape, such as stages, layers or a flow, draw it. See [show, don't tell](/contributing/diagrams/).
- Present options and trade-offs. This site describes choices; it does not prescribe one way.
- Cite sources for numbers. Leave out numbers you cannot trace to an original source.
- No em dashes.
- Borrow ideas, never wording. Summarize books in your own words and name the source; do not quote them at length.

## Pages and skills

Every page is Markdown under `site/src/content/docs`. A page that an agent skill needs lists the skill in its frontmatter:

```yaml
---
title: Principles
skills: [assess-quality-harness]
---
```

At release, `scripts/bundle-skills.mjs` copies those pages into each skill's `references` folder. Skills never fetch the site, because many agents run without network access, and a pinned copy behaves the same until someone upgrades it.

Rules for pages that skills bundle:

- Use `.md`, not `.mdx`. Components render on the site but are noise to an agent.
- Write internal links from the site root, for example `/concepts/principles/`. The site build adds the base path. The bundler turns links to bundled pages into local links, and others into full URLs.
- Edit the page, never the bundled copy. CI fails when the copies are out of date.

Run `npm run bundle` in the repository root after editing a page that a skill uses.
