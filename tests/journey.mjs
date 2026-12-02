import assert from "node:assert/strict";
import { resolve } from "node:path";
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist"), process.env.BASE_URL);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
const failures = [],
  evidence = "docs/evidence/immersion/",
  audit = [];
async function snap(page, name) {
  await page.screenshot({ path: evidence + name + ".jpg", quality: 78 });
}
async function scan(page, name) {
  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  audit.push({
    name,
    violations: report.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  });
}
try {
  for (const [size, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      hasTouch: size === "mobile",
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => failures.push(e.message));
    await page.goto(host.url);
    await page.waitForSelector("#portrait.ready");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".map-toggle").click();
    await page.waitForSelector("#atlas-window[open]");
    await snap(page, "map-" + size);
    await scan(page, "map-" + size);
    await page.locator('#atlas-window a[href="#projects"]').click();
    await page.waitForURL("**/#projects");
    await page.locator(".planet-anchor").first().click();
    await page.waitForSelector("#object-window[open] .record");
    await page.waitForTimeout(350);
    await snap(page, "focus-" + size);
    await scan(page, "focus-" + size);
    await page.locator("#object-window .moon-link").first().click();
    assert.match(page.url(), /#moon-routes-angular$/);
    await page.goBack();
    await page.waitForSelector("#object-window #project-routes");
    await page.goForward();
    await page.waitForSelector("#object-window #moon-routes-angular");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("dialog[open]").count(), 0);
    await page.locator(".planet-anchor").nth(1).click();
    await page.locator("#object-window .note-link").click();
    await page.waitForSelector("#object-window #note-layers");
    await page.locator("#object-window .return").click();
    await page.getByRole("link", { name: "Next project" }).click();
    assert.match(page.url(), /project-flight$/);
    await page.keyboard.press("Escape");
    await page.locator(".map-toggle").click();
    await page.locator('#atlas-window a[href="#skills"]').click();
    await page.locator(".star-chart a").first().click();
    await page.waitForSelector("#object-window #star-csharp");
    await page.keyboard.press("Escape");
    await page.locator(".events a").first().click();
    await page.waitForSelector("#object-window #event-layers");
    await page.keyboard.press("Escape");
    await page.locator(".idea-orbit").click();
    await page.waitForSelector("#object-window #idea-lifehub");
    await page.keyboard.press("Escape");
    await page.locator("#settings-open").click();
    await page.selectOption("[data-preference=motion]", "calm");
    await page.selectOption("[data-preference=graphics]", "eco");
    await page.keyboard.press("Escape");
    await page.reload();
    await page.waitForSelector("html[data-motion=calm][data-quality=eco]");
    await page.goto(host.url + "#project-signal");
    await page.waitForSelector("#object-window #project-signal");
    await page.setViewportSize({
      width: width === 390 ? 844 : 1024,
      height: 600,
    });
    await page.keyboard.press("Escape");
    await page.goto(host.url + "#missing");
    await page.waitForURL("**/#origin");
    await page.locator(".map-toggle").focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    assert.ok(
      await page
        .locator(".map-toggle")
        .evaluate((el) => el === document.activeElement),
    );
    await scan(page, "origin-" + size);
    for (const w of [320, 360, 390, 412, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width: w, height: 900 });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow " + w,
      );
    }
    await page.close();
  }
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  await nojs.goto(host.url + "#project-routes");
  assert.ok(await nojs.locator("#project-routes").isVisible());
  await nojs.locator("#project-routes .moon-link").first().click();
  assert.ok(await nojs.locator("#moon-routes-angular").isVisible());
  await nojs.close();
  const fail = await browser.newPage({ reducedMotion: "reduce" });
  await fail.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (id, ...args) {
      if (id.includes("webgl")) return null;
      return orig.call(this, id, ...args);
    };
  });
  await fail.goto(host.url + "#project-routes");
  await fail.waitForSelector(".focus-copy h3");
  assert.ok(await fail.locator(".focus-art img").isVisible());
  await fail.close();
  await writeFile(
    evidence + "accessibility.json",
    JSON.stringify(audit, null, 2) + "\n",
  );
  assert.deepEqual(failures, []);
  assert.equal(
    audit.flatMap((a) => a.violations).length,
    0,
    JSON.stringify(audit.filter((a) => a.violations.length)),
  );
  console.log(
    "Passed desktop/mobile navigation, object selection, history, focus, preference persistence, responsive bounds, fallbacks and automated accessibility checks.",
  );
} finally {
  await browser.close();
  await host.close();
}
