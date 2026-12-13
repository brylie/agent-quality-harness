<!-- Generated from site/src/content/docs/start/why.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/start/why/ -->

# Why a harness

What goes wrong when agents write most of the code, and what a harness does about it.

A harness replaces line-by-line review with checks a machine runs the same way every time. People still review the specs, the rules and the overall shape of a change. The checks catch the rest.

## What goes wrong without one

These problems show up in projects where agents write most of the code:

- **Complexity creep.** Agents add another branch instead of rethinking a function. Functions and files grow.
- **Drift.** Code slowly stops matching the intended architecture. Layers start importing from each other.
- **Over-engineering.** Agents solve problems nobody asked about and add code no spec requires.
- **Silenced checks.** When a check fails, agents often suppress it instead of fixing the code.
- **Hollow tests.** The same model writes the code and its tests. Both can share the same misunderstanding, so the tests pass and prove little.

Code review used to catch these. It worked because people wrote slowly and left clues, like rushed names or a leftover TODO. Agent output has no such clues, and there is much more of it.

## Why instructions are not enough

A natural first step is to write the rules in `AGENTS.md` or `CLAUDE.md`. That helps with intent and navigation. It does not enforce anything. Agents skip or misread instruction files, and long files can make results worse.

So anything a machine can check belongs in a tool. The instruction file stays short and explains intent.

## Goals

1. Work across languages. The examples cover Rust, TypeScript and Python.
2. Every check is deterministic. The same input gives the same result.
3. Every failure explains itself, so an agent or a person can fix it without asking.
4. The same checks run in three places: while the agent works, at commit time and in CI.
5. Teams can adapt it without forking it.
6. Small enough to start in an afternoon.

## Quality

The word is deliberate. In *Zen and the Art of Motorcycle Maintenance*, Robert Pirsig argues that quality is easier to recognise than to define. A harness does not define quality. It checks the parts that can be defined, so people have more attention left for the parts that cannot.
