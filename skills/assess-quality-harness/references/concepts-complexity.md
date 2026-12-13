<!-- Generated from site/src/content/docs/concepts/complexity.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/concepts/complexity/ -->

# Complexity

What complexity metrics measure, how they differ, and how to use them without inviting agents to game them.

Agents tend to grow code one branch at a time. Each change looks small, but functions get deeper and longer until nobody can follow them. Complexity metrics catch this early, because they are numbers a machine can compare.

There is no single "complexity". Different metrics measure different things, and each misses something.

## The common metrics

| Metric | What it counts | Good at | Misses |
| --- | --- | --- | --- |
| Cyclomatic complexity | Independent paths through a function: one, plus one per branch or loop | Estimating how many tests a function needs | How hard the code is to read; a flat `switch` scores as high as deep nesting |
| Cognitive complexity | Breaks in the flow of reading, with extra cost for each level of nesting | Estimating how hard the code is to understand | Long but flat code, such as a list of formulas |
| Nesting depth | The deepest level of nested blocks | Spotting arrow-shaped code | Everything else |
| Size | Lines per function and file, parameters per function | Spotting code that does too much | Short code that is still tangled |
| Halstead measures | Operators and operands, as a proxy for effort and volume | Comparing functions statistically | Structure; hard to act on alone |

Cyclomatic complexity comes from Thomas McCabe's 1976 paper. Cognitive complexity was defined by G. Ann Campbell at SonarSource in 2017, to fix cases where cyclomatic scores did not match how hard code felt to read.

## The difference, shown

These two functions have the same cyclomatic complexity, 4. They are not equally hard to read.

```ts
// Cyclomatic 4, cognitive 1: one switch, read top to bottom.
function label(status: Status): string {
  switch (status) {
    case "draft": return "Draft";
    case "review": return "In review";
    case "done": return "Done";
    default: return "Unknown";
  }
}
```

```ts
// Cyclomatic 4, cognitive 6: each level of nesting costs more.
function shouldNotify(user: User, event: Event): boolean {
  if (user.enabled) {                   // +1
    for (const rule of user.rules) {    // +2 (nested once)
      if (rule.matches(event)) {        // +3 (nested twice)
        return true;
      }
    }
  }
  return false;
}
```

Cognitive complexity sees what a reader sees: the second function makes you hold three conditions in your head at once. That is why it is usually the better metric for review. Cyclomatic complexity is still useful for test planning.

Exact scores vary a little between tools, because each tool counts some constructs differently. Compare a function with its own baseline in the same tool, not with a number from another tool.

## Tactical and strategic work

John Ousterhout distinguishes two ways of working[^ousterhout]. *Tactical* work makes each change work as quickly as possible. *Strategic* work also invests a little in the design each time, so the next change is easier.

Agents are tactical by default. They are asked to finish a task, and they finish it: another branch, another parameter, another helper for a problem that may never happen. Each step is small, and complexity grows with every one.

Metrics cannot make an agent strategic. They can stop tactical work from compounding: a ratchet refuses the extra branch, and a size limit asks for a better structure. The strategic decisions, such as what the design should be and what to leave out, belong in the spec, where people review them before any code exists.

## Using metrics well

- **Ratchet, don't cap tightly.** A function may not get more complex than its baseline. A generous absolute limit catches only extreme new code. See [ratchets and waivers](concepts-ratchets-and-waivers.md).
- **Watch for helper splitting.** Blocked by a limit, an agent may move one branch into a tiny private helper. The score drops, the code gets harder to follow. Review new helpers that exist only to pass a check, and prefer cognitive complexity, which this trick fools less than line counts.
- **Expect honest exceptions.** Dense math, parsers and state machines can be long or branchy for good reasons. Give them a [waiver](concepts-ratchets-and-waivers.md) with a reason, not a quiet [suppression](concepts-suppressions.md).
- **Track files as well as functions.** Agents often add new functions to an already large file rather than creating a module. File size is a cheap signal for that.

## Tools

| Language | Tools |
| --- | --- |
| Rust | Clippy `cognitive_complexity` and `too_many_lines`; rust-code-analysis for cyclomatic, cognitive and Halstead |
| TypeScript | ESLint `complexity`, `max-depth`, `max-lines-per-function`; Biome `noExcessiveCognitiveComplexity`; SonarJS cognitive complexity |
| Python | Ruff `C901` (McCabe), `PLR0912` (branches), `PLR0915` (statements) |
| Any language | Lizard, for cyclomatic complexity and length across many languages |

## Further reading

*Code Complete* on managing complexity as the central technical job, *A Philosophy of Software Design* on tactical and strategic work, and *Clean Code* on small, clear units. See [ideas behind the harness](https://brylie.github.io/agent-quality-harness/background/ideas/#complexity-and-integrity).

[^ousterhout]: John Ousterhout, *A Philosophy of Software Design*, Yaknyam Press, 2018. About the author: Wikipedia, [John Ousterhout](https://en.wikipedia.org/wiki/John_Ousterhout).
