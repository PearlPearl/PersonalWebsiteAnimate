/**
 * Compare the transparent portrait canvas independently of the environment behind it.
 * With no --capture flag, this only reads the immutable Base 01 reference artifacts.
 * See docs/BASELINE.md for the reference capture command.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { serveBuild } from "./support/build-server.mjs";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || "playwright");
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const capture = process.argv.includes("--capture");
const evidence = join(repo, "docs/evidence");
const identity = process.argv.includes("--identity");
const reportName = identity
  ? "identity/controlled"
  : capture
    ? "base01"
    : "identity/baseline/legacy";
const dist = resolve(process.env.DIST_DIR || join(repo, "dist"));
if (capture) {
  assert.ok(
    !process.env.BASE_URL,
    "Capture the Base 01 reference from its local build only",
  );
  const baselineHtml = await readFile(join(dist, "index.html"));
  assert.equal(
    hash(baselineHtml),
    "95876c911f156179d88b56cec7486771902c4ccfa63687c865742fc91c9a7260",
    "Refusing to overwrite references with an unrecognized build. Compare without --capture.",
  );
}
const originalArt = {
  "sculpture.webp":
    "3a1cac675451ea99f3ef6471b788aa821d523b8ab80da357f0032cb601ce9406",
  "portrait-still.webp":
    "dc01e382cecb1238fb5bdd3e338137ab89f03f19a3913c7a27a5ed6537308fe7",
};
for (const [file, expected] of Object.entries(originalArt)) {
  assert.equal(hash(await readFile(join(dist, "art", file))), expected, file);
}
const server = await serveBuild(dist, process.env.BASE_URL);
const url = server.url;
const browser = await chromium.launch({
  ...(process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : {}),
  args: ["--disable-dev-shm-usage"],
});
const sizes = [
  {
    name: "desktop",
    width: 1440,
    height: 900,
    isMobile: false,
    hasTouch: false,
  },
  { name: "mobile", width: 390, height: 844, isMobile: true, hasTouch: true },
];
const report = {
  chromium: browser.version(),
  deviceScaleFactor: 1,
  durationMs: 3500,
  samples: {},
};
function hash(data) {
  return createHash("sha256").update(data).digest("hex");
}
function png(data) {
  return Buffer.from(data.split(",")[1], "base64");
}
async function getCanvas(page) {
  return png(
    await page
      .locator("#portrait canvas")
      .evaluate((c) => c.toDataURL("image/png")),
  );
}
async function metrics(page) {
  return page.evaluate(async (duration) => {
    const frames = [];
    const start = performance.now();
    await new Promise((resolve) => {
      let prev = start;
      function frame(now) {
        frames.push(now - prev);
        prev = now;
        if (now - start < duration) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
    frames.shift();
    frames.sort((a, b) => a - b);
    const requests = [
      ...performance.getEntriesByType("navigation"),
      ...performance.getEntriesByType("resource"),
    ];
    const sum = (list, key) => list.reduce((s, x) => s + x[key], 0);
    const scripts = requests.filter((x) =>
      x.name.split("?")[0].endsWith(".js"),
    );
    return {
      requests: requests.length,
      transfer: sum(requests, "transferSize"),
      encoded: sum(requests, "encodedBodySize"),
      decoded: sum(requests, "decodedBodySize"),
      jsTransfer: sum(scripts, "transferSize"),
      jsEncoded: sum(scripts, "encodedBodySize"),
      jsDecoded: sum(scripts, "decodedBodySize"),
      cacheHits: requests.filter(
        (r) => r.transferSize === 0 && r.decodedBodySize > 0,
      ).length,
      frames: frames.length,
      p50: frames[Math.floor(frames.length * 0.5)],
      p95: frames[Math.floor(frames.length * 0.95)],
      p99: frames[Math.floor(frames.length * 0.99)],
      intervalsOver25: frames.filter((x) => x > 25).length,
      usedJSHeap: performance.memory?.usedJSHeapSize ?? null,
      ...window.__baselineMetrics,
    };
  }, report.durationMs);
}
async function captureScreenshot(page, name) {
  await page.screenshot({
    path: join(evidence, name + ".jpg"),
    type: "jpeg",
    quality: 82,
    animations: "disabled",
  });
}
try {
  await mkdir(evidence, { recursive: true });
  for (const { name, width, height, ...device } of sizes) {
    const opts = {
      viewport: { width, height },
      deviceScaleFactor: 1,
      ...device,
    };
    const context = await browser.newContext(opts);
    await context.addInitScript(() => {
      const m = (window.__baselineMetrics = {
        lcp: 0,
        cls: 0,
        longTasks: 0,
        longestTask: 0,
      });
      for (const t of [
        "largest-contentful-paint",
        "layout-shift",
        "longtask",
      ]) {
        if (!PerformanceObserver.supportedEntryTypes.includes(t)) continue;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) {
            if (t === "largest-contentful-paint") m.lcp = e.startTime;
            if (t === "layout-shift" && !e.hadRecentInput) m.cls += e.value;
            if (t === "longtask") {
              m.longTasks++;
              m.longestTask = Math.max(m.longestTask, e.duration);
            }
          }
        }).observe({ type: t, buffered: true });
      }
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(url);
    await page.locator("#portrait.ready").waitFor();
    const cold = await metrics(page);
    await page.reload();
    await page.locator("#portrait.ready").waitFor();
    const warm = await metrics(page);
    if (!capture) {
      assert.ok(
        cold.transfer < 1_000_000,
        "Cold initial transfer exceeds 1 MB",
      );
      assert.ok(
        cold.jsEncoded < 200_000,
        "Initial compressed JavaScript exceeds 200 KB",
      );
    }
    const old = JSON.parse(
      await readFile(
        join(evidence, "immersion/baseline/galaxy-portrait-report.json"),
      ),
    );
    const oldBox = old.samples[name].portrait.bounds;
    const sizeRule = `#origin #portrait {width:${oldBox.width}px!important;height:${oldBox.height}px!important;}`;
    if (identity) {
      await page.addStyleTag({ content: sizeRule });
      await page.waitForFunction(
        ([w, h]) => {
          const canvas = document.querySelector("#portrait canvas");
          return (
            canvas.width === Math.round(w) && canvas.height === Math.round(h)
          );
        },
        [oldBox.width, oldBox.height],
      );
    }
    const canvas = page.locator("#portrait canvas");
    const bounds = await canvas.boundingBox();
    const rest = await getCanvas(page);
    const referenceFile = join(evidence, "base01-" + name + "-portrait.png");
    if (capture) await writeFile(referenceFile, rest);
    // PNG serialization is deterministic in the documented pinned browser. Compare decoded
    // RGBA arrays for cross-version encoder changes and ignore background compositing.
    async function compare(a, b) {
      return page.evaluate(
        async ([a, b]) => {
          const read = async (data) => {
            const im = new Image();
            im.src = "data:image/png;base64," + data;
            await im.decode();
            const c = document.createElement("canvas");
            c.width = im.width;
            c.height = im.height;
            const ctx = c.getContext("2d");
            ctx.drawImage(im, 0, 0);
            return {
              w: c.width,
              h: c.height,
              data: ctx.getImageData(0, 0, c.width, c.height).data,
            };
          };
          const first = await read(a),
            second = await read(b);
          if (first.w !== second.w || first.h !== second.h)
            return {
              mismatch: "dimensions",
              reference: [first.w, first.h],
              actual: [second.w, second.h],
            };
          // Correlate spatially averaged green radiance in separate original-source regions.
          const correlations = [];
          const scale = Math.min(first.w / 600, first.h / 750);
          const left = (first.w - 600 * scale) / 2,
            top = (first.h - 750 * scale) / 2;
          for (const [x1, y1, x2, y2] of [
            [82, 270, 455, 405],
            [218, 345, 319, 470],
            [162, 450, 380, 552],
            [130, 530, 412, 685],
          ]) {
            const a = [],
              b = [];
            for (
              let y = Math.ceil(top + y1 * scale);
              y < top + y2 * scale - 4;
              y += 4
            )
              for (
                let x = Math.ceil(left + x1 * scale);
                x < left + x2 * scale - 4;
                x += 4
              ) {
                let aa = 0,
                  bb = 0;
                for (let v = 0; v < 4; v++)
                  for (let u = 0; u < 4; u++) {
                    const k = ((y + v) * first.w + x + u) * 4;
                    aa += first.data[k + 1] * first.data[k + 3];
                    bb += second.data[k + 1] * second.data[k + 3];
                  }
                a.push(aa);
                b.push(bb);
              }
            const avg = (xs) => xs.reduce((s, n) => s + n, 0) / xs.length;
            const ma = avg(a),
              mb = avg(b);
            let ab = 0,
              aa = 0,
              bb = 0;
            for (let i = 0; i < a.length; i++) {
              const x = a[i] - ma,
                y = b[i] - mb;
              ab += x * y;
              aa += x * x;
              bb += y * y;
            }
            correlations.push(ab / Math.sqrt(aa * bb));
          }
          let different = 0,
            absolute = 0;
          for (let i = 0; i < first.data.length; i++) {
            const delta = Math.abs(first.data[i] - second.data[i]);
            absolute += delta;
            if (delta) different++;
          }
          return {
            differentChannels: different,
            correlations,
            meanAbsoluteDifference: absolute / first.data.length,
          };
        },
        [a.toString("base64"), b.toString("base64")],
      );
    }
    const reference = await readFile(referenceFile);
    const diff = await compare(reference, rest);
    await captureScreenshot(page, reportName + "-" + name + "-origin");
    const input = await context.newCDPSession(page);
    const x = bounds.x + bounds.width * 0.5,
      y = bounds.y + bounds.height * 0.52;
    if (device.hasTouch)
      await input.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
    else await page.mouse.move(x, y);
    await page.waitForTimeout(250);
    const repel = await getCanvas(page);
    if (device.hasTouch)
      await input.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    else await page.mouse.move(1, 1);
    await page.waitForTimeout(1400);
    const repelReturn = await compare(rest, await getCanvas(page));
    const attractControl = page.locator("[data-mode=attract]");
    await attractControl.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(160);
    const attract = await getCanvas(page);
    assert.equal(await attractControl.getAttribute("aria-pressed"), "true");
    await page.waitForTimeout(1600);
    const attractReturn = await compare(rest, await getCanvas(page));
    const refCode = "base01";
    if (capture) {
      await writeFile(
        join(evidence, refCode + "-" + name + "-repel.png"),
        repel,
      );
      await writeFile(
        join(evidence, refCode + "-" + name + "-attract.png"),
        attract,
      );
    }
    const repelRef = await readFile(
      join(evidence, "base01-" + name + "-repel.png"),
    );
    const attractRef = await readFile(
      join(evidence, "base01-" + name + "-attract.png"),
    );
    const interactionComparison = {
      repelToRepel: (await compare(repelRef, repel)).meanAbsoluteDifference,
      repelToAttract: (await compare(attractRef, repel)).meanAbsoluteDifference,
      attractToAttract: (await compare(attractRef, attract))
        .meanAbsoluteDifference,
      attractToRepel: (await compare(repelRef, attract)).meanAbsoluteDifference,
    };
    const noJs = await browser.newContext({
      ...opts,
      javaScriptEnabled: false,
    });
    const fallback = await noJs.newPage();
    await fallback.goto(url);

    const still = fallback.locator("#portrait img");
    assert.equal(await still.isVisible(), true);
    assert.equal(await still.getAttribute("src"), "/art/portrait-still.webp");
    const stillFile = join(evidence, "base01-" + name + "-still.png");
    // Normalize only the outer box's origin. Fractional layout coordinates can change
    // final-pixel resampling even when the intrinsic image and responsive sizing match.
    const box = identity ? oldBox : await still.boundingBox();
    const stillCapture = await still.screenshot({
      omitBackground: true,
      style: `
      :root,body { background:transparent !important; }
      body * {visibility:hidden !important;background:transparent !important;box-shadow:none !important;}
      body *::before,body *::after{display:none!important}
      #origin #portrait, #portrait {position:fixed!important;grid-area:auto!important;inset:auto!important;left:0!important;top:0!important;transform:none!important;width:${box.width}px!important;height:${box.height}px!important;}
      #portrait img {visibility:visible !important;}`,
    });
    if (capture) await writeFile(stillFile, stillCapture);
    const firstFrame = await compare(await readFile(stillFile), stillCapture);
    report.samples[name] = {
      cold,
      warm,
      portrait: {
        bounds,
        settledHash: hash(rest),
        diff,
        firstFrame,
        repelChanged: hash(rest) !== hash(repel),
        attractChanged: hash(rest) !== hash(attract),
        effectsDiffer: hash(attract) !== hash(repel),
        interactionComparison,
        repelReturn,
        attractReturn,
      },
      pageErrors: errors,
    };
    console.log(name, JSON.stringify(report.samples[name]));
    await noJs.close();
    await context.close();
  }
  await writeFile(
    join(evidence, reportName + "-portrait-report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  for (const [name, { portrait: p, pageErrors }] of Object.entries(
    report.samples,
  )) {
    assert.deepEqual(pageErrors, [], name + " browser errors");
    if (identity)
      assert.ok(
        p.diff.correlations.every((value) => value >= 0.7),
        name + " feature geometry " + p.diff.correlations,
      );
    else
      assert.equal(
        p.diff.differentChannels,
        0,
        name + " uncomposited portrait",
      );
    assert.equal(
      p.firstFrame.differentChannels,
      0,
      name + " static first frame",
    );
    assert.ok(
      p.repelChanged && p.attractChanged && p.effectsDiffer,
      name + " changed independently in both modes",
    );
    const ic = p.interactionComparison;
    assert.ok(
      ic.repelToRepel < ic.repelToAttract &&
        ic.attractToAttract < ic.attractToRepel,
      name + " interaction agrees with its Base 01 mode",
    );
    assert.ok(
      p.repelReturn.meanAbsoluteDifference < 0.45 &&
        p.attractReturn.meanAbsoluteDifference < 0.45,
      name + " reconstructed",
    );
  }
} finally {
  await browser.close();
  await server.close();
}
