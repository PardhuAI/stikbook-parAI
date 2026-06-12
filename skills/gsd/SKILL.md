---
name: gsd
description: Goal-Spec-Driven development workflow for milestones and complex features. Plans, executes, and verifies in structured phases. Points to GSD Core (the active successor to the archived gsd-build/get-shit-done).
---

# GSD — Goal-Spec-Driven Development

A spec-driven planning and execution workflow. You write the goal, GSD plans the milestones, executes them phase by phase, and verifies each one before moving on. Designed to keep AI-assisted development on rails.

## When to use

Use this skill when:

- **Starting a new milestone** — define the goal, let GSD plan the phases
- **Recovering from scope creep** — reset the spec, re-plan, re-execute
- **Complex multi-day features** — break into phases with verification gates
- **Onboarding a new contributor** — the spec/plan artifacts are the documentation
- **The user invokes `/gsd-*` slash commands** — pass through to GSD Core

Do NOT use for:

- Single-file edits
- Trivial bug fixes
- Tasks that don't have a clear goal

## Active repo

The original `gsd-build/get-shit-done` repo is **archived** and redirects to:

**GSD Core:** https://github.com/open-gsd/gsd-core

This skill is a pointer. To actually use GSD, install GSD Core from the new repo:

```bash
# Clone the active repo
git clone https://github.com/open-gsd/gsd-core
cd gsd-core
npm install
```

Then load the GSD commands in your opencode config — see `references/workflows.md` for the command list and the integration pattern.

## Core principle

> One goal. One plan. One phase at a time. Verify before moving on.

GSD enforces this by separating:
- **Spec** (what we're building and why)
- **Plan** (phases, ordered, with dependencies)
- **Execution** (one phase at a time, with verification)
- **Audit** (review what shipped vs what was planned)

## See also

- `references/workflows.md` — the 4 main GSD workflows with one-line descriptions
- Active repo: https://github.com/open-gsd/gsd-core
