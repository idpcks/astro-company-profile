/**
 * Metadata locale — SATU sumber untuk tag BCP 47.
 *
 * Tag dipakai konsisten oleh:
 *  - <link rel="alternate" hreflang> di BaseLayout;
 *  - hreflang pada tautan LangSwitcher & link "tersedia dalam" artikel;
 *  - i18n.locales pada @astrojs/sitemap (astro.config.mjs).
 * Dengan satu sumber, format hreflang halaman & sitemap tidak bisa beda.
 */
export const localeTags = {
  id: 'id-ID',
  en: 'en-US',
} as const;

export type LocaleTag = (typeof localeTags)[keyof typeof localeTags];
