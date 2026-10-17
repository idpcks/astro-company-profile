/**
 * url.ts — utilitas string URL yang dipakai lintas modul.
 *
 * `stripTrailingSlashes` menggantikan pola regex `/\/+$/` yang dilaporkan
 * SonarJS (rule S8786: regex dengan potensi super-linear backtracking).
 * Hasilnya identik dengan pola lama, tetapi berjalan linear tanpa regex:
 * semua garis miring di akhir dibuang, karakter lain tidak disentuh.
 *
 * Contoh: `/` → ``, `//` → ``, `/rs//` → `/rs`, `https://x/` → `https://x`.
 */

/** Buang SEMUA garis miring ('/') di akhir string. */
export function stripTrailingSlashes(value: string): string {
  let end = value.length;
  // 47 = kode karakter '/'. Loop linear, tanpa regex.
  while (end > 0 && value.charCodeAt(end - 1) === 47) {
    end -= 1;
  }
  return value.slice(0, end);
}
