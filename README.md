# Base 02.5 · Cosmic Journey

Open `/#career` to inspect the three career stages or `/#achievements` to explore the two documented contributions. Follow the project and skill links inside a record, then use its contextual return link. Build and preview locally with `npm ci && npm run build && npm run preview`. [Owner review and evidence](docs/JOURNEY_REVIEW.md)

# Base 02.4 · Cosmic Intelligence

Open `/#skills`, select a star and follow a documented project connection. The mission includes a return link to that star. For a private phone preview, create a Codespace on `base-02-4-cosmic-intelligence`, run `npm ci && npm run build && npm run preview -- --host 0.0.0.0 --port 4321` and open port 4321 with Private visibility. Use `npm run dev` for local development. [Owner review](docs/INTELLIGENCE_REVIEW.md)

# Base 02.3 · Planetary Immersion

Select a project in the planetary system, follow a labelled moon, or open the engineering note. Previous and Next travel between worlds. Escape closes the mission and restores the overview. [Desktop comparison](docs/evidence/planetary/desktop-comparison.jpg) · [Phone comparison](docs/evidence/planetary/phone-comparison.jpg) · [Interaction recording](docs/evidence/planetary/candidate/exploration.mp4) · [Review notes](docs/PLANETARY_REVIEW.md)

For a private preview, create a Codespace **on base-02-3-planetary-immersion**. Run the commands below and open port 4321 with Private visibility. Visit `/#projects`. For development run `npm run dev`.

```sh
npm ci
npm run build
npm run preview -- --host 0.0.0.0 --port 4321
```

# Vedha · Galaxy — A Personal Universe

Base 02.2 — Cosmic Identity is the Origin refinement branch of Vedha’s engineering portfolio. Enter through the source-sampled stardust portrait, select a project planet, follow its technology moons, or use the galaxy map to go directly to a destination. The seven regions work with native scrolling. The project records, career narrative, skills and verified GitHub link are present in the rendered HTML.

## Run the historical identity branch

Use Node.js 22.12 or later and npm. From the repository root:

```sh
git switch base-02-2-cosmic-identity
npm ci
npm run dev
```

Open the local address printed by Astro. To preview the production build locally:

```sh
npm run check
npm run build
npm run preview
```

Astro emits a static site into `dist/`. The branch does not automatically publish the build. Base 01 is recoverable from [the original commit](https://github.com/PearlPearl/PersonalWebsiteAnimate/tree/9fd7906b27f632ba6722e5277437a94d36aca02e) and builds with its original README, lockfile and hosting configuration. Merging and deployment need separate owner approval.

## Review Cosmic Identity

The original glasses, expression, beard and particle reconstruction are the center of Origin. The light and drifting grains follow the same sampled face as the interactive core. Review the [desktop comparison](docs/evidence/identity/desktop-comparison.jpg), [phone comparison](docs/evidence/identity/mobile-comparison.jpg), [mobile interaction recording](docs/evidence/identity/mobile-tour.mp4) and [destination gallery](docs/evidence/immersion/reviewed/).

For a private phone preview, start a GitHub Codespace on `base-02-2-cosmic-identity`. Run `npm ci && npm run build && npm run preview -- --host 0.0.0.0 --port 4321`. In **Ports**, open port **4321** with **Private** visibility and sign in on the phone. The same command works locally. The build output is static.

Base 02 remains available on [its own branch](https://github.com/PearlPearl/PersonalWebsiteAnimate/tree/base-02-galaxy). [Cosmic Identity specification](docs/COSMIC_IDENTITY_SPEC.md) · [Cosmic Immersion specification](docs/COSMIC_IMMERSION_SPEC.md) · [Verification and owner device checks](docs/TEST_REPORT.md).

## Explore

- Hover or drag across the face. **Repel** and **Attract** also demonstrate the original interaction when activated with a keyboard.
- Select a planet for the project narrative. Select a moon for its technology context, or the asteroid for the engineering note. Escape closes an overlay.
- Select a labeled star in one of five connected constellations. Experience follows a trajectory. Stellar events describe two existing engineering contributions. LifeHub appears as a personal concept in The Unknown.
- Use the header’s **Galaxy map** for all seven destinations. Graphics and motion settings are independent. Static motion respects the operating system default; an explicit visitor setting persists across visits.
- The optional exploration drone flies in a reserved edge dock. Activating it opens the next destination. Enable or disable it under graphics and motion settings.

## Source and verification

Public projects and skills live in `src/content/portfolio.ts`. Celestial associations, region coordinates, orbits and other public copy live in `src/content/universe.ts`. The original portrait and first frame are in `public/art/`. The build serves its fonts, code and artwork locally.

- [Architecture](docs/ARCHITECTURE.md)
- [Progress and exact resume steps](docs/IMPLEMENTATION_PROGRESS.md)
- [Test results and commands](docs/TEST_REPORT.md)
- [Reviewed desktop and mobile screenshots](docs/evidence/immersion/reviewed/)
- [Performance measurements](docs/PERFORMANCE.md)
- [Asset provenance](docs/ASSET_LICENSES.md)
- [Complete 38-section specification](docs/GALAXY_SPEC.md)
