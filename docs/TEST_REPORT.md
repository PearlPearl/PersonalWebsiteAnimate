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
