<!-- Generated from site/src/content/docs/concepts/terms.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/terms/ -->

# Terms

The words this site uses, and how they relate to common industry terms.

Naming is hard, and several of these words have other meanings elsewhere. This page says how this site uses them. The aim is to fit common industry usage, not to define a standard.

<!-- terms:start -->
<!-- Generated from site/src/data/terms.json by `npm run bundle`. Edit the data, not this table. -->

| Term | Meaning here |
| --- | --- |
| <span id="advisory-review"></span>**Advisory review** | A model's or person's judgment on a change, such as an AI reviewer or a reflection prompt. Useful, but never a gate: it can vary from run to run, and a model reviewing another model's work may share its blind spots, so a different model may help where you can use one. |
| <span id="baseline"></span>**Baseline** | A recorded snapshot of today's numbers, such as each file's size or number of suppressions. A ratchet compares new code against it. |
| <span id="boundary"></span>**Boundary** | A rule about which parts of the code may depend on which, such as "the domain layer may not import the web framework". See [boundaries](concepts-boundaries.md). |
| <span id="check"></span>**Check** | One deterministic rule with a pass or fail result, such as a lint rule, a policy or a test. |
| <span id="coding-agent"></span>**Coding agent** | A model working through a tool that lets it read, edit and run code, such as Claude Code, OpenAI Codex, GitHub Copilot or Google Antigravity. On this site, "agent" alone means a coding agent. |
| <span id="cognitive-complexity"></span>**Cognitive complexity** | A score for how hard a function is to read. Nested branches add more than flat ones. See [complexity](concepts-complexity.md). |
| <span id="collector"></span>**Collector** | A small script that gathers facts about the code, such as file sizes or new dependencies, and writes them as JSON for policies to read. See [architecture](concepts-architecture.md). |
| <span id="constraint"></span>**Constraint** | The one step that limits how much the whole system can deliver, such as review. The idea comes from the theory of constraints. See [constraints and flow](https://brylie.github.io/agent-quality-harness/concepts/constraints/). |
| <span id="contributor"></span>**Contributor** | Anyone who changes the project: a coding agent, an engineer, or a product owner who edits specs and docs. The checks treat every contributor the same way. See [principles](concepts-principles.md). |
| <span id="drift"></span>**Drift** | Code slowly moving away from its design, one change at a time, where each change looks reasonable on its own. See [drift](concepts-drift.md). |
| <span id="gaming"></span>**Gaming** | Passing a check without meeting its purpose, such as weakening a test or silencing a warning. See [gaming the checks](concepts-gaming.md). |
| <span id="gate"></span>**Gate** | A checkpoint in the life cycle where checks run and must pass before work moves on. |
| <span id="harness"></span>**Harness** | Everything around a model that turns it into an agent: tools, instructions, permissions and feedback. Coding agents ship with a base harness. |
| <span id="hook"></span>**Hook** | A command that a coding agent or git runs on its own at a set moment, such as after each edit or before a commit. See [the agent loop](concepts-agent-loop.md). |
| <span id="hotspot"></span>**Hotspot** | Code that is both complex and changed often, where problems tend to gather. See [hotspots](concepts-hotspots.md). |
| <span id="intellectual-debt"></span>**Intellectual debt** | Code that works, but that nobody understands well enough to change safely. See [the life cycle](https://brylie.github.io/agent-quality-harness/concepts/life-cycle/#why-this-matters-intellectual-debt). |
| <span id="life-cycle"></span>**Life cycle** | The loops that software moves through: the project, each change, and the agent's own turns. See [the life cycle](https://brylie.github.io/agent-quality-harness/concepts/life-cycle/). |
| <span id="merge-queue"></span>**Merge queue** | A service that tests each pull request together with the main branch and the changes ahead of it, and merges only if that combination passes. See [parallel agents](concepts-parallel-agents.md). |
| <span id="mutation-testing"></span>**Mutation testing** | A tool makes small changes to the code and checks whether any test fails. A change that no test notices points to a weak test. |
| <span id="policy"></span>**Policy** | A rule written as code. It reads facts about the project and returns pass, or fail with a message. See [architecture](concepts-architecture.md). |
| <span id="protected-file"></span>**Protected file** | A file agents may not edit, such as the rules, baselines and hook scripts, so a failing check cannot be fixed by weakening it. See [the agent loop](concepts-agent-loop.md#reward-hacking). |
| <span id="quality-harness"></span>**Quality harness** | The part of the harness that keeps code healthy: the checks, the gates they run at, and the policies, ratchets and waivers behind them. This site and its skills describe it. |
| <span id="ratchet"></span>**Ratchet** | A check that lets a number improve but never get worse, measured against a baseline. It lets a project adopt a rule without first fixing all its old code. See [ratchets and waivers](concepts-ratchets-and-waivers.md). |
| <span id="suppression"></span>**Suppression** | A comment or attribute that turns a lint or type check off for some code, such as `#[allow]` in Rust or `eslint-disable` in TypeScript. See [suppressions](concepts-suppressions.md). |
| <span id="waiver"></span>**Waiver** | An official exception to a rule, with a reason, an owner and an expiry date. See [ratchets and waivers](concepts-ratchets-and-waivers.md#waivers). |
| <span id="work-in-progress"></span>**Work in progress** | Work that has started but is not finished, such as open pull requests. Limiting it shortens the wait for everything else. See [queues](https://brylie.github.io/agent-quality-harness/concepts/queues/). |

<!-- terms:end -->

On this site, "the harness" alone means the quality harness.

## The gates

*Diagram: Five gates along the path of a change. Three run inside the agent's session through agent hooks: tool, edit and stop. Then the commit gate runs as a git hook and the CI gate on every pull request. Fast checks run at the edit and commit gates, the full check at the stop and CI gates, and every gate calls the same shared tasks.*

| Gate | When | Typical checks |
| --- | --- | --- |
| Tool gate | Before the agent runs a tool | Block edits to protected files and destructive commands |
| Edit gate | After the agent edits a file | Formatting, fast lint, suppression rules |
| Stop gate | When the agent says it is done | The full check: types, tests, boundaries, ratchets |
| Commit gate | On commit and push | The quick checks, for people and agents alike |
| CI gate | On every pull request | Everything, including slow checks |

Two gates borrow ideas from lean manufacturing. The tool gate is *mistake-proofing*: it makes the wrong action impossible. The stop gate is *stopping the line*: work does not move on while something is wrong.

Not everything in the quality harness is a gate. Principles, profiles, waivers and spec traceability shape which checks exist and why. The gates are where those checks run.

## Why "harness"

The phrase "agent = model + harness" describes how a model becomes a useful agent, and "harness engineering" is the work of building that harness. A quality harness is one part of it, focused on keeping agent-written code simple, on spec and maintainable.

## Words this site avoids

- **Guardrails.** In AI, this usually means filters on a model's inputs and outputs, a different job from checking code.
- **Quality gate** as a product name. Some code analysis tools use it for their own feature. Here, a gate is any checkpoint, whatever tool runs it.
