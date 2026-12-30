# RS Krakatau Medika — Company Profile

Situs profil perusahaan RS Krakatau Medika (RSKM), dibangun dengan **Astro 7**
(statis, Content Layer API) dan **Bun**. Bilingual Indonesia/Inggris dengan
routing `id` tanpa prefix dan `en` ber-prefix `/en` — siap dideploy di root,
subdomain, subfolder, maupun kombinasi (`ASTRO_SITE` + `ASTRO_BASE`).

## Preview

![Preview tampilan situs RS Krakatau Medika](preview.png)

## Prasyarat

- Node >= 22.12.0
- [Bun](https://bun.sh) (manajer paket & runtime)

## Memulai

```sh
bun install

# Siapkan env (lihat .env.example untuk penjelasan tiap var):
cp .env.example .env.development   # untuk `astro dev`
cp .env.example .env.production    # untuk `astro build`
```

Variabel env yang dikenali: `ASTRO_SITE` (URL absolut untuk sitemap/canonical),
`ASTRO_BASE` (base path untuk deploy subfolder), dan opsional `PUBLIC_API_URL`
(URL absolut backend — hanya diperlukan bila backend di domain terpisah atau
untuk fetch build-time).

## Perintah

| Command | Aksi |
| :--- | :--- |
| `bun dev` | Jalankan dev server di `localhost:4321` |
| `bun build` | Build produksi ke `./dist/` |
| `bun preview` | Pratinjau hasil build secara lokal |
| `bun test` | Unit test (`tests/`, runner bawaan Bun) |
| `bun test:coverage` | Unit test + `coverage/lcov.info` untuk SonarQube |
| `bun check` | Lint + format-check + `astro check` (gabungan) |
| `bun lint` | ESLint |
| `bun format` | Prettier (tulis ulang) |
| `bun typecheck` | TypeScript `tsc --noEmit` |
| `bun check:astro` | `astro check` |
| `bun astro ...` | CLI Astro lainnya (mis. `astro add`) |

## Docker (opsional)

Butuh Docker + Docker Compose v2. `compose.yaml` adalah konfigurasi produksi
(build situs statis → Nginx), `compose.override.yaml` otomatis aktif untuk
development (`bun run dev` + Compose Watch).

Compose memakai dua network:

- `companyweb_internal` — network milik project ini (dibuat otomatis oleh Compose,
  dipakai untuk koneksi antar-service internal).
- `caddy_proxy` — network milik container Caddy (`external: true`, nama network
  `proxy`). Kalau belum ada, buat dulu:

```bash
docker network create proxy
```

| Command | Aksi |
| :--- | :--- |
| `docker compose watch` | Development — dev server di `localhost:4321`, sync file otomatis |
| `docker compose -f compose.yaml up -d --build` | Produksi — app di `companyweb_internal` + `proxy`, di-proxy Caddy |
| `docker compose -f compose.yaml down` | Hentikan stack produksi |

Di produksi, service `company-web` tidak membuka port ke host. Service join ke
`companyweb_internal` (network project) dan `caddy_proxy` (network Caddy yang
bernama `proxy`). Arahkan Caddy ke service `company-web:80`:

```caddyfile
example.com {
    reverse_proxy company-web:80
}
```

Variabel env opsional: `DEV_PORT` (default `4321`), `ASTRO_SITE` (isi URL
domain produksi saat build), dan `ASTRO_BASE` (mis. `/rs` → situs produksi
dilayani di `/rs/`).

## Kualitas Kode

- **Unit test** — `bun test` (berkas di `tests/`), coverage via
  `bun test:coverage` → `coverage/lcov.info`.
- **SonarQube** — konfigurasi di `sonar-project.properties`; token lokal
  disimpan di `.env.sonar` (git-ignored, contoh di `.env.sonar.example`).
  URL server tidak di-hardcode: isi `SONAR_HOST_URL` di `.env.sonar`, lalu
  `set -a; . ./.env.sonar; set +a; sonar-scanner` dari root project.
  File `.astro` tidak dianalisis karena tidak ada parser resminya.
- **CI** — belum ada workflow CI di repo (`.github/` tidak ada). Jalankan
  `bun run check`, `bun test`, dan `bun run build` secara lokal sebelum
  merge. Langkah scan SonarQube dijalankan manual dari mesin development.

## Struktur Ringkas

```text
/
├── public/              # favicon, manifest, ikon (asset statis)
├── src
│   ├── assets/          # gambar yang diproses astro:assets
│   ├── components/      # komponen (shared, sections, pages, blog, ui)
│   ├── content/         # koleksi konten (blog *.md / *.en.md)
│   ├── data/            # data statis SOT (site, nav, layanan, klinik, dll)
│   ├── i18n/            # kamus & helper locale (t, localePath, basePath)
│   ├── layouts/         # BaseLayout + layout halaman
│   ├── lib/             # logika SOT (routes, api, form, blog)
│   ├── loaders/         # loader Content Layer (blogLoader)
│   ├── pages/           # rute halaman (+ robots.txt)
│   ├── services/        # fasad akses data konten
│   ├── styles/          # design tokens & global CSS
│   └── content.config.ts # definisi koleksi
├── docs/STRUCTURE.md    # arsitektur lengkap, konvensi & aturan modul
├── docs/DEPLOYMENT.md   # panduan deploy Docker + Caddy (root/subpath)
└── astro.config.mjs     # site/base dari env, i18n, sitemap, kompresi
```

## Dokumentasi

- `docs/STRUCTURE.md` — peta modul, Single Source of Truth, aturan routing
  & fetch, konvensi bilingual.
- `docs/DEPLOYMENT.md` — panduan deploy Docker Compose + Caddy, termasuk
  deploy di subpath subdomain bersama dan update di VPS.
- `AGENTS.md` — alur pengembangan & perintah dev server.

## Lisensi

Proprietary — **All Rights Reserved**. Tidak ada lisensi untuk menyalin,
mendistribusikan, atau memodifikasi tanpa izin tertulis. Lihat berkas
`LICENSE`. Permintaan izin: dev@korag.web.id