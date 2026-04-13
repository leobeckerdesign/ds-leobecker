# Button

## shadcn/ui Button (themed)

Standard button themed by the DS. Zero radius, Geist font.

### Variants

| Variant | Background | Text | Border | Hover |
|---------|-----------|------|--------|-------|
| default | card | foreground | border | primary border |
| destructive | destructive | white | destructive | opacity 90% |
| outline | transparent | foreground | border | muted bg |
| ghost | transparent | muted-foreground | none | muted bg |

## StripeButton (custom)

**IMPORTANT:** Use StripeButton for primary CTAs that need the Leo Becker identity. Use shadcn Button for standard actions.

### Variants

| Variant | When to use |
|---------|------------|
| primary | Default CTA |
| accent | Hero CTA, one per screen max |
| secondary | Secondary actions alongside accent |
| ghost | Tertiary, navigation-like actions |

### Sizes

| Size | Height | Use |
|------|--------|-----|
| sm | 22px | Compact toolbars, inline actions |
| default | 28px | Standard buttons |
| lg | 34px | Hero CTAs, prominent actions |

### Stripe Effect

The diagonal stripe appears on hover at 8% opacity. Never remove or customize the stripe — it's a core identity element.
