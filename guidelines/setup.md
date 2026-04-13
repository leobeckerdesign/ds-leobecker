# Setup

## Install

```bash
npm install ds-leobecker
```

## Configure

```css
/* globals.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "ds-leobecker/theme";

@layer base {
  * { @apply border-border outline-ring/50; }
  body { @apply bg-background text-foreground; }
}
```

## Requirements

- Tailwind CSS 4+
- PostCSS with @tailwindcss/postcss plugin
