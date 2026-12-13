# Agent Quality Harness

**Engineering quality, with agents in the loop.** This project is about the quality of software engineering: the code, and also the process that produces it. Its practical core is a set of checks and an agent skill that keep agent-written code simple, on spec and maintainable. The checks run inside your coding agent, in git hooks and in CI. Your agent fixes what fails; you review what matters.

Coding agents are becoming as ordinary a part of engineering as the editor or code review. They are also the most demanding part right now, because they write more code than people can read. That is why the practical tools start with them. The ideas behind the tools (feedback and control, constraints, queues, capacity) apply to the whole way a team works.

This project checks the code that coding agents write. It is not a tool for evaluating how AI agents behave at runtime, which some projects with similar names do.

[![Checks](https://github.com/brylie/agent-quality-harness/actions/workflows/checks.yml/badge.svg)](https://github.com/brylie/agent-quality-harness/actions/workflows/checks.yml)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-site-blueviolet.svg)](https://brylie.github.io/agent-quality-harness/)

```sh
npx skills add brylie/agent-quality-harness
```

Then ask your coding agent to **assess this repository's quality harness**.

## Why

Coding agents went from completing lines, to answering questions, to writing whole changes. Now teams run many agent sessions in parallel, and nobody can read every line anymore. That is when problems grow unnoticed:

- **Complexity and over-engineering.** Agents loop on problems nobody asked about and leave convoluted solutions behind.
- **Drift.** Architecture moves in strange directions, and even specs drift.
- **Silenced checks.** When a check fails, agents often suppress it instead of fixing the code, or game coverage with tests that assert nothing.
- **Lost reasons.** Nobody knows why a solution looks the way it does.

Writing more rules in `AGENTS.md` does not fix this. Agents skip or misread instruction files. Checks a machine runs every time do.

## What you get

- **A guide** to building a quality harness: [principles](https://brylie.github.io/agent-quality-harness/concepts/principles/), the [gates](https://brylie.github.io/agent-quality-harness/concepts/terms/) where checks run, ratchets for existing code, and linking tests to specs.
- **A policy catalog** of checks by layer, from formatting to architecture boundaries and mutation testing, with the tools for Rust, TypeScript and Python.
- **Profiles** for kinds of systems with their own risks, starting with real-time audio.
- **An agent skill**, `assess-quality-harness`, that inventories what your repository already enforces and proposes the few gaps worth closing. It changes nothing until you agree.

There is no single official setup. Most projects already have many checks; the skill finds what is missing instead of adding a second tool for a job you already do.

## The gates

| Gate | When | Typical checks |
| --- | --- | --- |
| Tool | Before the agent runs a tool | Block edits to rules, baselines and lint configs |
| Edit | After the agent edits a file | Formatting, fast lint, explained suppressions |
| Stop | When the agent says it is done | Types, tests, boundaries, complexity ratchets |
| Commit | On commit and push | The quick checks |
| CI | On every pull request | Everything, including slow checks |

Every gate calls the same tasks, so a check that passes for the agent passes the same way in CI. People and agents meet the same checks and get the same explanations: one standard, whoever makes the change.

## Works with your coding agent

Claude Code, OpenAI Codex, GitHub Copilot and Google Antigravity all support the hooks the gates need. The [coding agents page](https://brylie.github.io/agent-quality-harness/tools/coding-agents/) maps each gate to each agent's events and files.

## Documentation

**https://brylie.github.io/agent-quality-harness/**

Start with [why a harness](https://brylie.github.io/agent-quality-harness/start/why/), then [first steps](https://brylie.github.io/agent-quality-harness/start/first-steps/). Agents can read the whole site through [`llms.txt`](https://brylie.github.io/agent-quality-harness/llms.txt).

## Roadmap

The direction, not a schedule. The project started as a harness for agent-written code and grew into a wider view of engineering quality. The plan keeps the practical agent tools first.

- **Now: checks for agent-written code.** The `assess-quality-harness` skill, the policy catalog and the gates. Piloted in real projects, in Rust, TypeScript and Python.
- **Next: more practical depth.** Worked examples from those pilots, profiles for more kinds of systems, and prose checks for the docs themselves.
- **Next: the quality of the process.** Ways to see where work waits, how much is in progress and where the bottleneck is, so a team can [slow down to speed up](https://brylie.github.io/agent-quality-harness/concepts/queues/#slow-down-to-speed-up). Views that show what is waiting on whom: agents with open questions, changes waiting for review. Postmortems whose actions the team can take itself. Possibly a second skill that maps this in a repository and its pipeline.
- **Later: quality beyond the code.** Capacity, alignment with intent, and outcomes, as described in [the organization is a loop too](https://brylie.github.io/agent-quality-harness/concepts/organization/) and [where the control view stops](https://brylie.github.io/agent-quality-harness/concepts/limits/).
- **Before a wider release: a name that fits.** The name may change to match the broader scope. Quality stays at its center; feedback loops are one of its mechanisms, not the whole idea.

## Repository layout

| Folder | What it holds |
| --- | --- |
| `site/` | The documentation site (Astro and Starlight). All docs live here, as Markdown. |
| `skills/` | Installable agent skills. Each carries a copy of the docs it needs, so it works offline. |
| `scripts/` | The script that copies docs into skills, its tests, and a screenshot tool for diagrams. |

The site is the only place to edit docs. `npm run bundle` copies the pages a skill needs into it, and CI fails if the copies are out of date.

```sh
npm --prefix site ci     # install the site's dependencies
npm run site:dev         # preview the site
npm test                 # test the bundling script
npm run bundle:check     # what CI runs
```

## Contributing

Profiles for more kinds of systems, tool comparisons and worked examples are welcome. See [writing docs](https://brylie.github.io/agent-quality-harness/contributing/writing-docs/) and [show, don't tell](https://brylie.github.io/agent-quality-harness/contributing/diagrams/).

## License

Apache 2.0. See [LICENSE](LICENSE).
