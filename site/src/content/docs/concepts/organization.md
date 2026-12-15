---
title: The organization is a loop too
description: When code gets cheap, the slowest part of delivery is often process, not code. The same ideas that steer agents can steer release and governance.
---

Code has rarely been the only constraint in software delivery. It was simply the part everyone could see. When agents make code cheap, the narrow point shows up wherever work waits longest. In many organizations that is quality assurance, security review or release approval.

Many teams know the shape. They plan in sprints and work in small steps, inside an organization that releases a few times a year through slow approval processes. Forrester's Dave West called this *water-scrum-fall*: agile in the middle, waterfall at both ends.[^water-scrum-fall] Agents speed up the middle. The ends stay as slow as before, and the queues in front of them grow. See [constraints and flow](/concepts/constraints/).

## A loop that feeds itself

<svg viewBox="0 0 760 300" role="img" aria-label="A reinforcing loop. Slow approvals lead to bigger batches. Bigger batches carry more risk per release. More risk brings more governance, and more governance slows approvals further. Small changes that carry their own evidence break the loop." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-org-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <g fill="none" stroke-width="1.5" stroke="var(--sl-color-gray-4)">
    <rect x="280" y="20" width="200" height="56" rx="8"/>
    <rect x="520" y="122" width="200" height="56" rx="8"/>
    <rect x="280" y="224" width="200" height="56" rx="8"/>
    <rect x="40" y="122" width="200" height="56" rx="8"/>
  </g>
  <g fill="none" stroke="var(--sl-color-gray-3)" stroke-width="1.75" marker-end="url(#aqh-org-arrow)">
    <path d="M480 48Q610 48 616 118"/>
    <path d="M620 178Q620 252 484 252"/>
    <path d="M280 252Q144 252 140 182"/>
    <path d="M140 122Q140 48 276 48"/>
  </g>
  <g text-anchor="middle" font-size="14" font-weight="600" fill="var(--sl-color-white)">
    <text x="380" y="53">Slow approvals</text>
    <text x="620" y="155">Bigger batches</text>
    <text x="380" y="257">More risk per release</text>
    <text x="140" y="155">More governance</text>
  </g>
  <text x="380" y="146" text-anchor="middle" font-size="13" font-weight="600" fill="var(--sl-color-gray-2)">Each turn makes it worse</text>
  <text x="380" y="170" text-anchor="middle" font-size="12" font-weight="600" fill="var(--sl-color-accent-high)">Break it: small changes with evidence</text>
</svg>

Slow approvals push teams to release many changes at once. Big releases are risky, so the organization adds more review and sign-off. That slows approvals further, and the next release is bigger still. Donella Meadows called this a *reinforcing loop*:[^meadows] each turn strengthens the next.

The research does not support the intuition behind it. DORA found that heavyweight change approval, such as a change advisory board, hurts delivery performance, and found no evidence that it lowers the rate of failed changes.[^dora-approval] Bigger, rarer releases are part of the problem, not the protection they seem.

## Evidence as code

Governance asks a reasonable question: how do we know this change is safe? Today, people answer it by hand, release by release.

A harness already produces much of the answer, for every change, as data. Its [collectors](/concepts/terms/#collector) record facts: the tests passed, the [boundaries](/concepts/boundaries/) held, no new [suppressions](/concepts/suppressions/) appeared, new dependencies were checked. Its [policies](/concepts/terms/#policy) decide pass or fail on those facts, the same way every time. See [architecture](/concepts/architecture/).

That evidence can travel with each change. Governance then moves from reviewing each release to two other jobs: agreeing on the rules the policies enforce, and auditing by surprise to check that the evidence means what it claims. This is the same split between machines and people that the harness uses for code review. The industry calls it *policy as code* or *continuous compliance*.

Small changes make this work. A small change with its evidence attached is easy to approve, easy to undo and easy to understand. It breaks the loop above at its first step.

## The bottleneck keeps moving

Each fix moves the constraint. Speed up code, and review becomes the narrow point. Automate the mechanical part of review, and QA or security review takes its place. Then release approval. Then deciding what to build. This is the fifth focusing step, at the scale of the whole organization: start again, and watch for rules that outlived the constraint they were made for. See [the inertia trap](/concepts/constraints/#the-five-focusing-steps).

## When the root cause is somewhere else

Root cause analysis can hide a bottleneck as easily as find one. The five whys, which comes from Toyota, asks "why?" until it reaches a cause.[^five-whys] Two weaknesses are well known. It tends to stop at one cause, when each "why" can have several. And people find the causes they already know about.

There is a third trap. The chain of whys often ends at something outside the team: a vendor, a tool, another department, a policy. The analysis concludes "nothing we could have done", and the action items belong to someone else. Richard Cook, who studied failures in medicine and other complex systems, argued that a single root cause does not exist in such systems. Failure needs several faults at once. Naming one cause often meets a social need to place blame more than it explains what happened.[^cook]

A simple test: **if every action in a postmortem belongs to someone else, the postmortem changed nothing.** It was a ritual. So when the answer points outside, keep asking about the part the team controls:

- What made the problem harder to see, or slower to notice?
- What made it slower to fix once we knew?
- What did we accept as normal that made it more likely?

Review near misses too, not only failures. A release that almost went wrong, or a queue that almost overflowed, shows the same weak points at no cost. See [hazards, not only accidents](/concepts/hazards/).

This is not about blaming people. The questions are about the system the team runs, including its own process. Usually some of the answers point back at waiting work that nobody could see.

## Making it visible

Most of this is invisible from inside one team. A team sees its own sprint, not the months its work waits for release. Four practices help:

- **Map where work waits.** Follow one change from idea to users, and write down how long it was worked on and how long it waited at each step. The waiting usually dwarfs the working.
- **Measure the whole flow.** Time from idea to users, and how much is waiting at each step, says more than any team's own speed. See [queues and batch size](/concepts/queues/).
- **Show what is waiting on people.** With several agents working at once, the bottleneck is often a person who does not know they are one. An agent may have asked a question several messages ago and be idle since; its session looks quiet, not blocked. A change may be waiting for review. Nobody chose to leave these waiting. They were just out of sight. A single view that lists what waits on each person, with the actual question or change, turns hidden waiting into a short to-do list.
- **Price the delay.** For work waiting on approval, ask what a week of waiting costs. It turns "the process is slow" into a number people can weigh against the risk the process guards against.

Agents can build these views. They can read their own sessions, the code host's review queue and the pipeline's history, and draw what they find on a canvas or a page. The same questions work at every level: which agents wait on an answer, which changes wait for review, and how long architecture review or release planning holds work. At each level, the useful measure is time spent waiting, not time spent working, because waiting is what is hidden.

One caution: show waiting work, not people. A view that ranks who is slowest becomes a target, and people game targets just as agents game checks. See [gaming](/concepts/gaming/).

The practical advice on this site stays with agents and automation. But the same ideas apply all the way up: closed loops, short delays, small batches and evidence that a machine can check.

[^meadows]: Donella Meadows, *Thinking in Systems: A Primer*, Chelsea Green, 2008. Summary: Wikipedia, [Thinking in Systems](https://en.wikipedia.org/wiki/Thinking_In_Systems:_A_Primer).
[^water-scrum-fall]: Dave West, [Water-Scrum-Fall Is The Reality Of Agile For Most Organizations Today](https://www.forrester.com/report/water-scrum-fall-is-the-reality-of-agile-for-most-organizations-today/RES60109), Forrester, 2011.
[^dora-approval]: DORA, [Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/), based on the 2019 State of DevOps Report, checked December 2026.
[^five-whys]: Wikipedia, [Five whys](https://en.wikipedia.org/wiki/Five_whys). The article covers its origin at Toyota and the criticisms mentioned here.
[^cook]: Richard I. Cook, [How Complex Systems Fail](https://how.complexsystems.fail/), Cognitive Technologies Laboratory, University of Chicago. See points 7 (post-accident attribution to a root cause) and 8 (hindsight bias).
