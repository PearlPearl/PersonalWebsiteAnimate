import { chromium } from "playwright";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist")),
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: width > 400 ? 900 : 844 },
    });
    await page.goto(host.url);
    const drone = page.locator("#guide-drone");
    assert.ok(await drone.isHidden());
    await page.locator("#settings-open").click();
    await page.check("#drone");
    await page.keyboard.press("Escape");
    assert.ok(await drone.isVisible());
    const hit = await drone.evaluate((d) => {
      const a = d.getBoundingClientRect(),
        b = document.querySelector(".brand").getBoundingClientRect(),
        c = document.querySelector("#portrait").getBoundingClientRect(),
        u = document.querySelector(".utilities").getBoundingClientRect();
      const separate = (r) =>
        a.right <= r.left ||
        r.right <= a.left ||
        a.bottom <= r.top ||
        r.bottom <= a.top;
      return (
        a.width >= 44 &&
        a.height >= 44 &&
        separate(b) &&
        separate(c) &&
        separate(u)
      );
    });
    assert.ok(hit);
    await drone.click();
    await page.waitForURL("**/#projects");
    assert.equal(await drone.getAttribute("href"), "#skills");
    await page.reload();
    await drone.waitFor();
    await page.locator(".planet-anchor").first().click();
    assert.equal(await drone.getAttribute("data-behavior"), "observing");
    await page.keyboard.press("Escape");
    await page.locator("#settings-open").click();
    await page.selectOption("[data-preference=motion]", "static");
    await page.keyboard.press("Escape");
    assert.equal(await drone.getAttribute("data-behavior"), "resting");
    if (width !== 320)
      await page.screenshot({
        path: "docs/evidence/immersion/drone-" + width + ".png",
      });
    await page.locator("#settings-open").click();
    await page.uncheck("#drone");
    await page.keyboard.press("Escape");
    await page.reload();
    assert.ok(await drone.isHidden());
    await page.close();
  }
  console.log(
    "Verified drone activation, guidance, object observation, static rest, persistence, safe bounds and disable at three viewport sizes.",
  );
} finally {
  await browser.close();
  await host.close();
}
