---
title: Terms
description: The words this site uses, and how they relate to common industry terms.
skills: [assess-quality-harness]
---

Naming is hard, and several of these words have other meanings elsewhere. This page says how this site uses them. The aim is to fit common industry usage, not to define a standard.

<!-- terms:start -->
<!-- Generated from site/src/data/terms.json by `npm run bundle`. Edit the data, not this table. -->

| Term | Meaning here |
| --- | --- |
| <span id="coding-agent"></span>**Coding agent** | A model working through a tool that lets it read, edit and run code, such as Claude Code, OpenAI Codex, GitHub Copilot or Google Antigravity. On this site, "agent" alone means a coding agent. |
| <span id="contributor"></span>**Contributor** | Anyone who changes the project: a coding agent, an engineer, or a product owner who edits specs and docs. The checks treat every contributor the same way. See [principles](/concepts/principles/). |
| <span id="harness"></span>**Harness** | Everything around a model that turns it into an agent: tools, instructions, permissions and feedback. Coding agents ship with a base harness. |
| <span id="quality-harness"></span>**Quality harness** | The part of the harness that keeps code healthy: the checks, the gates they run at, and the policies, ratchets and waivers behind them. This site and its skills describe it. |
| <span id="life-cycle"></span>**Life cycle** | The loops that software moves through: the project, each change, and the agent's own turns. See [the life cycle](/concepts/life-cycle/). |
| <span id="gate"></span>**Gate** | A checkpoint in the life cycle where checks run and must pass before work moves on. |
| <span id="check"></span>**Check** | One deterministic rule with a pass or fail result, such as a lint rule, a policy or a test. |
| <span id="advisory-review"></span>**Advisory review** | A model's or person's judgment on a change, such as an AI reviewer or a reflection prompt. Useful, but never a gate: it can vary from run to run, and a model reviewing another model's work may share its blind spots, so a different model may help where you can use one. |

<!-- terms:end -->

On this site, "the harness" alone means the quality harness.

## The gates

<svg viewBox="0 0 760 230" role="img" aria-label="Five gates along the path of a change. Three run inside the agent's session through agent hooks: tool, edit and stop. Then the commit gate runs as a git hook and the CI gate on every pull request. Fast checks run at the edit and commit gates, the full check at the stop and CI gates, and every gate calls the same shared tasks." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-gates-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <rect x="24" y="30" width="442" height="136" rx="10" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="40" y="54" font-size="12" fill="var(--sl-color-gray-2)">Inside the agent's session (agent hooks)</text>
  <rect x="44" y="70" width="120" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="104" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Tool</text>
  <text x="104" y="112" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">before a tool runs</text>
  <text x="104" y="150" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">protected files</text>
  <rect x="184" y="70" width="120" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="244" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Edit</text>
  <text x="244" y="112" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">after an edit</text>
  <text x="244" y="150" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">fast check</text>
  <rect x="324" y="70" width="120" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="384" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Stop</text>
  <text x="384" y="112" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">agent says done</text>
  <text x="384" y="150" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">full check</text>
  <rect x="494" y="70" width="120" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="554" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Commit</text>
  <text x="554" y="112" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">git hook</text>
  <text x="554" y="150" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">fast check</text>
  <rect x="624" y="70" width="116" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="682" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">CI</text>
  <text x="682" y="112" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">pull request</text>
  <text x="682" y="150" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">full and slow</text>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.5" marker-end="url(#aqh-gates-arrow)"><path d="M166 98H180" /><path d="M306 98H320" /><path d="M446 98H490" /><path d="M616 98H620" /></g>
  <rect x="24" y="182" width="716" height="36" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
  <text x="382" y="205" text-anchor="middle" font-size="13" font-weight="600" fill="var(--sl-color-accent-high)">Every gate calls the same tasks: check:fast or check:full</text>
</svg>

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
