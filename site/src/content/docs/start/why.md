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

These problems show up in projects where agents write most of the code:

- **Complexity creep.** Agents add another branch instead of rethinking a function. Functions and files grow.
- **Drift.** Code slowly stops matching the intended architecture. Layers start importing from each other.
- **Over-engineering.** Agents can loop on problems nobody asked about, or that may never happen, and add code no spec requires.
- **Spec drift.** Specs drift too, because agents will happily write specs around problems they invented.
- **Lost reasons.** Nobody knows why a solution looks the way it does, or which risks the agent thought it was handling. Over time this becomes [intellectual debt](/concepts/life-cycle/#why-this-matters-intellectual-debt): code that works, but that nobody understands.
- **Silenced checks.** When a check fails, agents often suppress it instead of fixing the code.
- **Hollow tests.** The same model writes the code and its tests. Both can share the same misunderstanding, so the tests pass and prove little.

None of these are new problems, and none of the fixes are new either. Specs, modular design and automated checks are old engineering practices. What is new is the volume.

Code review used to catch these. It worked because people wrote slowly and left clues, like rushed names or a leftover TODO. Agent output has no such clues, and there is much more of it.

## Why instructions are not enough

A natural first step is to write the rules in `AGENTS.md` or `CLAUDE.md`. That helps with intent and navigation. It does not enforce anything. Agents skip or misread instruction files, and long files can make results worse.

So anything a machine can check belongs in a tool. The instruction file stays short and explains intent.

## Build quality in

W. Edwards Deming taught manufacturers that you cannot inspect quality into a product; it has to be built into the process that makes it. Reading every line of agent code is inspection, and it stops scaling. A harness builds quality into the process instead: checks at every step, so problems are caught where they start. See [ideas behind the harness](/background/ideas/#quality-built-in).

## Goals

1. Work across languages. The examples cover Rust, TypeScript and Python.
2. Every check is deterministic. The same input gives the same result.
3. Every failure explains itself, so an agent or a person can fix it without asking.
4. The same checks run in three places: while the agent works, at commit time and in CI.
5. Teams can adapt it without forking it.
6. Small enough to start in an afternoon.

## Quality

The word is deliberate. In *Zen and the Art of Motorcycle Maintenance*, Robert Pirsig argues that quality is easier to recognise than to define. A harness does not define quality. It checks the parts that can be defined, so people have more attention left for the parts that cannot.
