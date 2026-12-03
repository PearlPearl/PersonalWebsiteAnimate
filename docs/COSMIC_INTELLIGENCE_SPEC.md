# Base 02.4 — Cosmic Intelligence
## Authoritative Codex master implementation prompt

Repository: PearlPearl/PersonalWebsiteAnimate
Starting branch: `base-02-3-planetary-immersion`
Expected checkpoint: `82dcc7f7bfa6d7beae686e787881b12aef37e758`
New branch: `base-02-4-cosmic-intelligence`

## 1. Mission
Implement a premium, realistic, interactive technical constellation experience within the existing dark Astro universe. Make engineering expertise discoverable through five distinct star formations, individual skill inspection, and evidence-backed travel to project worlds. The universe is the interface, not wallpaper behind a skills dashboard. Deliver actual implementation, not merely a plan. Complete one implementation pass and one bounded evidence-driven visual refinement pass. Defer subjective polish to the consolidated release. Do not restart completed milestones.

## 2. Preservation and branch contract
Inspect git status, remotes, HEAD, AGENTS.md and all existing specs. Verify the expected checkpoint against the actual remote; document any differences before proceeding. Create the new branch from the verified Base 02.3 checkpoint, or resume it if already present. Preserve main, base-02-galaxy, base-02-1-cosmic-immersion, base-02-2-cosmic-identity and base-02-3-planetary-immersion. Record their heads. Never reset or discard existing local work, force push, rewrite previous branches, merge or deploy without explicit owner approval. Store this entire specification as docs/COSMIC_INTELLIGENCE_SPEC.md and verify completeness. Preserve the original portrait asset checksums and earlier evidence. Use coherent commits and a persistent continuation checkpoint after every phase.

## 3. Scope
Skills only, including minimal shared navigation changes needed to travel between stars and existing projects. Freeze Origin, particle identity, Attract/Repel, planetary discovery, mission stage, moon orbits, planet materials, career, achievements, ideas, contact and companion. Preserve global theme, settings, fonts, runtime assets and deployment configuration. No new framework, graph library, physics engine, WebGL context, background video, remote assets, AI API or backend. Do not turn this milestone into a professional content rewrite. Keep all non-skills routes and visual references intact; any necessary shared change must be backward compatible and tested.

## 4. Source-specific audit
The following source observations were made from the Base 02.3 branch. Read complete files locally and verify against HEAD before editing.
- `src/content/portfolio.ts` exports four work records and five expertise tuples. This is the canonical professional source; preserve its wording and stack arrays.
- `src/content/universe.ts` derives `planets` from work, `constellations` from expertise and stable IDs using `slug()`. It splits HTML and CSS, logging and auditing into separate stars. Existing aliases map ASP.NET Core MVC to ASP.NET Core, REST integrations to REST APIs, stored procedures to Stored procedures, and reporting datasets to SQL Server. Logging and auditing explicitly link to routes. Audit the reporting datasets alias carefully: SQL Server alone is not evidence of reporting work. Use explicit source-supported association with signal instead; record the reason and preserve the star ID. Distinguish exact stack matches, related technology aliases and explicit project-detail evidence.
- `src/components/galaxy/Scenes.astro` contains local chart coordinates, `#skills`, `.constellations`, `.cluster-map`, `.star-chart`, SVG paths and native star links, followed by real HTML `data-record="star"` articles. Extend these, preserving `#skills`, `star-*` IDs, domain headings, existing project links and no-JS record access.
- `src/styles/immersion.css` contains constellation layout, star labels, polyline and focus styles, responsive rules and cinematic focus-within effects. Inspect galaxy.css and planetary.css too. Introduce narrowly scoped intelligence.css if useful; do not globally override `.record`, `.focus-layout`, `.star` or dialog styles.
- `src/scripts/galaxy/navigation.ts` is the existing route/history/focus controller; it recognizes expertise as an alias for skills and moves records into `.focus-copy`. Extend it minimally; do not create another router or modal. Verify direct hashes, history, atlas entry, scroll and focus restoration.
- `src/components/galaxy/Atlas.astro` provides the existing native object dialog. Reuse it for star inspection with a star-only presentation; preserve project mission styling and other record types.
- `src/scripts/galaxy/choreography.ts` already observes skills alongside contact and achievements, and preserves a world when reading another record on the same planet. Inspect existing motion and lifecycle contracts before adding any animation.
- Inspect `focus.ts`, `engine.ts`, `settings.ts`, `planet.ts`, `site.ts`, `index.astro`, package.json and tests locally. Reuse shared clock, visibility, quality, reduced-motion and cleanup. Do not add a new rendering loop or load planet assets just to inspect a skill.

## 5. Canonical inventory
All 21 stars must remain accessible, with stable existing IDs derived by slug(). Do not create a second data source or silently add skills.

| Domain | Stars |
|---|---|
| Backend & APIs | C#, ASP.NET Core MVC, Razor, REST integrations |
| Frontend | Angular, TypeScript, JavaScript, HTML, CSS |
| Data & reporting | SQL Server, T-SQL, stored procedures, reporting datasets |
| Security & reliability | Antiforgery validation, verification flows, logging, auditing |
| Tooling & delivery | Git, Azure Repos, Postman, IIS |

Preserve existing professional terms. .NET 10 and MongoDB remain project stack entries, not new expertise stars unless owner later authorizes. Do not add AWS, cloud architecture, Kubernetes, AI, certifications, years, percentages, seniority labels or rankings absent from the canonical records. Star brightness and size are aesthetic or selection state only, not proficiency.

## 6. Evidence graph
Use a small typed deterministic association model derived from canonical work and expertise, with explicit evidence for exceptions. Each edge has stable skill ID, project ID, relation type (exact stack, related stack, explicit detail), and a short source-supported explanation. No duplicate edges or dangling references. Do not imply ASP.NET Core MVC specifically was used on routes just because ASP.NET Core appears in its stack; label related stack accurately. REST integrations and REST APIs are related terminology, not proof of a particular integration architecture. Preserve the distinction between general expertise and project-specific evidence.

Expected evidence audit (validate against current source):
| Star | Project evidence |
|---|---|
| C# | layers — exact stack |
| ASP.NET Core MVC | routes — related ASP.NET Core stack |
| REST integrations | flight — related REST APIs stack |
| Angular | routes, flight — exact stack |
| TypeScript | flight — exact stack |
| SQL Server | routes, signal — exact stack |
| T-SQL | signal — exact stack |
| stored procedures | signal — case-normalized stack and explicit detail |
| reporting datasets | signal — explicit multiple reporting datasets in detail; do not link routes merely for SQL Server |
| logging | routes — explicit detail |
| auditing | routes — explicit audit trails |

Other stars remain valid general expertise with no documented project association. Do not infer JavaScript from TypeScript, HTML/CSS from Angular, antiforgery from generic request protection, Azure Repos from Git, or IIS from .NET. If source wording changes, audit and document differences rather than forcing the table. Use the same association model for star detail, highlighted paths and optional reciprocal links. Test exact expected edges and absence of unsupported edges.

## 7. Visual language
Create five distinct astronomical formations in the existing continuous sky. Use restrained icy blue, white and muted cyan, fine connecting lines, varied but subtle star luminosity and negative space. Avoid five identical cards, neon circuit boards, radar dashboards, percentage bars, orbiting logos, giant glows and dense force-directed hairballs. Each domain has a readable professional heading and a unique silhouette. Decorative constellation edges mean visual grouping only, not technical dependency or mastery. A legend or short instruction distinguishes grouping from verified project associations. Do not imply that arbitrary adjacent skills depend on each other.

## 8. Spatial composition
Use deterministic normalized coordinates for each domain and its stars; keep a single coordinate model for SVG paths and HTML hit targets. Derive viewBox and responsive projection without measuring every node on every frame. Preserve reading order independent of geometry. Desktop should feel like one connected sky with distinct clusters, not a row of equal tiles. On narrow screens use vertically arranged formations with generous spacing and native scrolling; do not shrink the whole desktop map into illegibility. Keep headings, labels and star hit areas stable. No drag or pinch required to reach content. Provide an equivalent compact native list or existing record route. Avoid duplicated tab stops where the same control is rendered twice; if a list is an alternate mode, make its state and semantics explicit.

## 9. Discovery state
Normal scroll and direct #skills entry reveal all five domains without waiting for animation. Provide concise orientation: select a star to explore a skill and its documented project connections. Use optional subtle entrance lighting only; content remains visible if JS fails. Atlas Skills entry, legacy #expertise and normal scroll all lead to the same region. Do not automatically open a modal or change history on hover. All 21 stars must be discoverable on desktop and phone.

## 10. Domain focus
Allow visitors to emphasize a domain using its heading or a clearly labeled control if needed. Highlight that formation and soften unrelated decorative lines, without hiding content or lowering text contrast below accessible levels. Provide clear reset/show all. Domain emphasis is optional transient state, not a second routing system; do not create history entries for hover or preview. Touch and keyboard have equivalent activation. Avoid forced zoom or camera motion on mobile. If a domain control adds unnecessary complexity, use focus-within and clear grouping instead; document the choice. All domains remain reachable.

## 11. Skill selection and focused experience
Click/tap/Enter on a star opens the existing native object dialog via the existing router. Create a star-specific presentation with the selected luminous star and a small static local constellation fragment, domain name, exact skill name, concise grounded context and related project links. The visual should feel integrated with the universe, not a generic card or new modal system. On desktop use a balanced visual/text composition; on mobile put readable content first or immediately below a compact visual. Never require scrolling past a full-screen decorative image. Keep close/return controls visible and focusable. No fake terminal, AI chatbot, skill score or invented personal story. A star without a project link says that no specific project is documented in this portfolio, not that the skill is unused or unverified generally. Keep source content readable with JS off.

## 12. Project connections
For a selected star, show only its documented project destinations with existing project title, relation explanation and native anchor to the stable project ID. Angular and SQL Server must show both associated worlds. Prefer a restrained signal line or miniature world marker as a visual cue; do not create a second planetary renderer or load all textures. On selecting a project, use existing Base 02.3 mission route and renderer. Preserve mission controls, moon and note context, history and fallback. Provide a contextual return to the originating star when entered from skills, using existing history/route state; direct project entry still behaves exactly as before. A reciprocal link from a project or moon to a matching skill is optional only if it can be added without altering the frozen mission composition or implying unsupported relationships. If not feasible, defer it explicitly; star-to-project and return are mandatory.

## 13. Navigation and state contract
Use the existing navigation controller as sole authority. Define transitions: discovery -> star focus -> project mission -> return to originating star -> discovery. Also support discovery -> atlas -> star, direct star hash, browser back/forward, Escape, close, invalid hash, reload and rapid switching. Preserve native dialog semantics and record reparenting. Keep origin focus target and scroll position per navigation context, not a single overwritten global variable. Verify history does not loop, duplicate entries or trap visitors. If history state is extended, use serializable stable IDs and tolerate old/missing state. Cancel stale animation callbacks and asynchronous work on redirect, close, preference change or page exit. No animation may block navigation. Preserve all existing project-to-project, moon-to-parent, note-to-parent and atlas routes.

## 14. Motion and lifecycle
Use CSS opacity/transform and static SVG for most effects. If a shared-clock subscriber is necessary, limit it to visible skills and unsubscribe/stop when hidden, offscreen, static or no active transition. Avoid per-star rAF, per-frame layout reads, animating expensive SVG filters or large blurred layers. No continuous force simulation. Cinematic: short bounded reveal and selection accent (roughly 200–600 ms), subtle optional signal pulse. Calm: minimal movement. Static and OS reduced motion: no decorative spatial movement, instant state changes, all content available. Eco: static geometry and no decorative travel scaling. Keep labels and hit targets stationary. Respect existing preference persistence and quality controller. Follow MDN reduced-motion guidance: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion and SVG link guidance https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/Linking.

## 15. Accessibility
Use semantic headings, lists and native links/buttons, visible keyboard focus and descriptive accessible names. Decorative SVG is aria-hidden and not a focus trap. Prefer HTML anchors over custom SVG hit testing; if using SVG links, verify keyboard and assistive technology semantics. Aim for 44x44 CSS px touch targets and adequate spacing; ensure WCAG AA text contrast and non-text contrast where applicable. Do not rely on color, hover, animation or line geometry alone. Preserve native dialog focus trapping, Escape, return focus and accessible name. Announce meaningful selection changes only, not every pulse. Test 200% text, zoom, reduced motion, keyboard-only and axe; automated scans do not establish complete accessibility conformance. Record physical TalkBack/VoiceOver as pending unless actually tested.

## 16. Responsive and failure resilience
Test 320, 360, 390, 412, 430, 768, 844, 980, 1024, 1440 and 1920 CSS px; portrait, short landscape, changing browser chrome, DPR 1/1.25/2, 200% text and pinch zoom. No horizontal overflow, clipped labels, overlapping hit targets or hidden close/return. Native scroll must work from star regions. No hover-only controls. With JS disabled, direct hashes and project links resolve to readable HTML. If optional animation or module fails, static constellation and links still work. Preserve WebGL fallback for projects and verify that skills never need WebGL. No network dependency for skill graphics.

## 17. Performance budgets
Baseline is Base 02.3, not older unrelated runs. Report fresh paired production fixtures in alternating order, at least three trials per condition. Existing reported reference: initial gzip JS 40,346 B, desktop cold transfer 555,098 B, mobile 515,342 B, deferred bound 1,699,743 B; Eco sky 30 draws/s; Balanced 49.1 and Ultra 49.6 on software graphics. These are historical measurements, not guaranteed current results.

| Metric | Ceiling / target |
|---|---|
| Initial gzip JS | 45,000 B maximum; prefer <= 42,000 B |
| Desktop cold transfer | 600,000 B maximum |
| Mobile cold transfer | 550,000 B maximum |
| Conservative deferred bound | 1,800,000 B maximum |
| Added skill image/network assets | 0 preferred; no external requests |
| New runtime dependencies | 0 |
| WebGL contexts | maximum 1 across site, zero created by skills |
| Eco sky | stable 30 draws/s |
| Capable hardware | sustained 60 FPS target, unverified until measured |
| LCP | <= 2.5 s |
| CLS | <= 0.02 |
| Synthetic interaction | <= 200 ms target, report worst and range |

Investigate repeatable >10% regressions, even below ceilings; distinguish noise using same-session paired trials. Do not reduce Origin or Projects quality to conceal a skills regression. Record inherited warm mobile LCP and desktop task-time regressions and higher-tier pacing as open release items. Do not claim field INP from synthetic event timing. No new permanent listeners per star; use delegation or native links. Bound DOM size and memory. Measure actual draws, not only rAF opportunities.

## 18. Functional verification matrix
Add focused tests (e.g. tests/intelligence.mjs) using existing Playwright fixtures and conventions. Assert exactly five domains, 21 unique stars, stable IDs, valid links, canonical text, exact evidence graph, no fabricated edges, correct no-project state, Angular and SQL Server multi-project routes. Walk every star, all linked projects and contextual return. Test keyboard, touch, direct hash, legacy alias, atlas, browser back/forward, Escape, reload, rapid switching, focus restoration, invalid hashes and preference changes. Verify no JS fallback, no WebGL in skills, failure recovery, hidden/offscreen pause and no stale callbacks. Exercise star -> project -> moon -> parent -> originating star -> discovery and direct project entry unaffected. Test all responsive conditions in section 16 and all motion/quality combinations. Capture actual results, not just test existence.

## 19. Full regression gates
Run npm ci, npm run check, npm run build, and all available inherited scripts from package.json and TEST_REPORT.md (budget, first-frame, portrait, anchors, repaint, origin, journey, visual, immersion, rendering, drone, recovery, stress, lab, frames, soak). Run existing planetary-review, planetary-flight and planetary-phases scripts with their documented commands. Use CHROMIUM_PATH=/usr/bin/chromium if appropriate. Preserve earlier evidence in isolated fixture copies; do not overwrite baseline reports. Keep original portrait hashes, anchor correlations, repaint and fallback checks. Compare all 22 inherited visual views; update only genuinely affected skills references after inspecting them. If project or other region differs, investigate; do not blindly bless screenshots or loosen thresholds. If layout shifts change fractional raster phase, document any fixture alignment without altering production behavior. Record exact commands, commits, environment, failures and fixes.

## 20. Performance experiment and evidence
Build baseline and candidate separately. Use same Chromium, host, DPR, network fixture and quality settings. Measure desktop 1440x900 and mobile 390x844 cold/warm, throttled 4x CPU/100 ms/1.6 Mbps, all quality tiers. Isolate skills discovery, domain emphasis, star selection, star-to-project travel, return, rapid switching and hidden phases. Report transfer, JS gzip, deferred bound, LCP, CLS, long tasks, task time, event duration, actual draws, rAF p95/p99, context count, listeners, DOM and post-GC heap. Run at least a two-minute repeated navigation soak comparable to prior 58-visit tests; include skill/project routes and verify bounded memory and zero unexpected exceptions. Final targeted fixes must be remeasured on the final application checkpoint; clearly label any older full-matrix checkpoint. Do not claim physical GPU, thermal, battery or field results from emulation.

## 21. Bounded visual review
Capture baseline and candidate desktop/mobile discovery, each domain, representative linked and unlinked stars, Angular or SQL Server multi-project view, project travel and return, short landscape, 320px and 200% text. Record a short mobile exploration video. Inspect actual screenshots before acceptance. One evidence-driven refinement pass should fix concrete readability, overlap, navigation, motion or performance defects. Avoid repeated subjective redesigns. Store comparisons and raw evidence in docs/evidence/intelligence/{baseline,candidate}/ with clear names. Do not use stock reference images or generated assets when existing SVG/CSS suffices. Owner visual approval remains pending until received.

## 22. Implementation phases and interruption recovery
A: audit source, preserve branches, baseline build and evidence, store spec and graph contract. B: implement spatial constellation layout and accessible discovery. C: implement skill detail, evidence graph, project travel and contextual return. D: perform bounded visual review, fix concrete defects, run functional and performance gates. E: final regression, documentation and handoff. Commit after each coherent phase. Update docs/IMPLEMENTATION_PROGRESS.md with completed requirements, exact checkpoint, commands run, failures, remaining work and next action. If usage limit interrupts, resume same branch and inspect uncommitted changes; do not redo completed work. Keep tests and evidence durable. Never report completion before actual verification.

## 23. Documentation deliverables
Preserve all historical specs and reports. Add docs/COSMIC_INTELLIGENCE_SPEC.md and docs/INTELLIGENCE_REVIEW.md. Append Base 02.4 sections to IMPLEMENTATION_PROGRESS.md, TEST_REPORT.md, PERFORMANCE.md and ARCHITECTURE.md. Update README preview and testing instructions only as necessary. Document association provenance and relation types, route state contract, responsive and lifecycle choices, measured tradeoffs, actual test commands and evidence links. Record any optional feature deferred, reason and release implications. Keep asset licenses unchanged unless assets actually change. Do not include private employer data, credentials or unverified professional claims.

## 24. Acceptance and stop conditions
Accept implementation only when all five domains and 21 stars are accessible; evidence graph is accurate; skill-to-project and return work with history, keyboard, touch and no-JS fallback; earlier milestones remain preserved; no unexpected browser errors or new rendering contexts; resource ceilings met; regressions investigated and documented; screenshots and reports committed. Treat functional/accessibility blockers and hard budget failures as blockers, not subjective polish. If a performance target cannot be achieved in the bounded pass, report actual measurements and request owner decision; do not falsely mark it passed. Physical device checks and owner visual approval remain separate. Stop after verified handoff, not endless redesign. Do not merge or deploy. Final response must state branch, final commit, implementation summary, tests actually run, baseline/candidate measurements, remaining issues, evidence links and next action. Proceed with implementation now.
