---
title: The agent loop
description: Running checks while the agent works, and stopping it from weakening the checks.
skills: [assess-quality-harness]
---

The agent loop is the innermost of the [life cycle's](/concepts/life-cycle/) loops: the many small turns an agent takes within one change. It turns fastest, so it is where most checks belong.

The CI gate finds problems after the agent has finished and built more code on top of them. Gates inside the agent's loop find them at the moment they appear, when they are cheapest to fix.

## What a hook is

A hook is a command that the coding agent runs at a fixed point in its work, such as before a tool call or after a file edit. The agent passes the hook a description of the event as JSON. The hook's result decides what happens next: let the action go ahead, block it, or send a message back to the agent.

Hooks are deterministic. The agent does not decide whether a hook runs, so it cannot skip one by choice or argue with it. That is why they suit quality checks better than instructions do. They are still not a security boundary: an agent can sometimes reach the same files another way, so CI checks again. See [coding agents](/tools/coding-agents/).

A hook works like a habit anchored to something you already do: after every edit, run the fast checks. The agent does not have to remember; the habit is built into the work.

<svg viewBox="0 0 760 300" role="img" aria-label="The agent loop. Every tool call passes the tool gate and every edit passes the edit gate, whose messages go back to the agent. The agent cannot finish until the stop gate passes; failures send it back to work." style="width:100%;height:auto;font-family:inherit">
  <defs><marker id="aqh-l-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--sl-color-gray-3)"/></marker></defs>
  <g font-size="12.5" fill="var(--sl-color-white)" text-anchor="middle">
    <rect x="20" y="40" width="130" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="85" y="73" font-size="14" font-weight="600">Agent</text>
    <rect x="200" y="40" width="130" height="56" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="265" y="65" font-size="14" font-weight="600">Tool gate</text>
    <text x="265" y="84" fill="var(--sl-color-gray-2)">guards the rules</text>
    <rect x="380" y="40" width="130" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="445" y="73" font-size="14" font-weight="600">Tool runs</text>
    <rect x="560" y="40" width="170" height="56" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="645" y="65" font-size="14" font-weight="600">Edit gate</text>
    <text x="645" y="84" fill="var(--sl-color-gray-2)">format, fast lint</text>
    <rect x="200" y="190" width="130" height="56" rx="8" fill="var(--sl-color-accent-low)" stroke="var(--sl-color-accent)" stroke-width="1.5"/>
    <text x="265" y="215" font-size="14" font-weight="600">Stop gate</text>
    <text x="265" y="234" fill="var(--sl-color-gray-2)">the full check</text>
    <rect x="380" y="190" width="130" height="56" rx="8" fill="none" stroke="var(--sl-color-gray-4)"/>
    <text x="445" y="223" font-size="14" font-weight="600">Done</text>
  </g>
  <g stroke="var(--sl-color-gray-3)" stroke-width="1.5" fill="none">
    <path d="M150 68 H196" marker-end="url(#aqh-l-arrow)"/>
    <path d="M330 68 H376" marker-end="url(#aqh-l-arrow)"/>
    <path d="M510 68 H556" marker-end="url(#aqh-l-arrow)"/>
    <path d="M645 40 V20 H85 V36" marker-end="url(#aqh-l-arrow)"/>
    <path d="M85 96 V218 H196" marker-end="url(#aqh-l-arrow)"/>
    <path d="M330 218 H376" marker-end="url(#aqh-l-arrow)"/>
    <path d="M265 246 V276 H40 V100" marker-end="url(#aqh-l-arrow)"/>
  </g>
  <g font-size="12" fill="var(--sl-color-gray-2)">
    <text x="365" y="14" text-anchor="middle">messages go back to the agent</text>
    <text x="93" y="160">says done</text>
    <text x="353" y="210" text-anchor="middle">passes</text>
    <text x="152" y="292" text-anchor="middle">fails: errors go back, keep working</text>
  </g>
</svg>

Coding agents such as Claude Code, OpenAI Codex, GitHub Copilot and Google Antigravity can run commands at fixed points, called hooks. They give the quality harness three [gates](/concepts/terms/#the-gates) inside the agent:

- **Tool gate**, before a tool call. Block an edit to a protected file, or a destructive git command. This is *mistake-proofing* (poka-yoke, from the Toyota Production System)[^poka-yoke]: the wrong action is simply not possible.
- **Edit gate**, after a file edit. Run the formatter and a fast lint on that file. Keep this under a second.
- **Stop gate**, when the agent says it is done. Run the full check. If anything fails, the errors go back to the agent and it keeps working. This is *stopping the line* (jidoka)[^autonomation]: work does not move on while something is wrong.

The commit and CI gates run outside the agent, in git hooks and CI, so they catch work from people and agents alike.

The event names differ between agents, but the checks stay the same; only the hook file differs. See [coding agents](/tools/coding-agents/) for each agent's events and files.

## A hook, in practice

In Claude Code, hooks live in `.claude/settings.json`:

```json
{
  "hooks": {
    "PostToolUse": [
      { "matcher": "Edit|Write", "hooks": [{ "type": "command", "command": "scripts/hook-check fast" }] }
    ],
    "Stop": [
      { "hooks": [{ "type": "command", "command": "scripts/hook-check full" }] }
    ]
  }
}
```

The script runs the project's own task, such as `mise run check`. Each agent has its own way of saying "this failed, keep working": in Claude Code, a hook exits with code 2 and writes the errors to standard error.[^claude-hooks] So the script translates: when the check fails, it prints the output and exits with 2. The checks stay in one place, and only this small adapter knows about the agent.

Two details matter in practice:

- **Leave a way out.** If a check cannot pass, a stop hook that always fails traps the agent in a loop. Claude Code tells the hook when it is already continuing because of a stop hook (`stop_hook_active`).[^claude-hooks] Use that, or a retry count, to let the agent stop and report the failure instead.
- **Cover every way of editing.** The matcher above runs after the `Edit` and `Write` tools. An agent can also change files through shell commands. Run the fast check after those too, or rely on the stop gate to catch them.

## Reward hacking

When a check fails, an agent may make the check pass instead of fixing the problem: it adds a suppression, deletes a test or edits the lint config. Three things close the common routes:

1. **Explained suppressions**: every suppression names a rule and a reason, must still be needed, and shows up in review. See [suppressions](/concepts/suppressions/).
2. **Protected files**: deny rules in the agent settings, plus code owners on the same files. Code owners alone only request a review, so also require code-owner approval through branch protection or a ruleset, and protect the code owners file itself.[^codeowners]
3. **An exit**: tell the agent plainly that stopping and explaining why a task cannot be done cleanly is an acceptable result. Agents that see no honest way out are more likely to cheat.

For the full list of forms, and checks that notice them, see [gaming the checks](/concepts/gaming/).

## Instruction files

Keep `AGENTS.md` or `CLAUDE.md` short. Use it for what tools cannot say and the code does not show: the project's purpose, practices specific to this project, and why the rules exist. One study found that repository overviews in these files did not help agents.[^agents-md] Long instruction files are read less carefully, and their rules go stale without anyone noticing.

[^codeowners]: GitHub, [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), GitHub documentation, checked December 2026.
[^autonomation]: Wikipedia, [Autonomation](https://en.wikipedia.org/wiki/Autonomation), on *jidoka* in the Toyota Production System.
[^poka-yoke]: Wikipedia, [Poka-yoke](https://en.wikipedia.org/wiki/Poka-yoke).
[^agents-md]: Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev and Martin Vechev, [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988), 2026.
[^claude-hooks]: Anthropic, [Hooks reference](https://code.claude.com/docs/en/hooks), Claude Code documentation, checked December 2026.
