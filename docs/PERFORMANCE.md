# Base 02.1 measured performance

Tested application commit `fe6c1bd38f79ba1df7623040858fe0b65fb26768` against `b87a9eca16b2d48fe046495fcf10707a5f2657ea`. The table reports medians of three runs per condition on the same two-vCPU, 8 GiB Linux environment, Node 24.22.3, Chromium 156.0.8078.79, DPR 1, loopback gzip production fixture. Desktop was 1440×900 and touch mobile was 390×844. Automatic graphics selected Eco. Each fresh context loaded cold and then reloaded warm. Sampling ran for 3.5 seconds after portrait readiness.

| Condition | Transfer, Base 02 → 02.1 (B) | Decoded, 02.1 (B) | LCP, Base 02 → 02.1 (ms) | CLS, Base 02 → 02.1 | rAF p95 / p99, 02.1 (ms) |
|---|---:|---:|---:|---:|---:|
| Desktop cold | 545,810 → 552,322 | 670,312 | 464 → 384 | .0072 → .0021 | 16.7 / 33.3 |
| Desktop warm | 8,111 → 8,653 | 670,312 | 252 → 216 | 0 → 0 | 16.8 / 16.8 |
| Mobile cold | 516,834 → 512,566 | 630,556 | 300 → 344 | 0 → 0 | 16.8 / 16.8 |
| Mobile warm | 8,111 → 8,653 | 630,556 | 112 → 132 | 0 → 0 | 16.8 / 16.8 |

Initial JS is 97,389 B raw and 38,876 B gzip, up 1,624 B gzip. All scripts total 105,545 B raw / 42,506 B gzip. The conservative deferred upper bound is 1,698,150 B against 5 MB. The emission mask and extra scene CSS account for much of the desktop transfer increase. Smaller distant worlds offset these additions on mobile. Warm responses include the larger HTML document. The 44 ms cold mobile LCP increase and desktop cold p99 increase are recorded regressions. Font preloading reduced the layout shifts observed with network throttling. Timing varies between runs.

The Eco path batches visible star geometry. Median sampled main-thread task time on cold desktop fell from 1,792 to 341 ms and on cold mobile from 629 to 175 ms. The raw samples include individual long tasks, heap observations, scheduling percentiles and missed frame intervals. [Base 02 samples](evidence/immersion/baseline/lab.json) · [Base 02.1 samples](evidence/immersion/lab.json)

At 4× CPU slowdown, 100 ms latency and 1.6 Mbps down, the three final mobile runs measured LCP of 916, 908 and 972 ms with zero CLS. The highest measured interaction in each run was 168, 176 and 152 ms. The earlier project-opening spike reached 296 ms before the Eco changes. The remeasured Base 02 throttled run recorded 660 ms LCP and .098 CLS. These synthetic events cannot establish field INP. [Run 1](evidence/immersion/throttled-1.json) · [Run 2](evidence/immersion/throttled-2.json) · [Run 3](evidence/immersion/throttled-3.json)

Actual sky draws were instrumented separately from browser rAF. Three 3.3-second samples per profile yielded 30 FPS in every Eco run. Desktop Balanced ranged from 54.1 to 58.6 FPS versus 57.0–58.2 for Base 02. Ultra ranged from 56.4 to 60.0 versus 56.2–59.2. Balanced missed the sustained 60 FPS target on this software-rendered host. Owner review on hardware remains open before release. [Base 02 draws](evidence/immersion/baseline/frame-pacing.json) · [Base 02.1 draws](evidence/immersion/frame-pacing.json)

During 122 seconds and 58 repeated project-and-moon visits, one WebGL context served the session. Listener count stayed at 84. DOM nodes settled at 2,239, and post-GC JS heap moved from 4.63 to 4.99 MB. Chromium reported SwiftShader. GPU-process CPU time advanced by 94.95 seconds during the run. Longer-term hardware GPU memory, battery and thermal trends need a physical device. [Soak measurements](evidence/immersion/soak.json)

## Historical Base 02 report

# Performance evidence

## Comparison and conditions

The production-build fixture serves local static files with gzip for HTML, CSS, JS and SVG. Images and fonts retain their stored encodings. Tests used Chromium 156.0.8078.79 on managed Linux, DPR 1. Desktop was 1440×900; mobile was touch emulation at 390×844. Each cold sample used a new browser context and each warm sample reloaded the same context. Measurements include the two original portrait files. The timing window was 3.5 seconds per load. The original run is documented in [BASELINE.md](BASELINE.md). These are single lab runs, with no public deployment or field analytics.

| Final production build | Desktop cold | Desktop warm | Mobile cold | Mobile warm |
|---|---:|---:|---:|---:|
| Transfer including resource timing overhead, bytes | 545,810 | 8,111 | 516,834 | 8,111 |
| LCP, ms | 596 | 272 | 316 | 116 |
| CLS | 0.0072 | 0 | 0 | 0 |
| Browser rAF p50 / p95, ms | 16.7 / 16.7 | 16.7 / 16.8 | 16.7 / 16.8 | 16.7 / 16.7 |
| Browser rAF p99, ms | 16.8 | 33.3 | 16.8 | 16.7 |
| Intervals over 25 ms | 0 | 3 | 0 | 1 |
| Long tasks / longest, ms | 2 / 135 | 1 / 52 | 2 / 158 | 0 / 0 |

Base 01 transferred 748,991 bytes on both cold loads. Its initial script was 77,449 bytes uncompressed and 30,735 bytes gzip. The final initial script was 93,330 bytes uncompressed and 37,252 bytes gzip. The separately loaded WebGL module adds 8,156 bytes uncompressed. All scripts together are 40,882 bytes gzip. The initial script budget is 200,000 bytes compressed and the page budget is 1,000,000 bytes transferred. The 20 local galaxy images total 1,622,532 bytes. Even counting all galaxy art plus all compressed scripts gives 1,663,414 bytes against the 5 MB deferred allowance. These whole-directory bounds deliberately count some initial assets twice when compared with the first-load figures.

[Final cold and warm resource, frame, LCP, CLS, task and heap measurements](evidence/galaxy-portrait-report.json)

## Constrained and repeated-visit tests

The 4× CPU slowdown, 100 ms latency, 1.6 Mbps download test on emulated mobile selected Eco. Its observed initial LCP was 676 ms and CLS 0.098, close to the 0.1 ceiling. Reported synthetic interaction events reached 160 ms. The longest observed long task in the recorded event sample was 232 ms. Delayed web fonts, image decoding and the protected portrait initialization merit particular attention during physical-device verification. Synthetic events do not establish field INP.

The focused renderer used Chromium's software WebGL path. Ten repeated scene visits showed JS heap snapshots of 10.9 to 12.9 MB on desktop and 6.6 to 8.5 MB on mobile. The snapshots include warm caches and garbage-collection variability. This short run cannot establish a long-term GPU memory trend. The code bounds material textures at two, aborts obsolete requests and disposes resources on permanent page exit. Context loss/restoration and sprite fallback were exercised.

[Throttled request sizes and event durations](evidence/throttled.json) · [Renderer lifecycle and heap observations](evidence/rendering.json)

## Runtime decisions

- Seeded star tiles batch 400, 1,500 or 4,000 samples with DPR caps of 1, 1.5 and 2. Eco presents up to 30 updates per second. Other profiles permit 60 while active. Calm motion and extended inactivity lower the sky update cap.
- Automatic quality steps down after two slow two-second sampling windows. A promotion needs six fast windows; transitions have an 18-second cooldown. Small screens start at Eco. Explicit visitor quality settings override the automatic controller. Browser rAF interval measurements above describe scheduling opportunities; Eco intentionally draws fewer frames.
- A single deferred WebGL canvas handles focused worlds and selected moons. Distant sprite animation loads when the planetary system is explored, and suspends offscreen. The independent portrait loop runs while a disturbance is settling.
- Static mode freezes decorative motion. Hidden tabs suspend scene work. Cached layers and the bounded clock prevent catch-up jumps on return.

## Remaining measurement limits

Physical Android/iOS testing, battery drain, sustained thermal behavior, hardware GPU timings, prolonged memory soak, and field INP require additional environments or user traffic. Validate the near-budget throttled CLS on representative physical devices before a release decision. The automated workflow can be rerun with the commands in TEST_REPORT.md.
