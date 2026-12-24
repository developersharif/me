# Copilot instructions

One-page Vue 3 portfolio using plain CSS. Read `README.md` for the design idea.

- Copy, links and project colours live in `src/data/portfolio.json`, not in components.
- `src/sections/` has one component per section; `src/components/ProjectShot.vue`
  draws a project's screenshot or terminal on its colour.
- Shared tokens and base styles are in `src/main.css`; everything else is scoped.
- Use `asset()` / `workSrc()` from `src/assets.ts` so paths work under `/me/`.
- Do not add animation, scroll or UI libraries.
