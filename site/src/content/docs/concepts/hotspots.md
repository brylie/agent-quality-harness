---
title: Hotspots
description: A few files cause most of the trouble. Version control already records which ones. How to find hotspots with git, what agents add to them, and what to do about them.
skills: [assess-quality-harness]
---

Problems in a codebase do not spread evenly. They gather in a few files. Adam Tornhill calls these *hotspots*: code that is both complex and changed often.[^tornhill] Complex code that nobody touches costs little. Simple code that changes every day costs little too. The cost is where the two meet, because every change there is slow and risky.

<svg viewBox="0 0 760 320" role="img" aria-label="Files plotted by how often they change and how complex they are. Most files sit low or to the left. The few in the top-right corner, complex and changed often, are the hotspots: every change there is slow and risky, so they repay attention first." style="width:100%;height:auto;font-family:inherit">
  <rect x="400" y="30" width="320" height="130" fill="var(--sl-color-accent-low)"/>
  <path d="M400 30V280M80 160H720" fill="none" stroke="var(--sl-color-accent)" stroke-width="1.5" stroke-dasharray="6 5"/>
  <path d="M80 30V280H720" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <g fill="var(--sl-color-gray-3)"><circle cx="130" cy="250" r="5"/><circle cx="170" cy="230" r="5"/><circle cx="210" cy="262" r="5"/><circle cx="260" cy="240" r="5"/><circle cx="300" cy="255" r="5"/><circle cx="350" cy="225" r="5"/><circle cx="150" cy="190" r="5"/><circle cx="230" cy="200" r="5"/><circle cx="120" cy="120" r="5"/><circle cx="190" cy="95" r="5"/><circle cx="280" cy="140" r="5"/><circle cx="470" cy="250" r="5"/><circle cx="540" cy="235" r="5"/><circle cx="610" cy="260" r="5"/><circle cx="660" cy="245" r="5"/><circle cx="500" cy="215" r="5"/><circle cx="580" cy="200" r="5"/></g>
  <g fill="var(--sl-color-accent)"><circle cx="520" cy="128" r="6"/><circle cx="600" cy="102" r="6"/><circle cx="660" cy="140" r="6"/><circle cx="555" cy="112" r="6"/></g>
  <g font-size="12" fill="var(--sl-color-gray-2)">
    <text x="710" y="52" text-anchor="end" font-size="14" font-weight="600" fill="var(--sl-color-accent-high)">Hotspots</text>
    <text x="710" y="70" text-anchor="end" fill="var(--sl-color-accent-high)">complex and changed often</text>
    <text x="96" y="52" font-weight="600" fill="var(--sl-color-white)">Complex but stable</text>
    <text x="96" y="70">costly only when touched</text>
    <text x="710" y="296" text-anchor="end">Changed more often</text>
    <text x="80" y="296">Changed rarely</text>
    <text x="70" y="40" text-anchor="end">More</text>
    <text x="70" y="56" text-anchor="end">complex</text>
    <text x="70" y="270" text-anchor="end">Simpler</text>
  </g>
</svg>

A hotspot is a [hazard](/concepts/hazards/), not a failure. Nothing is broken yet. The system is in a state where the next bad day, a rushed fix or a busy week, is more likely to turn into a bug.

## Kinds of hotspot

- **Complex and changed often.** Tornhill's original hotspot. Each change is expensive, and there are many of them.
- **High churn.** A file rewritten again and again often has no clear owner or design. Agents keep reshaping it to fit each new task.
- **Merge-conflict zones.** A file that parallel agents in separate worktrees all edit, such as a central registry, a routes file or a shared config. Each conflict costs a resolution, and resolutions are where mistakes slip in.
- **Files that change together.** Tornhill also looks for *logical coupling*: files that keep changing in the same commits, even when neither imports the other. It points to a hidden dependency, or to one concept split across several places.
- **Critical paths with a bug history.** Code where past bugs were severe deserves more checks than code where a bug is cheap.

## Finding them with git

Version control already records most of this. A few commands give a first picture. Look at a recent window, such as the last six months, because old history may describe code that no longer exists. Leave out generated files and lock files.

How often each file changed:

```sh
git log --since=6.months --format= --name-only | sort | uniq -c | sort -rn | head -20
```

How many lines each file gained and lost, a measure of churn:

```sh
git log --since=6.months --format= --numstat \
  | awk '{ churn[$3] += $1 + $2 } END { for (f in churn) print churn[f], f }' \
  | sort -rn | head -20
```

Files that needed a hand-made fix in a merge, a sign of conflicts. With `--cc`, git lists only the files where the merge result differs from every parent:

```sh
git log --since=6.months --merges --format= --cc --name-only | sort | uniq -c | sort -rn
```

This only works where branches are merged with merge commits. With rebase or squash merges, conflicts leave no trace in history, so count them where they happen instead: in the agent's session log or the CI log.

Files touched by bug fixes, if commit messages say so:

```sh
git log --since=6.months -i --grep=fix --format= --name-only | sort | uniq -c | sort -rn | head -20
```

Then rank the most-changed files by complexity, using the tool the project already has (see [complexity](/concepts/complexity/)). A file near the top of both lists is a hotspot. Lines of code are a rough stand-in when no complexity tool is set up.

For logical coupling and more detailed analysis, Tornhill's open-source tool code-maat reads a git log and reports change coupling, churn and ownership. His company's product, CodeScene, builds on the same ideas.

## A report, not a gate

A hotspot is not a mistake in the current change, so it should not fail a commit. It fits a report: run weekly or on demand, read by people, used to choose where to act. An agent can produce it with the commands above and a short summary of the top files, with a reason for each.

## What to do about a hotspot

- **Refactor where change is frequent.** Design work pays back most in code that keeps changing. See [tactical and strategic work](/concepts/tactical-and-strategic/).
- **Split shared files.** A central registry that every change edits can often become one entry per file, so parallel work stops colliding.
- **Order the work.** When several agents need the same file, run those tasks one after another instead of in parallel. A short queue costs less than repeated conflicts.
- **Add checks where the risk is.** A critical hotspot can earn a stricter complexity limit, more tests, or [mutation testing](/concepts/terms/#mutation-testing), while the rest of the code stays lighter.
- **Give it an owner.** A file with no owner drifts. Someone who cares about its design reviews changes to it.

Hotspots are also where [drift](/concepts/drift/) gathers first, so watch the trend: a file that climbs the list month after month needs attention before it reaches the top.

[^tornhill]: Adam Tornhill, [Code as a Crime Scene](https://accu.org/journals/overload/21/117/tornhill_1835), *Overload* 117, October 2013. Expanded in his book *Your Code as a Crime Scene*, Pragmatic Bookshelf.
