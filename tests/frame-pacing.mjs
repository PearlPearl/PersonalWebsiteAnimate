import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const baseline = process.env.BASELINE_DIST;
const host = await serveBuild(resolve(baseline || "dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const runs = [];
  for (const [profile, width, height] of [
    ["eco", 390, 844],
    ["balanced", 1440, 900],
    ["ultra", 1440, 900],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await page.addInitScript((profile) => {
      localStorage.setItem("galaxy-graphics", profile);
      localStorage.setItem("galaxy-motion", "cinematic");
      window.paintTimes = [];
      const clear = CanvasRenderingContext2D.prototype.clearRect;
      CanvasRenderingContext2D.prototype.clearRect = function (...args) {
        if (this.canvas.id === "sky") window.paintTimes.push(performance.now());
        return clear.apply(this, args);
      };
    }, profile);
    await page.goto(host.url);
    await page.waitForSelector("#portrait.ready");
    await page.waitForTimeout(900);
    for (let trial = 1; trial <= 3; trial++) {
      if (process.env.LAB_TRIAL && Number(process.env.LAB_TRIAL) !== trial) continue;
      await page.mouse.move(16 + trial, 20);
      await page.evaluate(() => {
        window.paintTimes = [];
      });
      await page.waitForTimeout(3300);
      const result = await page.evaluate(() => {
        const times = window.paintTimes;
        const steps = times
          .slice(1)
          .map((t, i) => t - times[i])
          .sort((a, b) => a - b);
        const pct = (q) =>
          Math.round(steps[Math.floor(steps.length * q)] * 10) / 10;
        return {
          draws: times.length,
          fps:
            Math.round((steps.length * 10000) / (times.at(-1) - times[0])) / 10,
          p50: pct(0.5),
          p95: pct(0.95),
          p99: pct(0.99),
          over25: steps.filter((t) => t > 25).length,
          over48: steps.filter((t) => t > 48).length,
        };
      });
      runs.push({ profile, width, height, trial, ...result });
    }
    await page.close();
  }
  const path =
    "docs/evidence/identity/" +
    (baseline ? "baseline/" : "") +
    "frame-pacing.json";
  await writeFile(
    path,
    JSON.stringify(
      { browser: browser.version(), dpr: 1, sampleMs: 3300, runs },
      null,
      2,
    ) + "\n",
  );
  console.log(path);
} finally {
  await browser.close();
  await host.close();
}
