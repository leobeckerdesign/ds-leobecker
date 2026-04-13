# Border Radius

## Philosophy

Zero radius by default. This is the brutalist foundation of the system. Exceptions exist only where sharp corners would confuse the user about the component's function.

## Values

| Token | Value | Use |
|-------|-------|-----|
| --radius | 0rem | Default for all structural components |
| --radius-pill | 9999px | Toggle tracks/thumbs, avatars (affordance) |
| --radius-soft | 4px | Progress bar fills (reads as meter) |

## Decision Tree

- Is this a toggle or avatar? → Use pill (9999px)
- Is this a progress bar? → Use soft (4px)
- Everything else → Use 0 (default)
