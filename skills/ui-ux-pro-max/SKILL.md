---
name: ui-ux-pro-max
description: UI/UX design intelligence with 67 styles, 161 color palettes, 57 font pairings, 161 product types, 99 UX guidelines, and 25 chart types across 16 tech stacks. Use when designing, building, reviewing, or refactoring UI/UX code. Especially useful before launching a new page or component.
---

# UI UX Pro Max

A design intelligence skill that gives you searchable, priority-ranked recommendations for UI/UX decisions. The core idea: when designing or reviewing UI, you don't have to guess — query the database for the style, color, type pairing, and product type that fits.

## When to use

Use this skill when:

- **Designing a new page** — landing page, dashboard, admin, SaaS, mobile app
- **Creating or refactoring UI components** — buttons, modals, forms, tables, charts
- **Choosing color schemes, typography, spacing, or layout systems**
- **Reviewing UI code** for accessibility, visual consistency, or quality
- **Pre-launch UI optimization** — catch issues before shipping
- **Aligning cross-platform design** (web, iOS, Android)
- **Building a design system** or reusable component library

Do NOT use for:

- Pure backend work
- API or database design
- Performance optimization unrelated to UI
- Non-visual scripts

**Decision rule:** if the task will change how a feature **looks, feels, moves, or is interacted with**, use this skill.

## Priority order (when in doubt, follow this)

1. **Accessibility** (CRITICAL) — contrast 4.5:1, alt text, keyboard nav, ARIA
2. **Touch & interaction** (CRITICAL) — 44×44px min, 8px+ spacing, loading feedback
3. **Performance** (HIGH) — WebP/AVIF, lazy loading, CLS < 0.1
4. **Style selection** (HIGH) — match product type, consistency, SVG icons (not emoji)
5. **Layout & responsive** (HIGH) — mobile-first, no horizontal scroll
6. **Typography & color** (MEDIUM) — 16px base, 1.5 line-height, semantic tokens
7. **Animation** (MEDIUM) — 150-300ms, motion with meaning, respect reduced-motion

## Search domains

The CLI (Python) supports 6 search domains:

- `product` — SaaS, e-commerce, portfolio recommendations
- `style` — glassmorphism, minimalism, brutalism, neumorphism, bento grid, etc.
- `typography` — Google Fonts pairings with imports
- `color` — Palettes by product type
- `landing` — Page structure and CTA strategies
- `chart` — 25 chart types with library recommendations
- `ux` — Best practices and anti-patterns

## How to install for opencode

The upstream provides an official installer:

```bash
npx uipro-cli init --ai opencode
```

This creates `.opencode/skills/ui-ux-pro-max/` with the SKILL.md, scripts, and data files. See `references/opencode-install.md` for the full setup pattern.

The install adds a Python dependency (the search engine). The data files are 1.6MB of CSVs.

## What this skill does NOT do

- ❌ Doesn't ship with the project (we don't bundle the 1.6MB data)
- ❌ Doesn't replace the Stikbook design system (coral brand, 8px spacing, etc.)
- ❌ Doesn't generate DESIGN.md files (use the `design-md` skill for that)

## See also

- `references/opencode-install.md` — installation steps for opencode
- Upstream: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Upstream CLI: https://www.npmjs.com/package/uipro-cli
