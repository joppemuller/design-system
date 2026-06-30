---
name: brand-design
description: Create distinctive brand identity packs for this design system. Use when adding a new brand, customizing tokens, or applying Anthropic frontend-design principles to brand assets. Outputs go to brands/{slug}/ — never hardcode values in components.
---

# Brand Design for Design System Template

This skill adapts Anthropic's frontend-design philosophy for **this repository's token-driven architecture**.

## Before you code

1. Read or fill in [DESIGN.md](../../DESIGN.md) at project root
2. Brainstorm a compact token plan: 4–6 colors, display/body font pairing, one signature element
3. Self-critique: avoid generic AI-default aesthetics (warm cream + terracotta serif, near-black + acid green, broadsheet hairline rules) unless the brief explicitly requests them

## Rules for this repo

- **All brand values live in `brands/{slug}/`** — `tokens.css`, `fonts.css`, `brand.json`
- **Components consume semantic tokens only** — e.g. `var(--color-brand-primary)`, never raw hex in `src/components/`
- **Primitives stay shared** — spacing, shadow structure, motion durations live in `src/tokens/primitives.css`
- **Semantic names stay stable** — override values, not variable names, per brand

## Process

### 1. Design thinking

Answer before writing CSS:

- **Purpose:** Who uses this brand and why?
- **Tone:** Pick a specific aesthetic direction from DESIGN.md
- **Constraints:** React, CSS Modules, accessibility, responsive
- **Differentiation:** What one thing makes this brand memorable?

### 2. Token brainstorm

Output a short plan:

```
Colors: [name] #hex, [name] #hex, ...
Display: [Font Name] — used for headings, restrained
Body: [Font Name] — readable at small sizes
Signature: [one element, e.g. sharp left-border cards, oversized display type]
```

### 3. Implement brand pack

Create `brands/{slug}/`:

- `fonts.css` — `@import` Google Fonts
- `tokens.css` — `:root { }` overrides for semantic tokens
- `brand.json` — id, name, description, aesthetic, font/color summary

Register in `src/config/brands.ts`.

### 4. Verify

- Switch brand in app header
- Overview page should transform: colors, typography, surfaces, radius
- No component file changes required

## Typography guidance

- Pair a **characterful display face** with a **refined body face**
- Avoid overused defaults (Inter, Roboto, Arial) unless the brief demands neutrality
- Set type scale via existing primitives; brands override families, not structure

## Motion & complexity

- **Minimal brands:** precision in spacing, type, subtle borders — no gratuitous animation
- **Expressive brands:** add motion tokens, richer gradients in Hero/visual components only
- Always respect `prefers-reduced-motion`

## Writing in UI

Copy in components should be:

- Plain, active voice ("Save changes" not "Submit")
- Specific in errors ("Enter a valid email" not "Invalid input")
- Consistent across flows (button label matches toast message)

## Extending the system

New component sections register in `src/config/sections.ts`. New brand template areas (decks, social assets) add sections to the overview without refactoring components.
