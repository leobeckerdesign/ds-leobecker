# NYOS Design System — Reference

**LBK Content House · Leo Becker**
Version 2.0

---

## Quick Start

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/reset.css">
<link rel="stylesheet" href="css/typography.css">
<link rel="stylesheet" href="css/animations.css">
<link rel="stylesheet" href="css/patterns.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="css/utilities.css">
```

Load order matters. Tokens first, then reset, then everything else.

---

## Architecture

```
css/
├── tokens.css      ← 3-layer token system (base → semantic → component)
├── reset.css       ← Browser reset + body defaults
├── typography.css   ← Type scale (.t-h1 through .t-meta)
├── animations.css   ← All keyframes + .anim-* utility classes
├── patterns.css     ← Background textures (.bg-diagonal, .bg-grid, .bg-lines)
├── components.css   ← All 12 components (BEM naming)
└── utilities.css    ← Layout, spacing, display, color helpers
```

### Token Layers

| Layer | Prefix | Example | Purpose |
|-------|--------|---------|---------|
| Base | `--raw-*`, `--space-*`, `--text-*` | `--raw-orange-100` | Raw palette values, never change |
| Semantic | `--color-*` | `--color-accent` | Purpose-driven, theme-swappable |
| Component | `--btn-*`, `--card-*` | `--btn-bg` | Per-component, overridable |

---

## Design Principles

1. **Zero radius** — All `--radius: 0`. Sharp 90-degree corners everywhere.
2. **Mono chrome** — All UI labels, meta, badges use Geist Mono uppercase.
3. **1px borders, two styles** — Never thicker than 1px. Two distinct roles:
   - **Solid** → component outlines (card, btn, input, pill, modal, table, alert)
   - **Dashed** → content rhythm (section breaks, specimens, separators, annotations)
4. **Stripe hover** — Buttons animate a 45-degree diagonal stripe layer on hover.
5. **Accent dot** — Animated 8px square blinks as section/status indicator.
6. **Texture as background only** — Never place text directly on `.bg-diagonal` or `.bg-grid`.

---

## Color Palette

### Accent (Orange)
| Token | Hex | Usage |
|-------|-----|-------|
| `--raw-orange-100` | `#f05524` | Primary CTA, accent dot |
| `--raw-orange-200` | `#e34a18` | Hover states |
| `--raw-orange-300` | `#d2441c` | Pressed states |

### Teal (Surfaces)
| Token | Hex | Usage |
|-------|-----|-------|
| `--raw-teal-1000` | `#00110e` | Page background |
| `--raw-teal-900` | `#00201c` | Card/surface background |
| `--raw-teal-800` | `#00302a` | Elevated surfaces |
| `--raw-teal-700` | `#00453f` | Borders |
| `--raw-teal-600` | `#005c54` | Active/strong borders |
| `--raw-teal-500` | `#326f68` | Subtle foreground |
| `--raw-teal-400` | `#6e8a83` | Muted foreground |

### Beige (Text)
| Token | Hex | Usage |
|-------|-----|-------|
| `--raw-beige-50` | `#e8dcc1` | Strong/emphasis text |
| `--raw-beige-100` | `#d4c7a8` | Secondary text |
| `--raw-beige-200` | `#c4b597` | Default body text |
| `--raw-beige-300` | `#9dafa4` | Transition tone |

### Status
| Token | Hex |
|-------|-----|
| `--color-success` | `#79e27e` |
| `--color-error` | `#ff4b4b` |
| `--color-warning` | `#f5c542` |
| `--color-info` | `#4b9eff` |

### Semantic (consume these in components)
| Token | Maps to | Purpose |
|-------|---------|---------|
| `--color-bg` | teal-1000 | Page background |
| `--color-bg-secondary` | teal-900 | Card surfaces |
| `--color-bg-tertiary` | teal-800 | Elevated surfaces |
| `--color-fg` | beige-200 | Default text |
| `--color-fg-strong` | beige-50 | Emphasis text |
| `--color-fg-muted` | teal-400 | Secondary text |
| `--color-accent` | orange-100 | Primary accent |
| `--color-border` | teal-700 | Default borders |
| `--color-border-muted` | teal-800 | Subtle borders |

---

## Typography

| Class | Family | Size | Transform | Usage |
|-------|--------|------|-----------|-------|
| `.t-display` | Sans | clamp(56px, 12vw, 180px) | — | Marketing walls |
| `.t-h1` | Sans | clamp(40px, 8.5vw, 96px) | — | Page hero |
| `.t-h2` | Sans | clamp(30px, 4vw, 48px) | — | Section title |
| `.t-h3` | Sans | 36px | — | Subsection |
| `.t-h4` | Sans | 30px | — | Card group title |
| `.t-h5` | Sans | 24px | — | Component header |
| `.t-h6` | Sans | 18px | — | Small title |
| `.t-body` | Mono | 16px → 18px | — | Main paragraph |
| `.t-body-sm` | Mono | 14px | — | Descriptions |
| `.t-label` | Mono | 12px | UPPERCASE | UI chrome, eyebrows |
| `.t-badge` | Mono | 14px | UPPERCASE | Badge text |
| `.t-meta` | Mono | 11px | UPPERCASE | Timestamps, footers |
| `.t-code` | Mono | 13px | — | Code snippets |

### Helpers
| Class | Effect |
|-------|--------|
| `.t-accent` | `color: var(--color-accent)` |
| `.t-muted` | `color: var(--color-fg-muted)` |
| `.t-strong` | `color: var(--color-fg); font-weight: 500` |
| `.highlight` | Inline text highlight — accent background + dark foreground |

### Highlight (inline emphasis)
```html
<p class="t-h2">Build with <mark class="highlight">precision</mark> always.</p>
<p class="t-body">Use the <span class="highlight">highlight class</span> on key phrases.</p>
```

Works on `<mark>` or `<span>`. Background uses `--color-accent`, foreground uses `--color-bg`. Supports multi-line via `box-decoration-break: clone`. Works at any type scale.

---

## Components

### Badge
```html
<div class="badge">
  <span class="badge__dot"></span>
  <span class="badge__label">Label</span>
</div>
```

**Variants:** `badge--muted`, `badge--success`, `badge--error`, `badge--warning`, `badge--info`

The `.badge__dot` animates with `blink` (2s solid, 1s flash). Muted variant disables animation.

---

### Pill
```html
<span class="pill"><span>Label</span></span>
<span class="pill pill--active"><span>Active</span></span>
```

---

### Button
```html
<button class="btn btn--primary">
  <span>Label</span>
  <span class="btn__stripes"></span>
</button>
```

**Variants:** `btn--primary`, `btn--secondary`, `btn--accent`, `btn--ghost`
**Sizes:** `btn--sm` (22px), default (28px), `btn--lg` (34px)

Always include `<span class="btn__stripes"></span>` for the hover effect.

---

### Input
```html
<div class="input">
  <svg><!-- optional icon --></svg>
  <input type="text" placeholder="...">
</div>
```

**Sizes:** `input--sm` (28px), default (36px), `input--lg` (44px)
**States:** `input--error`, `input--success`, `input--disabled`

---

### Textarea
```html
<textarea class="textarea" placeholder="..."></textarea>
```

**States:** `textarea--error`

---

### Card
```html
<article class="card">
  <header class="card__header">
    <span class="badge__dot"></span>
    <span class="card__meta">Category</span>
  </header>
  <div class="card__content">
    <h4 class="card__title">Title</h4>
  </div>
  <footer class="card__footer">
    <span class="card__meta">Info</span>
  </footer>
</article>
```

**Variants:** `card--droid` (corner brackets + radial accent glow)

---

### Alert
```html
<div class="alert alert--error">
  <span class="alert__dot"></span>
  <span>Error message here.</span>
</div>
```

**Variants:** `alert--info`, `alert--success`, `alert--warning`, `alert--error`

---

### Table
```html
<table class="table">
  <thead><tr><th>Header</th></tr></thead>
  <tbody><tr><td>Data</td></tr></tbody>
</table>
```

---

### Modal
```html
<div class="modal" id="my-modal" data-open="false">
  <div class="modal__sheet">
    <button class="modal__close" data-modal-close>×</button>
    <!-- content -->
  </div>
</div>

<!-- Trigger -->
<button data-modal-open="my-modal">Open</button>
```

**JS required:** Set `data-open="true"` to show, `"false"` to hide.

---

### Tooltip
```html
<span class="tooltip" data-tooltip="Hint text">
  <button class="btn btn--ghost"><span>Hover me</span></button>
</span>
```

CSS-only. No JS needed.

---

### Divider & Separator
```html
<!-- Divider: lightweight rule, no built-in spacing (inherits from parent stack) -->
<hr class="divider">
<hr class="divider divider--solid">

<!-- Separator: rule + breathing room (margin-block: 32px) for subsection breaks -->
<hr class="separator">
<hr class="separator separator--solid">
<hr class="separator separator--lg">   <!-- 48px margin for major transitions -->
<hr class="separator separator--space"> <!-- spacing only, no line -->
```

**Hierarchy:**
| Element | Purpose | Spacing |
|---------|---------|---------|
| `.section` (::before) | Major page sections | Auto (grid padding) |
| `.separator` | Subsection breaks within a section | 32px margin |
| `.separator--lg` | Major group transitions | 48px margin |
| `.divider` | Lightweight rule between siblings | None (parent gap) |

---

### Navigation
```html
<nav class="nav">
  <div class="nav__group">
    <a class="nav__link" href="#">Link</a>
    <a class="nav__link" href="#">Link</a>
  </div>
</nav>
```

---

### Tabs
```html
<div class="tabs" data-tabs>
  <button class="tabs__item tabs__item--active" data-tab="one">Tab One</button>
  <button class="tabs__item" data-tab="two">Tab Two</button>
</div>
<div class="tabs__panel tabs__panel--active" data-tab-panel="one">Content one</div>
<div class="tabs__panel" data-tab-panel="two">Content two</div>
```

Horizontal tab bar with accent underline on active. Same mono uppercase as nav and pill. JS toggles `tabs__item--active` and `tabs__panel--active` via `data-tab` / `data-tab-panel`.

---

### Icon Button
```html
<button class="icon-btn">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">...</svg>
</button>
```

Minimal clickable icon — no border, no background. Hover changes color to `--color-accent`. Size: `--size-btn-sm` (22px). SVG: `--size-icon-xs` (14px). Use for action icons in card footers, toolbars, etc.

---

## Background Patterns

| Class | Pattern | Notes |
|-------|---------|-------|
| `.bg-diagonal` | 45° stripes | Same density as button hover stripes |
| `.bg-grid` | Orthogonal squares | JS auto-fits columns to width |
| `.bg-lines` | Large blueprint grid | Has radial mask vignette |

**Rule:** Never put text directly on a pattern. Always layer a solid surface on top.

---

## Animations

### Keyframes
| Name | Duration | Usage |
|------|----------|-------|
| `blink` | 3s | Badge dots (2s on, 1s flash) |
| `delayed-fade-in` | 100ms | Button stripe reveal on hover |
| `slide-pattern` | 2s | Button stripe scroll |
| `scale-in` | 175ms | Modal entrance, component pop-in |
| `scale-out` | 175ms | Modal exit |
| `rise-in` | 700ms | Hero panel entrance |
| `enter-right` | 500ms | Slide from right |
| `enter-left` | 500ms | Slide from left |
| `spin` | 1s | Loading spinners |
| `char-reveal` | 900ms | Hero headline character animation |

### Utility Classes
| Class | Animation |
|-------|-----------|
| `.anim-blink` | `blink 3s linear infinite` |
| `.anim-scale-in` | `scale-in 175ms ease-out` |
| `.anim-rise-in` | `rise-in 700ms ease-out` |
| `.anim-spin` | `spin 1s linear infinite` |
| `.anim-enter-right` | `enter-right 500ms ease-out` |
| `.anim-enter-left` | `enter-left 500ms ease-out` |

### Stagger Delays
`.stagger-1` through `.stagger-8` (60ms increments)

---

## Layout Utilities

### Containers
| Class | Purpose |
|-------|---------|
| `.shell` | Max-width 1920px wrapper |
| `.section` | 12-column grid with responsive padding |
| `.section__eyebrow` | Left column label (2 cols on desktop) |
| `.section__body` | Right column content (10 cols on desktop) |

### Stacks & Rows
| Class | Gap |
|-------|-----|
| `.stack-xs` | 4px |
| `.stack-sm` | 8px |
| `.stack-md` | 12px |
| `.stack-lg` | 16px |
| `.stack-xl` | 24px |
| `.stack-2xl` | 32px |
| `.row` | 8px (flex, wrap) |
| `.row--tight` | 4px |
| `.row--loose` | 16px |

### Grids
| Class | Columns |
|-------|---------|
| `.grid-2` | 2 equal |
| `.grid-3` | 3 equal |
| `.grid-4` | 4 equal |
| `.grid-auto-sm` | auto-fill minmax(120px) |
| `.grid-auto-md` | auto-fill minmax(200px) |
| `.grid-auto-lg` | auto-fill minmax(280px) |

### Spacing
`.p-{0-6}`, `.px-{2-4}`, `.py-{2-4}`, `.mt-{0-6}`, `.mb-{0-4}`, `.gap-{0-8}`

### Display
`.block`, `.flex`, `.grid`, `.hidden`, `.inline-flex`, `.sr-only`
Responsive: `.lg\:flex`, `.lg\:hidden`, `.lg\:grid`, `.lg\:block`

### Color
`.text-fg`, `.text-fg-strong`, `.text-fg-muted`, `.text-fg-subtle`, `.text-accent`, `.text-success`, `.text-error`, `.text-warning`
`.bg-primary`, `.bg-secondary`, `.bg-tertiary`, `.bg-elevated`
`.border-muted`, `.border-strong`

---

## Theme Support

Add `?theme=light` to URL or set `data-theme="light"` on `<html>`.
All semantic tokens auto-swap. Components need no changes.

---

## For AI Agents

When building interfaces with this design system:

1. **Always use semantic tokens** (`--color-accent`, not `#f05524`)
2. **Never use inline styles** — find the right utility class
3. **Include `btn__stripes`** in every button for the hover effect
4. **Use `badge--{status}`** variants instead of custom colors on dots
5. **Stack with `.stack-*`**, row with `.row` — never raw `display: flex` with hardcoded gaps
6. **One accent CTA per screen** — use `btn--accent` sparingly
7. **Background patterns need a solid surface on top** — never text directly on texture
