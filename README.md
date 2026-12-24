# Sharif — Portfolio

A plain one-page portfolio. Vue 3 and CSS, no animation or UI libraries.

Live: https://developersharif.github.io/me/

## The idea

The opening sentence is the index. Each project name in it is marked in that
project's colour; pointing at a name fills the right half of the screen with the
project, and clicking jumps to it. The same colour sits behind the project's
screenshot in the Work section. The rest of the page is white, one typeface
(Familjen Grotesk), and the green of FriendsClub, the first site Sharif shipped.

Keep it that way: no scroll effects, no section labels, and no new colours
unless they belong to a project.

## Scripts

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/ (base: /me/)
npm run preview   # http://localhost:4173/me/
npm run deploy    # build and push dist/ to the gh-pages branch, which Pages serves
```

## Editing content

All copy, links and project colours are in `src/data/portfolio.json`, typed by
`src/types.ts`.

- `hero.statement` mixes plain strings with `{ "project": "<id>" }` references.
- Projects need `color` and either `image` (files at
  `public/assets/work/<slug>-800.webp` and `-1600.webp`) or `terminal` lines.
  `wide: true` gives a project a
  full-width row; keep the ones in between in pairs.
- `writing.posts` is the fallback list; the live Medium feed replaces it on load.
- Set `contact.cv` to a file in `public/` (e.g. `/cv.pdf`) to show a CV link.

`legacy/` is the original 2025 design, kept for reference and not built.
