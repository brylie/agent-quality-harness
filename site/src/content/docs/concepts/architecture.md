---
title: Architecture
description: Collectors gather facts, policies decide, and every runner calls the same tasks.
skills: [assess-quality-harness]
---

The harness has two halves. **Collectors** gather facts and write them as JSON. **Policies** read the facts and decide pass or fail. Separating the two keeps each part simple and lets teams mix languages.

<svg viewBox="0 0 760 260" role="img" aria-label="How the harness is built. Agent hooks, git hooks and CI all call the same shared tasks. Each task runs collectors, which turn the repository into JSON facts, and policies, which read the facts and return pass, or fail with a message that says what is wrong, why and how to fix it." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <rect x="150" y="20" width="130" height="36" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="215" y="43" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Agent hooks</text>
  <rect x="315" y="20" width="130" height="36" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="380" y="43" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Git hooks</text>
  <rect x="480" y="20" width="130" height="36" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="545" y="43" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">CI</text>
  <rect x="150" y="90" width="460" height="36" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="380" y="113" text-anchor="middle" font-size="13" fill="var(--sl-color-white)"><tspan font-weight="600">Shared tasks</tspan><tspan fill="var(--sl-color-gray-2)">: check:fast, check:full</tspan></text>
  <rect x="20" y="170" width="120" height="64" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="80" y="194" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Repository</text>
  <text x="80" y="212" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">code and history</text>
  <rect x="170" y="170" width="120" height="64" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
  <text x="230" y="194" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Collectors</text>
  <text x="230" y="212" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">gather facts</text>
  <rect x="320" y="170" width="110" height="64" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="375" y="194" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">JSON facts</text>
  <text x="375" y="212" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">the contract</text>
  <rect x="460" y="170" width="120" height="64" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
  <text x="520" y="194" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Policies</text>
  <text x="520" y="212" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">decide</text>
  <rect x="610" y="170" width="130" height="64" rx="8" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="675" y="194" text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">Result</text>
  <text x="675" y="212" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">pass, or fail with</text>
  <text x="675" y="228" text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">what, why and how</text>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none" marker-end="url(#aqh-arch-arrow)">
    <path d="M215 56V86"/><path d="M380 56V86"/><path d="M545 56V86"/>
    <path d="M230 126V166"/><path d="M520 126V166"/>
    <path d="M140 202H166"/><path d="M290 202H316"/><path d="M430 202H456"/><path d="M580 202H606"/>
  </g>
</svg>

## Collectors

A collector turns something about the repository into structured data. Examples:

- Diff statistics: lines, files and modules a change touches.
- Linter and ast-grep findings. Most tools already write JSON, so they need no extra collector.
- Links between tests and the acceptance criteria they claim to cover.
- The dependency tree of a module or crate.

Collectors can be written in any language. A Python team and a TypeScript team can each write their own, as long as both write the same JSON shape. That shape is the contract.

## Policies

A policy reads facts and returns pass or fail, with a message. Policies can be:

- **Built into a tool**, such as a linter rule or a Clippy ban. Prefer these when they exist.
- **ast-grep rules** for structural patterns in code.
- **Rego policies** run by conftest, for anything that reads JSON, YAML, TOML or HCL. Footprint limits, [ratchets](/concepts/ratchets-and-waivers/) and [waivers](/concepts/terms/#waiver) fit well here. `opa test` lets you unit-test the policies themselves.

Rego is optional. A short script is fine for a small project. Rego pays off when several projects share the same policies.

## Many small checks

Each check does one thing, decides it the same way every time, and explains its failure. None of them is clever. Together they catch what no single reviewer, human or agent, could hold in mind at once. Small checks are also easy to test, replace and delete when they stop earning their place.

## Runners and gates

Three runners carry the checks to the [gates](/concepts/terms/#the-gates):

| Runner | Gates | What runs |
| --- | --- | --- |
| Agent hooks | Tool, edit and stop gates | Protected-file guard; fast checks on the edited file; the full check |
| Git hooks | Commit gate | The quick checks |
| CI | CI gate | Everything, including slow checks |

Every runner calls the same named tasks, for example `mise run check`. So a check that passes locally passes the same way in CI, and the agent sees the same message a person would.

## Two task levels

- **Fast**: under a second, on changed files only. Formatting, single-file lint, [suppression](/concepts/suppressions/) rules.
- **Full**: everything. Types, tests, [boundaries](/concepts/boundaries/), ratchets, policies.

Keeping these separate is what makes it practical to run checks inside the agent's loop.
