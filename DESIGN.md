# Brand Design Brief

Use this template before creating a new brand pack under `brands/{slug}/`.

## Purpose

- **Subject:** What product, company, or project is this brand for?
- **Audience:** Who will use interfaces built with this system?
- **Single job:** What should someone feel or do when they encounter this brand?

## Tone & Aesthetic Direction

Pick one direction and commit to it:

- Brutally minimal
- Editorial / magazine
- Luxury / refined
- Playful / toy-like
- Industrial / utilitarian
- Retro-futuristic
- Organic / natural
- Art deco / geometric
- Other: ___

## Differentiation

What makes this brand visually distinct? Name one signature element (typography choice, accent color, layout motif, texture).

## Token Plan

### Colors (4–6 named values)

| Role | Hex | Notes |
|------|-----|-------|
| Primary | | Main CTA, links |
| Primary hover | | |
| Secondary | | Supporting accent |
| Accent | | Highlights |
| Neutral base | | Background |
| Neutral text | | Body copy |

### Typography

| Role | Font | Fallback |
|------|------|----------|
| Display | | |
| Body | | |
| Mono | | |

### Layout concept

One sentence describing spatial approach (e.g. "generous whitespace, left-aligned editorial grid").

## Constraints

- Framework: React + CSS custom properties
- Accessibility: WCAG AA contrast, focus states, reduced motion
- Performance: System fonts as fallback, minimal font weights

## Output Checklist

- [ ] `brands/{slug}/tokens.css` — semantic token overrides only
- [ ] `brands/{slug}/fonts.css` — Google Fonts import
- [ ] `brands/{slug}/brand.json` — metadata
- [ ] No hardcoded brand values in `src/components/`
- [ ] Verified in browser via brand switcher on overview page
