// Hold a real WebP after its dimensions are known but before the browser has
// received all its pixels. A resize must leave the original first frame visible.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const started = Promise.withResolvers(),
  finished = Promise.withResolvers();
const host = await serveBuild(
  resolve("dist"),
  undefined,
  async (response, path, bytes) => {
    if (path === "/art/sculpture.webp") {
      response.write(bytes.subarray(0, 4096));
      started.resolve();
      await finished.promise;
      response.end(bytes.subarray(4096));
    } else response.end(bytes);
  },
);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto(host.url, { waitUntil: "domcontentloaded" });
  await started.promise;
  await page.waitForFunction(
    () => document.querySelector(".still").naturalWidth > 0,
  );
  await page.setViewportSize({ width: 412, height: 880 });
  await page.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() => requestAnimationFrame(done)),
      ),
  );
  assert.ok(await page.locator("#portrait .still").isVisible());
  assert.equal(await page.locator("#portrait.ready").count(), 0);
  finished.resolve();
  await page.waitForSelector("#portrait.ready");
  const lit = await page.locator("#portrait canvas").evaluate((canvas) => {
    const rgba = canvas
      .getContext("2d")
      .getImageData(0, 0, canvas.width, canvas.height).data;
    let count = 0;
    for (let i = 1; i < rgba.length; i += 4)
      if (rgba[i] > 50 && rgba[i + 2] > 20) count++;
    return count;
  });
  assert.ok(
    lit > 5000,
    "Decoded canvas must contain the recognizable point field",
  );
  console.log(
    "The original still remained visible across a partial image and resize. The decoded canvas lit",
    lit,
    "pixels.",
  );
} finally {
  finished.resolve();
  await browser.close();
  await host.close();
}
