# Development checkpoints
Branch: `base-02-galaxy`. Current checkout identity: `git log -1 --format='%H %s'`. The commit containing a checkpoint identifies its contents. Base 01 is `9fd7906b27f632ba6722e5277437a94d36aca02e` on main.

## Baseline and specification
Inspected tracked source, dependency lock, Astro and hosting settings, existing artwork and portfolio data. Git reported a clean working tree. A fresh production build succeeded. Copied all 38 sections directly from the approved attachment and confirmed with cmp. The preserved production output is used for fixed-viewport comparisons.

## Phase 1 · Foundation
Implemented the exclusively dark, responsive Origin and persistent seeded sky. Separated the obsolete background drawing from the original portrait loop. Preserved original viewport-dependent sampling dimensions, point colors, reconstruction math, pointer and keyboard controls. Built successfully, captured and reviewed the Origin at 1440×900 and 390×844, and compared both canvases and JS-free first frames against Base 01. Both sizes matched pixel-for-pixel. Evidence is under docs/evidence/phase1-*; baseline method is in BASELINE.md. Next implement celestial records and review the seven destinations.

## Phase 2 · Celestial records
Built all seven regions from the existing public content. Projects, moons, skill stars, waypoints, contributions, notes, LifeHub and GitHub have semantic HTML representations. Reviewed six new desktop/mobile scene pairs (phase2-*). Four distinct procedural spheres share directional light. The map and focused 3D view are the next checkpoint.

## Phase 3 · Hybrid navigation
Added a typed route controller with stable regions, interruptible GSAP camera travel, scroll tracking, explicit object/atlas dialogs, meaningful history and focus restoration. Focused planets lazily share one WebGL canvas. Desktop and mobile origin/map/object axe scans passed, together with history, keyboard, settings, resize, deep links and JavaScript/WebGL fallbacks. Reviewed map and focus screenshots at both sizes. The next pass concerns orbital motion, reveal timing and final resource tests.

## Phase 4 · Cinematic polish
Added 64-longitude, directionally lit planetary turntables, analytic orbiting moons, subtler region typography reveals and a focused 900 ms approach. Distant labels retain stationary hit targets. Reviewed motion and moon selections at both sizes. The rendering test observed time-varying sky pixels, a frozen static sky, successful WebGL recovery after forced context loss and ten return visits per size. All six navigation axe samples passed. Next profile costs, slow-network behavior and the optional companion.

## Phase 5 · Performance and accessibility
Added reproducible transfer budgets, cold/warm timing, navigation, accessibility, context-loss, visibility, throttled touch and resize checks. Desktop and mobile portrait comparisons passed again. Locally throttled mobile navigation passed at 4× CPU slowdown, 100 ms latency and 1.6 Mbps down. Added an idle frame cap and gated turntable downloads on the actual projects destination. Reviewed Eco/mobile and static/desktop Origin and object-focus evidence. Next enable the opt-in drone and rerun the full journey.

## Phase 6 · Optional companion
Added an opt-in metallic optical drone in a reserved header slot. It follows the destination, observes focused objects, guides to the next region, rests while reading, and suspends with the document. Tested its 44 px hit area, independent persistence/disable, static mode, and navigation at 320, 390 and 1440 px. Reviewed both header captures. The final scene review identified a hard nebula edge and fragment scrolling inside the mobile dialog; these received a final refinement pass before refreshing the visual reference candidates.
