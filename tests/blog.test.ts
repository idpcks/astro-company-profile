import { describe, expect, mock, test } from 'bun:test';

interface FakeEntry {
  id: string;
  data: {
    title: string;
    description: string;
    pubDate: Date;
    author: string;
    image?: string;
    tags: string[];
  };
}

const makeEntry = (
  id: string,
  title: string,
  pubDate: string,
  tags: string[] = [],
  image?: string
): FakeEntry => ({
  id,
  data: {
    title,
    description: `Deskripsi ${title}`,
    pubDate: new Date(pubDate),
    author: 'Admin',
    image,
    tags,
  },
});

let entries: FakeEntry[] = [];

mock.module('astro:content', () => ({
  getCollection: async () => entries,
}));

const {
  parseEntryId,
  getAllPosts,
  getPostBySlug,
  getPostsForListing,
  getRelatedPosts,
  getOtherAvailableLocales,
} = await import('@/lib/blog');

describe('lib/blog', () => {
  test('parseEntryId mengurai slug dan locale', () => {
    expect(parseEntryId('gula-darah::id')).toEqual({ slug: 'gula-darah', locale: 'id' });
    expect(parseEntryId('gula-darah::en')).toEqual({ slug: 'gula-darah', locale: 'en' });
  });

  test('getAllPosts memakai cover lokal bila frontmatter image kosong', async () => {
    entries = [
      makeEntry('mengenali-tanda-gula-darah-tinggi::id', 'Gula Darah', '2026-08-12'),
      makeEntry('lain::id', 'Lain', '2026-01-01', [], 'https://cdn.example/img.jpg'),
    ];
    const posts = await getAllPosts();
    const cover = posts.find((p) => p.slug === 'mengenali-tanda-gula-darah-tinggi');
    expect(cover?.image).toContain('/images/blog/mengenali-tanda-gula-darah-tinggi.jpg');
    const override = posts.find((p) => p.slug === 'lain');
    expect(override?.image).toBe('https://cdn.example/img.jpg');
  });

  test('listing EN: fallback id diberi isFallback + URL halaman id', async () => {
    entries = [
      makeEntry('hanya-id::id', 'Hanya ID', '2026-08-12'),
      makeEntry('dua-bahasa::id', 'Dua ID', '2026-07-03'),
      makeEntry('dua-bahasa::en', 'Dua EN', '2026-07-03'),
    ];
    const listing = await getPostsForListing('en');
    expect(listing.map((p) => p.slug)).toEqual(['hanya-id', 'dua-bahasa']);

    const fallback = listing.find((p) => p.slug === 'hanya-id')!;
    expect(fallback.isFallback).toBe(true);
    expect(fallback.locale).toBe('id');
    expect(fallback.url).toBe('/blog/hanya-id');

    const translated = listing.find((p) => p.slug === 'dua-bahasa')!;
    expect(translated.isFallback).toBe(false);
    expect(translated.locale).toBe('en');
    expect(translated.url).toBe('/en/blog/dua-bahasa');
  });

  test('detail: fallback tidak menghasilkan URL locale prefix', async () => {
    entries = [
      makeEntry('hanya-id::id', 'Hanya ID', '2026-08-12'),
      makeEntry('dua-bahasa::id', 'Dua ID', '2026-07-03'),
      makeEntry('dua-bahasa::en', 'Dua EN', '2026-07-03'),
    ];
    const fallback = await getPostBySlug('hanya-id', 'en');
    expect(fallback?.isFallback).toBe(true);
    expect(fallback?.url).toBe('');

    const exact = await getPostBySlug('dua-bahasa', 'en');
    expect(exact?.isFallback).toBe(false);
    expect(exact?.url).toBe('/en/blog/dua-bahasa');

    expect(await getPostBySlug('tidak-ada', 'id')).toBeUndefined();
  });

  test('getRelatedPosts mengurutkan berdasarkan tag yang sama', async () => {
    entries = [
      makeEntry('utama::id', 'Utama', '2026-08-01', ['Kesehatan', 'Edukasi']),
      makeEntry('mirip::id', 'Mirip', '2026-01-01', ['kesehatan']),
      makeEntry('baru::id', 'Baru', '2026-12-01', ['Lain']),
    ];
    const current = (await getPostBySlug('utama', 'id'))!;
    const related = await getRelatedPosts(current, 'id');
    expect(related.map((p) => p.slug)).toEqual(['mirip', 'baru']);
  });

  test('getOtherAvailableLocales hanya mengembalikan locale lain yang ada', () => {
    expect(getOtherAvailableLocales({ availableLocales: ['id', 'en'] }, 'id')).toEqual(['en']);
    expect(getOtherAvailableLocales({ availableLocales: ['id'] }, 'id')).toEqual([]);
  });
});
