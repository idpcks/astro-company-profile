/**
 * schema.ts — builder JSON-LD organisasi (LocalBusiness / Hospital).
 *
 * Data organisasi TETAP (nama, alamat, kontak, geo, jam, sosmed) diambil
 * dari SITE & SOCIAL_LINKS (SOT) — tidak ada alamat/jam yang di-hardcode
 * di BaseLayout. Output adalah satu node schema.org untuk blok JSON-LD.
 */
import type { Lang } from '@/i18n';
import { SITE, SOCIAL_LINKS } from '@/data/site';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Nomor telepon format internasional (E.164) dari SITE.phone. */
function phoneIntl(phone: string): string {
  return `+62${phone.replace(/\D/g, '').replace(/^0/, '')}`;
}

/**
 * Bangun node LocalBusiness (Hospital + MedicalOrganization).
 *
 * @param lang       locale untuk deskripsi organisasi
 * @param imageUrl   URL absolut gambar share (1200×630)
 * @param orgUrl     URL absolut halaman utama organisasi (sudah termasuk base)
 */
export function buildLocalBusiness(
  lang: Lang,
  imageUrl: string,
  orgUrl: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['Hospital', 'MedicalOrganization'],
    name: SITE.name,
    image: imageUrl,
    url: orgUrl,
    telephone: phoneIntl(SITE.phone),
    email: SITE.email,
    priceRange: '$$',
    description: SITE.description[lang],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.addressParts.streetAddress,
      addressLocality: SITE.addressParts.addressLocality,
      addressRegion: SITE.addressParts.addressRegion,
      postalCode: SITE.addressParts.postalCode,
      addressCountry: SITE.addressParts.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: SITE.openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      name: slot.name,
      dayOfWeek: [...DAYS],
      opens: slot.opens,
      closes: slot.closes,
    })),
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };
}
