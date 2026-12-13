---
title: Ideas behind the harness
description: The books and ideas this harness borrows from, and how each one shows up in practice.
sidebar:
  order: 1
---

Little in this harness is new. Most of it comes from ideas that engineers have discussed for decades, applied to a new situation: code written faster than people can read it.

This page traces those ideas to their sources, for readers who want to go deeper. The summaries are our own words. Read the books for the authors' versions, which are richer than any summary. Many of them appear on [HackerBooks' list of the books most recommended on Hacker News](https://hackerbooks.org/top), which is a good place to find more.

## Quality and attention

**[Zen and the Art of Motorcycle Maintenance](https://hackerbooks.org/book/zen-and-the-art-of-motorcycle-maintenance)**, Robert Pirsig. Quality is easier to recognize than to define. The harness does not try to define it. It checks the parts that can be defined, so people have attention left for the parts that cannot.

**[Thinking, Fast and Slow](https://hackerbooks.org/book/thinking-fast-and-slow)**, Daniel Kahneman. We think in two modes: fast and intuitive, and slow and deliberate. Fast thinking trusts what looks familiar and fluent, and agent code always looks fluent. So the harness gives fast, mechanical checking to machines, and saves people's slow thinking for the spec and the review. See [the life cycle](/concepts/life-cycle/).

**[Meditations](https://hackerbooks.org/book/meditations-by-marcus-aurelius)**, Marcus Aurelius. Focus on what is in your control, and do the task in front of you well. A ratchet works the same way: no one has to fix the whole codebase, only leave their own change better. See [ratchets](/concepts/ratchets-and-waivers/).

## Complexity and integrity

**[Code Complete](https://hackerbooks.org/book/code-complete)**, Steve McConnell. Managing complexity is the central technical job in software. Every other technique serves it. This is why complexity metrics sit near the start of the harness. See [complexity](/concepts/complexity/).

**[The Mythical Man-Month](https://hackerbooks.org/book/the-mythical-man-month)**, Frederick Brooks. Adding people to a late project makes it later, because communication costs grow faster than the team. And a system needs conceptual integrity: one coherent design, not many good ideas bolted together. Both apply to agents. More parallel agents do not make a project faster on their own, and without enforced [boundaries](/concepts/boundaries/), each agent's local choices erode the design.

**[Clean Code](https://hackerbooks.org/book/clean-code)**, Robert C. Martin. Small, clearly named units are easier to read and change. The harness borrows the aim, not strict size rules: fixed small limits push agents into splitting code into pointless helpers.

**[Structure and Interpretation of Computer Programs](https://hackerbooks.org/book/structure-and-interpretation-of-computer-programs)**, Abelson and Sussman. Abstraction barriers let you use a part of a system without knowing how it works inside. The harness's [boundaries](/concepts/boundaries/) are abstraction barriers that a machine can enforce.

**[The Architecture of Open Source Applications](https://hackerbooks.org/book/the-architecture-of-open-source-applications)**, edited by Amy Brown and Greg Wilson. Real systems, described by the people who built them. A good source of examples for where to draw boundaries, and why.

## Small steps and habits

**[The Pragmatic Programmer](https://hackerbooks.org/book/the-pragmatic-programmer)**, Andy Hunt and Dave Thomas. One broken window left unrepaired invites more, until neglect becomes normal. A silenced check or a stale suppression is a broken window. This is why [suppressions](/concepts/suppressions/) stay visible and ratchets never move back.

**[The Lean Startup](https://hackerbooks.org/book/the-lean-startup)**, Eric Ries. Build, measure, learn, in small batches. Learn from evidence, not assumptions. The harness grows the same way: add a check after a real failure, measure whether it helps, and remove it if it does not. See [principles](/concepts/principles/).

## Specs and correctness

**[How to Design Programs](https://hackerbooks.org/book/how-to-design-programs)**, Felleisen, Findler, Flatt and Krishnamurthi. A design recipe: state the purpose, write examples, then write the code, and let the examples become tests. This is spec-first development in miniature, and the root of [spec traceability](/concepts/spec-traceability/).

**[The Art of Computer Programming](https://hackerbooks.org/book/the-art-of-computer-programming)**, Donald Knuth. Careful, precise reasoning about what code does. Knuth also once warned that a proof of correctness does not replace running the code. Proofs, contracts and tests check different things, and the strongest assurance uses more than one.

## Loops and self-reference

**[Gödel, Escher, Bach](https://hackerbooks.org/book/godel-escher-bach)** and **I Am a Strange Loop**, Douglas Hofstadter. Systems that refer to themselves, and loops that pass through several levels and arrive back where they started. Gödel showed that any rich enough formal system contains truths it cannot prove about itself.

Two ideas follow for the harness, by analogy. First, no set of checks can capture everything that quality means; people stay in the loop for the rest. Second, the harness is itself a loop: it judges the code, and what slips through changes the harness. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).

## People and teams

**[Peopleware](https://hackerbooks.org/book/peopleware)**, Tom DeMarco and Timothy Lister. Most problems in software projects are human, not technical. Interruptions break the focus that good work needs. A noisy check is an interruption, so checks that cry wolf get fixed or removed, and fast checks keep feedback inside the flow of work.

## Clarity

**[The Elements of Style](https://hackerbooks.org/book/the-elements-of-style)**, William Strunk Jr. and E. B. White. Cut words that add nothing. Prefer the concrete, the definite and the active. This shapes how the site is written, and how every check's failure message reads. See [writing docs](/contributing/writing-docs/).

**[Don't Make Me Think](https://hackerbooks.org/book/dont-make-me-think)**, Steve Krug. Good design is self-evident: people should not have to puzzle over what to do next. A failure message should be the same: what is wrong, why, and what to do, with no puzzling.
