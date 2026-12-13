<!-- Generated from site/src/content/docs/concepts/ratchets-and-waivers.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/ratchets-and-waivers/ -->

# Ratchets and waivers

Adopting rules in an existing codebase without a big cleanup first.

Most codebases already break any rule you could add. Failing every build until the code is clean means the rule never gets added. A ratchet solves this.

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
