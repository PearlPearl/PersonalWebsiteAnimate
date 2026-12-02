import { chromium } from "playwright";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 100,
    downloadThroughput: 1_600_000 / 8,
    uploadThroughput: 750_000 / 8,
  });
  await page.addInitScript(() => {
    window.lcp = 0;
    window.shifts = 0;
    window.events = [];
    window.eventDetails = [];
    window.long = [];
    for (const type of [
      "largest-contentful-paint",
      "layout-shift",
      "event",
      "longtask",
    ])
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint") window.lcp = e.startTime;
          if (type === "layout-shift" && !e.hadRecentInput)
            window.shifts += e.value;
          if (type === "event" && e.interactionId) {
            window.events.push(e.duration);
            window.eventDetails.push({
              name: e.name,
              id: e.interactionId,
              target: e.target?.closest("a,button")?.getAttribute("href"),
              duration: e.duration,
              delay: e.processingStart - e.startTime,
              processing: e.processingEnd - e.processingStart,
            });
          }
          if (type === "longtask") window.long.push(e.duration);
        }
      }).observe({ type, buffered: true, durationThreshold: 16 });
  });
  await page.goto(host.url);
  await page.waitForSelector("#portrait.ready");
  await page.waitForLoadState("networkidle");
  const initial = await page.evaluate(() => ({
    lcp: window.lcp,
    cls: window.shifts,
    quality: document.documentElement.dataset.quality,
    requests: performance.getEntriesByType("resource").map((e) => ({
      file: new URL(e.name).pathname,
      encoded: e.encodedBodySize,
      raw: e.decodedBodySize,
    })),
  }));
  await page.locator(".map-toggle").tap();
  await page.locator('#atlas a[href="#projects"]').tap();
  await page.locator(".planet-anchor").nth(2).tap();
  await page.keyboard.press("Escape");
  await page.evaluate(() => {
    for (const id of ["career", "contact", "skills", "projects", "unknown"]) {
      document.querySelector('a[href="#' + id + '"]').click();
      scrollBy(0, 24);
    }
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForSelector("html[data-motion=static]");
  await page.waitForTimeout(1300);
  assert.equal(new URL(page.url()).hash, "#unknown");
  const reports = await page.evaluate(() => ({
    eventTimingsMs: window.events,
    eventDetails: window.eventDetails,
    longTasksMs: window.long,
  }));
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(host.url + "#event-layers");
  await page.waitForSelector("#object-window[open] #event-layers");
  await page.goBack();
  await page.waitForTimeout(100);
  assert.ok(!(await page.locator("#object-window").isVisible()));
  await writeFile(
    "docs/evidence/immersion/throttled.json",
    JSON.stringify(
      {
        browser: browser.version(),
        viewport: "390x844 DPR1",
        cpu: 4,
        network: "1.6 Mbps down / 100 ms latency",
        initial,
        ...reports,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "Passed throttled load, touch navigation, redirect, live reduced-motion, rotation and history checks.",
  );
} finally {
  await browser.close();
  await host.close();
}
