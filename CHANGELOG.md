# ds-leobecker

## 0.2.0

### Minor Changes

- [`fc4b303`](https://github.com/leobeckerdesign/ds-leobecker/commit/fc4b3031a63f4a95689ab750669126d5e4fc1f10) Thanks [@leobeckerdesign](https://github.com/leobeckerdesign)! - Storybook vitrine, light mode, consolidação em AI_Workspace.

  - Storybook 10 como vitrine oficial (substituindo `showcase/` + `guidelines/`)
  - 6 foundations MDX: Colors, Typography, Radius, Shadow, Motion, Principles
  - 5 stories custom: BadgeDot, StripeButton, AccentDot, BackgroundPattern, Pill
  - 15 stories shadcn tier-1: Button, Input, Label, Card, Dialog, DropdownMenu, Select, Badge, Table, Tabs, Alert, Tooltip, Popover, Form, Checkbox
  - Light mode completo (toggle via toolbar Storybook ou `class="light"` no root)
  - tokens.json emite theme.css + figma-variables.json + dist/tokens.json
  - Changesets + GitHub Actions para release automatizado
  - Deploy GitHub Pages
