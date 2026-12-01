# Base 01 preservation and performance reference

The initial checkout was clean on `main` at `9fd7906b27f632ba6722e5277437a94d36aca02e`. The same SHA was the remote head of `main`. The baseline Astro production build finished successfully with one static route, six client modules, and no build errors or warnings. An npm update notice was informational.

| Original asset | Bytes | SHA-256 |
| --- | ---: | --- |
| `public/art/sculpture.webp` | 133,620 | `3a1cac675451ea99f3ef6471b788aa821d523b8ab80da357f0032cb601ce9406` |
| `public/art/portrait-still.webp` | 207,130 | `dc01e382cecb1238fb5bdd3e338137ab89f03f19a3913c7a27a5ed6537308fe7` |

## Reproducing the comparison

Run the comparison from the Base 02 checkout after installing dependencies. A local HTTP server binds to an ephemeral loopback port for the duration of the test. Use an installed Chromium compatible with Playwright or install its managed browser with `npx playwright install chromium`. The working environment used Playwright 1.65.1 and Debian Chromium 156.0.8078.79.

```sh
npm ci
npm run build
CHROMIUM_PATH=/usr/bin/chromium node tests/portrait-baseline.mjs
```

Omit `CHROMIUM_PATH` to use Playwright’s managed browser. An external Playwright installation can be selected using `PLAYWRIGHT_PACKAGE`. To test a running build, set `BASE_URL` to its root URL and point `DIST_DIR` to the matching local build. The script verifies both local portrait checksums before opening Chromium. A comparison writes new results prefixed `galaxy-`; the Base 01 files are only read.

For a fresh baseline on a separate checkout, build the exact original revision. The capture command checks the SHA-256 of that original emitted HTML before writing reference captures. Different browser versions or rendering backends can change rasterization. Investigate such differences before updating reference images.

```sh
git worktree add --detach ../portfolio-base01 9fd7906b27f632ba6722e5277437a94d36aca02e
(cd ../portfolio-base01 && npm ci && npm run build)
DIST_DIR=../portfolio-base01/dist CHROMIUM_PATH=/usr/bin/chromium node tests/portrait-baseline.mjs --capture
```

## Visual and interaction evidence

[Desktop Origin](evidence/base01-desktop-origin.jpg) · [Mobile Origin](evidence/base01-mobile-origin.jpg) · [Machine-readable results](evidence/base01-portrait-report.json)

Desktop at 1440 × 900 places the cyan, glasses-and-beard portrait between the two-line introduction and particle controls. At 390 × 844 it sits above the introduction, with stacked controls alongside the portrait. Both screenshots were inspected. The illustration, glasses, hairline and beard remain identifiable against the original wire-wave background.

For each viewport, `base01-*-portrait.png` stores the original canvas RGBA, independently of background and camera. The desktop backing store is 510 × 556 pixels and the mobile backing store is 332 × 296, both at DPR 1. Comparison requires **zero differing RGBA channels** in the settled canvas. It separately renders the original responsive fallback with JavaScript disabled, masks surrounding document content, and aligns the portrait box to an integral viewport origin to remove incidental compositing offsets. The fallback must be visible, reference its original asset, and match `base01-*-still.png` pixel for pixel.

The test sends real mouse movement on desktop and a Chromium touch-start/end on mobile. Both enter Repel at the normalized point (0.5, 0.52). It then focuses Attract and activates it with Enter. Captures 250 ms after pointer input and 160 ms after keyboard activation are recorded in `base01-*-repel.png` and `base01-*-attract.png`. Frames can land at different phases of the original 30 Hz integrator. Each mode must alter the portrait, produce a different result from the opposite mode, and have a lower average RGBA difference from its corresponding Base 01 gesture sample than from the opposite sample. After release/automatic demonstration timeout, reconstruction requires mean absolute RGBA difference below 0.45 on a 0–255 scale. This accounts for the original renderer’s 0.07-pixel spring convergence threshold.

## Lab sample conditions

Node 24.22.3, headless Chromium on Debian 13 x86-64, 2 CPU quota equivalents, 8 GiB container memory, loopback HTTP, no synthetic network or CPU throttling. The desktop and touch-enabled mobile viewports share the same host. Both use DPR 1. Each starts with a fresh browser context and then reloads once with the HTTP cache enabled. The local server compresses HTML, CSS, JavaScript and SVG with gzip. Other assets are served as stored. Non-HTML assets have a one-hour cache lifetime. Browser resource timing includes navigation, fonts, scripts and images requested during the sample. Browser transfer sizes include reported response overhead. Decoded body sizes represent uncompressed resources.

Frame interval sampling runs for 3.5 seconds after the portrait is ready per load. Intervals over 25 ms suggest missed vsync opportunities on this 60 Hz run. They are a browser scheduling proxy. Long task, layout shift and LCP observers start before application code. The heap observation after each sample includes browser runtime and test instrumentation. Short samples cannot establish sustained thermal behavior, GPU cost, or lifetime memory growth. INP requires real-user data. Physical-device, slow cellular and field Web Vitals results are unavailable in this baseline.

| Viewport and cache | Transfer | Decoded bodies | LCP | CLS | Frame p50 / p95 / p99 | Intervals >25 ms | Long tasks / max |
| --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| Desktop cold | 748,991 B | 808,647 B | 408 ms | 0.0037 | 16.7 / 33.3 / 33.4 ms | 11 / 199 | 3 / 101 ms |
| Desktop warm | 3,934 B | 808,647 B | 688 ms | 0.0000 | 16.7 / 49.9 / 66.7 ms | 29 / 169 | 9 / 96 ms |
| Mobile cold | 748,991 B | 808,647 B | 300 ms | 0.0000 | 16.7 / 16.8 / 33.4 ms | 6 / 201 | 1 / 85 ms |
| Mobile warm | 3,934 B | 808,647 B | 280 ms | 0.0000 | 16.7 / 16.8 / 33.4 ms | 5 / 207 | 1 / 53 ms |

Both cold pages requested 12 resources. JavaScript was 77,449 B decoded and 30,735 B gzip. Both warm runs served 11 cached resources. Detailed heap snapshots and encoded versus transferred sizes are in the JSON. The workstation also carried development workloads, so the lab interval distributions include host contention.
