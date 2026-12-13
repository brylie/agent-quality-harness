<!-- Generated from site/src/content/docs/catalog/overview.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/catalog/overview/ -->

# Policy catalog

Every check the harness describes, by layer, with what it catches and when it runs.

The catalog lists checks a project can adopt. No project needs all of them. The **Start** column marks the ones that are cheap and catch the most common agent failures; the rest wait until a real failure calls for them.

## Code

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Formatting and line length | Style drift | rustfmt, Prettier, Biome, oxfmt, Ruff | After each edit | Yes |
| Language lint rules | Common bugs and smells | Clippy, Oxlint, ESLint, Biome, Ruff | After each edit | Yes |
| No new suppressions | Agents silencing checks | ast-grep on the diff | After each edit | Yes |
| Project-specific bans | Banned APIs, such as `unwrap` in library code | ast-grep, Clippy `disallowed_methods`, Ruff banned imports | After each edit | Yes |

## Size

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Complexity does not rise | Functions growing branch by branch | Clippy, Oxlint, Ruff, rust-code-analysis, Lizard | Task end, CI | Yes |
| File and function length do not rise | Files that keep growing | Line counts against a baseline | Task end, CI | Yes |
| Change footprint | Pull requests too big to review | `git diff --numstat` and a policy | CI | Later |

## Architecture

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Layer boundaries | Core code importing UI code | Separate packages or crates, dependency-cruiser, import-linter | Task end, CI | Yes |
| No import cycles | Tangled modules | dependency-cruiser, import-linter | Task end, CI | Later |

## Harness

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Protected files | Agents editing rules, baselines or configs | Agent deny rules, code owners | Before each edit, CI | Yes |
| Valid waivers | Silent, permanent exceptions | Waiver file and a policy | CI | Later |

## Spec

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Tests name real criteria | Invented or missing links to the spec | ast-grep plus a collector | Task end, CI | Later |
| Every criterion has a test | Requirements nobody tested | Same collector, reverse direction | CI | Later |

## Dependencies

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Licences and advisories | Risky or vulnerable packages | cargo-deny, osv-scanner | CI | Later |
| No secrets | Keys and tokens in commits | gitleaks | Commit, CI | Later |

## Waste

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| No dead code | Orphaned helpers | Knip, Vulture, cargo-machete | CI | Later |
| No new copy-paste | Duplicated logic | jscpd | CI | Later |

## Tests

| Check | Catches | Typical tools | Runs | Start |
| --- | --- | --- | --- | --- |
| Tests catch mutations | Tests that run code without checking it | cargo-mutants, Stryker, mutmut | CI, nightly | Later |

## Notes on size limits

Fixed strict limits push agents to split code into pointless helpers. The ratchet does most of the work; absolute limits only catch extreme cases. See [ratchets and waivers](concepts-ratchets-and-waivers.md).

## Notes on footprint limits

Limits on lines, files and modules per pull request are coarse, but they are predictable and easy to explain. Two cautions:

- A big change can be split into many small pull requests. Watch the total size of related changes too, for example everything under one story.
- Leave lockfiles and generated files out of the counts.

A practical way to set the threshold is from history: take the size of past merged pull requests, start failing above a high percentile, and lower it over time.
