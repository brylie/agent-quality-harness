---
title: Install the skills
description: Install the agent skills with the skills CLI, for one project or for all of them.
sidebar:
  order: 2
---

The skills install with the [skills CLI](https://skills.sh). It copies them into the right folder for your coding agent, and supports Claude Code, Codex, GitHub Copilot, Antigravity and many others.

## Install

From the root of the project you want to assess:

```sh
npx skills add brylie/agent-quality-harness
```

The CLI detects your coding agents and asks which to install for. Then ask your agent something like "assess this repository's quality harness".

## Options

| Goal | Command |
| --- | --- |
| See the skills before installing | `npx skills add brylie/agent-quality-harness --list` |
| Install one skill | `npx skills add brylie/agent-quality-harness --skill assess-quality-harness` |
| Install for one agent | `npx skills add brylie/agent-quality-harness -a claude-code` |
| Install for all your projects | `npx skills add brylie/agent-quality-harness -g` |
| Get a newer version later | `npx skills update` |

Project installs go into your repository, so the whole team gets the same skills and versions. A global install is handy for trying the skill on several projects.

## What you get

| Skill | What it does |
| --- | --- |
| `assess-quality-harness` | Lists the checks your repository already enforces, compares them with the [policy catalog](/catalog/overview/), and proposes up to five next steps. It changes nothing until you agree. |

Each skill carries its own copy of the pages it needs, so it works without network access and behaves the same until you update it.

## Without the CLI

Copy a folder from [`skills/`](https://github.com/brylie/agent-quality-harness/tree/main/skills) into your agent's skills folder, for example `.claude/skills/` for Claude Code or `.agents/skills/` for agents that read that folder. See [coding agents](/tools/coding-agents/) for where each agent looks.

## Next

[First steps](/start/first-steps/) shows the order to add checks in, whether the skill proposes them or you build them by hand.

## Telemetry

The skills CLI sends anonymous install counts, which is how skills appear on the [skills.sh](https://skills.sh) leaderboard. Set `DISABLE_TELEMETRY=1` to turn it off.
