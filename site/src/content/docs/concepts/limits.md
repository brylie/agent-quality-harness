---
title: Where the control view stops
description: Control loops are good at building the thing right. They cannot tell you whether it is the right thing, and quality does not live only in the code.
---

Much of this site treats software development as a set of control loops: set a goal, measure, compare, correct. That view is useful, and it has limits. Being clear about them makes the rest of the site more trustworthy, and tells you when to step outside the harness.

The control view quietly assumes two things. First, that there is a clear target, and better loops will hit it. Second, that quality lives in things we can check: code, tests, docs. Both are only partly true.

## When the target is not clear

Horst Rittel and Melvin Webber described *wicked problems*: problems that cannot be fully defined in advance, where people want different things, and where there is no single right answer, only better and worse trade-offs.[^wicked] Deciding what software should do is often a wicked problem. A control loop needs a target. Finding the target is a different kind of work.

Dave Snowden's Cynefin framework makes a related point.[^cynefin] In ordered situations, cause and effect repeat, and you can measure, compare and correct. In complex ones, people and systems change each other as you act, and cause and effect are clear only looking back. There, small experiments that teach you something beat tight control toward a fixed target.

## When quality lives in people

In 1985, Peter Naur argued that the real product of programming is not the code, but the *theory* the programmers hold: their understanding of how the program relates to the world it serves.[^naur] Code and documents can remind people of that theory, but cannot hold it on their own. When the people who held it leave, the program becomes hard to change well, even if every test passes.

That is the deepest risk of agent-written code. A team can build a large, clean, fully checked codebase that no one understands. The harness can keep the code simple enough to understand. It cannot do the understanding. See [intellectual debt](/concepts/life-cycle/#why-this-matters-intellectual-debt) and [oversight people can do](/concepts/oversight/).

## When variation is useful

Lean manufacturing treats variation as waste. In software, some variation is how teams learn: trying an idea, adapting when the rules do not fit the situation. Safety research calls this *Safety-II*: things usually go right because people adjust to conditions, not only because they follow rules.[^safety-ii] David Woods adds that resilience, the ability to stretch when surprises exceed the plan, depends on slack: spare time, skill and people.[^woods] Squeezing out all slack for efficiency removes it, slowly, without anyone deciding to.[^rasmussen]

For agent loops, this suggests a different goal from "never regress". Aim for a system that recovers: small regressions are allowed as long as they are measured, noticed quickly and easy to revert. Jon Nen calls this goal *meta-stability*.[^nen] It trades a little correctness at any one moment for a system that keeps adapting.

## Where each view fits

| | Where control loops fit | Where they stop |
| --- | --- | --- |
| **The target** | Clear rules: types, formats, boundaries, regression tests, security rules | Unclear needs, competing trade-offs, shifting direction |
| **Variation** | Noise to remove: style drift, flaky tests, broken schemas | A source of learning and adaptation |
| **Where quality lives** | In artifacts: code, tests, checks | In people's understanding of the system |
| **Slack** | Waste to cut | Reserve capacity for surprises and learning |

So use the harness hard where the target is clear and the result can be checked. Step outside it for discovery, design and deep understanding: talk to users, run small experiments, keep people building and reading code, and protect the slack that lets a team recover when reality changes.

## Further reading

"Dilemmas in a General Theory of Planning" (Rittel and Webber), "Programming as Theory Building" (Naur), the Cynefin framework (Snowden), and Safety-II and resilience engineering (Hollnagel, Woods). See [ideas behind the harness](/background/ideas/#limits-and-judgment).

[^wicked]: Horst W. J. Rittel and Melvin M. Webber, [Dilemmas in a General Theory of Planning](https://doi.org/10.1007/BF01405730), *Policy Sciences*, 1973.
[^cynefin]: David J. Snowden and Mary E. Boone, [A Leader's Framework for Decision Making](https://hbr.org/2007/11/a-leaders-framework-for-decision-making), *Harvard Business Review*, 2007.
[^naur]: Peter Naur, [Programming as Theory Building](https://gwern.net/doc/cs/algorithm/1985-naur.pdf), *Microprocessing and Microprogramming*, 1985.
[^safety-ii]: Erik Hollnagel, Robert L. Wears and Jeffrey Braithwaite, [From Safety-I to Safety-II: A White Paper](https://www.england.nhs.uk/signuptosafety/wp-content/uploads/sites/16/2015/10/safety-1-safety-2-whte-papr.pdf), 2015.
[^woods]: David D. Woods, [Four Concepts for Resilience and the Implications for the Future of Resilience Engineering](https://doi.org/10.1016/j.ress.2015.03.018), *Reliability Engineering and System Safety*, 2015.
[^rasmussen]: Jens Rasmussen, [Risk Management in a Dynamic Society: A Modelling Problem](https://doi.org/10.1016/S0925-7535(97)00052-0), *Safety Science*, 1997.
[^nen]: Jon Nen, [Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/), December 2026. The figures are his team's own reports, not a controlled study.
