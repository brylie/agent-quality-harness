---
title: Drift
description: How small, reasonable changes add up to a codebase nobody intended, and how the harness holds the line.
sidebar:
  order: 14
skills: [assess-quality-harness]
---

Drift is the slow movement of a system away from what anyone intended. No single change causes it. Each change looks fine on its own: it passes its tests, solves its task and reads well. Together, they move the code, the architecture and even the specs somewhere nobody chose.

<svg viewBox="0 0 760 240" role="img" aria-label="Drift. Each change moves the code a little away from the intended design and looks fine on its own, but the small steps add up to a large gap." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-d-gap" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-red)"/></marker></defs>
  <path d="M60 60 H690" stroke="var(--sl-color-accent)" stroke-width="2" stroke-dasharray="7 5" fill="none"/>
  <text x="60" y="44" font-size="13" font-weight="600" fill="var(--sl-color-accent-high)">Intended design</text>
  <path d="M60 60 L130 68 L200 79 L270 92 L340 107 L410 124 L480 142 L550 161 L620 181 L690 202" stroke="var(--sl-color-gray-3)" stroke-width="2" fill="none"/>
  <g fill="var(--sl-color-gray-2)">
    <circle cx="130" cy="68" r="4.5"/><circle cx="200" cy="79" r="4.5"/><circle cx="270" cy="92" r="4.5"/>
    <circle cx="340" cy="107" r="4.5"/><circle cx="410" cy="124" r="4.5"/><circle cx="480" cy="142" r="4.5"/>
    <circle cx="550" cy="161" r="4.5"/><circle cx="620" cy="181" r="4.5"/><circle cx="690" cy="202" r="4.5"/>
  </g>
  <text x="70" y="140" font-size="12" fill="var(--sl-color-gray-2)">Each change looks fine on its own</text>
  <text x="70" y="158" font-size="12" fill="var(--sl-color-gray-2)">and passes its checks</text>
  <path d="M712 66 V196" stroke="var(--sl-color-red)" stroke-width="2" fill="none" marker-start="url(#aqh-d-gap)" marker-end="url(#aqh-d-gap)"/>
  <text x="722" y="136" font-size="13" font-weight="600" fill="var(--sl-color-red-high)">Drift</text>
</svg>

The gap at the end is drift. Nobody decided it, and no check that looks at one change at a time can see it.

## Why agents drift

- **Local optimization.** An agent solves the task in front of it. It rarely steps back to ask whether the solution fits the whole. The fastest local fix, such as a direct import across a layer, is often the one that erodes the design.
- **Imitation.** Agents copy the patterns they find nearby. One shortcut in the codebase becomes the template for the next ten.
- **Chance.** The same request can produce different code on different runs. Most variations are harmless, but they accumulate, and a lucky pass is easy to mistake for a sound design.
- **Agreeable output.** Agents tend to go along with the direction they are given, and their output always looks fluent. A team can end up in a comfortable loop where nothing challenges the direction, and the specs themselves drift around problems the agents invented.

## Normalization of deviance

The sociologist Diane Vaughan studied how the Challenger disaster happened.[^vaughan] She described the *normalization of deviance*: a small departure from the rules causes no harm, so it becomes acceptable, and the next departure starts from there. Each step is reasonable. The sum is not.

Codebases do the same. One suppression, one skipped test, one file that grew past its limit, each with a good reason. Soon they are simply how things are.

## How the harness holds the line

- **Baselines and ratchets** turn the intended design into numbers that cannot quietly get worse. See [ratchets and waivers](/concepts/ratchets-and-waivers/).
- **Boundaries** encode the architecture as rules, so the shortcut fails instead of becoming the template. See [boundaries](/concepts/boundaries/).
- **Visible suppressions and expiring waivers** keep exceptions from becoming normal. See [suppressions](/concepts/suppressions/).
- **Refactoring as its own change** keeps restructuring visible, with the tests as proof. See [refactor or change behavior](/concepts/refactor-or-change/).
- **Deterministic checks** give the same answer every time. The agent may vary from run to run; the standard does not.
- **Trends over time** show what single changes hide. Track complexity, suppressions and coverage per week, not only per pull request.
- **People in the outer loop** look at the whole, not the change. Spec review and periodic review with fresh eyes catch drift that every check passed. See [the life cycle](/concepts/life-cycle/).

## Hotspots

Drift does not spread evenly. It gathers in a few places. Adam Tornhill calls them *hotspots*: code that is both complex and changed often. Version control already records where they are. He also looks for *logical coupling*, files that keep changing in the same commits even when neither imports the other.[^tornhill]

Agentic work adds new kinds of hotspot:

- **Merge-conflict zones.** A file that parallel agents in separate worktrees all edit, such as a central registry, a routes file or a shared config. Each conflict costs a resolution, and resolutions are where mistakes slip in.
- **High churn.** A file rewritten again and again often has no clear owner or design. The agent keeps reshaping it to fit each new task.
- **Critical paths with a bug history.** Code where past bugs were severe deserves more checks than code where a bug is cheap.

A hotspot is a hazard, not a failure. Nothing is broken yet. That is why it fits a report, not a gate. Run it weekly or on demand, and use it to choose what to refactor, to split a shared file, or to add a stricter check where the risk is. An agent can produce the report from the history with a few commands, for example by counting how often each file changed (`git log --format= --name-only`) and ranking those counts against complexity. See [hazards, not only accidents](/concepts/control/#hazards-not-only-accidents).

## Drift is not all bad

Some drift is learning: the code moves because the team found a better design. The goal is not to freeze the system. It is to make change deliberate. When the design should move, move it on purpose, update the boundaries and baselines, and record why.

## Further reading

*Drift into Failure* (Sidney Dekker), *The Challenger Launch Decision* (Diane Vaughan) and *Fooled by Randomness* (Nassim Nicholas Taleb). See [ideas behind the harness](/background/ideas/#systems-flow-and-drift).

[^vaughan]: Diane Vaughan, *The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA*, University of Chicago Press, 1996. Summary: Wikipedia, [Normalization of deviance](https://en.wikipedia.org/wiki/Normalization_of_deviance).
[^tornhill]: Adam Tornhill, [Code as a Crime Scene](https://accu.org/journals/overload/21/117/tornhill_1835), *Overload* 117, October 2013. Expanded in his book *Your Code as a Crime Scene*, Pragmatic Bookshelf.
