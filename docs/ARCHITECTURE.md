# Base 02.2 Origin

`src/scripts/field.ts` fits the original 600 × 750 sculpture into the portrait’s CSS box. It samples the original green-channel threshold and grid. Each retained point keeps its source position. Only its interaction offset changes. Rebuilding at a new size resets a seeded generator. All quality settings use the same face. The original still occupies the same box until the first populated canvas draw.

`src/scripts/galaxy/identity-light.ts` contains the measured left and right extents at 50-source-pixel row intervals. These control the density and exposure near the edge. Original intensity, a deterministic brightness variation and light from the left produce 32 batches of ice-blue points. The eyewear, nose, mouth and beard use the denser interior sampling. This depth cue comes from light and scale.

`src/scripts/galaxy/origin-dust.ts` receives a reservoir of up to 144 original fringe samples. It normalizes them into a 1200 × 1020 local atmosphere, with the source centered at (300,135). A ResizeObserver caches the lane’s document position and scale. Scroll offset maps its coordinates back to the fixed sky. Each grain follows a bounded sinusoidal excursion along a seeded outward direction. Eco, Balanced and Ultra draw at most 40, 84 and 128 grains per sky frame. The original emission mask supplies faint static detail. The foreground receives the existing simulation clock and camera. The settled portrait costs zero animation draws. Pointer movement or keyboard input wakes its shared-clock subscriber for bounded displacement and convergence. It repaints the union of the affected neighborhoods and clips at backing-pixel boundaries. A move to a new position keeps the earlier area in the union until displaced points settle.

`Origin.astro` retains the introduction, actions and native mode controls. Scoped rules in `immersion.css` give the portrait its own grid row on phones and tall tablets. The text stays in flow when it wraps. Normal scrolling, zoom and the masthead continue to use the existing site behavior.

# Cosmic Immersion

## Portrait and atmosphere

The two original WebPs and the face sampler retain their original coordinate space. The source has a black RGB background. The live renderer already clears to transparent and samples green intensity above 0.075. The static original already has alpha. The apparent edge in Base 02 came from abrupt density changes, cyan source flecks and three enclosing orbital paths. Those paths have been removed.

The offline generator uses a blurred **measurement** of the source green channel to find silhouette edges by row. It does not blur the rendered portrait. A fixed seed places a discontinuous dust field, with longer streams near the temple, cheek and beard. The resulting grayscale WebP is a luminance mask over a cyan scattering tint. Zero luminance contributes no color. The plate is centered on the fitted source rectangle at all sizes. It loads through CSS, including when scripts or WebGL are unavailable. The face is composited once above it with normal alpha.

A bounded group of 56/104/144 near grains shares the existing sky canvas, seed, clock and local pointer/keyboard signal. Direction, phase and size control drift and reassembly. A resize observer caches the lane's document geometry. Scrolling translates the field with the portrait. Offscreen and Static modes skip near-grain drawing. The independent core continues to sleep at rest. The first frame stays visible until the source image load event and the first populated canvas paint. Image dimensions can become available earlier than the pixels. Identical ResizeObserver notifications skip redundant resampling without changing point generation or reconstruction. The sky retains distant galaxy texture, camera-relative gas, multidirectional star bands, sparse foreground grains and occasional comets. Eco paints four paths of small visible grains directly instead of compositing four large mostly transparent tiles. Balanced and Ultra retain cached star tiles. Eco also shortens camera travel and skips ornamental typography and focus-art tweens.

## Destinations and interaction

The project system uses four projection depths, locally lit sprites and analytic orbital offsets. A native disclosure lists every project. The selected body's screen position and logical orbit determine the bounded art approach and camera anchor. A single native dialog stays open when moving from a world to a technology moon. Text and controls are stationary throughout. Escape can return focus across regions, including from an engineering asteroid back to The Unknown.

Each skill domain has its own normalized SVG path with semantic HTML labels at the same coordinates. Career segments connect successive live HTML rows, including after wrapping and zoom. Stellar events use diffraction and remnant profiles. Engineering notes and LifeHub share The Unknown, with separate labels for practice and exploration. The satellite signal/slow drift and star pulses respect visibility and motion. The opt-in drone uses a reserved side lane on wide screens and a dedicated masthead edge slot on compact ones.

The existing project uses a small deferred direct WebGL module for selected worlds. This release reuses that module, its one context, bounded texture cache, recovery logic and 2.5D fallback. No new runtime dependency was added.

## Base 02 architecture at the source checkpoint

# Architecture

## Document and object model

Astro emits a single static document. The seven region sections, project records, skills and links exist before JavaScript initializes. Source facts come from Base 01’s portfolio data and public biography. The view model in `src/content/universe.ts` attaches stable region and object IDs to these facts. Position and luminosity are compositional choices. They encode neither seniority nor proficiency.

The Origin owns the preserved particle face. Four project planets each have three technology moons and one note asteroid. Skills use five disclosure-based constellations. Three experience waypoints use sequence rather than unverified dates. Two stellar events reference public project contributions. LifeHub is explicitly a concept. The communication station links to GitHub, the verified public channel. LinkedIn, email and résumé may be added once approved destinations exist.

Without JavaScript the atlas is a regular landmark with anchors. A native hash selection exposes its HTML record with CSS `:target`. With enhancement the controller moves the same record into an accessible native dialog, then puts it back in its original parent on departure. This avoids duplicate IDs and divergent copies of the data. Legacy `#work`, `#expertise`, `#about` and `#top` are recognized by the controller.

## Coordinates, simulation and camera

Logical region anchors use percentage-space x and y coordinates plus an ordered depth index. The interactive map projects them into its own two-dimensional viewport. The persistent sky projects them at layer-dependent offsets. The camera interpolates between anchors; zoom increases during object inspection. Native scrolling remains available throughout. A route change immediately exposes readable content while the background approaches its destination.

The sky uses seeded Canvas 2D star tiles in four depth bands, a layered nebula, distant galaxy, drifting foreground particles, and bounded, infrequent comet events. Camera travel never regenerates the universe. A single shared clock advances with bounded frame deltas. The scene choreography samples this clock for moon orbits, rotation, atmospheric drift and directional lighting. Ornamental planets have fixed HTML hit targets. Radii, inclinations, directions and phases belong to the world model. The camera and particle tiling are bounded compositions rather than literal astronomical distances.

## Independent portrait

Only the old background pipeline was removed from the shared Base 01 field module. Sampling thresholds, coordinates, pixel sizes, palette, pointer/touch handlers, keyboard mode demonstration, reconstruction and the 30 Hz interaction timing remain the original algorithms. The portrait’s first frame, source and dynamic canvas receive no global filter or grading. The renderer sleeps once distortion settles. Its backing dimensions and DPR cap are independent of galaxy graphics quality. The test compares the decoupled canvas and aligned first-frame image against Base 01.

## Navigation and motion

`navigation.ts` owns the active region, selected object, travel token, destination, scroll progress, intent, phase and return-focus element. Each direct link, atlas choice, object selection or browser history action supersedes the previous camera tween. Stale completion callbacks are ignored. A native scroll replaces the current history entry at a region boundary. Explicit navigation pushes a meaningful route; Escape dismisses the active view. Native dialogs provide focus containment, keyboard Escape and immediate semantic content. Resizing remeasures region offsets. Visibility changes suspend travel. Preference changes settle the camera without waiting for an animation.

`settings.ts` supports automatic, Eco, Balanced and Ultra graphics independently of Cinematic, Calm and Static motion. It honors OS reduced motion and understands the legacy motion-off preference. Storage exceptions use in-memory settings. GSAP handles short interruptible camera and typography transitions. Screen readers always have the full text.

## Planet materials and resource ownership

The distant 2.5D sprites and active WebGL sphere sample matching local surface maps. The direct WebGL module adds a small deferred chunk. A general-purpose 3D dependency was unnecessary for the sphere, moon and light equations. The focused shader intersects an orthographic ray with the sphere and its selected moon, applies directional lighting, surface relief and material-dependent rim scattering, and resolves their overlap. The cratered airless world has no atmospheric halo. These are physically inspired approximations.

The engine owns at most one WebGL context, used by focused objects. Its two-entry LRU texture cache releases evicted textures. Departure suspends drawing and aborts obsolete texture loads. The module handles shader failure, timeout, missing textures and context loss, with a bounded restoration attempt. Permanent page departure disposes GPU resources; a bfcache return retains its page. For Eco, blocked GPU access, or a failed deferred request, the DOM labels and pre-rendered objects continue working.

## Optional drone

The opt-in drone uses small inline vector geometry, metallic gradients and a cyan optic. It has independent disabled, idle, following, observing, guiding, resting and suspended states. A change to region, object, graphics pressure, motion or document visibility updates its state. Two bounded timers settle its movement. Its 44 px link occupies ordinary header layout and points to the next region. It needs no network requests, model or backend.


## Base 02.3 · Planetary Immersion

Scenes keeps the existing project, moon and note articles as the only professional records. The project dialog reuses the focused canvas and image. Navigation derives its three stationary orbit links from the selected parent article, updates aria-current, remembers the overview scroll offset and retains its existing history and focus controller. Choreography requests one visible spin sheet at a time. The same-world moon path updates the existing renderer. Its two-second draw-cadence sample reduces resolution when throughput falls below 19 draws/s and restores it above 28. The existing DPR caps and two-texture cache still apply.


## Base 02.4 · Cosmic Intelligence

The build derives stars from the five expertise tuples and retains the original slugs. Each edge carries the two stable IDs, title, relation and a short explanation. Stack comparisons ignore case. MVC and REST use related-stack explanations. Only the signal project documents reporting datasets. Logging and audit trails use the routes detail. All other unlinked skills remain general expertise.

SVG and HTML use the same formation coordinates. CSS focus-within emphasizes the active domain, and moving focus away resets it. At compact widths relative to the font size, the same anchors reflow into a list. There are no duplicate tab stops or new animation subscribers. Star records include a local SVG fragment. The existing router moves the article into the native dialog, tracks the source star and discovery scroll position, and presents a contextual return link when visiting a project. History stores serializable IDs and positions. Project links remain usable without scripting through native anchor navigation and browser Back.

## Career and contribution records

The ordered trajectory and both events render from the canonical milestone and project copy at build time. Journey edges resolve against the existing project and constellation records. A missing destination fails the build. The same native anchor opens an in-page article without JavaScript or moves that article into the shared object dialog with JavaScript. No artwork request or renderer is needed for these five records.

The three legacy waypoint IDs stay on ordered list items and resolve to career-hr, career-travel and career-workflows in the router. The discovery opener and scroll position come from a bounded journey origin in history state. Escape from a world first checks the intermediate sourceStar, then the journey origin. Return from the origin restores its regional discovery link. Atlas retains the inspected record. Explicit region entry clears the journey state. The original project overview position still applies to project discovery. See the [transition table](JOURNEY_REVIEW.md).
