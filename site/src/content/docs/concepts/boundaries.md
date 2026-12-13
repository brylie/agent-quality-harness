---
title: Boundaries
description: Lines that code, dependencies or agents may not cross, and how to make each one a check.
sidebar:
  order: 12
skills: [assess-quality-harness]
---

A boundary is a line that something may not cross, or may cross only in one direction. Boundaries keep a codebase understandable: you can change one side without reading the other. Agents cross them easily, because a direct import is often the shortest path to a passing test.

The classic boundary is between architectural layers. The same idea applies to threads, dependencies and the harness itself.

## Layers point one way

<svg viewBox="0 0 760 292" role="img" aria-label="Dependencies point one way. UI depends on the application layer, which depends on core. An import from core up to UI crosses the boundary and fails." style="width:100%;height:auto;font-family:inherit">
  <defs>
    <marker id="aqh-b-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker>
    <marker id="aqh-b-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-red)"/></marker>
  </defs>
  <g font-size="12.5" fill="var(--sl-color-white)">
    <rect x="40" y="20" width="400" height="60" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="64" y="47" font-size="14" font-weight="600">UI</text>
    <text x="64" y="66" fill="var(--sl-color-gray-2)">Screens, components, input</text>
    <rect x="40" y="116" width="400" height="60" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="64" y="143" font-size="14" font-weight="600">Application</text>
    <text x="64" y="162" fill="var(--sl-color-gray-2)">Use cases, coordination</text>
    <rect x="40" y="212" width="400" height="60" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="64" y="239" font-size="14" font-weight="600">Core</text>
    <text x="64" y="258" fill="var(--sl-color-gray-2)">Domain rules, no outside dependencies</text>
  </g>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none">
    <path d="M300 80 V112" marker-end="url(#aqh-b-arrow)"/>
    <path d="M300 176 V208" marker-end="url(#aqh-b-arrow)"/>
  </g>
  <text x="312" y="101" font-size="12" fill="var(--sl-color-gray-2)">imports</text>
  <text x="312" y="197" font-size="12" fill="var(--sl-color-gray-2)">imports</text>
  <path d="M440 242 H476 V50 H444" stroke="var(--sl-color-red)" stroke-width="2" stroke-dasharray="6 4" fill="none" marker-end="url(#aqh-b-bad)"/>
  <path d="M468 138 L484 154 M484 138 L468 154" stroke="var(--sl-color-red)" stroke-width="2.5"/>
  <text x="500" y="132" font-size="13" font-weight="600" fill="var(--sl-color-red-high)">Core imports UI: fails</text>
  <text x="500" y="152" font-size="12" fill="var(--sl-color-gray-2)">The check names the import</text>
  <text x="500" y="170" font-size="12" fill="var(--sl-color-gray-2)">and says where the code belongs.</text>
</svg>

Each layer may depend on the layers below it, never above. Core knows nothing about the UI, so you can test it alone and change the UI without touching it. An import from core to UI is the most common way agents break this.

## Kinds of boundaries

| Boundary | What may not cross | Typical checks |
| --- | --- | --- |
| Layers | Imports pointing up, from inner layers to outer ones | Separate packages or crates, with a check on allowed dependencies; dependency-cruiser; import-linter layer contracts; Nx module boundaries |
| Cycles | Modules that import each other, directly or through others | dependency-cruiser `no-circular`; import-linter contracts; Rust crates cannot depend on each other in a cycle |
| Public surface | Imports of a module's internals instead of its public entry point | `index` exports and private folders; Go `internal/`; Rust `pub(crate)` |
| Threads and runtimes | Blocking or allocating code reaching a real-time thread; server code in a browser bundle | Crate splits and bans; see the [real-time audio profile](/profiles/realtime-audio/) |
| Dependencies | Unapproved packages, licences or versions | cargo-deny; osv-scanner; a policy on lockfile changes |
| The harness | Agents editing the rules that judge their work: lint configs, policies, baselines, waivers | The tool gate in each agent's hooks; code owners; CI |

## The harness is a boundary too

Protected files are a boundary between the agent and the rules that judge it. Without it, every other boundary is only as strong as the agent's restraint: a failing check can be "fixed" by loosening the check. See [the agent loop](/concepts/agent-loop/) for how the tool gate enforces it, and [suppressions](/concepts/suppressions/) for the quieter ways rules get loosened.

## Making boundaries checkable

- **Let the compiler enforce it where it can.** A separate package or crate per layer means code cannot import what its package does not depend on. But a dependency is one line in a manifest, which anyone can add. So pair the split with a check on which packages may depend on which, or make the manifests protected files.
- **Otherwise, declare the rule.** Tools like dependency-cruiser and import-linter read a short list of allowed and forbidden directions.
- **Fail when a rule matches nothing.** A rule about `src/payment/` passes forever once an agent renames the folder to `src/payments/`. Check that every boundary rule still matches some files, or use a tool that fails on empty matches.
- **Explain every failure.** Say which import broke which rule, and where the code should go instead, for example "core must not import ui; move shared types to core/types." Agents fix explained failures correctly far more often.
- **Start with one boundary.** The most important layer rule in the project is enough. Add more after a real violation slips through.

## Further reading

Conceptual integrity (*The Mythical Man-Month*) and abstraction barriers (*Structure and Interpretation of Computer Programs*). See [ideas behind the harness](/background/ideas/#complexity-and-integrity).
