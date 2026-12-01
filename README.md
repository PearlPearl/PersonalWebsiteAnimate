# Vedha’s animated portfolio

An Astro portfolio with a cyan particle portrait, a moving geometric field, and GSAP typography. Hover or drag across the face to disturb its pixels. Choose Repel or Attract to change the interaction. The mode buttons also demonstrate their effect when activated from the keyboard.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. Run `npm run build` to create the static production site in `dist/`. Run `npm run preview` to serve that build. A static hosting service can deploy `dist/` at the root of a domain.

## Edit the portfolio

- Project summaries, engineering notes, and skills live in `src/content/portfolio.ts`.
- Hero and profile copy live in `src/pages/index.astro`.
- The portrait source and static first frame live in `public/art/`. The source uses a bright face on a black background. The renderer samples its green channel to build the particle positions.
- `src/scripts/field.ts` controls particle interaction and background motion. `src/scripts/site.ts` handles text reveals, navigation, theme, and motion preferences.
- Only public-facing copy and derivative artwork are included in the project.

The site starts with the visitor’s reduced-motion preference. The Motion control overrides it for subsequent visits. The portrait keeps a static first frame while it initializes or when JavaScript is unavailable.
