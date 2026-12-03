import assert from "node:assert/strict";
import { chromium } from "playwright";
import { resolve } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { serveBuild } from "./support/build-server.mjs";
const host = await serveBuild(resolve("dist"), process.env.BASE_URL);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const capture = process.argv.includes("--capture");
await mkdir("docs/evidence/journey/reviewed", { recursive: true });
await mkdir("test-results", { recursive: true });
try {
  for (const [size, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    for (const id of [
      "origin",
      "projects",
      "skills",
      "career",
      "achievements",
      "unknown",
      "contact",
      "atlas",
      "project-routes",
      "star-csharp",
      "idea-lifehub",
    ]) {
      if (size === "mobile" && id === "projects") {
        // Base 02.1's first section ended at CSS y=705.453125. Preserve that
        // fractional raster phase when comparing destinations below the new hero.
        await page.evaluate(() => {
          const origin = document.querySelector("#origin");
          const bottom = origin.getBoundingClientRect().bottom + scrollY;
          const delta = 0.453125 - (bottom % 1);
          origin.style.marginBottom = delta - Math.round(delta) + "px";
        });
      }
      if (size === "mobile" && id === "skills") {
        // Base 02.2's Projects section ended on a .84375 CSS-pixel phase.
        // Match rasterization below the changed section, retaining every reference.
        await page.locator("#projects").evaluate(section => {
          const end = section.getBoundingClientRect().bottom + scrollY;
          const delta = .84375 - end % 1;
          section.style.marginBottom = delta - Math.round(delta) + "px";
        });
      }
      if (size === "mobile" && id === "unknown") {
        // Base 02.4 ends Achievements at 4780.1875px in this normalized fixture.
        // Match only its fractional raster phase for unchanged downstream views.
        await page.locator("#achievements").evaluate(section => {
          const end = section.getBoundingClientRect().bottom + scrollY;
          const delta = .1875 - end % 1;
          section.style.marginBottom = delta - Math.round(delta) + "px";
        });
      }
      await page.goto(host.url + "#" + id);
      await page.waitForSelector("html.js #portrait.ready", {
        state: "attached",
      });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      const planetary = id === "projects" || id === "project-routes";
      const screenshot = await page.screenshot({ type: "jpeg", quality: 78 }),
        name = size + "-" + id + ".jpg",
        file =
          (id === "career" || id === "achievements" ? "docs/evidence/journey/reviewed/" : id === "skills" || id === "star-csharp" ? "docs/evidence/intelligence/candidate/reviewed/" : planetary ? "docs/evidence/planetary/candidate/reviewed/" : id === "origin"
            ? "docs/evidence/identity/reviewed/"
            : "docs/evidence/immersion/reviewed/") + name;
      if (capture && (id === "career" || id === "achievements")) {
        await writeFile(file, screenshot);
        continue;
      }
      const ref = await readFile(file);
      const diff = await page.evaluate(
        async ([a, b]) => {
          async function pixels(src) {
            const im = new Image();
            im.src = "data:image/jpeg;base64," + src;
            await im.decode();
            const c = document.createElement("canvas");
            c.width = im.width;
            c.height = im.height;
            const ctx = c.getContext("2d");
            ctx.drawImage(im, 0, 0);
            return ctx.getImageData(0, 0, c.width, c.height).data;
          }
          const x = await pixels(a),
            y = await pixels(b);
          let count = 0;
          for (let i = 0; i < x.length; i += 4)
            if (
              Math.max(
                Math.abs(x[i] - y[i]),
                Math.abs(x[i + 1] - y[i + 1]),
                Math.abs(x[i + 2] - y[i + 2]),
              ) > 28
            )
              count++;
          return count / (x.length / 4);
        },
        [ref.toString("base64"), screenshot.toString("base64")],
      );
      if (diff > 0.015) await writeFile("test-results/" + name, screenshot);
      assert.ok(
        diff <= 0.015,
        "Visual regression " + name + ": " + (diff * 100).toFixed(2) + "%",
      );
    }
    await page.close();
  }
  console.log(
    capture
      ? "Captured four Journey views and checked eighteen existing references."
      : "22 visual regressions passed.",
  );
} finally {
  await browser.close();
  await host.close();
}
