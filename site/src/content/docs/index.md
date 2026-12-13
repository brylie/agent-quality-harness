---
title: Agent Quality Harness
description: Deterministic checks for agent-written code, so people can review at the level of intent.
template: splash
hero:
  tagline: Agents write code faster than people can read it. Let machines check what can be checked, so people can judge what cannot.
  actions:
    - text: Why a harness
      link: /agent-quality-harness/start/why/
      icon: right-arrow
    - text: Start small
      link: /agent-quality-harness/start/first-steps/
      variant: minimal
---

## What this is

A set of guidelines, a policy catalog and agent skills for keeping agent-written code healthy. It covers complexity, architecture, specs, tests and the agent's own loop.

There is no single official setup. Every project already has some checks, and each kind of system has its own risks. A real-time audio engine, a 3D game and a desktop app for financial data need different rules. This site describes the options and their trade-offs, so you can pick what fits.

## Who it is for

- Engineers who work with coding agents and no longer read every line.
- Teams that want the same checks on every machine, in every agent session and in CI.
- Anyone adopting this in an existing codebase, one rule at a time.

## How to use it

1. Read [why a harness](/agent-quality-harness/start/why/) and the [principles](/agent-quality-harness/concepts/principles/).
2. Run the `assess` agent skill in your repository. It lists what your project already enforces and proposes the few gaps worth closing.
3. Add one check at a time. Add more only after a real failure shows you need them.
