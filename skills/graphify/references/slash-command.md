# /graphify slash command (opencode template)

Add this entry to your opencode config (e.g. `.opencode/opencode.json`) under the `command` key so the `/graphify` slash command works in this project.

```json
{
  "command": {
    "graphify": {
      "description": "Build or query a graphify knowledge graph for this project",
      "template": "{file:./skills/graphify/references/graphify-prompt.md}\n\n$ARGUMENTS"
    }
  }
}
```

## Slash command body

The body of the slash command tells opencode to hand off to the graphify skill:

```markdown
---
description: Build or query a graphify knowledge graph
---

Invoke the `graphify` skill immediately.

Pass the full `/graphify` argument string through unchanged.
If no arguments were supplied, treat the target path as `.`.

Examples:
- `/graphify`
- `/graphify src --update`
- `/graphify query "what connects auth to billing?"`

Do not answer from raw files before handing off to the `graphify` skill.
```

## Verification

After installing, confirm the command is available:

```bash
opencode
# inside the TUI:
/graphify
```

If opencode reports the command is unknown, double-check the JSON config is valid and the file path in `template` is correct.
