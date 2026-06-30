# Kids Creative Agency — Design System Foundations

> Berlin design studio. "We make brands unique. Bold design, versatile teams."
> This file is the **single source of truth** for the brand. Every asset (pitch decks, web,
> social) inherits from these tokens. Values were extracted from the live Webflow site
> (`Brand Assets/Website/css/…`) and the brand reference screenshots. Anything marked
> _(proposed)_ is a sensible default awaiting your confirmation, not extracted from source.

---

## 1. Color

### Brand palette — the six core colors
| Token | Hex | Role |
|---|---|---|
| `brand/blue` | `#0700B1` | Primary brand accent, tertiary backgrounds |
| `brand/yellow` | `#FFE100` | Links, primary highlight, "New" tags |
| `brand/orange` | `#F45B39` | Alternate / energetic background |
| `brand/pink` | `#F2C3D4` | Soft accent |
| `brand/sand` | `#F0F0E9` | **Default page background** |
| `brand/dark-grey` | `#232323` | Secondary background, near-black surfaces |

### Neutral ramp — text & surfaces (black → sand)
`#000000` · `#111111` · `#222222` · `#444444` · `#666666` · `#AAAAAA` · `#CCCCCC` · `#EEEEEE` · `#FFFFFF`

### Semantic system colors
| Token | Hex |
|---|---|
| `system/error` | `#B42318` (light `#FEF3F2`) |
| `system/success` | `#027A48` (light `#ECFDF3`) |

### Semantic aliases (how the site actually maps them)
| Alias | → references |
|---|---|
| `background/primary` | `brand/sand` |
| `background/secondary` | `brand/dark-grey` |
| `background/tertiary` | `brand/blue` |
| `background/alternate` | `brand/orange` |
| `text/primary` | `neutral/black` |
| `text/alternate` | `neutral/white` |
| `link/primary` | `brand/yellow` |
| `border/primary` | `neutral/black` |

---

## 2. Typography

Two typefaces, both already in `Brand Assets/Fonts/` (OTF).

### Clearface ITC Pro — serif display (weight 400, tight tracking)
Headlines and statements. Sets the editorial, "branding studio" tone.
- Display LG — 55px
- Display MD — 48px
- Display SM — 40px

### Apercu Pro — grotesque sans (UI & body)
- **Light 300** — large lead statements
- **Regular 400** — body copy (18px / 1.6 line-height)
- **Bold 700** — emphasis, labels, UI
- **Eyebrow** — Bold 700, UPPERCASE, tracked (kickers above headings)

### Type scale (extracted, rem @ 16px base)
| Style | Font | Size | Weight | Line-height |
|---|---|---|---|---|
| `heading/h1` | Clearface | 3.5rem / 56px | 400 | 1.1 |
| `heading/h2` | Clearface | 3rem / 48px | 400 | 1.1 |
| `heading/h3` | Apercu | 2.25rem / 36px | 400 | 1.2 |
| `heading/h4` | Apercu | 2rem / 32px | 300 | 1.3 |
| `heading/h5` | Apercu | 1.5rem / 24px | 400 | 1.4 |
| `heading/h6` | Apercu | 1.25rem / 20px | 700 | 1.4 |
| `body/large` | Apercu | 1.125rem / 18px | 400 | 1.6 |
| `body/regular` | Apercu | 1rem / 16px | 400 | 1.6 |
| `body/small` | Apercu | 0.875rem / 14px | 400 | 1.5 |
| `eyebrow` | Apercu | 0.875rem / 14px | 700 | 1.2, +tracking, UPPERCASE |

> Note: heading sizes scale down responsively on the site (h1 → 3rem → 2.3rem at smaller breakpoints).

---

## 3. Spacing & radius _(adopted)_
8px base scale: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`
Radius: pills/tags = fully rounded; cards = 8px.

---

## 4. Components observed (to build as a library)
- **Tag / pill** — outline (default), black-filled (Featured), yellow-filled (New)
- **StatBlock** — large figure (e.g. "250+") + label beneath
- **Eyebrow / kicker** — tracked uppercase label above a heading
- **Buttons** _(to define)_, **Cards** _(to define)_, **Nav** _(to define)_

---

## 5. Logo
`Brand Assets/Logo/Logo-Kids.svg` (color) · `…White.svg` (reverse).
Reverse logo on dark-grey / blue / orange backgrounds; color logo on sand / white.

---

## 6. Voice
Confident, concise, design-forward. "We make brands unique." · "Bold design, versatile teams."
