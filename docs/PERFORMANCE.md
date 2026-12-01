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
