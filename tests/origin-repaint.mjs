import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const results = [];
try {
  for (const dpr of [1.25, 2]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: dpr,
    });
    await page.goto(host.url);
    await page.waitForSelector("#portrait.ready");
    const report = await page.evaluate(async () => {
      const field = document.querySelector("#portrait");
      const canvas = field.querySelector("canvas"),
        ctx = canvas.getContext("2d");
      const pixels = () =>
        ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const start = pixels();
      const clears = [];
      const clear = ctx.clearRect.bind(ctx);
      ctx.clearRect = (x, y, w, h) => {
        clears.push([x, y, w, h]);
        clear(x, y, w, h);
      };
      const bounds = field.getBoundingClientRect();
      const move = (type, fx, fy) =>
        field.dispatchEvent(
          new PointerEvent(type, {
            pointerType: "mouse",
            clientX: bounds.x + fx * bounds.width,
            clientY: bounds.y + fy * bounds.height,
          }),
        );
      const frames = async (count) => {
        const target = clears.length + count;
        const until = performance.now() + 2000;
        while (clears.length < target && performance.now() < until)
          await new Promise(requestAnimationFrame);
        if (clears.length < target)
          throw Error("Timed out waiting for portrait draws");
      };
      move("pointermove", 0.38, 0.48);
      await frames(5);
      const current = pixels(),
        [cx, cy, cw, ch] = clears.at(-1);
      const scale = ctx.getTransform().a;
      let inside = 0,
        outside = 0;
      for (let i = 0; i < current.length; i += 4) {
        const x = (i / 4) % canvas.width,
          y = Math.floor(i / 4 / canvas.width);
        if ([0, 1, 2, 3].some((k) => current[i + k] !== start[i + k])) {
          if (
            x >= Math.round(cx * scale) &&
            x < Math.round((cx + cw) * scale) &&
            y >= Math.round(cy * scale) &&
            y < Math.round((cy + ch) * scale)
          )
            inside++;
          else outside++;
        }
      }
      move("pointermove", 0.69, 0.72);
      await frames(5);
      move("pointerleave", 0.69, 0.72);
      await new Promise((r) => setTimeout(r, 1800));
      const settled = pixels();
      let delta = 0;
      for (let i = 0; i < settled.length; i++)
        delta += Math.abs(settled[i] - start[i]);
      return {
        dpr: scale,
        firstClearedFraction:
          (cw * ch) / (field.clientWidth * field.clientHeight),
        changedInside: inside,
        changedOutside: outside,
        returnMean: delta / settled.length,
      };
    });
    assert.ok(report.changedInside > 100);
    assert.equal(report.changedOutside, 0);
    assert.ok(
      report.firstClearedFraction < 0.35 && report.returnMean < 0.45,
      JSON.stringify(report),
    );
    results.push(report);
    await page.close();
  }
  await writeFile(
    "docs/evidence/identity/repaint.json",
    JSON.stringify(results, null, 2) + "\n",
  );
} finally {
  await browser.close();
  await host.close();
}
