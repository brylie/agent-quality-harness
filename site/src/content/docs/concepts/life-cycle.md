---
title: The life cycle
description: Quality comes from loops within loops, and people stay in the loops where judgment matters.
---

Software is built in loops. An idea becomes a spec, the spec becomes code, the code is reviewed and released, and what we learn shapes the next idea. Inside that loop sit smaller ones: each change, and inside each change, the many small turns an agent takes.

A quality harness is not only a set of hooks for an agent. It is a way of seeing this whole cycle, and of deciding where machines check and where people judge.

## Loops within loops

<svg viewBox="0 0 760 390" role="img" aria-label="Three nested loops. The project loop goes from intent and spec to build, release and learning. Inside it, each change goes from an agreed spec through agent work and gates to human review and merge. Inside that, the agent works in many small turns through its own gates. People decide at the intent, spec, review and learning steps." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-c-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <rect x="20" y="20" width="720" height="350" rx="28" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <rect x="70" y="80" width="620" height="230" rx="24" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <rect x="120" y="140" width="520" height="110" rx="20" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.75" fill="none">
    <path d="M716 41.07 A8 8 0 1 1 708 41.07" marker-end="url(#aqh-c-arrow)"/>
    <path d="M666 101.07 A8 8 0 1 1 658 101.07" marker-end="url(#aqh-c-arrow)"/>
    <path d="M616 161.07 A8 8 0 1 1 608 161.07" marker-end="url(#aqh-c-arrow)"/>
  </g>
  <g font-size="13" fill="var(--sl-color-gray-2)">
    <text x="44" y="52"><tspan font-size="14" font-weight="600" fill="var(--sl-color-white)">Project</tspan><tspan dx="16" font-weight="600" fill="var(--sl-color-accent-high)">Intent</tspan><tspan> · </tspan><tspan font-weight="600" fill="var(--sl-color-accent-high)">Spec</tspan><tspan> · Build · Release · </tspan><tspan font-weight="600" fill="var(--sl-color-accent-high)">Learn</tspan></text>
    <text x="94" y="112"><tspan font-size="14" font-weight="600" fill="var(--sl-color-white)">Change</tspan><tspan dx="16" font-weight="600" fill="var(--sl-color-accent-high)">Spec agreed</tspan><tspan> · Agent works · Gates · </tspan><tspan font-weight="600" fill="var(--sl-color-accent-high)">Review</tspan><tspan> · Merge</tspan></text>
    <text x="144" y="172"><tspan font-size="14" font-weight="600" fill="var(--sl-color-white)">Agent</tspan><tspan dx="16">Tool gate · Edit · Edit gate · Stop gate</tspan></text>
    <text x="144" y="228" font-size="12">Many small turns; the agent fixes what fails</text>
    <text x="94" y="290" font-size="12">Failed gates and review comments send the change back</text>
    <text x="44" y="350" font-size="12">What slipped through becomes a new check</text>
    <text x="716" y="350" font-size="12" text-anchor="end"><tspan font-weight="600" fill="var(--sl-color-accent-high)">Accent</tspan><tspan>: people decide</tspan></text>
  </g>
</svg>

| Loop | Turns | Who decides | What checks it |
| --- | --- | --- | --- |
| Project | Weeks to months | People set the intent, agree specs and learn from results | Trends: complexity, drift, coverage and suppressions over time |
| Change | Hours to days | People agree the spec before work starts and review the outcome | The commit and CI gates; [spec traceability](/concepts/spec-traceability/) |
| Agent | Seconds to minutes | The agent, within the rules | The tool, edit and stop gates; see [the agent loop](/concepts/agent-loop/) |

Each loop is a habit at its own scale. The agent checks after every edit; each change is specced and reviewed; the project learns from what slipped through. Small habits, repeated, add up to quality.

The inner loops turn fast and often. That is where machines are strongest, so most checks live there. The outer loops turn slowly and carry the decisions that need judgment: what to build, whether the result is right, and what to change next time.

## Where people stay in the loop

People step in at four points. Each one suits different roles; in a small team, one person may hold several.

| Point | What is decided | Who usually leads |
| --- | --- | --- |
| **Intent** | What is worth building, for whom, and why | Product |
| **Spec** | What a change should do, and what it should leave out | Product, engineering and quality assurance together |
| **Review** | Whether the outcome matches the intent | Engineering and quality assurance |
| **Learning** | What slipped through, and what to change: a spec template, a check, a profile | Everyone |

This division of work is old. In 1960, J. C. R. Licklider described a partnership he called man-computer symbiosis: people set the goals, ask the questions and judge the results, and machines do the routine work in between.[^licklider] The harness follows the same split.

Two things follow for people. First, whoever merges a change owns it, whoever or whatever wrote it. An agent cannot be accountable, so a person always is. Being in the loop only helps if the review can really catch problems; see [oversight people can do](/concepts/oversight/). Second, directing agents is a lot like leading a team: set a clear direction, delegate, review and help the work improve. Engineers now need these tech-lead skills earlier in their careers.

The spec is the cheapest point to catch a misunderstanding, and the place to stop over-engineering before it is written. With gates handling the mechanical checks, review can focus on behavior and design instead of formatting and typos.

## The bottleneck has moved

A system moves only as fast as its slowest step. Writing code used to be a common slow step. Now agents write code faster than people can review it, so review often becomes the bottleneck, though in many organizations the narrowest point is further down the line. Adding more agents only makes the queue longer. See [constraints and flow](/concepts/constraints/).

The harness responds in two ways: machines take over the mechanical part of review, and human attention moves earlier, to the spec, where an hour of thought saves many hours of review.

## Where to push

Donella Meadows ranked the places to intervene in a system.[^leverage] Changing a number, such as a threshold, is weak. Changing the rules is stronger. Changing what information flows and what the system aims for is stronger still.

The harness works at several levels at once:

- **Numbers:** thresholds and baselines. Useful, but easy to argue over.
- **Rules:** checks, boundaries and protected files.
- **Information:** failure messages that explain, trends that show drift, suppressions that stay visible.
- **Goals:** specs that say what the change is for, reviewed by people before work starts.

When a problem keeps coming back, push higher. A tighter threshold rarely fixes what a clearer spec would.

## Steering, not a fixed process

The life cycle is a set of control loops, not a process to follow step by step. The team steers with a few inputs: the intent, a prioritized backlog, specs, documentation and the harness's checks. It watches the results through tests, trends, review and what users do. See [control](/concepts/control/).

This works with any method. Scrum, Kanban and their relatives are different choices of loop: how far ahead to plan, how often to look at results, and who corrects. None of them is required. What matters is that every loop is closed, so results come back and change what happens next, and that the loops are fast enough.

The target also moves. A product's fit with its users is not a fixed point that a plan can reach. It shifts as users, markets and the product itself change. That is the strongest reason to keep the loops closed: a plan made once cannot follow a moving target.

## Why this matters: intellectual debt

Technical debt is code that is costly to change. Intellectual debt, a term from Jonathan Zittrain, is knowing that something works without knowing why.[^zittrain] In code, it is code that works but that nobody understands: nobody knows why it looks the way it does, or what it would do in a case nobody tested.

Agents can create intellectual debt quickly. They produce plausible code at a pace no one can follow, and their reasons are rarely recorded. Their output is also agreeable: fluent, confident and quick to follow the direction it is given. A team can settle into a loop where nothing challenges its thinking. Over time, a product can [drift](/concepts/drift/) into something its own team cannot explain.

The harness works against this in two ways. Its checks keep code simple, bounded and on spec, so it stays possible to understand. And by taking the mechanical checking off people's hands, it leaves them attention for the parts only they can do: understanding, deciding and learning.

Understanding also needs practice. Seymour Papert argued that people learn best by making things, and by treating each bug as something to learn from.[^mindstorms] Experiments point the same way: people who let AI write everything while learning understand the result less well (see [oversight people can do](/concepts/oversight/)). A team that only reviews agent code slowly loses its grip on it. So keep some building in human hands: writing the spec, shaping the core design, making the first version of a new idea, and reading code closely enough to explain it.

## Reasoning checks

Agents write confident explanations: "this fixes the bug because...", "this design is needed because...". Specs and post-incident reviews make the same kind of claims. The theory of constraints offers a short checklist for testing any claim of cause and effect. Ask, in order:

1. **Is it clear?** Would two people read it the same way? Clarity comes first, because a vague claim cannot be tested.
2. **Does it exist?** Is the problem, or the cause, real and observed, not assumed?
3. **Does the cause lead to the effect?** Is the link real, or only a coincidence in time?
4. **Is the cause enough on its own?** Or does something else also have to be true?
5. **Is there another cause?** Could something else produce the same effect?
6. **Is it the other way round?** Could the effect be causing the "cause"?
7. **What else would we see?** If the claim is true, what other effects should exist? Are they there?

The checklist suits review, spec agreement and learning from incidents. It also makes a good instruction for an agent that reviews another agent's work.

When the same kinds of problems keep coming back, map them before adding checks. Write down the recurring problems, then trace each one to its causes, until a few causes explain most of them. Goldratt called this a *current reality tree*.[^dettmer] Fixing a shared root cause is worth more than a check for each symptom.

The same discipline helps with plans. Ask the agent to state each step of a plan as an action, the reason it is needed, and the effect it should have. A plan written that way can be checked step by step, not just judged on how plausible it sounds.

## The harness learns too

The outer loop includes the harness itself. When a problem slips through, the lesson becomes a new check, a tighter ratchet or a clearer spec. When a check only makes noise, it goes. The rules that judge the work are shaped by the work, in a loop of their own. See [control](/concepts/control/).

Judge each change to the harness with care. If defects fall after a new check arrives, the check may be the cause, or the team may have changed something else at the same time. Compare like with like, watch trends over several weeks, and remember that a number the agent is pushed to move may stop meaning what it did. See [gaming the checks](/concepts/gaming/).

Working with agents also turns a mirror on how we work. Writing down what "good" means, clearly enough for a machine to check, makes a team agree on things it may never have said out loud.

## Further reading

Plan, do, study, act (Deming); build, measure, learn (*The Lean Startup*); bottlenecks (*The Goal*); leverage points (*Thinking in Systems*); man-computer symbiosis (Licklider); learning by making (*Mindstorms*); cause and effect (*The Book of Why*); leading a team (*The Manager's Path*); habits that compound (*Atomic Habits*); fast and slow thinking (*Thinking, Fast and Slow*); and systems that loop back on themselves (Hofstadter). See [ideas behind the harness](/background/ideas/).

[^licklider]: J. C. R. Licklider, "Man-Computer Symbiosis", *IRE Transactions on Human Factors in Electronics*, 1960. Summary: Wikipedia, [Man-Computer Symbiosis](https://en.wikipedia.org/wiki/Man-Computer_Symbiosis).

[^leverage]: Donella Meadows, *Thinking in Systems: A Primer*, Chelsea Green, 2008. Summary: Wikipedia, [Twelve leverage points](https://en.wikipedia.org/wiki/Twelve_leverage_points).
[^mindstorms]: Seymour Papert, *Mindstorms: Children, Computers, and Powerful Ideas*, Basic Books, 1980. Summary: Wikipedia, [Mindstorms](https://en.wikipedia.org/wiki/Mindstorms_(book)).
[^dettmer]: H. William Dettmer, [Goldratt's Theory of Constraints: A Systems Approach to Continuous Improvement](https://www.econbiz.de/Record/goldratt-s-theory-of-constraints-a-systems-approach-to-continuous-improvement-dettmer-william/10004321945), ASQ Quality Press, 1997.
[^zittrain]: Jonathan Zittrain, [Intellectual Debt: With Great Power Comes Great Ignorance](https://medium.com/berkman-klein-center/from-technical-debt-to-intellectual-debt-in-ai-e05ac56a502c), Berkman Klein Center, 2019.
