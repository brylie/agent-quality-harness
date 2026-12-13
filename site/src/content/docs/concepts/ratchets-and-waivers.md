---
title: Ratchets and waivers
description: Adopting rules in an existing codebase without a big cleanup first.
sidebar:
  order: 4
skills: [assess-quality-harness]
---

Most codebases already break any rule you could add. Failing every build until the code is clean means the rule never gets added. A ratchet solves this.

## Why a ratchet

A ratchet wrench turns a bolt in one direction and will not slip back. You make progress in small turns, and every turn holds.

Robert Pirsig's *Zen and the Art of Motorcycle Maintenance* (1974) is a book about quality, told partly through the work of keeping an old motorcycle running. One of its practical ideas is the "gumption trap": a setback that drains the enthusiasm you need to keep going. A big-bang cleanup is a classic gumption trap. It asks for weeks of work before anything improves, and it often stalls halfway.

A ratchet avoids the trap. Nobody has to fix everything first. Each change only has to leave the code no worse, and every small improvement locks in. Quality then grows the way Pirsig describes good work: through steady attention to the job in front of you, not a single heroic effort.

<svg viewBox="0 0 760 256" role="img" aria-label="A ratchet only moves one way. Each measurement must be at or below the baseline; one that is worse fails. Each improvement lowers the baseline, which never goes back up." style="width:100%;height:auto;font-family:inherit">
  <g stroke="var(--sl-color-gray-4)" stroke-width="1.5" fill="none">
    <path d="M60 30 V220 H720"/>
  </g>
  <text x="60" y="20" font-size="12" fill="var(--sl-color-gray-2)">Complexity, lines or suppressions</text>
  <text x="720" y="244" font-size="12" text-anchor="end" fill="var(--sl-color-gray-2)">Commits over time</text>
  <path d="M60 60 H240 V110 H430 V150 H600 V180 H720" fill="none" stroke="var(--sl-color-accent)" stroke-width="2.5"/>
  <text x="70" y="50" font-size="13" font-weight="600" fill="var(--sl-color-accent-high)">Baseline</text>
  <g fill="var(--sl-color-gray-2)">
    <circle cx="110" cy="62" r="5"/><circle cx="180" cy="60" r="5"/><circle cx="240" cy="110" r="5"/>
    <circle cx="300" cy="112" r="5"/><circle cx="400" cy="110" r="5"/><circle cx="430" cy="150" r="5"/>
    <circle cx="500" cy="152" r="5"/><circle cx="560" cy="150" r="5"/><circle cx="600" cy="180" r="5"/>
    <circle cx="660" cy="182" r="5"/><circle cx="705" cy="180" r="5"/>
  </g>
  <circle cx="350" cy="78" r="6" fill="var(--sl-color-red)"/>
  <text x="364" y="76" font-size="13" font-weight="600" fill="var(--sl-color-red-high)">Worse than the baseline: fails</text>
  <text x="442" y="136" font-size="12" fill="var(--sl-color-gray-2)">Better: the baseline moves down</text>
</svg>

The baseline is the line. A measurement on or below it passes. A measurement above it fails, and the check says which number got worse. When the code improves, the baseline drops to match, and it does not go back up without a [waiver](#waivers).

## Ratchets

1. Measure today's numbers: complexity per function, lines per file, suppressions per file, and so on.
2. Commit them as a baseline file.
3. Fail when new or changed code makes a number worse than its baseline.
4. When code gets better, lower the baseline. It never goes back up without a waiver.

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
