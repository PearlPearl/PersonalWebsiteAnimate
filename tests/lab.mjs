/** Same production fixture, viewport and sampling protocol for either revision. */
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const baseline = process.env.BASELINE_DIST;
const host = await serveBuild(resolve(baseline || "dist"));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const report = {
  browser: b.version(),
  durationMs: 3500,
  deviceScaleFactor: 1,
  samples: [],
};
try {
  for (let trial = 1; trial <= 3; trial++) {
      if (process.env.LAB_TRIAL && Number(process.env.LAB_TRIAL) !== trial) continue;
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      const ctx = await b.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: width === 390,
        isMobile: width === 390,
      });
      await ctx.addInitScript(() => {
        window.vitals = { lcp: 0, cls: 0, longTasks: [] };
        for (const type of [
          "largest-contentful-paint",
          "layout-shift",
          "longtask",
        ]) {
          new PerformanceObserver((entries) => {
            for (const e of entries.getEntries()) {
              if (type === "largest-contentful-paint")
                window.vitals.lcp = e.startTime;
              if (type === "layout-shift" && !e.hadRecentInput)
                window.vitals.cls += e.value;
              if (type === "longtask") window.vitals.longTasks.push(e.duration);
            }
          }).observe({ type, buffered: true });
        }
      });
      const page = await ctx.newPage();
      const dev = await ctx.newCDPSession(page);
      await dev.send("Performance.enable");
      for (const cache of ["cold", "warm"]) {
        if (cache === "cold") await page.goto(host.url);
        else await page.reload();
        await page.waitForSelector("#portrait.ready");
        const cpu = async () =>
          (await dev.send("Performance.getMetrics")).metrics.find(
            (m) => m.name === "TaskDuration",
          ).value;
        const start = await cpu();
        const result = await page.evaluate(async (duration) => {
          const frames = [];
          let prev;
          const end = performance.now() + duration;
          await new Promise((resolve) =>
            requestAnimationFrame(function tick(t) {
              if (prev) frames.push(t - prev);
              prev = t;
              if (t < end) requestAnimationFrame(tick);
              else resolve();
            }),
          );
          frames.sort((a, b) => a - b);
          const requests = [
            ...performance.getEntriesByType("navigation"),
            ...performance.getEntriesByType("resource"),
          ];
          const sum = (key, items = requests) =>
            items.reduce((total, r) => total + r[key], 0);
          const js = requests.filter((r) => r.name.endsWith(".js"));
          const pct = (q) =>
            Number(frames[Math.floor(frames.length * q)].toFixed(2));
          return {
            ...window.vitals,
            quality: document.documentElement.dataset.quality,
            transfer: sum("transferSize"),
            encoded: sum("encodedBodySize"),
            raw: sum("decodedBodySize"),
            jsGzip: sum("encodedBodySize", js),
            jsRaw: sum("decodedBodySize", js),
            p50: pct(0.5),
            p95: pct(0.95),
            p99: pct(0.99),
            intervalsOver25: frames.filter((t) => t > 25).length,
            frames: frames.length,
            heap: performance.memory?.usedJSHeapSize,
          };
        }, report.durationMs);
        report.samples.push({
          trial,
          width,
          height,
          cache,
          mainThreadTaskMs: Math.round(((await cpu()) - start) * 1000),
          ...result,
        });
      }
      await ctx.close();
    }
  }
  const dest =
    "docs/evidence/identity/" + (baseline ? "baseline/" : "") + "lab.json";
  await writeFile(dest, JSON.stringify(report, null, 2) + "\n");
  console.log(dest);
} finally {
  await b.close();
  await host.close();
}
