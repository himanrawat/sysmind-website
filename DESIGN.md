---
name: Sysmind
version: 2
approved: 2026-12-23
colors:
  ink: '#111214'
  muted: '#656a73'
  line: '#e6e3dc'
  pill: '#f2f3f5'
  card: '#ffffff'
  card-brand: '#edf2f9'
  panel: '#f4f1ea'
  brand: '#164576'
  on-brand: '#ffffff'
  on-brand-muted: 'rgb(255 255 255 / 0.74)'
  background: brand
typography:
  body: { family: Inter, size: 16px }
  display: { family: Inter Tight, weights: [300, 400] }
  accent: { family: Instrument Serif, style: italic, weight: 400 }
  h1:
    {
      family: display,
      weight: 400,
      size: 'clamp(44px, 6vw, 84px)',
      lineHeight: 1.02,
      tracking: -0.04em,
    }
  h2:
    {
      family: display,
      weight: 400,
      size: 'clamp(36px, 4.4vw, 60px)',
      lineHeight: 1.05,
      tracking: -0.035em,
    }
  lead:
    {
      family: display,
      weight: 300,
      size: 'clamp(18px, 1.4vw, 21px)',
      color: muted,
    }
radius:
  panel: 48px
  card: 32px
  row: 28px
  photo: 22px
  pill: 999px
shadow:
  float: '0 12px 32px rgb(17 18 20 / 0.1)'
  pill: '0 18px 40px rgb(8 25 46 / 0.28)'
texture:
  grain: 'fixed SVG fractal noise over every page, opacity 0.035, multiply'
layout:
  container: 1240px
  gutter: 24px
  card-gap: 24px
---

# Sysmind design system

The tokens above are implemented in `src/app/globals.css` and used through Tailwind utilities (`bg-panel`, `rounded-panel`, `text-on-brand-muted`, `shadow-pill`, `font-display`). The frontmatter is the source of truth; change both together.

## Overview

A navy field with warm, rounded panels laid over it, and a fine film grain across every page. The page alternates between the two surfaces: the field carries the opening, the process and the closing call to action; panels carry the detail (audiences, roles, company facts, questions). Real photographs of people at work, large type, and tilted white role pills that float on the field. Sysmind serves two audiences, employers and job seekers, and both get a path from the first screen.

The structure follows the Kinship reference the team chose on 2026-12-23 (field, panels with 48px corners, a white rounded footer), in Sysmind's own colours, type and copy.

## Colors

- `brand` (#164576) is the field: the page background behind panels, the hero, the process steps and the closing section. Text on it is `on-brand`, with `on-brand-muted` for supporting lines.
- `panel` is the warm off-white of the rounded sections. `card` (white) sits on panels for cards, role rows and questions; `card-brand` is the second card tint and the tinted pill.
- `ink` for text on light surfaces, `muted` for supporting lines. The brand blue is the only colour; there is no second accent.
- Focus rings are brand on light surfaces and white on the field (`data-surface` on the shell and panels switches them).

## Typography

- Headings use Inter Tight at weight 400 with tight negative tracking. Supporting lines use Inter Tight Light.
- Accent words are whole words set in Instrument Serif italic (`AccentText`), usually the last word of a section heading, at most two per heading.
- Body and controls use Inter at 16px or larger.

## Layout

- Content sits in a 1240px container with 24px gutters. Section intros put the heading left and the lead right on wide screens (`SectionIntro` split), or stack them.
- Consecutive panel sections share one `PanelGroup`, so only the group's outer corners are rounded. The footer is a white rounded card inset 12–24px from the field's edges.
- At 768px and below, cards and columns stack, the header keeps the logo pill, the main action and a menu button, and the role pills stack in a staggered column.

## Elevation, texture and motion

- Two shadows: `float` for hovered role rows and the mobile menu panel, `pill` for the tilted pills on the field.
- Grain: one fixed `body::after` layer for every route; it never takes clicks.
- Motion: heading words brighten one after another (`data-words`), cards rise in (`data-rise`, audience cards further), list items arrive one after another (`data-stagger`: role and question rows slide in from the right, offer links from the left, filter chips pop, the closing pills spring up), the industries strip loops sideways (a plain wrapped list with reduced motion), the hero pills drift up as the page scrolls, large photos open from an inset frame on scroll, the hiring steps follow the scroll (a line draws across, each number disc pops in as the line reaches it, then its text rises; stacked layouts play each step as it enters), and the role pills drift slowly. Hidden starting states only apply after `ScrollReveal` runs, and every effect is off with reduced motion.

## Shapes

48px panels, 32px cards, 28px role rows and questions, 22px photographs, full pills for buttons, filter chips and role pills. Filled buttons carry a round arrow disc.

## Components

Built with atomic design in `src/components/` (rules in `docs/CODING_CONVENTIONS.md` section 11).

- **Atoms:** `Icon`, `Logo`, `ButtonLink` (outline, dark, light, outline-light), `AccentText`, `SkipLink`, `ScrollReveal`.
- **Molecules:** `NavLinks`, `MobileMenu`, `SectionIntro`, `AccentHeadline`, `RolePill`.
- **Organisms:** `SiteHeader`, `HomeHero`, `AudienceCards`, `RoleBoard`, `ProcessSteps`, `WhySysmind`, `FaqList`, `ClosingCta`, `SiteFooter`.
- **Templates:** `MarketingShell`, `PanelGroup`.

## Classic home page (/classic)

The earlier white design is kept as a second home page at `/classic`, in its own route group with `ClassicShell` (hairline `ClassicHeader`, unframed `SiteFooter`). It uses `card-muted` (#f4f5f6) for neutral cards, the `quiet` button variant and the `seg` shadow, and is built from `AudienceHero` (centred headline with the `SegmentedTabs` audience switch and `FeatureCard` pairs), `CompanyStatement`, `ServiceList`, `RoleList` and `ClosingCards`, with `SectionHeading` for its quieter 34px headings. Grain applies here too.

## Do's and Don'ts

| Do                                                                                                  | Don't                                                                          |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Use photographs of real-looking people at work, in daylight, with warm neutrals and a touch of navy | Use stock clichés, illustrations of people, or drawn phone and browser mockups |
| Alternate field and panel sections, grouping neighbouring panels                                    | Stack two field sections or round every section separately                     |
| Keep brand blue as the only colour                                                                  | Add a second accent colour, gradients or glows                                 |
| Show real details plainly (a role, a place, a published figure)                                     | Invent client counts, ratings, testimonials or logos                           |
| Italicise whole accent words in Instrument Serif                                                    | Italicise single letters inside a word                                         |
| Give filters and questions real controls (`aria-pressed`, `<details>`) with visible focus           | Swap content on hover or without a keyboard path                               |
| Check every screen at 1440px and 390px, with motion on and reduced                                  | Ship a layout checked only at desktop width                                    |
