# DS Leo Becker

## Design Philosophy

Brutalist dark-mode design system for LBK Content House. Every interface built with this system has a distinctive editorial character — sharp corners, teal depths, orange accents, and mono typography for UI chrome.

## Principles

1. **Zero radius by default** — --radius: 0 for all structural components. Exceptions only for affordance clarity: pill shapes (9999px) on toggles and avatars, soft radius (4px) on progress bars.
2. **Mono chrome** — All UI labels, meta, badges use Geist Mono uppercase.
3. **1px borders, two styles** — Solid for component outlines (card, button, input). Dashed for content rhythm (section breaks, separators).
4. **Stripe hover** — Buttons animate a 45-degree diagonal stripe layer on hover.
5. **Accent dot** — Animated 8px dot blinks as section/status indicator.
6. **Texture as background only** — Never place text directly on bg-diagonal or bg-grid.

## Rules

- **IMPORTANT:** Always use semantic tokens (bg-background, text-foreground), never raw hex values.
- **IMPORTANT:** Only one accent CTA (StripeButton variant="accent") per screen.
- Use Geist Mono uppercase for all UI chrome: badges, pills, labels, meta text.
- Use Geist Sans for all content: headings, body, descriptions.

## Reading Order

1. **Foundations** — Colors, typography, spacing, motion
2. **Components** — shadcn/ui themed + custom (BadgeDot, StripeButton, Pill, etc.)
