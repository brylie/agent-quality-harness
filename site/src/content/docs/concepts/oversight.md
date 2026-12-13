---
title: Oversight people can do
description: A person watching a mostly reliable machine is a weak safeguard. Design review so people stay engaged, skilled and able to catch what matters.
sidebar:
  order: 8
---

This site keeps people in the outer loop, to catch what the checks miss. But a person watching a mostly reliable machine is not automatically a safeguard. Research on automation in aviation and industry, now confirmed with coding agents, shows how that kind of oversight fails, and what helps.

## The irony of automation

In 1983, Lisanne Bainbridge described the *ironies of automation*.[^bainbridge] Designers automate the routine work they understand, and leave people to watch and to step in when something unusual happens. Two problems follow. People are poor at watching for long stretches when nothing goes wrong. And because the machine now does the routine work, people lose the practice they need for the rare day it fails.

Two effects make it worse:

- **Automation bias and complacency.** People tend to accept what an automated system suggests, and miss errors they would have caught on their own. This grows when the system is usually right and the person is busy.[^complacency]
- **Out of the loop.** A person who is not doing the work loses track of the system's state. When something fails, they first have to work out what is going on, which takes time they may not have.[^ootl]

## The same pattern with coding agents

A 2026 study gave people programming tasks with an agent whose output was sometimes correct, sometimes visibly broken, and sometimes subtly wrong while still passing checks. Participants were often highly confident while missing the silent defects. They ran generic checks rather than ones aimed at the risk, and misread the evidence they did gather.[^looks-fine]

Skills fade too. In another experiment, developers who learned a new library with AI help understood it less well, and were worse at reading and debugging its code. Those who used AI to ask questions and get explanations kept more of what they learned.[^skill-formation]

So the outer loop is not independent of the inner one. The better the agent handles routine work, the easier it is for the person watching it to stop really looking. "A person reviews it" is only a safeguard if the review is designed to work.

## Designing oversight that works

- **Think before you look.** Before reading a change, write down what could go wrong with it: the edge cases, the risky paths. Then check those. Researchers call this a *cognitive forcing function*. It works, though people tend to dislike it.[^forcing]
- **Match autonomy to risk.** Let agents work freely on changes that checks can fully verify and that do little harm if wrong. Keep people actively involved in changes to security, data, architecture, or anything ambiguous.
- **Ask for evidence, not reassurance.** A fluent summary can make a wrong change look right. Ask for things you can check: a test that failed before the fix and passes after, a small diff, a link to the spec.
- **Audit by surprise.** Now and then, review a change in depth that the routine checks passed, or test the running product directly. Spot checks outside the normal dashboard catch what the dashboard was gamed to show. See [gaming the checks](/concepts/gaming/).
- **Keep people building.** Make sure engineers still write, read and debug real code, especially in the core of the system. Use AI to explain while learning, not only to produce. See [the life cycle](/concepts/life-cycle/#why-this-matters-intellectual-debt).
- **Leave slack.** A reviewer at full load cannot look closely. See [queues and batch size](/concepts/queues/).

## Further reading

"Ironies of Automation" (Lisanne Bainbridge), and the work of Raja Parasuraman and Mica Endsley on automation and awareness. See [ideas behind the harness](/background/ideas/#people-and-teams).

[^bainbridge]: Lisanne Bainbridge, [Ironies of Automation](https://doi.org/10.1016/0005-1098(83)90046-8), *Automatica*, 1983.
[^complacency]: Raja Parasuraman and Dietrich H. Manzey, [Complacency and Bias in Human Use of Automation: An Attentional Integration](https://doi.org/10.1177/0018720810376055), *Human Factors*, 2010.
[^ootl]: Mica R. Endsley and Esin O. Kiris, [The Out-of-the-Loop Performance Problem and Level of Control in Automation](https://doi.org/10.1518/001872095779064555), *Human Factors*, 1995.
[^looks-fine]: Dinithi Dissanayake and others, [Looks Fine to Me: Understanding Oversight in Agentic Interactions](https://arxiv.org/abs/2610.27801), 2026.
[^skill-formation]: Judy Hanwen Shen and Alex Tamkin, [How AI Impacts Skill Formation](https://arxiv.org/abs/2601.20245), 2026.
[^forcing]: Zana Buçinca, Maja Barbara Malaya and Krzysztof Z. Gajos, [To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-Assisted Decision-Making](https://doi.org/10.1145/3449287), *Proceedings of the ACM on Human-Computer Interaction*, 2021.
