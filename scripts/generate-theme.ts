/**
 * generate-theme.ts
 *
 * Reads src/tokens/tokens.json and generates:
 *   1. src/theme.css — Tailwind 4 CSS-first theme with @theme inline + :root in OKLch
 *   2. guidelines/foundations/color.md
 *   3. guidelines/foundations/typography.md
 *   4. guidelines/foundations/spacing.md
 *
 * Run: npx tsx scripts/generate-theme.ts
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const TOKENS_PATH = resolve(ROOT, "src/tokens/tokens.json");
const THEME_CSS_PATH = resolve(ROOT, "src/theme.css");
const GUIDELINES_DIR = resolve(ROOT, "guidelines/foundations");

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface TokenValue {
  value: string;
  description?: string;
}

interface TypographyScale {
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: string;
  textTransform?: string;
}

interface KeyframeStep {
  [property: string]: string;
}

interface Keyframe {
  from?: KeyframeStep;
  to?: KeyframeStep;
  [percent: string]: KeyframeStep | undefined;
}

interface Tokens {
  meta: { name: string; version: string };
  color: {
    raw: Record<string, TokenValue>;
    semantic: Record<string, TokenValue>;
  };
  typography: {
    fontFamily: Record<string, TokenValue>;
    scale: Record<string, TypographyScale>;
  };
  spacing: Record<string, TokenValue>;
  radius: Record<string, TokenValue & { description?: string }>;
  shadow: Record<string, TokenValue>;
  motion: {
    easing: Record<string, TokenValue>;
    duration: Record<string, TokenValue>;
    keyframes: Record<string, Keyframe>;
    animation: Record<string, TokenValue>;
  };
  zIndex: Record<string, TokenValue>;
}

// ---------------------------------------------------------------------------
// Color conversion: Hex -> OKLch
// ---------------------------------------------------------------------------

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  return [r, g, b];
}

/** Linearize an sRGB channel */
function linearize(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** Convert linear RGB to OKLab via LMS intermediate */
function linearRgbToOklab(
  r: number,
  g: number,
  b: number
): [number, number, number] {
  // sRGB -> XYZ D65 -> LMS (using OKLab's combined matrix)
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2220049874 * g + 0.6396925408 * b;

  // Cube root
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  // LMS -> OKLab
  const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const bOut = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  return [L, a, bOut];
}

function oklabToOklch(L: number, a: number, b: number): [number, number, number] {
  const C = Math.sqrt(a * a + b * b);
  let H = (Math.atan2(b, a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return [L, C, H];
}

function hexToOklch(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const [lr, lg, lb] = [linearize(r), linearize(g), linearize(b)];
  const [L, a, bVal] = linearRgbToOklab(lr, lg, lb);
  const [lch_L, lch_C, lch_H] = oklabToOklch(L, a, bVal);

  // Format: oklch(L C H) with 3 decimal places, omit H if C < 0.002
  const lStr = lch_L.toFixed(3);
  const cStr = lch_C.toFixed(3);

  if (lch_C < 0.002) {
    return `oklch(${lStr} ${cStr} none)`;
  }

  const hStr = lch_H.toFixed(3);
  return `oklch(${lStr} ${cStr} ${hStr})`;
}

// ---------------------------------------------------------------------------
// Token reference resolution
// ---------------------------------------------------------------------------

function resolveReference(
  ref: string,
  tokens: Tokens
): string {
  const match = ref.match(/^\{(.+)\}$/);
  if (!match) return ref;

  const path = match[1].split(".");
  // Navigate the token tree: e.g. "color.raw.neutral-950"
  let current: unknown = tokens;
  for (const key of path) {
    if (current && typeof current === "object" && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      throw new Error(`Cannot resolve token reference: ${ref}`);
    }
  }

  // The resolved node should have a "value" property
  if (current && typeof current === "object" && "value" in (current as Record<string, unknown>)) {
    const val = (current as Record<string, unknown>).value as string;
    // Recursively resolve in case of chained references
    return resolveReference(val, tokens);
  }

  throw new Error(`Token reference resolved to non-value node: ${ref}`);
}

// ---------------------------------------------------------------------------
// CSS Generation
// ---------------------------------------------------------------------------

function generateThemeCSS(tokens: Tokens): string {
  const lines: string[] = [];

  // Custom variant for dark mode
  lines.push(`@custom-variant dark (&:is(.dark *));`);
  lines.push(``);

  // --- @theme inline block ---
  lines.push(`@theme inline {`);

  // Semantic colors: --color-{name}: var(--{name})
  lines.push(`  /* Semantic colors */`);
  for (const name of Object.keys(tokens.color.semantic)) {
    lines.push(`  --color-${name}: var(--${name});`);
  }
  lines.push(``);

  // Raw palette colors: --color-raw-{name}: {oklch value}
  lines.push(`  /* Raw palette */`);
  for (const [name, token] of Object.entries(tokens.color.raw)) {
    const oklch = hexToOklch(token.value);
    lines.push(`  --color-raw-${name}: ${oklch};`);
  }
  lines.push(``);

  // Fonts
  lines.push(`  /* Typography */`);
  lines.push(`  --font-sans: ${tokens.typography.fontFamily.body.value};`);
  lines.push(`  --font-display: ${tokens.typography.fontFamily.display.value};`);
  lines.push(`  --font-mono: ${tokens.typography.fontFamily.mono.value};`);
  lines.push(``);

  // Radius derived from base
  lines.push(`  /* Radius */`);
  lines.push(`  --radius-sm: calc(var(--radius) - 4px);`);
  lines.push(`  --radius-md: calc(var(--radius) - 2px);`);
  lines.push(`  --radius-lg: var(--radius);`);
  lines.push(`  --radius-xl: calc(var(--radius) + 4px);`);
  lines.push(``);

  // Shadows
  lines.push(`  /* Shadows */`);
  for (const [name, token] of Object.entries(tokens.shadow)) {
    lines.push(`  --shadow-${name}: ${token.value};`);
  }
  lines.push(``);

  // Animations
  lines.push(`  /* Animations */`);
  for (const [name, token] of Object.entries(tokens.motion.animation)) {
    lines.push(`  --animate-${name}: ${token.value};`);
  }
  lines.push(``);

  // Keyframes
  lines.push(`  /* Keyframes */`);
  for (const [name, keyframe] of Object.entries(tokens.motion.keyframes)) {
    lines.push(`  @keyframes ${name} {`);
    for (const [step, props] of Object.entries(keyframe)) {
      if (!props) continue;
      const declarations = Object.entries(props)
        .map(([prop, val]) => `${camelToKebab(prop)}: ${val}`)
        .join("; ");
      lines.push(`    ${step} { ${declarations}; }`);
    }
    lines.push(`  }`);
  }

  lines.push(`}`);
  lines.push(``);

  // --- :root block with OKLch values ---
  lines.push(`:root {`);
  lines.push(`  /* Semantic color tokens (OKLch) */`);

  for (const [name, token] of Object.entries(tokens.color.semantic)) {
    const hex = resolveReference(token.value, tokens);
    const oklch = hexToOklch(hex);
    lines.push(`  --${name}: ${oklch};`);
  }

  lines.push(``);
  lines.push(`  /* Radius */`);
  lines.push(`  --radius: ${tokens.radius.base.value};`);

  lines.push(`}`);
  lines.push(``);

  // --- @layer base ---
  lines.push(`@layer base {`);
  lines.push(`  * {`);
  lines.push(`    @apply border-border outline-ring/50;`);
  lines.push(`  }`);
  lines.push(`  body {`);
  lines.push(`    @apply bg-background text-foreground;`);
  lines.push(`  }`);
  lines.push(`}`);
  lines.push(``);

  return lines.join("\n");
}

function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

// ---------------------------------------------------------------------------
// Guidelines Markdown Generation
// ---------------------------------------------------------------------------

function generateColorMd(tokens: Tokens): string {
  const lines: string[] = [];

  lines.push(`# Color`);
  lines.push(``);
  lines.push(`> Auto-generated from \`tokens.json\`. Do not edit manually.`);
  lines.push(``);

  // Raw palette table
  lines.push(`## Raw Palette`);
  lines.push(``);
  lines.push(`| Token | Hex | OKLch |`);
  lines.push(`| ----- | --- | ----- |`);
  for (const [name, token] of Object.entries(tokens.color.raw)) {
    const oklch = hexToOklch(token.value);
    lines.push(`| \`${name}\` | \`${token.value}\` | \`${oklch}\` |`);
  }
  lines.push(``);

  // Semantic colors table
  lines.push(`## Semantic Colors`);
  lines.push(``);
  lines.push(`| Token | Reference | Resolved Hex | OKLch |`);
  lines.push(`| ----- | --------- | ------------ | ----- |`);
  for (const [name, token] of Object.entries(tokens.color.semantic)) {
    const hex = resolveReference(token.value, tokens);
    const oklch = hexToOklch(hex);
    lines.push(`| \`${name}\` | \`${token.value}\` | \`${hex}\` | \`${oklch}\` |`);
  }
  lines.push(``);

  return lines.join("\n");
}

function generateTypographyMd(tokens: Tokens): string {
  const lines: string[] = [];

  lines.push(`# Typography`);
  lines.push(``);
  lines.push(`> Auto-generated from \`tokens.json\`. Do not edit manually.`);
  lines.push(``);

  // Font families
  lines.push(`## Font Families`);
  lines.push(``);
  lines.push(`| Role | Stack |`);
  lines.push(`| ---- | ----- |`);
  for (const [name, token] of Object.entries(tokens.typography.fontFamily)) {
    lines.push(`| \`${name}\` | \`${token.value}\` |`);
  }
  lines.push(``);

  // Type scale
  lines.push(`## Type Scale`);
  lines.push(``);
  lines.push(`| Name | Size | Weight | Line Height | Letter Spacing | Transform |`);
  lines.push(`| ---- | ---- | ------ | ----------- | -------------- | --------- |`);
  for (const [name, scale] of Object.entries(tokens.typography.scale)) {
    lines.push(
      `| \`${name}\` | ${scale.fontSize} | ${scale.fontWeight} | ${scale.lineHeight} | ${scale.letterSpacing} | ${scale.textTransform || "---"} |`
    );
  }
  lines.push(``);

  return lines.join("\n");
}

function generateSpacingMd(tokens: Tokens): string {
  const lines: string[] = [];

  lines.push(`# Spacing`);
  lines.push(``);
  lines.push(`> Auto-generated from \`tokens.json\`. Do not edit manually.`);
  lines.push(``);

  lines.push(`## Scale`);
  lines.push(``);
  lines.push(`| Token | Value |`);
  lines.push(`| ----- | ----- |`);
  for (const [name, token] of Object.entries(tokens.spacing)) {
    lines.push(`| \`${name}\` | ${token.value} |`);
  }
  lines.push(``);

  lines.push(`## Radius`);
  lines.push(``);
  lines.push(`| Token | Value | Description |`);
  lines.push(`| ----- | ----- | ----------- |`);
  for (const [name, token] of Object.entries(tokens.radius)) {
    lines.push(`| \`${name}\` | ${token.value} | ${token.description || "---"} |`);
  }
  lines.push(``);

  lines.push(`## Shadows`);
  lines.push(``);
  lines.push(`| Token | Value |`);
  lines.push(`| ----- | ----- |`);
  for (const [name, token] of Object.entries(tokens.shadow)) {
    lines.push(`| \`${name}\` | \`${token.value}\` |`);
  }
  lines.push(``);

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  console.log("Reading tokens from", TOKENS_PATH);
  const raw = readFileSync(TOKENS_PATH, "utf-8");
  const tokens: Tokens = JSON.parse(raw);

  // Generate theme.css
  const css = generateThemeCSS(tokens);
  writeFileSync(THEME_CSS_PATH, css, "utf-8");
  console.log("Generated", THEME_CSS_PATH);

  // Ensure guidelines directory exists
  mkdirSync(GUIDELINES_DIR, { recursive: true });

  // Generate color.md
  const colorMd = generateColorMd(tokens);
  writeFileSync(resolve(GUIDELINES_DIR, "color.md"), colorMd, "utf-8");
  console.log("Generated", resolve(GUIDELINES_DIR, "color.md"));

  // Generate typography.md
  const typographyMd = generateTypographyMd(tokens);
  writeFileSync(resolve(GUIDELINES_DIR, "typography.md"), typographyMd, "utf-8");
  console.log("Generated", resolve(GUIDELINES_DIR, "typography.md"));

  // Generate spacing.md
  const spacingMd = generateSpacingMd(tokens);
  writeFileSync(resolve(GUIDELINES_DIR, "spacing.md"), spacingMd, "utf-8");
  console.log("Generated", resolve(GUIDELINES_DIR, "spacing.md"));

  console.log("Done!");
}

main();
