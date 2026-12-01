# Development checkpoints
Branch: `base-02-galaxy`. Current checkout identity: `git log -1 --format='%H %s'`. The commit containing a checkpoint identifies its contents. Base 01 is `9fd7906b27f632ba6722e5277437a94d36aca02e` on main.

## Baseline and specification
Inspected tracked source, dependency lock, Astro and hosting settings, existing artwork and portfolio data. Git reported a clean working tree. A fresh production build succeeded. Copied all 38 sections directly from the approved attachment and confirmed with cmp. The preserved production output is used for fixed-viewport comparisons.

## Phase 1 · Foundation
Implemented the exclusively dark, responsive Origin and persistent seeded sky. Separated the obsolete background drawing from the original portrait loop. Preserved original viewport-dependent sampling dimensions, point colors, reconstruction math, pointer and keyboard controls. Built successfully, captured and reviewed the Origin at 1440×900 and 390×844, and compared both canvases and JS-free first frames against Base 01. Both sizes matched pixel-for-pixel. Evidence is under docs/evidence/phase1-*; baseline method is in BASELINE.md. Next implement celestial records and review the seven destinations.
