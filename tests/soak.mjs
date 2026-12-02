import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem("galaxy-graphics", "balanced");
    window.webglCanvases = new Set();
    const context = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...options) {
      const result = context.call(this, type, ...options);
      if (type === "webgl" && result) window.webglCanvases.add(this);
      return result;
    };
  });
  await page.goto(host.url + "#projects");
  const client = await page.context().newCDPSession(page);
  const system = await browser.newBrowserCDPSession();
  const device = (await system.send("SystemInfo.getInfo")).gpu.devices[0];
  const processTimes = async () =>
    (await system.send("SystemInfo.getProcessInfo")).processInfo
      .filter((p) => p.type === "GPU" || p.type === "renderer")
      .map((p) => ({ type: p.type, id: p.id, cpuSeconds: p.cpuTime }));
  const processesStart = await processTimes();
  const samples = [];
  const start = performance.now();
  let visits = 0,
    nextSample = 0;
  while (performance.now() - start < 122000 || visits < 58) {
    await page
      .locator(".planet-anchor")
      .nth(visits % 4)
      .click();
    await page.waitForSelector(".focus-art.gl");
    await page
      .locator("#object-window .moon-link")
      .nth(visits % 3)
      .click();
    await page.waitForSelector(".focus-art.gl");
    await page.waitForTimeout(750);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(750);
    visits++;
    if (performance.now() - start >= nextSample) {
      await client.send("HeapProfiler.collectGarbage");
      const heap = await client.send("Runtime.getHeapUsage");
      const nodes = await client.send("Memory.getDOMCounters");
      samples.push({
        seconds: Math.round((performance.now() - start) / 1000),
        visits,
        jsHeap: heap.usedSize,
        domNodes: nodes.nodes,
        listeners: nodes.jsEventListeners,
      });
      nextSample += 20000;
    }
  }
  const contexts = await page.evaluate(() => window.webglCanvases.size);
  assert.equal(contexts, 1);
  assert.deepEqual(errors, []);
  const report = {
    browser: browser.version(),
    viewport: "1440x900 DPR1",
    quality: "balanced",
    motion: "cinematic",
    durationSeconds: (performance.now() - start) / 1000,
    projectAndMoonVisits: visits,
    contexts,
    errors,
    device: device.deviceString,
    processesStart,
    processesEnd: await processTimes(),
    samples,
  };
  await writeFile(
    "docs/evidence/identity/soak.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(
    "Completed two-minute repeated project and moon exploration",
    visits,
    contexts,
  );
} finally {
  await browser.close();
  await host.close();
}
