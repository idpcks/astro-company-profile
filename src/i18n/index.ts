/**
 * Modul inti i18n — pola resmi dari docs Astro (advanced recipe),
 * diperluas untuk project ini.
 *
 * KONSEP:
 *  - `ui`  : kamus teks UI per locale. Key flat "titik.nama" —
 *            mudah dicari (grep) dan tidak bertingkat.
 *  - `t()` : terjemahan dengan fallback — kalau key belum ada di `en`,
 *            jatuh ke `id` supaya halaman tidak pernah kosong.
 *  - `localePath()` : membangun path sesuai locale
 *            (id → "/about", en → "/en/about"). SEMUA link internal
 *            WAJIB lewat sini, jangan href "/..." mentah di komponen
 *            yang menerima `lang`.
 *  - `alternatePath()` : path padanan di locale lain untuk
 *            <link rel="alternate" hreflang> di BaseLayout (SEO).
 */
import { ui as dictionary, type UiKeys } from './ui';
import { stripTrailingSlashes } from '@/lib/url';
import { localeTags } from './locales';

/** Re-export kamus, tipenya, & tag locale agar konsumen cukup impor dari `index`. */
export { dictionary as ui, localeTags };
export type { UiKeys };

export const languages = {
  id: 'Bahasa Indonesia',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'id';

/**
 * Factory helper path yang base-aware. `rawBase` adalah nilai `base`
 * Astro (mis. '/', '/rs', '/rs/'). Diekspor terpisah supaya:
 *  - modul ini memakai `import.meta.env.BASE_URL` (base deploy nyata);
 *  - test bisa membangun helper dengan base non-root tanpa mengubah env.
 *
 * BASE PATH: ketika `base` diset di astro.config.mjs, SEMUA URL yang
 * Astro hasilkan otomatis di-prefix, tapi string path yang kita bangun
 * sendiri TIDAK. Karena itu `localePath()`/`alternatePath()` menambah
 * `basePath`, dan parser path memakai `stripBase()` lebih dulu.
 * Deploy root / subdomain (base '/') → `basePath` = '' (tanpa perubahan).
 */
export function createPathHelpers(rawBase: string | undefined) {
  const basePath = stripTrailingSlashes(rawBase ?? '/');

  /** Lepas prefix base dari sebuah pathname (defensif — aman dipanggil
   *  meski path tidak berprefix / base kosong). Butuh batas segmen agar
   *  '/rs' tidak salah melepas '/rs2/...'. */
  function stripBase(pathname: string): string {
    if (!basePath) return pathname;
    if (pathname === basePath) return '/';
    if (pathname.startsWith(`${basePath}/`)) return pathname.slice(basePath.length);
    return pathname;
  }

  /** Ambil locale dari URL. Kalau path tidak berawalan locale → default. */
  function getLangFromUrl(url: URL): Lang {
    const [, maybeLang] = stripBase(url.pathname).split('/');
    if (maybeLang in languages) return maybeLang as Lang;
    return defaultLang;
  }

  /** Path internal sesuai locale (+ base path). "/about" + "en" → "/en/about". */
  function localePath(path: string, lang: Lang): string {
    // Base sudah kebablasan? Lepas dulu agar tidak ganda (defensif).
    const cleaned = stripBase(path);
    // id = tanpa prefix (lihat astro.config.mjs)
    if (lang === defaultLang) return `${basePath}${cleaned === '/' ? '/' : cleaned}`;
    // Hindari prefix ganda kalau path sudah berprefix (defensif)
    if (cleaned.startsWith(`/${lang}/`) || cleaned === `/${lang}`) return `${basePath}${cleaned}`;
    const normalized = cleaned === '/' ? '' : cleaned;
    return `${basePath}/${lang}${normalized}`;
  }

  /** Path padanan di locale lain — untuk hreflang & tombol ganti bahasa. */
  function alternatePath(path: string, targetLang: Lang): string {
    const cleaned = stripBase(path);
    const [, maybeLang, ...rest] = cleaned.split('/');
    const isPrefixed = maybeLang in languages;
    const withoutLang = isPrefixed ? `/${rest.join('/')}` : cleaned;
    // Root home direpresentasikan "/" (bukan "") supaya localePath
    // untuk defaultLang (id, tanpa prefix) menghasilkan "/"—bukan kosong.
    return localePath(withoutLang === '/' ? '/' : withoutLang, targetLang);
  }

  return { basePath, stripBase, getLangFromUrl, localePath, alternatePath } as const;
}

const defaultHelpers = createPathHelpers(import.meta.env.BASE_URL);

export const { basePath, stripBase, getLangFromUrl, localePath, alternatePath } = defaultHelpers;

/** Fungsi terjemahan untuk satu halaman — dipanggil sekali di frontmatter. */
export function tFactory(lang: Lang) {
  return function t(key: UiKeys): string {
    const translations = dictionary[lang];
    // Fallback ke defaultLang supaya key yang belum diterjemahkan
    // tidak pernah merender "undefined".
    return translations[key] ?? dictionary[defaultLang][key] ?? key;
  };
}

/**
 * Teks data-driven per locale (layanan, testimoni, dll).
 * Pola: `{ id: T, en: T }` — dipilih di komponen via helper ini.
 * Data TANPA locale (kontak, sosmed) tetap langsung dari file data.
 */
export function localized<T>(value: { id: T; en: T }, lang: Lang): T {
  return value[lang];
}
