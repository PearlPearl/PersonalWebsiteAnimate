# Vedha · Galaxy — A Personal Universe

Base 02 is the development version of Vedha’s engineering portfolio. Enter through the original reactive cyan portrait, select a project planet, follow its technology moons, or use the galaxy map to go directly to a destination. The seven regions work with native scrolling. The project records, career narrative, skills and verified GitHub link are present in the rendered HTML.

## Run the development branch

Use Node.js 22.12 or later and npm. From the repository root:

```sh
git switch base-02-galaxy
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

## Explore

- Hover or drag across the face. **Repel** and **Attract** also demonstrate the original interaction when activated with a keyboard.
- Select a planet for the project narrative. Select a moon for its technology context, or the asteroid for the engineering note. Escape closes an overlay.
- Open a skill constellation to select a star. Experience follows a trajectory. Stellar events describe two existing engineering contributions. LifeHub appears as a personal concept in The Unknown.
- Use the header’s **Galaxy map** for all seven destinations. Graphics and motion settings are independent. Static motion respects the operating system default; an explicit visitor setting persists across visits.
- The optional exploration drone occupies a reserved header slot. Activating it opens the next destination. Enable or disable it under graphics and motion settings.

## Source and verification

Public projects and skills live in `src/content/portfolio.ts`. Celestial associations, region coordinates, orbits and other public copy live in `src/content/universe.ts`. The original portrait and first frame are in `public/art/`. The build serves its fonts, code and artwork locally.

- [Architecture](docs/ARCHITECTURE.md)
- [Progress and exact resume steps](docs/IMPLEMENTATION_PROGRESS.md)
- [Test results and commands](docs/TEST_REPORT.md)
- [Reviewed desktop and mobile screenshots](docs/evidence/reviewed/)
- [Performance measurements](docs/PERFORMANCE.md)
- [Asset provenance](docs/ASSET_LICENSES.md)
- [Complete 38-section specification](docs/GALAXY_SPEC.md)
