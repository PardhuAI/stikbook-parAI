---
name: design-md
description: Reference library of DESIGN.md analyses of well-designed sites (Apple, Linear, Stripe, Vercel, Notion, and 70+ more). Use when designing a new page, building a component, or aligning visual language with a benchmark. Reads existing DESIGN.md files; does not generate them.
---

# Design.md

A curated reference library of `DESIGN.md` files — structured design analyses of well-known products. Each file captures colors, typography, spacing, layout patterns, and component styles from a real site.

## When to use

Use this skill when:

- **Designing a new page or section** — find a DESIGN.md from a similar product and follow its tokens
- **Building a new component** — match the visual language to a chosen reference
- **Aligning with a benchmark** — explicitly say "build this in the style of Apple" or "match Linear's typography"
- **Auditing visual consistency** — compare current tokens against a reference
- **Picking a design direction** — read 2-3 DESIGN.md files before choosing

Do NOT use for:

- Backend work
- Tasks that don't touch UI
- Generating new DESIGN.md files (the upstream library is read-only — we don't ship new analyses)

## How to use

1. Pick a reference from `references/curated-top-5.md` (or browse the full 73-file upstream list).
2. Read its `DESIGN.md` to extract colors, type scale, spacing, and component patterns.
3. Apply the tokens to the new page/component, adapting to this project's coral brand.

The full upstream library is at: https://github.com/VoltAgent/awesome-design-md (73 DESIGN.md files covering products like Apple, Linear, Stripe, Vercel, Notion, Airbnb, Figma, etc.)

## See also

- `references/curated-top-5.md` — the 5 DESIGN.md files most relevant to this project
- Upstream: https://github.com/VoltAgent/awesome-design-md

## Note on this project

The Stikbook design system already uses a coral brand with a clean, restrained token system (see `stikbook-frontend/tailwind.config.js` and `app/globals.css`). DESIGN.md files are reference material, not mandates — adapt, don't copy.
