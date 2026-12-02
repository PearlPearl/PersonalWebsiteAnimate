# BASE 02.1 — COSMIC IMMERSION
## Codex refinement master specification

Repository: https://github.com/PearlPearl/PersonalWebsiteAnimate
Source branch: `base-02-galaxy`
Proposed refinement branch: `base-02-1-cosmic-immersion`

## 1. Mission and authority
Act as a senior creative developer, motion designer, WebGL engineer, accessibility specialist and performance engineer. Refine the existing Base 02 Galaxy implementation into a cohesive, realistic, immersive personal universe. Do not restart the project or merely add more effects. Space must be the interface, not wallpaper behind a conventional portfolio. Implement actual changes, validate them visually and technically, and preserve working functionality.

Read AGENTS.md, docs/GALAXY_SPEC.md (all 38 sections), architecture, progress, performance, test and asset licensing reports. The original specification remains authoritative except for the narrowly scoped portrait compositing change below. Keep it intact; store this refinement as docs/COSMIC_IMMERSION_SPEC.md. If requirements conflict, preserve identity, accessibility, data integrity and performance; document the conflict rather than silently dropping requirements.

## 2. Owner feedback and source evidence
Owner's primary concern: “the image not blend with the universe it looks like odd . It has to blend with universe . Refer the image not exactly like that just a sample”. The supplied reference shows a luminous cyan point-cloud face surrounded by drifting particles in dark space. It is inspiration for integration, depth, lighting and particle continuity only, NOT a new facial model, replacement portrait, exact composition or asset to copy.

Review evidence: Android Codespaces screen recording `base 2 .mp4` (49.44 seconds), and reference `360_F_2204106414_eJC94Hdpb0in8TQ2w5IZUdZ89EgeHmlE.jpg`. If attached to the Codex task, inspect both; otherwise use this documented review and request the reference only if essential. Do not assume the attachments are already in Git. Do not publish the recording or reference without permission.

## 3. Complete prior visual review
The recording shows a dark portfolio with cyan portrait, serif headings, four planets in a horizontal row, engineering skills, experience columns, engineering contributions, nebula, satellite, project detail overlay and observatory settings. The visual foundation is good, but the overall experience resembles a conventional portfolio over a space background. The phone recording shows multiple sections simultaneously and small controls/text; verify whether desktop-site mode, browser zoom or viewport configuration contributed before diagnosing responsive CSS.

| Area | Subjective review score | Observation |
|---|---:|---|
| Galaxy background | 6/10 | Needs more depth and atmosphere |
| Face integration | 4/10 | Appears disconnected from environment |
| Planet appearance | 7/10 | Good textures; conventional arrangement |
| Spatial immersion | 4/10 | Ordinary scrolling website feel |
| Typography | 6/10 | Elegant but small in mobile recording |
| Data representation | 5/10 | Celestial concept only partially realized |
| Mobile composition | 5/10 | Resembles scaled-down desktop |
| Premium appearance | 6/10 | Good foundation, needs refinement |

These are design judgments from sampled frames, not measured performance or accessibility results. The recording cannot establish actual FPS, latency, thermal behavior or battery consumption. Reproduce the current implementation and inspect live behavior before changing it.

## 4. Preservation and baseline
Inspect repository status, branch, recent commits, existing tests, deployment configuration and user changes. Record exact Base 01 and completed Base 02 commit SHAs, asset SHA-256 checksums and baseline screenshots. Preserve both checkpoints; branch from the verified Base 02 tip. Do not overwrite unrelated changes, force push, merge into main, delete branches or deploy to production. Reuse a refinement branch only after checking its history. If branch creation is restricted, report it rather than altering the protected baseline.

Run npm ci, npm run check, npm run build and existing tests using supported Node version (verify package requirements). Capture baseline desktop/mobile views and cold/warm performance. Keep all existing public content, links, SEO, native scrolling, hybrid navigation, settings, fallbacks and original portrait interactions. Do not invent professional data, skill ratings, employers, metrics, email, LinkedIn or résumé links. Preserve confidentiality.

## 5. P0 — Original face as part of the universe
The face should appear to emerge from the same stardust that fills the scene, not as an image pasted over it. Preserve the original portrait source files byte for byte, recognizable facial geometry, glasses, beard, expression, proportions, silhouette and core particle reconstruction. Do not generate a new face, replace it with the reference face, use a generic human mesh or change identity. Keep Attract/Repel, pointer, touch, keyboard controls and static first-frame fallback.

The prior pixel-perfect requirement is revised ONLY for Base 02.1 final compositing: surrounding particles, edge transitions, subtle lighting and color harmony may differ. Keep original core renderer/particle sampling and settled facial geometry equivalent; if refactoring is required, prove equivalence. Do not weaken preservation tests indiscriminately. Compare original assets by hash, isolated core portrait under controlled settings and final composited screenshots separately. Retain an original reference capture for identity review. Changes beyond this narrow scope require owner approval.

Implementation requirements:
- Inspect canvas alpha, opaque clears, CSS backgrounds, stacking contexts, blend modes, clipping and asset black backgrounds. Remove visible rectangular rendering boundaries or contrasting backplates without destroying facial detail.
- Use transparent compositing or an equivalent efficient technique; verify actual browser output and avoid double blending, washed-out highlights and black halos.
- Align cyan/blue lighting and exposure with the surrounding starfield. Preserve recognizable eyes, glasses, nose, mouth and beard; avoid overexposure, aggressive bloom or excessive opacity reduction.
- Add a soft density transition around the silhouette using a separate peripheral particle layer; do not blur or erase the core face. Use seeded, bounded particle positions and smooth opacity falloff rather than a visible ring or uniform halo.
- Introduce subtle peripheral drift, dispersion and reassembly; some dust should appear to join and leave the face naturally. Keep core particles stable at rest and preserve existing interaction reconstruction.
- Coordinate nearby cosmic dust with portrait interaction through a lightweight shared input signal. Attraction/repulsion should feel locally connected to the environment without moving the entire universe or corrupting core portrait behavior.
- Render foreground and background dust at different apparent depths, speeds and sizes. Keep foreground particles sparse and never obscure eyes or text. Use restrained depth cues rather than expensive full-screen blur.
- Maintain continuity across resize, scroll, quality changes, static mode and first paint. No flickering, visible canvas seam, blank first frame or sudden identity change.
- Static fallback must retain recognizable original identity and visually coherent space composition; do not require WebGL for the portrait.

Acceptance: at desktop and mobile sizes, the face looks naturally embedded in space; no visible rectangular panel, hard cutout or artificial halo; owner can recognize the same face immediately. Show before/after screenshots and interaction recordings where available. Owner visual approval remains a release gate.

## 6. P0 — Persistent galaxy depth and atmosphere
Keep one persistent coordinate system and background renderer. Use four coordinated depth groups: nearly stationary distant galaxies, slowly drifting nebula layers, continuously moving multidirectional stars, and sparse foreground cosmic dust with depth/parallax. Retain occasional restrained cosmic events from the original specification. Use consistent directional lighting, deep black space, natural blue/violet tones, realistic dust and controlled highlights. Avoid uniform wallpaper, tiled seams, obvious repeating loops, cartoon effects, excessive neon, high-speed star streaks and distracting flashes.

Use optimized textures, batched particles, seeded distributions and bounded movement. Maintain continuity between sections, including camera transitions and idle periods. When motion is enabled and the document visible, particles continue moving even without input. Calm mode slows motion; Static disables nonessential motion. Do not introduce background videos or costly volumetric simulations. Simulate atmospheric depth efficiently with layered textures and gradients. Keep text legible with localized contrast treatment, not large opaque panels that disconnect the universe.

## 7. P0 — Dedicated mobile composition
Investigate actual viewport meta, browser desktop mode, CSS breakpoints, zoom, device pixel ratio and layout before changes. Build mobile-first compositions, not scaled-down desktop columns. Origin should give the original face meaningful prominence, with readable introduction and primary action below or alongside as space permits. Major destinations should occupy meaningful screen space without forcing every scene to be exactly one viewport tall. Preserve native scrolling; no forced snapping or scroll traps. Avoid large empty gaps, tiny controls and horizontal overflow.

Use responsive type, comfortable line lengths, 44×44 CSS px interactive targets, clear focus, safe-area insets and sensible dynamic viewport units. Use readable body text (initial target around 16 CSS px, adjusted for font and context). Collapse navigation into an accessible compact control; keep map, motion and graphics settings discoverable. Project detail overlays must fit mobile screens, allow content scrolling and have an obvious close action. Support portrait and landscape orientation, 320px and wider, tablets and desktops. Preserve pinch zoom and browser accessibility settings. Touching portrait/objects must not block normal page scrolling. Reduce visual workload on mobile, not content or functionality.

## 8. P1 — Projects as a spatial planetary system
Replace the rigid horizontal row of four planets with a coherent spatial composition. Preserve the existing projects and good textures. Use varied depth, apparent scale, orbital paths, positions, natural lighting and restrained rotation. Do not imply importance or proficiency through size unless supported by data. Keep labels legible, hit targets accessible and direct access to all projects. On narrow screens use a responsive spatial arrangement with a clear accessible list alternative; do not force tiny planets or horizontal page overflow.

Selected planet uses existing selective 3D where supported; distant planets use lightweight 2.5D. Use natural surface texture, day/night boundary, atmospheric rim and consistent light direction. Technology moons orbit with believable bounded speeds, spacing and axial tilt; no expensive astrophysics simulation. Selecting a planet should feel like approaching a world: continuous camera travel, depth change, nearby objects receding, then readable HTML project details. Selecting moons reveals actual technology context. Preserve previous/next, return, Escape, deep links and focus restoration. Do not turn the experience into a carousel of ordinary cards.

## 9. P1 — Cinematic camera and hybrid navigation
Retain normal scroll, direct links and galaxy map. Use shared universe coordinates and a single navigation state model: idle/exploring → selected → traveling → focused → returning; redirect from any active transition. Coordinate scroll observer, explicit navigation, URL/history and camera so they cannot fight. New actions interrupt previous animations; browser back/forward and deep links remain correct. Avoid history spam from passive scroll. Use subtle perspective/parallax, object approach and departure, not generic zoom on entire HTML sections. Keep reading stable. Initial timing targets: hover 200ms, reveal 350ms, approach 900ms, destination 1200ms, map return 800ms; tune after testing. Reduced motion uses immediate or gentle alternatives. No mandatory intro, scroll hijacking, aggressive zoom or motion blur.

## 10. P1 — Living technical constellations
Replace menu-like presentation with meaningful spatial constellations of labeled stars and thin illuminated connections. Each domain has a recognizable arrangement; select a star to reveal actual professional usage, related projects and explored-versus-professional status. Keep keyboard and touch equivalents and readable semantic HTML. Animate subtle pulses and connections only; avoid busy flashing, arbitrary skill percentages and inaccessible canvas-only content.

## 11. P1 — Career as a cosmic journey
Replace conventional experience columns with a continuous luminous trajectory and chronological waypoints. Use existing dates, responsibilities and contributions. Reveal milestones as visitors approach while keeping the full timeline accessible without animation. Do not invent dates or employers. Maintain readable content, reverse scrolling and direct navigation. Use efficient SVG/Canvas/GSAP rather than complex 3D for the path.

## 12. P1 — Achievements as stellar events
Give each verified engineering contribution a distinct radiant star or restrained supernova-remnant representation. Reveal problem, contribution, solution and verified impact where available. Do not invent outcomes or metrics. Use slow subtle energy pulses, not repeated explosions. Keep content readable and meaningful in Static mode.

## 13. Research, nebula and engineering asteroids
Retain The Unknown and existing nebula artwork as appropriate. Integrate research, experiments and LifeHub concept only as supported by existing data. Distinguish future concepts from completed work. Represent engineering notes through selectable lightweight asteroids with accessible technical details. Maintain spatial continuity and avoid decorative clutter or unnecessary new destinations.

## 14. P1 — Typography and premium visual composition
Retain elegant editorial typography where appropriate, but increase reading comfort on mobile. Establish a consistent hierarchy, contrast, spacing and alignment. Use restrained labels with conventional section names alongside creative names. Reduce unnecessary borders, card grids and dashboard-like chrome. Give the universe breathing room without wasting space. Ensure all professional content is quickly discoverable by recruiters and readable without exploring every animation. Preserve dark-only palette and original identity.

## 15. P2 — Communication station
Retain existing satellite and verified links. Integrate it into the shared environment with gentle drift, restrained signal pulses and believable lighting. Make it feel operational rather than an isolated illustration. Keep conventional contact labels, accessible links and semantic footer. Add no unverified contact information; missing LinkedIn/email/résumé remain documented pending owner input.

## 16. P2 — Digital companion
After P0/P1 stability, refine the optional companion from a header icon into a small realistic exploration spacecraft/drone near a reserved screen edge. Use lightweight sprite or existing selective rendering, metallic body and subtle cyan optical light. State machine: idle/resting, following destination, observing selected object, guiding next destination, disabled. Use bounded movement, no continuous expensive pathfinding, no overlap with face, text, controls or safe areas. Never intercept scrolling; explicit activation may navigate. Preserve disable control and preference persistence. Calm/Static alternatives, pause hidden/offscreen work. No chatbot, external AI API or heavy model. If performance is threatened, keep existing lightweight companion and document deferral.

## 17. Architecture and rendering discipline
Retain Astro, TypeScript, GSAP and existing selective Three.js architecture where appropriate. Reuse current modules and shared renderer; do not add a full game engine or rewrite as a heavy SPA. Keep semantic HTML separate from visual layers. Use one shared universe coordinate system, coordinated lifecycle and bounded caches. Preserve independent portrait loop if necessary for identity; avoid redundant frame loops. Batch particles, avoid per-frame allocations and DOM layout reads/writes, dispose geometries/materials/textures and listeners. Lazy-load expensive active scenes. Handle WebGL context loss, initialization/shader failures, missing textures, failed imports and storage failures with bounded recovery and accessible 2.5D/static fallbacks. No blank screens or infinite retries.

## 18. Strict performance and regression budgets
All original Section 21 and 35 targets remain in force. Prior repository-reported laboratory results are reference points, not independently verified: initial JS gzip 37.3 KB, desktop/mobile transfer 546/517 KB, deferred assets 1.66 MB, desktop/mobile LCP 0.596/0.316 s, CLS 0.0072/0; throttled mobile CLS reportedly 0.098. Re-measure baseline using identical conditions before comparing.

| Metric | Maximum budget or target |
|---|---|
| Initial compressed JS excluding deferred 3D | <200 KB |
| Initial page transfer including portrait | <1 MB |
| Cumulative deferred galaxy assets | <5 MB |
| New WebGL renderers | Maximum one shared renderer; reuse existing |
| Capable-device frame rate | 60 FPS (~16.7 ms/frame) |
| Low-powered fallback | Stable 30 FPS (~33.3 ms/frame) |
| LCP | ≤2.5 s |
| CLS | ≤0.1 |
| INP | ≤200 ms |
| Touch targets | ≥44×44 CSS px |

These are ceilings, not permission to inflate the existing efficient build. Aim to retain or improve Base 02 measured performance. Report all regressions, quantify cause and resolve or seek explicit approval for justified exceptions before release. Do not hide essential resources as deferred. Report compressed/uncompressed sizes, cold/warm transfers, frame-time percentiles, dropped frames, long tasks, memory trends, CPU/GPU where measurable and interaction latency. Synthetic interaction metrics are not field INP. Document hardware, browser, viewport, DPR, throttling, graphics mode, duration and repeated runs.

Keep automatic adaptive quality and manual Eco/Balanced/Ultra profiles. Starting particle budgets 400/1500/4000 and DPR caps 1/1.5/2 are tunable; preserve portrait core. Reduce peripheral effects, texture resolution and active 3D complexity first. Use hysteresis/cooldowns to avoid quality oscillation. Keep graphics and motion independent. Pause hidden-tab rendering and offscreen expensive scenes; cap Eco FPS, reduce idle workload while preserving visible continuous drift when enabled. Use observable performance signals, not assumed thermal/battery sensors. Test sustained sessions and repeated navigation for leaks. No heavy background videos, thousands of animated DOM nodes, unnecessary dependencies or full-screen post-processing by default.

## 19. Accessibility, resilience and data integrity
Retain WCAG 2.2 AA target, semantic headings, keyboard navigation, visible focus, accessible names, contrast, text alternatives, focus trapping/restoration in dialogs, Escape, Enter/Space, touch equivalents and normal links. Canvas/WebGL must not be the only way to access information. Respect OS reduced-motion by default; persist explicit Cinematic/Calm/Static and graphics preferences. Provide usable content without JS/WebGL. Avoid flashing, forced animation and obstructive overlays. Keep existing public data and SEO intact. Use local original/procedural/licensed optimized assets and document provenance; do not copy the sample image into production.

## 20. Implementation order and checkpoints
1. Baseline and branch protection; record source evidence and actual viewport behavior.
2. P0 face compositing, persistent galaxy depth and mobile Origin. Validate identity and performance before proceeding.
3. P0 responsive layouts throughout, then P1 planetary system and coordinated camera/navigation.
4. P1 constellations, career trajectory, stellar events, research/asteroids and typography.
5. P2 communication station and optional companion only after core stability.
6. Full optimization, regression testing, visual refinement and handoff.

Make meaningful commits after validated milestones. If interrupted, leave a buildable state, update exact resume instructions and do not claim completion. Do not wait for approval on minor implementation choices; request approval for identity changes, budget exceptions, external publishing or destructive changes.

## 21. Mandatory testing and visual review loop
For every scene: implement → capture desktop/mobile screenshots → inspect actual rendered images → compare with baseline and creative goals → profile → refine and retest → commit. Build success alone is insufficient. Use browser automation where available, deterministic seeded effects and fixed viewport/DPR/motion for regression comparisons. Do not update baselines to conceal regressions. Capture full-page and individual scene views, before/after portrait composites, portrait-only comparison, interaction states, map, settings and fallback modes. Record short interaction clips where possible.

Test production build, type checks, existing suite, console errors, links/assets, accessibility scans and manual keyboard/touch checks. Test 320/360/390/412/768/1024/1440 CSS px widths and representative larger desktop, landscape, zoom, slow network, first paint, native scroll, portrait Attract/Repel/reconstruction, project/moon/star selection, trajectory, achievements, map, direct links, history, rapid redirects, Escape, focus restoration, settings persistence, reduced motion, no JS/WebGL, context loss, resize/orientation, hidden tab, repeated visits and resource cleanup. Verify original assets hashes and original core portrait behavior; distinguish expected compositing changes from identity regressions.

Physical Android testing is particularly important because the owner develops on mobile. Test iPhone where available and sustained battery/thermal behavior on physical devices. If unavailable, explicitly mark not run and provide reproducible owner testing instructions. Never claim physical-device or production metrics from emulation or screen recordings.

## 22. Release acceptance gates
- Base 01 and completed Base 02 remain independently recoverable; source assets unchanged.
- Same recognizable face, seamlessly integrated with the surrounding universe, no visible cutout or canvas seam, existing interactions intact.
- Continuous layered particle movement when enabled, coherent spatial depth and realistic dark atmosphere.
- Projects feel like worlds rather than thumbnail cards; skills, experience and achievements are meaningful celestial representations.
- Mobile feels intentionally designed, with readable text, usable controls and native scrolling.
- Hybrid navigation is accessible, reversible and interruptible; all information remains available without animation.
- Performance budgets met or exceptions explicitly approved; no unaddressed regressions, leaks or blocking errors.
- Original content and verified links preserved; no fabricated claims.
- Build and relevant tests pass, evidence and limitations documented.
- Owner personally approves visual experience and physical mobile behavior before production release. Do not claim owner approval or deploy automatically.

## 23. Persistent documentation and final handoff
Preserve original docs/GALAXY_SPEC.md. Add docs/COSMIC_IMMERSION_SPEC.md and update AGENTS.md with scoped precedence, docs/IMPLEMENTATION_PROGRESS.md, docs/ARCHITECTURE.md, docs/PERFORMANCE.md, docs/TEST_REPORT.md and docs/ASSET_LICENSES.md. Include exact baseline/refinement commit SHAs, portrait checksums, test commands, before/after evidence, known limitations, budget deltas, remaining tasks and next-session instructions. Distinguish implemented, verified, pending and blocked work.

Deliver working refinement branch, meaningful commits, updated README, architecture and compositing explanation, screenshots for every destination, mobile/desktop comparison, test and performance reports, preservation evidence, and a browser-accessible preview if the existing authorized environment supports it. Provide Codespaces port-forwarding instructions if needed; do not expose secrets, make private ports public or deploy externally without approval. Request owner visual feedback before release. No merge into main or production deployment.

## 24. Execution directive
Begin by inspecting the repository and recording the completed Base 02 checkpoint. Proceed with actual implementation, not just a plan. Prioritize P0 portrait integration, galaxy depth and mobile composition over extra features. Keep the original face recognizable and the website lightweight. The desired outcome is a personal universe where identity emerges from stardust, projects exist as worlds, knowledge forms constellations and experience becomes a journey through space. Quality and evidence matter more than the number of effects.
