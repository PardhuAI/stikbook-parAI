# UI UX Pro Max — opencode install

Full setup pattern for installing UI UX Pro Max on opencode in this project.

---

## Step 1: Run the official installer

```bash
cd /Users/pardhukarnati/Documents/Projects/stikbook_website
npx uipro-cli init --ai opencode
```

This creates the following structure inside your project:

```
.opencode/
└── skills/
    └── ui-ux-pro-max/
        ├── SKILL.md
        ├── scripts/
        │   └── search.py
        └── data/
            ├── products.csv
            ├── styles.csv
            ├── colors.csv
            ├── typography.csv
            ├── landing.csv
            ├── chart.csv
            └── ux.csv
```

**Note:** The installer will likely create these files in the project root (`.opencode/skills/...`). They do NOT need to live inside `skills/ui-ux-pro-max/` (the path you are reading now). The two `skills/` folders serve different purposes:

| Path | Purpose |
|------|---------|
| `skills/ui-ux-pro-max/` (this folder) | **opencode skill metadata** — what opencode loads as context |
| `.opencode/skills/ui-ux-pro-max/` (created by installer) | **Runtime data** — scripts and CSVs the skill queries |

After the installer runs, verify the structure with:

```bash
ls -la .opencode/skills/ui-ux-pro-max/
```

---

## Step 2: Install Python dependency

The search engine requires Python 3.x and a few packages.

```bash
# Check Python version
python3 --version

# Install dependencies (use a venv if you prefer)
pip install -r .opencode/skills/ui-ux-pro-max/scripts/requirements.txt
```

If `requirements.txt` doesn't exist, the upstream README shows the install as a single command (the installer may bundle it).

---

## Step 3: Test the search CLI

```bash
python3 .opencode/skills/ui-ux-pro-max/scripts/search.py "social media app" --domain product
python3 .opencode/skills/ui-ux-pro-max/scripts/search.py "minimalism" --domain style
python3 .opencode/skills/ui-ux-pro-max/scripts/search.py "warm coral" --domain color
```

You should get JSON results back from the CSV databases.

---

## Step 4: Wire into opencode

The installer's `init --ai opencode` command should add the SKILL.md to your opencode config automatically. If it doesn't, add it manually to `.opencode/opencode.json`:

```json
{
  "instructions": [
    "./skills/ui-ux-pro-max/SKILL.md"
  ]
}
```

Restart opencode after the config change.

---

## Step 5: Verify

Inside the opencode TUI, try a UI-related task and confirm the skill is loaded:

```
/help
# Look for "ui-ux-pro-max" in the loaded skills list
```

Or, in a normal prompt, ask:

> "Use the ui-ux-pro-max skill to suggest a color palette for a social media app targeting Indian Gen Z."

The skill should engage and return a recommendation from its database.

---

## What you get after install

- **7 SKILL.md files** total in `.opencode/skills/` (ui-ux-pro-max, design, banner-design, ui-styling, brand, slides, design-system)
- **1.6MB of CSV data** for search
- **Python search engine** with BM25 + regex hybrid
- **18 platform templates** (the upstream ships for Claude, Cursor, Windsurf, Copilot, Kiro, Roo Code, Kilo Code, Codex, Qoder, Gemini, Trae, OpenCode, Continue, Codebuddy, Droid, Warp, Augment, Antigravity)

## What to remove if you only want the core

After install, you can delete the skills you don't need. For a Next.js project, **keep these 3** and remove the rest:

- `ui-ux-pro-max` (the main intelligence engine)
- `design` (the core design rules)
- `ui-styling` (style recommendations)

Safe to remove: `banner-design`, `brand`, `slides`, `design-system` (these are for non-code contexts).
