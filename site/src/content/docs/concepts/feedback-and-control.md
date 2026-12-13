---
title: Feedback and control
description: The harness is a control system. It measures the result, compares it with a goal and sends back what to correct, turn after turn.
sidebar:
  order: 2
---

Cybernetics is the study of control through feedback. Norbert Wiener named it in 1948, after the Greek word for the person who steers a ship. A helmsman does not plan every move of the rudder in advance. They watch where the ship is going, compare it with where it should go, and correct. Then they do it again.

A quality harness works the same way. It does not tell the agent how to write each line. It measures the result, compares it with a goal and sends back what to correct.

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

This is why the [architecture](/concepts/architecture/) separates collectors from policies. Measuring and comparing are different jobs.

## Fast feedback steers better

Think of a shower where the water takes ten seconds to change temperature. You turn the tap and nothing happens, so you turn it further. Then the water is too hot. Slow feedback makes a controller overshoot.

Agents are the same. A failure the agent sees seconds after its edit takes one step to fix. A failure found in CI an hour later arrives after many more changes were built on top of the mistake. That is why fast checks run after every edit, and slow checks run as early as their speed allows. See [the agent loop](/concepts/agent-loop/).

Clear feedback matters as much as fast feedback. "Failed" tells the agent it is off course, but not which way to turn. A message that says what is wrong, why, and how to fix it lets the agent correct in one step.

## A harness can only steer what it can see

W. Ross Ashby, another founder of cybernetics, described the law of requisite variety. In plain terms: a controller can only handle as many kinds of problem as it can tell apart. A thermostat measures temperature, so it cannot control humidity.

Checks are the harness's senses. The harness controls what they measure: complexity, boundaries, coverage, suppressions. Agent output varies in far more ways than any set of checks can see. Does the design fit? Do the names make sense? Was the feature worth building? Those questions are left to people. This is not a gap to close with more and more checks. It is the reason people stay in the loop.

It also explains why one measure is never enough. An agent steered by a single number may find a way to move the number without doing the work. See [gaming the checks](/concepts/gaming/).

## Steering both ways

Control runs in both directions. The harness steers the agent, and the team steers the harness. When something slips through, the team adds a check. When a check only makes noise, it goes.

Over time, the harness also changes the team. Writing down what "good" means, precisely enough for a machine to check, changes how a team thinks about its own work. People and their tools shape each other. The aim is to do this on purpose: choose the goals, watch the results and correct course, for the code and for the way we work. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).

## Further reading

*Cybernetics* (Norbert Wiener), *An Introduction to Cybernetics* (W. Ross Ashby), *Thinking in Systems* (Donella Meadows) and "Man-Computer Symbiosis" (J. C. R. Licklider). See [ideas behind the harness](/background/ideas/#feedback-and-control).
