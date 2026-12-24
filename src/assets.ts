/** Resolve a public asset path against Vite's base URL (the site is served from /me/). */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, '');

export const workSrc = (slug: string, w: 800 | 1600) => asset(`assets/work/${slug}-${w}.webp`);
