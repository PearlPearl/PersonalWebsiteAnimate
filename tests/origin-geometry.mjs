import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const report = [];
try {
  for (const [width, height, dpr] of [
    [390, 844, 2],
    [1440, 900, 1],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: dpr,
      reducedMotion: "reduce",
    });
    // Observe the renderer at its public Canvas boundary. Preserve the glyph's
    // first two arguments (its source anchor) regardless of its shape.
    await page.addInitScript(() => {
      window.restAnchors = [];
      const proto = CanvasRenderingContext2D.prototype;
      for (const name of ["fillRect", "arc"]) {
        const original = proto[name];
        proto[name] = function (x, y, ...rest) {
          if (
            this.canvas.parentElement?.id === "portrait" &&
            !document.querySelector("#portrait.ready")
          )
            window.restAnchors.push([x, y]);
          return original.call(this, x, y, ...rest);
        };
      }
    });
    async function geometry() {
      await page.goto(host.url);
      await page.waitForSelector("#portrait.ready");
      return page.evaluate(async () => {
        const portrait = document.querySelector("#portrait");
        const image = new Image();
        image.src = "/art/sculpture.webp";
        await image.decode();
        const width = portrait.clientWidth,
          height = portrait.clientHeight;
        const scale = Math.min(width / image.width, height / image.height);
        const c = document.createElement("canvas");
        c.width = Math.round(image.width * scale);
        c.height = Math.round(image.height * scale);
        const ctx = c.getContext("2d");
        ctx.drawImage(image, 0, 0, c.width, c.height);
        const pixels = ctx.getImageData(0, 0, c.width, c.height).data;
        const eligible = new Set();
        const step = c.width > 360 ? 2.1 : 1.8;
        for (let y = 0; y < c.height; y += step)
          for (let x = 0; x < c.width; x += step) {
            if (
              pixels[4 * (Math.floor(y) * c.width + Math.floor(x)) + 1] / 255 >=
              0.075
            )
              eligible.add(
                [x + (width - c.width) / 2, y + (height - c.height) / 2].join(
                  ",",
                ),
              );
          }
        const points = window.restAnchors.map((p) => p.join(","));
        const bytes = new TextEncoder().encode(points.join("|"));
        const signature = Array.from(
          new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
          (n) => n.toString(16).padStart(2, "0"),
        ).join("");
        return {
          eligible: eligible.size,
          drawn: points.length,
          unique: new Set(points).size,
          outside: points.filter((p) => !eligible.has(p)).length,
          signature,
        };
      });
    }
    const initial = await geometry();
    assert.equal(initial.outside, 0);
    assert.equal(initial.drawn, initial.unique);
    assert.ok(
      initial.drawn > 0.8 * initial.eligible &&
        initial.drawn <= initial.eligible,
    );
    await page.goto("about:blank");
    assert.deepEqual(await geometry(), initial);
    report.push({ width, height, dpr, ...initial });
    await page.close();
  }
  await writeFile(
    "docs/evidence/identity/anchors.json",
    JSON.stringify(report, null, 2) + "\n",
  );
} finally {
  await browser.close();
  await host.close();
}
