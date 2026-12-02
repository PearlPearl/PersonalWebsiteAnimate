import assert from "node:assert/strict";
import { access, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
const evidence = "docs/evidence/identity";
const report = {
  browser: browser.version(),
  layouts: [],
  composite: {},
  links: 0,
};
const core = (page) =>
  page.locator("#portrait canvas").evaluate((c) => c.toDataURL());
try {
  for (const [width, height] of [
    [320, 680],
    [360, 740],
    [390, 844],
    [412, 915],
    [430, 932],
    [768, 1024],
    [844, 390],
    [980, 1920],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
      hasTouch: width <= 980,
      isMobile: width <= 980,
      deviceScaleFactor: 1,
    });
    await page.goto(host.url);
    await page.waitForSelector("#portrait.ready");
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => {
      const face = document.querySelector("#portrait").getBoundingClientRect();
      const intro = document
        .querySelector(".hero-copy")
        .getBoundingClientRect();
      const small = [
        ...document.querySelectorAll("a,summary,button,select,input"),
      ]
        .filter((el) => el.checkVisibility() && el.getClientRects().length)
        .filter((el) => {
          const b = el.getBoundingClientRect();
          return b.width < 43.99 || b.height < 43.99;
        })
        .map((el) => el.textContent.trim() || el.getAttribute("aria-label"));
      return {
        width: innerWidth,
        height: innerHeight,
        documentWidth: document.documentElement.scrollWidth,
        textBelowFace: intro.top >= face.bottom - 1,
        small,
      };
    });
    report.layouts.push(layout);
    assert.equal(layout.width, width);
    assert.equal(layout.documentWidth, width);
    assert.deepEqual(layout.small, [], "Small target at " + width);
    if (width <= 640 || width === 980) assert.ok(layout.textBelowFace);
    if (width === 844) {
      await page.screenshot({
        path: evidence + "/short-landscape.jpg",
        quality: 84,
      });
    }
    if (width === 390 || width === 1440) {
      const kind = width === 390 ? "mobile" : "desktop";
      const settled = await core(page);
      await page.screenshot({
        path: evidence + "/" + kind + "-full.jpg",
        type: "jpeg",
        fullPage: true,
        quality: 72,
      });
      await page.locator("#settings-open").click();
      await page.screenshot({
        path: evidence + "/" + kind + "-settings.jpg",
        quality: 82,
      });
      for (const quality of ["ultra", "balanced", "eco"]) {
        await page.selectOption("[data-preference=graphics]", quality);
        assert.equal(
          await core(page),
          settled,
          quality + " must preserve the core",
        );
      }
      await page.keyboard.press("Escape");
      // Compare two actual composites. The transparent edges must contribute no light.
      const box = await page.locator(".dust-lane").boundingBox();
      const lit = await page.screenshot();
      await page
        .locator(".origin-atmosphere")
        .evaluate((el) => (el.style.visibility = "hidden"));
      const unlit = await page.screenshot();
      const diff = await page.evaluate(
        async ([a, b, box]) => {
          async function read(data) {
            const img = new Image();
            img.src = "data:image/png;base64," + data;
            await img.decode();
            const c = document.createElement("canvas");
            c.width = img.width;
            c.height = img.height;
            const ctx = c.getContext("2d");
            ctx.drawImage(img, 0, 0);
            return ctx.getImageData(0, 0, c.width, c.height);
          }
          const first = await read(a),
            other = await read(b);
          let area = 0,
            border = 0;
          for (let i = 0; i < first.data.length; i += 4) {
            const delta = Math.max(
              ...[0, 1, 2].map((n) =>
                Math.abs(first.data[i + n] - other.data[i + n]),
              ),
            );
            if (delta < 6) continue;
            const x = (i / 4) % first.width,
              y = Math.floor(i / 4 / first.width);
            if (
              x < box.x + 2 ||
              x > box.x + box.width - 2 ||
              y < box.y + 2 ||
              y > box.y + box.height - 2
            )
              border++;
            area++;
          }
          return { changedPixels: area, changedAtOrBeyondEdge: border };
        },
        [lit.toString("base64"), unlit.toString("base64"), box],
      );
      report.composite[kind] = diff;
      assert.ok(diff.changedPixels > 100);
      assert.equal(diff.changedAtOrBeyondEdge, 0);
      await page
        .locator(".origin-atmosphere")
        .evaluate((el) => (el.style.visibility = ""));
      const note = page.locator(".asteroid-belt a").first();
      await note.focus();
      await page.keyboard.press("Space");
      await page.waitForSelector("#object-window[open] [data-record=asteroid]");
      await page.keyboard.press("Escape");
      assert.ok(await note.evaluate((el) => el === document.activeElement));
      assert.equal(new URL(page.url()).hash, "#unknown");
      await page.goto(host.url + "#projects");
      await page.locator(".project-index summary").click();
      await page.locator(".project-index li a").nth(2).click();
      await page.waitForSelector("#object-window[open] #project-flight");
      await page.keyboard.press("Escape");
      if (width === 390) {
        await page.goto(host.url + "#origin");
        await page.waitForSelector("#portrait.ready");
        const cdp = await page.context().newCDPSession(page);
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchStart",
          touchPoints: [{ x: 180, y: 280 }],
        });
        for (let y = 260; y >= 100; y -= 20) {
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [{ x: 180, y }],
          });
        }
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
        await page.waitForFunction(() => scrollY > 30);
        await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 2 });
        assert.ok(await page.evaluate(() => visualViewport.scale >= 1.99));
      }
    }
    await page.close();
  }
  const resizing = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  await resizing.route("**/galaxy/origin-dust.webp", (route) => route.abort());
  await resizing.goto(host.url);
  await resizing.waitForSelector("#portrait.ready");
  for (const [width, height] of [
    [390, 700],
    [844, 390],
    [390, 844],
  ]) {
    await resizing.setViewportSize({ width, height });
    await resizing.waitForFunction(() => {
      const el = document.querySelector("#portrait");
      return (
        el.querySelector("canvas").width ===
        Math.round(el.clientWidth * Math.min(2, devicePixelRatio))
      );
    });
  }
  await resizing.addStyleTag({ content: "html {font-size:200%}" });
  const enlarged = await resizing.evaluate(() => {
    const hero = document.querySelector("#origin").getBoundingClientRect();
    return [
      ...document.querySelectorAll("#origin .actions a, #origin [data-mode]"),
    ].every((el) => {
      const rect = el.getBoundingClientRect();
      return (
        rect.left >= hero.left &&
        rect.right <= hero.right + 1 &&
        rect.bottom <= hero.bottom + 1
      );
    });
  });
  assert.ok(
    enlarged,
    "Origin controls extend outside the hero at 200% text size",
  );
  await resizing.close();
  const nojs = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await nojs.goto(host.url);
  await nojs.screenshot({ path: evidence + "/mobile-no-js.jpg", quality: 85 });
  const refs = await nojs.evaluate(() => ({
    ids: [...document.querySelectorAll("[id]")].map((el) => el.id),
    urls: [
      ...document.querySelectorAll("a[href],img[src],link[href],script[src]"),
    ].map((n) => n.getAttribute("href") ?? n.getAttribute("src")),
  }));
  assert.equal(new Set(refs.ids).size, refs.ids.length);
  for (const path of refs.urls.filter(Boolean)) {
    if (path.startsWith("#")) assert.ok(refs.ids.includes(path.slice(1)), path);
    else if (path.startsWith("/")) await access(resolve("dist", "." + path));
    else assert.equal(path, "https://github.com/PearlPearl");
    report.links++;
  }
  await nojs.locator(".project-index summary").click();
  await nojs.locator(".project-index li a").first().click();
  assert.ok(await nojs.locator("#project-routes").isVisible());
  await writeFile(
    evidence + "/immersion-checks.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(
    "Passed compositing, quality isolation, viewport, target, link, zoom, touch scrolling, focus and HTML fallback checks.",
  );
} finally {
  await browser.close();
  await host.close();
}
