# GSD Core — main workflows

The 4 core workflows in GSD Core. Each is a slash command in the upstream CLI.

---

## 1. `/gsd-spec` — Define the goal

Capture the milestone's goal, non-goals, success criteria, and constraints. Output: a `SPEC.md` file in `.planning/specs/`.

Use this FIRST, before any planning. Without a spec, the plan is fiction.

**Inputs:** goal description, target users, success metrics, deadline (if any).
**Output:** `SPEC.md` with sections for goal, non-goals, acceptance criteria, open questions.

---

## 2. `/gsd-plan` — Plan the phases

Turn the spec into ordered phases with explicit dependencies. Output: a `PLAN.md` file with phase breakdown.

Each phase should be:
- **Independently verifiable** — has clear done criteria
- **Right-sized** — fits in one focused work session
- **Ordered** — dependencies between phases are explicit

**Inputs:** `SPEC.md` (the spec from step 1).
**Output:** `PLAN.md` with numbered phases, each with goal, scope, dependencies, and verification.

---

## 3. `/gsd-execute` — Run one phase at a time

Execute the current phase. After completion, run verification. Only after verification passes, advance to the next phase.

**Inputs:** `PLAN.md`, current phase number.
**Output:** working code, updated phase status, verification log.

**Critical rule:** never start phase N+1 until phase N is verified.

---

## 4. `/gsd-audit` — Review what shipped

Compare the original spec against what was actually built. Highlight drift, scope changes, and unaddressed acceptance criteria.

**Inputs:** `SPEC.md`, `PLAN.md`, git history.
**Output:** `AUDIT.md` with a scorecard (shipped / partial / missing) per acceptance criterion.

Use this at the end of a milestone to:
- Catch scope drift early
- Document what was deferred
- Feed lessons into the next spec

---

## Auxiliary workflows (in GSD Core)

Beyond the 4 core, GSD Core ships ~20 additional commands for:
- Adding/removing phases mid-flight
- Capturing todos during a session
- Debugging with structured sessions
- Running UAT against acceptance criteria
- Reviewing milestones and quick wins
- Multi-runtime sync (Claude Code, Gemini CLI, Codex)

Full list: see the active repo at https://github.com/open-gsd/gsd-core

---

## Integration with this project

To use GSD on the Stikbook project:

1. Install GSD Core (see `../SKILL.md`)
2. Add GSD's commands to your opencode config (`opencode.json`)
3. Run `/gsd-spec` for the next milestone (e.g. "v1.0 launch: public download, careers, legal pages")
4. Follow the spec → plan → execute → audit cycle

## When NOT to use GSD

- For changes smaller than ~half a day of work
- When the goal is unclear (write the spec first, or don't bother)
- When the user wants fast iteration without structure (use plain `/gsd-add-todo` instead)
