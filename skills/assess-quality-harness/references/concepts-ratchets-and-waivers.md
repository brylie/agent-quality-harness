<!-- Generated from site/src/content/docs/concepts/ratchets-and-waivers.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/ratchets-and-waivers/ -->

# Ratchets and waivers

Adopting rules in an existing codebase without a big cleanup first.

Most codebases already break any rule you could add. Failing every build until the code is clean means the rule never gets added. A ratchet solves this.

## Why a ratchet

A ratchet wrench turns a bolt in one direction and will not slip back. You make progress in small turns, and every turn holds.

Robert Pirsig's *Zen and the Art of Motorcycle Maintenance* (1974) is a book about quality, told partly through the work of keeping an old motorcycle running. One of its practical ideas is the "gumption trap": a setback that drains the enthusiasm you need to keep going. A big-bang cleanup is a classic gumption trap. It asks for weeks of work before anything improves, and it often stalls halfway.

A ratchet avoids the trap. Nobody has to fix everything first. Each change only has to leave the code no worse, and every small improvement locks in. Quality then grows the way Pirsig describes good work: through steady attention to the job in front of you, not a single heroic effort.

*Diagram: A ratchet only moves one way. Each measurement must be at or below the baseline; one that is worse fails. Each improvement lowers the baseline, which never goes back up.*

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
