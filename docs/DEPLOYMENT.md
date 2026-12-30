# Panduan Deployment

Dokumen ini menjelaskan cara deploy aplikasi dengan Docker Compose di VPS,
termasuk deploy di path subdomain bersama container Caddy (mis.
`https://web.domainku.com/preview/company/`).

## Ringkasan cara kerja

- `Dockerfile` membangun situs statis Astro, lalu menyalin `dist/` ke
  `/usr/share/nginx/html${ASTRO_BASE}` di image Nginx.
- `compose.yaml` menjalankan service `company-web` tanpa membuka port ke host.
  Container masuk ke dua network:
  - `companyweb_internal` — network milik project ini (dibuat otomatis).
  - `caddy_proxy` — network Caddy (`external: true`, nama network `proxy`).
- Caddy meneruskan request ke `company-web:80` tanpa menghapus prefix path.
  Karena itu `ASTRO_BASE` saat build harus sama dengan path di Caddyfile.

## Prasyarat

- Docker dan Docker Compose v2 di VPS.
- Container Caddy sudah berjalan dan tergabung di network bernama `proxy`.
  Kalau belum ada:

```bash
docker network create proxy
```

Pastikan Caddy ikut network itu (mis. `docker network connect proxy <nama-container-caddy>`
atau set di compose Caddy: `name: proxy`).

## 1. Clone repository di VPS

Clone ke folder yang sudah disiapkan (tanpa membuat folder baru di dalamnya).
Folder tujuan harus kosong:

```bash
cd /path/ke/company
git clone https://github.com/idpcks/astro-company-profile.git .
```

Kalau folder sudah berisi `.env`, pindahkan dulu sementara:

```bash
mv .env /tmp/company.env
git clone https://github.com/idpcks/astro-company-profile.git .
mv /tmp/company.env .env
```

Untuk repo privat, gunakan SSH (`git@github.com:...`) atau token akses.

## 2. Buat file `.env`

Buat `.env` di folder yang sama dengan `compose.yaml`. File ini tidak ikut git.

```bash
cat > .env <<'EOF'
ASTRO_SITE=https://web.domainku.com
ASTRO_BASE=/preview/company
EOF
chmod 600 .env
```

Keterangan:

- `ASTRO_SITE` — URL absolut domain (tanpa path). Dipakai untuk canonical,
  sitemap, dan URL absolut lain.
- `ASTRO_BASE` — base path deploy, diawali `/` tanpa garis miring di akhir.
  Contoh: `/preview/company` → situs dilayani di `/preview/company/`.
  Untuk root/subdomain sendiri, isi `/`.

Docker Compose membaca `.env` otomatis untuk substitusi `${ASTRO_SITE}` dan
`${ASTRO_BASE}` di `compose.yaml`. Tidak perlu `env_file:`.

## 3. Build dan jalankan

Dari folder project di VPS:

```bash
docker compose -f compose.yaml up -d --build
```

Perintah ini build image `company-web:local` dan menjalankan container.
Karena memakai `-f compose.yaml`, file `compose.override.yaml` (development)
tidak ikut dimuat.

Untuk mode development lokal (di mesin development, bukan VPS):

```bash
docker compose watch
```

## 4. Konfigurasi Caddy

Satu subdomain bisa berisi beberapa aplikasi. Satu aplikasi = satu path +
satu service yang berbeda di network `proxy`.

Contoh untuk `web.domainku.com` dengan aplikasi di `/preview/company`:

```caddyfile
web.domainku.com {
    encode zstd gzip

    # Preview Company Profile
    redir /preview/company /preview/company/ 308
    handle /preview/company/* {
        reverse_proxy company-web:80
    }

    # Aplikasi lain, contoh:
    # handle /app-lain/* {
    #     reverse_proxy app-lain:80
    # }
}
```

Penting:

- Gunakan `handle`, **bukan** `handle_path`, karena `handle_path` membuang
  prefix path. Aplikasi ini butuh prefix `/preview/company` tetap utuh.
- Tambahkan `redir` dari path tanpa garis miring ke versi dengan garis miring.
- `reverse_proxy company-web:80` bekerja karena container Caddy dan
  `company-web` sama-sama di network `proxy`.

Reload Caddy setelah mengubah Caddyfile (nama container sesuaikan):

```bash
docker exec caddy caddy reload --config /etc/caddy/Caddyfile
```

## 5. Verifikasi

Di VPS:

```bash
# Status container (lihat juga status health)
docker compose -f compose.yaml ps

# Pastikan company-web dan Caddy sama-sama di network proxy
docker network inspect proxy --format '{{range .Containers}}{{.Name}} {{end}}'

# Pastikan hasil build ada di path yang benar
docker compose -f compose.yaml exec company-web ls /usr/share/nginx/html/preview/company

# Cek aplikasi merespons di dalam container
docker compose -f compose.yaml exec company-web wget -qO- http://127.0.0.1/preview/company/ | head -n 5

# Cek dari luar lewat Caddy
curl -I https://web.domainku.com/preview/company/
```

Hasil yang diharapkan: `HTTP/2 200` (atau redirect ke `/preview/company/`),
lalu halaman tampil lengkap dengan aset dan link yang berawalan
`/preview/company/`.

## Update aplikasi

Setiap `git pull` yang mengubah kode aplikasi perlu build ulang, karena
container menjalankan file hasil build yang ada di dalam image:

```bash
git pull
docker compose -f compose.yaml up -d --build
```

- Tidak perlu build ulang kalau perubahan hanya di dokumentasi atau file yang
  tidak masuk aplikasi (`README.md`, `docs/`).
- Kalau hanya `compose.yaml` yang berubah: `docker compose -f compose.yaml up -d`.
- Kalau nilai `ASTRO_SITE` atau `ASTRO_BASE` di `.env` berubah, build ulang
  dan gunakan `--no-cache` agar build arg baru pasti dipakai:

```bash
docker compose -f compose.yaml build --no-cache
docker compose -f compose.yaml up -d
```

- Kalau Caddyfile berubah, reload Caddy.

## Troubleshooting

- **`network proxy declared as external, but could not be found`**
  Network `proxy` belum ada, atau Caddy memakai nama network lain. Buat
  network `proxy` dan pastikan Caddy tergabung di dalamnya.
- **Halaman 404 di `/preview/company/`**
  Pastikan `ASTRO_BASE` di `.env` sama dengan path di Caddyfile, lalu build
  ulang dengan `--no-cache`.
- **Halaman tampil tapi aset/CSS hilang**
  Biasanya `ASTRO_SITE`/`ASTRO_BASE` tidak cocok saat build. Perbaiki `.env`,
  lalu build ulang dengan `--no-cache`.
- **Redirect tanpa garis miring tidak jalan**
  Pastikan baris `redir /preview/company /preview/company/ 308` ada di blok
  site Caddy.
- **Container tidak sehat atau berhenti**
  Lihat log: `docker compose -f compose.yaml logs company-web`. Cek juga health
  dengan `docker inspect --format '{{json .State.Health}}' company-profile-company-web-1`.
- **Clone gagal `destination path '.' already exists and is not an empty directory`**
  Folder sudah berisi file (termasuk file tersembunyi seperti `.env`).
  Pindahkan sementara `.env`, clone, lalu kembalikan.
