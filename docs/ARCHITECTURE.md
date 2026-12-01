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
