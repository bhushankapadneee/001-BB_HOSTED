import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const htmlPath = new URL("../out/automation-solutions/index.html", import.meta.url);
const html = readFileSync(htmlPath, "utf8");

test("renders the Automation Solutions hero as an accessible looping background video", () => {
  const videoTag = html.match(/<video\b[^>]*>/i)?.[0] ?? "";

  assert.match(videoTag, /\bautoplay(?:="")?/i);
  assert.match(videoTag, /\bmuted(?:="")?/i);
  assert.match(videoTag, /\bloop(?:="")?/i);
  assert.match(videoTag, /\bplaysinline(?:="")?/i);
  assert.match(videoTag, /aria-hidden="true"/i);
  assert.match(videoTag, /poster="\/automation-sol\/industrial-automation-hero-poster\.webp"/i);
  assert.match(
    html,
    /<source\b[^>]*src="\/automation-sol\/industrial-automation-hero\.mp4"[^>]*type="video\/mp4"/i,
  );
});

test("renders the supplied automation artwork behind the project CTA", () => {
  assert.match(
    html,
    /<img\b[^>]*alt="Industrial automation robot arm visualization"[^>]*src="\/automation-sol\/process-automation-cta\.png"/i,
  );
});

test("publishes all Automation Solutions media from one host-safe folder", () => {
  assert.doesNotMatch(html, /\/images\/automation-solutions\//);
  assert.doesNotMatch(html, /src="\/automation\//);

  const outputRoot = new URL("../out/automation-sol/", import.meta.url);
  assert.equal(existsSync(new URL("../out/automation/", import.meta.url)), false, "legacy automation folder should not be exported");
  assert.equal(existsSync(new URL("../out/images/automation-solutions/", import.meta.url)), false, "legacy image folder should not be exported");

  for (const filename of [
    "industrial-automation-hero.mp4",
    "industrial-automation-hero-poster.webp",
    "process-automation-cta.png",
    "card-digital-twin.jpg",
    "card-production-arm.jpg",
    "card-workflow.jpg",
    "Conveyor.png",
  ]) {
    assert.equal(existsSync(new URL(filename, outputRoot)), true, `${filename} should be exported`);
  }
});
