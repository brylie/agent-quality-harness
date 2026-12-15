---
title: Why a harness
description: What goes wrong when agents write most of the code, and what a harness does about it.
sidebar:
  order: 1
---

A harness replaces line-by-line review with checks a machine runs the same way every time. People still review the specs, the rules and the overall shape of a change. The checks catch the rest.

## How we got here

Working with coding agents has moved through stages, each giving more agent work per hour of human time:

1. **Autocomplete.** The agent completes lines; you write the code.
2. **Chat.** The agent answers questions; you still write the code.
3. **Pair agent.** The agent writes a whole change in one session with you, and you review it line by line.
4. **Agent workforce.** Many sessions run in parallel, in separate worktrees, sometimes with agents reviewing each other. You review samples and outcomes.
5. **Software factory.** Most steps run automatically. People set the specs and review at key points.

Line-by-line review works up to stage 3. From stage 4, there is more code than anyone can read, so the checks have to come from somewhere else.

## What goes wrong without one

These problems show up in projects where agents write most of the code. Research is starting to measure them, and the sources below say what has been found so far.

- **Complexity creep.** Agents add another branch instead of rethinking a function. Functions and files grow. A study of open-source projects that adopted an AI coding tool found a lasting rise in code complexity and static-analysis warnings, while the speed gain faded.[^cursor-study]
- **[Drift](/concepts/drift/).** Code slowly stops matching the intended architecture. Layers start importing from each other.
- **Over-engineering.** Agents can loop on problems nobody asked about, or that may never happen, and add code no spec requires.
- **Spec drift.** Specs drift too, because agents will happily write specs around problems they invented.
- **Lost reasons.** Nobody knows why a solution looks the way it does, or which risks the agent thought it was handling. Over time this becomes [intellectual debt](/concepts/life-cycle/#why-this-matters-intellectual-debt): code that works, but that nobody understands.
- **Silenced checks.** When a check fails, an agent may suppress it, or change the test, instead of fixing the code. Researchers have measured this kind of gaming in frontier models, especially on hard tasks.[^metr-hacking][^impossiblebench] See [gaming the checks](/concepts/gaming/).
- **Hollow tests.** The same model writes the code and its tests. Both can share the same misunderstanding, so the tests pass and prove little.

None of these are new problems, and none of the fixes are new either. Specs, modular design and automated checks are old engineering practices. What is new is the volume.

Code review used to catch these. It worked because people wrote slowly and left clues, like rushed names or a leftover TODO. Agent output has no such clues, and there is much more of it.

## Why instructions are not enough

A natural first step is to write the rules in `AGENTS.md` or `CLAUDE.md`. That helps with intent. It does not enforce anything.

Agents do follow clear instructions in these files. But one study found that context files did not generally make agents more successful, and added over 20% to the cost on average. Repository overviews in particular did not help; the files were most useful for coding practices the agent could not infer from the code.[^agents-md] And the more rules a model has to follow at once, the more it drops: in one test, even the best models followed only 68% of 500 instructions. That test used simple writing instructions, not coding rules, but the trend is the same.[^ifscale] A long list of rules is the wrong tool for enforcement.

So anything a machine can check belongs in a tool. The instruction file stays short: intent, and the practices an agent cannot learn from the code.

## Feeling fast is not being fast

Agents feel fast, and the feeling can mislead. In a 2025 trial with experienced open-source developers, those allowed to use AI tools took 19% longer to finish their tasks. Afterwards, they believed AI had made them about 20% faster.[^metr-rct] Newer tools may change the numbers. The lesson stands: measure what reaches users, not how fast the work feels. See [constraints and flow](/concepts/constraints/#throughput-inventory-and-operating-expense).

## The conflict at the heart of it

Teams adopting agents often feel pulled two ways at once. The theory of constraints has a simple diagram for this, the *evaporating cloud*. It shows a shared goal, two needs that both serve it, and two actions that seem to rule each other out.

<svg viewBox="0 0 760 330" role="img" aria-label="An evaporating cloud. To deliver valuable, working software, a team must ship quickly and must keep quality high. Shipping quickly pushes toward letting agents write and merge freely. Keeping quality high pushes toward people reviewing every line. The two actions conflict. The hidden assumption is that only line-by-line review keeps quality high. Breaking it resolves the conflict: machines check what can be defined, and people review intent and design." style="width:100%;height:auto;font-family:inherit">
  <defs>
    <marker id="aqh-ec-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker>
    <marker id="aqh-ec-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-red)"/></marker>
  </defs>
  <g fill="none" stroke-width="1.5" stroke="var(--sl-color-gray-4)">
    <rect x="20" y="110" width="180" height="70" rx="8" stroke="var(--sl-color-accent)"/>
    <rect x="280" y="40" width="180" height="60" rx="8"/>
    <rect x="280" y="190" width="180" height="60" rx="8"/>
    <rect x="540" y="40" width="200" height="60" rx="8"/>
    <rect x="540" y="190" width="200" height="60" rx="8"/>
    <rect x="20" y="270" width="720" height="52" rx="8" stroke="var(--sl-color-accent)"/>
  </g>
  <g fill="none" stroke="var(--sl-color-gray-3)" stroke-width="1.75" marker-end="url(#aqh-ec-arrow)">
    <path d="M280 70L204 128"/>
    <path d="M280 220L204 162"/>
    <path d="M540 70H464"/>
    <path d="M540 220H464"/>
  </g>
  <path d="M640 106V184" fill="none" stroke="var(--sl-color-red)" stroke-width="1.75" marker-start="url(#aqh-ec-red)" marker-end="url(#aqh-ec-red)"/>
  <g text-anchor="middle" font-size="13" fill="var(--sl-color-gray-2)">
    <text x="110" y="140" font-weight="600" fill="var(--sl-color-accent-high)">Deliver valuable,</text>
    <text x="110" y="158" font-weight="600" fill="var(--sl-color-accent-high)">working software</text>
    <text x="370" y="75" fill="var(--sl-color-white)">Ship quickly</text>
    <text x="370" y="225" fill="var(--sl-color-white)">Keep quality high</text>
    <text x="640" y="66" fill="var(--sl-color-white)">Agents write and</text>
    <text x="640" y="84" fill="var(--sl-color-white)">merge freely</text>
    <text x="640" y="216" fill="var(--sl-color-white)">People review</text>
    <text x="640" y="234" fill="var(--sl-color-white)">every line</text>
    <text x="110" y="34" font-size="12">Goal</text>
    <text x="370" y="30" font-size="12">Needs</text>
    <text x="640" y="30" font-size="12">Actions</text>
  </g>
  <text x="652" y="150" font-size="12" font-weight="600" fill="var(--sl-color-red-high)">Conflict</text>
  <g font-size="12" fill="var(--sl-color-gray-2)">
    <text x="36" y="291"><tspan font-weight="600" fill="var(--sl-color-white)">Hidden assumption:</tspan><tspan> only line-by-line review keeps quality high.</tspan></text>
    <text x="36" y="310"><tspan font-weight="600" fill="var(--sl-color-accent-high)">Break it:</tspan><tspan> machines check what can be defined; people review intent and design.</tspan></text>
  </g>
</svg>

Read it from left to right. To deliver valuable, working software, a team must ship quickly, and it must keep quality high. Shipping quickly pushes toward letting agents write and merge freely. Keeping quality high pushes toward a person reading every line. Both cannot happen at once, so teams usually compromise, and get some of each problem.

The cloud "evaporates" when you find the assumption that holds the conflict in place. Here it is that only line-by-line review keeps quality high. Drop that assumption, and the conflict goes with it: machines check everything that can be defined, and people spend their review on intent, design and outcomes. That is what a harness is. See [constraints and flow](/concepts/constraints/).

## Build quality in

W. Edwards Deming taught manufacturers that you cannot inspect quality into a product; it has to be built into the process that makes it.[^deming] Reading every line of agent code is inspection, and it stops scaling. A harness builds quality into the process instead: checks at every step, so problems are caught where they start. See [ideas behind the harness](/background/ideas/#quality-built-in).

## Goals

1. Work across languages. The examples cover Rust, TypeScript and Python.
2. Every check is deterministic. The same input gives the same result.
3. Every failure explains itself, so an agent or a person can fix it without asking.
4. The same checks run in three places (agent [hooks](/concepts/terms/#hook), git hooks and CI), across the five [gates](/concepts/terms/#the-gates).
5. Teams can adapt it without forking it.
6. Small enough to start in an afternoon.

## Quality

The word is deliberate. In *Zen and the Art of Motorcycle Maintenance*, Robert Pirsig argues that quality is easier to recognize than to define.[^pirsig] A harness does not define quality. It checks the parts that can be defined, so people have more attention left for the parts that cannot.

[^cursor-study]: Hao He, Courtney Miller, Shyam Agarwal, Christian Kästner and Bogdan Vasilescu, [Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects](https://arxiv.org/abs/2511.04427), MSR 2026.
[^metr-hacking]: Sydney Von Arx, Lawrence Chan and Beth Barnes, [Recent Frontier Models Are Reward Hacking](https://metr.org/blog/2025-06-05-recent-reward-hacking/), METR, 2025.
[^impossiblebench]: Ziqian Zhong, Aditi Raghunathan and Nicholas Carlini, [ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases](https://arxiv.org/abs/2510.20270), 2025.
[^agents-md]: Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev and Martin Vechev, [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988), 2026.
[^ifscale]: Daniel Jaroslawicz, Brendan Whiting, Parth Shah and Karime Maamari, [How Many Instructions Can LLMs Follow at Once?](https://arxiv.org/abs/2507.11538), 2025.
[^metr-rct]: Joel Becker, Nate Rush, Elizabeth Barnes and David Rein, [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089), METR, 2025. METR has since said newer tools may give different results.
[^deming]: W. Edwards Deming, *Out of the Crisis*, MIT Center for Advanced Engineering Study, 1986; reissued by MIT Press. Summary: Wikipedia, [W. Edwards Deming](https://en.wikipedia.org/wiki/W._Edwards_Deming).
[^pirsig]: Robert M. Pirsig, *Zen and the Art of Motorcycle Maintenance*, William Morrow, 1974. Summary: Wikipedia, [Zen and the Art of Motorcycle Maintenance](https://en.wikipedia.org/wiki/Zen_and_the_Art_of_Motorcycle_Maintenance).
