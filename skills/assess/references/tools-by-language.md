<!-- Generated from site/src/content/docs/tools/by-language.md at v0.1.0 by scripts/bundle-skills.mjs.
     Edit the site page, not this file. Latest: https://brylie.github.io/agent-quality-harness/tools/by-language/ -->

# Tools by language

Common tools for each check in Rust, TypeScript and Python, with alternatives.

Keep the tools a project already uses. Switch only when a tool cannot do a job you need. Two tools doing the same job make the harness slower and their messages can disagree.

| Concern | Rust | TypeScript | Python |
| --- | --- | --- | --- |
| Format | rustfmt | Prettier, Biome, oxfmt | Ruff format |
| Lint | Clippy, shared through `[workspace.lints]` | Oxlint, Biome, ESLint | Ruff |
| Types | Compiler | tsc, tsgo | ty, Pyrefly, mypy, basedpyright |
| API bans with reasons | `clippy.toml` `disallowed_methods`, `disallowed_types` | ast-grep, lint restricted imports | Ruff banned imports, ast-grep |
| Complexity | Clippy `cognitive_complexity`, rust-code-analysis | Oxlint and ESLint complexity rules | Ruff McCabe (C901) |
| Layer boundaries | Separate workspace crates | dependency-cruiser, Nx module boundaries | import-linter |
| Dependencies | cargo-deny | osv-scanner, npm audit | osv-scanner, pip-audit |
| Dead code | Compiler warnings, cargo-machete | Knip | Vulture |
| Property tests | proptest | fast-check | Hypothesis |
| Mutation tests | cargo-mutants | Stryker | mutmut |
| Contracts | Prusti, Creusot, Kani | Zod at boundaries | deal, CrossHair |

## Notes

- **Rust boundaries are the strongest.** Put each layer in its own crate, and the compiler refuses the wrong import. No extra check is needed.
- **Complexity tools disagree.** The same numeric limit flags different functions in different tools. Pick one tool and use it with a ratchet, rather than tuning one number.
- **Fast tools matter for agents.** A check that runs after every edit must be fast. Linters written in Rust or Go (Oxlint, Biome, Ruff) are fast enough for this; slower ones belong at task end.
