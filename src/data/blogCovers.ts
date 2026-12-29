/**
 * Cover lokal artikel blog — dipetakan per slug (sama untuk id & en).
 *
 * Aset disimpan di `public/images/blog/` dan URL-nya diberi prefix
 * `basePath` agar deploy subfolder tetap benar. Frontmatter `image:`
 * tetap bisa dipakai untuk override per artikel.
 */
import { basePath } from '@/i18n';

const COVERS: Record<string, string> = {
  'mengenali-tanda-gula-darah-tinggi': '/images/blog/mengenali-tanda-gula-darah-tinggi.jpg',
  'menjaga-kesehatan-jantung': '/images/blog/menjaga-kesehatan-jantung.svg',
  'pentingnya-medical-checkup-rutin': '/images/blog/pentingnya-medical-checkup-rutin.svg',
};

/** URL cover lokal untuk slug (sudah termasuk base path), atau undefined. */
export function blogCoverFor(slug: string): string | undefined {
  const cover = COVERS[slug];
  return cover ? `${basePath}${cover}` : undefined;
}
