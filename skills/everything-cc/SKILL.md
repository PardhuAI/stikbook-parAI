---
name: everything-cc
description: ECC (Everything Claude Code) — a mega-plugin with 64 specialized agents, 262 skills, and 84 commands for AI coding assistants. This skill is a pointer and decision helper, NOT a full install. Use when you need to know whether a specialized agent exists for a task before defaulting to general-purpose code generation.
---

# Everything CC (ECC)

A massive open-source plugin for AI coding assistants. 64 agents (planner, architect, tdd-guide, code-reviewer, security-reviewer, build-error-resolver, e2e-runner, etc.), 262 skills, and 84 commands, plus Rust-based hooks. Designed to be the entire `.opencode/` or `.claude/` config of a project.

## When to use this skill

Use this skill when:

- **You're about to write code that a specialized agent should handle** — e.g. don't write a security review by hand if `security-reviewer` exists
- **You need a TDD workflow** — `tdd-guide` enforces write-tests-first
- **The build is broken** — `build-error-resolver` exists for exactly this
- **You need an architecture decision** — `architect` is the right handoff
- **You want code review on what you just wrote** — `code-reviewer` is the canonical next step

Do NOT use for:

- Defaulting to the full ECC install (it's 74MB; most projects need 2-3 agents, not all 64)
- Tasks that have nothing to do with code

## Critical caveat: this is a pointer, not an install

ECC is **not installed** in this project. Adding the full plugin would replace most of your opencode config. This skill exists so that:

1. You know specialized agents exist for common tasks
2. You can opt-in to specific agents without the 74MB footprint
3. You have a reference URL for the full upstream

## Top 5 recommended agents (if you ever install)

If you decide to install individual ECC agents (not the full plugin), start with these 5:

| Agent | When it helps |
|-------|---------------|
| `code-reviewer` | Immediately after writing or modifying code |
| `security-reviewer` | Before commits, on auth/input/endpoint code |
| `tdd-guide` | When writing new features or fixing bugs |
| `build-error-resolver` | When the build fails or type errors appear |
| `doc-updater` | When updating codemaps or documentation |

See `references/selected-agents.md` for the full list of 5 with one-line descriptions and use cases.

## How to install a single agent (not the full plugin)

The upstream ECC ships its agents in `agents/<name>.md` files. To use one without the full plugin:

1. Clone the ECC repo locally
2. Copy the desired `agents/<name>.md` file into `.opencode/agents/` in this project
3. Add an entry for it in your `.opencode/opencode.json` `agent` section
4. Restart opencode

Or, if you want the published plugin version:

```bash
npm install ecc-universal
# Then add to opencode.json:
# { "plugin": ["ecc-universal"] }
```

## See also

- `references/selected-agents.md` — 5 recommended agents with descriptions
- Upstream: https://github.com/affaan-m/ECC (211K+ stars, 230+ contributors)
- Upstream plugin: https://www.npmjs.com/package/ecc-universal
