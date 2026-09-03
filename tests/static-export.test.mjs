import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const outputRoot = new URL("../out/", import.meta.url);
const outputPath = fileURLToPath(outputRoot);

function walk(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function localTargetExists(rawReference) {
  const reference = rawReference.split("#")[0].split("?")[0];
  if (!reference || !reference.startsWith("/")) return true;

  const decoded = decodeURIComponent(reference);
  const target = join(outputPath, decoded);
  if (extname(decoded)) return existsSync(target);

  return existsSync(join(target, "index.html")) || existsSync(`${target}.html`);
}

const htmlFiles = walk(outputPath).filter((path) => path.endsWith(".html"));

test("exports every site page with a responsive viewport and meaningful content", () => {
  assert.ok(htmlFiles.length >= 12, "expected the complete multi-page site export");

  for (const path of htmlFiles) {
    const html = readFileSync(path, "utf8");
    const page = relative(outputPath, path);

    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1"\s*\/?>/i, page);
    assert.match(html, /<title>[^<]+<\/title>/i, page);
    assert.match(html, /<body\b[^>]*>[\s\S]*\S[\s\S]*<\/body>/i, page);
    assert.doesNotMatch(html, /data-nextjs-dialog|Application error:/i, page);
  }
});

test("exports no broken internal navigation or media references", () => {
  const referencePattern = /\b(?:href|src|poster)="([^"]+)"/gi;

  for (const path of htmlFiles) {
    const html = readFileSync(path, "utf8");
    const page = relative(outputPath, path);
    for (const [, reference] of html.matchAll(referencePattern)) {
      assert.equal(localTargetExists(reference), true, `${page} -> ${reference}`);
    }
  }
});

test("gives every exported image an alt attribute", () => {
  for (const path of htmlFiles) {
    const html = readFileSync(path, "utf8");
    const page = relative(outputPath, path);
    for (const imageTag of html.match(/<img\b[^>]*>/gi) ?? []) {
      assert.match(imageTag, /\balt="[^"]*"/i, `${page}: ${imageTag.slice(0, 120)}`);
    }
  }
});
