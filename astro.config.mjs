// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import Compress from '@playform/compress';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { localeTags } from './src/i18n/locales.ts';

// .env / .env.development / .env.production - lihat file .env.example.
// loadEnv memberi prioritas ke variabel di shell, lalu file env.
const { ASTRO_SITE, ASTRO_BASE } = loadEnv(
  process.env.NODE_ENV ?? 'development',
  process.cwd(),
  ''
);

// Prefix base tanpa garis miring di akhir: '' (root) atau '/rs'.
const BASE_PREFIX = (ASTRO_BASE || '/').replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
  // Site URL untuk sitemap & canonical. Default = domain produksi;
  // overridden oleh .env (dev -> localhost, prod -> domain).
  site: ASTRO_SITE || 'https://www.krakataumedika.co.id/',
  // Base path untuk deploy di subfolder ("https://site/rs/" -> base '/rs').
  // Kosong/'/' = deploy di root (domain/subdomain). Dipakai Astro untuk
  // nge-prefix SEMUA aset & route; link internal custom dilewati via
  // basePath()/stripBase() di src/i18n/index.ts supaya ikut base.
  base: ASTRO_BASE || '/',
  // /lelang-pengadaan sudah dilebur ke /kemitraan#lelang-pengadaan
  // (bagian halaman Kemitraan & Pengadaan). Redirect statis menjaga URL lama;
  // target ikut BASE_PREFIX karena Astro tidak mem-prefix base ke tujuan redirect.
  redirects: {
    '/lelang-pengadaan': `${BASE_PREFIX}/kemitraan#lelang-pengadaan`,
    '/en/lelang-pengadaan': `${BASE_PREFIX}/en/kemitraan#lelang-pengadaan`,
  },
  server: {
    host: true,
  },
  // Workaround crash watcher Vite/chokidar di Windows:
  // event liar di luar root (mis. 'E:\System Volume Information',
  // folder sistem yang Access-Denied) membunuh dev server dengan
  // EINVAL lstat. Abaikan path tersebut secara eksplisit
  // lewat opsi watcher Vite.
  vite: {
    server: {
      watch: {
        ignored: ['**/System Volume Information/**'],
      },
    },
  },
  build: {
    // Critical CSS: inline semua CSS ke <head> tiap halaman -> hilangkan
    // satu request render-blocking (CSS bundle 11 KB satu-satunya).
    inlineStylesheets: 'always',
  },
  prefetch: {
    // Mode selektif: karena ClientRouter otomatis menyalakan prefetchAll,
    // kita matikan di sini (prefetchAll: false) agar HANYA link yang
    // diberi data-astro-prefetch yang di-prefetch (nav utama, hover).
    // 'tap' = strategi default untuk atribut tanpa nilai (tak dipakai).
    prefetchAll: false,
    defaultStrategy: 'tap',
  },
  integrations: [
    icon(),
    Compress({
      HTML: true,
      CSS: true,
      JavaScript: true,
      SVG: true,
      JSON: true,
      Image: true,
    }),
    sitemap({
      // Hreflang alternates antar locale di setiap URL (SEO i18n).
      // defaultLocale = locale tanpa prefix di URL (id).
      i18n: {
        defaultLocale: 'id',
        // Tag BCP 47 dari satu sumber yang sama dengan hreflang di <head>
        // (src/i18n/locales.ts) — format halaman & sitemap tidak bisa beda.
        locales: {
          id: localeTags.id,
          en: localeTags.en,
        },
      },
      // Halaman noindex (error, demo internal) tidak layak di sitemap.
      filter: (page) => !/(\/404|\/500|\/skeleton-demo)(\/)?$/.test(page),
    }),
  ],
  i18n: {
    // Locale default (id) TIDAK berprefix -> tetap di "/", "/about", dst.
    // Locale kedua (en) berprefix -> "/en", "/en/about", dst.
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
});
