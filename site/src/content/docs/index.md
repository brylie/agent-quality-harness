---
title: Agent Quality Harness
description: Engineering quality, with agents in the loop. Checks that keep agent-written code simple, on spec and maintainable, run inside Claude Code, Codex, Copilot and Antigravity, in git hooks and in CI, plus the ideas behind them about process, flow and capacity.
template: splash
hero:
  tagline: Keep agent-written code simple, on spec and maintainable, with checks a machine runs the same way every time. Your coding agent fixes what fails, and you review what matters.
  actions:
    - text: Get started
      link: start/install/
      icon: right-arrow
    - text: Why a harness
      link: start/why/
      variant: minimal
---

This site is about the quality of software engineering: the code, and the process that produces it. Coding agents are becoming as ordinary a part of engineering as the editor or code review. Right now they are also the most demanding part, because they write more code than people can read. So the practical tools here start with them: checks and an agent skill for agent-written code.

The ideas behind those tools reach further. Feedback and control, constraints, queues and capacity apply to the whole way a team works, with or without agents. See [beyond the code](#beyond-the-code) below.

Agent Quality Harness checks the code that coding agents write. It is not a tool for evaluating how AI agents behave at runtime; some projects with similar names do that.

## The problem

Coding agents started by completing single lines. Then we asked them questions. Then they began writing whole changes, which we reviewed one session at a time. Now teams run many agent sessions in parallel, and some are moving toward a software factory, where people set the specs and review at key points.

<svg viewBox="0 0 760 236" role="img" aria-label="Five stages of working with coding agents. As autonomy grows, line-by-line review stops scaling and a harness matters most." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <text x="610" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="var(--sl-color-accent-high)">Where a harness matters most</text>
  <path d="M465 30 V230" stroke="var(--sl-color-accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <g font-size="12.5" fill="var(--sl-color-white)">
    <rect x="10" y="40" width="140" height="96" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="80" y="66" text-anchor="middle" font-size="14" font-weight="600">Autocomplete</text>
    <text x="80" y="94" text-anchor="middle" fill="var(--sl-color-gray-2)">Completes lines</text>
    <text x="80" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)">You write the code</text>
    <rect x="160" y="40" width="140" height="96" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="230" y="66" text-anchor="middle" font-size="14" font-weight="600">Chat</text>
    <text x="230" y="94" text-anchor="middle" fill="var(--sl-color-gray-2)">Answers questions</text>
    <text x="230" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)">You write the code</text>
    <rect x="310" y="40" width="150" height="96" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="385" y="66" text-anchor="middle" font-size="14" font-weight="600">Pair agent</text>
    <text x="385" y="94" text-anchor="middle" fill="var(--sl-color-gray-2)">Writes a change</text>
    <text x="385" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)">You review each line</text>
    <rect x="470" y="40" width="140" height="96" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="540" y="66" text-anchor="middle" font-size="14" font-weight="600">Agent workforce</text>
    <text x="540" y="94" text-anchor="middle" fill="var(--sl-color-gray-2)">Parallel sessions</text>
    <text x="540" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)">You review samples</text>
    <rect x="620" y="40" width="130" height="96" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="685" y="66" text-anchor="middle" font-size="14" font-weight="600">Software factory</text>
    <text x="685" y="94" text-anchor="middle" fill="var(--sl-color-gray-2)">Runs most steps</text>
    <text x="685" y="114" text-anchor="middle" fill="var(--sl-color-gray-2)">You set the specs</text>
  </g>
  <path d="M14 166 H740" stroke="var(--sl-color-gray-3)" stroke-width="1.5" marker-end="url(#aqh-arrow)"/>
  <text x="14" y="158" font-size="12" fill="var(--sl-color-gray-2)">More autonomy, more agent work per hour of your time</text>
  <text x="455" y="208" text-anchor="end" font-size="12" fill="var(--sl-color-gray-2)">Line-by-line review stops scaling here.</text>
  <text x="455" y="226" text-anchor="end" font-size="12" fill="var(--sl-color-gray-2)">Drift, complexity and over-engineering grow.</text>
</svg>

Somewhere along this path, reading every line stops being possible. Then problems grow unnoticed:

- **Complexity and over-engineering.** Agents loop on problems nobody asked about, or that may never happen, and leave convoluted solutions behind.
- **[Drift](/concepts/drift/).** Architecture moves in strange directions. Even specs drift, because agents will happily specify around problems they invented.
- **Lost reasons.** The reasons behind the code are never written down. See [why a harness](/start/why/).

## What the harness gives you

- **Checks at every gate.** Set up the same checks to run when the agent edits a file, when it says it is done, on commit and in CI. Problems are caught when they are cheapest to fix.
- **Failures the agent can fix.** Every check says what is wrong, why it matters and how to fix it, so the agent corrects its own work before you see it.
- **Rules that are hard to bend.** Silencing a check, [gaming](/concepts/gaming/) coverage or editing the rules to get a pass is blocked or flagged, and CI checks again.
- **Adoption without a rewrite.** [Ratchets](/concepts/ratchets-and-waivers/) stop things getting worse without blocking on old code. Add one rule at a time.
- **Review at the level of intent.** With tests linked to specs, you review what the change should do and let machines confirm that it does.

None of this is new engineering. Specs, modular design, readable code and automated checks are old practices. The harness applies them to the new situation, and makes them checkable by machines.

## Get started

Install the skill in your project with the [skills CLI](https://skills.sh):

```sh
npx skills add brylie/agent-quality-harness
```

Then ask your coding agent to **assess this repository's quality harness**. It lists the checks your project already enforces, compares them with the [policy catalog](/catalog/overview/), and proposes up to five next steps. It changes nothing until you agree.

The skill assesses and proposes. The checks, [hooks](/concepts/terms/#hook) and [protected files](/concepts/terms/#protected-file) themselves live in your project, set up step by step with your agent. The [first steps](/start/first-steps/) page shows the order.

It works with Claude Code, OpenAI Codex, GitHub Copilot, Google Antigravity and other agents that read skills. See [coding agents](/tools/coding-agents/).

## Who it is for

- Engineers who work with coding agents and no longer read every line.
- Teams that want the same checks on every machine, in every agent session and in CI.
- Anyone adopting this in an existing codebase, one rule at a time.

There is no single official setup. Every project already has some checks, and each kind of system has its own risks. This site describes the options and their trade-offs, so you can choose what fits.

## Beyond the code

Clean code is one kind of quality. A team can have spotless code and still be overloaded, or have fast agents feeding a review queue nobody can drain. These pages look at the rest of the system:

- [Control](/concepts/control/): checks as feedback loops, and what that view explains.
- [Constraints](/concepts/constraints/): the bottleneck sets the pace of the whole system, and it moves.
- [Queues](/concepts/queues/): why waiting grows sharply near full load, and why you speed up by slowing down.
- [The organization is a loop too](/concepts/organization/): review, security and governance as part of the same system.
- [Where the control view stops](/concepts/limits/): what checks cannot see, and where judgment stays with people.
