---
title: First steps
description: A minimal first version of the harness, and the order to add it in.
sidebar:
  order: 3
skills: [assess-quality-harness]
---

Start with one project and one language. The goal is one full path working end to end, not wide coverage. For a complete example in Rust, see [a minimal Rust harness](/examples/rust-starter/).

## Before you add anything

Take stock of what the project already has. Most projects already run a formatter, a linter and tests, and some run much more. The `assess-quality-harness` skill does this inventory for you. Adding a second tool for a job an existing tool already does makes the harness slower and harder to trust.

## A minimal first version

1. **Your existing linters, with complexity limits turned on.** Most linters have [cognitive complexity](/concepts/terms/#cognitive-complexity) or function length rules that are off by default. See [complexity](/concepts/complexity/) for what each metric measures.
2. **Explained suppressions.** Turn on the lint rules that require every suppression to name a rule, give a reason and still be needed. Suppressions stay allowed, but never silent. Without this, every other rule can be switched off quietly. See [suppressions](/concepts/suppressions/).
3. **One boundary check** for the most important layer rule in the project, such as "core never imports UI". See [boundaries](/concepts/boundaries/).
4. **A ratchet** for file size and complexity, so existing code is not blocked but new code cannot make it worse. See [ratchets and waivers](/concepts/ratchets-and-waivers/).
5. **Agent [hooks](/concepts/terms/#hook)**: a fast check after each edit, and the full check when the agent says it is done. See [the agent loop](/concepts/agent-loop/) for what hooks are and how they work.
6. **[Protected files](/concepts/terms/#protected-file)**: agents cannot edit the rules, [policies](/concepts/terms/#policy), [baselines](/concepts/terms/#baseline) or lint configs. This is a [boundary](/concepts/boundaries/#the-harness-is-a-boundary-too) around the harness itself.

## Order matters

Add the protected-file rule last. Earlier steps change those same files. If the rule comes first, the agent doing the setup locks itself out.

## Then wait

Run real tasks through the harness. Write down each problem it caught and each one it missed. The list of misses tells you which rule to add next. The [policy catalog](/catalog/overview/) lists the checks to choose from, with the tools for each language. Rules added without a real failure behind them cost time and attention, and catch little.
