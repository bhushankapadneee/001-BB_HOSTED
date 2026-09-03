import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

const host = "127.0.0.1";
const port = "3011";
const origin = `http://${host}:${port}`;
const nextBin = "node_modules/next/dist/bin/next";
const server = spawn(process.execPath, [nextBin, "dev", "--hostname", host, "--port", port], {
  cwd: process.cwd(),
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  stdio: ["ignore", "pipe", "pipe"],
});

let output = "";
server.stdout.on("data", (chunk) => { output += chunk; });
server.stderr.on("data", (chunk) => { output += chunk; });

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function waitUntilReady() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) throw new Error(`Next.js exited before startup.\n${output}`);
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(1_500) });
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await delay(250);
  }
  throw new Error(`Next.js did not start within 15 seconds.\n${output}`);
}

try {
  await waitUntilReady();

  const routes = [
    "/",
    "/about/",
    "/automation-solutions/",
    "/careers/",
    "/contact/",
    "/edutech/",
    "/events/",
    "/privacy-policy/",
    "/roboarena/",
    "/store/",
  ];

  for (const route of routes) {
    const response = await fetch(`${origin}${route}`);
    assert.equal(response.status, 200, `${route} should return HTTP 200`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html/i, route);
    assert.ok((await response.text()).length > 1_000, `${route} should render meaningful HTML`);
  }

  const video = await fetch(`${origin}/automation-sol/industrial-automation-hero.mp4`, {
    headers: { Range: "bytes=0-1023" },
  });
  assert.ok([200, 206].includes(video.status), "hero video should be served");
  assert.match(video.headers.get("content-type") ?? "", /^video\/mp4/i);

  const artwork = await fetch(`${origin}/automation-sol/process-automation-cta.png`);
  assert.equal(artwork.status, 200, "CTA artwork should be served");
  assert.match(artwork.headers.get("content-type") ?? "", /^image\/png/i);

  console.log(`HTTP smoke test passed for ${routes.length} routes and 2 media assets.`);
} finally {
  if (server.exitCode === null) {
    server.kill("SIGTERM");
    await Promise.race([once(server, "exit"), delay(3_000)]);
  }
}
