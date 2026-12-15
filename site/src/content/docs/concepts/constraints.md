---
title: Constraints and flow
description: A system moves only as fast as its narrowest point. Find it, protect its time, and expect it to move.
---

Picture a chain. Pull on it, and it breaks at its weakest link. Making any other link stronger changes nothing. Eliyahu Goldratt built a way of managing on this idea, the *theory of constraints*.[^the-goal] At any time, one constraint limits what the whole system can deliver most. It moves as you fix it, and in complex systems several can interact; see [where the control view stops](/concepts/limits/). Improve the constraint and the whole system improves. Improve anything else and you mostly create piles of waiting work.

This page uses that idea to explain where agentic development gets stuck, and what to do about it.

## Where the constraint is now

<svg viewBox="0 0 760 220" role="img" aria-label="Work flows from specs to agents, checks, review and release. Agents and checks have plenty of capacity, but review is narrow, so unfinished work piles up in front of it. Review is the constraint: it sets the pace of the whole system." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-cn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <g fill="none" stroke-width="1.5" stroke="var(--sl-color-gray-4)">
    <rect x="20" y="60" width="110" height="60" rx="6"/>
    <rect x="160" y="30" width="120" height="120" rx="6"/>
    <rect x="310" y="40" width="110" height="100" rx="6"/>
    <rect x="530" y="78" width="80" height="24" rx="6" stroke="var(--sl-color-accent)" stroke-width="2"/>
    <rect x="640" y="60" width="100" height="60" rx="6"/>
  </g>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.5" marker-end="url(#aqh-cn-arrow)">
    <path d="M132 90H156"/><path d="M282 90H306"/><path d="M422 90H442"/><path d="M502 90H526"/><path d="M612 90H636"/>
  </g>
  <g fill="var(--sl-color-gray-5)" stroke="var(--sl-color-gray-3)" stroke-width="1">
    <rect x="448" y="116" width="14" height="14" rx="2"/>
    <rect x="448" y="98" width="14" height="14" rx="2"/>
    <rect x="448" y="80" width="14" height="14" rx="2"/>
    <rect x="466" y="116" width="14" height="14" rx="2"/>
    <rect x="466" y="98" width="14" height="14" rx="2"/>
    <rect x="466" y="80" width="14" height="14" rx="2"/>
    <rect x="466" y="62" width="14" height="14" rx="2"/>
    <rect x="484" y="116" width="14" height="14" rx="2"/>
    <rect x="484" y="98" width="14" height="14" rx="2"/>
    <rect x="484" y="80" width="14" height="14" rx="2"/>
    <rect x="484" y="62" width="14" height="14" rx="2"/>
    <rect x="484" y="44" width="14" height="14" rx="2"/>
  </g>
  <g text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">
    <text x="475" y="20">Waiting work</text>
    <text x="475" y="36">piles up here</text>
    <text x="75" y="176" font-size="14" font-weight="600" fill="var(--sl-color-white)">Specs</text>
    <text x="75" y="194">people decide</text>
    <text x="220" y="176" font-size="14" font-weight="600" fill="var(--sl-color-white)">Agents write</text>
    <text x="220" y="194">fast and cheap</text>
    <text x="365" y="176" font-size="14" font-weight="600" fill="var(--sl-color-white)">Checks</text>
    <text x="365" y="194">fast, automatic</text>
    <text x="570" y="176" font-size="14" font-weight="600" fill="var(--sl-color-accent-high)">Review</text>
    <text x="570" y="194">the constraint</text>
    <text x="690" y="176" font-size="14" font-weight="600" fill="var(--sl-color-white)">Release</text>
    <text x="690" y="194">to users</text>
  </g>
</svg>

This page uses review as its example, because it is where the constraint is likely to move when agents make writing code cheap: people can read and judge only so much in a day. It is an example, not a measured fact about every team. One long study did see it happen: at a company that set a goal of twice as many merged changes per engineer, the load on each reviewer doubled, and automated review soon covered more changes than human review did.[^review-mandate] Your constraint may be elsewhere, such as slow CI, unclear specs or release approvals, so find it with the first step below before acting on it. In many organizations it lies outside the team, in release and approval processes; see [the organization is a loop too](/concepts/organization/). Where review is the constraint, adding more agents makes the pile in front of it taller. It does not make the team deliver more.

The constraint will move again. As checks take over more of the reading, line-by-line review shrinks. What stays with people is review of outcomes, security, and the rules themselves, along with deciding what to build. Those become the constraint, and the steps below apply to them in turn.

## The five focusing steps

Goldratt's method for improving a system has five steps.[^five-steps]

1. **Find the constraint.** Look for where work waits. In the example on this page, that is the review queue.
2. **Waste none of its time.** Every minute a reviewer spends on formatting, lint or a missing test is a minute lost to the whole system. Machines take all of that. Changes arrive small, with one purpose, linked to their spec, with any warning signs listed at the top. See [refactor or change behavior](/concepts/refactor-or-change/) and [gaming the checks](/concepts/gaming/).
3. **Set everything else to its pace.** This is the step people find hardest. Agents should produce only as much as review can take in, even if that leaves agents idle. A part that is not the constraint gains nothing by running at full speed; it only builds the pile. In practice: a limit on open pull requests per reviewer. See [control](/concepts/control/#when-the-queue-is-full) and [queues and batch size](/concepts/queues/).
4. **Widen the constraint.** Only after finding the constraint, wasting none of its time and setting everything else to its pace: train more reviewers, improve review tools, or let agents do a first review pass, with a person still owning the merge.
5. **Start again, and watch for inertia.** Once review flows, the constraint moves, perhaps to writing specs or to learning what users need. Go back to finding the constraint.

The *inertia trap* is a rule made for the old constraint that stays after the constraint has moved. "A person reads every line" made sense when people wrote every line. Kept out of habit, it becomes the thing that holds the system back.

## Widening review: merge by risk

Widening the constraint has a lever that is easy to miss. Not every change needs a person to read it before it merges. If people can review a fixed number of changes a day, and some share of all changes merges on its own once every check passes, total throughput is the review capacity divided by the share that still needs a person:[^nen]

| Changes merged without a person | Changes per day, with 10 reviews a day |
| --- | --- |
| None | 10 |
| Half | 20 |
| 4 in 5 | 50 |
| 9 in 10 | 100 |

The table leaves out audits. The random checks described below use the same reviewers' time, so reserve part of their capacity for them. The numbers grow fast at the top, for the same reason queues do: the last few percent matter most. Jon Nen, who runs coding agents in loops at the startup Pyn, reports that his team roughly doubled its daily merges this way while the number of changes people reviewed went down.[^nen] The gain came from trusting more changes to the checks, not from reviewing faster.

This only works with rules about which changes may merge alone. They are a [policy](/concepts/terms/#policy) like any other, so they belong in code, reviewed like code:

- **Always a person:** architecture, security, public interfaces, new dependencies, and the harness itself.
- **May merge on green:** changes in a class the team has learned to trust, such as dependency patch updates, documentation fixes, or tests added without code changes. Start with almost nothing here, and widen it as the record earns trust.
- **Check by surprise:** a person reads a random sample of the changes that merged alone. Without that, the rule becomes an invitation to [game the checks](/concepts/gaming/).

Two conditions make it safe: checks people trust, and rollback that is cheap and fast. Where a bad merge is hard to undo, keep the share small.

## Throughput, inventory and operating expense

Goldratt measured a system with three numbers.[^ta] Each has a plain match in software.

| Measure | Meaning | In software |
| --- | --- | --- |
| **Throughput** | The rate at which the system delivers value | Working features that reach users and get used. Not lines of code |
| **Inventory** | What has been invested but is not yet delivering value | Unreviewed pull requests, unmerged branches, unreleased features, specs nobody has built |
| **Operating expense** | What it costs to turn inventory into throughput | People's time, compute, model usage and CI |

Goldratt argued that throughput matters most. Cutting costs has a floor; delivering more value does not.

The measures explain what agents do to a team. Agents cut the cost of writing code and grow inventory fast. Throughput stays where review holds it. Counting lines generated, or pull requests opened, counts inventory, not throughput. And inventory is not free: unreviewed code goes stale, conflicts with other changes, and hides problems until late.

## The goal and the conditions

The theory separates the *goal* from *necessary conditions*. The goal of most teams is to deliver value. Necessary conditions are things you must not break while pursuing it: working software, security, a codebase people can still change, a team that stays healthy.

Quality, in this view, is a necessary condition, not the goal itself. That is a useful way to see the harness. It does not slow the team down to chase quality for its own sake. It guards the necessary conditions, so the push for speed cannot quietly break them.

## Rules can be the constraint

A constraint can be physical, such as the number of reviewers, or a policy, such as a rule that every change needs two approvals. The theory names policy as one kind of constraint.[^five-steps] Policies are easy to miss, because they look like rules rather than limits.

The harness is made of policies, so it can become the constraint itself. A slow CI pipeline, a check that fails on noise, or ten gates where three would do can all hold the system back. This is why fast checks run early, why noisy checks get fixed or removed, and why rules that stop earning their place are deleted. See [principles](/concepts/principles/).

## Three more lessons

**The best for one part is not the best for the whole.** An agent that solves its own task as fast as possible may damage the design everyone depends on. Each local choice can look right and still add up to [drift](/concepts/drift/). [Boundaries](/concepts/boundaries/) and [ratchets](/concepts/ratchets-and-waivers/) make the whole system's needs visible to each part.

**Solutions wear out.** A solution that worked last year decays unless someone maintains it. Code drifts, checks go stale, and the conditions that made a rule right change. Review the harness itself from time to time, as you would any other part of the system.

**Ideas are not solutions.** An idea becomes a solution only when it is in place and its side effects have been checked. Before adding a check, ask what could go wrong with it: will it be noisy, can it be gamed, will it slow every change? Goldratt called these the *negative branches* of an idea,[^five-steps] and they are cheaper to find on paper than in production.

## Further reading

*The Goal* (Eliyahu Goldratt) and *Goldratt's Theory of Constraints* (H. William Dettmer). See [ideas behind the harness](/background/ideas/#systems-flow-and-drift).

[^five-steps]: H. William Dettmer, [Goldratt's Theory of Constraints: A Systems Approach to Continuous Improvement](https://www.econbiz.de/Record/goldratt-s-theory-of-constraints-a-systems-approach-to-continuous-improvement-dettmer-william/10004321945), ASQ Quality Press, 1997. Summary: Wikipedia, [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints), which lists the five focusing steps and the kinds of constraint, including policy.
[^ta]: Wikipedia, [Throughput accounting](https://en.wikipedia.org/wiki/Throughput_accounting), which defines throughput, investment and operating expense.

[^review-mandate]: Hao He, Shyam Agarwal, Yegor Denisov-Blanch, Pavel Azaletskiy, Sanmi Koyejo and Bogdan Vasilescu, [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate](https://arxiv.org/abs/2607.01904), 2026.
[^the-goal]: Eliyahu M. Goldratt and Jeff Cox, *The Goal: A Process of Ongoing Improvement*, North River Press, 1984. Summary: Wikipedia, [The Goal](https://en.wikipedia.org/wiki/The_Goal_(novel)).
[^nen]: Jon Nen, [Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/), December 2026. The figures are his team's own reports, not a controlled study.
