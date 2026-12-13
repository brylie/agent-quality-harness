<!-- Generated from site/src/content/docs/tools/coding-agents.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/tools/coding-agents/ -->

# Coding agents

Running the same checks from Claude Code, OpenAI Codex, GitHub Copilot and Google Antigravity.

The checks on this site work with any coding agent. Keep them in your task runner, such as `mise run check`, and give each agent a small hook file that calls the same tasks. Then a team can use several agents, and switch between them, without changing its rules.

## Two meanings of "harness"

The word has two meanings, and this site uses both:

- **Agent harness**: the tool that runs a model as a coding agent, such as Claude Code or Codex. It gives the model tools, permissions and hooks.
- **Quality harness**: the checks described on this site. It runs inside an agent harness, through its hooks, and outside it, in git hooks and CI.

Elsewhere on this site, "harness" means the quality harness, and the tools are called coding agents.

## What each agent offers

These four agents all support project instructions, hooks that run commands at fixed points, and a way to block a tool call. Checked against each agent's documentation in December 2026; features change often, so confirm in the linked docs.

| Agent | Project instructions | Hook configuration |
| --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/hooks) | `CLAUDE.md`, which can import `AGENTS.md` | `.claude/settings.json` |
| [OpenAI Codex](https://developers.openai.com/codex/hooks) | `AGENTS.md` | `.codex/hooks.json`, or `[hooks]` in `config.toml` |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-hooks) | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`, `AGENTS.md` | `.github/hooks/*.json` |
| [Google Antigravity](https://www.antigravity.google/docs/ide/hooks) | `AGENTS.md`, `GEMINI.md`, `.agents/rules/*.md` | `.agents/hooks.json` |

Each agent name links to its hooks documentation. For the full list of instruction and skill files, see Copilot's [customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet) and Antigravity's [rules page](https://antigravity.google/docs/rules.md).

`AGENTS.md` is the common ground. Write the instructions once there. For Claude Code, add a `CLAUDE.md` containing the single line `@AGENTS.md`.

## The three moments, by agent

The [agent loop](concepts-agent-loop.md) runs checks at three moments. Each agent names its events differently:

| Moment | Claude Code | Codex | Copilot | Antigravity |
| --- | --- | --- | --- | --- |
| Before a tool call: block edits to protected files | `PreToolUse` | `PreToolUse` | `preToolUse` | `PreToolUse` |
| After an edit: fast checks on the file | `PostToolUse` | `PostToolUse` | `postToolUse` | `PostToolUse` |
| When the agent stops: full check, keep working on failure | `Stop` | `Stop` | `agentStop` | `Stop` |

Differences that matter:

- **Keeping the agent working.** Claude Code, Codex and Antigravity document a way for a stop hook to send the agent back to work with the failures. Copilot's documentation describes `agentStop` but not a way to continue, so rely on CI to catch what the full check finds.
- **Where hooks run.** Copilot's cloud agent supports only some of the events its CLI supports. Check the hooks reference for the surface you use.
- **Hooks are not a security boundary.** Codex's documentation calls tool hooks "a useful guardrail, not a complete enforcement boundary." The same is true for every agent. Code owners and CI on protected files are the backstop.

## One guard for every agent

Protected files are where agents differ most. Claude Code also has permission rules in its settings, but every agent above can block a tool call from a `PreToolUse` hook. So the portable approach is one script that every agent's hook calls:

1. A script, such as `scripts/guard`, reads the tool call the agent sends on standard input.
2. It compares the target path with a list of protected files: lint configs, policies, baselines and waivers.
3. It denies the call, with a message that says why and what to do instead.

Each agent's hook file then only names the script. The list of protected files lives in one place, and adding an agent means adding one small hook file.

## Skills

Skills follow the open `SKILL.md` format, and several agents read the same folders. Copilot, for example, reads skills from `.github/skills`, `.claude/skills` and `.agents/skills`. Check each agent's documentation for the folders it reads before choosing where to put a project's skills.
