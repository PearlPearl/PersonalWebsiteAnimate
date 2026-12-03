# Base 02.2 Origin verification

The review used the supplied point-cloud reference, the owner’s 37.48-second mobile recording, Base 02.1 and two actual Origin treatments. The first treatment overlapped the mobile introduction. The selected treatment resolves that overlap. Its human-scale captures, phone interaction recording and isolated feature comparisons accompany the branch. [Treatment review](IDENTITY_REVIEW.md) · [Mobile comparison](evidence/identity/mobile-comparison.jpg) · [Desktop comparison](evidence/identity/desktop-comparison.jpg) · [Mobile interaction recording](evidence/identity/mobile-tour.mp4)

## Identity and loading

The original SHA-256 digests match Section 6 for both `sculpture.webp` and `portrait-still.webp`. The mobile renderer drew 11,343 unique anchors from 11,888 eligible source samples. Desktop drew 21,176 from 22,198. Every retained anchor matched an eligible coordinate exactly, and a second load reproduced the same ordered signature. The aligned fallback matched every reference RGBA channel. The legacy renderer passed its historical active-canvas and still checks against the Base 02.1 production build. [Anchor evidence](evidence/identity/anchors.json) · [Legacy check](evidence/identity/baseline/legacy-portrait-report.json)

| Normalized feature region | Desktop correlation | Mobile correlation |
| --- | ---: | ---: |
| Eyes and glasses | 0.946 | 0.948 |
| Nose | 0.959 | 0.943 |
| Mouth | 0.965 | 0.972 |
| Beard | 0.900 | 0.932 |

The predeclared minimum was 0.70 for each region. Attract and Repel produced distinct displacements with a measured return below the 0.45 mean-channel tolerance. The original still remained visible during a held image response, resize, blocked source, and with JS disabled. Blocking optional dust still allowed the enhanced portrait to reach readiness. [Controlled comparisons](evidence/identity/controlled-portrait-report.json) · [Fallback](evidence/identity/mobile-no-js.jpg)

## Composition, motion and regressions

- Checked 320, 360, 390, 412 and 430 CSS-pixel phone widths, short landscape, tablets, a 980 × 1920 desktop-site-size fixture and desktop through 1920 × 1080. These are emulated CSS viewports. Controls fit within Origin at 200% text size. Checked native touch scrolling, 2× page scale, changes in viewport height, orientation, DPR, focus, anchor navigation and direct links. Bright pixels from the emission plate stayed inside its edge. [Responsive results](evidence/identity/immersion-checks.json) · [Short landscape](evidence/identity/short-landscape.jpg)
- Checked all 22 static views. Only Origin has new references. The taller mobile hero changed native scroll rounding at Projects by 0.453125 CSS px. The visual fixture aligns the fractional phase of the preceding hero for the 390px destination comparisons. It retains the same JPEGs and comparison threshold. The production page and direct-navigation tests use the native scroll positions. [Reviewed Origin references](evidence/identity/reviewed/)
- Exercised the keyboard controls, touch and pointer gestures, held and recovered interactions, settings persistence, hidden/resumed rendering, offscreen pause, static, reduced motion and source-load failure. The same core rendered under all graphics settings. A drag across two regions at DPR 1.25 and 2 changed zero pixels outside the first repaint boundary, then returned below 0.22 mean channel difference. [Repaint test](evidence/identity/repaint.json) At mobile DPR 2, the lifecycle test counted real face and sky draws. [Layer counts](evidence/identity/origin-draws.json) · [Recovery results](evidence/identity/rendering.json)
- Checked modal focus, return navigation, history, settings, project and companion behavior. Axe reported zero violations in the six desktop/mobile Origin, atlas and focused-project scans. Physical VoiceOver and TalkBack sessions remain open. [Accessibility results](evidence/identity/accessibility.json)

## Reproduction

Use the production build and the same Chromium version for both revisions. Run one browser suite at a time. The original Base 01 pixel fixtures remain read-only during normal verification.

```sh
npm ci
npm run check
npm run build
export CHROMIUM_PATH=/usr/bin/chromium
for suite in budget first-frame portrait anchors repaint origin journey visual immersion rendering drone recovery lab frames soak
do
  npm run "test:$suite" || exit 1
done
for trial in 1 2 3
do
  npm run test:stress || exit 1
  cp docs/evidence/identity/throttled.json "docs/evidence/identity/stress-$trial.json"
done
node tests/stress.mjs --origin
```

To reproduce baseline comparisons, build a separate checkout of `e399ccf` and point `BASELINE_DIST` at its absolute `dist` path for `test:lab`, `test:frames`, `test:origin` and `node tests/stress.mjs --origin`. Use `DIST_DIR` for `npm run test:legacy-portrait`. The historic standard throttled workflow is `npm run test:stress` in that checkout. Keep its outputs separate from the candidate’s. [Performance measurements and limitations](PERFORMANCE.md)

## Owner and device checks

Owner recognition and approval of the final composition are pending. For hands-on review, use the private preview instructions in the README. Open Origin on Android Chrome and iOS Safari, compare with the source, use both controls, pinch, rotate, collapse the address bar and revisit Origin. Hardware frame pacing, a ten-minute battery/thermal session, physical assistive technology and field INP remain unverified. The performance report lists the outstanding targets and measurements.

# Base 02.1 verification

Reviewed the supplied reference image and 49.44-second Android recording. Reviewed the baseline and final Origin, all seven destinations, the atlas, detail views, settings, original fallback and the recorded mobile interaction. The visual test compared 22 fixed viewport/DPR/Static views against the separately reviewed refinements. The original Base 01 and Base 02 references are retained. [Desktop comparison](evidence/immersion/compare-desktop.jpg) · [Mobile comparison](evidence/immersion/compare-mobile.jpg) · [Gallery](evidence/immersion/reviewed/) · [Interaction clip](evidence/immersion/mobile-tour.mp4)

Both original WebPs retained the SHA-256 values below. At 1440×900 and 390×844 the isolated settled canvas and JS-off first frame had zero changed RGBA channels. Both interaction modes retained their original reconstruction tolerances. The mask changed visible surroundings on both sizes with zero pixels above the comparison threshold at or beyond its rectangular edge. A held WebP response and resize kept the still visible until the ready canvas contained 27,683 lit pixels. [Portrait results](evidence/immersion/cosmic-portrait-report.json) · [Responsive and composite checks](evidence/immersion/immersion-checks.json)

Ran a clean install, TypeScript check, production build and all of the following production-fixture checks with CHROMIUM_PATH=/usr/bin/chromium.

```sh
for check in budget first-frame portrait journey visual immersion rendering drone recovery stress lab frames soak
do
  npm run "test:$check" || exit 1
done
```

Passed the functional, preservation, visual and byte assertions. Exercised keyboard, touch scroll beginning on the face, 2× pinch zoom emulation, portrait and landscape, navigation redirects, focused project/moon/star, history, Escape, settings persistence, contextual return focus, graphics changes, JS-free navigation and renderer recovery. Tested 320, 360, 390, 412, 768, 844, 980, 1024, 1440 and 1920 CSS px layouts. The responsive scan found no undersized targets in its checked states and resolved 154 link/resource references. Six axe scans reported zero violations. Synthetic visibility tests cover hidden-tab suspension. [Accessibility scans](evidence/immersion/accessibility.json) · [Renderer recovery](evidence/immersion/rendering.json) · [Performance and open targets](PERFORMANCE.md)

**Owner acceptance remains open.** Use the private Codespaces instructions in README. On Android Chrome and iPhone Safari, start with desktop-site mode off, review the face before and after interaction, swipe through the portrait, rotate during project inspection, zoom, select a moon, and return via the map. Try Static and automatic graphics, lock and resume the phone, then browse for at least ten minutes. Record device, browser, viewport mode and any frame stalls, heat or battery change. Compare Android desktop-site mode separately. Physical Android/iPhone, TalkBack/VoiceOver, field INP and sustained hardware GPU results remain unverified. Email, LinkedIn and résumé destinations await verified owner data.

## Historical Base 02 verification

# Verification
Base 01 branch main, SHA 9fd7906b27f632ba6722e5277437a94d36aca02e, clean before development. npm run build passed without application warnings.
Original SHA-256:
```
3a1cac675451ea99f3ef6471b788aa821d523b8ab80da357f0032cb601ce9406  public/art/sculpture.webp
dc01e382cecb1238fb5bdd3e338137ab89f03f19a3913c7a27a5ed6537308fe7  public/art/portrait-still.webp
```

## Reproduce the final build

Use Node.js 22.12+ and npm on the development branch. Tests bind ephemeral loopback ports and close their own fixture and browser. Select the installed Chromium with CHROMIUM_PATH if necessary. Otherwise install the managed Chromium with npx playwright install chromium.

```sh
npm ci
npm run check
npm run build
npm run test:budget
export CHROMIUM_PATH=/usr/bin/chromium
npm run test:portrait
npm run test:journey
npm run test:rendering
npm run test:drone
npm run test:stress
npm run test:visual
npm run test:recovery
```

All listed checks passed. An additional clean npm ci and build verified installation from the branch lockfile. Chromium was version 156.0.8078.79. Reproducible fixtures are in `tests/`; the asset generators are optional offline tools.

| Check | Observed evidence |
|---|---|
| Preservation | SHA-256 matched both original files. Desktop and mobile RGBA comparisons found zero differing channels for the settled canvas and the JS-off first frame. Mouse/touch Repel and keyboard Attract changed the portrait, matched their respective Base 01 interactions and returned within the documented convergence tolerance. |
| Seven destinations | Desktop and mobile screenshots show the complete Origin-to-station sequence. Four project planets, stack moons, skill stars, milestones, contribution stars, engineering asteroids, one exploratory concept and GitHub are drawn from existing professional content. |
| Navigation | Tested map, direct anchor, dialog, technology moon, engineering note, skill, event, idea, previous/next, Escape, return focus, invalid route, reload, history back/forward, touch activation, rapid redirects, changed motion preference, and reorientation. |
| Accessibility | Browser keyboard tests and axe WCAG A/AA scans of the origin document, map and focused project at both sizes returned zero violations in those scans. Native sections, disclosure controls, hash records and GitHub links work with scripts disabled. No résumé, email or LinkedIn link was provided by Base 01. |
| Responsive | Checked document width against viewport width at 320, 390, 768, 1024 and 1920 px. Reviewed both desktop and mobile compositions. Optional drone’s interactive area is at least 44×44 px and was tested against neighboring header controls. |
| Graphics | Observed changing background pixels at idle, frozen pixels in static mode and synthetic visibility suspension/resume. Tested ten project returns, one forced context loss/restoration, no-WebGL operation and failed deferred loading. The 2.5D comparison and shader use the same light direction. |
| Performance | Production JS/asset budgets, cold/warm portrait-inclusive transfer, scheduling intervals, long tasks, LCP, CLS, a throttled mobile run and heap snapshots. Details and test conditions are in PERFORMANCE.md. |
| Console | The portrait and navigation journeys recorded no uncaught application exceptions. Deliberately aborted asset requests in fault-injection cases are expected network errors. |

## Mandatory visual review

Reviewed the original and phase 1 Origin at fixed desktop/mobile sizes, followed by every region, the atlas, focused objects, lighting comparison, motion-state frames, and enabled drone headers. The planetary system uses four differently textured surfaces with consistent terminators. Labels remain stationary and readable during orbit motion. The mobile map and stacked detail viewport were inspected independently. The review led to a softer nebula edge, a mobile focus-scroll fix, and removal of a distracting section outline on direct entry. The drone stays within the masthead.

The final visual suite compares 22 screenshots, covering seven destinations, the map and three object selections at two sizes. It uses static motion, DPR 1 and loaded fonts. A pixel differs when any RGB channel differs by more than 28/255; a view fails if more than 1.5% of pixels differ. A failed comparison saves the new capture to ignored `test-results/`. The final comparison passed all 22. `--capture` deliberately creates review candidates. Inspect candidates before changing the reviewed references. It never replaces Base 01 portrait references.

[Reviewed reference gallery](evidence/reviewed/) · [Reference/sphere lighting comparison](evidence/planet-material-review.jpg) · [Automated accessibility results](evidence/accessibility.json) · [Preservation tolerances and methodology](BASELINE.md)

## Limits and next checks

Physical iOS and Android devices, manual screen-reader sessions, long-term thermal and hardware-GPU profiling, and production field metrics were not tested. Chromium touch and CPU/network emulation cover only the stated cases. The recovery suite additionally verified a held texture request past the seven-second timeout, corrupt image bytes, forced shader compilation failure, unavailable preference storage and a missing fall-back sprite. Actual OS background-tab throttling was not individually profiled. There is no claim of a complete WCAG certification or field INP measurement.

Clean-install notes: npm installed 284 packages, reported the transitive tsconfck deprecation and listed esbuild/sharp install scripts outside its allowScripts configuration. The existing installation policy was sufficient for the TypeScript check, Astro production build, byte checks and all five post-install recovery cases. The rebuilt script filenames and byte counts matched the tested build.


## Base 02.3 · Planetary Immersion

The clean install, TypeScript check, production build, budget, journey, rendering, visual, stress, drone, recovery, immersion, lab, soak, first-frame, repaint, anchors, origin, frames and portrait scripts passed. The inherited tests ran in an isolated copy against production output to preserve earlier evidence. All 22 visual comparisons passed, including 18 retained references. The mobile destination fixture aligns the fractional raster phase below the resized Projects section. Historical pixel-perfect active portrait checks apply to legacy builds. Base 02.2 anchor, repaint, feature and fallback assertions govern this build.

The planetary review exercised all four worlds, twelve moon links and four notes, keyboard dismissal and return. The flight suite covered atlas return, rapid selections, history, 200% text, 320/360/390/430px phones, tablet, landscape, desktop and DPR 1, 1.25 and 2. A 320px overflow failed before the label-wrap fix and passed afterward. Run `CHROMIUM_PATH=/usr/bin/chromium node tests/planetary-flight.mjs`. [Flight results](evidence/planetary/candidate/flight.json) · [Accessibility scans](evidence/planetary/candidate/accessibility.json)

## Base 02.4 · Cosmic Intelligence

Production baseline 82dcc7f and application 1048393 use the same canonical skills and project records. The focused inventory test walked every star and every documented project edge on desktop and phone, including two-world stars and a moon return. It tested widths 320, 360, 390, 412, 430, 768, 844, 980, 1024, 1440 and 1920. The final bounds inspection found no intersecting star hit rectangles at normal or doubled root text size. The lifecycle test covered reload, contextual Escape, atlas, no-JS browser Back, all quality and motion combinations, and repeated visits. All 22 final visual comparisons passed with the original threshold. Only the skills discovery and C# inspection reference pairs changed.

Run `npm ci && npm run check && npm run build`, then set `CHROMIUM_PATH=/usr/bin/chromium`. Run `node tests/intelligence.mjs`, `node tests/intelligence-lifecycle.mjs` and `BASELINE_DIST=/absolute/base-02-3/dist node tests/intelligence-phases.mjs`. Set BASELINE_DIST for the discovery capture to record comparable historical views. Run inherited scripts in disposable fixture copies so their report writers cannot replace historical evidence. The active 02.2 identity contract uses test:portrait, anchors, repaint and first-frame. The historical pixel-equality test continues to apply to the legacy renderer.

[Star walk](evidence/intelligence/candidate/inventory.json) · [Skills lifecycle](evidence/intelligence/candidate/skill-soak.json)

Phase E verified clean install, TypeScript and production build. The inherited budget, portrait, first-frame, repaint, anchors, origin, journey, visual, immersion, rendering, drone, recovery and 58-visit project soak passed in the isolated development fixture. The final application checkpoint 1048393 additionally passed its 21-star walk, 22-view visual comparison, skill lifecycle and six focused axe scans. All six scans reported zero violations. The final paired lab, frame-pacing and throttled stress series each contain three baseline and three candidate trials. Planetary review and flight passed. No product file changed during Phase E.

The original planetary phase probe counted one planet draw between starting its timer and setting the synthetic hidden flag. The corrected probe starts the hidden interval after the visibility change. It retains the zero-draw assertion. The completed first mobile pair was retained. [Skills scans](evidence/intelligence/candidate/skill-accessibility.json) · [Mobile tour](evidence/intelligence/candidate/tour.mp4)

All twelve planetary phase traces are complete. Both builds recorded zero planet draws during every hidden interval. [Baseline](evidence/intelligence/baseline/planetary/) · [Candidate](evidence/intelligence/candidate/planetary/)
