---
title: Ideas behind the harness
description: The books and ideas this harness borrows from, and how each one shows up in practice.
sidebar:
  order: 1
---

Little in this harness is new. Most of it comes from ideas that engineers, designers and managers have discussed for decades, in the long pursuit of good outcomes: software that works, products people value, teams that do their best work. The harness applies those ideas to a new situation: code written faster than people can read it.

This page traces those ideas to their sources, for readers who want to go deeper. The summaries are our own words. Read the books for the authors' versions, which are richer than any summary. Each title links to its Wikipedia article, or to the author or idea where the book has no article of its own.

## Quality and attention

**[Zen and the Art of Motorcycle Maintenance](https://en.wikipedia.org/wiki/Zen_and_the_Art_of_Motorcycle_Maintenance)**, Robert Pirsig. Quality is easier to recognize than to define. The harness does not try to define it. It checks the parts that can be defined, so people have attention left for the parts that cannot.

**[Thinking, Fast and Slow](https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow)**, Daniel Kahneman. We think in two modes: fast and intuitive, and slow and deliberate. Fast thinking trusts what looks familiar and fluent, and agent code always looks fluent. So the harness gives fast, mechanical checking to machines, and saves people's slow thinking for the spec and the review. See [the life cycle](/concepts/life-cycle/).

**[Amusing Ourselves to Death](https://en.wikipedia.org/wiki/Amusing_Ourselves_to_Death)**, Neil Postman. A medium shapes what it can say. Television, Postman argued, turned public discussion into entertainment: easy to take in, hard to think with. Agent output has a similar pull. It is fluent, agreeable and endless, and a team can consume it without being challenged. The harness, and the people in its outer loop, are there to push back. See [drift](/concepts/drift/).

**[Meditations](https://en.wikipedia.org/wiki/Meditations)**, Marcus Aurelius. Focus on what is in your control, and do the task in front of you well. A ratchet works the same way: no one has to fix the whole codebase, only leave their own change better. See [ratchets](/concepts/ratchets-and-waivers/).

## Quality built in

**[Out of the Crisis](https://en.wikipedia.org/wiki/W._Edwards_Deming)**, W. Edwards Deming. You cannot inspect quality into a product. It has to be built into the process that makes it. Line-by-line review of agent code is a form of inspection; the harness puts the checks into the process instead. Deming's [Plan-Do-Study-Act cycle](https://en.wikipedia.org/wiki/PDCA) is also the shape of [the life cycle's](/concepts/life-cycle/) outer loop.

**[Toyota Production System](https://en.wikipedia.org/wiki/Toyota_Production_System)**, Taiichi Ohno. Two of its ideas appear directly in the harness. [Autonomation](https://en.wikipedia.org/wiki/Autonomation), or *jidoka*, is automation with a human touch: a machine stops the line itself when something is wrong, so a person can look. That is the stop gate. [Poka-yoke](https://en.wikipedia.org/wiki/Poka-yoke), or mistake-proofing, designs a process so the wrong action is impossible. That is the tool gate and protected files. See [the agent loop](/concepts/agent-loop/).

**[The Checklist Manifesto](https://en.wikipedia.org/wiki/The_Checklist_Manifesto)**, Atul Gawande. In complex expert work, a short checklist catches what skill alone misses. The [assess skill](/start/install/) is a checklist for a codebase.

## Complexity and design

**[Code Complete](https://en.wikipedia.org/wiki/Code_Complete)**, Steve McConnell. Managing complexity is the central technical job in software. Every other technique serves it. See [complexity](/concepts/complexity/).

**[A Philosophy of Software Design](https://en.wikipedia.org/wiki/John_Ousterhout)**, John Ousterhout. Complexity comes from dependencies and obscurity. A *tactical* programmer makes each change work as fast as possible; a *strategic* programmer invests a little in the design each time. Agents are tactical by default, which explains much of their over-engineering and drift. See [complexity](/concepts/complexity/#tactical-and-strategic-work).

**[The Mythical Man-Month](https://en.wikipedia.org/wiki/The_Mythical_Man-Month)**, Frederick Brooks. Adding people to a late project makes it later, because communication costs grow faster than the team. And a system needs conceptual integrity: one coherent design, not many good ideas bolted together. More parallel agents do not make a project faster on their own, and without enforced [boundaries](/concepts/boundaries/), each agent's local choices erode the design.

**[Clean Code](https://en.wikipedia.org/wiki/Robert_C._Martin)**, Robert C. Martin. Small, clearly named units are easier to read and change. The harness borrows the aim, not strict size rules: fixed small limits push agents into splitting code into pointless helpers.

**[Refactoring](https://en.wikipedia.org/wiki/Code_refactoring)**, [Martin Fowler](https://en.wikipedia.org/wiki/Martin_Fowler_(software_engineer)). Improve the design of existing code in small steps that do not change what it does, with tests as the proof. Fowler, borrowing Kent Beck's image, says a programmer wears one of two hats at a time: adding behavior, or restructuring. An agent may wear both at once unless told not to. See [refactor or change behavior](/concepts/refactor-or-change/).

**[Design Patterns](https://en.wikipedia.org/wiki/Design_Patterns)**, Gamma, Helm, Johnson and Vlissides. Named solutions to recurring design problems. The lasting gift is a shared vocabulary: "use a strategy here" says a lot in three words. Named patterns, like named boundaries, give people and agents a common language for design, in any paradigm.

**[Structure and Interpretation of Computer Programs](https://en.wikipedia.org/wiki/Structure_and_Interpretation_of_Computer_Programs)**, Abelson and Sussman. Abstraction barriers let you use a part of a system without knowing how it works inside. The harness's [boundaries](/concepts/boundaries/) are abstraction barriers that a machine can enforce.

**[Domain-Driven Design](https://en.wikipedia.org/wiki/Domain-driven_design)**, Eric Evans. Bounded contexts give each part of a system its own model and language, and a ubiquitous language keeps code and conversation in step. Both appear here, in [boundaries](/concepts/boundaries/) and in the [terms](/concepts/terms/) page.

***Building Evolutionary Architectures***, Neal Ford, Rebecca Parsons and Patrick Kua. Architecture changes over time, so protect the qualities that matter with automated *fitness functions*: checks that fail when the architecture drifts. Boundary checks and ratchets are fitness functions.

**[The Architecture of Open Source Applications](https://aosabook.org/en/)**, edited by Amy Brown and Greg Wilson. Real systems, described by the people who built them. A good source of examples for where to draw boundaries, and why.

## Feedback and control

**[Cybernetics](https://en.wikipedia.org/wiki/Cybernetics:_Or_Control_and_Communication_in_the_Animal_and_the_Machine)**, [Norbert Wiener](https://en.wikipedia.org/wiki/Norbert_Wiener). The study of control through feedback, named after the Greek word for a ship's helmsman. Measure, compare with the goal, correct, repeat. The harness is a control loop of exactly this kind. See [control](/concepts/control/).

***An Introduction to Cybernetics***, [W. Ross Ashby](https://en.wikipedia.org/wiki/W._Ross_Ashby). The [law of requisite variety](https://en.wikipedia.org/wiki/Variety_(cybernetics)): a controller can only handle as many kinds of problem as it can tell apart. A harness controls only what its checks can see, which is why people stay in the loop for the rest.

**[Feedback Systems](https://www.cds.caltech.edu/~murray/amwiki/)**, [Karl Johan Åström](https://en.wikipedia.org/wiki/Karl_Johan_%C3%85str%C3%B6m) and Richard Murray. An introduction to [control theory](https://en.wikipedia.org/wiki/Control_theory) for scientists and engineers, free to read online on the authors' site. Control theory names the ways a steered system goes wrong: delay, overshoot, swinging and a gap that never closes. Each has a match in software, from slow review to over-engineering. See [control](/concepts/control/#four-ways-control-goes-wrong).

***Behavior: The Control of Perception***, [William T. Powers](https://en.wikipedia.org/wiki/William_T._Powers). The root of [perceptual control theory](https://en.wikipedia.org/wiki/Perceptual_control_theory): living systems act to control what they perceive, not what they do. An agent works until the check passes, so the check had better mean what it says. See [gaming the checks](/concepts/gaming/).

***The Dream Machine***, M. Mitchell Waldrop. The story of [J. C. R. Licklider](https://en.wikipedia.org/wiki/J._C._R._Licklider), whose 1960 paper ["Man-Computer Symbiosis"](https://en.wikipedia.org/wiki/Man-Computer_Symbiosis) imagined people and computers as partners: people set goals and judge results, and machines do the routine work. That is the division of work in [the life cycle](/concepts/life-cycle/#where-people-stay-in-the-loop).

**[Organizational Learning](https://en.wikipedia.org/wiki/Double-loop_learning)**, Chris Argyris and Donald Schön. Single-loop learning corrects the action; double-loop learning questions the rules behind it. A failing check is the first loop. Turning a repeated failure into a new check, or deleting a rule that no longer helps, is the second. See [control](/concepts/control/#present-past-and-trend).

**[Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/)**, Jon Nen. Practical rules from running coding agents in loops at a startup: limit open work, give each loop one job and one owner, close every loop with real feedback, let some loop delete, and add stop conditions and a manual stop. It also shows how merging low-risk changes without a person widens review. See [constraints](/concepts/constraints/#widening-review-merge-by-risk) and [parallel agents](/concepts/parallel-agents/#stop-conditions).

## Systems, flow and drift

**[Thinking in Systems](https://en.wikipedia.org/wiki/Thinking_In_Systems:_A_Primer)**, Donella Meadows. Systems are made of stocks, flows and feedback loops, and their behavior comes from their structure. Meadows ranked the [places to intervene](https://en.wikipedia.org/wiki/Twelve_leverage_points) in a system: changing a number is weak; changing rules, information flows and goals is stronger. Checks are rules. Spec review and shared goals sit higher. See [the life cycle](/concepts/life-cycle/#where-to-push).

**[The Goal](https://en.wikipedia.org/wiki/The_Goal_(novel))**, Eliyahu Goldratt. A system moves only as fast as its bottleneck, and speeding up anything else just builds a queue. With agents, code is often no longer the bottleneck; review often is. The harness relieves that bottleneck by moving checking to machines and moving human attention to the spec.

***Goldratt's Theory of Constraints***, H. William Dettmer. A practical guide to the [theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints). Its five focusing steps (find the constraint, waste none of its time, set everything else to its pace, widen it, then start again)[^toc] apply directly to review in agentic development. Its thinking tools, such as the evaporating cloud and the checklist for testing causal claims, help a team reason clearly about why things go wrong. See [constraints and flow](/concepts/constraints/) and [reasoning checks](/concepts/life-cycle/#reasoning-checks).

***The Principles of Product Development Flow***, Donald Reinertsen. Queueing theory and economics applied to product work. Hidden queues, not slow work, cause most delay; waiting grows fast as people approach full load; small batches and limits on work in progress keep feedback fast. See [queues and batch size](/concepts/queues/).

**The Phoenix Project**, Gene Kim, Kevin Behr and George Spafford. A novel about an IT department learning to work in flow, which helped start the [DevOps](https://en.wikipedia.org/wiki/DevOps) movement. Work is visible, feedback is fast, and teams learn from every failure. The same three habits run through the harness.

***Drift into Failure***, [Sidney Dekker](https://en.wikipedia.org/wiki/Sidney_Dekker), and ***The Challenger Launch Decision***, Diane Vaughan. Complex systems fail through many small steps that each seemed reasonable. Vaughan named this the [normalization of deviance](https://en.wikipedia.org/wiki/Normalization_of_deviance). It is exactly how codebases drift. See [drift](/concepts/drift/).

***Engineering a Safer World***, [Nancy Leveson](https://en.wikipedia.org/wiki/Nancy_Leveson). Accidents in complex systems are control problems: a controller acts on a wrong picture of the system, or gets feedback too late. Her STPA method (System-Theoretic Process Analysis) asks what could go wrong with each control action before anything breaks. See [hazards](/concepts/hazards/#finding-hazards-before-they-happen).

**Brain of the Firm**, [Stafford Beer](https://en.wikipedia.org/wiki/Stafford_Beer). The [viable system model](https://en.wikipedia.org/wiki/Viable_system_model) describes the functions any organization needs to survive, including an independent audit channel outside routine reporting. Its lesson for the harness: routine checks can be gamed, so spot checks by surprise belong in the design. See [gaming the checks](/concepts/gaming/).

**[Code as a Crime Scene](https://accu.org/journals/overload/21/117/tornhill_1835)**, Adam Tornhill. Version control is a record of where a team spends its effort. Code that is both complex and changed often is where problems gather, and files that keep changing together reveal hidden coupling. See [hotspots](/concepts/hotspots/).

## Chance, cause and resilience

**[Fooled by Randomness](https://en.wikipedia.org/wiki/Fooled_by_Randomness)**, Nassim Nicholas Taleb. We mistake luck for skill and read patterns into noise. Agents are not deterministic: the same request can give different code. A passing run may be luck, so the harness judges every run by the same fixed checks, not by one good outcome.

**[The Book of Why](https://en.wikipedia.org/wiki/The_Book_of_Why)**, Judea Pearl and Dana Mackenzie. How to tell a cause from a coincidence. When defects fall after a new check arrives, did the check do it? Pearl's tools help a team ask that honestly, instead of crediting whatever changed last. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).

**[Antifragile](https://en.wikipedia.org/wiki/Antifragile_(book))**, Nassim Nicholas Taleb. Some systems get stronger from shocks. A harness can be one: each failure that slips through becomes a new check, so the system improves from its mistakes. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).

**[How Complex Systems Fail](https://how.complexsystems.fail/)**, Richard I. Cook. A short list of points about failure in complex systems. Failure needs several faults at once, so a single root cause does not exist, and hindsight makes the past look simpler than it was. A postmortem that stops at a cause outside the team changes nothing. See [the organization](/concepts/organization/#when-the-root-cause-is-somewhere-else).

## Small steps and habits

**[Atomic Habits](https://en.wikipedia.org/wiki/Atomic_Habits)**, James Clear. Lasting change comes from small habits that compound, not from big efforts. A new habit sticks best when it is anchored to something you already do: "after I do this, I will do that." Good habits should be easy to start, and bad ones hard.

The harness is a set of habits at different scales. A hook anchors a check to something the agent already does: after each edit, run the fast checks. A ratchet is a small improvement that compounds. Fast checks make the good path easy, and protected files make the bad path hard.

**[The Pragmatic Programmer](https://en.wikipedia.org/wiki/The_Pragmatic_Programmer)**, Andy Hunt and Dave Thomas. One broken window left unrepaired invites more, until neglect becomes normal. A silenced check or a stale suppression is a broken window. This is why [suppressions](/concepts/suppressions/) stay visible and ratchets never move back.

**[The Lean Startup](https://en.wikipedia.org/wiki/The_Lean_Startup)**, Eric Ries. Build, measure, learn, in small batches. Learn from evidence, not assumptions. The harness grows the same way: add a check after a real failure, measure whether it helps, and remove it if it does not. See [principles](/concepts/principles/).

## Starting and changing

**[Zero to One](https://en.wikipedia.org/wiki/Zero_to_One)**, Peter Thiel. Doing something new (going from zero to one) is different from copying what works (going from one to many). Every change starts at zero: a greenfield project, a new feature, a fix. The harness keeps each one aimed at its intent from the first step, at the scale of the line, the change and the product.

**[Founders at Work](https://en.wikipedia.org/wiki/Founders_at_Work)**, Jessica Livingston. Interviews with founders about their earliest days. Early on, speed and learning matter most, and quality practice has to be light enough not to slow them. That is why the harness starts with a few checks and grows from real failures.

**[The Innovator's Dilemma](https://en.wikipedia.org/wiki/The_Innovator's_Dilemma)**, Clayton Christensen. Successful organizations often miss a new technology, because it starts out worse at what they already do well. Agentic development may be such a shift. The habits that made line-by-line review work will not carry over unchanged, and teams that adapt their practice, not just their tools, will do better.

**The E-Myth**, [Michael E. Gerber](https://en.wikipedia.org/wiki/Michael_E._Gerber). Most small businesses struggle because their owners work *in* the business, doing the work, and never *on* it, building the system that does the work. Fixing the same agent mistake by hand each week is working in the system. Turning it into a check is working on it. See [principles](/concepts/principles/).

## Specs and correctness

**[How to Design Programs](https://en.wikipedia.org/wiki/How_to_Design_Programs)**, Felleisen, Findler, Flatt and Krishnamurthi. A design recipe: state the purpose, write examples, then write the code, and let the examples become tests. This is spec-first development in miniature. See [spec traceability](/concepts/spec-traceability/).

***Specification by Example***, [Gojko Adzic](https://en.wikipedia.org/wiki/Gojko_Adzic). Teams agree on concrete examples of behavior, and those examples become automated tests: [specification by example](https://en.wikipedia.org/wiki/Specification_by_example). It is the practical root of behavior-driven specs.

**[The Art of Computer Programming](https://en.wikipedia.org/wiki/The_Art_of_Computer_Programming)**, Donald Knuth. Careful, precise reasoning about what code does. Knuth also once warned that a proof of correctness does not replace running the code. Proofs, contracts and tests check different things, and the strongest assurance uses more than one.

## Loops and self-reference

**[Gödel, Escher, Bach](https://en.wikipedia.org/wiki/G%C3%B6del,_Escher,_Bach)** and **[I Am a Strange Loop](https://en.wikipedia.org/wiki/I_Am_a_Strange_Loop)**, Douglas Hofstadter. Systems that refer to themselves, and loops that pass through several levels and arrive back where they started. Gödel showed that any rich enough formal system contains truths it cannot prove about itself.

Two ideas follow for the harness, by analogy. First, no set of checks can capture everything that quality means; people stay in the loop for the rest. Second, the harness is itself a loop: it judges the code, and what slips through changes the harness. See [the life cycle](/concepts/life-cycle/#the-harness-learns-too).

## Minds and machines

**[The Society of Mind](https://en.wikipedia.org/wiki/Society_of_Mind)**, [Marvin Minsky](https://en.wikipedia.org/wiki/Marvin_Minsky). Intelligence emerges from many simple parts, none of them intelligent alone. A harness works the same way: many small checks, each simple, together catch what no single reviewer could. See [architecture](/concepts/architecture/#many-small-checks).

**[Mindstorms](https://en.wikipedia.org/wiki/Mindstorms_(book))**, [Seymour Papert](https://en.wikipedia.org/wiki/Seymour_Papert). People learn best by making things, and a bug is something to learn from, not a failure. This is [constructionism](https://en.wikipedia.org/wiki/Constructionism_(learning_theory)). A team that only reviews agent code slowly loses its understanding, so the harness leaves people real building to do. See [the life cycle](/concepts/life-cycle/#why-this-matters-intellectual-debt).

**[Superintelligence](https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies)**, Nick Bostrom. How to keep control of systems that may become more capable than their makers. Two ideas apply to today's agents already: limit what a system can do, rather than only trusting what it intends; and expect it to satisfy the letter of a goal instead of its spirit, which AI research calls [specification gaming](https://en.wikipedia.org/wiki/Reward_hacking). See [gaming the checks](/concepts/gaming/).

## People and teams

**"[Ironies of Automation](https://doi.org/10.1016/0005-1098(83)90046-8)"**, Lisanne Bainbridge. Automating the routine work leaves people watching, which they do poorly, and takes away the practice they need when the machine fails. Later work on automation bias and situation awareness, by Raja Parasuraman, Mica Endsley and others, explains why. See [oversight people can do](/concepts/oversight/).

**[Peopleware](https://en.wikipedia.org/wiki/Peopleware:_Productive_Projects_and_Teams)**, Tom DeMarco and Timothy Lister. Most problems in software projects are human, not technical. Interruptions break the focus that good work needs. A noisy check is an interruption, so checks that cry wolf get fixed or removed, and fast checks keep feedback inside the flow of work.

**[Accelerate](https://en.wikipedia.org/wiki/Accelerate_(book))**, Nicole Forsgren, Jez Humble and Gene Kim. Research on what makes software teams effective, measured by how fast and how safely they deliver. Speed and stability go together; they are not a trade-off. The harness aims at both.

***The Manager's Path***, Camille Fournier. How engineers grow into technical leaders: from mentoring, to leading a team, to leading leaders. Directing agents asks for many of the same skills, earlier in a career: clear direction, good delegation and careful review.

***Extreme Ownership***, Jocko Willink and Leif Babin. Leaders own everything in their world, including the failures. For the harness: whoever merges a change owns it, whatever wrote it.

## Limits and judgment

**"Dilemmas in a General Theory of Planning"**, Horst Rittel and Melvin Webber. Some problems are [wicked](https://en.wikipedia.org/wiki/Wicked_problem): they cannot be fully defined in advance, and have only better and worse answers. Deciding what software should do is often one. A control loop needs a target; finding it is other work. See [where the control view stops](/concepts/limits/).

**"Programming as Theory Building"**, Peter Naur. The real product of programming is the programmers' understanding of how the program relates to the world, which code and documents cannot fully hold. A codebase nobody understands is in trouble, however well it is checked.

**The [Cynefin framework](https://en.wikipedia.org/wiki/Cynefin_framework)**, Dave Snowden. In ordered situations, measure and correct. In complex ones, cause and effect are clear only looking back, and small experiments beat tight control.

**Safety-II and resilience engineering**, Erik Hollnagel and David Woods. Things usually go right because people adapt, not only because they follow rules. Resilience needs slack, and efficiency quietly removes it.

**[Intellectual Debt](https://medium.com/berkman-klein-center/from-technical-debt-to-intellectual-debt-in-ai-e05ac56a502c)**, Jonathan Zittrain. When we accept answers that work without knowing why, we borrow against future understanding. Agent-written code invites the same debt. See [the life cycle](/concepts/life-cycle/#why-this-matters-intellectual-debt).

## Clarity

**[The Elements of Style](https://en.wikipedia.org/wiki/The_Elements_of_Style)**, William Strunk Jr. and E. B. White. Cut words that add nothing. Prefer the concrete, the definite and the active. This shapes how the site is written, and how every check's failure message reads. See [writing docs](/contributing/writing-docs/).

**[On Writing Well](https://en.wikipedia.org/wiki/On_Writing_Well)**, William Zinsser. Clear writing comes from clear thinking, and most first drafts are better for losing many of their words. Specs, docs, failure messages and code are all writing, and all are read far more often than they are written.

**[Don't Make Me Think](https://en.wikipedia.org/wiki/Don%27t_Make_Me_Think)**, Steve Krug. Good design is self-evident: people should not have to puzzle over what to do next. A failure message should be the same: what is wrong, why, and what to do, with no puzzling.

[^toc]: H. William Dettmer, [Goldratt's Theory of Constraints: A Systems Approach to Continuous Improvement](https://www.econbiz.de/Record/goldratt-s-theory-of-constraints-a-systems-approach-to-continuous-improvement-dettmer-william/10004321945), ASQ Quality Press, 1997. Summary: Wikipedia, [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints).
