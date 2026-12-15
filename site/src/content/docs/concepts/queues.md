---
title: Queues and batch size
description: Work that waits is invisible, and it grows faster than you expect. Keep reviewers below full load, keep changes small, and review in order of value.
---

In a factory, unfinished work piles up where everyone can see it. In software, it hides: open pull requests, unreviewed changes, specs waiting for a decision. Donald Reinertsen applied the mathematics of queues to product development, and his central lesson is that these hidden queues, not slow work, cause most delay.[^reinertsen] Agents make this lesson urgent, because they fill queues faster than any team could before.

This page builds on [constraints and flow](/concepts/constraints/), which explains why review is often the narrow point. Here is what happens in front of it.

## Busy reviewers mean long waits

<svg viewBox="0 0 760 300" role="img" aria-label="A curve of waiting time against how busy reviewers are. Waiting stays low until reviewers are about half busy, then rises fast: four times the time of one review at 80 percent busy, and nine times at 90 percent." style="width:100%;height:auto;font-family:inherit">
  <path d="M60 250H700" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <path d="M60 250V40" fill="none" stroke="var(--sl-color-gray-4)" stroke-width="1.5"/>
  <path d="M572 60V250" fill="none" stroke="var(--sl-color-accent)" stroke-width="1.5" stroke-dasharray="6 5"/>
  <polyline points="60,250 188,247.5 316,243.3 380,240 444,235 508,226.7 572,210 604,193.3 636,160 652,126.7 668,60" fill="none" stroke="var(--sl-color-gray-2)" stroke-width="2.25"/>
  <g fill="var(--sl-color-accent-high)">
    <circle cx="380" cy="240" r="4"/><circle cx="572" cy="210" r="4"/><circle cx="636" cy="160" r="4"/>
  </g>
  <g font-size="12" fill="var(--sl-color-gray-2)">
    <text x="380" y="226" text-anchor="middle" fill="var(--sl-color-white)">1×</text>
    <text x="558" y="204" text-anchor="end" fill="var(--sl-color-white)">4×</text>
    <text x="622" y="154" text-anchor="end" fill="var(--sl-color-white)">9×</text>
    <text x="564" y="80" text-anchor="end" font-weight="600" fill="var(--sl-color-accent-high)">Past 80% busy, waiting grows fast</text>
    <text x="70" y="44">Waiting time, in reviews</text>
    <text x="60" y="270" text-anchor="middle">0%</text>
    <text x="380" y="270" text-anchor="middle">50%</text>
    <text x="700" y="270" text-anchor="middle">100%</text>
    <text x="380" y="292" text-anchor="middle">How busy the reviewers are</text>
  </g>
</svg>

In the simplest model of a queue, the average wait, measured in units of the work itself, is `busy / (1 − busy)`.[^mm1] At 50% busy, a change waits about as long as its review takes. At 80%, four times as long. At 90%, nine times. Real queues are messier, but the shape holds: the last few percent of utilization cost the most waiting. A team where any of several reviewers can take any change waits less at the same load, because the work is pooled.[^mmc] Code owners and specialist reviewers split that pool back into single-reviewer queues, each with the steep curve.

Waiting is not only slow. It is [feedback delay](/concepts/control/#four-ways-control-goes-wrong). While a change waits, the agent and the team build more on top of it. When review finally finds a problem, more work has to be redone. A reviewer kept fully busy is the most expensive way to run a team.

## Hidden overload

The curve is not a straight line, and that is why overload surprises people. Going from 50% to 60% busy adds about half a review's time to the wait. Going from 85% to 95% busy more than triples it. Near the top, small changes in load cause large, unpredictable swings in delay.

Variation makes it worse. Kingman's formula, a well-known approximation, multiplies three things: a term for how busy the server is, a term for how much the arrivals and the work vary, and the time one item takes.[^kingman] Agentic work adds variation: one request gives a ten-line change, the next a change to fifty files. More variation means longer waits at the same level of load.

The same holds for whole teams, not only reviewers. A team planned at 100% of its hours has no room for the variation real work brings, and its queues grow. From outside, it looks like a mystery: everyone is busy, yet a single feature takes months. Product managers ask why everything is so slow. The answer is often that the team is overloaded and nobody can see it, because capacity and load are not visible anywhere.

Three habits make overload visible and keep it in check:

- **Show capacity and load side by side.** Hours available against hours planned, and work started against work finished.
- **Plan below full load,** so the variation in real work has room.
- **Reduce variation.** Small changes of similar size flow better than a mix of tiny and huge ones.

This is one of the main reasons agentic development disappoints. The agents are fast, but the gain disappears into queues in front of overloaded people. See [the organization is a loop too](/concepts/organization/).

## Slow down to speed up

It sounds backwards, and it is one of the oldest lessons in the field: to get more done, start less. Aesop's tortoise beat the hare by keeping a steady pace.[^tortoise] The theory of constraints says the same in modern terms: set every step to the pace of the narrowest one, even if that leaves other steps idle. See [constraints and flow](/concepts/constraints/#the-five-focusing-steps).

Road traffic shows why, in plain physics. A road carries the most cars per hour at a moderate density. Push more cars onto it and the flow does not rise; it falls, and the traffic jams.[^traffic] Jams can even form with no bottleneck at all. In a well-known experiment, drivers circling a track at steady speed soon formed a jam out of small variations alone, and the jam traveled backwards like a wave.[^sugiyama] Too much pressure on a system creates its own blockage. The same wave explains why a jam is often still there after its cause is gone: the broken-down car has been towed, but the wave keeps moving backwards through the cars behind it.[^traffic-wave]

Queues of work behave the same way. A backlog that builds up during a release freeze or an incident does not vanish when the cause is fixed. It drains only while work arrives more slowly than it is finished, which takes spare capacity. A team with no slack never clears it.

Little's law turns this into arithmetic: the average number of items in a system equals the rate they arrive times how long each one stays.[^little] At a fixed delivery rate, more work in progress means each item takes longer. Starting less is how each piece finishes sooner.

For agentic development, slowing down looks like this: fewer parallel agent sessions than the review queue can absorb, smaller changes, a pause to write the spec before the agent starts, and spare capacity left on purpose. None of it feels fast. All of it makes the work arrive sooner.

## Small batches

Every change has two costs. The *transaction cost* is the fixed effort of handling it at all: running the checks, opening the review, deploying. The *holding cost* is the damage done while it waits: stale context, merge conflicts, bugs found late. Large batches save transaction cost and pay a lot of holding cost. Small batches do the opposite. The best size is where the two balance.

A harness changes that balance. When checks are automatic and fast, the transaction cost of a small change falls, so the best batch gets smaller. That is the economic case for small changes with one purpose, and for limiting diff size. See [refactor or change behavior](/concepts/refactor-or-change/).

Agents push the other way. One request can produce a change that touches dozens of files. Large changes are harder to review well, wait longer, and drag more scope in with them.

## What to measure, and what to limit

- **Measure the queue.** Count open pull requests and how long each has waited. A queue that is not measured is not managed, and in software it is easy not to see.
- **Limit work in progress.** Cap open agent pull requests per reviewer. When the cap is reached, agents stop starting new work, the [windup](/concepts/control/#when-the-queue-is-full) remedy.
- **Limit change size.** A check on lines or files changed keeps batches small, with a [waiver](/concepts/terms/#waiver) for the rare change that cannot be split.
- **Leave slack.** Plan reviewers' time below full load. The spare capacity is what keeps waits short, and it gives room to learn and to handle surprises.

## Review in order of value

Not every change deserves the same review. Reinertsen asks one economic question of all queued work: how much value is lost for each week it waits? He calls this the *cost of delay*.[^reinertsen] Changes with a high cost of delay and a short review go first.

Risk matters as much as value. A change to payment handling or access control deserves a careful person; a change to a test helper with full checks green may need only a glance. Matching the depth of review to the risk of the change spends scarce attention where it counts. See [oversight people can do](/concepts/oversight/).

## Further reading

*The Principles of Product Development Flow* (Donald Reinertsen). See [ideas behind the harness](/background/ideas/#systems-flow-and-drift).

[^reinertsen]: Donald G. Reinertsen, *The Principles of Product Development Flow*, Celeritas Publishing, 2009. A short introduction to two of its ideas: Stefan Thomke and Donald Reinertsen, [Six Myths of Product Development](https://hbr.org/2012/05/six-myths-of-product-development), *Harvard Business Review*, 2012.
[^mm1]: Wikipedia, [M/M/1 queue](https://en.wikipedia.org/wiki/M/M/1_queue). The average waiting time is ρ/(μ(1 − ρ)), where ρ is utilization and 1/μ is the time one item takes.
[^kingman]: Wikipedia, [Kingman's formula](https://en.wikipedia.org/wiki/Kingman%27s_formula). Average wait ≈ (ρ / (1 − ρ)) × ((c_a² + c_s²) / 2) × τ, where ρ is utilization, c_a and c_s measure how much arrivals and work vary, and τ is the time one item takes.
[^tortoise]: Wikipedia, [The Tortoise and the Hare](https://en.wikipedia.org/wiki/The_Tortoise_and_the_Hare), one of Aesop's fables.
[^traffic]: Wikipedia, [Fundamental diagram of traffic flow](https://en.wikipedia.org/wiki/Fundamental_diagram_of_traffic_flow).
[^sugiyama]: Yuki Sugiyama and others, [Traffic jams without bottlenecks: experimental evidence for the physical mechanism of the formation of a jam](https://doi.org/10.1088/1367-2630/10/3/033001), *New Journal of Physics*, 2008.
[^little]: Wikipedia, [Little's law](https://en.wikipedia.org/wiki/Little%27s_law). L = λW: items in the system equal the arrival rate times the time each item spends there.
[^traffic-wave]: Wikipedia, [Traffic wave](https://en.wikipedia.org/wiki/Traffic_wave).
[^mmc]: Wikipedia, [M/M/c queue](https://en.wikipedia.org/wiki/M/M/c_queue).
