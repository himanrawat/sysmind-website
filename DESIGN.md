---
name: Sysmind
version: 1
approved: 2026-12-22
colors:
  ink: '#111214'
  muted: '#656a73'
  line: '#e9eaec'
  pill: '#f2f3f5'
  card: '#f4f5f6'
  card-brand: '#edf2f9'
  brand: '#164576'
  on-brand: '#ffffff'
  background: '#ffffff'
typography:
  body: { family: Inter, size: 16px }
  display: { family: Inter Tight, weights: [300, 400] }
  accent: { family: Instrument Serif, style: italic, weight: 400 }
  h1:
    {
      family: display,
      weight: 400,
      size: 'clamp(38px, 5vw, 66px)',
      lineHeight: 1.1,
      tracking: -0.035em,
    }
  h2: { family: display, weight: 400, size: 34px, tracking: -0.025em }
  lead:
    {
      family: display,
      weight: 300,
      size: 'clamp(18px, 1.5vw, 21px)',
      color: muted,
    }
radius:
  card: 32px
  photo: 22px
  float: 18px
  pill: 999px
shadow:
  float: '0 12px 32px rgb(17 18 20 / 0.08)'
  seg: '0 1px 3px rgb(17 18 20 / 0.12)'
layout:
  container: 1240px
  gutter: 24px
  card-gap: 24px
---

# Sysmind design system

The tokens above are implemented in `src/app/globals.css` and used through Tailwind utilities (`text-ink`, `bg-card-brand`, `rounded-card`, `shadow-float`, `font-display`). The frontmatter is the source of truth; change both together.

## Overview

Calm, minimal and white. One idea per screen, large type, generous space, and real photographs of people at work. Sysmind serves two audiences, employers and job seekers, and the home page lets the visitor choose which one they are. The brand blue is the only colour; everything else is ink, grey and white.

## Colors

- `ink` for headings and body text; `muted` for supporting lines and inactive navigation. `muted` passes 4.5:1 on white and on both card tints.
- `brand` (#164576) appears sparingly: completed-step badges, the focus ring, and links that need emphasis. It is never a large background on marketing pages.
- `card` and `card-brand` alternate between neighbouring cards so a pair reads as two things.

## Typography

- Headings use Inter Tight at weight 400 with tight negative tracking. Supporting lines use Inter Tight Light in `muted`.
- Accent words in a heading are whole words set in Instrument Serif italic (`AccentText`), at most two per heading, and they repeat a word that carries the message ("right").
- Body and controls use Inter at 16px or larger.

## Layout

- Content sits in a 1240px container with 24px gutters. The hero headline, lead and switcher are centred; cards below span the container.
- Feature cards come in pairs on a 7:5 width ratio, and the wide card swaps sides between the two audiences.
- At 768px and below, cards stack, the header shows the logo, the main action and a menu button, and floating detail cards show only their first line.

## Elevation & Depth

Flat by default. Only two shadows exist: `float` for small white cards over a photograph and `seg` for the selected segment. No other element casts a shadow.

## Shapes

Large soft radii: 32px for feature cards, 22px for photographs inside them, 18px for floating cards, full pills for buttons and the segmented control.

## Components

Built with atomic design in `src/components/` (rules in `docs/CODING_CONVENTIONS.md` section 11).

- **Atoms:** `Icon`, `IconBadge`, `Logo`, `ButtonLink`, `AccentText`, `SkipLink`.
- **Molecules:** `NavLinks`, `InfoRow`, `FloatingCard`, `SegmentedControl`, `MobileMenu`.
- **Organisms:** `SiteHeader`, `FeatureCard`, `SegmentedTabs`, `HomeHero`.
- **Templates:** `MarketingShell`.

## Do's and Don'ts

| Do                                                                                                  | Don't                                                                          |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Use photographs of real-looking people at work, in daylight, with warm neutrals and a touch of navy | Use stock clichés, illustrations of people, or drawn phone and browser mockups |
| Keep one primary idea per screen, with the headline, one line and one choice                        | Add badges, eyebrows in tracked capitals, or extra taglines above the headline |
| Use `brand` only for small signals                                                                  | Add a second accent colour, gradients or glows                                 |
| Show example details plainly (a role, a place, a start date)                                        | Invent client counts, ratings, testimonials or logos                           |
| Italicise whole accent words in Instrument Serif                                                    | Italicise single letters inside a word                                         |
| Keep the switcher as tabs with arrow-key support and visible focus                                  | Swap content on hover or without a keyboard path                               |
| Check every screen at 1440px and 390px                                                              | Ship a layout checked only at desktop width                                    |
