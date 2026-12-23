/** Astro adds the base to its own assets, but not to links written by hand. */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const homePath = () => `${BASE}/`;

export const notePath = (id: string) => `${BASE}/notes/${id}/`;
