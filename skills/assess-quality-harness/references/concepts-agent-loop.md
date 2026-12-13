<!-- Generated from site/src/content/docs/concepts/agent-loop.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/agent-loop/ -->

# The agent loop

Running checks while the agent works, and stopping it from weakening the checks.

The CI gate finds problems after the agent has finished and built more code on top of them. Gates inside the agent's loop find them at the moment they appear, when they are cheapest to fix.

## Hooks

Coding agents such as Claude Code, OpenAI Codex, GitHub Copilot and Google Antigravity can run commands at fixed points, called hooks. They give the quality harness three [gates](concepts-terms.md) inside the agent:

- **Tool gate**, before a tool call. Block an edit to a protected file, or a destructive git command.
- **Edit gate**, after a file edit. Run the formatter and a fast lint on that file. Keep this under a second.
- **Stop gate**, when the agent says it is done. Run the full check. If anything fails, the errors go back to the agent and it keeps working.

The event names differ between agents, but the checks stay the same; only the hook file differs. See [coding agents](tools-coding-agents.md) for each agent's events and files.

## Reward hacking

When a check fails, an agent may make the check pass instead of fixing the problem. Common forms:

- Adding a suppression: `#[allow(...)]`, `// eslint-disable`, `# noqa`, `@ts-ignore`, `# type: ignore`.
- Loosening a test assertion or deleting a test.
- Editing the lint config, the baseline or the policy.
- Casting away a type error, such as `as unknown as T`.
- Excluding code from coverage, or writing tests that run code but assert nothing. See [test coverage](concepts-coverage.md).

Three things close these routes:

1. **Explained suppressions**: every suppression names a rule and a reason, must still be needed, and shows up in review. See [suppressions](concepts-suppressions.md).
2. **Protected files**: deny rules in the agent settings, plus code owners on the same files, so neither agents nor unreviewed changes can edit them.
3. **An exit**: tell the agent plainly that stopping and explaining why a task cannot be done cleanly is an acceptable result. Agents that see no honest way out are more likely to cheat.

Even with all three, an agent can quietly drop a requirement and update the comment to match. Checks that compare tests against the spec catch this. See [spec traceability](concepts-spec-traceability.md).

## Instruction files

Keep `AGENTS.md` or `CLAUDE.md` short. Use it for what tools cannot say: the project's purpose, where things are, and why the rules exist. Long instruction files are read less carefully, and their rules go stale without anyone noticing.
