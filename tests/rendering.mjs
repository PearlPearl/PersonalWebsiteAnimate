import { chromium } from "playwright";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { writeFile } from "node:fs/promises";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist"), process.env.BASE_URL);
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
const result = { browser: b.version(), runs: [] };
try {
  for (const [kind, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const page = await b.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await page.addInitScript(() => {
      localStorage.setItem("galaxy-graphics", "balanced");
      localStorage.setItem("galaxy-motion", "cinematic");
    });
    await page.goto(host.url + "#projects");
    await page.waitForSelector(".spinning");
    await page.waitForTimeout(550);
    const frame = () => page.locator("#sky").evaluate((el) => el.toDataURL());
    const sky = await frame();
    await page.waitForTimeout(350);
    assert.notEqual(await frame(), sky);
    await page.screenshot({
      path: "docs/evidence/immersion/motion-" + kind + ".jpg",
      quality: 78,
    });
    await page.locator(".planet-anchor").first().click();
    await page.waitForSelector(".focus-art.gl");
    await page.locator("#object-window .moon-link").first().click();
    await page.waitForSelector(".focus-art.gl");
    await page.screenshot({
      path: "docs/evidence/immersion/moon-" + kind + ".jpg",
      quality: 78,
    });
    const heap = () => page.evaluate(() => performance.memory?.usedJSHeapSize);
    const before = await heap();
    await page.locator(".focus-art canvas").evaluate((c) => {
      const gl = c.getContext("webgl");
      window.testLoss = gl.getExtension("WEBGL_lose_context");
      window.testLoss.loseContext();
    });
    await page.waitForSelector(".focus-art:not(.gl)");
    await page.waitForTimeout(100);
    await page.evaluate(() => window.testLoss.restoreContext());
    await page.waitForSelector(".focus-art.gl");
    await page.keyboard.press("Escape");
    for (let i = 0; i < 10; i++) {
      await page
        .locator(".planet-anchor")
        .nth(i % 4)
        .click();
      await page.waitForSelector(".focus-art.gl");
      await page.keyboard.press("Escape");
    }
    const after = await heap();
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get: () => true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    const held = await frame();
    await page.waitForTimeout(230);
    assert.equal(await frame(), held);
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(250);
    assert.notEqual(await frame(), held);
    await page.locator("#settings-open").click();
    await page.selectOption("[data-preference=motion]", "static");
    await page.keyboard.press("Escape");
    const still = await frame();
    await page.waitForTimeout(230);
    assert.equal(await frame(), still);
    result.runs.push({
      kind,
      width,
      height,
      focusedVisits: 10,
      heapBefore: before,
      heapAfter: after,
      contextLossRestored: true,
      syntheticVisibilityPause: true,
    });
    await page.close();
  }
  const errorPage = await b.newPage({ reducedMotion: "reduce" });
  await errorPage.route("**/*-surface.webp", (r) => r.abort());
  await errorPage.route("**/planet.*.js", (r) => r.abort());
  await errorPage.goto(host.url + "#project-flight");
  await errorPage.waitForSelector(".focus-copy h3");
  await errorPage.keyboard.press("Escape");
  assert.equal(await errorPage.locator("dialog[open]").count(), 0);
  await writeFile(
    "docs/evidence/immersion/rendering.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  console.log(result);
} finally {
  await b.close();
  await host.close();
}
