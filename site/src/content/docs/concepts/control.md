---
title: "Control: steering toward the goal"
description: Software development is a system of loops. Control theory names how such systems go wrong, and what keeps them on course.
sidebar:
  label: Control
  order: 3
---

Cybernetics is the study of control through feedback. Norbert Wiener and his colleagues named it in the late 1940s, after the Greek word for the person who steers a ship, and his 1948 book made the name known.[^cybernetics] A helmsman does not plan every move of the rudder in advance. They watch where the ship is going, compare it with where it should go, and correct. Then they do it again.

Control theory is the engineering side of the same idea. It asks how to drive a system toward a desired state quickly, without overshooting, without leaving a lasting gap, and without becoming unstable. That is the job of a quality harness, and of every team that builds software. The system is the code, the product and the people who use it. The desired state is what the team intends. This page borrows the ideas, not the mathematics. The view has limits, described in [where the control view stops](/concepts/limits/).

## The control loop

<svg viewBox="0 0 760 250" role="img" aria-label="A control loop. People set the goal: the spec and the rules. The agent acts on the code, collectors measure the result, and policies compare it with the goal. What fails goes back to the agent as feedback, and each turn corrects the last." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-fc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <g fill="none" stroke-width="1.5">
    <rect x="20" y="40" width="150" height="60" rx="8" stroke="var(--sl-color-accent)"/>
    <rect x="220" y="40" width="150" height="60" rx="8" stroke="var(--sl-color-gray-4)"/>
    <rect x="420" y="40" width="150" height="60" rx="8" stroke="var(--sl-color-gray-4)"/>
    <rect x="620" y="40" width="120" height="60" rx="8" stroke="var(--sl-color-gray-4)"/>
    <rect x="420" y="170" width="150" height="60" rx="8" stroke="var(--sl-color-gray-4)"/>
  </g>
  <g fill="none" stroke="var(--sl-color-gray-3)" stroke-width="1.75" marker-end="url(#aqh-fc-arrow)">
    <path d="M170 70H216"/>
    <path d="M370 70H416"/>
    <path d="M570 70H616"/>
    <path d="M680 100V200H574"/>
    <path d="M420 200H295V104"/>
  </g>
  <g text-anchor="middle" font-size="12" fill="var(--sl-color-gray-2)">
    <text x="95" y="65" font-size="14" font-weight="600" fill="var(--sl-color-accent-high)">Goal</text>
    <text x="95" y="84">spec and rules</text>
    <text x="295" y="65" font-size="14" font-weight="600" fill="var(--sl-color-white)">Compare</text>
    <text x="295" y="84">policies</text>
    <text x="495" y="65" font-size="14" font-weight="600" fill="var(--sl-color-white)">Act</text>
    <text x="495" y="84">the agent edits</text>
    <text x="680" y="65" font-size="14" font-weight="600" fill="var(--sl-color-white)">Code</text>
    <text x="680" y="84">the result</text>
    <text x="495" y="195" font-size="14" font-weight="600" fill="var(--sl-color-white)">Measure</text>
    <text x="495" y="214">collectors</text>
    <text x="95" y="128" fill="var(--sl-color-accent-high)">People set the goal</text>
  </g>
  <text x="20" y="204" font-size="12" fill="var(--sl-color-gray-2)">Each turn corrects the last</text>
</svg>

| Part of the loop | In the harness |
| --- | --- |
| Goal | Specs, rules, boundaries and baselines, set by people |
| Act | The agent changes the code |
| Measure | Collectors and tools turn the code into facts |
| Compare | Policies decide pass or fail |
| Feedback | The failure message: what is wrong, why, and how to fix it |

Feedback is one part of the loop, not the whole of it. This is also why the [architecture](/concepts/architecture/) separates collectors from policies: measuring and comparing are different jobs.

## Open and closed loops

An open-loop controller follows a plan and never looks at the result, like a toaster on a timer. A closed-loop controller measures the result and corrects, like a thermostat.

A plan made up front and built without feedback is open-loop. So is asking an agent to generate a whole application in one prompt. Both can work when the system is simple and well understood. Software rarely is.

Agile methods close the loop, and so does the harness. They differ in their choices: how far ahead to plan, how often to measure, and who corrects. Control engineers have a name for one common pattern, *model predictive control*: plan over a horizon, act on the first step only, measure, then plan again. A prioritized backlog works the same way. The harness does not prescribe a method. It asks that the loops exist, and that they are fast enough.

## Three ways control goes wrong

<svg viewBox="0 0 760 300" role="img" aria-label="A step response. After the target changes, the result first does not move (delay), then rises past the target (overshoot), swings back and forth, and settles below the target, leaving a gap that never closes (steady-state error)." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-sr-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-red)"/></marker></defs>
  <path d="M60 240H740" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <path d="M60 90H740" fill="none" stroke="var(--sl-color-accent)" stroke-width="1.75" stroke-dasharray="7 6"/>
  <path d="M60 240H140C180 240 200 50 250 50C300 50 310 150 360 150C400 150 420 115 460 115C500 115 520 130 560 130H740" fill="none" stroke="var(--sl-color-gray-2)" stroke-width="2.25"/>
  <g fill="none" stroke="var(--sl-color-red)" stroke-width="1.75">
    <path d="M60 258H140M60 252V264M140 252V264"/>
    <path d="M250 86V56" marker-start="url(#aqh-sr-red)" marker-end="url(#aqh-sr-red)"/>
    <path d="M700 94V126" marker-start="url(#aqh-sr-red)" marker-end="url(#aqh-sr-red)"/>
  </g>
  <g font-size="12" fill="var(--sl-color-gray-2)">
    <text x="60" y="80" font-weight="600" fill="var(--sl-color-accent-high)">Target</text>
    <text x="100" y="280" text-anchor="middle"><tspan font-weight="600" fill="var(--sl-color-white)">Delay</tspan></text>
    <text x="272" y="44"><tspan font-weight="600" fill="var(--sl-color-white)">Overshoot</tspan><tspan>: more than was needed</tspan></text>
    <text x="360" y="174" text-anchor="middle">Swings before it settles</text>
    <text x="740" y="160" text-anchor="end"><tspan font-weight="600" fill="var(--sl-color-white)">Steady-state error</tspan></text>
    <text x="740" y="177" text-anchor="end">a gap that never closes</text>
    <text x="740" y="258" text-anchor="end">Time</text>
  </g>
</svg>

| In control | In software | Main cause |
| --- | --- | --- |
| **Delay** | Late feedback: slow CI, long review queues, user feedback months after a decision | Long loops |
| **Overshoot** | Over-engineering and bloat: building far more than was asked | Large corrections, combined with delay |
| **Swinging** | Churn: code that flips between designs, priorities that change every week | Large corrections and late feedback, with nothing to dampen them |
| **Steady-state error** | A gap that never closes: quality stuck just below the bar, a product that never quite fits its market | Reacting only to the error in front of you |

The size of each correction is called *gain*. Agents run at high gain: one request can produce a large diff or a full rewrite. High gain with slow feedback is the classic recipe for overshoot and swinging. The cures are smaller steps and faster feedback: small changes with one purpose (see [refactor or change behavior](/concepts/refactor-or-change/)), fast checks after every edit, and review that keeps up.

Slow feedback is the hardest of these to fix later. Think of a shower where the water takes ten seconds to change temperature. You turn the tap and nothing happens, so you turn it further. Then the water is too hot. A failure the agent sees seconds after its edit takes one step to fix. A failure found in CI an hour later arrives after more changes were built on the mistake.

Clear feedback matters as much as fast feedback. "Failed" tells the agent it is off course, but not which way to turn. A message that says what is wrong, why, and how to fix it lets it correct in one step.

## Present, past and trend

The most common controller in industry reacts to three things. In plain words:

- **The present: how wrong is it now?** A failing check sends the agent back to work. This does most of the steering, but alone it leaves a lasting gap.
- **The past: how wrong has it been over time?** Errors that keep coming back add up. Turning repeated failures into new checks, and lessons into changed specs and templates, is what finally closes the gap. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).
- **The trend: how fast is it getting worse?** Complexity that rises quickly is a warning before any limit is broken. This is the early warning for [drift](/concepts/drift/). Trends on noisy numbers jump around, so read them over weeks, not single changes.

## Can we steer it? Can we see it?

Two questions decide whether a system can be controlled at all.

**Controllability: do our inputs actually move the system where we want?** The inputs a team has are specs, a prioritized backlog, documentation, instruction files, checks, architecture rules and review. They differ in strength:

| Input | Strength | Why |
| --- | --- | --- |
| Instruction files and docs | Weak | Agents may skip or misread them |
| Backlog and specs | Strong for direction | They decide what gets built at all |
| Checks and protected files | Strong for limits | The agent cannot finish without passing them |
| Review | Strong, but scarce | It is limited by people's time |

"Tools enforce, prose explains" is a statement about choosing inputs that actually move the system. See [principles](/concepts/principles/).

**Observability: can we tell what state the system is in from what we can measure?** Code that nobody understands is a part of the system nobody can see into. That is what intellectual debt is: a loss of observability. Spec traceability, trends, suppression reports and recorded decisions all make the state visible. On the product side, so do usage data and talking to users.

A harness can only steer what its checks can see. W. Ross Ashby, another founder of cybernetics, put it as the law of requisite variety:[^ashby] a controller can only handle as many kinds of problem as it can tell apart. Agent output varies in more ways than any set of checks can see. Does the design fit? Was the feature worth building? Those are left to people. This is not a gap to close with more and more checks. It is the reason people stay in the loop.

## Loops inside loops

Control engineers often place a fast inner loop inside a slower outer one. The inner loop handles small problems before the outer loop ever sees them, and it must be much faster than the outer loop to work.

Software has the same shape: the agent's loop turns in seconds, a change in hours, the project in weeks. The agent fixes lint failures itself, so review can focus on design. When an inner loop is slow, its problems leak outward. See [the life cycle](/concepts/life-cycle/#loops-within-loops).

## When the queue is full

Every input has a limit. When a controller keeps pushing against a limit, error builds up behind it and is released all at once later, as a large overshoot. Engineers call this *windup*.

Review is often the limit in agentic development.[^review-mandate] When agents keep producing while review is full, unreviewed work piles up and lands at once, and it gets a hurried review. The remedy is the one engineers use: stop adding input while the limit is reached. In practice, that is a limit on work in progress, such as a cap on open pull requests per person. See [the life cycle](/concepts/life-cycle/#the-bottleneck-has-moved).

## Acting before the error

Feedback corrects errors after they appear. *Feedforward* acts on a known disturbance before it causes an error. Profiles, spec templates, skills and instruction files are feedforward: they bring known risks into the work before the first line is written. Allocating memory in the audio thread is a known risk in real-time audio code, so the [real-time audio profile](/profiles/realtime-audio/) bans it from the start.

Changing the target gradually is another old technique. Jumping straight to a strict new rule makes a system lurch; raising the bar step by step does not. A [ratchet](/concepts/ratchets-and-waivers/) is exactly this.

## Four kinds of control

Birgitta Böckeler sorts the controls around a coding agent along two lines.[^bockeler] *Guides* act before the agent does, and *sensors* check after. Each can be *computational*, meaning fast and deterministic, or *inferential*, meaning a model's judgment: slower, costlier and less predictable.

| | Computational | Inferential |
| --- | --- | --- |
| **Guides (before)** | Templates, generated code, protected files | Instruction files, skills, specs |
| **Sensors (after)** | Tests, linters, type checks, policies | AI review, a model acting as judge |

This harness leans on the left column, because those controls give the same answer every time and cannot be talked around. A study of 2,853 repositories found that context files were the most common way to configure coding agents, and often the only one.[^galster] That is a guide with no sensor: a loop left open.

## Finding what could go wrong

Nancy Leveson, a safety engineer at MIT, developed *System-Theoretic Process Analysis* (STPA), a method for finding hazards in systems built from controllers, before anything breaks.[^leveson] "System-theoretic" means it treats safety as a property of the whole system and how its parts control each other, not as a chain of broken parts. It treats accidents as control problems: a controller acts on a wrong picture of the system, or gets feedback too late. That fits agents well. An agent rarely fails mechanically; it acts sensibly on a wrong picture, such as a stale doc or a test log cut short.

For each action a controller can take, STPA asks four questions. Applied to agentic work:

| Question | Example | A check that helps |
| --- | --- | --- |
| Not done when needed? | The agent adds an endpoint without an access check | A rule that every endpoint declares its access policy |
| Done when unsafe? | A person merges a change whose tests passed but missed a case | Review depth matched to risk; tests linked to the spec |
| Wrong time or order? | The agent builds on a branch that was already broken | Run the checks before work starts, not only after |
| Stopped too soon, or went on too long? | The agent declares the task done early, or retries until its context runs out | A clear list of what done means; limits on retries |

The [assess skill](/start/install/) can use the same questions to look for gaps in a project's harness.

## Hazards, not only accidents

Safety engineering separates an *accident* from a *hazardous state*. A hazardous state is a condition of the system that turns into an accident when the environment turns bad. We control the system, not the environment. So safety means keeping the system out of hazardous states, and shortening the time it spends in them.[^kqr]

Aviation shows the difference. In October 2025 a Ryanair flight from Pisa diverted to Manchester in a storm, after failed landing attempts, and landed with about six minutes of fuel left. Nobody was hurt. The UK's Air Accidents Investigation Branch still opened an investigation into it as a serious incident.[^fr3418] The storm was outside anyone's control. Flying with too little margin for a storm is the part that can be changed.

Software teams often wait for the accident. A near miss with no harm gets no review. Agentic work has its own hazardous states, at every level of the system:

- **Code:** a file that many changes touch at once, a complex file that keeps changing, a critical path with a history of severe bugs. See [hotspots](/concepts/drift/#hotspots).
- **Harness:** a check that has been failing and skipped for weeks, a baseline nobody has tightened, a gate that runs too slowly to be used.
- **Flow:** a review queue near full capacity, agents idle on questions nobody has seen, a build that is often red. See [queues](/concepts/queues/).
- **Organization:** one person who alone can approve a kind of change, a known scaling limit with no owner. See [the organization](/concepts/organization/).

Treat these signals as real, even when nothing has broken yet. When an engineer says a part needs replacing, that is a hazard report, not a complaint. The question to ask is not "did anything fail?" but "how long were we in a hazardous state, and what kept us there?"

## Robust and adaptive

A *robust* controller works even when the system is not quite what it expected. Agents are uncertain systems: the same request gives different code on different runs, and a new model version can change behavior overnight. Checks that give the same answer whatever model is running keep the harness robust to both.

An *adaptive* controller tunes itself from experience. The harness adapts when the team adds checks after real failures and removes checks that only make noise.

More control is not always better. One study ran the same models through different agent harnesses: the harness changed the cost a lot more than the success rate, and extra machinery often added cost without helping.[^harness-tax] Controls also age. A rule written to work around one model's habit may be dead weight after the next upgrade. Review the harness when models change, and remove what no longer earns its place.

## Steering both ways

Control runs in both directions. The harness steers the agent, and the team steers the harness. Over time, the harness also changes the team. Writing down what "good" means, precisely enough for a machine to check, changes how a team thinks about its own work. People and their tools shape each other. The aim is to do this on purpose: choose the goals, watch the results and correct course, for the code and for the way we work.

## Further reading

*Cybernetics* (Norbert Wiener), *An Introduction to Cybernetics* (W. Ross Ashby), *Feedback Systems* (Karl Johan Åström and Richard Murray), *Behavior: The Control of Perception* (William T. Powers), *Thinking in Systems* (Donella Meadows) and "Man-Computer Symbiosis" (J. C. R. Licklider). See [ideas behind the harness](/background/ideas/#feedback-and-control).

[^cybernetics]: Norbert Wiener, [Cybernetics: Or Control and Communication in the Animal and the Machine](https://www.penguinrandomhouse.com/books/663353/cybernetics-or-control-and-communication-in-the-animal-and-the-machine-reissue-of-the-1961-second-edition-by-norbert-wiener-foreword-by-doug-hill-and-sanjoy-mitter/), 1948; reissued by MIT Press. His introduction explains the name. Summary: Wikipedia, [Cybernetics](https://en.wikipedia.org/wiki/Cybernetics).

[^review-mandate]: Hao He, Shyam Agarwal, Yegor Denisov-Blanch, Pavel Azaletskiy, Sanmi Koyejo and Bogdan Vasilescu, [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate](https://arxiv.org/abs/2607.01904), 2026.
[^bockeler]: Birgitta Böckeler, [Harness Engineering](https://martinfowler.com/articles/harness-engineering.html), martinfowler.com, 2026.
[^galster]: Matthias Galster and others, [Harness Engineering for Agentic AI Coding Tools: An Exploratory Study](https://arxiv.org/abs/2602.14690), 2026.
[^leveson]: Nancy G. Leveson, [Engineering a Safer World: Systems Thinking Applied to Safety](https://library.oapen.org/handle/20.500.12657/26043), MIT Press, 2011, open access.
[^harness-tax]: Melissa Z. Pan and others, [HarnessTax: How Much Does the Harness Matter for Coding Agents?](https://arxiv.org/abs/2612.05657), 2026.
[^ashby]: W. Ross Ashby, *An Introduction to Cybernetics*, Chapman and Hall, 1956. Summary: Wikipedia, [Variety (cybernetics)](https://en.wikipedia.org/wiki/Variety_(cybernetics)).
[^kqr]: kqr, [Hazardous States and Accidents](https://entropicthoughts.com/hazardous-states-and-accidents), Entropic Thoughts, 2025. It builds on Nancy Leveson's systems approach to safety, and was discussed with the Ryanair case on Hacker News.
[^fr3418]: AVweb, [Ryanair Flight Lands With Six Minutes of Fuel Remaining](https://avweb.com/?p=324430), October 2025. The fuel figure comes from flight logs reported in the press.
