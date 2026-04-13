# DS Leo Becker

Design system built with Tailwind CSS 4 + shadcn/ui.

## Install

```bash
npm install ds-leobecker
```

## Usage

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

## Development

```bash
npm run generate    # tokens.json → theme.css
npm run showcase    # open showcase app
npm run build       # build for npm
```
