/**
 * build-tokens.ts
 *
 * Reads src/tokens/tokens.json and emits:
 *   1. src/theme.css              — Tailwind 4 CSS-first theme (OKLch) with dark default + .light override
 *   2. dist/figma-variables.json  — Simplified Figma Variables format (modes dark + light, OKLch-derived sRGB)
 *   3. dist/tokens.json           — Copy of source (for consumers who want DTCG-like tokens)
 *
 * Run: npx tsx scripts/build-tokens.ts
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const TOKENS_PATH = resolve(ROOT, "src/tokens/tokens.json");
const THEME_CSS_PATH = resolve(ROOT, "src/theme.css");
const DIST_DIR = resolve(ROOT, "dist");
const FIGMA_VARS_PATH = resolve(DIST_DIR, "figma-variables.json");
const TOKENS_COPY_PATH = resolve(DIST_DIR, "tokens.json");

interface SemanticColorToken {
  value: string;
  light?: string;
  description?: string;
}

interface RawColorToken {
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

interface Keyframe {
  [step: string]: Record<string, string> | undefined;
}

interface Tokens {
  meta: { name: string; version: string };
  color: {
    raw: Record<string, RawColorToken>;
    semantic: Record<string, SemanticColorToken>;
  };
  typography: {
    fontFamily: Record<string, { value: string }>;
    scale: Record<string, TypographyScale>;
  };
  spacing: Record<string, { value: string }>;
  radius: Record<string, { value: string; description?: string }>;
  shadow: Record<string, { value: string }>;
  motion: {
    easing: Record<string, { value: string }>;
    duration: Record<string, { value: string }>;
    keyframes: Record<string, Keyframe>;
    animation: Record<string, { value: string }>;
  };
  zIndex: Record<string, { value: string }>;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  return [r, g, b];
}

function linearize(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearRgbToOklab(r: number, g: number, b: number): [number, number, number] {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2220049874 * g + 0.6396925408 * b;
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bOut = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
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
  const [L, a, bVal] = linearRgbToOklab(linearize(r), linearize(g), linearize(b));
  const [lL, lC, lH] = oklabToOklch(L, a, bVal);
  const lStr = lL.toFixed(3);
  const cStr = lC.toFixed(3);
  if (lC < 0.002) return `oklch(${lStr} ${cStr} none)`;
  return `oklch(${lStr} ${cStr} ${lH.toFixed(3)})`;
}

function resolveReference(ref: string, tokens: Tokens): string {
  const match = ref.match(/^\{(.+)\}$/);
  if (!match) return ref;
  const path = match[1].split(".");
  let current: unknown = tokens;
  for (const key of path) {
    if (current && typeof current === "object" && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      throw new Error(`Cannot resolve token reference: ${ref}`);
    }
  }
  if (current && typeof current === "object" && "value" in (current as Record<string, unknown>)) {
    return resolveReference((current as Record<string, unknown>).value as string, tokens);
  }
  throw new Error(`Token reference resolved to non-value node: ${ref}`);
}

function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function generateThemeCSS(tokens: Tokens): string {
  const lines: string[] = [];

  lines.push(`@custom-variant dark (&:is(.dark *, [data-theme="dark"] *));`);
  lines.push(`@custom-variant light (&:is(.light *, [data-theme="light"] *));`);
  lines.push(``);

  lines.push(`@theme inline {`);
  lines.push(`  /* Semantic colors (reference CSS vars swapped per mode) */`);
  for (const name of Object.keys(tokens.color.semantic)) {
    lines.push(`  --color-${name}: var(--${name});`);
  }
  lines.push(``);
  lines.push(`  /* Raw palette (mode-agnostic) */`);
  for (const [name, token] of Object.entries(tokens.color.raw)) {
    lines.push(`  --color-raw-${name}: ${hexToOklch(token.value)};`);
  }
  lines.push(``);
  lines.push(`  /* Typography */`);
  lines.push(`  --font-sans: ${tokens.typography.fontFamily.body.value};`);
  lines.push(`  --font-display: ${tokens.typography.fontFamily.display.value};`);
  lines.push(`  --font-mono: ${tokens.typography.fontFamily.mono.value};`);
  lines.push(``);
  lines.push(`  /* Radius */`);
  lines.push(`  --radius-sm: calc(var(--radius) - 4px);`);
  lines.push(`  --radius-md: calc(var(--radius) - 2px);`);
  lines.push(`  --radius-lg: var(--radius);`);
  lines.push(`  --radius-xl: calc(var(--radius) + 4px);`);
  lines.push(``);
  lines.push(`  /* Shadows */`);
  for (const [name, token] of Object.entries(tokens.shadow)) {
    lines.push(`  --shadow-${name}: ${token.value};`);
  }
  lines.push(``);
  lines.push(`  /* Animations */`);
  for (const [name, token] of Object.entries(tokens.motion.animation)) {
    lines.push(`  --animate-${name}: ${token.value};`);
  }
  lines.push(``);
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

  lines.push(`/* Dark mode — default */`);
  lines.push(`:root {`);
  for (const [name, token] of Object.entries(tokens.color.semantic)) {
    const hex = resolveReference(token.value, tokens);
    lines.push(`  --${name}: ${hexToOklch(hex)};`);
  }
  lines.push(``);
  lines.push(`  --radius: ${tokens.radius.base.value};`);
  lines.push(`}`);
  lines.push(``);

  lines.push(`/* Light mode override — apply class="light" or [data-theme="light"] on root */`);
  lines.push(`.light,`);
  lines.push(`[data-theme="light"] {`);
  for (const [name, token] of Object.entries(tokens.color.semantic)) {
    const lightRef = token.light ?? token.value;
    const hex = resolveReference(lightRef, tokens);
    lines.push(`  --${name}: ${hexToOklch(hex)};`);
  }
  lines.push(`}`);
  lines.push(``);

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

interface FigmaVariable {
  name: string;
  type: "COLOR";
  values: {
    dark: { r: number; g: number; b: number };
    light: { r: number; g: number; b: number };
  };
}

interface FigmaVariablesDoc {
  collection: string;
  modes: string[];
  variables: FigmaVariable[];
}

function hexToSRgbFraction(hex: string): { r: number; g: number; b: number } {
  const [r, g, b] = hexToRgb(hex);
  return { r: round(r), g: round(g), b: round(b) };
}

function round(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function generateFigmaVariables(tokens: Tokens): FigmaVariablesDoc {
  const variables: FigmaVariable[] = [];

  for (const [name, token] of Object.entries(tokens.color.raw)) {
    variables.push({
      name: `raw/${name}`,
      type: "COLOR",
      values: {
        dark: hexToSRgbFraction(token.value),
        light: hexToSRgbFraction(token.value),
      },
    });
  }

  for (const [name, token] of Object.entries(tokens.color.semantic)) {
    const darkHex = resolveReference(token.value, tokens);
    const lightHex = resolveReference(token.light ?? token.value, tokens);
    variables.push({
      name: `semantic/${name}`,
      type: "COLOR",
      values: {
        dark: hexToSRgbFraction(darkHex),
        light: hexToSRgbFraction(lightHex),
      },
    });
  }

  return {
    collection: tokens.meta.name,
    modes: ["dark", "light"],
    variables,
  };
}

function main() {
  console.log("Reading tokens from", TOKENS_PATH);
  const raw = readFileSync(TOKENS_PATH, "utf-8");
  const tokens: Tokens = JSON.parse(raw);

  mkdirSync(DIST_DIR, { recursive: true });

  const css = generateThemeCSS(tokens);
  writeFileSync(THEME_CSS_PATH, css, "utf-8");
  console.log("Wrote", THEME_CSS_PATH);

  const figma = generateFigmaVariables(tokens);
  writeFileSync(FIGMA_VARS_PATH, JSON.stringify(figma, null, 2), "utf-8");
  console.log("Wrote", FIGMA_VARS_PATH);

  writeFileSync(TOKENS_COPY_PATH, raw, "utf-8");
  console.log("Wrote", TOKENS_COPY_PATH);

  console.log("Done!");
}

main();
