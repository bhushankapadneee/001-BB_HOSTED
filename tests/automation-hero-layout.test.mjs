import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import postcss from "postcss";

const pageUrl = new URL("../out/automation-solutions/index.html", import.meta.url);
const html = readFileSync(pageUrl, "utf8");
const outputRoot = new URL("../out/", import.meta.url);

const heroClass = html.match(/<section class="([^"]*__hero)"/)?.[1];
const videoClass = html.match(/<video class="([^"]*__heroVideo)"/)?.[1];

assert.ok(heroClass, "Automation hero class should be exported");
assert.ok(videoClass, "Automation hero video class should be exported");

const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)]
  .map(([, href]) => readFileSync(fileURLToPath(new URL(`.${href}`, outputRoot)), "utf8"))
  .join("\n");
const stylesheet = postcss.parse(css);

function mediaMatches(rule, width) {
  let parent = rule.parent;
  while (parent) {
    if (parent.type === "atrule" && parent.name === "media") {
      const max = parent.params.match(/max-width:\s*(\d+)px/i)?.[1];
      const min = parent.params.match(/min-width:\s*(\d+)px/i)?.[1];
      if (max && width > Number(max)) return false;
      if (min && width < Number(min)) return false;
    }
    parent = parent.parent;
  }
  return true;
}

function declarationsFor(className, width) {
  const values = new Map();
  stylesheet.walkRules((rule) => {
    if (!mediaMatches(rule, width)) return;
    const applies = rule.selectors?.some((selector) => selector.trim() === `.${className}`);
    if (!applies) return;
    rule.walkDecls((declaration) => values.set(declaration.prop, declaration.value));
  });
  return values;
}

function resolveVariables(value, declarations) {
  return value.replace(/var\((--[\w-]+)\)/g, (_, name) => declarations.get(name) ?? "0px");
}

function pixels(value, viewportHeight, declarations) {
  const resolved = resolveVariables(value, declarations).replaceAll(" ", "");
  if (/^\d+(?:\.\d+)?px$/.test(resolved)) return Number.parseFloat(resolved);

  const viewportCalc = resolved.match(/^calc\(100svh-(\d+(?:\.\d+)?)px\)$/);
  if (viewportCalc) return viewportHeight - Number(viewportCalc[1]);

  const responsiveMinimum = resolved.match(
    /^max\((\d+(?:\.\d+)?)px,calc\(100svh-(\d+(?:\.\d+)?)px\)\)$/,
  );
  if (responsiveMinimum) {
    return Math.max(Number(responsiveMinimum[1]), viewportHeight - Number(responsiveMinimum[2]));
  }

  throw new Error(`Unsupported test length: ${value}`);
}

for (const viewport of [
  { name: "large desktop", width: 1920, height: 993 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test(`keeps the next section below the fold on ${viewport.name}`, () => {
    const declarations = declarationsFor(heroClass, viewport.width);
    const marginTop = pixels(declarations.get("margin-top"), viewport.height, declarations);
    const minHeight = pixels(declarations.get("min-height"), viewport.height, declarations);

    assert.ok(
      marginTop + minHeight >= viewport.height,
      `hero ends at ${marginTop + minHeight}px in a ${viewport.height}px viewport`,
    );
  });
}

test("keeps the background video cropped edge-to-edge", () => {
  const declarations = declarationsFor(videoClass, 1920);
  assert.equal(declarations.get("width"), "100%");
  assert.equal(declarations.get("height"), "100%");
  assert.equal(declarations.get("object-fit"), "cover");
});
