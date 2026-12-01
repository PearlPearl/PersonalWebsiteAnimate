import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist")),
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--enable-unsafe-swiftshader"],
  });
try {
  for (const fault of [
    "texture-timeout",
    "corrupt-surface",
    "shader",
    "storage",
    "missing-sprite",
  ]) {
    const context = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();
    let surfaces = 0;
    await page.addInitScript(() => {
      try {
        localStorage.setItem("galaxy-graphics", "balanced");
      } catch {}
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (fault === "shader")
      await page.addInitScript(() => {
        const original = WebGLRenderingContext.prototype.shaderSource;
        WebGLRenderingContext.prototype.shaderSource = function (shader) {
          return original.call(this, shader, "broken shader");
        };
      });
    if (fault === "storage")
      await page.addInitScript(() => {
        for (const method of ["getItem", "setItem"])
          Storage.prototype[method] = () => {
            throw new DOMException("Test storage disabled", "SecurityError");
          };
      });
    if (fault === "texture-timeout" || fault === "corrupt-surface")
      await page.route("**/*-surface.webp", (route) => {
        surfaces++;
        if (fault === "corrupt-surface")
          return route.fulfill({
            contentType: "image/webp",
            body: "invalid image",
          });
        // Hold this request beyond the renderer's seven-second limit. The page closes after the assertion.
      });
    if (fault === "missing-sprite")
      await page.route("**/planets/routes.webp", (r) => r.abort());
    await page.goto(host.url + "#project-routes", {
      waitUntil: "domcontentloaded",
    });
    await page.waitForSelector("#object-window #project-routes");
    if (fault === "storage") {
      await page.keyboard.press("Escape");
      await page.locator("#settings-open").click();
      await page.selectOption("[data-preference=motion]", "calm");
      await page.waitForSelector("html[data-motion=calm]");
    } else if (fault === "missing-sprite") {
      await page.waitForSelector(".focus-art.missing-texture");
    } else {
      if (fault === "texture-timeout") await page.waitForTimeout(7350);
      else await page.waitForTimeout(450);
      assert.ok(await page.locator(".focus-art img").isVisible());
      assert.equal(await page.locator(".focus-art.gl").count(), 0);
      await page.keyboard.press("Escape");
      await page.locator(".planet-anchor").first().click();
      if (fault !== "shader") {
        await page.waitForTimeout(150);
        assert.equal(surfaces, 1);
      }
    }
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("dialog[open]").count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
    console.log("Passed " + fault);
  }
} finally {
  await browser.close();
  await host.close();
}
