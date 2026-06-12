---
name: graphify
description: Project knowledge graph — maps code, docs, and media into a queryable graph for deep cross-file context. Use when a task requires dependency analysis, scope mapping, or when a user invokes /graphify.
---

# Graphify

A knowledge-graph layer for this project. Maps code (via tree-sitter), docs (via LLM extraction), and media (via local transcription) into a queryable graph with community detection and confidence-tagged edges.

## When to use

Use this skill when the task involves:

- **Cross-file context** — "what connects auth to billing?"
- **Pre-refactor mapping** — understanding blast radius before changing a shared module
- **Onboarding** — generating a structural overview of an unfamiliar codebase
- **Documentation synthesis** — turning scattered docs into a connected map
- **The user explicitly invokes `/graphify`** — pass the full argument string through

Do NOT use for:

- Single-file edits where grep is sufficient
- Tasks with no code or doc artifacts (e.g. pure config changes)
- Real-time lookups during a quick fix

## Setup (one-time)

```bash
pip install graphifyy
```

Graphify is a Python CLI, published on PyPI as `graphifyy`. It runs locally; only the doc-extraction pass costs tokens.

## Usage

Build or update the graph:

```bash
/graphify                     # build for the current directory
/graphify src --update        # update an existing graph
/graphify query "what connects X to Y?"
```

The `/graphify` slash command is provided by the `references/slash-command.md` file in this skill folder.

## How it works (3 passes)

1. **Code structure** (local, free) — tree-sitter parses 25 languages, extracts functions, classes, imports, call graphs
2. **Video/audio** (local, free) — faster-whisper transcription with domain seeding
3. **Docs/PDFs/images** (LLM, costs tokens) — parallel subagents extract semantic nodes/edges

Edges are tagged `EXTRACTED` (1.0 confidence), `INFERRED` (0.55–0.95), or `AMBIGUOUS` (needs review).

## See also

- `references/slash-command.md` — the opencode command template for `/graphify`
- Upstream: https://github.com/safishamsi/graphify
