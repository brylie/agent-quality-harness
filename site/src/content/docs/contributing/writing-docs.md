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
- Ground claims in sources. Numbers, quotes and claims about how a tool behaves need a source; see [sources and footnotes](#sources-and-footnotes). Leave out numbers you cannot trace to an original source.
- No em dashes.
- Use US spelling (color, behavior, organization), so the site reads as one voice.
- Borrow ideas, never wording. Summarize books in your own words and name the source; do not quote them at length.

## Sources and footnotes

A claim that a reader cannot check is a claim they must take on trust. That matters more on this site than most, because agents read it too, and an unsourced claim can spread as fact. So each page shows its sources where the claim is made, with footnotes:

```markdown
Codex's documentation calls tool hooks "a useful guardrail, not a complete enforcement boundary."[^codex-hooks]

[^codex-hooks]: OpenAI, [Hooks](https://developers.openai.com/codex/hooks), Codex documentation.
```

The site lists footnotes under a **Sources** heading at the end of the page. Bundled skill copies keep them as plain Markdown, which agents read well.

- **Use a footnote** for numbers, quotes, research findings and claims about how a tool behaves.
- **Use a normal link** for "see also" and "read more", where nothing depends on the source.
- **Cite the original.** Link the study, the official documentation or the book, not an article about it. For a book, link its Wikipedia article or publisher page.
- **Write the definition as** Author or organization, linked title, then where it appeared and the year when known: `Jane Doe, [Title](https://...), Journal, 2025.`
- **Name footnotes by source**, such as `[^codex-hooks]`, not by number. The site numbers them; names survive reordering.
- **Living documents change.** For docs that are updated often, say what you checked: "Codex documentation, checked December 2026."

`npm run bundle` checks every page: each footnote must be used, defined once, and link to its source. It does not check that the link supports the claim. That stays with the writer and the reviewer.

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
