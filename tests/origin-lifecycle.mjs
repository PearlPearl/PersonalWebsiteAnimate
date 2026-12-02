import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";
const baseline = process.env.BASELINE_DIST;
const host = await serveBuild(resolve(baseline || "dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const results = [];
try {
  for (const quality of ["eco", "balanced", "ultra"]) {
    const mobile = quality === "eco";
    const p = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      deviceScaleFactor: mobile ? 2 : 1,
    });
    await p.addInitScript((q) => {
      localStorage.setItem("galaxy-graphics", q);
      window.framesByLayer = { face: 0, sky: 0 };
      const clear = CanvasRenderingContext2D.prototype.clearRect;
      CanvasRenderingContext2D.prototype.clearRect = function (...args) {
        if (this.canvas.id === "sky") window.framesByLayer.sky++;
        if (this.canvas.parentElement?.id === "portrait")
          window.framesByLayer.face++;
        return clear.apply(this, args);
      };
    }, quality);
    await p.goto(host.url);
    await p.waitForSelector("#portrait.ready");
    await p.waitForTimeout(250);
    const sample = async (stage, action) => {
      await p.evaluate(() => {
        window.framesByLayer = { face: 0, sky: 0 };
      });
      const start = performance.now();
      await action();
      const ms = performance.now() - start;
      const counts = await p.evaluate(() => window.framesByLayer);
      results.push({ quality, stage, ms, counts });
      return counts;
    };
    for (let trial = 0; trial < 3; trial++) {
      const idle = await sample("idle", () => p.waitForTimeout(1200));
      assert.equal(idle.face, 0);
      assert.ok(idle.sky > 10);
      const active = await sample("keyboard", async () => {
        for (let i = 0; i < 6; i++) {
          await p
            .locator(i % 2 ? "[data-mode=repel]" : "[data-mode=attract]")
            .press("Enter");
          await p.waitForTimeout(420);
        }
      });
      assert.ok(active.face > 5);
      await p.waitForTimeout(1600);
      if (!baseline && trial === 0)
        await p.screenshot({
          path: "docs/evidence/identity/" + quality + "-settled.jpg",
          quality: 82,
        });
      await p.locator(".map-toggle").click();
      await p.locator('#atlas-window a[href="#career"]').click();
      await p.waitForTimeout(250);
      assert.equal((await sample("away", () => p.waitForTimeout(600))).face, 0);
      await p.goto(host.url + "#origin");
      await p.waitForSelector("#portrait.ready");
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.waitForSelector("html[data-motion=static]");
      await p.waitForTimeout(150);
      assert.equal(
        (await sample("static", () => p.waitForTimeout(600))).face,
        0,
      );
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await p.waitForSelector("html[data-motion=cinematic]");
      await p.waitForTimeout(250);
    }
    await p.close();
  }
  const failed = await browser.newPage();
  await failed.route("**/art/sculpture.webp", (r) => r.abort());
  await failed.goto(host.url);
  await failed.waitForLoadState("networkidle");
  assert.ok(await failed.locator("#portrait img").isVisible());
  assert.equal(await failed.locator("#portrait.ready").count(), 0);
  await writeFile(
    "docs/evidence/identity/" +
      (baseline ? "baseline/" : "") +
      "origin-draws.json",
    JSON.stringify(results, null, 2) + "\n",
  );
} finally {
  await browser.close();
  await host.close();
}
