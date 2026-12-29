/**
 * jsonld.ts — serialisasi JSON-LD yang aman ditanam di dalam <script>.
 *
 * `JSON.stringify` biasa bisa menghasilkan `</script>` dari data (mis.
 * nama/deskripsi yang mengandung tag), sehingga browser menutup tag
 * script lebih awal dan sisa JSON bocor sebagai HTML. Helper ini
 * meng-escape karakter berbahaya sebagai escape Unicode JSON yang tetap
 * valid saat di-parse kembali:
 *   <  → \u003c    > → \u003e    & → \u0026
 *   U+2028 / U+2029 (line/paragraph separator) → \u2028 / \u2029
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
