# BadgeDot

Eyebrow indicator with animated dot + uppercase mono label.

## When to Use

- Status indicators (active, error, warning)
- Section labels with visual emphasis
- Live/online indicators

## Variants

| Variant | Dot Color | Use |
|---------|-----------|-----|
| default | primary (orange) | Generic indicator |
| success | green | Active, online, complete |
| error | red | Error, offline, failed |
| warning | yellow | Attention needed |
| info | blue | Informational |
| muted | muted-foreground, no animation | Inactive, disabled |

## Usage

```tsx
<BadgeDot label="Live" variant="success" />
<BadgeDot label="Error" variant="error" />
<BadgeDot label="Section" />
```

## Rules

- **IMPORTANT:** The dot always animates (blink 3s) except in muted variant.
- Label is always uppercase mono — this is enforced by the component.
