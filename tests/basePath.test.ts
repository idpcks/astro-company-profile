import { describe, expect, test } from 'bun:test';
import { createPathHelpers } from '@/i18n';
import { blogPath } from '@/lib/routes';

describe('createPathHelpers dengan base non-root (/rs)', () => {
  const h = createPathHelpers('/rs');

  test('basePath tanpa garis miring di akhir', () => {
    expect(h.basePath).toBe('/rs');
    expect(createPathHelpers('/rs/').basePath).toBe('/rs');
  });

  test('stripBase melepas prefix base dengan batas segmen', () => {
    expect(h.stripBase('/rs')).toBe('/');
    expect(h.stripBase('/rs/')).toBe('/');
    expect(h.stripBase('/rs/about')).toBe('/about');
    expect(h.stripBase('/rs/en/blog/slug')).toBe('/en/blog/slug');
    expect(h.stripBase('/about')).toBe('/about');
    expect(h.stripBase('/rs2/about')).toBe('/rs2/about');
  });

  test('getLangFromUrl membaca locale setelah base dilepas', () => {
    expect(h.getLangFromUrl(new URL('https://example.com/rs/en/about'))).toBe('en');
    expect(h.getLangFromUrl(new URL('https://example.com/rs/en'))).toBe('en');
    expect(h.getLangFromUrl(new URL('https://example.com/rs/about'))).toBe('id');
  });

  test('localePath menambahkan base + locale', () => {
    expect(h.localePath('/about', 'id')).toBe('/rs/about');
    expect(h.localePath('/about', 'en')).toBe('/rs/en/about');
    expect(h.localePath('/', 'id')).toBe('/rs/');
    expect(h.localePath('/', 'en')).toBe('/rs/en');
    expect(h.localePath('/en/about', 'en')).toBe('/rs/en/about');
    expect(h.localePath('/rs/about', 'en')).toBe('/rs/en/about');
    expect(h.localePath(blogPath('artikel'), 'en')).toBe('/rs/en/blog/artikel');
  });

  test('alternatePath bolak-balik locale dengan base', () => {
    expect(h.alternatePath('/rs/about', 'en')).toBe('/rs/en/about');
    expect(h.alternatePath('/rs/en/about', 'id')).toBe('/rs/about');
    expect(h.alternatePath('/rs/en', 'id')).toBe('/rs/');
    expect(h.alternatePath('/rs/', 'en')).toBe('/rs/en');
  });
});

describe('createPathHelpers dengan base bertingkat (/web/proyek)', () => {
  const h = createPathHelpers('/web/proyek');

  test('stripBase dan localePath mendukung beberapa segmen', () => {
    expect(h.basePath).toBe('/web/proyek');
    expect(h.stripBase('/web/proyek/en/blog/slug')).toBe('/en/blog/slug');
    expect(h.stripBase('/web/proyek')).toBe('/');
    expect(h.stripBase('/web/proyek2/about')).toBe('/web/proyek2/about');
    expect(h.localePath('/about', 'en')).toBe('/web/proyek/en/about');
    expect(h.localePath('/', 'id')).toBe('/web/proyek/');
  });

  test('getLangFromUrl dan alternatePath tetap benar', () => {
    expect(h.getLangFromUrl(new URL('https://example.com/web/proyek/en/faq'))).toBe('en');
    expect(h.getLangFromUrl(new URL('https://example.com/web/proyek/faq'))).toBe('id');
    expect(h.alternatePath('/web/proyek/faq', 'en')).toBe('/web/proyek/en/faq');
    expect(h.alternatePath('/web/proyek/en/faq', 'id')).toBe('/web/proyek/faq');
  });
});

describe('createPathHelpers dengan base root', () => {
  const h = createPathHelpers('/');

  test('perilaku sama seperti sebelumnya', () => {
    expect(h.basePath).toBe('');
    expect(h.stripBase('/about')).toBe('/about');
    expect(h.localePath('/about', 'en')).toBe('/en/about');
    expect(h.alternatePath('/en', 'id')).toBe('/');
  });
});
