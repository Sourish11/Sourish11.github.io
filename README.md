# sourish11.github.io

My personal portfolio — a static site in a terminal / CLI aesthetic (phosphor green on black, monospace throughout, scanlines, typewriter hero). Built with Vite + React + TypeScript + Tailwind, deployed to GitHub Pages.

Live: https://sourish11.github.io

## Stack

- **Vite + React 19 + TypeScript** — static build, no server runtime
- **Tailwind CSS** — all design tokens (colors, radius-0, font) centralized in `tailwind.config.ts`
- **framer-motion** — scroll reveals + typewriter, gated on `prefers-reduced-motion`
- **JetBrains Mono** — self-hosted via `@fontsource` (no runtime Google Fonts fetch)
- **Vitest + Testing Library** — component/hook tests

## Structure

- `src/data/` — all content as typed objects (profile, experience, skills, projects). Edit copy here, not in JSX.
- `src/components/` — reusable primitives (`TerminalWindow`, `Typewriter`, `BracketButton`, `ScrollReveal`, `ProgressBar`) + chrome (`NavBar`, `CRTOverlay`, `ScrollProgress`).
- `src/sections/` — the six page sections composed from those primitives.
- `src/hooks/` — `usePrefersReducedMotion`, `useScrollProgress`, `useActiveSection`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # run the suite
npm run build      # type-check + static build to dist/
npm run preview    # serve the production build locally
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages. Pages source must be set to "GitHub Actions" in repo settings.
