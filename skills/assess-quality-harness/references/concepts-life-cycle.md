<!-- Generated from site/src/content/docs/concepts/life-cycle.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/life-cycle/ -->

# The life cycle

Quality comes from loops within loops, and people stay in the loops where judgment matters.

Software is built in loops. An idea becomes a spec, the spec becomes code, the code is reviewed and released, and what we learn shapes the next idea. Inside that loop sit smaller ones: each change, and inside each change, the many small turns an agent takes.

A quality harness is not only a set of hooks for an agent. It is a way of seeing this whole cycle, and of deciding where machines check and where people judge.

## Loops within loops

*Diagram: Three nested loops. The project loop goes from intent and spec to build, release and learning. Inside it, each change goes from an agreed spec through agent work and gates to human review and merge. Inside that, the agent works in many small turns through its own gates. People decide at the intent, spec, review and learning steps.*

| Loop | Turns | Who decides | What checks it |
| --- | --- | --- | --- |
| Project | Weeks to months | People set the intent, agree specs and learn from results | Trends: complexity, drift, coverage and suppressions over time |
| Change | Hours to days | People agree the spec before work starts and review the outcome | The commit and CI gates; [spec traceability](concepts-spec-traceability.md) |
| Agent | Seconds to minutes | The agent, within the rules | The tool, edit and stop gates; see [the agent loop](concepts-agent-loop.md) |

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

The spec is the cheapest point to catch a misunderstanding, and the place to stop over-engineering before it is written. With gates handling the mechanical checks, review can focus on behavior and design instead of formatting and typos.

## The bottleneck has moved

A system moves only as fast as its slowest step. Before agents, that was usually writing code. Now agents write code faster than people can review it, so review is the bottleneck. Adding more agents only makes the queue longer.

The harness responds in two ways: machines take over the mechanical part of review, and human attention moves earlier, to the spec, where an hour of thought saves many hours of review.

## Where to push

Donella Meadows ranked the places to intervene in a system. Changing a number, such as a threshold, is weak. Changing the rules is stronger. Changing what information flows and what the system aims for is stronger still.

The harness works at several levels at once:

- **Numbers:** thresholds and baselines. Useful, but easy to argue over.
- **Rules:** checks, boundaries and protected files.
- **Information:** failure messages that explain, trends that show drift, suppressions that stay visible.
- **Goals:** specs that say what the change is for, reviewed by people before work starts.

When a problem keeps coming back, push higher. A tighter threshold rarely fixes what a clearer spec would.

## Why this matters: intellectual debt

Technical debt is code that is costly to change. Intellectual debt is code that works, but that nobody understands: nobody knows why it looks the way it does, or what it would do in a case nobody tested.

Agents can create intellectual debt quickly. They produce plausible code at a pace no one can follow, and their reasons are rarely recorded. Their output is also agreeable: fluent, confident and quick to follow the direction it is given. A team can settle into a loop where nothing challenges its thinking. Over time, a product can [drift](concepts-drift.md) into something its own team cannot explain.

The harness works against this in two ways. Its checks keep code simple, bounded and on spec, so it stays possible to understand. And by taking the mechanical checking off people's hands, it leaves them attention for the parts only they can do: understanding, deciding and learning.

## The harness learns too

The outer loop includes the harness itself. When a problem slips through, the lesson becomes a new check, a tighter ratchet or a clearer spec. When a check only makes noise, it goes. The rules that judge the work are shaped by the work, in a loop of their own.

Working with agents also turns a mirror on how we work. Writing down what "good" means, clearly enough for a machine to check, makes a team agree on things it may never have said out loud.

## Further reading

Plan, do, study, act (Deming); build, measure, learn (*The Lean Startup*); bottlenecks (*The Goal*); leverage points (*Thinking in Systems*); habits that compound (*Atomic Habits*); fast and slow thinking (*Thinking, Fast and Slow*); and systems that loop back on themselves (Hofstadter). See [ideas behind the harness](https://brylie.github.io/agent-quality-harness/background/ideas/).
