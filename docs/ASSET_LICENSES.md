# Additions in Base 02.1

| Asset | Provenance |
|---|---|
| `public/galaxy/origin-dust.webp` | Original procedural emission mask made with `scripts/make-origin-dust.py` from owner-supplied portrait edges and seeded noise. The reference likeness, stock image and Android recording are excluded. |
| `public/galaxy/planets/*-distant.webp` | 160 px resamples of the existing local planet artwork. Existing larger images and surface textures remain available. |
| Constellation paths, trajectory segments, stellar emission, satellite signal and drone fins | Original programmatic geometry and CSS. |
| `docs/evidence/immersion/` | Captures of the local production builds, browser lab observations and the implementation's mobile interaction clip. No owner recording or reference frame is redistributed. |

## Base 02 inventory

# Artwork, fonts and provenance

| Files | Source and usage |
|---|---|
| `public/art/sculpture.webp`, `portrait-still.webp`, favicon | Original Base 01 files, derived from the owner-supplied likeness and existing identity. Carried forward byte-for-byte. The original Base 01 project illustrations also remain in version control. |
| `public/galaxy/galaxy.webp`, `galaxy-mobile.webp` | Original ImageGen artwork produced for this portfolio. The mobile version uses a crop of the desktop composition. A tilted spiral galaxy and warm dust core sit within an indigo star field. |
| `public/galaxy/nebula.webp`, `station.webp` | Original ImageGen reflection nebula and isolated silver communications satellite, commissioned in this development session. Optimized as local WebP. No external stock or film stills. |
| `public/galaxy/planets/*` | Original seeded numeric terrain and atmospheric materials. `scripts/make-planets.py` generates equirectangular textures and orthographic WebP sprites with NumPy, SciPy and Pillow. `scripts/bake-orbits.py` derives 64 illuminated longitudes per material. No external texture source. |
| Drone, atlas symbols, waypoints, charts and orbital paths | Original programmatic geometry and CSS/SVG built from the project’s coordinate model. |
| Space Grotesk and Instrument Serif | Existing Fontsource packages; SIL Open Font License 1.1. Font copyright, notices and licenses ship with their respective npm packages. |
| Astro and GSAP | Existing npm dependencies. Consult the exact versions and upstream license texts in the lockfile and installed packages for redistribution terms. |

The production gallery loads local artwork without external font, image, AI or analytics calls. Private source briefs, reference videos, the full original photograph and original-generation intermediates are outside the repository. No separate permission to redistribute a person's likeness is implied by these provenance notes.


## Base 02.3 · Planetary Immersion

All artwork, textures, galaxy plates, fonts and spin sheets come from the preceding branch. The new JPEG and MP4 evidence captures local production builds. No new runtime assets or external dependencies were introduced.
