# MASTER IMPLEMENTATION SPECIFICATION
## BASE 02 — GALAXY: A PERSONAL UNIVERSE

### 1. Role and objective
Act as a senior creative developer, frontend architect, WebGL graphics engineer, motion designer, UI/UX specialist and web performance engineer. Transform my existing animated personal portfolio into a premium, realistic, cinematic and interactive space-themed personal universe.

Repository: https://github.com/PearlPearl/PersonalWebsiteAnimate

Version: Base 02 — Galaxy. Experience: GALAXY — A Personal Universe.

**Space is not the decoration. Space is the interface.** Every meaningful category of portfolio information must have an appropriate celestial representation. Deliver exceptional creative quality, engineering discipline, visual consistency, accessibility and performance, not merely a conventional portfolio with a space background.

## 2. Mandatory repository inspection
Before changes, inspect the complete repository, README, package configuration, Astro configuration, deployment configuration, content, scripts, components, styles and assets. Understand portrait rendering and interactions; identify reusable functionality. Run the existing build, record errors and warnings, and establish visual and performance baselines where browser testing is available.

Pay particular attention to `src/pages/index.astro`, `src/content/portfolio.ts`, `src/scripts/field.ts`, `src/scripts/site.ts`, `src/styles/portfolio.css`, `src/components/`, `public/art/`, `package.json`, and `.openai/hosting.json`. Verify the actual current state rather than assuming it has remained unchanged.

## 3. Critical preservation requirements
### 3.1 Preserve Base 01
- Keep the original implementation independently recoverable, buildable and deployable.
- Create a separate development branch `base-02-galaxy`, or reuse it after verifying its purpose.
- Preserve main. Never force-push, delete branches, rewrite history, merge into main or deploy to production without explicit approval.
- Preserve deployment configuration unless a documented change is necessary.

### 3.2 Preserve the original face — highest priority
Do not regenerate the face, replace it with AI artwork, change facial features, source, proportions, colour, particle distribution or visual identity, or substitute a planet, astronaut, robot or generic face.

Preserve existing portrait assets, particle sampling, positions and reconstruction, Attract and Repel modes, pointer and touch interactions, static first-frame fallback, animation behaviour and keyboard-accessible controls. The environment may respond to the face, but the portrait must remain visually and functionally equivalent to Base 01. If the background and face share code, isolate background functionality carefully. Verify with before-and-after screenshots and interaction testing.

### 3.3 Preserve portfolio information
Use existing portfolio data as the source of truth. Do not invent experience, projects, employers, qualifications, certifications, business impact, performance improvements, achievement metrics or technology proficiency. Distinguish professional usage from exploration. Preserve public-facing information and valid links; never expose confidential professional information or private project details.

## 4. Confirmed creative direction
Realistic cinematic space; hybrid navigation; exclusively dark theme; selective real 3D combined with cinematic 2.5D. Draw inspiration from realistic astronomical photography, physically believable planetary lighting, Interstellar-like atmosphere, premium editorial typography, minimal scientific visualization and elegant spatial navigation. Do not reproduce copyrighted movie assets or protected artwork. Use original, procedural, generated or appropriately licensed assets.

The experience should be sophisticated, mysterious, peaceful, technically impressive and professional. Avoid cartoon planets, generic illustrations, excessive neon, gaming dashboards, excessive glassmorphism, conventional rectangular card grids, heavy borders, clutter, unnecessary futuristic text effects, aggressive animation and template-like compositions.

## 5. Visual design system
Initial tokens: Void `#020308`; Deep space `#080F20`; Nebula `#29234D`; Energy cyan `#72DFFF`; Starlight `#E4ECF8`. Introduce natural planetary colours as appropriate. Use deep black space, realistic stars, subtle blue/violet nebulae, cosmic dust, atmospheric rim lighting, natural shadows, fine orbital paths, controlled bloom-like highlights and convincing depth. Use expressive display typography and highly readable professional content with sufficient contrast.

## 6. Persistent living universe
Create one continuous environment, not unrelated section images. Maintain a persistent renderer and visual continuity during scrolling and direct navigation.

Layers:
- Distant galaxies: almost stationary, immense depth.
- Nebula clouds: very slow drift, subtle opacity/depth variation, optimized textures or procedural rendering.
- Distant stars: continuous slow movement, natural brightness variation, subtle twinkling without flashing.
- Cosmic dust: continuously drifting at varied speeds, directions, sizes and depths.
- Nearby objects: subtle rotation, orbital movement and depth-dependent parallax.
- Foreground particles: gentle pointer/camera response, never obstruct text.
- Occasional cosmic events: restrained shooting stars or comet trails at randomized intervals.

When motion is enabled, particles must move even when idle and persist across destinations without resets. Avoid static wallpaper-only solutions, heavy background videos and short obvious loops. Keep motion calm while reading and more cinematic during travel. Respect reduced motion and suspend rendering when the document is hidden.

## 7. Celestial information architecture
| Information | Representation |
|---|---|
| Personal identity | Original particle face |
| Professional introduction | Origin region |
| Individual projects | Planets |
| Project technologies | Orbiting moons |
| Technical skills | Stars |
| Skill categories | Constellations |
| Career experience | Cosmic trajectory |
| Career milestones | Celestial waypoints |
| Achievements | Radiant stars and stellar events |
| Engineering notes | Asteroid field |
| Research and experiments | Nebula |
| Future ideas | Unexplored celestial objects |
| GitHub and LinkedIn | Communication satellites |
| Email | Communication channel |
| Résumé | Mission archive |
| Navigation | Interactive galaxy map |

Objects must meaningfully correspond to actual data. Size, brightness and distance must not imply proficiency, importance or ranking unless supported by data. Preserve conventional labels alongside creative terminology.

## 8. Scene 01 — The Origin
Desktop: professional introduction and primary actions left; original interactive particle face right; continuous galaxy behind both; subtle orbital paths, balanced negative space, minimal persistent navigation and clear invitation to explore.

Mobile: prominent original face, introduction below or alongside depending on width, touch-friendly controls, clear actions and responsive spacing/typography.

Show meaningful content immediately, preserve static first frame, initialize animations progressively, retain Attract/Repel, optionally let nearby dust respond without changing the face, maintain background motion and direct access to projects, experience and contact. No mandatory splash screen, loading sequence or introduction video.

## 9. Scene 02 — Project planetary system
Every existing project becomes a distinct realistic planet with unique surface texture, atmosphere, lighting, slow axial rotation, readable label, clear affordances and relevant technology moons.

Discovery: display identifiable project planets; use lightweight 2.5D representations for distant or inactive planets.

Approach: selecting a planet triggers smooth interruptible camera travel, focuses the planet, reduces competing visuals, reveals project information and updates navigation state and URL as appropriate.

Exploration: use real 3D for the active planet where performance permits. Accessible HTML presents existing project title, purpose, business context, responsibilities, architecture, technologies, technical challenges, engineering decisions, solutions, verified outcomes and links. Only display supported fields. Selecting a technology moon reveals relevant technology information.

Departure: previous/next project, return to planetary system, direct destination navigation and Escape to close focused view. Never trap users in a scene or animation.

## 10. Scene 03 — Technical constellations
Group technologies into meaningful constellations using actual data: backend, frontend, databases, cloud/infrastructure, development tools, architecture/integrations as appropriate. Use thin lines, subtle glow, clear labels, accessible controls and restrained animation. Selecting a star reveals technology name, professional usage, associated projects, practical experience and professional-versus-exploratory status. No invented percentages or scores. Provide touch and keyboard equivalents, not hover-only information.

## 11. Scene 04 — Career trajectory
A luminous comet-like trail connects chronological career milestones. Scrolling brings the next waypoint into focus and reveals experience, responsibilities and engineering contributions while maintaining background continuity and connected previous milestones. Use existing dates and information. Keep the timeline understandable without animation.

## 12. Scene 05 — Stellar events
Achievements become radiant stars, stellar events and subtle supernova-inspired visuals. Selection reveals original challenge, contribution, engineering solution, verified outcome and business impact where available. Use restrained energy pulses, not flashing explosions. Never fabricate quantitative results or fill missing achievement data with invented content.

## 13. Scene 06 — The Unknown
Realistic nebula region for research, personal interests, engineering experiments, AI exploration, personal projects and future ideas. Use existing data. Distinguish exploratory ideas from completed projects: distant objects for unexplored ideas and more defined objects for completed experiments. Never present planned work as completed professional achievement.

## 14. Engineering asteroid field
Represent engineering notes, technical challenges and architecture observations as meaningful asteroids. Integrate into projects or research rather than creating unnecessary destinations. Selection reveals readable information. Avoid numerous complex asteroid models.

## 15. Scene 07 — Communication station
Replace conventional footer appearance with a cinematic station. Existing verified GitHub, LinkedIn, email, résumé and other professional links become satellites or channels. Use conventional labels alongside creative labels: Establish connection — Contact; Mission archive — Résumé; Engineering network — GitHub. Do not invent URLs or contact details. Preserve accessible underlying footer HTML.

## 16. Hybrid navigation system
Three mechanisms share one coordinated state model.

A. Cinematic scroll: Origin → Projects → Skills → Career → Achievements → The Unknown → Communication. Reverse naturally on upward scrolling. Never hijack native scrolling or require mandatory snapping/long pinned sections.

B. Direct navigation: persistent minimal conventional labels, short camera transition, active destination state, consistent URL/history, deep links, back/forward support and functionality without animations.

C. Interactive galaxy map: expandable spatial map with all available destinations, current location, direct selection, return to origin, celestial symbols and touch/keyboard/pointer support. Not merely a decorative sitemap.

## 17. Camera and interaction behaviour
Unified controller supports smooth interpolation, depth parallax, controlled zoom, destination focus, reversible and interruptible travel, reduced-motion alternatives. Redirect smoothly if a new destination is selected during travel.

Initial timing targets: hover 200 ms; information reveal 350 ms; planet approach 900 ms; destination transition 1,200 ms; map return 800 ms; planet rotation 60–120 seconds; shooting stars randomized 15–40 seconds. Tune as needed.

Idle: drifting stars/dust and slow planet rotation. Pointer: subtle parallax. Hover: gentle highlight and readable label. Selection: focus object and reveal data. Escape: close focused views/overlays. Touch: equivalent controls and native scrolling. Keyboard: logical focus order, Enter/Space activation, visible focus. Avoid camera shake, aggressive zoom, motion blur, repeated hyperspace effects, uninterruptible sequences and movement while reading.

## 18. Rendering architecture
Selective 3D + cinematic 2.5D. Retain Astro and GSAP where appropriate. Use TypeScript. Three.js is preferred for selective 3D, subject to compatibility and bundle evaluation. No full game engine or heavyweight single-page 3D rebuild.

| Component | Rendering |
|---|---|
| Original portrait | Existing renderer, preserved |
| Active planet | Real 3D/WebGL where supported |
| Selected moons | Lightweight selective 3D |
| Distant planets | Optimized 2.5D textures/sprites |
| Nebula | Layered textures/procedural effects |
| Stars/dust | Batched Canvas/WebGL |
| Constellations | SVG/Canvas |
| Career trajectory | SVG/GSAP |
| Asteroids | Sprites/instancing/procedural |
| Communication station | Optimized 2.5D unless 3D justified |
| Content/navigation | Semantic accessible HTML |

Avoid unnecessary WebGL contexts; prefer reusable shared renderer. Lazy-load expensive assets, dispose of geometries/materials/textures, avoid leaks, suspend inactive scenes, handle context loss, provide 2.5D fallback and coordinate animation loops. Keep the portrait's independent loop if changing it risks its behaviour.

## 19. Proposed modular architecture
Adapt to actual repository; do not create unnecessary files or duplicate portfolio data.

```
src/
  components/galaxy/
    GalaxyCanvas.astro
    Origin.astro
    Planet.astro
    ProjectSystem.astro
    Constellation.astro
    CareerTrajectory.astro
    StellarEvents.astro
    NebulaRegion.astro
    AsteroidField.astro
    UniverseMap.astro
    CommunicationStation.astro
    GraphicsSettings.astro
    DigitalCompanion.astro
  scripts/
    field.ts
    site.ts
    galaxy/
      engine.ts
      starfield.ts
      particles.ts
      nebula.ts
      camera.ts
      navigation.ts
      scene-manager.ts
      celestial-objects.ts
      performance.ts
      accessibility.ts
      companion.ts
      types.ts
  content/
    portfolio.ts
    universe.ts
  styles/
    portfolio.css
    galaxy.css
  pages/index.astro
public/
  art/
  galaxy/
    textures/
    planets/
    nebula/
    sprites/
```

## 20. Responsive design
Desktop: full cinematic depth, side-by-side content and objects, richer detail, map and pointer parallax. Tablet: adapt composition and rendering complexity, touch-first controls. Mobile: same premium identity, vertically arranged scenes, reduced particle density/resolution, limited expensive 3D, touch-friendly targets, native scrolling, no horizontal overflow or content-obscuring overlays. Test widths from approximately 320px through large desktops.

## 21. Adaptive performance architecture
Mandatory: website must not feel heavy or laggy. Automatically adapt graphics quality based on measured rendering performance, with optional manual overrides.

| Profile | Background particles | DPR cap | Objects | Nebula | FPS target |
|---|---:|---:|---|---|---:|
| Eco | 400 | 1 | Simplified | Single layer | 30 |
| Balanced | 1500 | 1.5 | Selective 3D | Two layers | 60 |
| Ultra | 4000 | 2 | Enhanced selective 3D | Multiple layers | 60 |

Initial estimates only; tune by profiling. Batch particles; avoid thousands of animated DOM elements; use GPU-friendly rendering, avoid per-frame allocations, cache reusable graphics, optimize textures (WebP/AVIF/compressed GPU formats), lazy-load assets, defer Three.js until needed, avoid blocking initial content, limit post-processing, use dynamic resolution, pause offscreen scenes and hidden tabs, avoid repeated layout calculations and dependency growth, respect device constraints and prevent quality oscillation.

Targets: 60 FPS on capable devices, stable 30 FPS fallback, LCP ≤2.5 seconds, CLS ≤0.1, INP ≤200 ms. Measure under documented conditions; never claim unverified results.

## 22. Motion settings
Cinematic: full supported travel, particles, parallax and celestial movement. Calm: slower particles, reduced movement, minimal camera effects, no distracting events. Static: disable nonessential animation while preserving complete design and functionality. Respect OS reduced motion by default, allow explicit overrides, persist preferences locally and keep motion independent of graphics quality.

## 23. Accessibility and usability
Target WCAG 2.2 AA where applicable. Semantic HTML, logical headings, accessible object names, keyboard navigation, visible focus, meaningful alternatives, sufficient contrast, readable sizes, no flashing, reduced-motion support, correct dialog focus management and focus restoration. Provide accessible Canvas/WebGL equivalents; never put essential information exclusively in canvas. Preserve direct links, document structure and usable content without JavaScript/WebGL. Recruiters must access information without learning a space simulation.

## 24. Digital companion — final phase
After core stability, introduce optional compact autonomous exploration drone: realistic futuristic metallic floating body, subtle cyan optical light, minimal mechanical detail. Behaviours: idle floating, follow active destination, observe selected objects, guide towards next destination, rest while visitors read. Never cover content, intercept scrolling, distract from the face or add significant overhead. Easily disabled, respects motion preferences, avoids unnecessary network requests. Lightweight rendering only. No AI chatbot, backend or external AI API unless separately requested. Core portfolio takes priority.

## 25. Asset quality and licensing
Consistent realistic cinematic assets, optimized for web, original/procedural/generated/licensed, no watermarks, documented attribution. Store assets in project rather than unstable external URLs. Avoid unnecessarily large textures; provide lower-resolution/responsive variants. Never modify original portrait assets.

## 26. SEO and professional usability
Preserve/improve titles, descriptions, social metadata, semantic structure, valid links, crawlable content, favicon and identity assets unless justified. Search engines must understand professional information without running galaxy renderer. Professional portfolio first, immersive experience second.

## 27. Implementation phases
1. Foundation: inspect baseline, protect Base 01, branch, preserve face, dark visual system, persistent galaxy renderer and responsive Origin.
2. Celestial data: planets, moons, constellations, career trajectory, achievements, nebula, asteroids, communication station.
3. Navigation: universe controller, coordinated scroll/direct navigation, map, camera transitions, deep links/history and interruptibility.
4. Cinematic polish: textures, lighting, spatial depth, typography, composition, interaction timing and elimination of generic template aesthetics.
5. Optimization: CPU/GPU profiling, adaptive quality, assets, mobile, accessibility, reduced motion, WebGL fallback, loading and interaction fixes.
6. Companion: optional drone, lightweight behaviour, performance and noninterference validation.

Complete and validate each phase before proceeding. Use meaningful milestone commits. If execution limits prevent completion, leave a working repository and document remaining work.

## 28. Testing requirements
Use repository-supported Node/package manager and installation/build/preview workflows. Validate production build, TypeScript, browser console, links/assets, responsive layouts, portrait preservation, Attract/Repel, continuous particles, project/moon/star selection, career/achievement navigation, map, direct navigation, back/forward, deep links, keyboard/touch/Escape, graphics/motion settings, WebGL fallback, hidden-tab suspension, resource cleanup, contact links and résumé access. Use browser automation and screenshots where available. Capture desktop and mobile screenshots; perform visual review, not just build validation. Document tests unavailable in the environment.

## 29. Acceptance criteria
- Base 01 independently recoverable; original face unchanged and interactions functional.
- Consistent realistic dark space; continuous particles when enabled; persistent galaxy continuity.
- Projects as planets, technologies as moons, skills as stars/constellations, career as trajectory, achievements as stellar events, ideas as nebula, contacts as satellites/station.
- Hybrid navigation works; smooth interruptible camera; selective 3D and 2.5D cooperate.
- Polished mobile layouts, readable content, accessible controls, reduced motion, adaptive graphics.
- Production build succeeds; no unsupported claims or confidential information.
- Not a generic space template. Build success alone is insufficient; visual and interaction quality must meet creative direction.

## 30. Final deliverables
Working Base 02 implementation; separate development branch; meaningful commits; updated README; architecture overview; rendering decisions; asset/licensing documentation; desktop/mobile screenshots; build/test results; available performance measurements; accessibility verification; confirmation of portrait preservation; known limitations; remaining work; run/preview instructions. No main merge or production deployment without explicit approval.

## 31. Execution instructions
Do not respond with only a proposal, sample code, mockup or plan. Inspect repository, formulate plan and proceed with actual code changes. Make reasonable technical decisions independently within confirmed requirements; do not repeatedly request approval for minor details. Document limitations and implement the closest appropriate alternative without violating portrait preservation, data accuracy or Base 01 protection. Prioritize quality over quantity of effects. Continuously evaluate against creative direction. Deliver a real living personal universe that visitors remember while understanding my professional capabilities and accessing information without friction.

Begin with repository inspection and Base 01 preservation, then implement Base 02 — GALAXY.

---

## 32. Advanced realistic rendering

Treat visual realism as an explicit acceptance criterion, not simply a choice of colours. Create original compositions rather than copying existing commercial websites or film frames. Use physically inspired lighting and materials within the agreed selective 3D + 2.5D architecture.

- Active planets: use detailed surface textures, terrain variation, appropriate roughness, optional normal maps and cloud layers where justified. Provide convincing day/night terminators, directional illumination, natural shadows, atmospheric scattering or a lightweight rim-scattering approximation. Airless bodies should not have arbitrary glowing atmospheres.
- Use consistent light direction, exposure, colour space and tone mapping across each region, including 2.5D sprites. Avoid flat coloured spheres, excessive bloom, oversaturated neon and inconsistent baked shadows. Rings and moons should have believable occlusion and lighting where feasible.
- Use texture resolution and material complexity appropriate to the visible screen size. Reserve higher-quality shaders for the focused object. Prefer pre-rendered equivalents on constrained devices; do not introduce expensive volumetric ray marching merely for decoration.
- Build depth with distinct foreground, middle-ground and distant layers, realistic star brightness variation, restrained nebula opacity and negative space. Keep text regions quiet and legible. Use original or licensed imagery with documented provenance.
- Preserve the portrait's original colour and rendering pipeline: global tone mapping, bloom, filters or colour grading must not alter the portrait.
- Use cinematic composition and camera choreography: establish the destination from a distance, approach along a coherent path, settle into a readable composition, reveal information, then depart naturally. Avoid merely zooming ordinary HTML sections. No forced travel before information becomes accessible.
- Review lighting and texture fidelity at desktop and mobile sizes; ensure fallback imagery remains visually consistent with active 3D objects. Document rendering approximations rather than claiming scientific accuracy.

## 33. Universe coordinate system and orbital mechanics

Define a shared logical coordinate system for the persistent universe. Assign stable IDs, region coordinates, depth layers, camera anchors and object metadata derived from the existing portfolio source of truth. Separate logical world coordinates from viewport layout and rendering resolution.

- Maintain consistent object positions across scrolling, direct navigation, resizing and quality changes. Use seeded generation for decorative stars and stable object placement; do not randomly regenerate the universe on each section transition.
- Maintain a shared simulation clock for decorative motion, with bounded delta time and safe pause/resume. Do not jump forward after a hidden tab resumes. Keep the portrait's existing timing independent if necessary for preservation.
- Define per-object orbital radius, phase, speed, direction, inclination and axial tilt where relevant. Use lightweight analytic orbits and slow axial rotation rather than expensive gravitational simulation. Avoid collisions and overlapping labels through composition and layout rules.
- Keep planetary and lunar movement visually believable but prioritize readable labels and interaction stability. Use stable accessible HTML hit targets or synchronized projected controls; avoid forcing visitors to chase moving targets.
- Define camera waypoints, travel paths, approach and departure framing, parallax depth factors and responsive camera bounds. Keep scroll progress and direct travel consistent with the same logical map. Preserve spatial continuity without requiring literal astronomical scale.
- Keep background state alive across destination changes; reuse renderers and assets. Allow active scenes to become dormant without losing their logical positions. Static mode freezes nonessential movement and still exposes all destinations.

## 34. Navigation state machine and companion behaviour

Implement a typed, explicit navigation state model with a single authoritative controller. Suggested states: idle/exploring, object selected, travelling, focused view, returning, and suspended. Redirect is an interruptible transition, not a competing animation loop.

- Track active region, selected object ID, camera target, scroll progress, navigation intent, transition token and focus restoration target. Separate navigation state from motion and graphics preferences.
- Define transitions for native scroll, direct links, map selection, object selection, previous/next, Escape, browser back/forward, resize, visibility changes and reduced-motion changes.
- On a new navigation intent, cancel or retarget obsolete tweens and ignore stale callbacks. Avoid feedback loops between scroll observers, URL updates and programmatic scrolling. Do not create a history entry for every scroll frame; use meaningful navigation boundaries and restore deep links on reload.
- Keep normal scrolling available, provide immediate accessible content and ensure Escape closes the appropriate focused view or overlay. Restore focus to the initiating control when appropriate. Handle rapid repeated selections, invalid IDs and interrupted transitions gracefully.
- Test navigation deterministically, including rapid alternating scroll and click, back/forward during travel, resize during focus and motion preference changes mid-transition.

For the optional Phase 6 companion, use a separate lightweight behaviour state machine: disabled, idle, following, observing, guiding, resting and suspended. Define entry/exit conditions, bounded movement and safe screen regions. Give reading, accessibility and user preferences priority over guidance. Avoid covering the face, text, controls or touch targets. Pause or simplify the companion when offscreen, hidden, in static mode or under sustained performance pressure. Do not add a chatbot or external AI service. Keep it optional, independently disableable and deferred until the core experience is stable.

## 35. Strict performance budgets and device-conscious rendering

Use the following initial engineering budgets, in addition to the existing Section 21 targets. Measure Base 01 first. If the unchanged portrait or existing essential content makes a budget infeasible, document the baseline, quantify the delta and propose a justified exception rather than altering the face or silently relaxing the target.

| Metric | Initial budget / target |
|---|---|
| Initial compressed JavaScript, excluding deferred 3D | Under 200 KB |
| Initial page transfer, including essential assets | Under 1 MB |
| Deferred galaxy assets, cumulative transfer | Under 5 MB |
| New WebGL renderer instances | Maximum 1 shared renderer |
| Desktop frame time at 60 FPS | Approximately 16.7 ms |
| Mobile fallback frame time at 30 FPS | Approximately 33.3 ms |
| Interactive touch target | At least 44 × 44 CSS px |
| LCP | ≤ 2.5 seconds |
| CLS | ≤ 0.1 |
| INP | ≤ 200 milliseconds |

- Report compressed transfer sizes and uncompressed bundle sizes separately; distinguish initial from deferred requests and cached from cold loads. Include existing portrait resources in total transfer accounting. Do not hide costs by moving essential assets into a nominally deferred chunk.
- Lazy-load selective 3D and texture variants; use one shared renderer, bounded texture caches and explicit disposal. Avoid allocating large objects per frame. Limit DPR, post-processing, draw calls and texture memory. Preserve the existing portrait renderer independently if required.
- Measure frame-time distributions, dropped frames, long tasks, memory trends and load metrics rather than relying solely on average FPS. Record browser, device, viewport, throttling, graphics profile and test duration. Use repeatable cold and warm runs. Distinguish laboratory measurements from real-user field metrics; do not claim field INP from a synthetic proxy.
- Adapt quality using sustained frame-time measurements, hysteresis and cooldowns. Reduce resolution, particles, effects and active 3D complexity before sacrificing responsiveness. Never change the portrait's appearance to meet a galaxy budget.
- Be battery- and thermal-conscious: pause hidden-tab work, suspend offscreen expensive scenes, cap frame rates in Eco mode, reduce GPU load during prolonged idle and avoid unnecessary wakeups. Use observable performance signals rather than assuming access to battery or thermal sensors. Continuous particles remain visible when motion is enabled and the page is visible.
- Test representative low-powered mobile devices where available, not just desktop emulation. Record unavailable physical-device or thermal tests as limitations. Maintain a usable static and 2.5D fallback.
- Add repeatable budget checks to the build/test workflow where practical. Treat regressions as issues to resolve or explicitly document before marking a phase complete.

## 36. Regression testing, preservation evidence and error recovery

Before modifying the repository, record the Base 01 branch and exact commit SHA, working-tree status, baseline build results, and portrait asset SHA-256 checksums. Preserve any existing user changes; do not overwrite unrelated work. Record baseline portrait screenshots at fixed viewport sizes, device pixel ratios and controlled interaction states where possible.

- Verify original portrait asset checksums after implementation. Compare portrait-only captures or masked regions so the new background does not invalidate the comparison. Use deterministic timing or stable settled frames where possible; account for legitimate antialiasing differences. Verify face shape, colour, particle distribution, reconstruction, static first frame, pointer/touch and keyboard Attract/Repel interactions. Asset equality alone is insufficient to prove behavioural preservation.
- Add automated visual regression coverage where supported, using fixed viewport, seeded decorative state, controlled motion and documented tolerances. Cover Origin, project focus, constellations, career, achievements, nebula, communication station, map, mobile layouts and fallback modes. Do not update baselines merely to conceal regressions.
- Add functional tests for navigation state, deep links, history, rapid redirects, focus restoration, motion and graphics persistence, responsive layout, renderer lifecycle and portfolio data mapping. Check for broken assets, console errors, accessibility violations and resource leaks after repeated scene visits.
- Handle renderer initialization failure, unavailable WebGL, context loss/restoration, shader compilation errors, missing or corrupt textures, asset loading timeouts and failed deferred imports. Fall back to optimized 2.5D or static artwork and keep semantic content and navigation usable. Avoid infinite retries; use bounded recovery and dispose failed resources.
- If a texture or object fails, preserve its label and information with a visually coherent placeholder. If preferences cannot be stored, use safe in-memory defaults. If JavaScript is unavailable, expose normal HTML sections and links.
- Test hidden-tab pause/resume, reduced-motion changes, resizing, orientation changes, slow networks and repeated navigation. Ensure failures do not leave blank screens, stuck loading states or inaccessible controls.
- Report actual test commands, results, screenshots and limitations. Mark unexecuted tests as not run, not passed. Never claim portrait equivalence, performance or accessibility compliance without supporting evidence.

## 37. Persistent development documentation and session continuity

Maintain the following files on the Base 02 branch. Respect existing repository instructions; extend existing documentation rather than destructively replacing it. Keep the authoritative specification intact, including all 38 sections.

| File | Purpose |
|---|---|
| `AGENTS.md` | Durable implementation rules, preservation constraints, build/test commands and pointers to the full specification |
| `docs/GALAXY_SPEC.md` | Complete authoritative specification, copied from this file without omissions |
| `docs/IMPLEMENTATION_PROGRESS.md` | Phase status, completed work, pending tasks, blockers, current commit and exact next actions |
| `docs/ARCHITECTURE.md` | Rendering architecture, coordinate system, state machines, module boundaries, decisions and trade-offs |
| `docs/PERFORMANCE.md` | Baseline, budgets, test conditions, measurements, regressions, exceptions and optimization results |
| `docs/TEST_REPORT.md` | Functional, visual, accessibility and preservation tests, evidence and untested limitations |
| `docs/ASSET_LICENSES.md` | Asset sources, creators, licenses, attribution, generated/procedural provenance and relevant restrictions |

Record the original Base 01 commit SHA and portrait checksums in the preservation/test documentation. Keep screenshot references and reproducible test instructions. Update progress after every validated phase and meaningful commit. Distinguish implemented, verified, pending and blocked work.

At the start of every subsequent Codex session, read the repository instructions, full specification, progress file and relevant architecture/test documentation; inspect the current branch and working tree; resume from the last verified checkpoint. Do not restart the redesign or discard working features. If execution limits interrupt work, leave a buildable state where possible, record unfinished changes and exact next steps, and avoid claiming completion. Do not merge or deploy without explicit approval.

## 38. Mandatory visual quality review and final quality gates

For every scene and implementation phase, follow this review cycle:

1. Implement the scene and its accessible functional equivalent.
2. Run the relevant build and functional tests.
3. Capture representative desktop and mobile screenshots, including idle, selected and focused states as applicable.
4. Inspect the screenshots visually, and inspect motion through browser interaction or recordings where available. Evaluate realism, composition, typography, negative space, lighting, continuity, readability, responsive behaviour and performance.
5. Compare the result against the agreed design direction and Base 01 preservation evidence. Check that the scene is not merely a conventional card grid over a star wallpaper.
6. If quality is insufficient, refine and retest. If a limitation cannot be resolved in the environment, document it explicitly rather than silently accepting it.
7. Commit the validated milestone and update the persistent documentation before continuing.

Review the complete journey from Origin to Communication station on desktop and mobile. Check that all celestial objects have meaningful data associations, navigation is intuitive, motion is calm while reading, camera transitions are coherent and interruptible, and selective 3D improves the experience without degrading responsiveness. Inspect static and reduced-motion modes and 2.5D fallbacks for equivalent content and visual consistency.

Final quality gates: original face and Base 01 preserved; production build successful; no known blocking navigation or accessibility defects; no unsupported professional claims; realistic coherent visuals; documented performance and resource budgets; responsive layouts; graceful recovery; complete handoff documentation. Report unresolved defects, exceptions and tests not run. A successful build alone is not acceptance. Do not claim visual review if browser or screenshot inspection is unavailable.

Execute Sections 1–38 together as one authoritative specification. The additional sections strengthen, not replace, the original requirements. Preservation, data accuracy, accessibility and functional navigation take precedence over decorative effects. Do not merge into main or deploy to production without explicit approval.
