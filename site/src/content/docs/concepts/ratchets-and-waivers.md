---
title: Ratchets and waivers
description: Adopting rules in an existing codebase without a big cleanup first.
skills: [assess-quality-harness]
---

Most codebases already break any rule you could add. Failing every build until the code is clean means the rule never gets added. A ratchet solves this.

## Why a ratchet

A ratchet wrench turns a bolt in one direction and will not slip back. You make progress in small turns, and every turn holds.

A big cleanup works the other way. It asks for weeks of work before anything improves, it competes with real work for time, and it often stops halfway. Each delay makes it harder to start again.

A ratchet asks for much less. Nobody has to fix everything first. Each change only has to leave the code no worse than before, and every small improvement locks in. Quality grows through steady attention to the work in front of you, not through one large effort.

<svg viewBox="0 0 760 256" role="img" aria-label="A ratchet only moves one way. Each measurement must be at or below the baseline; one that is worse fails. Each improvement lowers the baseline, which never goes back up." style="width:100%;height:auto;font-family:inherit">
  <path d="M60 30 V220 H720" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <text x="60" y="20" font-size="12" fill="var(--sl-color-gray-2)">Complexity, lines or suppressions</text>
  <text x="720" y="244" font-size="12" text-anchor="end" fill="var(--sl-color-gray-2)">Commits over time</text>
  <path d="M60 60 H210 V100 H430 V140 H595 V180 H720" fill="none" stroke="var(--sl-color-accent)" stroke-width="2.5"/>
  <text x="70" y="50" font-size="13" font-weight="600" fill="var(--sl-color-accent-high)">Baseline</text>
  <g fill="var(--sl-color-gray-2)">
    <circle cx="100" cy="60" r="5"/>
    <circle cx="155" cy="60" r="5"/>
    <circle cx="210" cy="100" r="5"/>
    <circle cx="265" cy="100" r="5"/>
    <circle cx="375" cy="100" r="5"/>
    <circle cx="430" cy="140" r="5"/>
    <circle cx="485" cy="140" r="5"/>
    <circle cx="540" cy="140" r="5"/>
    <circle cx="595" cy="180" r="5"/>
    <circle cx="650" cy="180" r="5"/>
    <circle cx="705" cy="180" r="5"/>
  </g>
  <circle cx="320" cy="72" r="6" fill="var(--sl-color-red)"/>
  <text x="334" y="77" font-size="13" font-weight="600" fill="var(--sl-color-red-high)">Worse than the baseline: fails</text>
  <text x="444" y="127" font-size="12" fill="var(--sl-color-gray-2)">Better: the baseline moves down</text>
</svg>

The baseline is the line. A measurement on or below it passes. A measurement above it fails, and the check says which number got worse. When the code improves, the baseline drops to match, and it does not go back up without a [waiver](#waivers).

## Ratchets

1. Measure today's numbers: complexity per function, lines per file, [suppressions](/concepts/suppressions/) per file, and so on.
2. Commit them as a baseline file.
3. Fail when new or changed code makes a number worse than its baseline.
4. When code gets better, lower the baseline. It never goes back up without a waiver.

**Who lowers the baseline?** Agents may not edit baseline files (see [the agent loop](/concepts/agent-loop/)), so the lowering needs its own path. Give the project one command that measures the code and rewrites the baseline, but refuses any number that goes up. Because it can only tighten, it is safe to run automatically: in CI after a merge to the main branch, opening a small pull request, or by a person on a schedule. Raising a number stays a waiver, reviewed by a person.

Ratchets need numbers that are stable from run to run. Line counts and complexity scores are. Timing benchmarks usually are not; use instruction counts or skip it.

## Absolute limits

A ratchet alone lets a 3,000-line file stay at 3,000 lines forever. Add generous absolute limits as a safety net, for new code only.

Keep the limits generous. Strict limits, like 20 lines per function or 3 parameters, fire constantly. Agents then split code into tiny helpers that exist only to pass the check, which makes the code harder to read.

## Waivers

Sometimes a rule is wrong for one place. A dense math function can be long without being complex. Give teams an official way to say so:

```toml
[[waiver]]
rule = "function-length"
path = "src/filters/biquad.rs"
reason = "Coefficient formulas are long but flat; splitting them hides the math."
owner = "audio-team"
expires = "2027-06-30"
```

A check enforces that every waiver has a reason, an owner and a date in the future. An expired waiver fails the build, which forces someone to look again.

## Further reading

Broken windows (*The Pragmatic Programmer*) and attending to what is in your control (*Meditations*). See [ideas behind the harness](/background/ideas/).
