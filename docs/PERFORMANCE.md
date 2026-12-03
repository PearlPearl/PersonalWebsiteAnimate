# Base 02.2 Origin performance

Base 02.1 source `e399ccffdf322e77d7828bc83346aba16bdd5c8c`. Final application `59a4c28e56aa75ed15153f14bbde4e89e143162c`. Production Astro builds, Chromium 156.0.8078.79 on software graphics, the same local compressed fixture and three trials per condition. Each cell gives the median and observed range. An unparenthesized result was identical across trials. Desktop measured 1440 × 900 and mobile 390 × 844, both DPR 1. The ordinary lab ran Auto and selected Eco. Main-thread task time covers the 3.5 seconds following portrait readiness.

| Metric | Base 02.1 | Base 02.2 | Change |
| --- | ---: | ---: | ---: |
| Desktop cold transfer, B | 552,322 | 553,474 | +1,152.0 (+0.2%) |
| Desktop cold LCP, ms | 492 (396–812) | 484 (448–608) | -8.0 (-1.6%) |
| Desktop cold task time, ms | 331 (310–351) | 339 (296–400) | +8.0 (+2.4%) |
| Desktop warm transfer, B | 8,653 | 8,652 | -1.0 (-0.0%) |
| Desktop warm LCP, ms | 268 (252–308) | 352 (228–392) | +84.0 (+31.3%) |
| Desktop warm task time, ms | 301 (276–314) | 330 (272–347) | +29.0 (+9.6%) |
| Mobile cold transfer, B | 512,566 | 513,718 | +1,152.0 (+0.2%) |
| Mobile cold LCP, ms | 368 (340–404) | 380 (316–416) | +12.0 (+3.3%) |
| Mobile cold task time, ms | 179 (153–200) | 254 (242–258) | +75.0 (+41.9%) |
| Mobile warm transfer, B | 8,653 | 8,652 | -1.0 (-0.0%) |
| Mobile warm LCP, ms | 128 (124–132) | 160 (128–164) | +32.0 (+25.0%) |
| Mobile warm task time, ms | 189 (172–190) | 239 (226–244) | +50.0 (+26.5%) |
| Initial gzip JS, B | 38,876 | 39,813 | +937.0 (+2.4%) |
| Deferred conservative bound, B | 1,698,150 | 1,699,087 | +937.0 (+0.1%) |
| Throttled mobile LCP, ms | 996 (936–1,104) | 1,064 (1,008–1,104) | +68.0 (+6.8%) |
| Slowest synthetic event per run, ms | 192 (176–336) | 176 (144–216) | -16.0 (-8.3%) |
| Eco sky draws/s | 30 | 30 | +0.0 (+0.0%) |
| Eco p95 sky interval, ms | 33.6 (33.6–33.8) | 33.9 (33.7–33.9) | +0.3 (+0.9%) |
| Eco p99 sky interval, ms | 38.8 (35.5–46.7) | 36.7 (36.4–37.2) | -2.1 (-5.4%) |
| Balanced sky draws/s | 57.7 (55.1–59.2) | 47 (45–47.5) | -10.7 (-18.5%) |
| Balanced p95 sky interval, ms | 21.5 (20.6–23) | 25.3 (24.7–30.9) | +3.8 (+17.7%) |
| Balanced p99 sky interval, ms | 22.4 (22.2–23.9) | 30.4 (26.5–54.4) | +8.0 (+35.7%) |
| Ultra sky draws/s | 55.2 (51.3–59.3) | 48.7 (48.4–49.2) | -6.5 (-11.8%) |
| Ultra p95 sky interval, ms | 23.6 (21.3–24.6) | 24.6 (24.6–25.2) | +1.0 (+4.2%) |
| Ultra p99 sky interval, ms | 25.2 (23–36.5) | 30.9 (27.5–33.5) | +5.7 (+22.6%) |

The final build meets the transfer, JS, deferred-size, LCP and CLS ceilings. Cold CLS peaked at 0.0017 and all throttled runs recorded zero. The throttled fixture uses 4× CPU slowdown, 100 ms latency and 1.6 Mbps downstream. The three maximum event durations were 176, 216 and 144 ms. The 216 ms event opened the atlas. The 200 ms synthetic target remains open. The Base 02.1 peaks ranged from 176 to 336 ms. Field INP requires real-user data.

The median mobile cold task sample rose by 75 ms (+41.9%). Warm mobile task time and warm LCP on both viewport sizes also exceeded the 10% investigation threshold against the original baseline run. Actual sky draws held 30 FPS on Eco. Balanced and Ultra fell short of sustained 60 in this fixture, with longer tail intervals on both high tiers. Early profiling led to fewer foreground grains, cheaper tiny glyphs and precomputed sizes. A separate 2.4-second idle experiment rotated baseline, candidate and compositor-promotion order across three trials. The baseline and candidate mobile median task times both measured 128 ms. Balanced desktop median sky draws measured 55.2 and 56.7 FPS respectively. Promoting the layers did not consistently improve the result. The idle samples isolate steady cost, while the standard lab also captures post-load work. The interval and warm-load differences vary between trials. The table retains all samples and the remaining relative regressions require owner review. [Interleaved diagnostic](evidence/identity/idle-investigation.json)

A separate three-run throttled test isolates the face and its two controls. Per-run maximum direct portrait tap durations were 96/120/208 ms on Base 02.1, 208/24/216 ms before local repainting, and 16/160/24 ms on the final build. The final Attract events took 64–80 ms and Repel took 72–80 ms. In fractional-DPR and DPR 2 tests, the local repaint cleared about 21% of the mobile canvas and changed zero pixels outside its bounds. These are local synthetic results. [Baseline events](evidence/identity/baseline/origin-interaction.json) · [Before local repaint](evidence/identity/interaction-before-local-repaint.json) · [Final events](evidence/identity/origin-interaction.json) · [Repaint boundaries](evidence/identity/repaint.json)

The Cloud session resumed before the final tests. A same-session rerun of the unchanged Base 02.1 build recorded 240 ms mobile cold task time versus 254 ms for the candidate (+5.8%), and desktop cold LCP of 448 versus 484 ms (+8.0%). Warm LCP still rose on desktop from 224 to 352 ms (+57.1%) and on mobile from 140 to 160 ms (+14.3%). Balanced median sky draws were 49.2 versus 47 FPS, Ultra 53.3 versus 48.7, and Eco 30 for both. The original baseline series above is retained so both comparisons are auditable. [Same-session baseline lab](evidence/identity/baseline/same-session/lab.json) · [Same-session baseline frames](evidence/identity/baseline/same-session/frame-pacing.json)

The raw labs include encoded and decoded asset sizes, largest contentful paint, layout shifts, long tasks, heap and rAF percentiles. The separate draw series count canvas clears and include intervals longer than 25 and 48 ms. [Baseline lab](evidence/identity/baseline/lab.json) · [Final lab](evidence/identity/lab.json) · [Baseline frames](evidence/identity/baseline/frame-pacing.json) · [Final frames](evidence/identity/frame-pacing.json) · [Throttled event traces](evidence/identity/)

Across three lifecycle trials per tier the stable face recorded zero draws at idle, offscreen and in Static. The dedicated keyboard runs exercised both modes while recording actual face and sky draws. Mobile Eco here used DPR 2. Before the repaint optimization, a separate 125.1-second soak completed 58 project/moon visits with one WebGL context and zero browser errors. The listener count held at 85 and DOM nodes stabilized at 2,239. Post-GC heap grew from 4.95 to 5.26 MB, with under 0.02 MB growth over the last 40 seconds. Physical GPU, sustained battery and thermal performance remain unmeasured. [Baseline lifecycle](evidence/identity/baseline/origin-draws.json) · [Candidate lifecycle](evidence/identity/origin-draws.json) · [Soak](evidence/identity/soak.json)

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


## Base 02.3 · Planetary Immersion

Matched production fixtures, Chromium 156.0.8078.79, DPR 1. Three trials per cold/warm condition alternated baseline and candidate order. Throttled mobile used 4× CPU, 100 ms latency and 1.6 Mbps downstream. Values are medians with ranges. The page labs and soak compare 4fb01d2 with 46565d1. Final phase traces compare the same baseline with aeecd97 after the CSS wrapping and Eco return fixes.

| Metric | Base 02.2 | Base 02.3 |
| --- | ---: | ---: |
| 1440px cold lcp | 584 (420–676) | 480 (384–640) |
| 1440px cold transfer | 553474 (553474–553474) | 555098 (555098–555098) |
| 1440px cold mainThreadTaskMs | 292 (268–311) | 323 (311–397) |
| 1440px warm lcp | 304 (212–320) | 328 (284–408) |
| 1440px warm transfer | 8652 (8652–8652) | 8649 (8649–8649) |
| 1440px warm mainThreadTaskMs | 302 (253–303) | 300 (236–312) |
| 390px cold lcp | 384 (340–424) | 376 (336–444) |
| 390px cold transfer | 513718 (513718–513718) | 515342 (515342–515342) |
| 390px cold mainThreadTaskMs | 233 (193–247) | 184 (150–258) |
| 390px warm lcp | 140 (124–188) | 164 (140–172) |
| 390px warm transfer | 8652 (8652–8652) | 8649 (8649–8649) |
| 390px warm mainThreadTaskMs | 204 (184–266) | 209 (192–235) |
| Initial JS gzip, B | 39813.0 (39813–39813) | 40346.0 (40346–40346) |
| Throttled LCP, ms | 1000 (960–1048) | 1028 (920–1048) |
| Throttled CLS | 0 (0–0.001265464468222717) | 0 (0–0) |
| Maximum inherited journey event, ms | 152 (136–200) | 152 (144–168) |
| eco sky draws/s | 30 (30–30) | 30 (30–30) |
| balanced sky draws/s | 49.5 (47.2–56.4) | 49.1 (45.6–51.6) |
| ultra sky draws/s | 46.9 (46.1–48.3) | 49.6 (48.7–59.3) |
| 390px approach max event, ms | 128 (112–128) | 128 (120–168) |
| 390px moon max event, ms | 56 (40–56) | 48 (48–56) |
| 390px departure max event, ms | 80 (80–80) | 88 (88–104) |
| 390px rapid navigation max event, ms | 96 (56–104) | 80 (72–96) |
| 1440px approach max event, ms | 120 (112–136) | 128 (128–176) |
| 1440px moon max event, ms | 96 (96–112) | 96 (96–112) |
| 1440px departure max event, ms | 80 (80–96) | 104 (88–112) |
| 1440px rapid navigation max event, ms | 96 (96–104) | 104 (96–120) |

The final conservative deferred bound is 1,699,743 B. Initial JS, transfer, LCP, CLS and deferred size met the tighter budgets. Warm mobile LCP rose 24 ms (+17%) and desktop cold task time rose 31 ms (+11%). The changes add the mission styles and visible-world observer at startup. The three short lab samples cannot isolate their separate contributions. The higher graphics tiers fell short of sustained 60 on software graphics.

The candidate soak recorded 58 visits in 135.6 seconds, one context, zero browser errors and 89 listeners at the last sample. Base 02.2 recorded 58 visits in 128.0 seconds and one context. Individual phase traces report incremental network requests/bytes, long tasks, task time, heap and actual sky/planet draws alongside rAF percentiles. Hidden phases recorded zero planet draws. A throttled departure reached 240 ms before removing the Eco return tween. Consult the final phase ranges above for residual misses of the 200 ms engineering target. No field INP or hardware qualification has been established.

[Baseline raw runs](evidence/planetary/baseline/) · [Candidate raw runs](evidence/planetary/candidate/)


## Base 02.4 · Cosmic Intelligence

Base 02.3 82dcc7f and application 1048393 ran in separate production fixtures on the same host using Chromium 156, DPR 1. Each condition has three trials, alternating branch order. Entries give the median and range. The constrained mobile fixture uses 4× CPU, 100 ms latency and 1.6 Mbps downstream. Phase samples include actual sky and focused-world draw calls, frame intervals, incremental requests, long tasks and heap. Zero in an event column means no qualifying event was observed. These are synthetic results.

| Measurement | Base 02.3 | Base 02.4 |
| --- | ---: | ---: |
| 1440px cold transfer | 555140 (555140–555140) | 556647 (556647–556647) |
| 1440px cold lcp | 436 (396–600) | 472 (420–500) |
| 1440px cold mainThreadTaskMs | 296 (266–297) | 308 (233–320) |
| 1440px cold cls | 0.00169513 (0.000195211–0.00169513) | 0.00169513 (0.00169513–0.00169513) |
| 1440px warm transfer | 8651 (8651–8651) | 9340 (9340–9340) |
| 1440px warm lcp | 276 (204–332) | 284 (204–352) |
| 1440px warm mainThreadTaskMs | 232 (222–274) | 233 (218–271) |
| 1440px warm cls | 0 (0–0) | 0 (0–0) |
| 390px cold transfer | 515384 (515384–515384) | 516891 (516891–516891) |
| 390px cold lcp | 324 (280–484) | 272 (272–284) |
| 390px cold mainThreadTaskMs | 192 (179–202) | 185 (162–186) |
| 390px cold cls | 0 (0–0) | 0 (0–0) |
| 390px warm transfer | 8651 (8651–8651) | 9340 (9340–9340) |
| 390px warm lcp | 132 (128–176) | 136 (136–164) |
| 390px warm mainThreadTaskMs | 219 (198–224) | 152 (143–206) |
| 390px warm cls | 0 (0–0) | 0 (0–0) |
| Gzip initial JavaScript, B | 40346 (40346–40346) | 40808 (40808–40808) |
| Throttled LCP, ms | 1000 (956–1056) | 1020 (980–1036) |
| Throttled CLS | 0 (0–0) | 0 (0–0) |
| Throttled journey maximum event, ms | 136 (128–152) | 184 (152–192) |
| eco sky draws/s | 29.9 (29.8–30) | 30 (30–30) |
| balanced sky draws/s | 56.6 (54.4–59.1) | 57.1 (56.9–58.3) |
| ultra sky draws/s | 56.3 (50.7–59.6) | 57.3 (51.6–58.1) |
| 390px discovery max event, ms | 0 (0–0) | 0 (0–0) |
| 390px domain emphasis max event, ms | 0 (0–0) | 0 (0–0) |
| 390px star max event, ms | 112 (112–128) | 152 (120–152) |
| 390px project max event, ms | 72 (64–80) | 64 (64–72) |
| 390px return max event, ms | 0 (0–0) | 0 (0–0) |
| 390px rapid switching max event, ms | 80 (72–96) | 88 (72–136) |
| 390px hidden max event, ms | 0 (0–0) | 0 (0–0) |
| 1440px discovery max event, ms | 0 (0–0) | 0 (0–0) |
| 1440px domain emphasis max event, ms | 0 (0–0) | 0 (0–0) |
| 1440px star max event, ms | 128 (96–144) | 112 (96–168) |
| 1440px project max event, ms | 128 (112–152) | 128 (120–128) |
| 1440px return max event, ms | 0 (0–0) | 0 (0–0) |
| 1440px rapid switching max event, ms | 88 (88–96) | 96 (88–104) |
| 1440px hidden max event, ms | 0 (0–0) | 0 (0–0) |

The skills path adds HTML, CSS, SVG and navigation state without new runtime dependencies, image transfers or rendering contexts. Across all twelve quality/motion combinations skills created zero WebGL contexts. A 120.9-second skills-to-moon navigation soak completed 100 cycles, used one planetary WebGL context and reported zero page errors. Hardware GPU pacing, battery, thermals and field INP remain unmeasured.

[Baseline raw trials](evidence/intelligence/baseline/) · [Candidate trials](evidence/intelligence/candidate/) · [Post-GC memory, listeners and DOM](evidence/intelligence/candidate/skill-soak.json)

Initial JS measured 40,808 B gzip versus 40,346 B on Base 02.3. The final deferred bound was 1,700,205 B against the 1,800,000 B limit. The highest event in the throttled inherited journey was 192 ms at the atlas. Its median run maximum rose from 136 to 184 ms. Mobile star selection rose from 112 to 152 ms median. All three candidate star selections transferred zero additional bytes. Their longest main-thread tasks ranged from 75 to 117 ms versus 63–74 ms in the baseline. The larger skill detail incurs local rendering work, but the trace does not isolate the cost of the SVG, text layout or dialog activation. Both interaction series stayed within the 200 ms target; retain the times for release monitoring. Median cold LCP on desktop rose 36 ms and fell 52 ms on mobile. The earlier warm-mobile LCP, desktop task-time and physical high-tier pacing concerns remain tracked separately.

The inherited planetary regression recorded a 208 ms event during approach in [phases-390-2.json](evidence/intelligence/candidate/planetary/phases-390-2.json), above the 200 ms target. The paired baseline planetary maximum was 168 ms. This remains an owner-review exception.
