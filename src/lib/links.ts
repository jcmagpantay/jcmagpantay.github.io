export interface Link {
  label: string;
  href: string;
}

/** True while a link still holds a `[..._PLACEHOLDER]` marker. */
export const isPlaceholder = (href: string) => href.startsWith('[');

/** Unfinished links show up in `npm run dev` only, never on the built site. */
export const shown = <T extends { href: string }>(links: readonly T[]) =>
  links.filter(({ href }) => import.meta.env.DEV || !isPlaceholder(href));

/** Other sites and PDFs open in a new tab; pages of this site do not. */
export const opensNewTab = (href: string) => /^https?:|\.pdf$/.test(href);

/** Prefix root-relative paths with Astro's `base` (needed on project Pages sites). */
export const resolveHref = (href: string) =>
  href.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + href : href;
