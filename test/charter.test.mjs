// The ha-* charter: no filled button. A button is outlined on a see-through face; the main action and an active one
// show by an accent outline and icon, never by a filled background (a light accent tint on hover only).
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

// Every CSS rule of the bundle: [selector, declarations].
const CSS = source.replace(/\/\*[\s\S]*?\*\//g, "");
const RULES = [...CSS.matchAll(/([^{}`;]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim().replace(/\s+/g, " "), m[2]]);
const rule = (sel) => RULES.filter(([s]) => s.split(",").map((x) => x.trim()).includes(sel)).map(([, d]) => d).join(";");
// A fill a button may have: none, transparent, or a light tint (hover).
const FILLED = /background(?:-color)?:\s*(?!\s|transparent|none|color-mix\(in srgb, var\([^)]*\)\s*(?:[0-8]|10)%, transparent\))[^;]+/;

test("charter: no filled button", () => {
  const buttons = RULES.filter(([s]) => /\.btn\b/.test(s) && !/\.zoom|\.banner|\.bn\b|focus/.test(s));
  assert.ok(buttons.length, "button rules found");
  for (const [sel, decl] of buttons) assert.doesNotMatch(decl, FILLED, sel);
  assert.match(rule(".btn"), /background: transparent/);
  assert.match(rule(".btn"), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color[^)]*\) 18%, transparent\)/);
});
